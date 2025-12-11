import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, DEFAULT_IMAGE } from '../constants';
import { ShoppingBag, ArrowLeft, Star, Truck, ShieldCheck, ChevronDown, ChevronUp, Check, Plus, Ruler, CreditCard } from 'lucide-react';
import NewArrivals from '../components/NewArrivals'; // Reuse for Related Products

export default function ProductPage() {
    const { id } = useParams();

    const product = PRODUCTS.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="min-h-screen bg-page text-text-main font-body flex flex-col items-center justify-center">
                <h2 className="text-3xl font-bold uppercase mb-4">Produto não encontrado</h2>
                <Link to="/" className="text-accent underline">Voltar para a loja</Link>
            </div>
        );
    }

    // Mock multiple images for the gallery
    const productImages = [
        product.image || DEFAULT_IMAGE,
        product.image || DEFAULT_IMAGE,
        product.image || DEFAULT_IMAGE,
        product.image || DEFAULT_IMAGE
    ];

    const [activeImage, setActiveImage] = useState(productImages[0]);
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

    // Accordion State for FAQ
    const [openFaq, setOpenFaq] = useState(null);
    const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

    return (
        <div className="bg-black text-white font-body selection:bg-accent selection:text-black">
            <div className="container mx-auto px-4 py-8 mt-4 md:mt-8">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-accent mb-8 transition-colors uppercase font-bold text-sm tracking-widest">
                    <ArrowLeft size={16} />
                    Voltar
                </Link>

                {/* HERO SECTION */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">

                    {/* 1. Thumbnail Gallery (Left) */}
                    <div className="lg:col-span-1 hidden lg:flex flex-col gap-4">
                        {productImages.map((img, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveImage(img)}
                                className={`w-full aspect-square border-2 overflow-hidden transition-all duration-300 ${activeImage === img ? 'border-accent opacity-100' : 'border-transparent opacity-50 hover:opacity-100'
                                    }`}
                            >
                                <img src={img} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>

                    {/* 2. Main Image (Center) */}
                    <div className="lg:col-span-7">
                        <div className="aspect-[3/4] md:aspect-auto md:h-[800px] w-full bg-neutral-900 overflow-hidden relative border border-white/5">
                            <img
                                src={activeImage}
                                alt={product.title}
                                className="w-full h-full object-cover"
                            />
                            {/* Mobile Thumbnails Overlay (Optional, or just hide/show below) */}
                        </div>
                    </div>

                    {/* 3. Product Details (Right) */}
                    <div className="lg:col-span-4 flex flex-col">
                        <h1 className="text-2xl md:text-3xl font-normal text-white mb-2">
                            {product.title}
                        </h1>

                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" />
                                ))}
                            </div>
                            <span className="text-gray-400 text-xs font-bold">(11 Avaliações)</span>
                        </div>

                        {/* PRICE SECTION */}
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-1">
                                <span className="text-[#D4E900] text-3xl font-black tracking-tight">
                                    {product.price}
                                </span>
                                <span className="text-gray-500 text-sm line-through font-bold">
                                    R$ {((parseInt(product.price.replace('R$', '').replace('.', '').replace(',', '')) * 1.2) / 100).toFixed(2).replace('.', ',')}
                                </span>
                                <span className="bg-[#D4E900] text-black text-xs font-bold px-2 py-0.5 rounded-sm">
                                    - 19%
                                </span>
                            </div>

                            <div className="flex items-center gap-2 text-gray-300 text-sm font-bold mb-3">
                                <CreditCard size={16} />
                                <span>em até 12x de <strong className="text-white">R$ {(parseInt(product.price.replace('R$', '').replace('.', '').replace(',', '')) / 1200).toFixed(2).replace('.', ',')}</strong></span>
                            </div>

                            <button className="bg-white text-black text-xs font-bold px-3 py-2 rounded flex items-center gap-2 hover:bg-gray-200 transition-colors mb-3">
                                <Plus size={14} className="border border-black rounded-full p-[1px]" />
                                Formas de pagamento
                            </button>

                            <div className="bg-[#D4E900] text-black text-xs font-bold px-3 py-2 rounded inline-flex items-center gap-2">
                                <div className="w-2 h-2 bg-black rotate-45"></div>
                                6% OFF no pix
                            </div>
                        </div>

                        {/* Size Selector */}
                        <div className="mb-8 space-y-4">
                            {/* "Jaqueta" Section (Mocking the split) */}
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <h3 className="text-base text-white">Tamanho: <span className="font-bold">{selectedSize}</span></h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {product.sizes.map((size) => {
                                        const isSelected = selectedSize === size;
                                        return (
                                            <button
                                                key={size}
                                                onClick={() => setSelectedSize(size)}
                                                className={`relative w-12 h-10 rounded-lg flex items-center justify-center border transition-all duration-200 font-bold ${isSelected
                                                    ? 'border-[#D4E900] text-white'
                                                    : 'bg-neutral-900 border-white/10 text-gray-400 hover:border-white'
                                                    }`}
                                            >
                                                {size}
                                                {isSelected && (
                                                    <div className="absolute -top-2 -left-2 bg-[#D4E900] rounded-full p-0.5 border-2 border-black">
                                                        <Check size={10} className="text-black" strokeWidth={4} />
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <button className="text-[#D4E900] text-xs font-bold flex items-center gap-1 hover:underline uppercase tracking-wider mt-2">
                                <Ruler size={14} /> VER MEDIDAS
                            </button>
                        </div>

                        {/* CTA */}
                        <button className="w-full bg-[#D4E900] hover:bg-[#b8cc00] text-black font-black uppercase py-4 text-base rounded transition-all duration-300 mb-4 tracking-wider">
                            ADICIONAR AO CARRINHO
                        </button>

                        {/* Payment Badges */}
                        <div className="bg-black border border-white/20 rounded mb-6 p-4 flex flex-col items-center">
                            <span className="text-[10px] font-bold text-white uppercase mb-2 tracking-widest">Formas de pagamento</span>
                            <div className="flex gap-2 opacity-80">
                                {/* Use generic icons or simple divs if logos aren't available */}
                                <div className="bg-white px-2 py-1 rounded text-black text-xs font-bold">VISA</div>
                                <div className="bg-white px-2 py-1 rounded text-black text-xs font-bold">MC</div>
                                <div className="bg-white px-2 py-1 rounded text-black text-xs font-bold">ELO</div>
                                <div className="bg-white px-2 py-1 rounded text-black text-xs font-bold">PIX</div>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="space-y-3">
                            <div className="border border-white/20 rounded p-4 flex items-start gap-3">
                                <Truck size={24} className="text-white shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-white text-sm">Frete Grátis</h4>
                                    <p className="text-gray-400 text-xs">Frete grátis para todo Brasil</p>
                                    <p className="text-gray-400 text-xs">Entrega realizado pelos Correios</p>
                                </div>
                            </div>
                            <div className="border border-white/20 rounded p-4 flex items-start gap-3">
                                <ShieldCheck size={24} className="text-white shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-white text-sm">Devoluções Gratuitas</h4>
                                    <p className="text-gray-400 text-xs">Estorno de 100% do seu dinheiro</p>
                                    <p className="text-gray-400 text-xs">7 dias após o recebimento da mercadoria.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CONTENT SECTIONS (Vertical) */}
                <div className="max-w-4xl mx-auto space-y-20 mb-20">

                    {/* FEEDBACKS */}
                    <section>
                        <div className="bg-gradient-to-r from-transparent via-accent/20 to-transparent h-px w-full mb-8"></div>
                        <h2 className="text-4xl md:text-5xl font-black italic uppercase text-center mb-12">
                            FEEDBACKS <span className="block text-xl md:text-2xl not-italic font-bold text-accent mt-2">DE QUEM JÁ COMPROU E COMPROVOU</span>
                        </h2>

                        {/* Mock Feedback Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="aspect-[9/16] bg-neutral-800 rounded-lg border border-white/10 relative overflow-hidden group">
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-black text-4xl opacity-20 group-hover:opacity-40 transition-opacity">
                                        STORY {i}
                                    </div>
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="flex gap-1 text-accent mb-1">
                                            {[...Array(5)].map((_, j) => <Star key={j} size={10} fill="currentColor" />)}
                                        </div>
                                        <p className="text-xs text-white font-bold truncate">@cliente_hype{i}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* MEDIDAS */}
                    <section>
                        <h2 className="text-4xl md:text-5xl font-black italic uppercase text-center mb-12 text-[#ccff00]">
                            MEDIDAS
                        </h2>
                        <div className="border border-white/20 rounded-lg p-8 bg-neutral-900/50">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                <div className="h-64 bg-neutral-800 rounded flex items-center justify-center text-gray-500">
                                    [Desenho Técnico]
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-xs text-gray-400 uppercase bg-neutral-800">
                                            <tr>
                                                <th className="px-6 py-3">Tamanho</th>
                                                <th className="px-6 py-3">Largura</th>
                                                <th className="px-6 py-3">Comprimento</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-b border-neutral-800">
                                                <td className="px-6 py-4 font-bold text-white">P</td>
                                                <td className="px-6 py-4">52 cm</td>
                                                <td className="px-6 py-4">70 cm</td>
                                            </tr>
                                            <tr className="border-b border-neutral-800">
                                                <td className="px-6 py-4 font-bold text-white">M</td>
                                                <td className="px-6 py-4">54 cm</td>
                                                <td className="px-6 py-4">72 cm</td>
                                            </tr>
                                            <tr className="border-b border-neutral-800">
                                                <td className="px-6 py-4 font-bold text-white">G</td>
                                                <td className="px-6 py-4">56 cm</td>
                                                <td className="px-6 py-4">74 cm</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 font-bold text-white">GG</td>
                                                <td className="px-6 py-4">58 cm</td>
                                                <td className="px-6 py-4">76 cm</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ */}
                    <section>
                        <h2 className="text-4xl md:text-5xl font-black italic uppercase text-center mb-12">
                            DÚVIDAS <span className="text-[#ccff00]">FREQUENTES</span>
                        </h2>
                        <div className="space-y-4">
                            {[
                                { q: "Qual o prazo de entrega?", a: "O prazo varia de 7 a 15 dias úteis para todo o Brasil." },
                                { q: "O produto é original?", a: "Sim, trabalhamos apenas com produtos originais e verificados." },
                                { q: "Tem garantia?", a: "Sim, oferecemos garantia de 7 dias para troca ou devolução." },
                                { q: "Como rastrear meu pedido?", a: "Você receberá o código de rastreio por e-mail assim que o pedido for enviado." }
                            ].map((item, index) => (
                                <div key={index} className="border border-white/10 rounded-lg overflow-hidden">
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full flex justify-between items-center p-6 bg-neutral-900/50 hover:bg-neutral-800/50 transition-colors text-left"
                                    >
                                        <span className="font-bold uppercase tracking-wider text-sm md:text-base">{item.q}</span>
                                        {openFaq === index ? <ChevronUp className="text-accent" /> : <ChevronDown className="text-gray-500" />}
                                    </button>
                                    {openFaq === index && (
                                        <div className="p-6 bg-black text-gray-400 text-sm leading-relaxed border-t border-white/5">
                                            {item.a}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* RELATED PRODUCTS */}
                <div className="pt-12 border-t border-white/10">
                    <h2 className="text-2xl font-black uppercase mb-8">Você também pode curtir</h2>
                    {/* Reuse NewArrivals but we might want to filter or just show generic content for now */}
                    {/* For simply, let's just create a generic grid here or modify NewArrivals to take props. 
                         The implementation plan said reuse NewArrivals content. 
                         Since NewArrivals is a full section component, inserting it might be redundant with headers, 
                         but let's try just rendering it or a subset. 
                         Actually, let's just map PRODUCTS slice locally for cleaner layout matching the page.
                     */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {PRODUCTS.slice(0, 4).map(p => (
                            <Link key={p.id} to={`/product/${p.id}`} className="group block">
                                <div className="aspect-[3/4] bg-neutral-900 mb-4 overflow-hidden">
                                    <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                </div>
                                <h3 className="font-bold text-sm uppercase truncate">{p.title}</h3>
                                <p className="text-accent font-mono font-bold text-sm">{p.price}</p>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
