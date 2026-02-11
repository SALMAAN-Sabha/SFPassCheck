import commonPasswords from '../data/common-passwords.json';
import dictionary from '../data/dictionary-en.json';

export const isCommonPassword = (password: string): boolean => {
    return commonPasswords.includes(password);
};

export const containsDictionaryWord = (password: string): string | null => {
    const lowerPassword = password.toLowerCase();
    for (const word of dictionary) {
        if (lowerPassword.includes(word.toLowerCase()) && word.length > 3) {
            return word;
        }
    }
    return null;
};
