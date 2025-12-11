import React, { useState, useEffect } from 'react';
import Button from './ui/Button';

const SLIDES = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2670&auto=format&fit=crop',
        subtitle: 'Nova Coleção 2024',
        title: 'TECH FLEECE',
        titleSuffix: 'COLLECTION'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1617336636780-e325603a129d?q=80&w=2670&auto=format&fit=crop',
        subtitle: 'Limited Edition',
        title: 'URBAN',
        titleSuffix: 'UTILITY'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=2669&auto=format&fit=crop',
        subtitle: 'Performance Gear',
        title: 'STREET',
        titleSuffix: 'SOCCER'
    }
];

export default function HeroSection() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
        }, 5000); // 5 seconds per slide

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative h-[80vh] w-full bg-border overflow-hidden group">
            {SLIDES.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                >
                    {/* Background Image */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 z-10" />
                    <img
                        src={slide.image}
                        alt={slide.title}
                        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[7000ms] ease-out ${index === currentSlide ? 'scale-105' : 'scale-100'
                            }`}
                    />

                    <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-end pb-24 md:pb-32">
                        <span className="text-accent font-bold tracking-widest uppercase mb-4 animate-fade-in-up">
                            {slide.subtitle}
                        </span>
                        <h2 className="text-4xl md:text-8xl font-display font-bold italic uppercase leading-none mb-4 md:mb-6">
                            {slide.title}
                        </h2>
                        <p className="text-sm md:text-xl text-white/80 max-w-xs md:max-w-xl mb-6 md:mb-8 font-light">
                            {slide.subtitle}
                        </p>
                        <Button variant="primary" className="text-sm md:text-base px-6 py-3 md:px-8 md:py-4">
                            {slide.cta}
                        </Button>
                    </div>
                </div>
            ))}

            {/* Slide Indicators */}
            <div className="absolute bottom-8 right-4 md:right-10 z-30 flex flex-col gap-2">
                {SLIDES.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`w-1 h-8 md:h-12 transition-all duration-300 ${idx === currentSlide ? 'bg-accent h-12 md:h-16' : 'bg-white/20 hover:bg-white/50'
                            }`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>

            <style>{`
        .text-outline {
          -webkit-text-stroke: 2px white;
          color: transparent;
        }
      `}</style>
        </section>
    );
}
