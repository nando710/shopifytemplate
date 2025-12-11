import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './ui/Button';
import { DEFAULT_IMAGE } from '../constants';

const BRANDS = [
    {
        id: 1,
        name: 'NIKE',
        color: 'bg-black',
        logo: 'N',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 2,
        name: 'ADIDAS',
        color: 'bg-blue-600',
        logo: 'A',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 3,
        name: 'YEEZY',
        color: 'bg-neutral-500',
        logo: 'Y',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 4,
        name: 'JORDAN',
        color: 'bg-red-600',
        logo: 'J',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 5,
        name: 'SUPREME',
        color: 'bg-red-500',
        logo: 'S',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 6,
        name: 'OFF-WHITE',
        color: 'bg-black',
        logo: 'O',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 7,
        name: 'TRAVIS',
        color: 'bg-amber-800',
        logo: 'T',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 8,
        name: 'STUSSY',
        color: 'bg-black',
        logo: 'S',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 9,
        name: 'PALACE',
        color: 'bg-purple-900',
        logo: 'P',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
    {
        id: 10,
        name: 'FOG',
        color: 'bg-stone-600',
        logo: 'F',
        images: [DEFAULT_IMAGE, DEFAULT_IMAGE, DEFAULT_IMAGE]
    },
];

export default function BrandStories() {
    const [activeState, setActiveState] = useState(null); // { brandIndex, storyIndex }
    const scrollContainerRef = useRef(null);

    // Auto-advance progress logic
    useEffect(() => {
        let timer;
        if (activeState) {
            timer = setTimeout(() => {
                const { brandIndex, storyIndex } = activeState;

                // If there are more images in the current brand
                if (storyIndex < 2) { // 3 images (0, 1, 2)
                    setActiveState({ brandIndex, storyIndex: storyIndex + 1 });
                }
                // If we are at the last image of the brand, go to next brand
                else if (brandIndex < BRANDS.length - 1) {
                    setActiveState({ brandIndex: brandIndex + 1, storyIndex: 0 });
                }
                // If we are at the end of everything, close
                else {
                    setActiveState(null);
                }
            }, 3000); // 3 seconds per story image
        }
        return () => clearTimeout(timer);
    }, [activeState]);

    const handleOpenStory = (index) => {
        setActiveState({ brandIndex: index, storyIndex: 0 });
    };

    const handleNext = (e) => {
        e.stopPropagation();
        if (!activeState) return;

        const { brandIndex, storyIndex } = activeState;
        if (storyIndex < 2) {
            setActiveState({ brandIndex, storyIndex: storyIndex + 1 });
        } else if (brandIndex < BRANDS.length - 1) {
            setActiveState({ brandIndex: brandIndex + 1, storyIndex: 0 });
        } else {
            setActiveState(null);
        }
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        if (!activeState) return;

        const { brandIndex, storyIndex } = activeState;
        if (storyIndex > 0) {
            setActiveState({ brandIndex, storyIndex: storyIndex - 1 });
        } else if (brandIndex > 0) {
            setActiveState({ brandIndex: brandIndex - 1, storyIndex: 2 }); // Go to last image of prev brand
        }
    };

    return (
        <section className="py-8 bg-black border-b border-border overflow-hidden">
            <div className="container mx-auto px-4">
                <h3 className="text-xs font-bold text-muted mb-4 uppercase tracking-widest pl-2">Top Brands</h3>

                {/* Stories Bar */}
                <div
                    ref={scrollContainerRef}
                    className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide px-2"
                >
                    {BRANDS.map((brand, index) => (
                        <div
                            key={brand.id}
                            className="flex flex-col items-center gap-2 cursor-pointer group shrink-0"
                            onClick={() => handleOpenStory(index)}
                        >
                            <div className="md:w-20 md:h-20 w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-accent to-white group-hover:scale-105 transition-transform duration-300">
                                <div className="w-full h-full rounded-full bg-card border-2 border-black flex items-center justify-center overflow-hidden relative">
                                    <span className="font-display font-bold text-xl md:text-2xl z-10">{brand.logo}</span>
                                    <div className={`absolute inset-0 opacity-20 ${brand.color}`}></div>
                                </div>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider">{brand.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Story Viewer Overlay */}
            {activeState && createPortal(
                <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center backdrop-blur-md animate-in fade-in duration-200">
                    {/* Background Blurred Image */}
                    <div className="absolute inset-0 opacity-30 blur-2xl pointer-events-none">
                        <img
                            src={BRANDS[activeState.brandIndex].images[activeState.storyIndex]}
                            className="w-full h-full object-cover"
                            alt=""
                        />
                    </div>

                    {/* Main Container */}
                    <div className="relative w-full h-full md:w-[450px] md:h-[90vh] bg-card md:rounded-2xl overflow-hidden shadow-2xl flex flex-col">

                        {/* Progress Bars */}
                        <div className="absolute top-4 left-0 w-full px-4 flex gap-1 z-20">
                            {/* 3 Progress Bars for the current brand's 3 images */}
                            {[0, 1, 2].map((idx) => (
                                <div key={idx} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full bg-white transition-all duration-300 ${idx < activeState.storyIndex
                                            ? 'w-full'
                                            : idx === activeState.storyIndex
                                                ? 'animate-progress origin-left w-full'
                                                : 'w-0'
                                            }`}
                                        style={{
                                            animationDuration: '3000ms',
                                            animationPlayState: idx === activeState.storyIndex ? 'running' : 'paused'
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Header */}
                        <div className="absolute top-8 left-0 w-full px-4 flex justify-between items-center z-20">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-accent text-black flex items-center justify-center font-bold text-xs border border-white">
                                    {BRANDS[activeState.brandIndex].logo}
                                </div>
                                <div>
                                    <p className="font-bold text-sm shadow-sm">{BRANDS[activeState.brandIndex].name}</p>
                                    <p className="text-xs text-gray-300 shadow-sm">2h ago</p>
                                </div>
                            </div>
                            <button onClick={() => setActiveState(null)} className="text-white hover:text-accent">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Navigation Tap Zones - High Z-Index to unsure they catch clicks */}
                        <div className="absolute inset-x-0 top-20 bottom-24 z-10 flex">
                            <div className="w-1/3 h-full cursor-pointer" onClick={handlePrev}></div>
                            <div className="w-2/3 h-full cursor-pointer" onClick={handleNext}></div>
                        </div>

                        {/* Story Content */}
                        <div className="flex-1 relative">
                            <img
                                src={BRANDS[activeState.brandIndex].images[activeState.storyIndex]}
                                alt={BRANDS[activeState.brandIndex].name}
                                className="w-full h-full object-cover animate-in fade-in zoom-in duration-500"
                                key={`${activeState.brandIndex}-${activeState.storyIndex}`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

                            <div className="absolute bottom-0 w-full p-8 z-20 flex flex-col items-center text-center gap-4 pointer-events-none">
                                <h2 className="text-4xl font-display font-bold italic uppercase leading-none">
                                    NOVA COLEÇÃO <br />
                                    <span className="text-accent">{BRANDS[activeState.brandIndex].name}</span>
                                </h2>
                                <p className="text-sm text-gray-300">
                                    Confira os últimos drops exclusivos. Estoque limitado.
                                </p>
                                <Button variant="primary" className="w-full animate-bounce-slow pointer-events-auto">
                                    CHECK DROP
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Nav Arrows (Outside) */}
                    <button
                        onClick={handlePrev}
                        className="hidden md:block absolute left-4 md:left-20 text-white/50 hover:text-white p-4"
                    >
                        <ChevronLeft size={48} />
                    </button>
                    <button
                        onClick={handleNext}
                        className="hidden md:block absolute right-4 md:right-20 text-white/50 hover:text-white p-4"
                    >
                        <ChevronRight size={48} />
                    </button>
                </div>,
                document.body
            )}

            <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation-name: progress;
          animation-timing-function: linear;
        }
        .animate-bounce-slow {
          animation: bounce 2s infinite;
        }
      `}</style>
        </section>
    );
}
