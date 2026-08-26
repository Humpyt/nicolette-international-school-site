import React from 'react';
import { Quote, ArrowUpRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const AlumniSuccess: React.FC = () => {
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(`/${page}`);
    const alumni = [
        {
            name: "Josephine B.",
            role: "Nicolette Parent",
            year: "Parent",
            quote: "My daughter went from shy whispers to leading her class project presentation in one term. Eight children per class makes magic.",
            img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Ronald S.",
            role: "Parent",
            year: "Parent",
            quote: "It genuinely feels like family here. The teachers know exactly where my son is thriving and where he needs a hand.",
            img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
            company: "Mpererwe"
        },
        {
            name: "Agnes K.",
            role: "Parent",
            year: "Parent",
            quote: "The nature learning is beautiful — my twins come home talking about plants, insects, and responsibility.",
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
        }
    ];

    const [featuredAlumni, secondAlumni, thirdAlumni] = alumni;

    if (!featuredAlumni || !secondAlumni || !thirdAlumni) return null;

    return (
        <section className="py-32 bg-white relative overflow-hidden">
            {/* Background Watermark */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <span className="absolute -top-20 -left-20 text-[20rem] font-serif font-bold text-educave-100/30 select-none">
                    '25
                </span>
                <span className="absolute bottom-0 right-0 text-[20rem] font-serif font-bold text-educave-100/30 select-none translate-y-1/3">
                    '26
                </span>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="h-px w-12 bg-educave-800"></span>
                            <span className="text-educave-800 font-bold tracking-widest uppercase text-xs">Parent Stories</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-serif font-bold text-educave-900 leading-[1.1]">
                            Tiny Classes,<br />
                            <span className="italic text-educave-800">Giant Hearts.</span>
                        </h2>
                    </div>
                    <div className="flex flex-col items-end gap-4">
                        <p className="text-gray-500 text-right max-w-xs text-sm leading-relaxed">
                            Parents choose Nicolette for its warmth, its tiny classes, and its affordable Cambridge blend.
                        </p>
                        <button
                            onClick={() => onNavigate?.('admissions')}
                            className="group flex items-center gap-2 text-educave-900 font-bold uppercase tracking-widest text-xs border-b border-educave-900 pb-1 hover:text-educave-700 hover:border-educave-700 transition-all"
                        >
                            View Admissions <ArrowUpRight size={16} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                    {/* Main Featured Card - Large */}
                    <div className="col-span-1 md:col-span-8 relative group overflow-hidden rounded-none">
                        <div className="absolute inset-0 bg-educave-900 transition-colors duration-500"></div>
                        <div className="relative h-full flex flex-col md:flex-row">
                            <div className="w-full md:w-1/2 h-80 md:h-auto overflow-hidden">
                                <img
                                    src={featuredAlumni.img}
                                    alt={featuredAlumni.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                                />
                            </div>
                            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-educave-900 text-white">
                                <div>
                                    <Quote className="text-educave-700 mb-6 w-12 h-12 opacity-50" />
                                    <p className="text-2xl md:text-3xl font-serif leading-tight mb-8 text-white/90">
                                        "{featuredAlumni.quote}"
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold font-serif">{featuredAlumni.name}</h4>
                                    <p className="text-educave-200 text-sm uppercase tracking-widest mb-1">{featuredAlumni.role}</p>
                                    <p className="text-white/40 text-xs">{featuredAlumni.year}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Card 1 - Vertical */}
                    <div className="col-span-1 md:col-span-4 bg-educave-50 p-8 flex flex-col justify-between border-t-4 border-educave-800 group hover:bg-white hover:shadow-xl transition-all duration-300">
                        <div>
                            <div className="flex items-center gap-4 mb-6">
                                <img
                                    src={secondAlumni.img}
                                    alt={secondAlumni.name}
                                    className="w-16 h-16 object-cover rounded-full grayscale group-hover:grayscale-0 transition-all"
                                />
                                <div>
                                    <h4 className="font-bold text-educave-900 font-serif text-lg">{secondAlumni.name}</h4>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest">{secondAlumni.role}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 text-lg italic font-serif leading-relaxed">
                                "{secondAlumni.quote}"
                            </p>
                        </div>
                        <div className="mt-8 pt-8 border-t border-gray-200 flex justify-between items-center">
                            <span className="text-educave-800 font-bold text-sm">{secondAlumni.company}</span>
                            <span className="text-gray-400 text-xs font-mono">K–8</span>
                        </div>
                    </div>

                    {/* Secondary Card 2 - Horizontal Wide */}
                    <div className="col-span-1 md:col-span-5 bg-educave-50 p-10 flex flex-col justify-center group hover:bg-educave-100 transition-colors duration-300">
                        <div className="mb-6">
                            <Quote className="w-8 h-8 text-educave-800 mb-4" />
                            <p className="text-xl font-serif text-educave-900 leading-relaxed">
                                "{thirdAlumni.quote}"
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-educave-200 rounded-full overflow-hidden">
                                <img src={thirdAlumni.img} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-educave-900">{thirdAlumni.name}</p>
                                <p className="text-[10px] uppercase tracking-widest text-educave-700">{thirdAlumni.role}</p>
                            </div>
                        </div>
                    </div>

                    {/* Stat / CTA Card */}
                    <div className="col-span-1 md:col-span-7 bg-educave-800 relative overflow-hidden group flex items-center">
                        <div className="absolute inset-0 bg-educave-900/50 group-hover:bg-educave-900/30 transition-colors"></div>
                        <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-20 group-hover:scale-105 transition-transform duration-700" loading="lazy" decoding="async" />

                        <div className="relative z-10 p-10 w-full flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-white">
                                <span className="block text-5xl font-serif font-bold mb-2">8</span><span className="text-educave-200 text-sm uppercase tracking-widest">Children Per Class (Avg)</span>
                            </div>
                            <div className="h-12 w-px bg-white/20 hidden md:block"></div>
                            <div className="text-white">
                                <span className="block text-5xl font-serif font-bold mb-2">2–9</span><span className="text-educave-200 text-sm uppercase tracking-widest">Ages Welcomed</span>
                            </div>
                            <button
                                onClick={() => onNavigate?.('admissions')}
                                className="bg-white text-educave-900 px-6 py-3 font-bold uppercase text-xs tracking-widest hover:bg-educave-100 transition-colors"
                            >
                                Join Us
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
