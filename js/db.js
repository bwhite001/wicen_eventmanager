/**
 * Database Layer - IndexedDB Operations
 * Handles all data persistence for the WICEN Event Manager
 */

import { generateUUID, getCurrentTimestamp, logError } from './utils.js';

const DB_NAME = 'wicen-event-manager';
const DB_VERSION = 1;

let db = null;

/**
 * Initialize IndexedDB connection
 * @returns {Promise<IDBDatabase>} Database instance
 */
export async function initDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onerror = () => {
            logError('Database', request.error);
            reject(request.error);
        };
        
        request.onsuccess = () => {
            db = request.result;
            console.log('Database initialized successfully');
            resolve(db);
        };
        
        request.onupgradeneeded = (event) => {
            const database = event.target.result;
            
            // Create Volunteers object store
            if (!database.objectStoreNames.contains('volunteers')) {
                const volunteerStore = database.createObjectStore('volunteers', { keyPath: 'id' });
                volunteerStore.createIndex('callsign', 'callsign', { unique: true });
                volunteerStore.createIndex('email', 'email', { unique: false });
                volunteerStore.createIndex('role', 'role', { unique: false });
                volunteerStore.createIndex('active', 'active', { unique: false });
            }
            
            // Create Event Templates object store
            if (!database.objectStoreNames.contains('eventTemplates')) {
                const templateStore = database.createObjectStore('eventTemplates', { keyPath: 'id' });
                templateStore.createIndex('name', 'name', { unique: false });
                templateStore.createIndex('isTemplate', 'isTemplate', { unique: false });
            }
            
            // Create Events object store
            if (!database.objectStoreNames.contains('events')) {
                const eventStore = database.createObjectStore('events', { keyPath: 'id' });
                eventStore.createIndex('eventDate', 'eventDate', { unique: false });
                eventStore.createIndex('templateId', 'templateId', { unique: false });
                eventStore.createIndex('status', 'status', { unique: false });
                eventStore.createIndex('name', 'name', { unique: false });
            }
            
            // Create App Settings object store
            if (!database.objectStoreNames.contains('appSettings')) {
                database.createObjectStore('appSettings', { keyPath: 'key' });
            }
            
            console.log('Database schema created');
        };
    });
}

/**
 * Get database instance
 * @returns {IDBDatabase} Database instance
 */
function getDB() {
    if (!db) {
        throw new Error('Database not initialized. Call initDatabase() first.');
    }
    return db;
}

// ============================================
// VOLUNTEERS CRUD OPERATIONS
// ============================================

/**
 * Create a new volunteer
 * @param {Object} volunteerData - Volunteer data
 * @returns {Promise<Object>} Created volunteer
 */
export async function createVolunteer(volunteerData) {
    const database = getDB();
    
    const volunteer = {
        id: generateUUID(),
        callsign: volunteerData.callsign.toUpperCase(),
        firstName: volunteerData.firstName,
        lastName: volunteerData.lastName,
        email: volunteerData.email || '',
        phone: volunteerData.phone || '',
        role: volunteerData.role || 'operator',
        active: volunteerData.active !== undefined ? volunteerData.active : true,
        notes: volunteerData.notes || '',
        createdAt: getCurrentTimestamp(),
        updatedAt: getCurrentTimestamp()
    };
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['volunteers'], 'readwrite');
        const store = transaction.objectStore('volunteers');
        const request = store.add(volunteer);
        
        request.onsuccess = () => resolve(volunteer);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get volunteer by ID
 * @param {string} id - Volunteer ID
 * @returns {Promise<Object>} Volunteer object
 */
export async function getVolunteer(id) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['volunteers'], 'readonly');
        const store = transaction.objectStore('volunteers');
        const request = store.get(id);
        
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get volunteer by callsign
 * @param {string} callsign - Volunteer callsign
 * @returns {Promise<Object>} Volunteer object
 */
