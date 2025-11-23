/**
 * Import/Export Module
 * Handles CSV and JSON import/export operations
 */

import { 
    exportAllData, 
    importAllData,
    getAllVolunteers,
    getAllEventTemplates,
    getAllEvents
} from './db.js';
import { 
    showSuccess, 
    showError,
    showModal
} from './ui.js';
import { 
    downloadFile, 
    readFileAsText,
    arrayToCSV,
    sanitizeFilename,
    getCurrentTimestamp
} from './utils.js';

/**
 * Export volunteers to CSV
 */
export async function exportVolunteersCSV() {
    try {
        const volunteers = await getAllVolunteers();
        
        if (volunteers.length === 0) {
            showError('No volunteers to export');
            return;
        }
        
        const headers = ['callsign', 'firstName', 'lastName', 'email', 'phone', 'role'];
        const csv = arrayToCSV(volunteers, headers);
        
        const filename = `volunteers-export-${new Date().toISOString().split('T')[0]}.csv`;
        downloadFile(csv, filename, 'text/csv');
        
        showSuccess(`Exported ${volunteers.length} volunteers`, 'Export Successful');
    } catch (error) {
        console.error('Export volunteers error:', error);
        showError('Failed to export volunteers: ' + error.message);
    }
}

/**
 * Import volunteers from CSV
 */
export async function importVolunteersCSV(file) {
    // TODO: Implement CSV import with Papa Parse
    console.log('Import volunteers from CSV:', file);
}

/**
 * Export event template to JSON
 */
export async function exportTemplateJSON(templateId) {
    // TODO: Implement template export
    console.log('Export template to JSON:', templateId);
}

/**
 * Import event template from JSON
 */
export async function importTemplateJSON(file) {
    // TODO: Implement template import
    console.log('Import template from JSON:', file);
}

/**
 * Export all data to JSON
 */
export async function exportAllDataJSON() {
    try {
        const data = await exportAllData();
        
        const json = JSON.stringify(data, null, 2);
        const filename = `wicen-backup-${new Date().toISOString().split('T')[0]}.json`;
        
        downloadFile(json, filename, 'application/json');
        
        showSuccess('All data exported successfully', 'Backup Created');
    } catch (error) {
        console.error('Export all data error:', error);
        showError('Failed to export data: ' + error.message);
    }
}

/**
 * Import all data from JSON
 */
export async function importAllDataJSON(file) {
    // TODO: Implement full data import
    console.log('Import all data from JSON:', file);
}

/**
 * Export contact list for event
 */
export async function exportEventContacts(eventId, format = 'csv') {
    // TODO: Implement contact export
    console.log('Export event contacts:', eventId, format);
}

// Export all functions
export default {
    exportVolunteersCSV,
    importVolunteersCSV,
    exportTemplateJSON,
    importTemplateJSON,
    exportAllDataJSON,
    importAllDataJSON,
    exportEventContacts
};
