/**
 * Utility Functions
 * Common helper functions used throughout the application
 */

/**
 * Generate a UUID v4
 * @returns {string} UUID
 */
export function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} format - Format type ('short', 'long', 'iso')
 * @returns {string} Formatted date
 */
export function formatDate(date, format = 'long') {
    const d = typeof date === 'string' ? new Date(date) : date;
    
    if (!(d instanceof Date) || isNaN(d)) {
        return 'Invalid Date';
    }
    
    switch (format) {
        case 'short':
            return d.toLocaleDateString('en-GB', { 
                day: '2-digit', 
                month: '2-digit', 
                year: 'numeric' 
            });
        case 'long':
            return d.toLocaleDateString('en-GB', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
            });
        case 'iso':
            return d.toISOString().split('T')[0];
        case 'display':
            const day = d.getDate();
            const suffix = getOrdinalSuffix(day);
            const month = d.toLocaleString('en-US', { month: 'long' });
            const year = d.getFullYear();
            return `${day}${suffix} ${month} ${year}`;
        default:
            return d.toLocaleDateString('en-GB');
    }
}

/**
 * Get ordinal suffix for day (1st, 2nd, 3rd, etc.)
 * @param {number} day - Day of month
 * @returns {string} Ordinal suffix
 */
export function getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
    }
}

/**
 * Format time to readable string
 * @param {string} time - Time in HH:MM format
 * @param {string} format - Format type ('12h', '24h', 'hrs')
 * @returns {string} Formatted time
 */
export function formatTime(time, format = '12h') {
    if (!time) return '';
    
    const [hours, minutes] = time.split(':').map(Number);
    
    if (isNaN(hours) || isNaN(minutes)) {
        return 'Invalid Time';
    }
    
    switch (format) {
        case '12h':
            const period = hours >= 12 ? 'PM' : 'AM';
            const hour12 = hours % 12 || 12;
            return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
        case '24h':
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        case 'hrs':
            return `${hours.toString().padStart(2, '0')}${minutes.toString().padStart(2, '0')}hrs`;
        default:
            return time;
    }
}

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export function validateEmail(email) {
    if (!email) return true; // Email is optional
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Validate phone number (Australian format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid
 */
export function validatePhone(phone) {
    if (!phone) return true; // Phone is optional
    // Australian phone: 04XX XXX XXX or 0X XXXX XXXX
    const re = /^0[2-478]\d{8}$/;
    const cleaned = phone.replace(/\s+/g, '');
    return re.test(cleaned);
}

/**
 * Validate GPS coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {boolean} True if valid
 */
export function validateGPS(lat, lon) {
    const latitude = parseFloat(lat);
    const longitude = parseFloat(lon);
    
    if (isNaN(latitude) || isNaN(longitude)) {
        return false;
    }
    
    return latitude >= -90 && latitude <= 90 && 
           longitude >= -180 && longitude <= 180;
}

/**
 * Validate callsign format
 * @param {string} callsign - Callsign to validate
 * @returns {boolean} True if valid
 */
export function validateCallsign(callsign) {
    if (!callsign) return false;
    // Australian callsign format: VK + digit + 2-3 letters
    const re = /^VK\d[A-Z]{2,3}$/i;
    return re.test(callsign.toUpperCase());
}

/**
 * Format callsign to uppercase
 * @param {string} callsign - Callsign to format
 * @returns {string} Formatted callsign
 */
export function formatCallsign(callsign) {
    return callsign ? callsign.toUpperCase().trim() : '';
}

/**
 * Sanitize string for filename
 * @param {string} str - String to sanitize
 * @returns {string} Safe filename
 */
export function sanitizeFilename(str) {
    return str
        .replace(/[^a-z0-9]/gi, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
        .toLowerCase();
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} Cloned object
 */
export function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if object is empty
 * @param {Object} obj - Object to check
 * @returns {boolean} True if empty
 */
export function isEmpty(obj) {
    return Object.keys(obj).length === 0;
}

/**
 * Sort array of objects by property
 * @param {Array} array - Array to sort
 * @param {string} property - Property to sort by
 * @param {string} order - 'asc' or 'desc'
 * @returns {Array} Sorted array
 */
export function sortBy(array, property, order = 'asc') {
    return [...array].sort((a, b) => {
        const aVal = a[property];
        const bVal = b[property];
        
        if (aVal < bVal) return order === 'asc' ? -1 : 1;
        if (aVal > bVal) return order === 'asc' ? 1 : -1;
        return 0;
    });
}

/**
 * Filter array by search term
 * @param {Array} array - Array to filter
 * @param {string} searchTerm - Search term
 * @param {Array} properties - Properties to search in
 * @returns {Array} Filtered array
 */
export function filterBySearch(array, searchTerm, properties) {
    if (!searchTerm) return array;
    
    const term = searchTerm.toLowerCase();
    return array.filter(item => {
        return properties.some(prop => {
            const value = item[prop];
            return value && value.toString().toLowerCase().includes(term);
        });
    });
}

/**
 * Group array by property
 * @param {Array} array - Array to group
 * @param {string} property - Property to group by
 * @returns {Object} Grouped object
 */
export function groupBy(array, property) {
    return array.reduce((acc, item) => {
        const key = item[property];
        if (!acc[key]) {
            acc[key] = [];
        }
        acc[key].push(item);
        return acc;
    }, {});
}

/**
 * Calculate distance between two GPS coordinates (Haversine formula)
 * @param {number} lat1 - Latitude 1
 * @param {number} lon1 - Longitude 1
 * @param {number} lat2 - Latitude 2
 * @param {number} lon2 - Longitude 2
 * @returns {number} Distance in kilometers
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

/**
 * Convert degrees to radians
 * @param {number} degrees - Degrees
 * @returns {number} Radians
 */
function toRad(degrees) {
    return degrees * (Math.PI / 180);
}

/**
 * Truncate string with ellipsis
 * @param {string} str - String to truncate
 * @param {number} length - Max length
 * @returns {string} Truncated string
 */
export function truncate(str, length = 50) {
    if (!str) return '';
    return str.length > length ? str.substring(0, length) + '...' : str;
}

/**
 * Capitalize first letter
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Format file size
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted size
 */
export function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Download data as file
 * @param {string} data - Data to download
 * @param {string} filename - Filename
 * @param {string} type - MIME type
 */
export function downloadFile(data, filename, type = 'text/plain') {
    const blob = new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Read file as text
 * @param {File} file - File to read
 * @returns {Promise<string>} File contents
 */
export function readFileAsText(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
    });
}

/**
 * Parse CSV string
 * @param {string} csv - CSV string
 * @returns {Array} Parsed data
 */
export function parseCSV(csv) {
    // This is a simple implementation, Papa Parse will be used for production
    const lines = csv.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        return headers.reduce((obj, header, index) => {
            obj[header] = values[index];
            return obj;
        }, {});
    }).filter(row => Object.values(row).some(v => v)); // Remove empty rows
}