export async function getVolunteerByCallsign(callsign) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['volunteers'], 'readonly');
        const store = transaction.objectStore('volunteers');
        const index = store.index('callsign');
        const request = index.get(callsign.toUpperCase());
        
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get all volunteers
 * @param {Object} filters - Optional filters
 * @returns {Promise<Array>} Array of volunteers
 */
export async function getAllVolunteers(filters = {}) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['volunteers'], 'readonly');
        const store = transaction.objectStore('volunteers');
        const request = store.getAll();
        
        request.onsuccess = () => {
            let volunteers = request.result;
            
            // Apply filters
            if (filters.role) {
                volunteers = volunteers.filter(v => v.role === filters.role);
            }
            if (filters.active !== undefined) {
                volunteers = volunteers.filter(v => v.active === filters.active);
            }
            if (filters.search) {
                const term = filters.search.toLowerCase();
                volunteers = volunteers.filter(v => 
                    v.callsign.toLowerCase().includes(term) ||
                    v.firstName.toLowerCase().includes(term) ||
                    v.lastName.toLowerCase().includes(term) ||
                    (v.email && v.email.toLowerCase().includes(term))
                );
            }
            
            resolve(volunteers);
        };
        request.onerror = () => reject(request.error);
    });
}

/**
 * Update volunteer
 * @param {string} id - Volunteer ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<Object>} Updated volunteer
 */
export async function updateVolunteer(id, updates) {
    const database = getDB();
    const volunteer = await getVolunteer(id);
    
    if (!volunteer) {
        throw new Error('Volunteer not found');
    }
    
    const updated = {
        ...volunteer,
        ...updates,
        id: volunteer.id, // Ensure ID doesn't change
        callsign: volunteer.callsign, // Callsign cannot be changed
        updatedAt: getCurrentTimestamp()
    };
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['volunteers'], 'readwrite');
        const store = transaction.objectStore('volunteers');
        const request = store.put(updated);
        
        request.onsuccess = () => resolve(updated);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Delete volunteer
 * @param {string} id - Volunteer ID
 * @returns {Promise<void>}
 */
export async function deleteVolunteer(id) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['volunteers'], 'readwrite');
        const store = transaction.objectStore('volunteers');
        const request = store.delete(id);
        
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

/**
 * Check if volunteer is assigned to any events
 * @param {string} volunteerId - Volunteer ID
 * @returns {Promise<Array>} Array of events volunteer is assigned to
 */
export async function getVolunteerAssignments(volunteerId) {
    const events = await getAllEvents();
    
    return events.filter(event => {
        // Check base station assignments
        const inBase = event.baseStationOperators?.some(op => op.volunteerId === volunteerId);
        
        // Check checkpoint assignments
        const inCheckpoints = event.assignments?.some(assignment => 
            assignment.operators.some(op => op.volunteerId === volunteerId)
        );
        
        return inBase || inCheckpoints;
    });
}

// ============================================
// EVENT TEMPLATES CRUD OPERATIONS
// ============================================

/**
 * Create event template
 * @param {Object} templateData - Template data
 * @returns {Promise<Object>} Created template
 */
export async function createEventTemplate(templateData) {
    const database = getDB();
    
    const template = {
        id: generateUUID(),
        name: templateData.name,
        description: templateData.description || '',
        isTemplate: true,
        checkpoints: templateData.checkpoints || [],
        baseStation: templateData.baseStation,
        procedures: templateData.procedures || {},
        safetyRequirements: templateData.safetyRequirements || [],
        emergencyContacts: templateData.emergencyContacts || [],
        createdAt: getCurrentTimestamp(),
        updatedAt: getCurrentTimestamp()
    };
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['eventTemplates'], 'readwrite');
        const store = transaction.objectStore('eventTemplates');
        const request = store.add(template);
        
        request.onsuccess = () => resolve(template);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get event template by ID
 * @param {string} id - Template ID
 * @returns {Promise<Object>} Template object
 */
export async function getEventTemplate(id) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['eventTemplates'], 'readonly');
        const store = transaction.objectStore('eventTemplates');
        const request = store.get(id);
        
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get all event templates
 * @returns {Promise<Array>} Array of templates
 */
