/**
 * PDF Generator Module
 * Converts event data to PDF using jsPDF and the HTML template
 */

// Import required libraries (assuming they're loaded in HTML or via npm)
// <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/handlebars.js/4.7.7/handlebars.min.js"></script>

class PDFGenerator {
  constructor() {
    this.templateHTML = null;
    this.loadTemplate();
  }

  /**
   * Load the HTML template
   */
  async loadTemplate() {
    try {
      const response = await fetch('pdf-template-main.html');
      this.templateHTML = await response.text();
    } catch (error) {
      console.error('Failed to load PDF template:', error);
      throw error;
    }
  }

  /**
   * Prepare event data for template
   * @param {Object} event - Event object from IndexedDB
   * @param {Object} template - Event template object
   * @param {Array} volunteers - Array of volunteer objects
   * @returns {Object} Data object formatted for template
   */
  prepareTemplateData(event, template, volunteers) {
    const eventDate = new Date(event.eventDate);
    
    // Format date: "27th April 2025"
    const day = eventDate.getDate();
    const daySuffix = this.getOrdinalSuffix(day);
    const monthName = eventDate.toLocaleString('en-US', { month: 'long' });
    const year = eventDate.getFullYear();
    const dayName = eventDate.toLocaleString('en-US', { weekday: 'long' });
    
    // Format times
    const formatTime = (timeString) => {
      if (!timeString) return null;
      const [hours, minutes] = timeString.split(':');
      return `${hours}${minutes}hrs`;
    };

    // Get base station operators
    const baseOperators = event.baseStationOperators
      .map(op => {
        const volunteer = volunteers.find(v => v.id === op.volunteerId);
        return volunteer ? `${volunteer.callsign} (${volunteer.firstName})` : '';
      })
      .filter(Boolean)
      .join(', ');

    // Process checkpoints with assigned operators
    const checkpoints = event.checkpoints.map(checkpoint => {
      const assignment = event.assignments.find(a => a.checkpointId === checkpoint.id);
      
      const operators = assignment ? assignment.operators.map(op => {
        const volunteer = volunteers.find(v => v.id === op.volunteerId);
        return volunteer ? {
          callsign: volunteer.callsign,
          firstName: volunteer.firstName,
          lastName: volunteer.lastName,
          isPrimary: op.role === 'primary'
        } : null;
      }).filter(Boolean) : [];

      return {
        shortName: checkpoint.shortName || checkpoint.name.split(' - ')[0],
        name: checkpoint.name,
        distanceFromStart: checkpoint.distanceFromStart,
        gpsLat: checkpoint.gpsLat,
        gpsLon: checkpoint.gpsLon,
        crossBandFreq: checkpoint.crossBandFreq,
        operators: operators,
        directions: checkpoint.directions,
        notes: checkpoint.notes,
        expectedFirstRunner: checkpoint.expectedFirstRunner,
        checkpointCloses: checkpoint.checkpointCloses
      };
    });

    // Determine frequency configuration
    const hasRepeater = template.baseStation.primaryFreq.includes('+') || 
                       template.baseStation.primaryFreq.includes('-');
    const hasSimplexFallback = template.baseStation.simplexFallback && 
                               template.baseStation.simplexFallback.trim() !== '';

    return {
      // Event Information
      EVENT_NAME: event.name,
      EVENT_DATE_FORMATTED: `${day}${daySuffix} ${monthName} ${year}`,
      EVENT_DAY: dayName,
      EVENT_START_TIME: formatTime(event.startTime),
      GENERATION_DATE: new Date().toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }),

      // Base Station
      BASE_LOCATION: template.baseStation.location,
      BASE_GPS_LAT: template.baseStation.gpsLat,
      BASE_GPS_LON: template.baseStation.gpsLon,
      BASE_CALLSIGN: template.baseStation.callsign,
      BASE_OPERATIONAL_TIME: formatTime(event.setupTime),
      BASE_OPERATORS: baseOperators,

      // Frequencies
      IF_REPEATER: hasRepeater,
      IF_SIMPLEX_ONLY: !hasRepeater && hasSimplexFallback,
      IF_CROSS_BAND: !!template.baseStation.crossBandFreq,
      PRIMARY_FREQUENCY: template.baseStation.primaryFreq,
      SIMPLEX_FREQUENCY: template.baseStation.simplexFallback || '',
      CROSS_BAND_FREQUENCY: template.baseStation.crossBandFreq || '',

      // Procedures
      STAND_DOWN_PROCEDURE: template.procedures.standDownProcedure,
      SCORING_GUIDELINES: template.procedures.scoringGuidelines,

      // Safety
      SAFETY_REQUIREMENTS: template.safetyRequirements,

      // Emergency Contacts
      EMERGENCY_CONTACTS: template.emergencyContacts,

