/**
 * WICEN Event Manager - Main Application
 * Entry point and application initialization
 */

import { initDatabase } from './js/db.js';
import { 
    initNavigation, 
    initOfflineIndicator, 
    hideLoading, 
    showError,
    onPageChange,
    renderPageContent,
    setHeaderActions
} from './js/ui.js';
import { checkBrowserSupport, logError } from './js/utils.js';

// ============================================
// APPLICATION INITIALIZATION
// ============================================

/**
 * Initialize the application
 */
async function initApp() {
    try {
        console.log('🚀 Initializing WICEN Event Manager...');
        
        // Check browser support
        const support = checkBrowserSupport();
        if (!support.indexedDB) {
            throw new Error('Your browser does not support IndexedDB. Please use a modern browser.');
        }
        
        // Initialize database
        console.log('📦 Initializing database...');
        await initDatabase();
        
        // Initialize UI components
        console.log('🎨 Initializing UI...');
        initNavigation();
        initOfflineIndicator();
        
        // Register page handlers
        registerPageHandlers();
        
        // Check if first run
        await checkFirstRun();
        
        // Load dashboard
        loadDashboard();
        
        // Hide loading screen and show app
        hideLoading();
        document.getElementById('app').style.display = 'flex';
        
        console.log('✅ Application initialized successfully');
        
    } catch (error) {
        logError('App Initialization', error);
        showError(
            'Failed to initialize application: ' + error.message,
            'Initialization Error'
        );
    }
}

/**
 * Register page change handlers
 */
function registerPageHandlers() {
    onPageChange('dashboard', loadDashboard);
    onPageChange('volunteers', loadVolunteers);
    onPageChange('templates', loadTemplates);
    onPageChange('events', loadEvents);
    onPageChange('export', loadExport);
}

/**
 * Check if this is the first run
 */
async function checkFirstRun() {
    // This will be implemented to show welcome screen
    // and seed sample templates on first run
    console.log('Checking first run status...');
}

// ============================================
// PAGE LOADERS
// ============================================

/**
 * Load Dashboard page
 */
function loadDashboard() {
    console.log('Loading Dashboard...');
    
    setHeaderActions(`
        <button class="btn btn-primary" id="btn-create-event">
            <span>➕</span> Create New Event
        </button>
    `);
    
    renderPageContent(`
        <div class="dashboard-container">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                <div class="card">
                    <div class="card-body">
                        <h3 style="font-size: 2rem; margin-bottom: 0.5rem;">0</h3>
                        <p class="text-secondary">Total Volunteers</p>
                    </div>
                </div>
                <div class="card">
                    <div class="card-body">
                        <h3 style="font-size: 2rem; margin-bottom: 0.5rem;">0</h3>
                        <p class="text-secondary">Event Templates</p>
                    </div>
                </div>
                <div class="card">
                    <div class="card-body">
                        <h3 style="font-size: 2rem; margin-bottom: 0.5rem;">0</h3>
                        <p class="text-secondary">Upcoming Events</p>
                    </div>
                </div>
                <div class="card">
                    <div class="card-body">
                        <h3 style="font-size: 2rem; margin-bottom: 0.5rem;">0</h3>
                        <p class="text-secondary">Past Events</p>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Quick Start</h3>
                </div>
                <div class="card-body">
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div style="padding: 1rem; border: 1px solid var(--color-border); border-radius: var(--radius-md);">
                            <h4 style="margin-bottom: 0.5rem;">1. Import Volunteers</h4>
                            <p class="text-secondary" style="margin-bottom: 1rem;">Start by importing your volunteer operator list from a CSV file.</p>
                            <button class="btn btn-primary btn-sm" id="btn-quick-import">
                                Import Volunteers
                            </button>
                        </div>
                        <div style="padding: 1rem; border: 1px solid var(--color-border); border-radius: var(--radius-md);">
                            <h4 style="margin-bottom: 0.5rem;">2. Create Event Templates</h4>
                            <p class="text-secondary" style="margin-bottom: 1rem;">Set up reusable templates for your recurring events.</p>
                            <button class="btn btn-primary btn-sm" id="btn-quick-template">
                                Create Template
                            </button>
                        </div>
                        <div style="padding: 1rem; border: 1px solid var(--color-border); border-radius: var(--radius-md);">
                            <h4 style="margin-bottom: 0.5rem;">3. Plan Your Event</h4>
                            <p class="text-secondary" style="margin-bottom: 1rem;">Create an event from a template and assign operators.</p>
                            <button class="btn btn-primary btn-sm" id="btn-quick-event">
                                Create Event
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card mt-lg">
                <div class="card-header">
                    <h3 class="card-title">Recent Activity</h3>
                </div>
                <div class="card-body">
                    <p class="text-center text-muted" style="padding: 2rem;">
                        No recent activity
                    </p>
                </div>
            </div>
        </div>
    `);
    
    // Attach event listeners
    attachDashboardListeners();
}

/**
 * Attach dashboard event listeners
 */
function attachDashboardListeners() {
    const btnCreateEvent = document.getElementById('btn-create-event');
    const btnQuickImport = document.getElementById('btn-quick-import');
    const btnQuickTemplate = document.getElementById('btn-quick-template');
    const btnQuickEvent = document.getElementById('btn-quick-event');
    
    if (btnCreateEvent) {
        btnCreateEvent.addEventListener('click', () => {
            console.log('Create event clicked');
            // Will navigate to events page
        });
    }
    
    if (btnQuickImport) {
        btnQuickImport.addEventListener('click', () => {
            console.log('Quick import clicked');
            // Will navigate to volunteers page
        });
    }
    
    if (btnQuickTemplate) {
        btnQuickTemplate.addEventListener('click', () => {
            console.log('Quick template clicked');
            // Will navigate to templates page
        });
    }
    
    if (btnQuickEvent) {
        btnQuickEvent.addEventListener('click', () => {
            console.log('Quick event clicked');
            // Will navigate to events page
        });
    }
}