/**
 * Convert array to CSV string
 * @param {Array} data - Data array
 * @param {Array} headers - Column headers
 * @returns {string} CSV string
 */
export function arrayToCSV(data, headers) {
    const csvHeaders = headers.join(',');
    const csvRows = data.map(row => {
        return headers.map(header => {
            const value = row[header] || '';
            // Escape commas and quotes
            return `"${value.toString().replace(/"/g, '""')}"`;
        }).join(',');
    });
    
    return [csvHeaders, ...csvRows].join('\n');
}

/**
 * Get current timestamp
 * @returns {string} ISO timestamp
 */
export function getCurrentTimestamp() {
    return new Date().toISOString();
}

/**
 * Check if date is in the past
 * @param {string|Date} date - Date to check
 * @returns {boolean} True if in past
 */
export function isPastDate(date) {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d < new Date();
}

/**
 * Check if date is today
 * @param {string|Date} date - Date to check
 * @returns {boolean} True if today
 */
export function isToday(date) {
    const d = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();
    return d.toDateString() === today.toDateString();
}

/**
 * Get days until date
 * @param {string|Date} date - Target date
 * @returns {number} Days until date (negative if past)
 */
export function daysUntil(date) {
    const d = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();
    const diffTime = d - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Escape HTML special characters
 * @param {string} str - String to escape
 * @returns {string} Escaped string
 */
export function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Log error to console with context
 * @param {string} context - Error context
 * @param {Error} error - Error object
 */
export function logError(context, error) {
    console.error(`[${context}]`, error);
    // In production, this could send to error tracking service
}

/**
 * Check if browser supports required features
 * @returns {Object} Feature support status
 */
export function checkBrowserSupport() {
    return {
        indexedDB: 'indexedDB' in window,
        serviceWorker: 'serviceWorker' in navigator,
        localStorage: 'localStorage' in window,
        fileAPI: 'File' in window && 'FileReader' in window,
        dragDrop: 'draggable' in document.createElement('div')
    };
}

// Export all utilities as default object as well
export default {
    generateUUID,
    formatDate,
    getOrdinalSuffix,
    formatTime,
    validateEmail,
    validatePhone,
    validateGPS,
    validateCallsign,
    formatCallsign,
    sanitizeFilename,
    debounce,
    deepClone,
    isEmpty,
    sortBy,
    filterBySearch,
    groupBy,
    calculateDistance,
    truncate,
    capitalize,
    formatFileSize,
    downloadFile,
    readFileAsText,
    parseCSV,
    arrayToCSV,
    getCurrentTimestamp,
    isPastDate,
    isToday,
    daysUntil,
    escapeHTML,
    logError,
    checkBrowserSupport
};
