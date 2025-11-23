/**
 * PDF Template Data Structure
 * 
 * This file defines the JSON data structure expected by pdf-template-main.html
 * Use this as a guide when populating the template with event data
 */

const templateData = {
  // Event Basic Information
  EVENT_NAME: "Brisbane Trail Marathon",
  EVENT_DATE_FORMATTED: "27th April 2025",
  EVENT_DAY: "Sunday",
  EVENT_START_TIME: "0600hrs",
  GENERATION_DATE: "23 November 2025",

  // Base Station Details
  BASE_LOCATION: "Enoggera Reservoir, 60 Mt Nebo Rd, The Gap",
  BASE_GPS_LAT: "-27.4450",
  BASE_GPS_LON: "152.9500",
  BASE_CALLSIGN: "VK4WIP",
  BASE_OPERATIONAL_TIME: "0530hrs",
  BASE_OPERATORS: "VK4PMC (Paul), VK4GJW (Greg)",

  // Frequency Configuration
  IF_REPEATER: true,        // true if using repeater, false for simplex only
  IF_SIMPLEX_ONLY: false,   // true if simplex only (no repeater)
  IF_CROSS_BAND: true,      // true if using cross-band frequencies
  PRIMARY_FREQUENCY: "147.125 MHz + offset",
  SIMPLEX_FREQUENCY: "147.500 MHz",
  CROSS_BAND_FREQUENCY: "438.975 MHz",

  // Procedures
  STAND_DOWN_PROCEDURE: "Call base after sweep vehicle passes your checkpoint. Pack up all equipment and return to base station. Sign out with base operator.",
  
  SCORING_GUIDELINES: "Group competitor times in segments of 10 or less. Send Checkpoint Number first, then Common Time, followed by Competitor numbers.",

  // Safety Requirements (array)
  SAFETY_REQUIREMENTS: [
    "Hi-vis vests mandatory for all operators",
    "Be on site 30-60 minutes before checkpoint opens",
    "Be self-sufficient for food and drinks",
    "Carry first aid kit",
    "Check in with base upon arrival",
    "Report any incidents immediately"
  ],

  // Emergency Contacts (array of objects)
  EMERGENCY_CONTACTS: [
    {
      role: "Event Organizer",
      name: "Paul Vennels",
      phone: "0407 584 704",
      callsign: null,
      email: null
    },
    {
      role: "WICEN Coordinator",
      name: "Paul McDonald",
      callsign: "VK4PMC",
      phone: "0434 052 206",
      email: "VK4PMCPaul@outlook.com"
    }
  ],

  // Checkpoints (array of objects)
  CHECKPOINTS: [
    {
      shortName: "CP1",
      name: "Checkpoint 1 - Centre Road",
      distanceFromStart: "5km",
      gpsLat: "-27.433314",
      gpsLon: "152.89037",
      crossBandFreq: "439.025 MHz",
      
      // Operators assigned to this checkpoint
      operators: [
        {
          callsign: "VK4ACF",
          firstName: "Rod",
          lastName: "Smith",
          isPrimary: true
        },
        {
          callsign: "VK4BRW",
          firstName: "Brandon",
          lastName: "Jones",
          isPrimary: false
        },
        {
          callsign: "VK4SQL",
          firstName: "Stephen",
          lastName: "Lewis",
          isPrimary: false
        }
      ],

      // Detailed directions (can be multi-line string)
      directions: `1. Exit Enoggera Reservoir, turn right onto Mt Nebo Road
2. Continue for 3.2km
3. Turn right onto Centre Road
4. Travel 500m, look for WICEN sign on left side
5. Park in designated area off the road`,

      // Additional notes
      notes: `Gate code: 5198
Limited phone coverage in this area
Nearest facilities: 2km back on Mt Nebo Road
Parking available for 3-4 vehicles`,

      // Optional timing information
      expectedFirstRunner: "0630hrs",
      checkpointCloses: "1400hrs"
    },

    {
      shortName: "CP1A",
      name: "Checkpoint 1A - Centre Road (Hell Hole)",
      distanceFromStart: "9.6km",
      gpsLat: "-27.44370",
      gpsLon: "152.86403",
      crossBandFreq: "438.975 MHz",
      
      operators: [
        {
          callsign: "VK4SIR",
          firstName: "Peter",
          lastName: "Davis",
          isPrimary: true
        },
        {
          callsign: "VK4DJM",
          firstName: "David",
          lastName: "Miller",
          isPrimary: false
        }
      ],

      directions: `1. From CP1, continue on Centre Road for 4.4km
2. Look for Hell Hole trail entrance on right
3. WICEN sign will be visible from road
4. Limited parking - arrive early`,

      notes: `Very limited phone coverage
Steep terrain - use caution
Share parking with CP1 if necessary`,

      expectedFirstRunner: "0645hrs",
      checkpointCloses: "1430hrs"
    },

    {
      shortName: "CP2",
      name: "Checkpoint 2 - Mt Nebo",
      distanceFromStart: "15km",
      gpsLat: "-27.40100",
      gpsLon: "152.80920",
      crossBandFreq: "439.025 MHz",
      
      operators: [
        {
          callsign: "VK4XYZ",
          firstName: "John",
          lastName: "Smith",
          isPrimary: true
        },
        {
          callsign: "VK4ABC",
          firstName: "Jane",
          lastName: "Doe",
          isPrimary: false
        },
        {
          callsign: "VK4DEF",
          firstName: "Bob",
          lastName: "Wilson",
          isPrimary: false
        }
      ],

      directions: `1. From base, travel Mt Nebo Road for 8km
2. Checkpoint at Mt Nebo picnic area
3. Turn into main parking area
4. Set up near information shelter`,

      notes: `Good phone coverage
Toilets available
Popular tourist spot - expect other visitors`,

      expectedFirstRunner: "0715hrs",
      checkpointCloses: "1500hrs"
    }
  ]
};

/**
 * Template Variable Reference
 * 
 * Variables are marked in the HTML template with {{VARIABLE_NAME}}
 * 
 * Simple variables:
 *   {{EVENT_NAME}} - replaced directly with value
 * 
 * Conditional blocks:
 *   {{#IF_REPEATER}} ... {{/IF_REPEATER}} - shows content if true
 * 
 * Array iteration:
 *   {{#EACH CHECKPOINTS}} ... {{/EACH}} - loops through array
 *   Access properties with {{propertyName}}
 *   Check if last item with {{#UNLESS @last}}
 * 
 * Nested properties:
 *   Inside {{#EACH}} blocks, access nested properties directly:
 *   {{gpsLat}}, {{operators}}, etc.
 */

/**
 * Example Usage with Handlebars.js:
 * 
 * const template = Handlebars.compile(templateHTML);
 * const html = template(templateData);
 * 
 * Then pass to jsPDF:
 * const pdf = new jsPDF();
 * pdf.html(html, {
 *   callback: function(doc) {
 *     doc.save('operational-guide.pdf');
 *   }
 * });
 */

module.exports = templateData;