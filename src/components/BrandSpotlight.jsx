import React, { useState, useEffect, useRef, useCallback } from 'react';
import ProductCard from './ProductCard';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const BRAND_PRODUCTS = [
    { id: 201, category: 'MARCA 01', title: 'Industrial Belt Yellow', price: 'R$ 1.499,90', image: 'https://images.unsplash.com/photo-1520975661595-6453be3f7070?q=80&w=2574&auto=format&fit=crop' },
    { id: 202, category: 'MARCA 01', title: 'Caravaggio Tee', price: 'R$ 2.199,90', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2664&auto=format&fit=crop' },
    { id: 203, category: 'MARCA 01', title: 'Out of Office Sneaker', price: 'R$ 3.899,90', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2670&auto=format&fit=crop' },
    { id: 204, category: 'MARCA 01', title: 'Arrow Logo Hoodie', price: 'R$ 3.299,90', image: 'https://images.unsplash.com/photo-1550927312-3af637d7a123?q=80&w=2576&auto=format&fit=crop' },
    { id: 205, category: 'MARCA 01', title: 'Jitney Bag Black', price: 'R$ 5.999,90', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2669&auto=format&fit=crop' },
    { id: 206, category: 'MARCA 01', title: 'Vulcanized Striped', price: 'R$ 1.899,90', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=2564&auto=format&fit=crop' },
];

export default function BrandSpotlight() {
    const [currentIndex, setCurrentIndex] = useState(4); // Start at first real item (after 4 clones)
    const [itemsPerScreen, setItemsPerScreen] = useState(4);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const timerRef = useRef(null);

    // Responsive logic
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) setItemsPerScreen(1);
            else if (window.innerWidth < 1024) setItemsPerScreen(2);
            else setItemsPerScreen(4);
        };
        handleResize(); // Init
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Prepare list with clones for infinite loop
    // Clones: [End4, End3, End2, End1, ...RealItems..., Start1, Start2, Start3, Start4]
    // We use 4 clones because max visible items is 4.
    const clonesCount = 4;
    const extendedProducts = [
        ...BRAND_PRODUCTS.slice(-clonesCount),
        ...BRAND_PRODUCTS,
        ...BRAND_PRODUCTS.slice(0, clonesCount)
    ];

    const totalRealItems = BRAND_PRODUCTS.length;

    const nextSlide = useCallback(() => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(prev => prev + 1);
    }, [isTransitioning]);

    const prevSlide = useCallback(() => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(prev => prev - 1);
    }, [isTransitioning]);

    // Handle transition end to check for loop reset
    const handleTransitionEnd = () => {
        setIsTransitioning(false);

        // If we've scrolled past the real items to the start clones
        if (currentIndex >= totalRealItems + clonesCount) {
            setCurrentIndex(clonesCount); // Jump back to start real item
        }
        // If we've scrolled back past the real items to the end clones
        else if (currentIndex < clonesCount) {
            setCurrentIndex(totalRealItems + clonesCount - 1); // Jump to last real item
        }
    };

    // Auto Play
    useEffect(() => {
        timerRef.current = setInterval(() => {
            nextSlide();
        }, 4000);
        return () => clearInterval(timerRef.current);
    }, [nextSlide]);

    // Pause on hover
    const pauseAuto = () => clearInterval(timerRef.current);
    const resumeAuto = () => {
        clearInterval(timerRef.current);
        timerRef.current = setInterval(nextSlide, 4000);
    };

    return (
        <section className="py-20 bg-page border-b border-border">
            <div className="container mx-auto px-4">

                {/* Banner */}
                <div
                    className="w-full aspect-[16/5] md:aspect-[16/3] overflow-hidden mb-12 relative group"
                >
                    <img
                        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2670&auto=format&fit=crop"
                        alt="Brand Banner"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="text-white font-display font-bold text-4xl md:text-8xl italic uppercase tracking-tighter opacity-80 mix-blend-overlay">
                            COLLECTION
                        </span>
                    </div>
                </div>

                {/* Carousel Container */}
                <div
                    className="relative group"
                    onMouseEnter={pauseAuto}
                    onMouseLeave={resumeAuto}
                >
                    {/* Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-0 bottom-0 w-16 z-20 flex items-center justify-center bg-gradient-to-r from-black/80 to-transparent text-white hover:text-accent opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                    >
                        <ChevronLeft size={48} />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-0 bottom-0 w-16 z-20 flex items-center justify-center bg-gradient-to-l from-black/80 to-transparent text-white hover:text-accent opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                    >
                        <ChevronRight size={48} />
                    </button>

                    {/* Viewport */}
                    <div className="overflow-hidden">
                        <div
                            className="flex"
                            style={{
                                // Shift by percentage based on items per screen
                                // gap is handled by padding inside slide or using calc logic. 
                                // To be precise with gaps, it's easier to use a wrapper with padding and 100% width.
                                transform: `translateX(-${currentIndex * (100 / itemsPerScreen)}%)`,
                                transition: isTransitioning ? 'transform 0.5s ease-out' : 'none',
                            }}
                            onTransitionEnd={handleTransitionEnd}
                        >
                            {extendedProducts.map((product, index) => (
                                <div
                                    key={`${product.id}-${index}`}
                                    style={{ flex: `0 0 ${100 / itemsPerScreen}%` }}
                                    className="px-2" // Half-gap
                                >
                                    <ProductCard {...product} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
