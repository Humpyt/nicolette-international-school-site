import React from 'react';
import { BookOpen, Users, Trophy, Globe, ArrowRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const Features: React.FC = () => {
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(`/${page}`);
    const features = [
        {
            id: "01",
            icon: <BookOpen className="w-6 h-6" />,
            title: "Cambridge Blend",
            subtitle: "Global + Ugandan",
            description: "The Cambridge curriculum woven together with Uganda's educational values.",
            link: "academics"
        },
        {
            id: "02",
            icon: <Users className="w-6 h-6" />,
            title: "Tiny Classes",
            subtitle: "Just 8 Per Class",
            description: "With an average of 8 children per class (max 15), every child truly shines.",
            link: "about"
        },
        {
            id: "03",
            icon: <Trophy className="w-6 h-6" />,
            title: "Project-Based",
            subtitle: "Real-Life Learning",
            description: "Projects, inquiry, and personalised plans broaden minds and build problem-solvers.",
            link: "academics"
        },
        {
            id: "04",
            icon: <Globe className="w-6 h-6" />,
            title: "Nature as Teacher",
            subtitle: "Environment First",
            description: "We recognise the environment as a valuable teacher — growing responsibility through nature.",
            link: "contact"
        }
    ];

    return (
        <section className="py-32 bg-educave-900 relative overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-educave-800 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-educave-800 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">

                <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-white/10 pb-8">
                    <div className="max-w-2xl">
                        <span className="text-educave-600 font-bold tracking-widest uppercase text-xs mb-4 block">Why Families Choose Nicolette</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
                            The Nicolette <span className="italic text-gold">Touch</span>
                        </h2>
                    </div>
                    <div className="hidden md:block">
                        <p className="text-gray-400 text-sm max-w-xs text-right">
                            Affordable Cambridge education with the warmth of family.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            onClick={() => onNavigate?.(feature.link)}
                            className="group relative bg-educave-900 p-10 h-full hover:bg-educave-800 transition-all duration-500 cursor-pointer overflow-hidden"
                        >
                            {/* Large Background Number */}
                            <div className="absolute -top-6 -right-6 text-[120px] font-serif font-bold text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none pointer-events-none">
                                {feature.id}
                            </div>

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div>
                                    <div className="mb-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-educave-600 group-hover:bg-educave-800 group-hover:text-white transition-all duration-500 border border-white/10">
                                        {feature.icon}
                                    </div>

                                    <div className="mb-4">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2 block group-hover:text-educave-300 transition-colors delay-75">{feature.subtitle}</span>
                                        <h3 className="text-2xl font-serif font-bold text-white group-hover:translate-x-1 transition-transform duration-300">{feature.title}</h3>
                                    </div>

                                    <p className="text-gray-400 text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                                        {feature.description}
                                    </p>
                                </div>

                                <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-600 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                    Learn More <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
