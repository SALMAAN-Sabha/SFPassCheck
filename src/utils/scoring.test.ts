import { describe, it, expect } from 'vitest';
import { calculateStrength } from './scoring';

describe('calculateStrength', () => {
    it('should return 0 for empty password', () => {
        const result = calculateStrength('');
        expect(result.score).toBe(0);
        expect(result.label).toBe('Weak');
    });

    it('should detect common passwords', () => {
        const result = calculateStrength('password');
        expect(result.score).toBe(0);
        expect(result.label).toBe('Weak');
        expect(result.feedback).toContain('This is a very common password.');
    });

    it('should score weak numeric passwords', () => {
        const result = calculateStrength('123456');
        expect(result.score).toBeLessThan(20);
        expect(result.label).toBe('Weak');
    });

    it('should score strong passwords correctly', () => {
        // Length 16, mixed chars, random-ish
        const result = calculateStrength('Tr0ub4dour&3Tr0ub4dour&3');
        expect(result.score).toBeGreaterThan(60);
        expect(result.label).not.toBe('Weak');
    });

    it('should provide feedback for patterns', () => {
        const result = calculateStrength('abc');
        expect(result.feedback).toContain('Avoid sequential patterns like "abc" or "123".');
    });
});
