import React from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    const heroStyle = {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${process.env.PUBLIC_URL}/image/back.jpg)`
    };

    return (
        <section id="home" className="hero" style={heroStyle}>
            <div className="hero-content fade-in">
                <h1>{t.hero_title}</h1>
                <p>{t.hero_subtitle}</p>
                <a href="#contact" className="btn btn-primary">
                    <FaPaperPlane style={{ marginRight: '8px' }} /> {t.nav_contact}
                </a>
            </div>
        </section>
    );
};

export default Hero;
