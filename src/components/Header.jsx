import React from 'react';
import { Search, ShoppingBag, User, Menu } from 'lucide-react';

export default function Header({ onOpenCart }) {
    return (
        <header className="sticky top-0 z-40 bg-page/95 backdrop-blur-sm border-b border-border">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Mobile Menu & Search */}
                <div className="flex items-center gap-4 md:hidden">
                    <button className="text-white hover:text-accent"><Menu size={24} /></button>
                    <button className="text-white hover:text-accent"><Search size={22} /></button>
                </div>

                {/* Logo */}
                <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:mr-auto">
                    <a href="/" className="text-2xl md:text-3xl font-display font-bold italic tracking-tighter">
                        HYPE<span className="text-accent">STORE</span>
                    </a>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 mx-auto">
                    {['LANÇAMENTOS', 'SNEAKERS', 'APPAREL', 'ACESSÓRIOS', 'SALE'].map((item) => (
                        <a key={item} href="#" className="text-sm font-bold hover:text-accent transition-colors">
                            {item}
                        </a>
                    ))}
                </nav>

                {/* Icons */}
                <div className="flex items-center gap-4 md:gap-6">
                    <button className="hidden md:block text-white hover:text-accent transition-colors">
                        <Search size={22} />
                    </button>
                    <button className="hidden md:block text-white hover:text-accent transition-colors">
                        <User size={22} />
                    </button>
                    <button
                        onClick={onOpenCart}
                        className="text-white hover:text-accent transition-colors relative"
                    >
                        <ShoppingBag size={22} />
                        <span className="absolute -top-1 -right-1 bg-accent text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">2</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
