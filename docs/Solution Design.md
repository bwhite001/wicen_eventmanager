**WICEN Event Operator Management System - Solution Design**

**Executive Summary**

This solution design outlines a web-based, locally-operated application for managing volunteer operator assignments across multiple WICEN trail running events. The system prioritizes complete offline functionality with no external data storage, enabling event coordinators to efficiently allocate volunteers to checkpoints and generate professional operational guides.

**1\. System Architecture**

**1.1 Technology Stack**

**Frontend Framework:**

- **HTML5/CSS3/JavaScript (Vanilla or React)** - Single Page Application (SPA)
- **IndexedDB** - Client-side database for persistent local storage
- **Service Worker** - Enables complete offline functionality
- **jsPDF + jsPDF-AutoTable** - PDF generation library
- **Papa Parse** - CSV import/export library

**Storage Strategy:**

- All data stored in browser IndexedDB (no server required)
- Export/import capabilities via JSON files for backup and version control
- No network requests after initial page load

**Deployment:**

- Static HTML file that can be opened directly in a browser
- Can be hosted on a simple web server if preferred
- Portable - copy file to any computer and run

**2\. Data Model**

**2.1 Core Entities**

**Volunteer (Operator)**

{  
id: "uuid",  
callsign: "VK4PMC", // Primary identifier  
firstName: "Paul",  
lastName: "McDonald",  
email: "<VK4PMCPaul@outlook.com>",  
phone: "0434052206",  
role: "coordinator", // coordinator | operator | base  
active: true,  
notes: "",  
createdAt: "2025-01-15T10:00:00Z",  
updatedAt: "2025-01-15T10:00:00Z"  
}  

**Event Template**

{  
id: "uuid",  
name: "Brisbane Trail Marathon",  
description: "43km marathon and 25km half marathon",  
isTemplate: true,  
checkpoints: \[  
{  
id: "cp1",  
name: "Checkpoint 1 - Centre Road",  
shortName: "CP1",  
gpsLat: -27.433314,  
gpsLon: 152.89037,  
distanceFromStart: "5km",  
requiredOperators: 3,  
crossBandFreq: "439.025 MHz",  
directions: "Travel along Mt Nebo Road...",  
notes: "Look for WICEN sign"  
}  
// ... more checkpoints  
\],  
baseStation: {  
location: "Enoggera Reservoir, 60 Mt Nebo Rd, The Gap",  
gpsLat: -27.4450,  
gpsLon: 152.9500,  
callsign: "VK4WIP",  
primaryFreq: "147.125 MHz + offset",  
simplexFallback: "147.500 MHz",  
crossBandFreq: "438.975 MHz"  
},  
procedures: {  
loginRequirements: \[  
"Log in with vehicle details when leaving home",  
"Log in when arriving at checkpoint",  
"Log in when set up and ready"  
\],  
messagingProtocols: \[  
{  
type: "unofficial",  
call: "VK4WIP this is VK4???",  
description: "General contact, no log entry"  
},  
{  
type: "scores",  
call: "VK4WIP this is VK4??? Scores (checkpoint?)",  
description: "Event times ready to send"  
},  
{  
type: "official",  
call: "VK4WIP this is VK4??? Official Message",  
description: "Written message requiring log"  
}  
\],  
scoringGuidelines: "Group times in 5 minute segments...",  
standDownProcedure: "Call base after sweep vehicle passes"  
},  
safetyRequirements: \[  
"Hi-vis vests mandatory for all operators",  
"Be on site 30-60 minutes before checkpoint opens",  
"Be self-sufficient for food and drinks"  
\],  
emergencyContacts: \[  
{  
role: "Event Organizer",  
name: "Paul Vennels",  
phone: "0407 584 704"  
},  
{  
role: "WICEN Coordinator",  
name: "Paul McDonald",  
callsign: "VK4PMC",  
phone: "0434 052 206",  
email: "<VK4PMCPaul@outlook.com>"  
}  
\],  
createdAt: "2025-01-15T10:00:00Z",  
updatedAt: "2025-01-15T10:00:00Z"  
}  

**Event Instance**

