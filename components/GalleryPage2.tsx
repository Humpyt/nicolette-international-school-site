import React, { useState } from 'react';
import { X, Maximize2, User, Calendar, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const categories = ["All", "Campus", "Student Life", "Architecture", "Events", "Arts"];

const galleryItems = [
    { id: 1, category: "Architecture", title: "The Brutalist Wing", year: "2023", img: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop", size: "large" },
    { id: 2, category: "Student Life", title: "Midnight Study", year: "2024", img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop", size: "small" },
    { id: 3, category: "Arts", title: "Abstract Expression", year: "2023", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop", size: "tall" },
    { id: 4, category: "Campus", title: "Winter Solstice", year: "2024", img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop", size: "wide" },
    { id: 5, category: "Events", title: "The Gala", year: "2023", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop", size: "small" },
    { id: 6, category: "Architecture", title: "Shadow & Light", year: "2024", img: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=800&auto=format&fit=crop", size: "tall" },
    { id: 7, category: "Student Life", title: "The Commons", year: "2023", img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1000&auto=format&fit=crop", size: "large" },
    { id: 8, category: "Arts", title: "Performance", year: "2024", img: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=800&auto=format&fit=crop", size: "wide" },
    { id: 9, category: "Campus", title: "The Old Library", year: "1985", img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=800&auto=format&fit=crop", size: "small" },
];

export const GalleryPage2: React.FC = () => {
    const navigate = useNavigate();
    const onApply = () => navigate('/apply');
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const filteredItems = activeCategory === "All"
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    const currentIndex = selectedImage ? filteredItems.findIndex(item => item.id === selectedImage) : -1;

    const nextImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (currentIndex !== -1) {
            const nextIdx = (currentIndex + 1) % filteredItems.length;
            const nextItem = filteredItems[nextIdx];
            if (nextItem) setSelectedImage(nextItem.id);
        }
    };

    const prevImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (currentIndex !== -1) {
            const prevIdx = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
            const prevItem = filteredItems[prevIdx];
            if (prevItem) setSelectedImage(prevItem.id);
        }
    };

    return (
        <div className="min-h-screen bg-educave-950 text-white font-sans selection:bg-educave-500 selection:text-white">

            {/* 1. Hero: "The Archive" */}
            <section className="relative pt-32 pb-20 px-4 md:px-8 lg:px-16 border-b border-white/10">
                <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-educave-900/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="flex flex-col md:flex-row justify-between items-end gap-12">
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-px bg-white/50"></span>
                            <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Visual Chronicles</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-serif font-bold leading-none tracking-tighter">
                            The <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600 italic">Archive.</span>
                        </h1>
                    </div>
                    <div className="max-w-md">
                        <p className="text-gray-400 text-lg leading-relaxed">
                            A curated collection of moments, spaces, and artifacts that define our legacy. Witness the unseen.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. Filter Bar */}
            <section className="sticky top-0 z-40 bg-educave-950/80 backdrop-blur-md border-b border-white/10">
                <div className="px-4 md:px-8 lg:px-16 py-6 overflow-x-auto no-scrollbar">
                    <div className="flex gap-8 md:gap-12 min-w-max">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`text-sm font-bold uppercase tracking-widest transition-all duration-300 relative group ${activeCategory === cat ? 'text-white' : 'text-gray-600 hover:text-gray-300'}`}
                            >
                                {cat}
                                <span className={`absolute -bottom-2 left-0 h-0.5 bg-educave-500 transition-all duration-300 ${activeCategory === cat ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Masonry Grid */}
            <section className="px-4 md:px-8 lg:px-16 py-20">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="break-inside-avoid relative group cursor-pointer overflow-hidden"
                            onClick={() => setSelectedImage(item.id)}
                        >
                            {/* Image Container */}
                            <div className="relative w-full overflow-hidden">
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-educave-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex flex-col justify-between p-8">
                                    <div className="flex justify-between items-start translate-y-[-20px] group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="text-xs font-bold uppercase tracking-widest text-white/60">{item.category}</span>
                                        <Maximize2 size={20} className="text-white" />
                                    </div>
                                    <div className="translate-y-[20px] group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                        <h3 className="text-3xl font-serif font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-white/60 font-mono text-sm">{item.year}</p>
                                    </div>
                                </div>

                                {/* Image */}
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    loading="lazy"
                                    className={`w-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 ${item.size === 'large' ? 'aspect-square' :
                                        item.size === 'tall' ? 'aspect-[3/4]' :
                                            item.size === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                                        }`}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300">
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-8 right-8 text-white hover:text-educave-500 transition-colors"
                    >
                        <X size={32} />
                    </button>

                    <div className="w-full h-full flex flex-col md:flex-row gap-8 items-center justify-center relative">
                        {(() => {
                            const img = galleryItems.find(i => i.id === selectedImage);
                            if (!img) return null;
                            return (
                                <>
                                    {/* Navigation Arrows */}
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/5 hover:bg-white/10 p-4 rounded-full border border-white/10 transition-all group"
                                    >
                                        <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
                                    </button>

                                    <button
                                        onClick={nextImage}
                                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/5 hover:bg-white/10 p-4 rounded-full border border-white/10 transition-all group"
                                    >
                                        <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
                                    </button>

                                    <div className="relative w-full md:w-3/4 h-[60vh] md:h-full flex items-center justify-center">
                                        <img
                                            src={img.img}
                                            alt={img.title}
                                            key={img.id}
                                            className="max-w-full max-h-full object-contain shadow-2xl animate-in zoom-in duration-300"
                                        />
                                    </div>
                                    <div className="w-full md:w-1/4 text-left">
                                        <span className="text-educave-500 font-bold uppercase tracking-widest text-xs mb-4 block">{img.category}</span>
                                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 uppercase tracking-tighter italic">{img.title}</h2>
                                        <div className="space-y-6 text-gray-400 border-t border-white/10 pt-6">
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="flex items-center gap-2"><Calendar size={14} /> Year Recorded</span>
                                                <span className="text-white font-mono">{img.year}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="flex items-center gap-2"><MapPin size={14} /> Repository</span>
                                                <span className="text-white">Central Archive</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="flex items-center gap-2"><User size={14} /> Access Level</span>
                                                <span className="text-white">Public Domain</span>
                                            </div>

                                            <div className="pt-12 text-center border-t border-gray-800">
                                                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500 mb-2">Item {currentIndex + 1} of {filteredItems.length}</p>
                                                <div className="flex justify-center gap-2">
                                                    {filteredItems.map((item, idx) => (
                                                        <div
                                                            key={`dot-${item.id}`}
                                                            className={`h-1 transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-educave-500' : 'w-2 bg-gray-700'}`}
                                                        ></div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                </div>
            )}

            {/* 5. Footer CTA */}
            <section className="py-32 border-t border-white/10 text-center">
                <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Have a story to tell?</h2>
                <button
                    onClick={onApply}
                    className="px-10 py-4 border border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                >
                    Submit Your Work
                </button>
            </section>

        </div>
    );
};