export async function getAllEventTemplates() {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['eventTemplates'], 'readonly');
        const store = transaction.objectStore('eventTemplates');
        const request = store.getAll();
        
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Update event template
 * @param {string} id - Template ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<Object>} Updated template
 */
export async function updateEventTemplate(id, updates) {
    const database = getDB();
    const template = await getEventTemplate(id);
    
    if (!template) {
        throw new Error('Template not found');
    }
    
    const updated = {
        ...template,
        ...updates,
        id: template.id,
        updatedAt: getCurrentTimestamp()
    };
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['eventTemplates'], 'readwrite');
        const store = transaction.objectStore('eventTemplates');
        const request = store.put(updated);
        
        request.onsuccess = () => resolve(updated);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Delete event template
 * @param {string} id - Template ID
 * @returns {Promise<void>}
 */
export async function deleteEventTemplate(id) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['eventTemplates'], 'readwrite');
        const store = transaction.objectStore('eventTemplates');
        const request = store.delete(id);
        
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

// ============================================
// EVENTS CRUD OPERATIONS
// ============================================

/**
 * Create event from template
 * @param {Object} eventData - Event data
 * @returns {Promise<Object>} Created event
 */
export async function createEvent(eventData) {
    const database = getDB();
    
    const event = {
        id: generateUUID(),
        templateId: eventData.templateId,
        name: eventData.name,
        eventDate: eventData.eventDate,
        startTime: eventData.startTime,
        setupTime: eventData.setupTime || '',
        status: eventData.status || 'draft',
        checkpoints: eventData.checkpoints || [],
        baseStation: eventData.baseStation,
        assignments: eventData.assignments || [],
        baseStationOperators: eventData.baseStationOperators || [],
        notes: eventData.notes || '',
        createdAt: getCurrentTimestamp(),
        updatedAt: getCurrentTimestamp()
    };
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['events'], 'readwrite');
        const store = transaction.objectStore('events');
        const request = store.add(event);
        
        request.onsuccess = () => resolve(event);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get event by ID
 * @param {string} id - Event ID
 * @returns {Promise<Object>} Event object
 */
export async function getEvent(id) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['events'], 'readonly');
        const store = transaction.objectStore('events');
        const request = store.get(id);
        
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Get all events
 * @param {Object} filters - Optional filters
 * @returns {Promise<Array>} Array of events
 */
export async function getAllEvents(filters = {}) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['events'], 'readonly');
        const store = transaction.objectStore('events');
        const request = store.getAll();
        
        request.onsuccess = () => {
            let events = request.result;
            
            // Apply filters
            if (filters.status) {
                events = events.filter(e => e.status === filters.status);
            }
            if (filters.templateId) {
                events = events.filter(e => e.templateId === filters.templateId);
            }
            if (filters.upcoming) {
                const today = new Date().toISOString().split('T')[0];
                events = events.filter(e => e.eventDate >= today);
            }
            if (filters.past) {
                const today = new Date().toISOString().split('T')[0];
                events = events.filter(e => e.eventDate < today);
            }
            
            // Sort by date (most recent first)
            events.sort((a, b) => new Date(b.eventDate) - new Date(a.eventDate));
            
            resolve(events);
        };
        request.onerror = () => reject(request.error);
    });
}

/**
 * Update event
 * @param {string} id - Event ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<Object>} Updated event
 */
export async function updateEvent(id, updates) {
    const database = getDB();
    const event = await getEvent(id);
    
    if (!event) {
        throw new Error('Event not found');
    }
    
    const updated = {
        ...event,
        ...updates,
        id: event.id,
        updatedAt: getCurrentTimestamp()
    };
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['events'], 'readwrite');
        const store = transaction.objectStore('events');
        const request = store.put(updated);
        
        request.onsuccess = () => resolve(updated);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Delete event
 * @param {string} id - Event ID
 * @returns {Promise<void>}
 */
