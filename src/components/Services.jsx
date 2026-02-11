import React from 'react';
import {
    FaCut, FaGem, FaHeart, FaUserTie, FaComments
} from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
    const { t } = useLanguage();

    const servicesData = [
        { icon: <FaCut />, title: t.service_custom_title, desc: t.service_custom_desc },
        { icon: <FaGem />, title: t.service_traditional_title, desc: t.service_traditional_desc },
        { icon: <FaHeart />, title: t.service_wedding_title, desc: t.service_wedding_desc },
        { icon: <FaCut />, title: t.service_tailoring_title, desc: t.service_tailoring_desc },
        { icon: <FaUserTie />, title: t.service_uniform_title, desc: t.service_uniform_desc },
        { icon: <FaComments />, title: t.service_consultation_title, desc: t.service_consultation_desc },
    ];

    return (
        <section id="services" className="section-padding bg-light">
            <div className="container">
                <div className="section-title">
                    <h2>{t.services_title}</h2>
                    <p>{t.services_subtitle}</p>
                </div>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
