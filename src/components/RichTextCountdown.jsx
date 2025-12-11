import React from 'react';

export default function RichTextCountdown() {
    return (
        <section className="py-24 bg-page border-y border-border relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>

            <div className="container mx-auto px-4 text-center">
                <span className="inline-block border border-accent text-accent px-4 py-1 text-sm font-bold uppercase mb-6 tracking-widest">
                    Oferta Relâmpago
                </span>
                <h2 className="text-5xl md:text-8xl font-display font-bold uppercase italic mb-8">
                    DROP EXCLUSIVO <br />
                    EM BREVE
                </h2>

                <div className="flex justify-center gap-4 md:gap-12 font-mono text-accent">
                    {[
                        { val: '02', label: 'DIAS' },
                        { val: '14', label: 'HORAS' },
                        { val: '35', label: 'MIN' },
                        { val: '22', label: 'SEG' }
                    ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                            <span className="text-4xl md:text-7xl font-bold">{item.val}</span>
                            <span className="text-xs md:text-sm text-muted mt-2">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
        </section>
    );
}
