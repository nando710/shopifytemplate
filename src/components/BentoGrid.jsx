import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import { DEFAULT_IMAGE } from '../constants';

const CATEGORIES = [
    {
        id: 1,
        title: 'SNEAKERS',
        image: DEFAULT_IMAGE,
        size: 'col-span-12 md:col-span-6 lg:col-span-6 row-span-2 aspect-square md:aspect-auto', // Large Square Desktop, Square Mobile
        textColor: 'text-white'
    },
    {
        id: 2,
        title: 'TECH FLEECE',
        image: DEFAULT_IMAGE,
        size: 'col-span-6 md:col-span-6 lg:col-span-3 row-span-1 aspect-square md:aspect-auto', // 2 col mobile
        textColor: 'text-white'
    },
    {
        id: 3,
        title: 'ACCESSORIES',
        image: DEFAULT_IMAGE,
        size: 'col-span-6 md:col-span-6 lg:col-span-3 row-span-1 aspect-square md:aspect-auto', // 2 col mobile
        textColor: 'text-white'
    },
    {
        id: 4,
        title: 'EXCLUSIVES',
        image: DEFAULT_IMAGE,
        size: 'col-span-6 md:col-span-6 lg:col-span-3 row-span-1 aspect-square md:aspect-auto', // 2 col mobile
        textColor: 'text-white'
    },
    {
        id: 5,
        title: 'SALE',
        image: DEFAULT_IMAGE,
        size: 'col-span-6 md:col-span-6 lg:col-span-3 row-span-1 aspect-square md:aspect-auto', // 2 col mobile
        textColor: 'text-accent'
    }
];

export default function BentoGrid() {
    return (
        <section className="py-12 md:py-20 bg-page border-b border-border">
            <div className="container mx-auto px-4">
                <div className="flex justify-center md:justify-between items-end mb-8 md:mb-12">
                    {/* Title content ... */}
                    <h2 className="text-3xl md:text-6xl font-display font-bold uppercase italic leading-none text-center md:text-left">
                        SHOP BY <br />
                        <span className="text-accent">CATEGORY</span>
                    </h2>
                </div>

                <div className="grid grid-cols-12 gap-4 h-auto md:h-[600px]">
                    {CATEGORIES.map((cat, index) => (
                        <Reveal
                            key={cat.id}
                            className={`contents`}
                            delay={index * 100}
                        >
                            <div
                                className={`relative group overflow-hidden border border-border bg-card cursor-pointer ${cat.size}`}
                            >
                                <img
                                    src={cat.image}
                                    alt={cat.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                <div className="absolute bottom-0 left-0 p-3 md:p-6 w-full flex justify-between items-end">
                                    <h3 className={`text-sm md:text-4xl font-display font-bold uppercase italic ${cat.textColor}`}>
                                        {cat.title}
                                    </h3>
                                    <div className="bg-accent text-black p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                        <ArrowUpRight size={24} />
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
