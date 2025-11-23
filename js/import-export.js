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
    arrayToCSV,
    escapeHTML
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
export async function importVolunteersCSV() {
    return new Promise((resolve, reject) => {
        // Create file input
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.csv';

        input.onchange = async (e) => {
            const file = e.target.files[0];
            if (!file) {
                reject(new Error('No file selected'));
                return;
            }

            try {
                // Check if Papa Parse is available
                if (typeof Papa === 'undefined') {
                    throw new Error('Papa Parse library not loaded');
                }

                // Parse CSV file
                Papa.parse(file, {
                    header: true,
                    skipEmptyLines: true,
                    complete: async (results) => {
                        try {
                            await processCSVImport(results.data);
                            resolve();
                        } catch (error) {
                            reject(error);
                        }
                    },
                    error: (error) => {
                        reject(new Error('Failed to parse CSV: ' + error.message));
                    }
                });
            } catch (error) {
                reject(error);
            }
        };

        input.click();
    });
}

/**
 * Process CSV import data
 */
async function processCSVImport(data) {
    const { bulkImportVolunteers } = await import('./db.js');
    const { validateEmail, validatePhone, validateCallsign } = await import('./utils.js');

    // Validate CSV structure
    if (!data || data.length === 0) {
        showError('CSV file is empty');
        return;
    }

    // Check required headers
    const firstRow = data[0];
    const requiredHeaders = ['callsign', 'firstName', 'lastName'];
    const missingHeaders = requiredHeaders.filter(header => !(header in firstRow));

    if (missingHeaders.length > 0) {
        showError(`Missing required columns: ${missingHeaders.join(', ')}`);
        return;
    }

    // Validate and prepare data
    const validatedData = [];
    const errors = [];

    data.forEach((row, index) => {
        const rowNumber = index + 2; // +2 because index starts at 0 and we skip header row

        // Check required fields
        if (!row.callsign || !row.callsign.trim()) {
            errors.push({ row: rowNumber, error: 'Missing callsign' });
            return;
        }
        if (!row.firstName || !row.firstName.trim()) {
            errors.push({ row: rowNumber, error: 'Missing first name' });
            return;
        }
        if (!row.lastName || !row.lastName.trim()) {
            errors.push({ row: rowNumber, error: 'Missing last name' });
            return;
        }

        // Validate callsign format
        if (!validateCallsign(row.callsign)) {
            errors.push({ row: rowNumber, error: `Invalid callsign format: ${row.callsign}` });
            return;
        }

        // Validate email if provided
        if (row.email && row.email.trim() && !validateEmail(row.email)) {
            errors.push({ row: rowNumber, error: `Invalid email format: ${row.email}` });
            return;
        }

        // Validate phone if provided
        if (row.phone && row.phone.trim() && !validatePhone(row.phone)) {
            errors.push({ row: rowNumber, error: `Invalid phone format: ${row.phone}` });
            return;
        }

        // Add to validated data
        validatedData.push({
            callsign: row.callsign.trim().toUpperCase(),
            firstName: row.firstName.trim(),
            lastName: row.lastName.trim(),
            email: row.email ? row.email.trim() : '',
            phone: row.phone ? row.phone.trim() : '',
            role: row.role && ['coordinator', 'operator', 'base'].includes(row.role.toLowerCase())
                ? row.role.toLowerCase()
                : 'operator',
            notes: row.notes ? row.notes.trim() : '',
            active: row.active !== undefined ? row.active === 'true' || row.active === '1' : true
        });
    });

    // If there are validation errors, show them
    if (errors.length > 0 && validatedData.length === 0) {
        showImportErrorsModal(errors, 0, 0);
        return;
    }

    // Import validated data
    const results = await bulkImportVolunteers(validatedData);

    // Show results
    showImportResultsModal(results, errors);
}

/**
 * Show import results modal
 */
function showImportResultsModal(results, validationErrors = []) {
    const hasErrors = results.errors.length > 0 || validationErrors.length > 0;

    let errorDetails = '';
    if (hasErrors) {
        errorDetails = '<div class="import-errors"><h4>Issues Found:</h4><ul>';

        // Add validation errors
        validationErrors.forEach(error => {
            errorDetails += `<li>Row ${error.row}: ${escapeHTML(error.error)}</li>`;
        });

        // Add import errors
        results.errors.forEach(error => {
            errorDetails += `<li>${escapeHTML(error.error)}: ${escapeHTML(error.row.callsign || 'Unknown')}</li>`;
        });

        errorDetails += '</ul></div>';
    }

    const content = `
        <div class="import-results">
            <div class="import-summary ${hasErrors ? 'has-errors' : 'success'}">
                <h3>${hasErrors ? '⚠️' : '✅'} Import ${hasErrors ? 'Completed with Issues' : 'Successful'}</h3>
                <div class="import-stats">
                    <div class="stat">
                        <span class="stat-value">${results.imported}</span>
                        <span class="stat-label">Imported</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${results.skipped}</span>
                        <span class="stat-label">Skipped</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${results.errors.length + validationErrors.length}</span>
                        <span class="stat-label">Errors</span>
                    </div>
                </div>
            </div>
            ${errorDetails}
            ${results.skipped > 0 ? '<p class="text-muted"><small>Skipped volunteers have duplicate callsigns.</small></p>' : ''}
        </div>
    `;

    showModal({
        title: 'CSV Import Results',
        content,
        buttons: [
            { label: 'Close', action: 'close', class: 'btn-primary' }
        ]
    });

    // Show success toast if any were imported
    if (results.imported > 0) {
        showSuccess(`Successfully imported ${results.imported} volunteer${results.imported !== 1 ? 's' : ''}`, 'Import Complete');
    }
}

/**
 * Show import errors modal
 */
function showImportErrorsModal(errors) {
    const content = `
        <div class="import-results">
            <div class="import-summary has-errors">
                <h3>❌ Import Failed</h3>
                <p>Found ${errors.length} validation error${errors.length !== 1 ? 's' : ''} in the CSV file.</p>
            </div>
            <div class="import-errors">
                <h4>Errors:</h4>
                <ul>
                    ${errors.map(error => `
                        <li>Row ${error.row}: ${escapeHTML(error.error)}</li>
                    `).join('')}
                </ul>
            </div>
            <p class="text-muted"><small>Please fix these errors in your CSV file and try again.</small></p>
        </div>
    `;

    showModal({
        title: 'CSV Import Errors',
        content,
        buttons: [
            { label: 'Close', action: 'close', class: 'btn-primary' }
        ]
    });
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
