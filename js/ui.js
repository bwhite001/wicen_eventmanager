/**
 * UI Helper Functions
 * Handles navigation, modals, toasts, and other UI interactions
 */

import { escapeHTML } from './utils.js';

// ============================================
// NAVIGATION SYSTEM
// ============================================

let currentPage = 'dashboard';
let pageChangeCallbacks = {};

/**
 * Initialize navigation system
 */
export function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const menuToggle = document.getElementById('btn-menu-toggle');
    const sidebar = document.getElementById('sidebar');
    
    // Handle navigation clicks
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateTo(page);
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });
    
    // Handle menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('active') &&
            !sidebar.contains(e.target) &&
            !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });
}

/**
 * Navigate to a page
 * @param {string} page - Page name
 */
export function navigateTo(page) {
    currentPage = page;
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });
    
    // Update page title
    const pageTitle = document.getElementById('page-title');
    if (pageTitle) {
        pageTitle.textContent = formatPageTitle(page);
    }
    
    // Clear page content
    const pageContent = document.getElementById('page-content');
    if (pageContent) {
        pageContent.innerHTML = '<div class="loading-spinner"></div>';
    }
    
    // Call page change callback if registered
    if (pageChangeCallbacks[page]) {
        pageChangeCallbacks[page]();
    }
}

/**
 * Register page change callback
 * @param {string} page - Page name
 * @param {Function} callback - Callback function
 */
export function onPageChange(page, callback) {
    pageChangeCallbacks[page] = callback;
}

/**
 * Get current page
 * @returns {string} Current page name
 */
export function getCurrentPage() {
    return currentPage;
}

/**
 * Format page title
 * @param {string} page - Page name
 * @returns {string} Formatted title
 */
function formatPageTitle(page) {
    const titles = {
        dashboard: 'Dashboard',
        volunteers: 'Volunteers',
        templates: 'Event Templates',
        events: 'Events',
        export: 'Export / Import'
    };
    return titles[page] || page;
}

// ============================================
// MODAL SYSTEM
// ============================================

let activeModal = null;

/**
 * Show modal dialog
 * @param {Object} options - Modal options
 * @returns {Promise} Resolves when modal is closed
 */
export function showModal(options) {
    return new Promise((resolve) => {
        const container = document.getElementById('modal-container');
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-header">
                <h3 class="modal-title">${escapeHTML(options.title || 'Modal')}</h3>
                <button class="modal-close" data-action="close">×</button>
            </div>
            <div class="modal-body">
                ${options.content || ''}
            </div>
            ${options.footer !== false ? `
                <div class="modal-footer">
                    ${options.buttons ? renderModalButtons(options.buttons) : `
                        <button class="btn btn-secondary" data-action="cancel">Cancel</button>
                        <button class="btn btn-primary" data-action="confirm">OK</button>
                    `}
                </div>
            ` : ''}
        `;
        
        container.innerHTML = '';
        container.appendChild(modal);
        container.classList.add('active');
        
        activeModal = { modal, resolve, options };
        
        // Handle button clicks
        modal.addEventListener('click', (e) => {
            const button = e.target.closest('[data-action]');
            if (button) {
                const action = button.dataset.action;
                
                if (options.onAction) {
                    const result = options.onAction(action, modal);
                    if (result !== false) {
                        closeModal(action);
                    }
                } else {
                    closeModal(action);
                }
            }
        });
        
        // Close on backdrop click
        container.addEventListener('click', (e) => {
            if (e.target === container && options.closeOnBackdrop !== false) {
                closeModal('backdrop');
            }
        });
        
        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape' && options.closeOnEscape !== false) {
                closeModal('escape');
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    });
}

/**
 * Render modal buttons
 * @param {Array} buttons - Button configurations
 * @returns {string} HTML string
 */
function renderModalButtons(buttons) {
    return buttons.map(btn => `
        <button class="btn ${btn.class || 'btn-secondary'}" data-action="${btn.action}">
            ${escapeHTML(btn.label)}
        </button>
    `).join('');
}

/**
 * Close active modal
 * @param {string} result - Result value
 */
export function closeModal(result = 'close') {
    if (!activeModal) return;
    
    const container = document.getElementById('modal-container');
    container.classList.remove('active');
    
    activeModal.resolve(result);
    activeModal = null;
    
    setTimeout(() => {
        container.innerHTML = '';
    }, 300);
}

/**
 * Show confirmation dialog
 * @param {string} message - Confirmation message
 * @param {string} title - Dialog title
 * @returns {Promise<boolean>} True if confirmed
 */
export async function confirm(message, title = 'Confirm') {
    const result = await showModal({
        title,
        content: `<p>${escapeHTML(message)}</p>`,
        buttons: [
            { label: 'Cancel', action: 'cancel', class: 'btn-secondary' },
            { label: 'Confirm', action: 'confirm', class: 'btn-primary' }
        ]
    });
    
    return result === 'confirm';
}

/**
 * Show alert dialog
 * @param {string} message - Alert message
 * @param {string} title - Dialog title
 * @param {string} type - Alert type (info, success, warning, error)
 */
export async function alert(message, title = 'Alert', type = 'info') {
    const icons = {
        info: 'ℹ️',
        success: '✅',
        warning: '⚠️',
        error: '❌'
    };
    
    await showModal({
        title: `${icons[type]} ${title}`,
        content: `<p>${escapeHTML(message)}</p>`,
        buttons: [
            { label: 'OK', action: 'ok', class: 'btn-primary' }
        ]
    });
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

/**
 * Show toast notification
 * @param {Object} options - Toast options
 */
export function showToast(options) {
    const container = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast ${options.type || 'info'}`;
    toast.innerHTML = `
        <div class="toast-icon">${getToastIcon(options.type)}</div>
        <div class="toast-content">
            ${options.title ? `<div class="toast-title">${escapeHTML(options.title)}</div>` : ''}
            <div class="toast-message">${escapeHTML(options.message)}</div>
        </div>
        <button class="toast-close">×</button>
    `;
    
    container.appendChild(toast);
    
    // Handle close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        removeToast(toast);
    });
    
    // Auto-remove after duration
    const duration = options.duration !== undefined ? options.duration : 5000;
    if (duration > 0) {
        setTimeout(() => {
            removeToast(toast);
        }, duration);
    }
}

