import React from 'react';
import Button from './ui/Button';

export default function ImageWithText() {
    return (
        <section className="grid md:grid-cols-2 border-b border-border">
            <div className="relative aspect-square md:aspect-auto">
                <img
                    src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop"
                    alt="Comunidade VIP"
                    className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-20 bg-card">
                <span className="text-accent font-bold tracking-widest uppercase mb-4">Comunidade VIP</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-6 leading-none">
                    ENTRE NO GRUPO <br />
                    <span className="text-accent">DO WHATSAPP</span>
                </h2>
                <p className="text-muted text-lg mb-8 max-w-md">
                    Receba acesso antecipado aos drops, cupons exclusivos e saiba das novidades antes de todo mundo.
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                    <Button variant="primary">ENTRAR NO GRUPO</Button>
                </div>
            </div>
        </section>
    );
}
