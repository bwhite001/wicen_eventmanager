/**
 * Volunteer Management Module
 * Handles volunteer CRUD operations and UI
 */

import {
    getAllVolunteers,
    createVolunteer,
    updateVolunteer,
    deleteVolunteer,
    getVolunteer,
    getVolunteerAssignments
} from './db.js';
import {
    showModal,
    showSuccess,
    showError,
    showWarning,
    confirm,
    renderPageContent,
    setHeaderActions,
    getFormData,
    validateForm,
    closeModal
} from './ui.js';
import {
    validateEmail,
    validatePhone,
    validateCallsign,
    formatCallsign,
    escapeHTML,
    debounce
} from './utils.js';
import { exportVolunteersCSV, importVolunteersCSV } from './import-export.js';

// Current filter and search state
let currentFilters = {
    search: '',
    role: 'all'
};

/**
 * Load volunteers list
 */
export async function loadVolunteersList() {
    try {
        // Set header actions
        setHeaderActions(`
            <button class="btn btn-secondary" id="btn-import-volunteers">
                <span>📥</span> Import CSV
            </button>
            <button class="btn btn-secondary" id="btn-export-volunteers">
                <span>📤</span> Export CSV
            </button>
            <button class="btn btn-primary" id="btn-add-volunteer">
                <span>➕</span> Add Volunteer
            </button>
        `);

        // Render page content
        await renderVolunteersPage();

        // Set up event listeners
        setupEventListeners();

    } catch (error) {
        console.error('Load volunteers error:', error);
        showError('Failed to load volunteers: ' + error.message);
    }
}

/**
 * Render volunteers page
 */
async function renderVolunteersPage() {
    // Prepare filters for database query
    const dbFilters = {
        search: currentFilters.search
    };

    // Only add role filter if not 'all'
    if (currentFilters.role !== 'all') {
        dbFilters.role = currentFilters.role;
    }

    const volunteers = await getAllVolunteers(dbFilters);

    const html = `
        <div class="volunteers-container">
            ${renderSearchAndFilters()}
            ${renderVolunteerTable(volunteers)}
        </div>
    `;

    renderPageContent(html);
}

/**
 * Render search and filter controls
 */
function renderSearchAndFilters() {
    return `
        <div class="filters-bar">
            <div class="search-box">
                <input 
                    type="text" 
                    id="volunteer-search" 
                    class="form-control" 
                    placeholder="🔍 Search by callsign, name, email, or phone..."
                    value="${escapeHTML(currentFilters.search)}"
                >
            </div>
            <div class="filter-group">
                <label for="role-filter">Filter by Role:</label>
                <select id="role-filter" class="form-control">
                    <option value="all" ${currentFilters.role === 'all' ? 'selected' : ''}>All Volunteers</option>
                    <option value="coordinator" ${currentFilters.role === 'coordinator' ? 'selected' : ''}>Coordinators</option>
                    <option value="operator" ${currentFilters.role === 'operator' ? 'selected' : ''}>Operators</option>
                    <option value="base" ${currentFilters.role === 'base' ? 'selected' : ''}>Base Station</option>
                </select>
            </div>
        </div>
    `;
}

/**
 * Render volunteer table
 */