/**
 * Load Volunteers page
 */
function loadVolunteers() {
    console.log('Loading Volunteers...');
    
    setHeaderActions(`
        <button class="btn btn-outline" id="btn-import-volunteers">
            <span>📥</span> Import CSV
        </button>
        <button class="btn btn-primary" id="btn-add-volunteer">
            <span>➕</span> Add Volunteer
        </button>
    `);
    
    renderPageContent(`
        <div class="volunteers-container">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Volunteer Operators</h3>
                    <div style="display: flex; gap: 1rem;">
                        <input 
                            type="text" 
                            class="form-input" 
                            placeholder="Search volunteers..." 
                            id="search-volunteers"
                            style="width: 300px;"
                        >
                        <select class="form-select" id="filter-role" style="width: 150px;">
                            <option value="">All Roles</option>
                            <option value="coordinator">Coordinators</option>
                            <option value="operator">Operators</option>
                            <option value="base">Base Station</option>
                        </select>
                    </div>
                </div>
                <div class="card-body">
                    <div id="volunteers-list">
                        <p class="text-center text-muted" style="padding: 2rem;">
                            No volunteers found. Click "Import CSV" or "Add Volunteer" to get started.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    // This will be implemented in volunteers.js module
    console.log('Volunteers page loaded (placeholder)');
}

/**
 * Load Templates page
 */
function loadTemplates() {
    console.log('Loading Templates...');
    
    setHeaderActions(`
        <button class="btn btn-outline" id="btn-import-template">
            <span>📥</span> Import Template
        </button>
        <button class="btn btn-primary" id="btn-create-template">
            <span>➕</span> Create New Template
        </button>
    `);
    
    renderPageContent(`
        <div class="templates-container">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Event Templates</h3>
                    <input 
                        type="text" 
                        class="form-input" 
                        placeholder="Search templates..." 
                        id="search-templates"
                        style="width: 300px;"
                    >
                </div>
                <div class="card-body">
                    <div id="templates-list">
                        <p class="text-center text-muted" style="padding: 2rem;">
                            No templates found. Click "Create New Template" to get started.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    console.log('Templates page loaded (placeholder)');
}

/**
 * Load Events page
 */
function loadEvents() {
    console.log('Loading Events...');
    
    setHeaderActions(`
        <button class="btn btn-primary" id="btn-create-event-page">
            <span>➕</span> Create New Event
        </button>
    `);
    
    renderPageContent(`
        <div class="events-container">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Events</h3>
                    <div style="display: flex; gap: 1rem;">
                        <select class="form-select" id="filter-status" style="width: 150px;">
                            <option value="">All Status</option>
                            <option value="draft">Draft</option>
                            <option value="planning">Planning</option>
                            <option value="ready">Ready</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                        </select>
                        <select class="form-select" id="filter-timeframe" style="width: 150px;">
                            <option value="all">All Events</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="past">Past</option>
                        </select>
                    </div>
                </div>
                <div class="card-body">
                    <div id="events-list">
                        <p class="text-center text-muted" style="padding: 2rem;">
                            No events found. Click "Create New Event" to get started.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    console.log('Events page loaded (placeholder)');
}

/**
 * Load Export page
 */
function loadExport() {
    console.log('Loading Export...');
    
    setHeaderActions('');
    
    renderPageContent(`
        <div class="export-container">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">📤 Export Data</h3>
                    </div>
                    <div class="card-body">
                        <p class="text-secondary mb-md">Export your data for backup or transfer to another computer.</p>
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <button class="btn btn-outline" id="btn-export-volunteers">
                                Export Volunteers (CSV)
                            </button>
                            <button class="btn btn-outline" id="btn-export-templates">
                                Export Templates (JSON)
                            </button>
                            <button class="btn btn-outline" id="btn-export-events">
                                Export Events (JSON)
                            </button>
                            <button class="btn btn-primary" id="btn-export-all">
                                Export All Data (JSON)
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">📥 Import Data</h3>
                    </div>
                    <div class="card-body">
                        <p class="text-secondary mb-md">Import data from backup files or another installation.</p>
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <button class="btn btn-outline" id="btn-import-volunteers-csv">
                                Import Volunteers (CSV)
                            </button>
                            <button class="btn btn-outline" id="btn-import-template-json">
                                Import Template (JSON)
                            </button>
                            <button class="btn btn-primary" id="btn-import-all">
                                Import All Data (JSON)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card mt-lg">
                <div class="card-header">
                    <h3 class="card-title">💾 Backup & Restore</h3>
                </div>
                <div class="card-body">
                    <p class="text-secondary mb-md">
                        Regular backups are recommended to prevent data loss. All data is stored locally in your browser.
                    </p>
                    <div style="display: flex; gap: 1rem;">
                        <button class="btn btn-success" id="btn-create-backup">
                            <span>💾</span> Create Backup Now
                        </button>
                        <button class="btn btn-outline" id="btn-restore-backup">
                            <span>📂</span> Restore from Backup
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    console.log('Export page loaded (placeholder)');
}

// ============================================
// START APPLICATION
// ============================================

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Handle service worker registration (for offline support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('✅ Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('❌ Service Worker registration failed:', error);
            });
    });
}

// Export for debugging
window.WICENApp = {
    version: '1.0.0',
    loadDashboard,
    loadVolunteers,
    loadTemplates,
    loadEvents,
    loadExport
};
