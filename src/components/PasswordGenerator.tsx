/* PasswordGenerator.tsx */
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './PasswordGenerator.css';

interface PasswordGeneratorProps {
    onSelect: (password: string) => void;
}

const PasswordGenerator: React.FC<PasswordGeneratorProps> = ({ onSelect }) => {
    const [length, setLength] = useState(16);
    const [includeLowercase, setIncludeLowercase] = useState(true);
    const [includeUppercase, setIncludeUppercase] = useState(true);
    const [includeNumbers, setIncludeNumbers] = useState(true);
    const [includeSymbols, setIncludeSymbols] = useState(true);
    const [generatedPassword, setGeneratedPassword] = useState('');

    const generatePassword = () => {
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

        let chars = '';
        if (includeLowercase) chars += lowercase;
        if (includeUppercase) chars += uppercase;
        if (includeNumbers) chars += numbers;
        if (includeSymbols) chars += symbols;

        if (chars === '') {
            alert('Please select at least one character type.');
            return;
        }

        let password = '';
        const array = new Uint32Array(length);
        window.crypto.getRandomValues(array);

        for (let i = 0; i < length; i++) {
            password += chars[array[i] % chars.length];
        }

        setGeneratedPassword(password);
        onSelect(password);
    };

    const copyToClipboard = () => {
        if (generatedPassword) {
            navigator.clipboard.writeText(generatedPassword);
            alert('Password copied!');
        }
    };

    return (
        <div className="password-generator">
            <h3>Generate Strong Password</h3>

            <div className="controls">
                <label>
                    Length: {length}
                    <input type="range" min="8" max="64" value={length} onChange={(e) => setLength(parseInt(e.target.value))} />
                </label>

                <div className="checkboxes">
                    <label><input type="checkbox" checked={includeLowercase} onChange={(e) => setIncludeLowercase(e.target.checked)} /> Lowercase</label>
                    <label><input type="checkbox" checked={includeUppercase} onChange={(e) => setIncludeUppercase(e.target.checked)} /> Uppercase</label>
                    <label><input type="checkbox" checked={includeNumbers} onChange={(e) => setIncludeNumbers(e.target.checked)} /> Numbers</label>
                    <label><input type="checkbox" checked={includeSymbols} onChange={(e) => setIncludeSymbols(e.target.checked)} /> Symbols</label>
                </div>
            </div>

            <div className="actions">
                <motion.button
                    className="generate-btn"
                    onClick={generatePassword}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Generate New Password
                </motion.button>

                <motion.button
                    className="copy-btn"
                    onClick={copyToClipboard}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Copy
                </motion.button>
            </div>
        </div>
    );
};

export default PasswordGenerator;
