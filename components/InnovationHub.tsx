import React, { useState } from 'react';
import { Cpu, Rocket, Zap, ArrowRight, Atom, Microscope } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const InnovationHub: React.FC = () => {
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(`/${page}`);
    const [activeId, setActiveId] = useState('ai');

    const innovations = [
        {
            id: "ai",
            icon: <Cpu className="w-6 h-6" />,
            title: "Artificial Intelligence",
            subtitle: "The Cognitive Revolution",
            description: "Our AI & Robotics Lab is pioneering the future of automation. From neural networks that predict climate patterns to autonomous systems for urban navigation, we are coding the consciousness of tomorrow.",
            stat: "30+ Patents Filed",
            image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop"
        },
        {
            id: "energy",
            icon: <Zap className="w-6 h-6" />,
            title: "Sustainable Energy",
            subtitle: "Powering the Future",
            description: "We are developing next-generation green technologies. Our researchers are breaking efficiency records in solar cells and creating biodegradable batteries to power a cleaner, more sustainable planet.",
            stat: "Net Zero Goal",
            image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200"
        },
        {
            id: "space",
            icon: <Rocket className="w-6 h-6" />,
            title: "Space Exploration",
            subtitle: "Beyond the Horizon",
            description: "Partnering with leading space agencies, our astrophysics department is pushing the boundaries of interstellar discovery, designing habitats for Mars and analyzing deep-space telemetry.",
            stat: "3 NASA Missions",
            image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop"
        },
        {
            id: "bio",
            icon: <Microscope className="w-6 h-6" />,
            title: "Bio-Engineering",
            subtitle: "Healing the World",
            description: "At the intersection of biology and technology, we are engineering synthetic tissues and advanced drug delivery systems to cure diseases once thought untreatable.",
            stat: "12 Breakthroughs",
            image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200&auto=format&fit=crop"
        }
    ];

    return (
        <section className="py-24 bg-educave-900 text-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-educave-800/30 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] bg-educave-950/20 rounded-full blur-[100px]"></div>
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-2 mb-4">
                            <Atom className="w-5 h-5 text-educave-200 animate-spin-slow" />
                            <span className="text-educave-200 font-bold tracking-widest uppercase text-xs">Future Forward</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
                            The Innovation <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-educave-200">Hub.</span>
                        </h2>
                    </div>
                    <p className="text-gray-400 max-w-md text-sm leading-relaxed text-right hidden md:block">
                        Where curiosity meets capability. Explore the cutting-edge research centers that define our commitment to progress.
                    </p>
                </div>

                {/* Interactive Interface */}
                <div className="flex flex-col lg:flex-row h-auto lg:h-[600px] bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">

                    {/* Left: Navigation List */}
                    <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
                        {innovations.map((item) => (
                            <button
                                key={item.id}
                                onMouseEnter={() => setActiveId(item.id)}
                                onClick={() => setActiveId(item.id)}
                                className={`flex-1 flex items-center gap-6 px-8 transition-all duration-300 group relative text-left ${activeId === item.id
                                    ? 'bg-white/10 text-white'
                                    : 'hover:bg-white/5 text-gray-400 hover:text-white'
                                    }`}
                            >
                                {/* Active Indicator Line */}
                                {activeId === item.id && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-educave-200"></div>
                                )}

                                <div className={`p-3 rounded-lg transition-colors ${activeId === item.id ? 'bg-educave-800 text-white' : 'bg-white/5 text-gray-400 group-hover:text-white'
                                    }`}>
                                    {item.icon}
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg font-serif">{item.title}</h4>
                                    <p className="text-xs uppercase tracking-widest opacity-60 hidden md:block">{item.subtitle}</p>
                                </div>

                                <ArrowRight className={`ml-auto w-5 h-5 transition-transform duration-300 ${activeId === item.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                                    }`} />
                            </button>
                        ))}
                    </div>

                    {/* Right: Content Preview */}
                    <div className="w-full lg:w-2/3 relative h-[500px] lg:h-auto">
                        {innovations.map((item) => (
                            <div
                                key={item.id}
                                className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex flex-col ${activeId === item.id ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                                    }`}
                            >
                                {/* Image Background */}
                                <div className="absolute inset-0">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-educave-900 via-educave-900/60 to-transparent"></div>
                                    <div className="absolute inset-0 bg-gradient-to-r from-educave-900/80 to-transparent"></div>
                                </div>

                                {/* Content Overlay */}
                                <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-16 max-w-2xl">
                                    <div className="inline-block px-3 py-1 bg-educave-800/80 backdrop-blur-md border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-white mb-6 w-fit">
                                        {item.stat}
                                    </div>

                                    <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                                        {item.subtitle}
                                    </h3>

                                    <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                        {item.description}
                                    </p>

                                    <button
                                        onClick={() => onNavigate?.('research')}
                                        className="flex items-center gap-3 text-white font-bold uppercase tracking-widest text-sm group w-fit hover:text-educave-200 transition-colors"
                                    >
                                        Explore Research <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
