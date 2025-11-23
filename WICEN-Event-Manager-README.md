# WICEN Event Manager

**Version:** 1.0.0  
**Author:** WICEN Queensland  
**License:** MIT  

## 📋 Overview

WICEN Event Manager is a web-based, offline-capable application designed to organize volunteer radio operators and their checkpoint assignments for trail running events. The application operates entirely locally with no cloud storage requirements, ensuring complete data privacy and accessibility in areas with limited internet connectivity.

## 🎯 Key Features

### Volunteer Management
- Import volunteer lists from CSV files
- Store operator details (callsign, name, email, phone)
- Search, filter, and manage volunteer database
- Reuse volunteer data across multiple events

### Event Template System
- Create reusable templates for recurring events
- Define checkpoints with GPS coordinates
- Configure base station details and frequencies
- Set communication procedures and safety requirements
- Export/import templates for version control

### Event Planning & Assignment
- Create events from templates with customized dates
- Drag-and-drop operator assignment interface
- Visual staffing indicators for checkpoints
- Prevent duplicate assignments
- Track event status (Planning → Ready → Active → Completed)

### Document Generation
- Generate professional PDF operational guides
- Export contact lists as separate CSV files
- Match WICEN operational guide format
- Privacy-focused: contact details excluded from PDFs
- Automated file naming for organization

### Offline-First Architecture
- Complete offline functionality
- No cloud storage or external dependencies
- IndexedDB for persistent local storage
- Export/import for backup and portability

## 🚀 Quick Start

### Installation

1. **Simple Deployment** (Recommended for most users)
   ```bash
   # Download the application file
   # Double-click index.html to open in browser
   ```

2. **Web Server Deployment** (Optional)
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   
   # Navigate to http://localhost:8000
   ```

### First-Time Setup

1. **Import Volunteers**
   - Prepare CSV file with volunteer data
   - Navigate to "Volunteers" section
   - Click "Import CSV" button
   - Select your CSV file

2. **Create Event Templates**
   - Go to "Event Templates"
   - Click "Create New Template"
   - Define checkpoints and base station details
   - Save template for reuse

3. **Create Your First Event**
   - Navigate to "Events"
   - Click "Create New Event"
   - Select template and set date/time
   - Assign operators to checkpoints
   - Generate operational guide

## 📁 File Structure

```
wicen-event-manager/
│
├── index.html                 # Main application file
├── styles.css                 # Application styling
├── app.js                     # Main application logic
│
├── js/
│   ├── db.js                  # IndexedDB operations
│   ├── volunteers.js          # Volunteer management
│   ├── templates.js           # Template management
│   ├── events.js              # Event management
│   ├── pdf-generator.js       # PDF generation
│   ├── import-export.js       # CSV/JSON handling
│   └── ui.js                  # UI utilities
│
├── lib/
│   ├── jspdf.min.js           # PDF library
│   ├── jspdf.plugin.autotable.min.js
│   └── papaparse.min.js       # CSV parser
│
├── sw.js                      # Service Worker (offline)
│
└── docs/
    ├── README.md              # This file
    ├── userflow-volunteers.md # Volunteer management guide
    ├── userflow-templates.md  # Template creation guide
    ├── userflow-events.md     # Event planning guide
    └── userflow-export.md     # Export and PDF generation
```

## 📊 Data Formats

### Volunteer CSV Import Format

```csv
callsign,firstName,lastName,email,phone,role
VK4PMC,Paul,McDonald,VK4PMCPaul@outlook.com,0434052206,coordinator
VK4GJW,Greg,Wilson,greg@example.com,0412345678,operator
VK4ACF,Rod,Smith,rod@example.com,0423456789,operator
```

**Required Fields:**
- `callsign` (unique identifier)
- `firstName`
- `lastName`

**Optional Fields:**
- `email`
- `phone`
- `role` (coordinator | operator | base)

### Event Template JSON Format

Templates can be exported as JSON files for backup and sharing:

```json
{
  "name": "Brisbane Trail Marathon",
  "description": "43km marathon through Brisbane trails",
  "checkpoints": [
    {
      "name": "Checkpoint 1 - Centre Road",
      "gpsLat": -27.433314,
      "gpsLon": 152.89037,
      "requiredOperators": 3
    }
  ],
  "baseStation": {
    "location": "Enoggera Reservoir",
    "gpsLat": -27.4450,
    "gpsLon": 152.9500,
    "primaryFreq": "147.125 MHz + offset"
  }
}
```

## 🔧 Technical Requirements

### Browser Compatibility
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

### Features Used
- IndexedDB (local database)
- Service Workers (offline capability)
- ES6+ JavaScript
- HTML5 & CSS3

### No Internet Required
- All functionality works offline
- Data stored locally in browser
- No external API calls
- No telemetry or tracking

## 📖 User Guides

Detailed user flow documentation:

1. **[Volunteer Management](docs/userflow-volunteers.md)**
   - Importing volunteer lists
   - Adding/editing operators
   - Managing the volunteer database

2. **[Template Creation](docs/userflow-templates.md)**
   - Creating event templates
   - Defining checkpoints and base stations
   - Managing reusable templates

3. **[Event Planning](docs/userflow-events.md)**
   - Creating events from templates
   - Assigning operators to checkpoints
   - Managing event lifecycle

4. **[Export & PDF Generation](docs/userflow-export.md)**
   - Generating operational guides
   - Exporting contact lists
   - File naming conventions

## 🔒 Privacy & Security

### Data Privacy
- **Zero Cloud Storage**: All data remains on your computer
- **No Tracking**: No analytics or telemetry
- **Contact Protection**: PDFs exclude contact details by default
- **Local Only**: No data transmitted over network

### Data Backup Recommendations
- Export templates and events as JSON files regularly
- Store backups on external drive or cloud storage (your choice)
- Keep volunteer CSV files in a secure location
- Archive completed events for historical records

## 🛠️ Troubleshooting

### Application Won't Load
- Ensure JavaScript is enabled in browser
- Check browser console for errors (F12)
- Try clearing browser cache
- Verify file permissions

### Data Not Saving
- Check browser storage quota
- Ensure IndexedDB is not disabled
- Try exporting data and reimporting
- Clear browser data and start fresh

### PDF Generation Issues
- Verify jsPDF library is loaded
- Check browser console for errors
- Ensure event has required data
- Try a different browser

### Import Failures
- Verify CSV format matches template
- Check for special characters in data
- Ensure required fields are present
- Validate callsign uniqueness

## 📞 Support & Contact

**WICEN Queensland**  
- Coordinator: Paul McDonald (VK4PMC)
- Email: VK4PMCPaul@outlook.com
- Phone: 0434 052 206

## 🔄 Version History

### Version 1.0.0 (Current)
- Initial release
- Volunteer management system
- Event template creation
- Drag-and-drop operator assignment
- PDF operational guide generation
- Complete offline functionality

### Planned Features (v1.1)
- Map view of checkpoints
- Operator availability tracking
- Event statistics and reporting
- Multi-language support

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

- WICEN Queensland volunteers
- Trail running event organizers
- Open source libraries: jsPDF, Papa Parse

---

**For detailed usage instructions, see the user flow documents in the `docs/` folder.**
