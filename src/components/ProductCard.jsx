import React from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEFAULT_IMAGE } from '../constants';

export default function ProductCard({ id, title, price, image }) {
    const displayImage = image || DEFAULT_IMAGE;

    return (
        <Link to={`/product/${id}`} className="group cursor-pointer block">
            <div className="relative aspect-[3/4] bg-white overflow-hidden mb-4">
                <span className="absolute top-2 left-2 bg-accent text-black text-xs font-bold px-2 py-1 z-10 uppercase">
                    Novo
                </span>
                <img
                    src={displayImage}
                    alt={title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />

                {/* Quick Add Button - Desktop */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:block">
                    <button
                        className="w-full bg-accent text-black font-bold uppercase py-3 hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2"
                        onClick={(e) => {
                            e.preventDefault(); // Prevent navigation if adding to cart directly
                            // addToCart logic here eventually
                            console.log('Quick add', id);
                        }}
                    >
                        <Plus size={18} /> Adicionar Rápido
                    </button>
                </div>

                {/* Mobile Quick Add Button */}
                <button
                    className="absolute bottom-2 right-2 bg-accent text-black p-2 md:hidden"
                    onClick={(e) => {
                        e.preventDefault();
                        console.log('Quick add mobile', id);
                    }}
                >
                    <Plus size={20} />
                </button>
            </div>

            <div className="space-y-1">
                <h3 className="font-bold text-lg leading-tight uppercase group-hover:text-accent transition-colors line-clamp-2">
                    {title}
                </h3>
                <p className="text-accent font-mono font-bold text-lg">{price}</p>
                <p className="text-xs text-muted uppercase">3x Sem Juros</p>
            </div>
        </Link>
    );
}
