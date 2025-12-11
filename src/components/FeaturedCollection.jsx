import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { DEFAULT_IMAGE } from '../constants';

const PRODUCTS = [
    // SNEAKERS
    { id: 1, category: 'SNEAKERS', title: 'Nike Air Max Plus TN', price: 'R$ 1.199,99', image: DEFAULT_IMAGE },
    { id: 3, category: 'SNEAKERS', title: 'Yeezy Slide Pure', price: 'R$ 899,90', image: DEFAULT_IMAGE },
    { id: 5, category: 'SNEAKERS', title: 'Jordan 1 Retro High', price: 'R$ 1.499,90', image: DEFAULT_IMAGE },
    { id: 6, category: 'SNEAKERS', title: 'Dunk Low Panda', price: 'R$ 999,90', image: DEFAULT_IMAGE },

    // APPAREL
    { id: 2, category: 'APPAREL', title: 'Tech Fleece Hoodie Black', price: 'R$ 699,90', image: DEFAULT_IMAGE },
    { id: 4, category: 'APPAREL', title: 'Supreme Box Logo Tee', price: 'R$ 499,90', image: DEFAULT_IMAGE },
    { id: 7, category: 'APPAREL', title: 'Essentials Hoodie', price: 'R$ 899,90', image: DEFAULT_IMAGE },
    { id: 8, category: 'APPAREL', title: 'Palace Tri-Ferg Tee', price: 'R$ 399,90', image: DEFAULT_IMAGE },

    // ACCESSORIES
    { id: 9, category: 'ACCESSORIES', title: 'Supreme Cap', price: 'R$ 299,90', image: DEFAULT_IMAGE },
    { id: 10, category: 'ACCESSORIES', title: 'Nike Socks (Pack)', price: 'R$ 89,90', image: DEFAULT_IMAGE },
];

const TABS = ['ALL', 'SNEAKERS', 'APPAREL', 'ACCESSORIES'];

export default function FeaturedCollection() {
    const [activeTab, setActiveTab] = useState('ALL');

    const filteredProducts = activeTab === 'ALL'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeTab);

    return (
        <section className="py-12 md:py-20 bg-page border-b border-border">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12 gap-6">
                    <h2 className="text-3xl md:text-6xl font-display font-bold uppercase italic text-center md:text-left">
                        MAIS <span className="text-accent">VENDIDOS</span>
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

                <div className="mt-12 text-center">
                    <a href="#" className="inline-block text-sm font-bold border-b border-accent pb-1 hover:text-accent transition-colors">
                        VER TODOS OS PRODUTOS
                    </a>
                </div>
            </div>
        </section>
    );
}
