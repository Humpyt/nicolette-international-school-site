import React, { useState, useMemo } from 'react';
import { ArrowRight, Globe, Cpu, Palette, Briefcase, Microscope, Music, ArrowUpRight, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categories = ['All', 'Sciences', 'Arts', 'Business', 'Technology'];

const programs = [
    {
        id: 'cs',
        title: "Computer Science",
        category: "Technology",
        degree: "B.Sc. / M.Sc.",
        description: "Master the algorithms that shape our world. From AI to cybersecurity, define the future of tech.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
        icon: <Cpu />
    },
    {
        id: 'business',
        title: "Business Admin",
        category: "Business",
        degree: "BBA / MBA",
        description: "Lead with vision. Our curriculum blends traditional strategy with modern innovation.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
        icon: <Briefcase />
    },
    {
        id: 'finearts',
        title: "Fine Arts",
        category: "Arts",
        degree: "BFA / MFA",
        description: "Express the inexpressible. Studio-based learning for the next generation of creators.",
        image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2080&auto=format&fit=crop",
        icon: <Palette />
    },
    {
        id: 'biology',
        title: "Molecular Biology",
        category: "Sciences",
        degree: "B.Sc. / Ph.D.",
        description: "Explore the building blocks of life. Research-driven programs in genetics and biotechnology.",
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop",
        icon: <Microscope />
    },
    {
        id: 'music',
        title: "Music Performance",
        category: "Arts",
        degree: "B.Mus.",
        description: "Harmony, theory, and stage presence. For those who speak in melodies.",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop",
        icon: <Music />
    },
    {
        id: 'ir',
        title: "International Relations",
        category: "Business",
        degree: "BA / MA",
        description: "Navigate the complexities of global politics and diplomacy.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        icon: <Globe />
    }
];

export const ProgramsPage2: React.FC = () => {
    const navigate = useNavigate();
    const onProgramClick = (id: string) => navigate(`/program/${id}`);
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredPrograms = useMemo(() =>
        activeCategory === 'All' ? programs : programs.filter(p => p.category === activeCategory),
        [activeCategory]
    );

    return (
        <div className="min-h-screen bg-educave-50 font-sans selection:bg-educave-900 selection:text-white">

            {/* Hero */}
            <section className="relative h-[45vh] min-h-[400px] bg-educave-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop"
                        alt="Students walking"
                        className="w-full h-full object-cover opacity-20 scroll-scale-in"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-educave-900 via-educave-900/80 to-transparent"></div>
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 h-full flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-6 scroll-fade-up">
                        <span className="w-12 h-0.5 bg-educave-400"></span>
                        <span className="text-xs font-bold tracking-[0.2em] text-educave-200 uppercase">
                            Academic Excellence
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 scroll-fade-up delay-100">
                        The <span className="text-educave-200 italic">Curriculum</span>
                    </h1>
                    <p className="max-w-xl text-lg text-gray-300 leading-relaxed scroll-fade-up delay-200">
                        Rigorous. Relevant. Revolutionary. Choose a path that challenges you to think deeper and reach further.
                    </p>
                </div>
            </section>

            {/* Filter & Grid */}
            <section className="pt-24 pb-40 bg-white relative">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-educave-50 -z-0"></div>

                <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">

                    <div className="flex flex-wrap gap-4 mb-20 border-b border-gray-200 pb-8">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-none border transition-all ${activeCategory === cat ? 'bg-educave-900 text-white border-educave-900' : 'bg-white text-gray-400 border-gray-200 hover:border-educave-900 hover:text-educave-900'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                        {filteredPrograms.map((program) => (
                            <div
                                key={program.id}
                                onClick={() => onProgramClick(program.id)}
                                className="group cursor-pointer flex flex-col"
                            >
                                <div className="h-[400px] overflow-hidden relative mb-6">
                                    <div className="absolute inset-0 bg-educave-900/0 group-hover:bg-educave-900/20 transition-colors z-10 duration-500"></div>
                                    <img
                                        src={program.image}
                                        alt={program.title}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute top-0 left-0 bg-white p-4 z-20">
                                        <span className="text-educave-900">{program.icon}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="w-4 h-px bg-educave-500"></span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{program.category}</span>
                                    </div>
                                    <h3 className="text-3xl font-serif font-bold text-educave-900 mb-4 group-hover:text-educave-600 transition-colors leading-tight">{program.title}</h3>
                                    <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-3">
                                        {program.description}
                                    </p>
                                    <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                                        <span className="text-xs font-bold text-gray-400">{program.degree}</span>
                                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-900 group-hover:translate-x-2 transition-transform">
                                            Details <ArrowRight size={14} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Why Choose Section */}
            <section className="bg-educave-900 text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-educave-900 via-educave-800/50 to-educave-900"></div>

                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-[120px]"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-educave-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[120px]"></div>

                <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-20 items-start">
                        <div className="lg:w-1/3 sticky top-32">
                            <span className="text-educave-500 font-bold tracking-widest text-xs uppercase mb-4 block">The Advantage</span>
                            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8 leading-tight">Why Study <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-500 to-white">With Us?</span></h2>
                            <p className="text-gray-400 leading-relaxed mb-12 text-lg">
                                We don't just teach; we transform. Our curriculum is designed to challenge your intellect and prepare you for global leadership roles in a complex world.
                            </p>
                            <a
                                href="/Educave.pdf"
                                download="Educave_Prospectus_2025.pdf"
                                className="flex items-center gap-2 text-white border-b border-educave-500 pb-1 text-xs font-bold tracking-widest hover:text-educave-400 hover:border-educave-400 transition-colors uppercase inline-block"
                            >
                                Download 2025 Prospectus <ArrowUpRight size={14} />
                            </a>
                        </div>

                        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                            {useMemo(() => [
                                { title: "Global Perspective", desc: "Curriculum designed with international standards in mind, preparing you for a borderless career." },
                                { title: "Research Driven", desc: "Access to state-of-the-art labs and over $50M in annual research funding for student projects." },
                                { title: "Industry Partners", desc: "Internship opportunities with Fortune 500 companies integrated directly into your degree." },
                                { title: "Expert Faculty", desc: "Learn from Nobel laureates, industry pioneers, and published authors who know your name." },
                            ], []).map((item, i) => (
                                <div key={i} className="flex gap-6 bg-white/5 border border-white/10 p-10 hover:bg-white/10 transition-colors rounded-none hover:border-educave-500/30 group">
                                    <div className="w-12 h-12 bg-neutral-900 flex items-center justify-center shrink-0 border border-white/10 shadow-lg group-hover:border-educave-500/50 transition-colors">
                                        <Award size={20} className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold font-serif text-2xl mb-4 text-white group-hover:text-educave-500 transition-colors">{item.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};
