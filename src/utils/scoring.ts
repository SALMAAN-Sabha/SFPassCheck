import { calculateEntropy } from './entropy';
import { checkRepetitivePatterns, checkSequentialPatterns } from './patterns';
import { isCommonPassword, containsDictionaryWord } from './dictionary';

export interface StrengthResult {
    score: number;
    label: 'Weak' | 'Fair' | 'Good' | 'Strong' | 'Excellent';
    feedback: string[];
    entropy: number;
}

export const calculateStrength = (password: string): StrengthResult => {
    const feedback: string[] = [];
    let score = 0;

    if (!password) {
        return { score: 0, label: 'Weak', feedback: [], entropy: 0 };
    }

    const entropy = calculateEntropy(password);

    // 1. Length Score (0-30)
    if (password.length >= 8) score += 10;
    if (password.length >= 12) score += 10;
    if (password.length >= 16) score += 10;

    // 2. Character Diversity (0-20)
    if (/[a-z]/.test(password)) score += 5;
    if (/[A-Z]/.test(password)) score += 5;
    if (/[0-9]/.test(password)) score += 5;
    if (/[^a-zA-Z0-9]/.test(password)) score += 5;

    // 3. Entropy Bonus (0-15)
    if (entropy > 50) score += 5;
    if (entropy > 80) score += 5;
    if (entropy > 100) score += 5;

    // 4. Pattern Penalties
    if (checkRepetitivePatterns(password)) {
        score -= 10;
        feedback.push('Avoid repetitive characters.');
    }
    if (checkSequentialPatterns(password)) {
        score -= 10;
        feedback.push('Avoid sequential patterns like "abc" or "123".');
    }

    // 5. Common Password & Dictionary Check
    if (isCommonPassword(password)) {
        score = 0; // Immediate fail
        feedback.push('This is a very common password.');
    } else {
        // Add points for NOT being common (0-20)
        score += 20;

        const dictWord = containsDictionaryWord(password);
        if (dictWord) {
            score -= 10;
            feedback.push(`Contains dictionary word: "${dictWord}".`);
        } else {
            score += 15; // Bonus for no dictionary words
        }
    }

    // Normalize Score
    score = Math.max(0, Math.min(100, score));

    let label: StrengthResult['label'] = 'Weak';
    if (score >= 80) label = 'Excellent';
    else if (score >= 60) label = 'Strong';
    else if (score >= 40) label = 'Good';
    else if (score >= 20) label = 'Fair';

    return { score, label, feedback, entropy };
};
