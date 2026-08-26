import { useNavigate } from 'react-router-dom';

import React, { useState, useRef } from 'react';
import { ArrowRight, MapPin, Play, ArrowUpRight, Leaf } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

export const CampusPage3: React.FC = () => {
    const navigate = useNavigate();

    const onNavigate = (page: string) => navigate(`/${page}`);
    const onAmenityClick = (id: string) => navigate(`/amenities/${id}`);
    const [activeZone, setActiveZone] = useState<number>(0);
    const [activeVideo, setActiveVideo] = useState(false);
    const lifestyleRef = useRef<HTMLDivElement>(null);

    const scrollLifestyle = (direction: 'left' | 'right') => {
        if (lifestyleRef.current) {
            const scrollAmount = 1200;
            lifestyleRef.current.scrollBy({
                left: direction === 'right' ? scrollAmount : -scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const zones = [
        {
            id: "01",
            title: "The Innovation Core",
            category: "Research & Tech",
            description: "A 50,000 sq. ft. facility dedicated to robotics, AI, and sustainable energy research. Features open-plan labs and glass-walled think tanks.",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
            stats: ["24/7 Access", "50+ Labs"]
        },
        {
            id: "02",
            title: "Creative Quarter",
            category: "Arts & Design",
            description: "Where technology meets expression. Includes black-box theaters, motion capture studios, and the sun-drenched Atrium Gallery.",
            image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2000&auto=format&fit=crop",
            stats: ["3 Theaters", "Digital Arts"]
        },
        {
            id: "03",
            title: "The Green Belt",
            category: "Wellness & Nature",
            description: "200 acres of preserved woodland and botanical gardens weaving through the campus architecture. A living lung for the university.",
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop",
            stats: ["5km Trails", "Zen Gardens"]
        },
        {
            id: "04",
            title: "Residential Village",
            category: "Living",
            description: "Modern, sustainable housing designed for community. Rooftop gardens, communal kitchens, and study lofts in every building.",
            image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2000&auto=format&fit=crop",
            stats: ["Smart Home", "Eco-Rated"]
        }
    ];

    return (
        <div className="font-sans bg-educave-50 text-educave-900 selection:bg-educave-700 selection:text-white overflow-x-hidden">

            {/* Hero */}
            <section className="relative h-[45vh] min-h-[400px] bg-educave-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2301&auto=format&fit=crop"
                        alt="Campus Abstract"
                        className="w-full h-full object-cover opacity-20 scroll-scale-in"
                    />
                    <div className="absolute inset-0 bg-educave-950/40"></div>
                    {/* Abstract Pattern */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 h-full flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-6 scroll-fade-up">
                        <span className="w-12 h-0.5 bg-educave-700"></span>
                        <span className="text-xs font-bold tracking-[0.2em] text-educave-200 uppercase">
                            The Innovation Core
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 scroll-fade-up delay-100">
                        Campus <span className="text-educave-200 italic">Unbound</span>
                    </h1>
                    <p className="max-w-xl text-lg text-gray-300 leading-relaxed scroll-fade-up delay-200">
                        Not just a place to learn. A city within a city, designed for the architects of tomorrow.
                    </p>
                </div>
            </section>

            {/* 2. THE ZONES: Interactive Hover List */}
            <section className="py-24 bg-educave-900 text-stone-50 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-12 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16">

                        {/* List */}
                        <div className="w-full lg:w-1/2 space-y-2">
                            <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-8 block">Campus Zones</span>
                            {zones.map((zone, index) => (
                                <div
                                    key={zone.id}
                                    onMouseEnter={() => setActiveZone(index)}
                                    className={`group relative py-8 border-b border-white/10 cursor-pointer transition-all duration-300 ${activeZone === index ? 'pl-8' : 'hover:pl-4'}`}
                                >
                                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-educave-700 transition-all duration-300 ${activeZone === index ? 'opacity-100' : 'opacity-0'}`}></div>
                                    <div className="flex items-baseline justify-between mb-2">
                                        <h3 className={`text-4xl md:text-5xl font-serif font-bold transition-colors ${activeZone === index ? 'text-white' : 'text-white/40'}`}>
                                            {zone.title}
                                        </h3>
                                        <span className="font-mono text-sm text-educave-800 opacity-60">.{zone.id}</span>
                                    </div>
                                    <p className={`text-sm uppercase tracking-widest transition-all ${activeZone === index ? 'text-white/80' : 'text-white/20'}`}>
                                        {zone.category}
                                    </p>

                                    {/* Mobile Description (visible only on small screens) */}
                                    <div className={`lg:hidden overflow-hidden transition-all duration-500 ${activeZone === index ? 'max-h-40 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <p className="text-white/70 text-sm leading-relaxed">{zone.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Visual Preview (Sticky) */}
                        <div className="hidden lg:block w-1/2 relative h-[600px]">
                            {zones.map((zone, index) => (
                                <div
                                    key={zone.id}
                                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${activeZone === index ? 'opacity-100 translate-x-0 rotate-0' : 'opacity-0 translate-x-12 rotate-3'}`}
                                >
                                    <img
                                        src={zone.image}
                                        alt={zone.title}
                                        className="w-full h-full object-cover grayscale contrast-125 shadow-2xl"
                                    />
                                    <div className="absolute bottom-0 left-0 bg-white text-educave-900 p-8 max-w-sm">
                                        <p className="text-lg leading-relaxed font-serif italic mb-6">"{zone.description}"</p>
                                        <div className="flex gap-4">
                                            {zone.stats.map((stat, i) => (
                                                <span key={i} className="text-xs font-bold uppercase tracking-widest border border-educave-900/20 px-3 py-1">{stat}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. SUSTAINABILITY: Planet First (Redesigned based on Home 3 Philosophy) */}
            <section className="border-t border-gray-200 bg-educave-50">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">

                        {/* Left: Title */}
                        <div className="lg:col-span-3 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-gray-200 pr-8">
                            <span className="text-educave-700 font-bold tracking-widest text-xs uppercase mb-4 block">Planet First</span>
                            <h2 className="text-4xl font-serif font-bold text-educave-900">Zero Carbon. <br /> Infinite Future.</h2>
                        </div>

                        {/* Middle: Content */}
                        <div className="lg:col-span-6 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-gray-200 lg:px-12 flex flex-col justify-center">
                            <p className="text-2xl md:text-3xl font-serif leading-relaxed text-educave-900 mb-8">
                                "We view sustainability not as a constraint, but as a catalyst for innovation. Our campus is a living laboratory."
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-8">
                                From our solar-glass windows to our rainwater harvesting systems, every square inch of Educave is designed to give back more than it takes. We are building a net-positive future, today.
                            </p>
                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-educave-100 flex items-center justify-center text-educave-700">
                                    <Leaf size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-educave-900">Eco-Campus Initiative</p>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Est. 2020</p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Stats */}
                        <div className="lg:col-span-3 py-16 lg:py-24 lg:pl-12 flex flex-col justify-between bg-white">
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-5xl font-serif font-bold text-educave-900">100%</h3>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Renewable Energy</p>
                                </div>
                                <div className="w-full h-px bg-educave-100"></div>
                                <div>
                                    <h3 className="text-5xl font-serif font-bold text-educave-900">LEED</h3>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Platinum Certified</p>
                                </div>
                            </div>
                            <button
                                onClick={() => onNavigate?.('research')}
                                className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-700 hover:ml-2 transition-all mt-8 lg:mt-0"
                            >
                                Climate Action Plan <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                    </div>
                </div>
            </section>

            {/* 4. IMMERSIVE VIDEO STRIP */}
            <section className="relative h-[60vh] overflow-hidden flex items-center justify-center group bg-educave-950">
                {!activeVideo ? (
                    <>
                        <div className="absolute inset-0 bg-educave-950">
                            <img
                                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2000&auto=format&fit=crop"
                                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700"
                                alt="Video Cover"
                            />
                        </div>
                        <div className="relative z-10 text-center">
                            <button
                                onClick={() => setActiveVideo(true)}
                                className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center mb-8 hover:scale-110 transition-transform cursor-pointer"
                            >
                                <Play fill="white" size={32} />
                            </button>
                            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight">
                                Life in Motion
                            </h2>
                        </div>
                    </>
                ) : (
                    <div className="absolute inset-0 z-20 bg-educave-950">
                        <button
                            onClick={() => setActiveVideo(false)}
                            className="absolute top-8 right-8 z-30 text-white hover:text-educave-700 transition-colors p-2 bg-educave-950/50 rounded-full"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/go7QYaQR494?autoplay=1&rel=0"
                            title="Campus Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        ></iframe>
                    </div>
                )}
            </section>

            {/* 5. AMENITIES: Horizontal Scroll / Cards */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 md:px-12">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">Lifestyle</span>
                            <h2 className="text-4xl font-serif font-bold text-educave-900">Beyond the <span className="italic text-gray-400">Classroom</span></h2>
                        </div>
                        <div className="hidden md:flex gap-2">
                            <button onClick={() => scrollLifestyle('left')} className="w-12 h-12 border border-gray-200 flex items-center justify-center hover:bg-educave-900 hover:text-white transition-colors cursor-pointer transform rotate-90 md:rotate-0 flex-shrink-0"><ArrowDownIcon className="rotate-90" /></button>
                            <button onClick={() => scrollLifestyle('right')} className="w-12 h-12 border border-gray-200 flex items-center justify-center hover:bg-educave-900 hover:text-white transition-colors cursor-pointer transform rotate-90 md:rotate-0 flex-shrink-0"><ArrowDownIcon className="-rotate-90" /></button>
                        </div>
                    </div>

                    <div
                        ref={lifestyleRef}
                        className="flex gap-8 overflow-x-auto pb-8 snap-x no-scrollbar"
                    >
                        {[
                            { id: "commons", title: "The Commons", img: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=800&auto=format&fit=crop", tag: "Social", amenity: "union" },
                            { id: "maker", title: "Maker Space", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop", tag: "Create", amenity: "innovation" },
                            { id: "gym", title: "Sky Gym", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", tag: "Wellness", amenity: "sports" },
                            { id: "esports", title: "E-Sports Arena", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop", tag: "Tech", amenity: "innovation" },
                            { id: "zen", title: "Zen Garden", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop", tag: "Focus", amenity: "gardens" }
                        ].map((item) => (
                            <div
                                key={item.id}
                                onClick={() => onAmenityClick?.(item.amenity)}
                                className="group cursor-pointer min-w-[300px] md:min-w-[400px] snap-center transition-all duration-500"
                            >
                                <div className="relative overflow-hidden aspect-[4/5] mb-6 rounded-2xl">
                                    <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-educave-900">
                                        {item.tag}
                                    </div>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-educave-900/0 group-hover:bg-educave-900/20 transition-colors duration-500"></div>
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-educave-900 group-hover:text-educave-700 transition-colors flex items-center justify-between">
                                    {item.title}
                                    <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0" />
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. MAP CTA */}
            <section className="py-24 bg-educave-900 text-white border-t border-white/10">
                <div className="container mx-auto px-4 md:px-12 text-center">
                    <MapPin size={48} className="mx-auto mb-8 text-educave-700" />
                    <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8">Find Your Way.</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg">
                        Download our interactive campus map app to navigate classrooms, find open study spots, and track shuttle buses in real-time.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <a
                            href="/Educave.pdf"
                            download="Educave_Campus_Map.pdf"
                            className="bg-white text-educave-900 px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-700 hover:text-white transition-colors inline-block"
                        >
                            Download Map (PDF)
                        </a>
                        <button
                            onClick={() => onNavigate?.('gallery')}
                            className="border border-white text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-educave-900 transition-colors"
                        >
                            Open Interactive Map
                        </button>
                    </div>
                </div>
            </section>

            <AdmissionForm />
        </div>
    );
};

// Helper Icon Component
const ArrowDownIcon = ({ className }: { className?: string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 5v14M19 12l-7 7-7-7" />
    </svg>
);
