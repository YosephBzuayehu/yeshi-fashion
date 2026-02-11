import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const galleryImages = [
    "/image/photo10.webp",
    "/image/photo9.webp",
    "/image/photo4.jpg",
    "/image/photo11.webp",
    "/image/photo8.jpg",
    "/image/photo2.jpg"
];

const Gallery = () => {
    const { t, language } = useLanguage();

    return (
        <section id="gallery" className="section-padding">
            <div className="container">
                <div className="section-title">
                    <h2>{t.gallery_title}</h2>
                    <p>{t.gallery_subtitle}</p>
                </div>
                <div className="gallery-grid">
                    {galleryImages.map((src, index) => (
                        <div className="gallery-item" key={index}>
                            <img src={src} alt={`Fashion Design ${index + 1}`} loading="lazy" />
                            <div className="gallery-overlay">
                                <h3>{language === 'en' ? 'Design' : 'ዲዛይን'} {index + 1}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