{  
id: "uuid",  
templateId: "uuid-ref", // Reference to template  
name: "Brisbane Trail Marathon 2025",  
eventDate: "2025-04-27",  
startTime: "06:00",  
setupTime: "05:30",  
status: "planning", // planning | ready | active | completed  
<br/>// Override template values if needed  
checkpoints: \[/\* same structure as template \*/\],  
baseStation: {/\* same structure as template \*/},  
<br/>// Operator assignments  
assignments: \[  
{  
checkpointId: "cp1",  
operators: \[  
{  
volunteerId: "uuid-ref",  
callsign: "VK4ACF",  
name: "Rod",  
role: "primary"  
},  
{  
volunteerId: "uuid-ref",  
callsign: "VK4BRW",  
name: "Brandon",  
role: "secondary"  
}  
\]  
}  
\],  
<br/>baseStationOperators: \[  
{  
volunteerId: "uuid-ref",  
callsign: "VK4PMC",  
name: "Paul"  
}  
\],  
<br/>notes: "Gate pin: 5198",  
createdAt: "2025-01-15T10:00:00Z",  
updatedAt: "2025-01-15T10:00:00Z"  
}  

**3\. User Interface Design**

**3.1 Application Structure**

**Navigation Menu:**

┌─────────────────────────────────────────┐  
│ WICEN Event Manager │  
├─────────────────────────────────────────┤  
│ Dashboard │  
│ Volunteers │  
│ Event Templates │  
│ Events │  
│ Export / Import │  
└─────────────────────────────────────────┘  

**3.2 Core Screens**

**3.2.1 Dashboard**

- Quick stats: Total volunteers, upcoming events, recent activity
- Quick action buttons: "Create New Event", "Import Volunteers"
- Calendar view of scheduled events

**3.2.2 Volunteers Management**

**List View:**

┌─────────────────────────────────────────────────────────┐  
│ Volunteers \[+ Add\] \[Import CSV\]│  
├─────────────────────────────────────────────────────────┤  
│ Search: \[\_**\_**\_**\_**\_\] Filter: \[All▾\] \[Export CSV\] │  
├─────────────────────────────────────────────────────────┤  
│ Callsign │ Name │ Phone │ Email │ Actions│  
├───────────┼───────────────┼───────────────┼─────────────┼────────┤  
│ VK4PMC │ Paul McDonald │ 0434052206 │ VK4PMC... │ ✎ 🗑 │  
│ VK4GJW │ Greg │ 0412345678 │ greg@... │ ✎ 🗑 │  
│ VK4ACF │ Rod │ 0423456789 │ rod@... │ ✎ 🗑 │  
└─────────────────────────────────────────────────────────┘  

**CSV Import Format:**

callsign,firstName,lastName,email,phone,role  
VK4PMC,Paul,McDonald,<VK4PMCPaul@outlook.com>,0434052206,coordinator  
VK4GJW,Greg,Wilson,<greg@example.com>,0412345678,operator  

**3.2.3 Event Templates**

**Template List:**

┌────────────────────────────────────────────────────┐  
│ Event Templates \[+ Create New\] │  
├────────────────────────────────────────────────────┤  
│ Brisbane Trail Marathon ✎ 🗑│  
│ • 6 Checkpoints │  
│ • Base: Enoggera Reservoir │  
│ • 147.125 MHz + offset │  
├────────────────────────────────────────────────────┤  
│ Mt Glorious Mountain Trails ✎ 🗑│  
│ • 4 Checkpoints + Start │  
│ • Base: Maiala Picnic Area │  
│ • 147.175 MHz + offset │  
└────────────────────────────────────────────────────┘  

**Template Editor:**

- Event name and description
- Base station configuration (location, GPS, frequencies)
- Checkpoint list with drag-and-drop ordering:
  - Name, GPS coordinates, distance from start
  - Required operators count
  - Cross-band frequency
  - Directions and notes
- Communication procedures (templates for different message types)
- Safety requirements
- Emergency contacts

**3.2.4 Event Instance Creation & Management**

**Step 1: Create from Template**

┌──────────────────────────────────────────────────┐  
│ Create New Event │  
├──────────────────────────────────────────────────┤  
│ Select Template: \[Brisbane Trail Marathon ▾\] │  
│ │  
│ Event Date: \[27 / April / 2025\] │  
│ Start Time: \[06:00\] Setup Time: \[05:30\] │  
│ │  
│ Event Name: \[Brisbane Trail Marathon 2025\] │  
│ │  
│ ☑ Review and modify checkpoint details │  
│ │  
│ \[Cancel\] \[Create Event\] │  
└──────────────────────────────────────────────────┘  

