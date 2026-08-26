import React, { useState, useEffect } from 'react';
import {
    Check, ArrowRight, Shield, Award,
    TrendingUp, Globe, Building2, Sparkles, ChevronRight, Home, Wallet
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const TuitionPage2: React.FC = () => {
    const navigate = useNavigate();
    const onApply = () => navigate('/apply');
    const [residency, setResidency] = useState<'in-state' | 'out-state' | 'international'>('in-state');
    const [housing, setHousing] = useState<'on-campus' | 'off-campus'>('on-campus');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const baseTuition = {
        'in-state': 12500,
        'out-state': 28000,
        'international': 35000
    };

    const housingCost = {
        'on-campus': 14000,
        'off-campus': 11000
    };

    const fees = 2500;
    const books = 1200;

    const total = baseTuition[residency] + housingCost[housing] + fees + books;

    return (
        <div className={`transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'} bg-educave-975 min-h-screen font-sans selection:bg-educave-500 selection:text-white text-white overflow-hidden`}>

            {/* 1. CINEMATIC HERO */}
            <section className="relative pt-32 pb-24 overflow-hidden bg-educave-950">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-educave-950 via-educave-950/90 to-educave-950"></div>
                    <div className="absolute inset-0 opacity-20 blur-[120px] bg-gradient-to-tr from-educave-800 to-transparent animate-pulse"></div>
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 mix-blend-overlay"></div>
                </div>

                <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                        <div className="mb-8 inline-flex items-center gap-3 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md animate-in slide-in-from-top duration-700">
                            <span className="w-2 h-2 rounded-full bg-educave-500 animate-pulse"></span>
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">The Financial Archive</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white mb-8 tracking-tighter leading-tight animate-in fade-in slide-in-from-bottom duration-1000">
                            Investment in <span className="text-educave-500 italic block md:inline md:ml-4">Excellence.</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed mb-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
                            A partnership built on transparency and value. We believe that world-class education should be accompanied by world-class financial clarity.
                        </p>

                        <div className="flex gap-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
                            <div className="h-px w-24 bg-white/20 self-center"></div>
                            <span className="text-xs font-mono text-white/30 uppercase tracking-widest">Pricing Policy 2024/25</span>
                            <div className="h-px w-24 bg-white/20 self-center"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. THE INVESTMENT COMPASS (CALCULATOR) */}
            <section className="py-24 relative z-10">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                    <div className="flex flex-col lg:flex-row gap-8">

                        {/* LEFT: Configurator Grid */}
                        <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                {/* Residency Card */}
                                <div className="p-8 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-sm group hover:border-educave-500/50 transition-all duration-500">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-12 h-12 rounded-2xl bg-educave-500/10 flex items-center justify-center text-educave-500">
                                            <Globe size={24} />
                                        </div>
                                        <h3 className="text-xl font-bold font-serif italic">Residency</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {([
                                            { id: 'in-state', label: 'Domestic State', icon: Building2 },
                                            { id: 'out-state', label: 'Out of State', icon: Globe },
                                            { id: 'international', label: 'Global (Intl)', icon: Sparkles }
                                        ] as const).map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => setResidency(item.id)}
                                                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group ${residency === item.id ? 'bg-educave-800 border-educave-800 text-white shadow-[0_0_20px_rgba(var(--educave-rgb-800),0.3)]' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:border-white/20'}`}
                                            >
                                                <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest">
                                                    <item.icon size={16} />
                                                    {item.label}
                                                </div>
                                                {residency === item.id && <Check size={16} />}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Housing Card */}
                                <div className="p-8 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-sm group hover:border-educave-500/50 transition-all duration-500">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-12 h-12 rounded-2xl bg-educave-500/10 flex items-center justify-center text-educave-500">
                                            <Building2 size={24} />
                                        </div>
                                        <h3 className="text-xl font-bold font-serif italic">Life Style</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {([
                                            { id: 'on-campus', label: 'On Campus Residence', icon: Home },
                                            { id: 'off-campus', label: 'Private Housing', icon: Globe }
                                        ] as const).map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => setHousing(item.id)}
                                                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group ${housing === item.id ? 'bg-educave-800 border-educave-800 text-white shadow-[0_0_20px_rgba(var(--educave-rgb-800),0.3)]' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:border-white/20'}`}
                                            >
                                                <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest">
                                                    <item.icon size={16} />
                                                    {item.label}
                                                </div>
                                                {housing === item.id && <Check size={16} />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Supplementary Info */}
                            <div className="p-8 rounded-[32px] bg-gradient-to-br from-educave-900/50 to-transparent border border-white/10">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 rounded-full bg-educave-500 flex items-center justify-center animate-pulse">
                                            <Shield size={32} className="text-white" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold font-serif mb-1 italic">Transparency Guarantee</h4>
                                            <p className="text-white/40 text-sm">No hidden laboratory or administrative surcharges.</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={onApply}
                                        className="px-8 py-4 bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-500 flex items-center gap-2 group"
                                    >
                                        Full Fee Schedule <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: THE STICKY INVESTOR CARD */}
                        <div className="w-full lg:w-[400px] h-fit sticky top-24 animate-in fade-in slide-in-from-right duration-1000 delay-200">
                            <div className="relative group/card">
                                {/* Glowing Backdrop */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-educave-800 to-educave-500 rounded-[40px] blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>

                                <div className="relative bg-educave-925 rounded-[40px] overflow-hidden">
                                    <div className="p-10">
                                        <div className="flex justify-between items-center mb-10">
                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-educave-500">Investment Summary</span>
                                            <Wallet size={20} className="text-white/20" />
                                        </div>

                                        <div className="space-y-6 mb-12">
                                            <DetailItem label="Course Tuition" value={baseTuition[residency]} />
                                            <DetailItem label="Room & Board" value={housingCost[housing]} />
                                            <DetailItem label="Technology & Facilities" value={fees} />
                                            <DetailItem label="Academic Materials" value={books} />
                                        </div>

                                        <div className="pt-8 border-t border-white/10 mb-10">
                                            <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-3">Total Investment / Year</p>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-5xl font-serif font-black tracking-tighter text-white">
                                                    ${total.toLocaleString()}
                                                </span>
                                                <span className="text-educave-500 font-bold font-mono text-sm">USD</span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={onApply}
                                            className="w-full py-6 bg-white text-black font-black uppercase tracking-[0.2em] text-xs rounded-2xl hover:bg-educave-800 hover:text-white transition-all duration-500 shadow-2xl relative overflow-hidden group/btn"
                                        >
                                            <span className="relative z-10 flex items-center justify-center gap-2">
                                                Apply For Achievement Award <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                            </span>
                                        </button>
                                    </div>

                                    {/* Bottom Aesthetic Strip */}
                                    <div className="h-2 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. REINVESTMENT ARCHITECTURE (BENTO) */}
            <section className="py-32 bg-white text-educave-950">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20 animate-in fade-in slide-in-from-bottom duration-1000">
                        <div className="max-w-2xl">
                            <span className="text-xs font-black uppercase tracking-[0.4em] text-educave-600 mb-6 block">Transparency Platform</span>
                            <h2 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter leading-tight">
                                Where your <span className="text-educave-600 italic">vision</span> goes.
                            </h2>
                        </div>
                        <div className="max-w-sm">
                            <p className="text-educave-900/60 text-lg font-light leading-relaxed">
                                Every dollar is precision-allocated to ensure your environment remains at the frontier of innovation.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <BentoItem
                            icon={TrendingUp}
                            percentage="65%"
                            label="Academic Frontier"
                            desc="Pioneering research grants, faculty endowments, and cutting-edge laboratory infrastructure."
                        />
                        <BentoItem
                            icon={Sparkles}
                            percentage="25%"
                            label="Student Experience"
                            desc="Holistic wellness platforms, global internship networks, and immersive campus culture."
                            featured
                        />
                        <BentoItem
                            icon={Award}
                            percentage="10%"
                            label="Legacy Asset Mgmt"
                            desc="Sustainable preservation of our historic landmarks and renewable energy transition."
                        />
                    </div>
                </div>
            </section>

            {/* 4. THE PROMISE (CTA) */}
            <section className="py-32 relative overflow-hidden flex items-center justify-center bg-educave-950 text-white">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-educave-950 via-transparent to-educave-950"></div>
                    <img
                        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2000&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-10 grayscale blur-sm"
                        alt="Campus"
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 mix-blend-overlay"></div>
                </div>

                <div className="container mx-auto px-6 text-center relative z-10">
                    <h2 className="text-5xl md:text-8xl font-serif font-black tracking-tighter mb-8 animate-in zoom-in duration-1000 leading-none">
                        BEYOND <br /> <span className="italic text-educave-500">LUXURY.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                        We meet 100% of demonstrated financial need. Because the only thing we can't afford is to lose your potential.
                    </p>
                    <button
                        onClick={onApply}
                        className="group relative px-12 py-6 bg-white text-black font-black uppercase tracking-[0.4em] text-[10px] rounded-full hover:bg-educave-500 hover:text-white transition-all duration-700 shadow-[0_0_100px_rgba(255,255,255,0.1)] overflow-hidden"
                    >
                        <span className="relative z-10">Ignite Your Future</span>
                        <div className="absolute inset-0 bg-educave-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out"></div>
                    </button>
                </div>
            </section>

        </div>
    );
};

// UI Mini Components
const DetailItem = ({ label, value }: { label: string, value: number }) => (
    <div className="flex justify-between items-center group/item">
        <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest group-hover/item:text-white transition-colors">{label}</span>
        <div className="flex-1 mx-4 h-px bg-white/5 group-hover/item:bg-white/20 transition-colors"></div>
        <span className="font-mono text-white text-sm font-bold group-hover/item:text-educave-500 transition-colors">${value.toLocaleString()}</span>
    </div>
);

const BentoItem = ({ icon: Icon, percentage, label, desc, featured }: { icon: React.ElementType, percentage: string, label: string, desc: string, featured?: boolean }) => (
    <div className={`p-10 rounded-[48px] transition-all duration-700 group flex flex-col justify-between h-[450px] ${featured ? 'bg-educave-950 text-white shadow-2xl scale-105 z-10 border border-educave-800' : 'bg-educave-50 border border-educave-100 hover:border-educave-300'}`}>
        <div>
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-transform duration-500 group-hover:rotate-12 ${featured ? 'bg-white/10 text-white' : 'bg-educave-600 text-white'}`}>
                <Icon size={32} />
            </div>
            <h3 className="text-6xl font-serif font-black mb-2 tracking-tighter">{percentage}</h3>
            <p className={`text-[10px] font-black uppercase tracking-[0.4em] mb-8 ${featured ? 'text-educave-400' : 'text-educave-600'}`}>{label}</p>
        </div>
        <p className={`text-lg font-light leading-relaxed ${featured ? 'text-white/60' : 'text-educave-900/60'}`}>
            {desc}
        </p>
    </div>
);
