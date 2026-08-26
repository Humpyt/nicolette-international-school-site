import React from 'react';
import { Compass, PenTool, Target, Rocket, ArrowRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const StudentJourney: React.FC = () => {
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(`/${page}`);
    const steps = [
        {
            year: "Year 01",
            title: "Exploration",
            subtitle: "The Spark",
            icon: <Compass size={28} />,
            desc: "Freshmen rotate through 4 core disciplines: Robotics, Humanities, Arts, and Entrepreneurship. It's about finding what lights you up.",
            color: "bg-educave-900",
            lightColor: "bg-educave-50",
            textColor: "text-educave-900",
            borderColor: "border-educave-900"
        },
        {
            year: "Year 02",
            title: "Specialization",
            subtitle: "The Focus",
            icon: <PenTool size={28} />,
            desc: "Select your major concentration. Begin advanced coursework and pair with a faculty mentor for your two-year research arc.",
            color: "bg-educave-accent",
            lightColor: "bg-educave-50",
            textColor: "text-educave-accent",
            borderColor: "border-educave-accent"
        },
        {
            year: "Year 03",
            title: "Leadership",
            subtitle: "The Climb",
            icon: <Target size={28} />,
            desc: "Take the lead. Run student organizations, captain varsity teams, and begin your Capstone Project with university partners.",
            color: "bg-educave-900",
            lightColor: "bg-educave-50",
            textColor: "text-educave-900",
            borderColor: "border-educave-900"
        },
        {
            year: "Year 04",
            title: "Launch",
            subtitle: "The Legacy",
            icon: <Rocket size={28} />,
            desc: "Defend your thesis, finalize college applications with our counselors, and prepare to make your mark on the world.",
            color: "bg-educave-accent",
            lightColor: "bg-educave-50",
            textColor: "text-educave-accent",
            borderColor: "border-educave-accent"
        }
    ];

    return (
        <div className="px-4 md:px-6 mb-6">
            <section className="bg-white rounded-[2.5rem] py-24 md:py-32 relative overflow-hidden shadow-xl">
                {/* Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

                <div className="container mx-auto px-8 md:px-16 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-24">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 rounded-full mb-6">
                            <span className="w-2 h-2 rounded-full bg-educave-900 animate-pulse"></span>
                            <span className="text-xs font-bold uppercase tracking-widest text-stone-500">The Educave Roadmap</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-serif font-bold text-educave-900 mb-8 leading-tight">
                            From Curiosity <br /> to <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-educave-900 to-educave-accent">Impact.</span>
                        </h2>
                        <p className="text-stone-500 text-xl leading-relaxed">
                            A four-year transformative arc designed to turn potential into power.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-stone-100 -translate-y-1/2 rounded-full">
                            <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-educave-900 via-educave-accent to-educave-900 w-full opacity-30"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
                            {steps.map((step, i) => (
                                <div key={i} className={`relative group ${i % 2 === 0 ? 'md:-translate-y-12' : 'md:translate-y-12'}`}>

                                    {/* Card */}
                                    <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative z-10 h-full flex flex-col">
                                        {/* Year Badge */}
                                        <div className={`absolute -top-6 left-8 px-4 py-2 rounded-xl ${step.color} text-white text-xs font-bold uppercase tracking-widest shadow-lg transform group-hover:scale-110 transition-transform`}>
                                            {step.year}
                                        </div>

                                        <div className={`w-16 h-16 rounded-2xl ${step.lightColor} ${step.textColor} flex items-center justify-center mb-6 mt-4 group-hover:rotate-12 transition-transform duration-500`}>
                                            {step.icon}
                                        </div>

                                        <h4 className={`text-sm font-bold uppercase tracking-widest mb-2 ${step.textColor}`}>{step.subtitle}</h4>
                                        <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">{step.title}</h3>
                                        <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-grow">
                                            {step.desc}
                                        </p>

                                        <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                                            <div className="flex -space-x-2">
                                                {[
                                                    { name: "Emily Rodriguez", img: "/team-images/emily-rodriguez.jpg" },
                                                    { name: "Marcus Johnson", img: "/team-images/marcus-johnson.jpg" },
                                                    { name: "Sarah Chen", img: "/team-images/sarah-chen.jpg" }
                                                ].map((member, idx) => (
                                                    <img
                                                        key={idx}
                                                        src={member.img}
                                                        alt={member.name}
                                                        className="w-6 h-6 rounded-full border-2 border-white object-cover bg-stone-200"
                                                    />
                                                ))}
                                            </div>
                                            <button
                                                onClick={() => onNavigate?.('programs')}
                                                className={`w-8 h-8 rounded-full ${step.lightColor} ${step.textColor} flex items-center justify-center hover:scale-110 transition-transform`}
                                            >
                                                <ArrowRight size={14} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Connector Dot (Desktop) */}
                                    <div className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-4 ${step.borderColor} rounded-full z-0 ${i % 2 === 0 ? '-bottom-14' : '-top-14'}`}></div>
                                    <div className={`hidden md:block absolute left-1/2 -translate-x-1/2 w-0.5 h-12 bg-stone-200 -z-10 ${i % 2 === 0 ? '-bottom-12' : '-top-12'}`}></div>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