**Step 2: Assign Operators**

┌───────────────────────────────────────────────────────────────┐  
│ Brisbane Trail Marathon 2025 - April 27, 2025 │  
│ Status: Planning \[Generate PDF\] │  
├───────────────────────────────────────────────────────────────┤  
│ Base Station - Enoggera Reservoir │  
│ ┌─────────────────────────────────────┐ │  
│ │ Assigned: │ Available Operators: │  
│ │ • VK4PMC (Paul) │ ┌──────────────────┐ │  
│ │ • VK4GJW (Greg) │ │ VK4ACF (Rod) │ │  
│ │ │ │ VK4BRW (Brandon) │ │  
│ │ \[+ Assign Operator ▾\] │ │ VK4SIR (Peter) │ │  
│ └─────────────────────────────────────┘ └──────────────────┘ │  
├───────────────────────────────────────────────────────────────┤  
│ Checkpoint 1 - Centre Road │  
│ GPS: -27.433314, 152.89037 | Required: 3 operators │  
│ ┌─────────────────────────────────────┐ │  
│ │ Assigned: │ Drag operators or │  
│ │ • VK4ACF (Rod) - Primary │ click to assign │  
│ │ • VK4BRW (Brandon) │ │  
│ │ • VK4SQL (Stephen) │ ⚠ Needs 0 more │  
│ │ \[+ Assign Operator ▾\] │ │  
│ └─────────────────────────────────────┘ │  
├───────────────────────────────────────────────────────────────┤  
│ Checkpoint 1A - Centre Road (Hell Hole) │  
│ GPS: -27.44370, 152.86403 | Required: 2 operators │  
│ ┌─────────────────────────────────────┐ │  
│ │ Not yet assigned │ ⚠ Needs 2 operators │  
│ │ \[+ Assign Operator ▾\] │ │  
│ └─────────────────────────────────────┘ │  
└───────────────────────────────────────────────────────────────┘  

**Drag-and-Drop Assignment:**

