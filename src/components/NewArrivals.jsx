import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../constants';

const TABS = ['ALL', 'SNEAKERS', 'APPAREL', 'ACCESSORIES'];

export default function NewArrivals() {
    const [activeTab, setActiveTab] = useState('ALL');

    // Filter products that have IDs >= 101 to correspond to "New Arrivals"
    // or just filter all products. For now, let's just use all relevant categories.
    // Actually, let's just map the global products to what we want to show.
    // For simplicity, I'll filter products with ID > 100 as "New Arrivals" based on my previous edit.

    const newProducts = PRODUCTS.filter(p => p.id > 100);

    const filteredProducts = activeTab === 'ALL'
        ? newProducts
        : newProducts.filter(p => p.category === activeTab);

    return (
        <section className="py-12 md:py-20 bg-page border-b border-border">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12 gap-6">
                    <h2 className="text-3xl md:text-6xl font-display font-bold uppercase italic text-center md:text-left">
                        LATEST <span className="text-accent">DROPS</span>
                    </h2>

                    {/* Tabs */}
                    <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4">
                        {TABS.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 font-bold uppercase text-sm border-2 transition-all duration-300 ${activeTab === tab
                                    ? 'bg-accent border-accent text-black'
                                    : 'bg-transparent border-border text-muted hover:border-white hover:text-white'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 min-h-[400px]">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className="animate-in fade-in zoom-in duration-500"
                        >
                            <ProductCard {...product} />
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <a href="#" className="inline-block text-sm font-bold border-b border-accent pb-1">
                        VER NOVIDADES
                    </a>
                </div>
            </div>
        </section>
    );
}
