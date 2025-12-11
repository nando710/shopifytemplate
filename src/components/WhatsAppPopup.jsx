import React, { useState, useEffect } from 'react';
import { X, Phone, ArrowRight } from 'lucide-react';
import Button from './ui/Button';

export default function WhatsAppPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            // Check if user has already seen/closed it in session (optional, but good UX)
            // For now, simple 5s delay as requested
            setIsVisible(true);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate data collection
        console.log("Lead captured:", phoneNumber);

        setSubmitted(true);
        // Optional: Redirect to actual group after delay
        // window.open('https://chat.whatsapp.com/YOUR_GROUP_LINK', '_blank');

        setTimeout(() => {
            setIsVisible(false);
        }, 2000);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center px-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={() => setIsVisible(false)}
            />

            {/* Modal */}
            <div className="relative bg-card border border-border w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-300">
                <button
                    onClick={() => setIsVisible(false)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                {!submitted ? (
                    <div className="text-center space-y-6">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                            <Phone className="text-green-500" size={32} />
                        </div>

                        <div>
                            <h2 className="text-3xl font-display font-bold italic uppercase mb-2">
                                VIP ACCESS <span className="text-green-500">ONLY</span>
                            </h2>
                            <p className="text-gray-300">
                                Entre para o grupo secreto no WhatsApp e receba os drops 1 hora antes de todo mundo.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-mono">
                                    🇧🇷 +55
                                </span>
                                <input
                                    type="tel"
                                    placeholder="(11) 99999-9999"
                                    className="w-full bg-black/50 border border-border p-4 pl-20 text-white placeholder-gray-600 focus:outline-none focus:border-green-500 font-mono"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    required
                                />
                            </div>
                            <Button variant="primary" className="w-full bg-green-500 hover:bg-green-400 text-black border-none">
                                ENTRAR NO GRUPO <ArrowRight size={18} className="ml-2" />
                            </Button>
                        </form>

                        <p className="text-xs text-gray-500 uppercase tracking-widest">
                            🔥 +2.400 membros já entraram
                        </p>
                    </div>
                ) : (
                    <div className="text-center py-8 space-y-4 animate-in fade-in slide-in-from-bottom-4">
                        <h3 className="text-2xl font-bold uppercase text-green-500">
                            BEM-VINDO A FAMÍLIA!
                        </h3>
                        <p className="text-gray-300">
                            Você foi adicionado à lista VIP. Fique atento.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
