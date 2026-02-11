import React from 'react';
import { FaFacebook, FaInstagram, FaTelegram, FaTwitter, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t, language } = useLanguage();

    // Function to get the current year based on the selected language/calendar
    const getCurrentYear = () => {
        const gregorianYear = new Date().getFullYear();

        if (language === 'am') {
            // Ethiopian calendar is approximately 7-8 years behind Gregorian
            // The Ethiopian year changes on September 11 (or 12 in leap years)
            const currentDate = new Date();
            const currentMonth = currentDate.getMonth(); // 0-11
            const currentDay = currentDate.getDate();

            // If before September 11, subtract 8 years; otherwise subtract 7 years
            if (currentMonth < 8 || (currentMonth === 8 && currentDay < 11)) {
                return gregorianYear - 8;
            } else {
                return gregorianYear - 7;
            }
        }

        // Default to Gregorian year for English
        return gregorianYear;
    };

    const currentYear = getCurrentYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col" style={{ textAlign: 'left' }}>
                        <h3 style={{
                            color: '#d81b60',
                            marginBottom: '15px',
                            fontSize: '1.8rem',
                            fontWeight: '700',
                            fontFamily: "'Playfair Display', serif"
                        }}>Yeshi Fashion</h3>
                        <p style={{ marginBottom: '20px' }}>{t.footer_desc}</p>
                        <div className="social-icons" style={{ display: 'flex', gap: '15px', fontSize: '1.5rem' }}>
                            <a href="https://t.me/yeshifashionnn" style={{ color: '#fff', transition: 'color 0.3s' }} target="_blank" rel="noreferrer" onMouseOver={(e) => e.currentTarget.style.color = '#d81b60'} onMouseOut={(e) => e.currentTarget.style.color = '#fff'}><FaTelegram /></a>
                            <a href="https://instagram.com/yeshifashionnn" style={{ color: '#fff', transition: 'color 0.3s' }} target="_blank" rel="noreferrer" onMouseOver={(e) => e.currentTarget.style.color = '#d81b60'} onMouseOut={(e) => e.currentTarget.style.color = '#fff'}><FaInstagram /></a>
                            <a href="https://facebook.com/yeshifashionnn" style={{ color: '#fff', transition: 'color 0.3s' }} target="_blank" rel="noreferrer" onMouseOver={(e) => e.currentTarget.style.color = '#d81b60'} onMouseOut={(e) => e.currentTarget.style.color = '#fff'}><FaFacebook /></a>
                            <a href="https://twitter.com/yeshifashionnn" style={{ color: '#fff', transition: 'color 0.3s' }} target="_blank" rel="noreferrer" onMouseOver={(e) => e.currentTarget.style.color = '#d81b60'} onMouseOut={(e) => e.currentTarget.style.color = '#fff'}><FaTwitter /></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h3>{t.footer_services}</h3>
                        <ul className="footer-links">
                            <li><a href="#services">{t.service_tailoring_title}</a></li>
                            <li><a href="#services">{t.service_traditional_title}</a></li>
                            <li><a href="#services">{t.service_wedding_title}</a></li>
                            <li><a href="#services">{t.service_uniform_title}</a></li>
                            <li><a href="#services">{t.service_custom_title}</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>{t.footer_quick_links}</h3>
                        <ul className="footer-links">
                            <li><a href="#home">{t.nav_home}</a></li>
                            <li><a href="#about">{t.nav_about}</a></li>
                            <li><a href="#services">{t.nav_services}</a></li>
                            <li><a href="#gallery">{t.nav_gallery}</a></li>
                            <li><a href="#contact">{t.nav_contact}</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>{t.footer_connect}</h3>
                        <p style={{ marginBottom: '12px', lineHeight: '1.8', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FaMapMarkerAlt style={{ color: '#d81b60', fontSize: '1.2rem' }} />
                            {t.contact_location}
                        </p>
                        <p style={{ marginBottom: '12px', lineHeight: '1.8', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FaEnvelope style={{ color: '#d81b60', fontSize: '1.2rem' }} />
                            {t.contact_email}
                        </p>
                        <p style={{ lineHeight: '1.8', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FaPhone style={{ color: '#d81b60', fontSize: '1.2rem' }} />
                            {t.contact_phone}
                        </p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© {currentYear} {language === 'am' ? 'የሺ ፋሽን እና ዲዛይን | መብቱ በህግ የተጠበቀ ነው' : 'Yeshi Fashion & Design | All Rights Reserved'}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