function renderVolunteerTable(volunteers) {
    if (!volunteers || volunteers.length === 0) {
        return `
            <div class="empty-state">
                <div class="empty-icon">👥</div>
                <h3>No Volunteers Found</h3>
                <p>Get started by adding volunteers or importing from CSV.</p>
                <button class="btn btn-primary" onclick="window.volunteerModule.showAddVolunteerModal()">
                    <span>➕</span> Add Your First Volunteer
                </button>
            </div>
        `;
    }

    return `
        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        <th>Callsign</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${volunteers.map(volunteer => `
                        <tr>
                            <td><strong>${escapeHTML(volunteer.callsign)}</strong></td>
                            <td>${escapeHTML(volunteer.firstName)} ${escapeHTML(volunteer.lastName)}</td>
                            <td>${volunteer.email ? escapeHTML(volunteer.email) : '<span class="text-muted">—</span>'}</td>
                            <td>${volunteer.phone ? escapeHTML(volunteer.phone) : '<span class="text-muted">—</span>'}</td>
                            <td><span class="badge badge-${getRoleBadgeClass(volunteer.role)}">${escapeHTML(volunteer.role)}</span></td>
                            <td class="actions">
                                <button 
                                    class="btn-icon" 
                                    onclick="window.volunteerModule.showEditVolunteerModal('${volunteer.id}')"
                                    title="Edit volunteer"
                                >
                                    ✏️
                                </button>
                                <button 
                                    class="btn-icon" 
                                    onclick="window.volunteerModule.deleteVolunteerWithConfirm('${volunteer.id}')"
                                    title="Delete volunteer"
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div class="table-footer">
                <p class="text-muted">Showing ${volunteers.length} volunteer${volunteers.length !== 1 ? 's' : ''}</p>
            </div>
        </div>
    `;
}

/**
 * Get badge class for role
 */
function getRoleBadgeClass(role) {
    const classes = {
        coordinator: 'primary',
        operator: 'secondary',
        base: 'info'
    };
    return classes[role] || 'secondary';
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Add volunteer button
    const btnAdd = document.getElementById('btn-add-volunteer');
    if (btnAdd) {
        btnAdd.addEventListener('click', showAddVolunteerModal);
    }

    // Import button
    const btnImport = document.getElementById('btn-import-volunteers');
    if (btnImport) {
        btnImport.addEventListener('click', importVolunteersFromCSV);
    }

    // Export button
    const btnExport = document.getElementById('btn-export-volunteers');
    if (btnExport) {
        btnExport.addEventListener('click', exportVolunteersToCSV);
    }

    // Search input
    const searchInput = document.getElementById('volunteer-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            currentFilters.search = e.target.value;
            loadVolunteersList();
        }, 300));
    }

    // Role filter
    const roleFilter = document.getElementById('role-filter');
    if (roleFilter) {
        roleFilter.addEventListener('change', (e) => {
            currentFilters.role = e.target.value;
            loadVolunteersList();
        });
    }
}

/**
 * Show add volunteer modal
 */
export async function showAddVolunteerModal() {
    await showModal({
        title: 'Add New Volunteer',
        content: renderVolunteerForm(),
        buttons: [
            { label: 'Cancel', action: 'cancel', class: 'btn-secondary' },
            { label: 'Add Volunteer', action: 'save', class: 'btn-primary' }
        ],
        onAction: (action, modal) => {
            if (action === 'save') {
                const form = modal.querySelector('#volunteer-form');
                // Handle async save
                handleVolunteerSave(form).then(success => {
                    if (success) {
                        closeModal('save');
                    }
                });
                return false; // Prevent automatic close
            }
            return true; // Allow close for other actions
        }
    });
}

/**
 * Show edit volunteer modal
 */
export async function showEditVolunteerModal(volunteerId) {
    try {
        const volunteer = await getVolunteer(volunteerId);

        if (!volunteer) {
            showError('Volunteer not found');
            return;
        }

        await showModal({
            title: 'Edit Volunteer',
            content: renderVolunteerForm(volunteer),
            buttons: [
                { label: 'Cancel', action: 'cancel', class: 'btn-secondary' },
                { label: 'Save Changes', action: 'save', class: 'btn-primary' }
            ],
            onAction: (action, modal) => {
                if (action === 'save') {
                    const form = modal.querySelector('#volunteer-form');
                    // Handle async save
                    handleVolunteerSave(form, volunteerId).then(success => {
                        if (success) {
                            closeModal('save');
                        }
                    });
                    return false; // Prevent automatic close
                }
                return true; // Allow close for other actions
            }
        });
    } catch (error) {
        console.error('Edit volunteer error:', error);
        showError('Failed to load volunteer: ' + error.message);
    }
}

/**
 * Render volunteer form
 */
function renderVolunteerForm(volunteer = null) {
    const isEdit = volunteer !== null;

    return `
        <form id="volunteer-form" class="form">
            <div class="form-group">
                <label for="callsign">Callsign <span class="required">*</span></label>
                <input 
                    type="text" 
                    id="callsign" 
                    name="callsign" 
                    class="form-control" 
                    placeholder="VK4ABC"
                    value="${isEdit ? escapeHTML(volunteer.callsign) : ''}"
                    ${isEdit ? 'readonly' : ''}
                    required
                >
                <small class="form-text">Australian callsign format (e.g., VK4ABC)</small>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="firstName">First Name <span class="required">*</span></label>
                    <input 
                        type="text" 
                        id="firstName" 
                        name="firstName" 
                        class="form-control"
                        value="${isEdit ? escapeHTML(volunteer.firstName) : ''}"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="lastName">Last Name <span class="required">*</span></label>
                    <input 
                        type="text" 
                        id="lastName" 
                        name="lastName" 
                        class="form-control"
                        value="${isEdit ? escapeHTML(volunteer.lastName) : ''}"
                        required
                    >
                </div>
            </div>

            <div class="form-group">
                <label for="email">Email</label>
                <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    class="form-control"
                    placeholder="volunteer@example.com"
                    value="${isEdit && volunteer.email ? escapeHTML(volunteer.email) : ''}"
                >
            </div>

            <div class="form-group">
                <label for="phone">Phone</label>
                <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    class="form-control"
                    placeholder="0400 000 000"
                    value="${isEdit && volunteer.phone ? escapeHTML(volunteer.phone) : ''}"
                >
                <small class="form-text">Australian phone number format</small>
            </div>

            <div class="form-group">
                <label for="role">Role <span class="required">*</span></label>
                <select id="role" name="role" class="form-control" required>
                    <option value="operator" ${!isEdit || volunteer.role === 'operator' ? 'selected' : ''}>Operator</option>
                    <option value="coordinator" ${isEdit && volunteer.role === 'coordinator' ? 'selected' : ''}>Coordinator</option>
                    <option value="base" ${isEdit && volunteer.role === 'base' ? 'selected' : ''}>Base Station</option>
                </select>
            </div>

            <div class="form-group">
                <label for="notes">Notes</label>
                <textarea 
                    id="notes" 
                    name="notes" 
                    class="form-control" 
                    rows="3"
                    placeholder="Additional information about this volunteer..."
                >${isEdit && volunteer.notes ? escapeHTML(volunteer.notes) : ''}</textarea>
            </div>

            <div class="form-group">
                <label class="checkbox-label">
                    <input 
                        type="checkbox" 
                        id="active" 
                        name="active"
                        ${!isEdit || volunteer.active ? 'checked' : ''}
                    >
                    <span>Active volunteer</span>
                </label>
            </div>
        </form>
    `;
}

/**
 * Handle volunteer save (create or update)
 */
async function handleVolunteerSave(form, volunteerId = null) {
    const isEdit = volunteerId !== null;

    // Validate form
    const validationRules = {
        callsign: {
            required: true,
            requiredMessage: 'Callsign is required',
            validate: (value) => {
                if (!validateCallsign(value)) {
                    return 'Invalid callsign format (e.g., VK4ABC)';
                }
                return null;
            }
        },
        firstName: {
            required: true,
            requiredMessage: 'First name is required'
        },
        lastName: {
            required: true,
            requiredMessage: 'Last name is required'
        },
        email: {
            validate: (value) => {
                if (value && !validateEmail(value)) {
                    return 'Invalid email format';
                }
                return null;
            }
        },
        phone: {
            validate: (value) => {
                if (value && !validatePhone(value)) {
                    return 'Invalid phone number format';
                }
                return null;
            }
        }
    };

    if (!validateForm(form, validationRules)) {
        return false;
    }

    // Get form data
    const formData = getFormData(form);

    // Format callsign
    formData.callsign = formatCallsign(formData.callsign);

    try {
        if (isEdit) {
            // Update existing volunteer
            await updateVolunteer(volunteerId, formData);
            showSuccess(`${formData.callsign} updated successfully`, 'Volunteer Updated');
        } else {
            // Create new volunteer
            await createVolunteer(formData);
            showSuccess(`${formData.callsign} added successfully`, 'Volunteer Added');
        }

        // Reload volunteers list
        await loadVolunteersList();
        return true;

    } catch (error) {
        console.error('Save volunteer error:', error);

        if (error.message && error.message.includes('already exists')) {
            showError('A volunteer with this callsign already exists');
        } else {
            showError('Failed to save volunteer: ' + error.message);
        }

        return false;
    }
}

/**
 * Delete volunteer with confirmation
 */
export async function deleteVolunteerWithConfirm(volunteerId) {
    try {
        const volunteer = await getVolunteer(volunteerId);

        if (!volunteer) {
            showError('Volunteer not found');
            return;
        }

        // Check for event assignments
        const assignments = await getVolunteerAssignments(volunteerId);

        let message = `Are you sure you want to delete ${volunteer.callsign} (${volunteer.firstName} ${volunteer.lastName})?`;

        if (assignments.length > 0) {
            message += `\n\n⚠️ Warning: This volunteer is assigned to ${assignments.length} event${assignments.length !== 1 ? 's' : ''}. Those assignments will also be removed.`;
        }

        const confirmed = await confirm(message, 'Delete Volunteer');

        if (confirmed) {
            await deleteVolunteer(volunteerId);
            showSuccess(`${volunteer.callsign} deleted successfully`, 'Volunteer Deleted');

            if (assignments.length > 0) {
                showWarning(`${assignments.length} event assignment${assignments.length !== 1 ? 's' : ''} removed`, 'Assignments Updated');
            }

            // Reload volunteers list
            await loadVolunteersList();
        }

    } catch (error) {
        console.error('Delete volunteer error:', error);
        showError('Failed to delete volunteer: ' + error.message);
    }
}

/**
 * Import volunteers from CSV
 */
export async function importVolunteersFromCSV() {
    try {
        await importVolunteersCSV();
        // Reload volunteers list after import
        await loadVolunteersList();
    } catch (error) {
        console.error('Import volunteers error:', error);
        showError('Failed to import volunteers: ' + error.message);
    }
}

/**
 * Export volunteers to CSV
 */
export async function exportVolunteersToCSV() {
    try {
        await exportVolunteersCSV();
    } catch (error) {
        console.error('Export volunteers error:', error);
        showError('Failed to export volunteers: ' + error.message);
    }
}

// Make functions available globally for onclick handlers
if (typeof window !== 'undefined') {
    window.volunteerModule = {
        showAddVolunteerModal,
        showEditVolunteerModal,
        deleteVolunteerWithConfirm
    };
}

// Export all functions
export default {
    loadVolunteersList,
    showAddVolunteerModal,
    showEditVolunteerModal,
    deleteVolunteerWithConfirm,
    importVolunteersFromCSV,
    exportVolunteersToCSV
};
