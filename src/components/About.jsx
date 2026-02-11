import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
    const { t } = useLanguage();

    return (
        <section id="about" className="section-padding">
            <div className="container">
                <div className="section-title text-center">
                    <h2>{t.about_title}</h2>
                </div>
                <div className="about-grid">
                    <div className="about-img">
                        <img
                            src="/image/photo1.avif"
                            alt="Fashion Design Workshop"
                        />
                    </div>
                    <div className="about-text">
                        <h3>{t.about_subtitle}</h3>
                        <p>{t.about_desc1}</p>
                        <p>{t.about_desc2}</p>
                        <p>{t.about_desc3}</p>
                        <a href="#contact" className="btn btn-primary">{t.about_btn}</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
