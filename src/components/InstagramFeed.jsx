import React from 'react';
import { Instagram } from 'lucide-react';

const INSTA_POSTS = [
    'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2670&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2669&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550927312-3af637d7a123?q=80&w=2576&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=2672&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520975661595-6453be3f7070?q=80&w=2574&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop'
];

export default function InstagramFeed() {
    return (
        <section className="py-20 bg-page border-b border-border">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center mb-12">
                    <Instagram size={48} className="text-accent mb-4" />
                    <h2 className="text-4xl md:text-6xl font-display font-bold uppercase italic text-center mb-4">
                        @HYPE.STREET
                    </h2>
                    <p className="text-muted text-center max-w-md">
                        Siga a gente no instagram e marque
                        <span className="text-accent font-bold"> #HYPESTREET </span>
                        para aparecer no nosso feed.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0.5">
                    {INSTA_POSTS.map((src, idx) => (
                        <a
                            href="#"
                            key={idx}
                            className="relative group aspect-square overflow-hidden block"
                        >
                            <img
                                src={src}
                                alt={`Instagram post ${idx + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram className="text-white" size={32} />
                            </div>
                        </a>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-accent text-accent font-bold hover:bg-accent hover:text-black transition-all"
                    >
                        SEGUIR NO INSTAGRAM
                    </a>
                </div>
            </div>
        </section>
    );
}