/**
 * Get toast icon by type
 * @param {string} type - Toast type
 * @returns {string} Icon emoji
 */
function getToastIcon(type) {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    return icons[type] || icons.info;
}

/**
 * Remove toast
 * @param {HTMLElement} toast - Toast element
 */
function removeToast(toast) {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => {
        toast.remove();
    }, 300);
}

/**
 * Show success toast
 * @param {string} message - Success message
 * @param {string} title - Toast title
 */
export function showSuccess(message, title = 'Success') {
    showToast({ type: 'success', title, message });
}

/**
 * Show error toast
 * @param {string} message - Error message
 * @param {string} title - Toast title
 */
export function showError(message, title = 'Error') {
    showToast({ type: 'error', title, message, duration: 7000 });
}

/**
 * Show warning toast
 * @param {string} message - Warning message
 * @param {string} title - Toast title
 */
export function showWarning(message, title = 'Warning') {
    showToast({ type: 'warning', title, message });
}

/**
 * Show info toast
 * @param {string} message - Info message
 * @param {string} title - Toast title
 */
export function showInfo(message, title = 'Info') {
    showToast({ type: 'info', title, message });
}

// ============================================
// LOADING INDICATORS
// ============================================

/**
 * Show loading indicator
 * @param {string} message - Loading message
 */
export function showLoading(message = 'Loading...') {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.querySelector('p').textContent = message;
        loadingScreen.style.display = 'flex';
    }
}

/**
 * Hide loading indicator
 */
export function hideLoading() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
}

/**
 * Show loading in specific element
 * @param {HTMLElement} element - Target element
 */
export function showElementLoading(element) {
    element.innerHTML = '<div class="loading-spinner"></div>';
}

// ============================================
// FORM HELPERS
// ============================================

/**
 * Get form data as object
 * @param {HTMLFormElement} form - Form element
 * @returns {Object} Form data
 */
export function getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (const [key, value] of formData.entries()) {
        // Handle checkboxes
        if (form.elements[key]?.type === 'checkbox') {
            data[key] = form.elements[key].checked;
        } else {
            data[key] = value;
        }
    }
    
    return data;
}

/**
 * Set form data from object
 * @param {HTMLFormElement} form - Form element
 * @param {Object} data - Data object
 */
export function setFormData(form, data) {
    Object.keys(data).forEach(key => {
        const element = form.elements[key];
        if (element) {
            if (element.type === 'checkbox') {
                element.checked = data[key];
            } else {
                element.value = data[key] || '';
            }
        }
    });
}

/**
 * Clear form
 * @param {HTMLFormElement} form - Form element
 */
export function clearForm(form) {
    form.reset();
    clearFormErrors(form);
}

/**
 * Show form field error
 * @param {HTMLElement} field - Form field
 * @param {string} message - Error message
 */
