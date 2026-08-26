import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Monitor, Code, Zap, GraduationCap, MapPin } from 'lucide-react';
import { LandingFooter } from './LandingFooter';

export const LandingPage: React.FC = () => {
    const navigate = useNavigate();



    // Memoized navigation handler
    const handleNavigate = useCallback((page: string) => {
        navigate(`/${page}`);
    }, [navigate]);

    const demos = [
        { id: 'home', title: 'Main Campus', category: 'Classic University', image: '/landing/home-pages/Home1.png' },
        { id: 'home2', title: 'Home Style 2 (High School)', category: 'Premium Education', image: '/landing/home-pages/Home2.png' },
        { id: 'home3', title: 'Home Style 3', category: 'Premium Education', image: '/landing/home-pages/Home3.png' },
        { id: 'home4', title: 'Home Style 4', category: 'Premium Education', image: '/landing/home-pages/Home4.png' },
        { id: 'home5', title: 'Home Style 5 (High School 2)', category: 'Premium Education', image: '/landing/home-pages/home5.png' },
        { id: 'coming-soon', title: 'Home Style 6', category: 'Coming Soon', image: '/landing/home-pages/Cooming Soon.png' },
    ];

    const row1 = Array.from({ length: 14 }, (_, i) => ({ title: `Inner Page ${i + 1}`, image: `/landing/inner-pages/${String(i + 1).padStart(2, '0')}.png` }));
    const row2 = Array.from({ length: 14 }, (_, i) => ({ title: `Inner Page ${i + 15}`, image: `/landing/inner-pages/${String(i + 15).padStart(2, '0')}.png` }));
    const row3 = Array.from({ length: 14 }, (_, i) => ({ title: `Inner Page ${i + 29}`, image: `/landing/inner-pages/${String(i + 29).padStart(2, '0')}.png` }));

    return (
        <div className="font-sans antialiased bg-stone-50 selection:bg-red-500 selection:text-white">

            {/* 1. HERO SECTION - CREATIVE DARK REDESIGN */}
            <section className="relative min-h-[110vh] bg-[#050202] text-white overflow-hidden flex flex-col selection:bg-red-500 selection:text-white">

                {/* 1.1 BACKGROUND ATMOSPHERE */}
                <div className="absolute inset-0 pointer-events-none">
                    {/* Massive Red Glow - Top Right */}
                    <div className="absolute -top-[10%] -right-[10%] w-[70vw] h-[70vw] bg-educave-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[8000ms]"></div>
                    {/* Secondary Glow - Bottom Left */}
                    <div className="absolute top-[40%] -left-[10%] w-[50vw] h-[50vw] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen"></div>

                    {/* Grid Pattern Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"></div>
                </div>

                {/* 1.2 NAVBAR - GLASS FLOATING PILL */}
                <div className="container mx-auto px-6 pt-8 relative z-50">
                    <nav className="flex items-center justify-between bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-6 py-4 shadow-2xl">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-educave-900 rounded-full flex items-center justify-center shadow-lg text-white">
                                <GraduationCap size={18} />
                            </div>
                            <span className="text-xl font-serif font-bold tracking-tight">Educave.</span>
                        </div>

                        <div className="hidden md:flex items-center gap-8">
                            <a href="#demos" className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group">
                                Demos
                                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                            </a>
                            <a href="#features" className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group">
                                Features
                                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                            </a>
                            <a href="https://educave-documentation.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group">
                                Documentation
                                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                            </a>
                        </div>

                        <a
                            href="#demos"
                            className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-red-500 hover:text-white transition-all duration-300 no-underline"
                        >
                            View Demos
                        </a>
                    </nav>
                </div>

                {/* 1.3 MAIN CONTENT - 3D PERSPECTIVE SPLIT */}
                <div className="container mx-auto px-6 flex-grow flex flex-col lg:flex-row items-center relative z-20 mt-12 lg:mt-0">

                    {/* Left: Typography & CTA */}
                    <div className="w-full lg:w-5/12 space-y-10 lg:pr-12 text-center lg:text-left pt-12 lg:pt-0">

                        <div className="animate-in fade-in slide-in-from-left-10 duration-1000">

                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 mb-6 animate-in slide-in-from-bottom-20 fade-in duration-1000">
                                Craft <br />
                                <span className="italic font-light text-red-500/90">Academic</span> <br />
                                Excellence
                            </h1>
                            <p className="text-lg text-gray-400 font-light max-w-lg mx-auto lg:mx-0 leading-relaxed">
                                The most powerful university framework. Designed for the institutions of tomorrow.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
                            <a href="#demos" className="h-14 px-8 rounded-full bg-red-600 text-white font-bold tracking-wide hover:bg-red-700 shadow-[0_0_40px_-10px_rgba(220,38,38,0.5)] transition-all hover:scale-105 flex items-center gap-3 justify-center no-underline">
                                View Demos <ArrowRight size={18} />
                            </a>
                            <a href="https://educave-documentation.netlify.app/" target="_blank" rel="noopener noreferrer" className="h-14 px-8 rounded-full border border-white/20 hover:bg-white/5 text-white font-medium transition-all flex items-center gap-3 justify-center group no-underline">
                                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform"><Monitor size={14} /></span>
                                Documentation
                            </a>
                        </div>


                    </div>

                    {/* Right: 3D User Mockups - Floating Ecosystem */}
                    <div className="w-full lg:w-7/12 h-[600px] lg:h-[900px] relative flex items-center justify-center [perspective:2500px] group/scene">

                        {/* 3D Container Wrapper */}
                        <div className="relative w-full h-full preserve-3d transition-transform duration-700 ease-out">

                            {/* Decorative Orbit Rings */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full [transform:rotateX(70deg)] animate-spin-slow"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full [transform:rotateX(70deg)_rotateY(20deg)] animate-spin-slow delay-75"></div>

                            {/* TABLET - Flat */}
                            <div className="absolute top-[10%] lg:top-[15%] left-[0%] lg:left-[5%] w-[100%] lg:w-[100%] transition-all duration-1000 ease-out drop-shadow-2xl">
                                <img src="/landing/hero-tablet-v2.jpg" alt="Dashboard" className="w-full h-auto object-contain transition-all" />
                            </div>

                            {/* PHONE - Flat */}
                            <div className="absolute bottom-[5%] lg:bottom-[10%] right-[5%] lg:right-[10%] w-[40%] lg:w-[32%] transition-all duration-1000 ease-out drop-shadow-2xl">
                                <img src="/landing/hero-phone-v2.png" alt="Mobile" className="w-full h-auto object-contain transition-transform" />
                            </div>



                        </div>
                    </div>

                </div>
            </section>

            {/* 2. DEMOS SECTION */}
            <section id="demos" className="py-24 bg-stone-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20 scroll-fade-up">
                        <span className="text-red-600 font-bold tracking-widest text-xs uppercase mb-4 block">Choose Your Style</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900">Stunning <span className="italic text-gray-500">Home Pages</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {demos.map((demo) => (
                            <div
                                key={demo.id}
                                className={`group scroll-fade-up ${demo.id === 'coming-soon' ? 'cursor-default' : 'cursor-pointer'}`}
                                onClick={() => demo.id !== 'coming-soon' && handleNavigate(demo.id)}
                            >
                                <div className="relative rounded-xl overflow-hidden shadow-2xl mb-6 bg-white border border-gray-100 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] transition-all duration-300 group-hover:-translate-y-2">
                                    <img src={demo.image} alt={demo.title} className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
                                    {demo.id !== 'coming-soon' && (
                                        <div className="absolute inset-0 bg-educave-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <span className="px-8 py-3 bg-white text-educave-900 rounded-full font-bold uppercase tracking-widest text-xs transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">View Demo</span>
                                        </div>
                                    )}
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-educave-900 mb-1 group-hover:text-red-600 transition-colors">{demo.title}</h3>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{demo.category}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. INNER PAGES SHOWCASE - INFINITE SCROLL */}
            <section className="py-24 bg-[#0a0505] text-white overflow-hidden relative border-t border-white/5">
                <div className="container mx-auto px-6 mb-20 text-center relative z-10">
                    <span className="text-red-500 font-bold tracking-[0.3em] text-xs uppercase mb-4 block">Comprehensive Design</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold">50+ <span className="italic text-gray-500">Inner Pages</span> included.</h2>
                </div>

                {/* Marquee Rows Container */}
                <div className="space-y-8">
                    {/* Row 1 - Left */}
                    <div className="flex gap-8 animate-scroll w-max hover:[animation-play-state:paused]">
                        {[...row1, ...row1].map((page, i) => (
                            <div key={i} className="w-[450px] md:w-[600px] flex-shrink-0 group">
                                <div className="rounded-lg overflow-hidden border border-white/10 bg-white/5 transition-transform duration-500 group-hover:scale-[1.02]">
                                    <img src={page.image} alt={page.title} className="w-full h-auto opacity-60 group-hover:opacity-100 transition-opacity duration-500 shadow-2xl" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Row 2 - Right (Reverse) */}
                    <div className="flex gap-8 animate-scroll-reverse w-max hover:[animation-play-state:paused]">
                        {[...row2, ...row2].map((page, i) => (
                            <div key={i} className="w-[450px] md:w-[600px] flex-shrink-0 group">
                                <div className="rounded-lg overflow-hidden border border-white/10 bg-white/5 transition-transform duration-500 group-hover:scale-[1.02]">
                                    <img src={page.image} alt={page.title} className="w-full h-auto opacity-60 group-hover:opacity-100 transition-opacity duration-500 shadow-2xl" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Row 3 - Left */}
                    <div className="flex gap-8 animate-scroll w-max hover:[animation-play-state:paused]">
                        {[...row3, ...row3].map((page, i) => (
                            <div key={i} className="w-[450px] md:w-[600px] flex-shrink-0 group">
                                <div className="rounded-lg overflow-hidden border border-white/10 bg-white/5 transition-transform duration-500 group-hover:scale-[1.02]">
                                    <img src={page.image} alt={page.title} className="w-full h-auto opacity-60 group-hover:opacity-100 transition-opacity duration-500 shadow-2xl" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. FEATURES - ULTRA MODERN LIST */}
            <section id="features" className="py-32 bg-educave-975 text-white relative overflow-hidden">

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mb-24">
                        <h2 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter mb-8 leading-[0.9]">
                            Powering the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-900">Next Generation.</span>
                        </h2>
                        <p className="text-2xl text-gray-400 font-light max-w-2xl border-l-2 border-red-900 pl-8">
                            A framework designed for the future of education. Faster, smarter, and infinitely scalable.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {/* FEATURE 1 - STACK */}
                        <div className="group relative bg-white/5 border border-white/5 rounded-[2rem] p-12 lg:p-16 overflow-hidden hover:bg-white/10 transition-all duration-700">
                            <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                            <div className="flex flex-col lg:flex-row gap-12 items-center">
                                <div className="lg:w-1/2 relative z-10">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-red-400 mb-6">
                                        <Code size={14} /> Core Technology
                                    </div>
                                    <h3 className="text-4xl md:text-5xl font-bold mb-6">Built on React 18 & TypeScript.</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                        Leverage the power of the modern web. Type-safe, component-driven, and built for speed with Vite.
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        {['React', 'TypeScript', 'Tailwind', 'Vite', 'Framer Motion'].map(tag => (
                                            <span key={tag} className="px-5 py-2 rounded-full border border-white/10 text-sm font-medium text-gray-400 group-hover:border-white/30 group-hover:text-white transition-all">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="lg:w-1/2 relative">
                                    <div className="absolute inset-0 bg-red-600/20 blur-[100px] rounded-full"></div>
                                    <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl p-6 font-mono text-sm text-gray-400 shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-700">
                                        <div className="flex gap-2 mb-4">
                                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                        </div>
                                        <div className="space-y-2">
                                            <p><span className="text-purple-400">const</span> <span className="text-yellow-200">University</span> <span className="text-white">=</span> <span className="text-blue-400">()</span> <span className="text-white">=&gt;</span> {'{'}</p>
                                            <p className="pl-4"><span className="text-purple-400">return</span> (</p>
                                            <p className="pl-8"><span className="text-white">&lt;</span><span className="text-red-400">Excellence</span></p>
                                            <p className="pl-12"><span className="text-orange-300">performance</span><span className="text-white">=</span><span className="text-green-300">"100%"</span></p>
                                            <p className="pl-12"><span className="text-orange-300">accessibility</span><span className="text-white">=</span><span className="text-blue-300">{'{true}'}</span></p>
                                            <p className="pl-8"><span className="text-white">/&gt;</span></p>
                                            <p className="pl-4">);</p>
                                            <p>{'}'};</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FEATURE 2 & 3 - GRID */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                            {/* PERFORMANCE */}
                            <div className="group relative bg-white/5 border border-white/5 rounded-[2rem] p-12 overflow-hidden hover:bg-white/10 transition-all duration-700">
                                <div className="relative z-10">
                                    <Zap size={32} className="text-educave-500 mb-6" />
                                    <h3 className="text-3xl font-bold mb-4">Unmatched Speed.</h3>
                                    <p className="text-gray-400 mb-12">Optimized for Core Web Vitals. Load in milliseconds, not seconds.</p>

                                    <div className="flex items-end gap-2 h-32">
                                        {[30, 45, 35, 60, 50, 75, 60, 90, 80, 100].map((h, i) => (
                                            <div key={i} style={{ height: `${h}%` }} className={`flex-1 bg-educave-600 rounded-t transition-colors duration-500 delay-[${i * 50}ms]`}></div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* CUSTOMIZATION */}
                            <div className="group relative bg-white/5 border border-white/5 rounded-[2rem] p-12 overflow-hidden hover:bg-white/10 transition-all duration-700">
                                <div className="relative z-10">
                                    <MapPin size={32} className="text-blue-400 mb-6" />
                                    <h3 className="text-3xl font-bold mb-4">Global Theming.</h3>
                                    <p className="text-gray-400 mb-12">Change colors, fonts, and logic from a single configuration file.</p>

                                    <div className="flex gap-6 justify-center">
                                        <div className="w-20 h-20 rounded-2xl bg-red-600 shadow-lg shadow-red-900/50 transform group-hover:rotate-12 transition-transform duration-500 border border-white/10"></div>
                                        <div className="w-20 h-20 rounded-2xl bg-educave-900 shadow-lg shadow-educave-900/50 transform group-hover:-rotate-12 transition-transform duration-500 border border-white/10"></div>
                                        <div className="w-20 h-20 rounded-2xl bg-white shadow-lg transform group-hover:scale-110 transition-transform duration-500"></div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* 5. FOOTER CTA */}
            <section className="py-32 bg-stone-100 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-educave-900 mb-8">Build Your Campus Website <br /> <span className="text-red-600 italic">Today.</span></h2>
                    <p className="text-xl text-gray-500 mb-12 font-light max-w-2xl mx-auto">
                        Join hundreds of universities and schools trusting Educave for their online presence.
                    </p>
                    <a href="#demos" className="inline-flex items-center gap-4 bg-educave-900 text-white px-12 py-6 rounded-full font-bold uppercase tracking-widest hover:bg-red-600 transition-colors shadow-2xl hover:scale-105 transform duration-300 no-underline">
                        View Demos <ArrowRight size={20} />
                    </a>
                </div>
            </section>

            {/* Footer copyright */}
            <LandingFooter />

        </div>
    );
};
