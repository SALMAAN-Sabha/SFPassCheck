export const checkRepetitivePatterns = (password: string): boolean => {
    return /(.)\1{2,}/.test(password); // Detects 3 or more identical characters in a row
};

export const checkSequentialPatterns = (password: string): boolean => {
    const sequences = [
        'abcdefghijklmnopqrstuvwxyz',
        'ZYXWVUTSRQPONMLKJIHGFEDCBA', // Reverse
        '01234567890',
        '09876543210', // Reverse
        'qwertyuiop',
        'asdfghjkl',
        'zxcvbnm'
    ];

    const lowerPassword = password.toLowerCase();

    for (const seq of sequences) {
        for (let i = 0; i < seq.length - 2; i++) {
            const sub = seq.substring(i, i + 3);
            if (lowerPassword.includes(sub)) {
                return true;
            }
        }
    }
    return false;
};
