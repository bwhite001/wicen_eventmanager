/**
 * Unit Tests for Utility Functions
 */

import {
    generateUUID,
    formatDate,
    formatTime,
    validateEmail,
    validatePhone,
    validateGPS,
    validateCallsign,
    formatCallsign,
    sanitizeFilename,
    getOrdinalSuffix,
    calculateDistance,
    truncate,
    capitalize
} from '../js/utils.js';

describe('UUID Generation', () => {
    test('generateUUID should return a valid UUID format', () => {
        const uuid = generateUUID();
        expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    });

    test('generateUUID should return unique values', () => {
        const uuid1 = generateUUID();
        const uuid2 = generateUUID();
        expect(uuid1).not.toBe(uuid2);
    });
});

describe('Date Formatting', () => {
    test('formatDate should format date in long format', () => {
        const date = new Date('2025-04-27');
        const formatted = formatDate(date, 'long');
        expect(formatted).toBe('27 April 2025');
    });

    test('formatDate should format date in short format', () => {
        const date = new Date('2025-04-27');
        const formatted = formatDate(date, 'short');
        expect(formatted).toMatch(/27\/04\/2025/);
    });

    test('formatDate should handle invalid dates', () => {
        const formatted = formatDate('invalid', 'long');
        expect(formatted).toBe('Invalid Date');
    });
});

describe('Time Formatting', () => {
    test('formatTime should format 24h to 12h', () => {
        expect(formatTime('14:30', '12h')).toBe('2:30 PM');
        expect(formatTime('09:15', '12h')).toBe('9:15 AM');
    });

    test('formatTime should format to hrs format', () => {
        expect(formatTime('06:00', 'hrs')).toBe('0600hrs');
        expect(formatTime('14:30', 'hrs')).toBe('1430hrs');
    });

    test('formatTime should handle invalid time', () => {
        expect(formatTime('invalid', '12h')).toBe('Invalid Time');
    });
});

describe('Email Validation', () => {
    test('validateEmail should accept valid emails', () => {
        expect(validateEmail('test@example.com')).toBe(true);
        expect(validateEmail('user.name@domain.co.uk')).toBe(true);
    });

    test('validateEmail should reject invalid emails', () => {
        expect(validateEmail('invalid')).toBe(false);
        expect(validateEmail('test@')).toBe(false);
        expect(validateEmail('@example.com')).toBe(false);
    });

    test('validateEmail should accept empty email (optional)', () => {
        expect(validateEmail('')).toBe(true);
        expect(validateEmail(null)).toBe(true);
    });
});

describe('Phone Validation', () => {
    test('validatePhone should accept valid Australian phone numbers', () => {
        expect(validatePhone('0412345678')).toBe(true);
        expect(validatePhone('0734567890')).toBe(true);
    });

    test('validatePhone should accept phone with spaces', () => {
        expect(validatePhone('0412 345 678')).toBe(true);
    });

    test('validatePhone should reject invalid phone numbers', () => {
        expect(validatePhone('123456')).toBe(false);
        expect(validatePhone('1234567890')).toBe(false);
    });

    test('validatePhone should accept empty phone (optional)', () => {
        expect(validatePhone('')).toBe(true);
    });
});

describe('GPS Validation', () => {
    test('validateGPS should accept valid coordinates', () => {
        expect(validateGPS(-27.433314, 152.89037)).toBe(true);
        expect(validateGPS(0, 0)).toBe(true);
    });

    test('validateGPS should reject invalid coordinates', () => {
        expect(validateGPS(91, 0)).toBe(false);
        expect(validateGPS(0, 181)).toBe(false);
        expect(validateGPS('invalid', 'invalid')).toBe(false);
    });
});

describe('Callsign Validation', () => {
    test('validateCallsign should accept valid Australian callsigns', () => {
        expect(validateCallsign('VK4PMC')).toBe(true);
        expect(validateCallsign('VK2ABC')).toBe(true);
        expect(validateCallsign('vk4pmc')).toBe(true); // case insensitive
    });

    test('validateCallsign should reject invalid callsigns', () => {
        expect(validateCallsign('ABC123')).toBe(false);
        expect(validateCallsign('VK4')).toBe(false);
        expect(validateCallsign('')).toBe(false);
    });

    test('formatCallsign should uppercase callsigns', () => {
        expect(formatCallsign('vk4pmc')).toBe('VK4PMC');
        expect(formatCallsign('VK4PMC')).toBe('VK4PMC');
    });
});

describe('Filename Sanitization', () => {
    test('sanitizeFilename should remove special characters', () => {
        expect(sanitizeFilename('Test File!@#$%')).toBe('test-file');
        expect(sanitizeFilename('My Event 2025')).toBe('my-event-2025');
    });

    test('sanitizeFilename should handle multiple spaces', () => {
        expect(sanitizeFilename('Test   File')).toBe('test-file');
    });
});

describe('Ordinal Suffix', () => {
    test('getOrdinalSuffix should return correct suffixes', () => {
        expect(getOrdinalSuffix(1)).toBe('st');
        expect(getOrdinalSuffix(2)).toBe('nd');
        expect(getOrdinalSuffix(3)).toBe('rd');
        expect(getOrdinalSuffix(4)).toBe('th');
        expect(getOrdinalSuffix(11)).toBe('th');
        expect(getOrdinalSuffix(21)).toBe('st');
        expect(getOrdinalSuffix(22)).toBe('nd');
        expect(getOrdinalSuffix(23)).toBe('rd');
    });
});

describe('Distance Calculation', () => {
    test('calculateDistance should calculate distance between coordinates', () => {
        // Brisbane to Gold Coast (approx 70km)
        const distance = calculateDistance(-27.4698, 153.0251, -28.0167, 153.4000);
        expect(distance).toBeGreaterThan(60);
        expect(distance).toBeLessThan(80);
    });

    test('calculateDistance should return 0 for same coordinates', () => {
        const distance = calculateDistance(-27.4698, 153.0251, -27.4698, 153.0251);
        expect(distance).toBeLessThan(0.1);
    });
});

describe('String Utilities', () => {
    test('truncate should truncate long strings', () => {
        const long = 'This is a very long string that needs to be truncated';
        expect(truncate(long, 20)).toBe('This is a very long ...');
    });

    test('truncate should not truncate short strings', () => {
        expect(truncate('Short', 20)).toBe('Short');
    });

    test('capitalize should capitalize first letter', () => {
        expect(capitalize('hello')).toBe('Hello');
        expect(capitalize('HELLO')).toBe('Hello');
    });
});
