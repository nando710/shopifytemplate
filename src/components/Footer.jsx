import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-page border-t border-border pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-display font-bold text-2xl uppercase mb-6">NEWSLETTER</h3>
                        <p className="text-muted mb-6 max-w-md">
                            Cadastre-se para receber drops exclusivos, promoções antecipadas e novidades da cena streetwear.
                        </p>
                        <form className="flex max-w-md">
                            <input
                                type="email"
                                placeholder="SEU EMAIL"
                                className="flex-1 bg-transparent border border-border px-4 py-3 focus:border-accent outline-none text-white font-bold placeholder:text-muted/50"
                            />
                            <button className="bg-accent text-black font-bold uppercase px-6 hover:bg-white transition-colors">
                                ASSINAR
                            </button>
                        </form>
                    </div>

                    <div>
                        <h4 className="font-bold uppercase mb-6">AJUDA</h4>
                        <ul className="space-y-4 text-muted text-sm">
                            <li><a href="#" className="hover:text-accent">Central de Ajuda</a></li>
                            <li><a href="#" className="hover:text-accent">Trocas e Devoluções</a></li>
                            <li><a href="#" className="hover:text-accent">Prazos de Entrega</a></li>
                            <li><a href="#" className="hover:text-accent">Tabela de Medidas</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold uppercase mb-6">INSTITUCIONAL</h4>
                        <ul className="space-y-4 text-muted text-sm">
                            <li><a href="#" className="hover:text-accent">Sobre Nós</a></li>
                            <li><a href="#" className="hover:text-accent">Lojas Físicas</a></li>
                            <li><a href="#" className="hover:text-accent">Carreiras</a></li>
                            <li><a href="#" className="hover:text-accent">Termos de Uso</a></li>
                        </ul>
                    </div>
                </div>

                <div className="py-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                    <p className="text-muted text-sm">
                        © 2024 HYPE.STREET. Todos os direitos reservados.
                    </p>

                    <div className="flex gap-6">
                        <Instagram size={20} className="text-muted hover:text-accent cursor-pointer" />
                        <Twitter size={20} className="text-muted hover:text-accent cursor-pointer" />
                        <Facebook size={20} className="text-muted hover:text-accent cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