- Visual drag of volunteer cards to checkpoints
- Clear indication of required vs assigned operators
- Warning indicators for under-staffed checkpoints
- Duplicate assignment prevention (one operator can't be in two places)

**3.2.5 PDF Generation & Export**

**Export Options Screen:**

┌──────────────────────────────────────────────────┐  
│ Export Event: Brisbane Trail Marathon 2025 │  
├──────────────────────────────────────────────────┤  
│ Generate Operational Guide PDF │  
│ │  
│ Include: │  
│ ☑ Event overview and times │  
│ ☑ Base station details │  
│ ☑ Checkpoint assignments │  
│ ☑ GPS coordinates and directions │  
│ ☑ Communication procedures │  
│ ☑ Safety requirements │  
│ ☑ Emergency contacts │  
│ │  
│ ☐ Include operator contact details in PDF │  
│ (Unchecked - contacts exported separately) │  
│ │  
│ \[Generate PDF\] │  
├──────────────────────────────────────────────────┤  
│ Export Contact List │  
│ │  
│ Format: ⦿ CSV ○ Text (Email list) │  
│ │  
│ Include: │  
│ ☑ Email addresses │  
│ ☑ Phone numbers │  
│ ☑ Checkpoint assignments │  
│ │  
│ \[Export Contacts\] │  
└──────────────────────────────────────────────────┘  

**Generated PDF Structure:**  
(Matches provided examples)

- **Cover Page**
  - Event name: "WICEN EXERCISE - \[Date\] (\[Event Name\])"
  - Large title: "WICEN Instructions"
- **Page 1: Event Overview**
  - Base station location and GPS
  - Base operators and callsign
  - Operational times (setup time and event start)
  - Primary and fallback frequencies
  - Communication procedures (unofficial, scores, official messages)
  - Stand-down procedure
  - Safety requirements
- **Page 2: Operator Assignments**
  - Base station assignments
  - Table format:

Checkpoint | Location | Operators | GPS Coordinates  

- - Cross-band frequencies for each checkpoint
    - General notes (distance, self-sufficiency reminder)
    - Emergency contact information

- **Page 3+: Checkpoint Directions**
  - Detailed turn-by-turn directions for each checkpoint
  - GPS coordinates prominently displayed
  - Distance from start
  - Landmark descriptions
  - Gate codes or access information

**Export Files:**

- Brisbane-Trail-Marathon-2025-Operations-Guide.pdf (No contact info)
- Brisbane-Trail-Marathon-2025-Contacts.csv (Email, phone, assignments)

**CSV Contact Export Format:**

checkpoint,callsign,firstName,lastName,email,phone  
Base,VK4PMC,Paul,McDonald,<VK4PMCPaul@outlook.com>,0434052206  
Base,VK4GJW,Greg,Wilson,<greg@example.com>,0412345678  
CP1,VK4ACF,Rod,Smith,<rod@example.com>,0423456789  
CP1,VK4BRW,Brandon,Jones,<brandon@example.com>,0434567890  

**4\. Application Workflow**

**4.1 Initial Setup (First Time Use)**

graph TD  
A\[Open Application\] --> B\[Welcome Screen\]  
B --> C\[Import Volunteer List CSV\]  
C --> D\[Volunteers Cached Locally\]  
D --> E\[Create Event Templates\]  
E --> F\[Templates Saved\]  
F --> G\[Ready to Create Events\]  

**4.2 Event Planning Workflow**

graph TD  
A\[Dashboard\] --> B\[Create New Event\]  
B --> C\[Select Template\]  
C --> D\[Set Date/Time\]  
D --> E\[Review Checkpoints\]  
E --> F{Modify Checkpoints?}  
F -->|Yes| G\[Edit GPS/Details\]  
F -->|No| H\[Assign Base Operators\]  
G --> H  
H --> I\[Assign Checkpoint Operators\]  
I --> J{All Checkpoints Staffed?}  
J -->|No| K\[Warning: Incomplete\]  
K --> I  
J -->|Yes| L\[Event Ready\]  
L --> M\[Save Event\]  

**4.3 Export Workflow**

graph TD  
A\[Event Ready\] --> B\[Generate Documents\]  
B --> C\[Generate PDF\]  
C --> D\[PDF Downloaded\]  
B --> E\[Export Contact List\]  
E --> F\[CSV Downloaded\]  
D --> G\[Send PDF to Operators\]  
F --> H\[Use Emails for Distribution\]  

**5\. Technical Implementation Details**

**5.1 Data Persistence**

**IndexedDB Schema:**

// Database name: "wicen-event-manager"  
// Version: 1  
<br/>// Object Stores:  
objectStores: \[  
{  
name: "volunteers",  
keyPath: "id",  
indexes: \[  
{ name: "callsign", unique: true },  
{ name: "email", unique: false }  
\]  
},  
{  
name: "eventTemplates",  
keyPath: "id",  
indexes: \[  
{ name: "name", unique: false }  
\]  
},  
{  
name: "events",  
keyPath: "id",  
indexes: \[  
{ name: "eventDate", unique: false },  
{ name: "templateId", unique: false },  
{ name: "status", unique: false }  
\]  
},  
{  
name: "appSettings",  
keyPath: "key"  
}  
\]  

**5.2 Import/Export Functions**

**Volunteer Import (CSV):**

function importVolunteersCSV(csvFile) {  
// Parse CSV using Papa Parse  
// Validate required fields: callsign, firstName, lastName  
// Check for duplicate callsigns  
// Bulk insert into IndexedDB  
// Return summary: {imported: 10, skipped: 2, errors: \[\]}  
}  

**Template Export (JSON):**

function exportTemplate(templateId) {  
// Retrieve template from IndexedDB  
// Serialize to JSON with proper formatting  
// Trigger file download: "template-{name}-{date}.json"  
// Can be re-imported on another computer  
}  

**Event Backup (JSON):**

function backupEvent(eventId) {  
// Export event with all assignments  
// Include referenced volunteer data  
// Downloadable file for record-keeping  
}  

**5.3 PDF Generation**

**Library: jsPDF with jsPDF-AutoTable plugin**

function generateOperationalGuidePDF(eventId) {  
const event = await getEvent(eventId);  
const template = await getEventTemplate(event.templateId);  
const doc = new jsPDF();  
<br/>// Page 1: Cover and Overview  
doc.setFontSize(20);  
doc.text(\`WICEN EXERCISE - \${formatDate(event.eventDate)}\`, 105, 30, { align: 'center' });  
doc.text(\`(\${event.name})\`, 105, 40, { align: 'center' });  
<br/>// ... (add all sections based on template)  
<br/>// Page 2: Assignments Table  
doc.autoTable({  
head: \[\['Checkpoint', 'Location', 'Operators', 'GPS Coordinates'\]\],  
body: formatCheckpointAssignments(event),  
startY: 50  
});  
<br/>// Page 3+: Directions for each checkpoint  
event.checkpoints.forEach((cp, index) => {  
if (index > 0) doc.addPage();  
addCheckpointDirections(doc, cp);  
});  
<br/>// Save with structured filename  
doc.save(\`\${event.name}-Operations-Guide-\${formatDate(event.eventDate)}.pdf\`);  
}  

**PDF Styling:**

- Match existing format (from provided examples)
- Clear section headers
- Bold important information (GPS coordinates, frequencies)
- Consistent fonts and spacing
- Page numbers

**5.4 Offline Capability**

**Service Worker Registration:**

// Register service worker for offline functionality  
if ('serviceWorker' in navigator) {  
navigator.serviceWorker.register('/sw.js')  
.then(reg => console.log('Service Worker registered'))  
.catch(err => console.error('Service Worker registration failed'));  
}  

**Service Worker (sw.js):**

// Cache application files  
const CACHE_NAME = 'wicen-event-manager-v1';  
const urlsToCache = \[  
'/',  
'/index.html',  
'/styles.css',  
'/app.js',  
'/lib/jspdf.min.js',  
'/lib/papaparse.min.js'  
\];  
<br/>self.addEventListener('install', event => {  
event.waitUntil(  
caches.open(CACHE_NAME)  
.then(cache => cache.addAll(urlsToCache))  
);  
});  
<br/>self.addEventListener('fetch', event => {  
event.respondWith(  
caches.match(event.request)  
.then(response => response || fetch(event.request))  
);  
});  

**6\. Key Features Summary**

**6.1 Volunteer Management**

✅ Import volunteer list from CSV (cached for reuse)  
✅ Add/edit/delete volunteers manually  
✅ Search and filter volunteers  
✅ Export volunteer list  
✅ Track callsigns, names, email, phone, role

**6.2 Event Template System**

✅ Create reusable templates for recurring events  
✅ Define checkpoints with GPS coordinates  
✅ Set base station configuration  
✅ Define communication procedures  
✅ Safety requirements and emergency contacts  
✅ Export templates as JSON files  
✅ Import templates from JSON files

**6.3 Event Instance Management**

✅ Create event from template  
✅ Set date and time  
✅ Modify checkpoints if needed (GPS, locations)  
✅ Assign operators to base station  
✅ Assign operators to checkpoints (drag-and-drop)  
✅ Visual warnings for under-staffed checkpoints  
✅ Prevent duplicate assignments  
✅ Track event status (planning/ready/active/completed)

**6.4 Export & Generation**

✅ Generate PDF operational guide (matching provided format)  
✅ Export contact list as separate CSV  
✅ Email list for distribution  
✅ No contact info in PDF (privacy protection)  
✅ Downloadable files with structured naming

**6.5 Data Management**

✅ Complete offline operation  
✅ No cloud storage (all data in browser)  
✅ Export/import for backup and transfer  
✅ Version control through file exports

**7\. User Experience Considerations**

**7.1 Usability**

- **Drag-and-drop interface** for operator assignment
- **Visual indicators** for checkpoint staffing status
- **Auto-save** as user makes changes
- **Undo/Redo** capability for assignments
- **Keyboard shortcuts** for power users
- **Responsive design** (works on desktop and tablet)

**7.2 Validation & Warnings**

- Warn if checkpoint under-staffed
- Prevent assigning same operator to multiple checkpoints
- Validate GPS coordinates format
- Confirm before deleting volunteers/templates/events
- Check for conflicting event dates

**7.3 Accessibility**

- Clear labels for all form fields
- High contrast color scheme
- Keyboard navigation support
- Screen reader compatible
- Export formats are standard (PDF, CSV)

**8\. Implementation Phases**

**Phase 1: Core Foundation (Week 1-2)**

- Set up IndexedDB schema
- Implement volunteer CRUD operations
- CSV import/export for volunteers
- Basic UI framework and navigation

**Phase 2: Template System (Week 3-4)**

- Event template CRUD operations
- Checkpoint management
- Template import/export (JSON)
- Base station configuration

**Phase 3: Event Management (Week 5-6)**

- Create event from template
- Operator assignment interface
- Drag-and-drop functionality
- Validation and warnings

**Phase 4: Export & PDF Generation (Week 7-8)**

- PDF generation with jsPDF
- Match existing format structure
- Contact list export (CSV)
- File naming and organization

**Phase 5: Polish & Testing (Week 9-10)**

- Offline capability with Service Worker
- UI/UX refinements
- Comprehensive testing
- User documentation

**9\. File Structure**

wicen-event-manager/  
│  
├── index.html # Main application file  
├── styles.css # Application styling  
├── app.js # Main application logic  
│  
├── js/  
│ ├── db.js # IndexedDB operations  
│ ├── volunteers.js # Volunteer management  
│ ├── templates.js # Template management  
│ ├── events.js # Event management  
│ ├── pdf-generator.js # PDF generation logic  
│ ├── import-export.js # CSV/JSON import/export  
│ └── ui.js # UI helper functions  
│  
├── lib/  
│ ├── jspdf.min.js # PDF generation library  
│ ├── jspdf.plugin.autotable.min.js  
│ └── papaparse.min.js # CSV parsing library  
│  
├── sw.js # Service Worker for offline  
│  
└── docs/  
├── user-guide.md # User documentation  
└── template-format.md # Template JSON format spec  

**10\. Sample Templates (Pre-configured)**

The application will ship with sample templates for the four events provided:

- **Brisbane Trail Marathon**
  - 6 checkpoints (CP1, CP1A, CP2, CP3, CP4, CP5)
  - Enoggera Reservoir base
  - 147.125 MHz + offset
- **Lake Manchester Trail**
  - 3 checkpoints (CP2, CP3, CP4 - shared locations)
  - Lake Manchester Reserve base
  - 147.500 MHz simplex
- **Pinnacles Classic**
  - 1 checkpoint (CP1 - Water Tank)
  - Brisbane Forest Park base
  - 147.500 MHz simplex
- **Mt Glorious Mountain Trails**
  - 5 locations (Start, CP1-4, Repeater Site)
  - Maiala Picnic Area base
  - 147.175 MHz + offset

**11\. Security & Privacy**

**11.1 Data Privacy**

- No data leaves the local computer
- No analytics or tracking
- Contact information stored only locally
- PDF exports exclude contact details by default
- Contacts exported separately for coordinator use only

**11.2 Data Backup Recommendations**

- Regular JSON exports of all data
- Store backups on external drive or cloud storage (user's choice)
- Version control for templates
- Event archives after completion

**12\. Future Enhancements (Optional)**

**Phase 2 Features**

- **Map View**: Display checkpoints on interactive map
- **Availability Tracking**: Operators mark availability for events
- **Automated Email**: Generate draft emails with guide attached
- **Mobile App**: Native app for field use
- **Print Checkpoint Cards**: Individual cards for each checkpoint
- **QR Codes**: For quick access to digital guides
- **Multi-language Support**: For international events

**Advanced Features**

- **Event History**: Track operator participation across events
- **Statistics**: Operator assignments over time
- **Template Versioning**: Track changes to templates
- **Collaborative Editing**: Multiple coordinators (requires server)

**Conclusion**

This solution provides a **comprehensive, offline-capable web application** for managing WICEN volunteer operator assignments across multiple racing events. The system prioritizes:

- **Complete local operation** (no external data storage)
- **Reusable templates** for recurring events
- **Efficient operator allocation** with visual feedback
- **Professional PDF export** matching existing format
- **Privacy protection** (separate contact exports)
- **Portability** (single HTML file or simple hosting)

The application streamlines the current manual process while maintaining the proven structure of the existing operational guides, enabling Paul and the WICEN coordination team to efficiently manage volunteer assignments and generate professional documentation for trail running events.  

⁂

- Lake-Manchester-Trails-2025-Opertor-Instruction.pdf

- Opertor-Insructions-Brisbane-Trails-Marathon-27-April-2025.pdf

- Pinnacles-Classic-2025-Operator-Instruction.pdf

- WICEN-Mt-Glorious-Trail-2025.pdf