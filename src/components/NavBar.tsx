import React, { useState } from 'react';
import './NavBar.css';

const NavBar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
                    SFPassCheck
                </a>

                <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
                    <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
                    <a href="#docs" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('docs'); }}>Docs</a>
                    <a href="#blog" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('blog'); }}>Blog</a>
                    <a href="#faq" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a>
                    <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
                </div>

                <div className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