export async function deleteEvent(id) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['events'], 'readwrite');
        const store = transaction.objectStore('events');
        const request = store.delete(id);
        
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

// ============================================
// APP SETTINGS OPERATIONS
// ============================================

/**
 * Get app setting
 * @param {string} key - Setting key
 * @returns {Promise<any>} Setting value
 */
export async function getSetting(key) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['appSettings'], 'readonly');
        const store = transaction.objectStore('appSettings');
        const request = store.get(key);
        
        request.onsuccess = () => resolve(request.result?.value);
        request.onerror = () => reject(request.error);
    });
}

/**
 * Set app setting
 * @param {string} key - Setting key
 * @param {any} value - Setting value
 * @returns {Promise<void>}
 */
export async function setSetting(key, value) {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['appSettings'], 'readwrite');
        const store = transaction.objectStore('appSettings');
        const request = store.put({ key, value });
        
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

// ============================================
// BULK OPERATIONS
// ============================================

/**
 * Import volunteers from array
 * @param {Array} volunteers - Array of volunteer objects
 * @returns {Promise<Object>} Import results
 */
export async function bulkImportVolunteers(volunteers) {
    const results = {
        imported: 0,
        skipped: 0,
        errors: []
    };
    
    for (const volunteerData of volunteers) {
        try {
            // Check if callsign already exists
            const existing = await getVolunteerByCallsign(volunteerData.callsign);
            if (existing) {
                results.skipped++;
                results.errors.push({
                    row: volunteerData,
                    error: 'Duplicate callsign'
                });
                continue;
            }
            
            await createVolunteer(volunteerData);
            results.imported++;
        } catch (error) {
            results.errors.push({
                row: volunteerData,
                error: error.message
            });
        }
    }
    
    return results;
}

/**
 * Export all data as JSON
 * @returns {Promise<Object>} All data
 */
export async function exportAllData() {
    const [volunteers, templates, events, settings] = await Promise.all([
        getAllVolunteers(),
        getAllEventTemplates(),
        getAllEvents(),
        getAllSettings()
    ]);
    
    return {
        version: DB_VERSION,
        exportDate: getCurrentTimestamp(),
        volunteers,
        templates,
        events,
        settings
    };
}

/**
 * Get all settings
 * @returns {Promise<Object>} All settings
 */
async function getAllSettings() {
    const database = getDB();
    
    return new Promise((resolve, reject) => {
        const transaction = database.transaction(['appSettings'], 'readonly');
        const store = transaction.objectStore('appSettings');
        const request = store.getAll();
        
        request.onsuccess = () => {
            const settings = {};
            request.result.forEach(item => {
                settings[item.key] = item.value;
            });
            resolve(settings);
        };
        request.onerror = () => reject(request.error);
    });
}

/**
 * Import all data from JSON
 * @param {Object} data - Data to import
 * @returns {Promise<Object>} Import results
 */
export async function importAllData(data) {
    const results = {
        volunteers: { imported: 0, skipped: 0 },
        templates: { imported: 0, skipped: 0 },
        events: { imported: 0, skipped: 0 }
    };
    
    // Import volunteers
    if (data.volunteers) {
        for (const volunteer of data.volunteers) {
            try {
                const existing = await getVolunteerByCallsign(volunteer.callsign);
                if (!existing) {
                    await createVolunteer(volunteer);
                    results.volunteers.imported++;
                } else {
                    results.volunteers.skipped++;
                }
            } catch (error) {
                logError('Import Volunteer', error);
            }
        }
    }
    
    // Import templates
    if (data.templates) {
        for (const template of data.templates) {
            try {
                await createEventTemplate(template);
                results.templates.imported++;
            } catch (error) {
                logError('Import Template', error);
            }
        }
    }
    
    // Import events
    if (data.events) {
        for (const event of data.events) {
            try {
                await createEvent(event);
                results.events.imported++;
            } catch (error) {
                logError('Import Event', error);
            }
        }
    }
    
    return results;
}

// Export database instance getter
export { getDB };
