# WICEN Event Operator Management System

A web-based, offline-capable application for managing volunteer operator assignments across multiple WICEN trail running events.

## 🎯 Features

- **Complete Offline Functionality** - All data stored locally in browser IndexedDB
- **Volunteer Management** - Import, manage, and track volunteer operators
- **Event Templates** - Create reusable templates for recurring events
- **Event Planning** - Create events from templates and assign operators
- **Drag-and-Drop Assignment** - Intuitive operator assignment interface
- **PDF Generation** - Professional operational guides matching existing format
- **Privacy Protection** - Contact information exported separately from PDFs
- **Import/Export** - CSV and JSON support for data portability

## 🚀 Quick Start

### Option 1: Open Directly in Browser

1. Download or clone this repository
2. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)
3. The application will initialize and be ready to use

### Option 2: Run with Local Server

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📋 Getting Started

### 1. Import Volunteers

- Navigate to **Volunteers** section
- Click **Import CSV**
- Select your volunteer CSV file with format:
  ```csv
  callsign,firstName,lastName,email,phone,role
  VK4PMC,Paul,McDonald,paul@example.com,0434052206,coordinator
  ```

### 2. Create Event Templates

- Navigate to **Event Templates**
- Click **Create New Template**
- Follow the 5-step wizard:
  1. Basic Information
  2. Base Station Configuration
  3. Checkpoint Management
  4. Communication Procedures
  5. Safety & Emergency Contacts

### 3. Create Events

- Navigate to **Events**
- Click **Create New Event**
- Select a template
- Set date and times
- Assign operators to checkpoints

### 4. Generate Documents

- Open your event
- Click **Generate PDF** for operational guide
- Click **Export Contacts** for email distribution list

## 🗂️ Project Structure

```
wicen-event-manager/
├── index.html              # Main application entry point
├── styles.css              # Application styles
├── app.js                  # Main application logic
├── sw.js                   # Service Worker for offline support
├── js/
│   ├── db.js              # IndexedDB database layer
│   ├── utils.js           # Utility functions
│   ├── ui.js              # UI helper functions
│   ├── volunteers.js      # Volunteer management
│   ├── templates.js       # Template management
│   ├── events.js          # Event management
│   ├── pdf-generator.js   # PDF generation
│   └── import-export.js   # Import/export functionality
├── templates/             # PDF template files
│   ├── pdf-template-main.html
│   ├── pdf-generator.js
│   └── pdf-template-data-structure.js
├── docs/                  # Documentation
│   ├── TODO.md           # Development progress tracker
│   ├── Solution Design.md # Solution design document
│   ├── userflow-volunteers.md
│   ├── userflow-templates.md
│   ├── userflow-events.md
│   └── userflow-export.md
├── tests/                 # Test suite
└── README.md             # This file
```

## 💾 Data Storage

All data is stored locally in your browser using IndexedDB:

- **Volunteers** - Operator information and contact details
- **Event Templates** - Reusable event configurations
- **Events** - Event instances with operator assignments
- **Settings** - Application preferences

### Backup & Restore

**Important:** Regular backups are recommended!

1. Navigate to **Export / Import**
2. Click **Create Backup Now**
3. Save the JSON file to a secure location
4. To restore, click **Restore from Backup** and select your backup file

## 📱 Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

**Required Features:**
- IndexedDB
- Service Workers
- ES6 Modules
- File API

## 🔒 Privacy & Security

- **No Cloud Storage** - All data stays on your computer
- **No Analytics** - No tracking or data collection
- **Contact Protection** - Contact details exported separately from PDFs
- **Local Only** - No network requests after initial load

## 📖 User Guides

Detailed user guides are available in the `docs/` directory:

- [Volunteer Management Guide](docs/userflow-volunteers.md)
- [Event Templates Guide](docs/userflow-templates.md)
- [Event Planning Guide](docs/userflow-events.md)
- [Export & PDF Guide](docs/userflow-export.md)

## 🛠️ Development

### Technology Stack

- **Frontend:** Vanilla JavaScript (ES6 Modules)
- **Storage:** IndexedDB
- **Offline:** Service Workers
- **PDF:** jsPDF + jsPDF-AutoTable
- **CSV:** Papa Parse
- **Templates:** Handlebars.js
- **Testing:** Jest
- **Linting:** ESLint 9
- **CI/CD:** GitHub Actions

### Development Status

See [TODO.md](docs/TODO.md) for current development progress.

**Current Status:** Phase 1 Complete ✅
- ✅ Core foundation and project structure
- ✅ Database layer with IndexedDB
- ✅ UI framework and navigation
- ✅ Service Worker for offline support
- ✅ CI/CD pipeline with GitHub Actions
- ✅ Test suite with Jest
- ⏳ Volunteer management (in progress)

### Running Tests

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix
```

### CI/CD Pipeline

The project uses GitHub Actions for continuous integration and deployment:

**Test Workflow** (`.github/workflows/test.yml`)
- Runs on push to main/develop branches
- Tests on Node.js 18.x and 20.x
- Executes linter and test suite
- Uploads coverage reports to Codecov

**Deploy Workflow** (`.github/workflows/deploy.yml`)
- Runs on push to main branch
- Runs tests before deployment
- Deploys to GitHub Pages automatically
- Accessible at: `https://[username].github.io/wicen_organiser`

### Setting Up GitHub Pages Deployment

1. Go to repository Settings → Pages
2. Set Source to "GitHub Actions"
3. Push to main branch to trigger deployment
4. Access your app at the provided URL

### Contributing

This is a custom application for WICEN operations. For modifications or enhancements, please:

1. Review the [Solution Design](docs/Solution%20Design.md)
3. Test thoroughly in offline mode
4. Ensure data privacy is maintained

## 📄 Sample Templates

The application includes pre-configured templates for:

1. **Brisbane Trail Marathon** - 6 checkpoints, Enoggera Reservoir base
2. **Mt Glorious Mountain Trails** - 5 locations, Maiala Picnic Area base
3. **Lake Manchester Trail** - 3 checkpoints, Lake Manchester Reserve base
4. **Pinnacles Classic** - 1 checkpoint, Brisbane Forest Park base

## 🐛 Troubleshooting

### Application won't load
- Check browser console for errors
- Ensure JavaScript is enabled
- Try clearing browser cache
- Use a supported browser

### Data not saving
- Check if IndexedDB is enabled
- Ensure sufficient storage space
- Check browser privacy settings

### PDF generation fails
- Ensure all operators are assigned
- Check for missing checkpoint data
- Verify GPS coordinates are valid

### Import fails
- Check CSV format matches expected structure
- Ensure no duplicate callsigns
- Verify all required fields are present

## 📞 Support

For issues or questions:

- Review the user guides in `docs/`
- Check the troubleshooting section above
- Contact: Paul McDonald (VK4PMC) - VK4PMCPaul@outlook.com

## 📜 License

Copyright © 2025 WICEN Queensland
Custom application for WICEN event management operations.

## 🙏 Acknowledgments

- WICEN Queensland volunteers
- Trail running event organizers
- Open source libraries: jsPDF, Papa Parse, Handlebars.js

---

**Version:** 1.0.0  
**Last Updated:** January 2025  
**Status:** Active Development
