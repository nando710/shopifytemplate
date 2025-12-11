import React from 'react';

export default function SocialProof() {
    return (
        <section className="py-20 bg-card">
            <div className="container mx-auto px-4 mb-12 text-center">
                <h2 className="text-3xl md:text-5xl font-display font-bold uppercase">
                    QUEM COMPROU, <span className="text-accent">APROVOU</span>
                </h2>
            </div>

            <div className="flex overflow-x-auto pb-8 gap-4 px-4 snap-x snap-mandatory scrollbar-hide">
                {[1, 2, 3, 4, 5].map((item) => (
                    <div key={item} className="shrink-0 w-64 md:w-80 aspect-[9/16] relative bg-border snap-center group overflow-hidden border border-border">
                        <img
                            src={`https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop&bg=${item}`}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            alt="Customer"
                        />
                        <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                            <p className="text-white font-bold text-sm">@cliente_hype{item}</p>
                            <div className="flex text-accent text-xs">★★★★★</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
