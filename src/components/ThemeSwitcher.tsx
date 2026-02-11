import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './ThemeSwitcher.css';

type Theme = 'cyberpunk' | 'matrix' | 'sunset' | 'ocean';

const themes: Record<Theme, { primary: string; secondary: string; background: string; card: string }> = {
    cyberpunk: {
        primary: '#bd34fe',
        secondary: '#4dffff',
        background: '#050505',
        card: 'rgba(20, 20, 20, 0.6)'
    },
    matrix: {
        primary: '#00ff41',
        secondary: '#008f11',
        background: '#000000',
        card: 'rgba(0, 20, 0, 0.6)'
    },
    sunset: {
        primary: '#ff2e63',
        secondary: '#ff9900',
        background: '#1a0505',
        card: 'rgba(30, 10, 10, 0.6)'
    },
    ocean: {
        primary: '#006994',
        secondary: '#00b4d8',
        background: '#001e2b',
        card: 'rgba(0, 30, 40, 0.6)'
    }
};

const themeOrder: Theme[] = ['cyberpunk', 'matrix', 'sunset', 'ocean'];

const ThemeSwitcher: React.FC = () => {
    const [currentThemeIndex, setCurrentThemeIndex] = useState(0);

    const toggleTheme = () => {
        const nextIndex = (currentThemeIndex + 1) % themeOrder.length;
        setCurrentThemeIndex(nextIndex);
    };

    useEffect(() => {
        const root = document.documentElement;
        const themeName = themeOrder[currentThemeIndex];
        const theme = themes[themeName];

        root.style.setProperty('--primary-color', theme.primary);
        root.style.setProperty('--secondary-color', theme.secondary);
        root.style.setProperty('--bg-card', theme.card);

        window.dispatchEvent(new CustomEvent('themeChange', { detail: { theme: themeName, colors: theme } }));

    }, [currentThemeIndex]);

    return (
        <div className="theme-switcher">
            <motion.button
                className="theme-toggle-btn"
                onClick={toggleTheme}
                title="Change Color Theme"
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px var(--primary-color)" }}
                whileTap={{ scale: 0.95, rotate: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
                🎨 Theme: {themeOrder[currentThemeIndex].toUpperCase()}
            </motion.button>
        </div>
    );
};

export default ThemeSwitcher;
