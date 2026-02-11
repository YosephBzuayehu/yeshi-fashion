import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';
import './index.css';

function App() {
    // Simple scroll animation trigger
    useEffect(() => {
        const handleScroll = () => {
            const elements = document.querySelectorAll('.animate-me');
            elements.forEach(el => {
                const top = el.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (top < windowHeight - 100) {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }
            });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <LanguageProvider>
            <div className="App">
                <Header />
                <Hero />
                <About />
                <Services />
                <Gallery />
                <Contact />
                <Footer />
            </div>
        </LanguageProvider>
    );
}

export default App;
