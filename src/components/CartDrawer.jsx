import React from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Button from './ui/Button';

export default function CartDrawer({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-card border-l border-border h-full flex flex-col animate-in slide-in-from-right duration-300">
                <div className="p-6 border-b border-border flex items-center justify-between">
                    <h2 className="text-2xl font-bold">SEU CARRINHO (2)</h2>
                    <button onClick={onClose} className="text-white hover:text-accent transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Cart Item Mockup */}
                    {[1, 2].map((item) => (
                        <div key={item} className="flex gap-4">
                            <div className="w-24 h-24 bg-white/5 border border-border flex items-center justify-center shrink-0">
                                <span className="text-xs text-muted">IMG</span>
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="font-display text-lg leading-tight mb-1">NIKE TECH FLEECE HOODIE</h3>
                                    <p className="text-sm text-muted">Black / M</p>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center border border-border">
                                        <button className="p-1 hover:bg-white/10"><Minus size={14} /></button>
                                        <span className="px-3 text-sm font-mono">1</span>
                                        <button className="p-1 hover:bg-white/10"><Plus size={14} /></button>
                                    </div>
                                    <span className="text-accent font-bold font-mono">R$ 699,90</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-6 border-t border-border bg-page">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-muted uppercase text-sm">Subtotal</span>
                        <span className="text-xl font-bold font-mono">R$ 1.399,80</span>
                    </div>
                    <p className="text-xs text-muted mb-4 text-center">Taxas e frete calculados no checkout.</p>
                    <Button variant="primary" className="w-full">
                        FINALIZAR COMPRA
                    </Button>
                </div>
            </div>
        </div>
    );
}
