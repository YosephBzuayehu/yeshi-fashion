import React from 'react';
import { FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
    const { t, language } = useLanguage();

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(language === 'en' ? 'Thank you for your message! We will get back to you soon.' : 'ለመለእክትዎ እናመሰግናለን! በቅርቡ እንገናኝዎታለን።');
        e.target.reset();
    };

    return (
        <section id="contact" className="section-padding bg-light">
            <div className="container">
                <div className="section-title text-center">
                    <h2>{t.contact_title}</h2>
                </div>
                <div className="contact-container">
                    {/* Left Column - Contact Info */}
                    <div className="contact-info-card">
                        <h3>{t.contact_connect}</h3>

                        <div className="contact-item">
                            <div className="icon-circle">
                                <FaMapMarkerAlt />
                            </div>
                            <div className="info-content">
                                <h4>{t.contact_location_label}</h4>
                                <p>{t.contact_location}</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="icon-circle">
                                <FaEnvelope />
                            </div>
                            <div className="info-content">
                                <h4>{t.contact_email_label}</h4>
                                <p><a href={`mailto:${t.contact_email}`}>{t.contact_email}</a></p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="icon-circle">
                                <FaPhone />
                            </div>
                            <div className="info-content">
                                <h4>{t.contact_phone_label}</h4>
                                <p><a href={`tel:${t.contact_phone.replace(/\s/g, '')}`}>{t.contact_phone}</a></p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="icon-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polyline points="12 6 12 12 16 14"></polyline>
                                </svg>
                            </div>
                            <div className="info-content">
                                <h4>{t.contact_hours_label}</h4>
                                <p>{t.contact_hours_weekday}</p>
                                <p>{t.contact_hours_saturday}</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Form */}
                    <div className="contact-form-card">
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>{t.contact_name_label}</label>
                                <input type="text" placeholder={t.contact_name_place} required />
                            </div>
                            <div className="form-group">
                                <label>{t.contact_email_label}</label>
                                <input type="email" placeholder={t.contact_email_place} required />
                            </div>
                            <div className="form-group">
                                <label>{t.contact_msg_label}</label>
                                <textarea rows="5" placeholder={t.contact_msg_place} required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">{t.contact_send}</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
