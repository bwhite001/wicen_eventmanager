/**
 * PDF Generator Module
 * Converts event data to PDF using jsPDF
 * Based on provided template structure
 */

import { getEvent, getEventTemplate, getAllVolunteers } from './db.js';
import { formatDate, formatTime, getOrdinalSuffix } from './utils.js';
import { showSuccess, showError } from './ui.js';

/**
 * PDF Generator Class
 */
class PDFGenerator {
    constructor() {
        this.templateHTML = null;
    }

    /**
     * Prepare event data for PDF template
     * @param {Object} event - Event object from IndexedDB
     * @param {Object} template - Event template object
     * @param {Array} volunteers - Array of volunteer objects
     * @returns {Object} Data object formatted for template
     */
    prepareTemplateData(event, template, volunteers) {
        const eventDate = new Date(event.eventDate);
        
        // Format date: "27th April 2025"
        const day = eventDate.getDate();
        const daySuffix = getOrdinalSuffix(day);
        const monthName = eventDate.toLocaleString('en-US', { month: 'long' });
        const year = eventDate.getFullYear();
        const dayName = eventDate.toLocaleString('en-US', { weekday: 'long' });
        
        // Format times
        const formatTimeHrs = (timeString) => {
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
            EVENT_START_TIME: formatTimeHrs(event.startTime),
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
            BASE_OPERATIONAL_TIME: formatTimeHrs(event.setupTime),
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
     * Generate PDF from event data
     * @param {string} eventId - Event ID
     * @returns {Promise<Object>} PDF generation result
     */
    async generatePDF(eventId) {
        try {
            // Get event, template, and volunteers
            const event = await getEvent(eventId);
            if (!event) {
                throw new Error('Event not found');
            }

            const template = await getEventTemplate(event.templateId);
            if (!template) {
                throw new Error('Event template not found');
            }

            const volunteers = await getAllVolunteers();

            // Prepare data
            const data = this.prepareTemplateData(event, template, volunteers);

            // Generate PDF using jsPDF
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            // TODO: Implement full PDF generation using the template structure
            // This is a placeholder that will be fully implemented
            
            // For now, create a simple PDF
            doc.setFontSize(20);
            doc.text('WICEN Event Manager', 105, 20, { align: 'center' });
            doc.setFontSize(16);
            doc.text(data.EVENT_NAME, 105, 30, { align: 'center' });
            doc.setFontSize(12);
            doc.text(`Date: ${data.EVENT_DATE_FORMATTED}`, 105, 40, { align: 'center' });

            // Generate filename
            const filename = `${event.name.replace(/\s+/g, '-')}-Operations-Guide.pdf`;
            
            // Save PDF
            doc.save(filename);
            
            showSuccess('PDF generated successfully', 'Export Complete');
            
            return { filename, success: true };
        } catch (error) {
            console.error('PDF generation error:', error);
            showError('Failed to generate PDF: ' + error.message);
            throw error;
        }
    }
}

// Create singleton instance
const pdfGenerator = new PDFGenerator();

/**
 * Generate operational guide PDF for event
 * @param {string} eventId - Event ID
 * @returns {Promise<Object>} Generation result
 */
export async function generateOperationalGuidePDF(eventId) {
    return pdfGenerator.generatePDF(eventId);
}

// Export class and instance
export { PDFGenerator };
export default pdfGenerator;
