import React, { useRef, useEffect, useState } from 'react';
import Button from './ui/Button';
import './SaleSection.css';

export default function SaleSection() {
    const cardRef = useRef(null);
    const [style, setStyle] = useState({});
    const [hoverStyle, setHoverStyle] = useState("");

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;

        const { left, top, width, height } = card.getBoundingClientRect();
        const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const y = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

        const l = x - left;
        const t = y - top;

        const px = Math.abs(Math.floor(100 / width * l) - 100);
        const py = Math.abs(Math.floor(100 / height * t) - 100);

        const lp = (50 + (px - 50) / 1.5);
        const tp = (50 + (py - 50) / 1.5);
        const px_spark = (50 + (px - 50) / 7);
        const py_spark = (50 + (py - 50) / 7);
        const p_opc = 20 + (Math.abs((50 - px) + (50 - py)) * 1.5);

        const ty = ((tp - 50) / 2) * -1;
        const tx = ((lp - 50) / 1.5) * .5;

        const transform = `rotateX(${ty}deg) rotateY(${tx}deg)`;

        setStyle({ transform: transform });

        setHoverStyle(`
      .card:hover:before { background-position: ${lp}% ${tp}%; }
      .card:hover:after { background-position: ${px_spark}% ${py_spark}%; opacity: ${p_opc / 100}; }
    `);
    };

    const handleMouseLeave = () => {
        setStyle({});
        setHoverStyle("");
        setTimeout(() => {
            // Optional: Re-add animated class if we wanted the idle animation back
        }, 2500);
    };

    return (
        <section className="grid md:grid-cols-2 border-b border-border overflow-hidden">
            {/* Visual Side (Left) - Card */}
            <div
                className="relative aspect-square md:aspect-auto flex items-center justify-center bg-black perspective-container overflow-hidden"
            >
                <div className="three-d-wrapper" style={{ perspective: '750px' }}>
                    <div
                        ref={cardRef}
                        className="card mewtwo animated"
                        style={style}
                        onMouseMove={handleMouseMove}
                        onTouchMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        onTouchEnd={handleMouseLeave}
                    ></div>
                </div>
            </div>

            {/* Content Side (Right) */}
            <div
                className="flex flex-col justify-center items-center md:items-start p-8 md:p-20 bg-card text-center md:text-left"
            >
                <span className="text-accent font-bold tracking-widest uppercase mb-2 md:mb-4 text-sm md:text-base">Summer Sale</span>
                <h2 className="text-3xl md:text-6xl font-display font-bold uppercase mb-4 md:mb-6 leading-none">
                    DESCONTOS DE <br />
                    <span className="text-accent">ATÉ 50% OFF</span>
                </h2>
                <p className="text-muted text-lg mb-8 max-w-md">
                    Peças selecionadas com preços imperdíveis. Aproveite o cartão holográfico raro Mewtwo edição limitada.
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                    <Button variant="primary">VER OFERTAS</Button>
                </div>
            </div>

            {/* Inject dynamic styles for hover effects */}
            <style>{hoverStyle}</style>
        </section>
    );
}

