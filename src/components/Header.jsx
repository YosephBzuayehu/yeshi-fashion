import React, { useState, useEffect } from 'react';
import { FaCut, FaBars, FaTimes, FaMoon, FaSun, FaGlobe } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const { language, switchLanguage, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);

        // Default to light mode as requested
        document.body.classList.remove('dark-mode');
        setDarkMode(false);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const scrollToSection = (id) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const toggleTheme = () => {
        setDarkMode(!darkMode);
        document.body.classList.toggle('dark-mode');
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <div className="logo">
                    <FaCut /> {t.footer_about}
                </div>

                <div className="nav-wrapper">
                    <nav className={`nav-menu ${isOpen ? 'active' : ''}`}>
                        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="nav-link">{t.nav_home}</a>
                        <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="nav-link">{t.nav_about}</a>
                        <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="nav-link">{t.nav_services}</a>
                        <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }} className="nav-link">{t.nav_gallery}</a>
                        <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="nav-link">{t.nav_contact}</a>
                    </nav>

                    {/* Actions visible on right of links (Desktop) and side of menu icon (Mobile) */}
                    <div className="header-actions">
                        <button onClick={toggleTheme} className="action-btn" title="Toggle Theme">
                            {darkMode ? <FaSun /> : <FaMoon />}
                        </button>
                        <div className="lang-switcher">
                            <button
                                onClick={() => switchLanguage('en')}
                                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => switchLanguage('am')}
                                className={`lang-btn ${language === 'am' ? 'active' : ''}`}
                            >
                                አማ
                            </button>
                        </div>
                    </div>

                    <div className="menu-toggle" onClick={toggleMenu}>
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