export function showFieldError(field, message) {
    // Remove existing error
    clearFieldError(field);
    
    // Add error class
    field.classList.add('error');
    
    // Create error message
    const error = document.createElement('div');
    error.className = 'form-error';
    error.textContent = message;
    
    // Insert after field
    field.parentNode.insertBefore(error, field.nextSibling);
}

/**
 * Clear form field error
 * @param {HTMLElement} field - Form field
 */
export function clearFieldError(field) {
    field.classList.remove('error');
    const error = field.parentNode.querySelector('.form-error');
    if (error) {
        error.remove();
    }
}

/**
 * Clear all form errors
 * @param {HTMLFormElement} form - Form element
 */
export function clearFormErrors(form) {
    form.querySelectorAll('.error').forEach(field => {
        clearFieldError(field);
    });
}

/**
 * Validate form
 * @param {HTMLFormElement} form - Form element
 * @param {Object} rules - Validation rules
 * @returns {boolean} True if valid
 */
export function validateForm(form, rules) {
    let isValid = true;
    clearFormErrors(form);
    
    Object.keys(rules).forEach(fieldName => {
        const field = form.elements[fieldName];
        const rule = rules[fieldName];
        
        if (!field) return;
        
        // Required validation
        if (rule.required && !field.value.trim()) {
            showFieldError(field, rule.requiredMessage || 'This field is required');
            isValid = false;
            return;
        }
        
        // Custom validation
        if (rule.validate && field.value) {
            const error = rule.validate(field.value);
            if (error) {
                showFieldError(field, error);
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// ============================================
// TABLE HELPERS
// ============================================

/**
 * Render table
 * @param {Array} data - Table data
 * @param {Array} columns - Column definitions
 * @param {Object} options - Table options
 * @returns {string} HTML string
 */
export function renderTable(data, columns, options = {}) {
    if (!data || data.length === 0) {
        return `<div class="text-center text-muted" style="padding: 2rem;">
            ${options.emptyMessage || 'No data available'}
        </div>`;
    }
    
    return `
        <div class="table-container">
            <table class="table">
                <thead>
                    <tr>
                        ${columns.map(col => `
                            <th>${escapeHTML(col.label)}</th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${data.map(row => `
                        <tr>
                            ${columns.map(col => `
                                <td>${col.render ? col.render(row) : escapeHTML(row[col.field] || '')}</td>
                            `).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// ============================================
// OFFLINE INDICATOR
// ============================================

/**
 * Initialize offline indicator
 */
export function initOfflineIndicator() {
    const indicator = document.getElementById('offline-indicator');
    
    window.addEventListener('online', () => {
        indicator.style.display = 'none';
        showSuccess('Back online', 'Connection Restored');
    });
    
    window.addEventListener('offline', () => {
        indicator.style.display = 'flex';
        showWarning('You are offline. Changes will be saved locally.', 'Offline Mode');
    });
    
    // Check initial state
    if (!navigator.onLine) {
        indicator.style.display = 'flex';
    }
}

// ============================================
// UTILITY UI FUNCTIONS
// ============================================

/**
 * Render page content
 * @param {string} html - HTML content
 */
export function renderPageContent(html) {
    const pageContent = document.getElementById('page-content');
    if (pageContent) {
        pageContent.innerHTML = html;
    }
}

/**
 * Set header actions
 * @param {string} html - HTML for action buttons
 */
export function setHeaderActions(html) {
    const headerActions = document.getElementById('header-actions');
    if (headerActions) {
        headerActions.innerHTML = html;
    }
}

/**
 * Create action button
 * @param {Object} options - Button options
 * @returns {string} HTML string
 */
export function createActionButton(options) {
    return `
        <button 
            class="btn ${options.class || 'btn-primary'}" 
            ${options.id ? `id="${options.id}"` : ''}
            ${options.disabled ? 'disabled' : ''}
        >
            ${options.icon ? `<span>${options.icon}</span>` : ''}
            ${escapeHTML(options.label)}
        </button>
    `;
}

// Export all UI functions
export default {
    initNavigation,
    navigateTo,
    onPageChange,
    getCurrentPage,
    showModal,
    closeModal,
    confirm,
    alert,
    showToast,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showLoading,
    hideLoading,
    showElementLoading,
    getFormData,
    setFormData,
    clearForm,
    showFieldError,
    clearFieldError,
    clearFormErrors,
    validateForm,
    renderTable,
    initOfflineIndicator,
    renderPageContent,
    setHeaderActions,
    createActionButton
};
