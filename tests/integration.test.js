/**
 * Integration Tests
 * Tests common issues and critical paths
 */

describe('Application Integration Tests', () => {
    describe('Module Loading', () => {
        test('all core modules should be importable', async () => {
            // Test that modules can be imported without errors
            const modules = [
                '../js/utils.js',
                '../js/db.js',
                '../js/ui.js',
                '../js/volunteers.js',
                '../js/templates.js',
                '../js/events.js',
                '../js/import-export.js',
                '../js/pdf-generator.js'
            ];

            for (const modulePath of modules) {
                await expect(import(modulePath)).resolves.toBeDefined();
            }
        });
    });

    describe('Browser Compatibility', () => {
        test('should detect required browser features', async () => {
            const { checkBrowserSupport } = await import('../js/utils.js');
            const support = checkBrowserSupport();
            
            // In test environment, some features may not be available
            expect(support).toHaveProperty('indexedDB');
            expect(support).toHaveProperty('serviceWorker');
            expect(support).toHaveProperty('localStorage');
            expect(support).toHaveProperty('fileAPI');
            expect(support).toHaveProperty('dragDrop');
        });
    });

    describe('Data Validation', () => {
        test('should validate all input types correctly', async () => {
            const { 
                validateEmail, 
                validatePhone, 
                validateGPS, 
                validateCallsign 
            } = await import('../js/utils.js');

            // Valid inputs
            expect(validateEmail('test@example.com')).toBe(true);
            expect(validatePhone('0412345678')).toBe(true);
            expect(validateGPS(-27.4698, 153.0251)).toBe(true);
            expect(validateCallsign('VK4PMC')).toBe(true);

            // Invalid inputs
            expect(validateEmail('invalid')).toBe(false);
            expect(validatePhone('123')).toBe(false);
            expect(validateGPS(91, 0)).toBe(false);
            expect(validateCallsign('INVALID')).toBe(false);
        });
    });

    describe('Date and Time Handling', () => {
        test('should format dates and times consistently', async () => {
            const { formatDate, formatTime } = await import('../js/utils.js');

            const testDate = new Date('2025-04-27');
            expect(formatDate(testDate, 'long')).toBe('27 April 2025');
            
            expect(formatTime('06:00', 'hrs')).toBe('0600hrs');
            expect(formatTime('14:30', '12h')).toBe('2:30 PM');
        });
    });

    describe('File Operations', () => {
        test('should sanitize filenames correctly', async () => {
            const { sanitizeFilename } = await import('../js/utils.js');

            expect(sanitizeFilename('Test File!@#$%')).toBe('test-file');
            expect(sanitizeFilename('Event 2025')).toBe('event-2025');
            expect(sanitizeFilename('Multiple   Spaces')).toBe('multiple-spaces');
        });

        test('should generate valid CSV format', async () => {
            const { arrayToCSV } = await import('../js/utils.js');

            const data = [
                { name: 'Test', value: '123' },
                { name: 'Test2', value: '456' }
            ];
            const headers = ['name', 'value'];
            const csv = arrayToCSV(data, headers);

            expect(csv).toContain('name,value');
            expect(csv).toContain('"Test"');
            expect(csv).toContain('"123"');
        });
    });

    describe('UUID Generation', () => {
        test('should generate unique UUIDs', async () => {
            const { generateUUID } = await import('../js/utils.js');

            const uuid1 = generateUUID();
            const uuid2 = generateUUID();
            const uuid3 = generateUUID();

            expect(uuid1).not.toBe(uuid2);
            expect(uuid2).not.toBe(uuid3);
            expect(uuid1).not.toBe(uuid3);

            // Check UUID format
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
            expect(uuid1).toMatch(uuidRegex);
            expect(uuid2).toMatch(uuidRegex);
            expect(uuid3).toMatch(uuidRegex);
        });
    });

    describe('GPS Calculations', () => {
        test('should calculate distances accurately', async () => {
            const { calculateDistance } = await import('../js/utils.js');

            // Brisbane to Gold Coast (approximately 70km)
            const distance = calculateDistance(-27.4698, 153.0251, -28.0167, 153.4000);
            expect(distance).toBeGreaterThan(60);
            expect(distance).toBeLessThan(80);

            // Same location should be ~0km
            const sameLocation = calculateDistance(-27.4698, 153.0251, -27.4698, 153.0251);
            expect(sameLocation).toBeLessThan(0.1);
        });
    });

    describe('Error Handling', () => {
        test('should handle invalid dates gracefully', async () => {
            const { formatDate } = await import('../js/utils.js');

            expect(formatDate('invalid', 'long')).toBe('Invalid Date');
            expect(formatDate(null, 'long')).toBe('Invalid Date');
        });

        test('should handle invalid times gracefully', async () => {
            const { formatTime } = await import('../js/utils.js');

            expect(formatTime('invalid', '12h')).toBe('Invalid Time');
            expect(formatTime('25:00', '12h')).toBe('Invalid Time');
        });
    });

    describe('String Utilities', () => {
        test('should truncate strings correctly', async () => {
            const { truncate } = await import('../js/utils.js');

            const longString = 'This is a very long string that needs truncation';
            expect(truncate(longString, 20)).toBe('This is a very long ...');
            expect(truncate('Short', 20)).toBe('Short');
        });

        test('should capitalize strings correctly', async () => {
            const { capitalize } = await import('../js/utils.js');

            expect(capitalize('hello')).toBe('Hello');
            expect(capitalize('HELLO')).toBe('Hello');
            expect(capitalize('hELLO')).toBe('Hello');
        });
    });
});

describe('Common Issues Prevention', () => {
    test('should prevent XSS in HTML escaping', async () => {
        const { escapeHTML } = await import('../js/utils.js');

        const malicious = '<script>alert("XSS")</script>';
        const escaped = escapeHTML(malicious);
        
        expect(escaped).not.toContain('<script>');
        expect(escaped).toContain('<script>');
    });

    test('should handle empty and null values', async () => {
        const { 
            validateEmail, 
            validatePhone, 
            formatCallsign 
        } = await import('../js/utils.js');

        // Empty values should be handled gracefully
        expect(validateEmail('')).toBe(true); // Optional field
        expect(validatePhone('')).toBe(true); // Optional field
        expect(formatCallsign('')).toBe('');
    });

    test('should handle edge cases in date calculations', async () => {
        const { daysUntil, isPastDate, isToday } = await import('../js/utils.js');

        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        expect(isToday(today)).toBe(true);
        expect(isPastDate(yesterday)).toBe(true);
        expect(isPastDate(tomorrow)).toBe(false);
        expect(daysUntil(tomorrow)).toBe(1);
    });
});