      // Checkpoints
      CHECKPOINTS: checkpoints
    };
  }

  /**
   * Get ordinal suffix for day (1st, 2nd, 3rd, 4th, etc.)
   */
  getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  }

  /**
   * Register Handlebars helpers
   */
  registerHandlebarsHelpers() {
    // Helper for conditional rendering
    Handlebars.registerHelper('IF', function(conditional, options) {
      if (conditional) {
        return options.fn(this);
      }
      return options.inverse(this);
    });

    // Helper for array iteration
    Handlebars.registerHelper('EACH', function(context, options) {
      let ret = '';
      for (let i = 0; i < context.length; i++) {
        ret += options.fn({
          ...context[i],
          '@index': i,
          '@first': i === 0,
          '@last': i === context.length - 1
        });
      }
      return ret;
    });

    // Helper for unless (opposite of if)
    Handlebars.registerHelper('UNLESS', function(conditional, options) {
      if (!conditional) {
        return options.fn(this);
      }
      return options.inverse(this);
    });
  }

  /**
   * Generate PDF from event data
   * @param {Object} event - Event object
   * @param {Object} template - Event template
   * @param {Array} volunteers - Volunteers array
   * @returns {Promise<Blob>} PDF blob
   */
  async generatePDF(event, template, volunteers) {
    if (!this.templateHTML) {
      await this.loadTemplate();
    }

    // Register Handlebars helpers
    this.registerHandlebarsHelpers();

    // Prepare data
    const data = this.prepareTemplateData(event, template, volunteers);

    // Compile template
    const compiledTemplate = Handlebars.compile(this.templateHTML);
    const html = compiledTemplate(data);

    // Create temporary container for HTML
    const container = document.createElement('div');
    container.innerHTML = html;
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    document.body.appendChild(container);

    // Generate PDF
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    return new Promise((resolve, reject) => {
      pdf.html(container, {
        callback: function(doc) {
          // Clean up
          document.body.removeChild(container);
          
          // Generate filename
          const filename = `${event.name.replace(/\s+/g, '-')}-Operations-Guide.pdf`;
          
          // Save PDF
          doc.save(filename);
          
          // Also return blob for further processing if needed
          const blob = doc.output('blob');
          resolve({ filename, blob });
        },
        x: 10,
        y: 10,
        html2canvas: {
          scale: 0.25
        },
        autoPaging: 'text'
      });
    });
  }

  /**
   * Alternative: Generate PDF using direct jsPDF API (more control)
   * This method builds the PDF programmatically without HTML template
   */
  async generatePDFDirect(event, template, volunteers) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const data = this.prepareTemplateData(event, template, volunteers);
    
    // Page settings
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPos = margin;

    // Helper function to add new page if needed
    const checkPageBreak = (requiredSpace) => {
      if (yPos + requiredSpace > pageHeight - margin) {
        doc.addPage();
        yPos = margin;
        return true;
      }
      return false;
    };

    // Page 1: Cover Page
    doc.setFontSize(24);
    doc.text('WICEN EXERCISE - ' + data.EVENT_DATE_FORMATTED, pageWidth / 2, 60, { align: 'center' });
    doc.setFontSize(18);
    doc.text('(' + data.EVENT_NAME + ')', pageWidth / 2, 75, { align: 'center' });
    doc.setFontSize(32);
    doc.text('WICEN Instructions', pageWidth / 2, 140, { align: 'center' });
    
    // Page 2: Event Overview
    doc.addPage();
    yPos = margin;
    
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Event Overview', margin, yPos);
    yPos += 10;
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    
    // Add numbered instructions
    const instructions = [
      `Base station will be located at ${data.BASE_LOCATION} with the start/finish officials. Base will run call sign ${data.BASE_CALLSIGN}. The event starts at ${data.EVENT_START_TIME}.`,
      `The frequency to be used will be ${data.PRIMARY_FREQUENCY}. Simplex fallback: ${data.SIMPLEX_FREQUENCY}.`,
      // ... add more instructions
    ];

    instructions.forEach((instruction, index) => {
      checkPageBreak(15);
      doc.text(`${index + 1}. `, margin, yPos);
      const lines = doc.splitTextToSize(instruction, pageWidth - margin * 2 - 10);
      doc.text(lines, margin + 10, yPos);
      yPos += lines.length * 5 + 5;
    });

    // Page 3: Checkpoint Assignments Table
    doc.addPage();
    yPos = margin;
    
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Checkpoint Operator Assignments', margin, yPos);
    yPos += 10;

    // Use autoTable plugin for checkpoint table
    doc.autoTable({
      startY: yPos,
      head: [['Checkpoint', 'Location', 'Operators', 'GPS', 'Cross-band']],
      body: data.CHECKPOINTS.map(cp => [
        cp.shortName,
        cp.name + '\n' + cp.distanceFromStart,
        cp.operators.map(op => `${op.callsign} (${op.firstName})`).join('\n'),
        `${cp.gpsLat}\n${cp.gpsLon}`,
        cp.crossBandFreq || ''
      ]),
      styles: { fontSize: 9, cellPadding: 2 },
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0] }
    });

    // Subsequent pages: Checkpoint directions
    data.CHECKPOINTS.forEach((checkpoint, index) => {
      doc.addPage();
      yPos = margin;
      
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text(checkpoint.name, margin, yPos);
      yPos += 8;
      
      doc.setFontSize(11);
      doc.setFont(undefined, 'normal');
      doc.text(`GPS: ${checkpoint.gpsLat}, ${checkpoint.gpsLon}`, margin, yPos);
      yPos += 10;
      
      if (checkpoint.directions) {
        doc.text('Directions:', margin, yPos);
        yPos += 6;
        const dirLines = doc.splitTextToSize(checkpoint.directions, pageWidth - margin * 2);
        doc.text(dirLines, margin + 5, yPos);
        yPos += dirLines.length * 5;
      }
    });

    // Generate filename and save
    const filename = `${event.name.replace(/\s+/g, '-')}-Operations-Guide.pdf`;
    doc.save(filename);
    
    const blob = doc.output('blob');
    return { filename, blob };
  }
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PDFGenerator;
}