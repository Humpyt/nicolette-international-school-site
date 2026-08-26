
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Globe, Award, Clock, ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

interface HomeSlide {
   id: number;
   titleLine1: string;
   titleLine2: string;
   titleLine3: string;
   gradient: string;
   desc: string;
   image: string;
   badgeTitle: string;
   badgeSub: string;
   cta1: string;
   link1: string;
   cta2: string;
   link2: string;
}

export const Home3: React.FC = () => {
   const navigate = useNavigate();
   const onApply = () => navigate('/apply');
   const onNavigate = (page: string) => navigate(`/${page}`);
   const onArticleClick = (id: number) => navigate(`/news/${id}`);

   const [activeSchool, setActiveSchool] = useState(0);
   const [currentSlide, setCurrentSlide] = useState(0);
   const [showVideo, setShowVideo] = useState(false);

   const slides: HomeSlide[] = [
      {
         id: 1,
         titleLine1: "WE",
         titleLine2: "ARE",
         titleLine3: "NEXT.",
         gradient: "from-educave-700 to-educave-900",
         desc: "Educave is where intellectual curiosity meets raw ambition. We are designing the architects of the future.",
         image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop",
         badgeTitle: "#1",
         badgeSub: "Innovation Rank",
         cta1: "Explore Programs",
         link1: "programs",
         cta2: "Visit Campus",
         link2: "campus"
      },
      {
         id: 2,
         titleLine1: "BOLD",
         titleLine2: "NEW",
         titleLine3: "MINDS.",
         gradient: "from-blue-600 to-educave-900",
         desc: "Pushing the boundaries of science and technology. Our labs are the birthplace of tomorrow's breakthroughs.",
         image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop",
         badgeTitle: "$50M",
         badgeSub: "Research Funding",
         cta1: "View Research",
         link1: "research",
         cta2: "Meet Faculty",
         link2: "team"
      },
      {
         id: 3,
         titleLine1: "PURE",
         titleLine2: "ART",
         titleLine3: "FORM.",
         gradient: "from-yellow-500 to-educave-700",
         desc: "Where creativity finds its voice. Join a vibrant community of artists, performers, and designers.",
         image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2000&auto=format&fit=crop",
         badgeTitle: "Top 10",
         badgeSub: "Global Art Schools",
         cta1: "See Gallery",
         link1: "gallery",
         cta2: "Tickets",
         link2: "events"
      }
   ];

   useEffect(() => {
      const timer = setInterval(() => {
         setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 6000);
      return () => clearInterval(timer);
   }, []);

   const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
   const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

   const schools = [
      {
         id: "01",
         name: "Arts & Humanities",
         desc: "Cultivating creativity and critical thought through history, literature, and philosophy.",
         img: "https://images.unsplash.com/photo-1460518451285-97b6aa326961?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: "02",
         name: "Social Sciences",
         desc: "Understanding the fabric of society, psychology, and global economics.",
         img: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: "03",
         name: "Business School",
         desc: "Forging the ethical leaders of tomorrow's corporate world through real-world challenges.",
         img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: "04",
         name: "Science & Tech",
         desc: "Pushing the boundaries of innovation, AI, and sustainable discovery in state-of-the-art labs.",
         img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: "05",
         name: "Engineering",
         desc: "Building the infrastructure of the future with precision, creativity, and technical mastery.",
         img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop"
      }
   ];

   // Explicit image URLs for news section to avoid broken dynamic links
   const newsImages = [
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop", // Research
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop", // Arts
      "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop"  // Campus
   ];

   return (
      <div className="animate-in fade-in duration-700 font-sans selection:bg-educave-900 selection:text-white bg-stone-50">
         {/* Video Modal */}
         {showVideo && (
            <div
               className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-in fade-in duration-300"
               onClick={() => setShowVideo(false)}
            >
               <button
                  onClick={() => setShowVideo(false)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group z-10"
               >
                  <X size={24} className="text-white group-hover:rotate-90 transition-transform duration-300" />
               </button>
               <div
                  className="w-full max-w-6xl mx-4 aspect-video animate-in slide-in-from-bottom-8 duration-500"
                  onClick={(e) => e.stopPropagation()}
               >
                  <iframe
                     width="100%"
                     height="100%"
                     src="https://www.youtube.com/embed/go7QYaQR494?autoplay=1"
                     title="Campus Tour"
                     frameBorder="0"
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                     allowFullScreen
                     className="rounded-lg shadow-2xl"
                  ></iframe>
               </div>
            </div>
         )}

         {/* 1. Hero Section: Architectural Magazine Cover with Slider */}
         <section className="relative w-full min-h-screen flex flex-col pt-20 bg-stone-50">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 flex-grow flex flex-col">

               {/* Top Meta Strip */}
               <div className="flex justify-between items-center py-6 border-b border-gray-300 z-20 relative">
                  <div className="flex items-center gap-2">
                     <span className="w-2 h-2 bg-educave-800 rounded-full"></span>
                     <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Est. 1990 — NYC</span>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="flex gap-1">
                        {slides.map((_, idx) => (
                           <button
                              key={idx}
                              onClick={() => setCurrentSlide(idx)}
                              className={`h-1 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-educave-900' : 'w-2 bg-gray-300'}`}
                           />
                        ))}
                     </div>
                     <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-gray-400">
                        <span>Admissions Open</span>
                        <span>Fall 2025</span>
                     </div>
                  </div>
               </div>

               {/* Main Content Area - Dynamic */}
               <div className="flex flex-col lg:flex-row h-full flex-grow py-8 gap-8 lg:gap-0 relative">

                  {/* Text Col */}
                  <div className="w-full lg:w-1/3 flex flex-col justify-end pb-12 lg:pr-12 order-2 lg:order-1 relative z-10">
                     {/* Content Wrapper with Key for Animation */}
                     <div key={currentSlide} className="animate-in slide-in-from-bottom-4 fade-in duration-700 scroll-fade-up">
                        {(() => {
                           const currentSlideData = slides[currentSlide] ?? slides[0] ?? {
                              id: 0, titleLine1: '', titleLine2: '', titleLine3: '', gradient: '', desc: '', image: '', badgeTitle: '', badgeSub: '', cta1: '', link1: '', cta2: '', link2: ''
                           };
                           return (
                              <>
                                 <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif font-bold text-educave-900 leading-[0.85] tracking-tighter mb-8">
                                    {currentSlideData.titleLine1} <br /> {currentSlideData.titleLine2} <br />
                                    <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentSlideData.gradient}`}>
                                       {currentSlideData.titleLine3}
                                    </span>
                                 </h1>
                                 <p className="text-lg text-gray-500 font-serif italic max-w-sm mb-8 leading-relaxed">
                                    "{currentSlideData.desc}"
                                 </p>
                                 <div className="flex gap-4">
                                    <button
                                       onClick={() => onNavigate?.(currentSlideData.link1)}
                                       className="bg-educave-900 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-800 transition-colors"
                                    >
                                       {currentSlideData.cta1}
                                    </button>
                                    <button
                                       onClick={() => onNavigate?.(currentSlideData.link2)}
                                       className="border border-gray-300 text-educave-900 px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                                    >
                                       {currentSlideData.cta2}
                                    </button>
                                 </div>
                              </>
                           );
                        })()}
                     </div>

                     {/* Controls */}
                     <div className="flex gap-2 mt-12">
                        <button onClick={prevSlide} className="w-12 h-12 border border-gray-300 flex items-center justify-center hover:bg-educave-900 hover:text-white transition-colors hover:border-educave-900">
                           <ChevronLeft size={20} />
                        </button>
                        <button onClick={nextSlide} className="w-12 h-12 border border-gray-300 flex items-center justify-center hover:bg-educave-900 hover:text-white transition-colors hover:border-educave-900">
                           <ChevronRight size={20} />
                        </button>
                     </div>
                  </div>

                  {/* Image Col */}
                  <div className="w-full lg:w-2/3 order-1 lg:order-2 relative min-h-[500px] lg:h-auto overflow-hidden">
                     {slides.map((slide, index) => (
                        <div
                           key={slide.id}
                           className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out transform ${index === currentSlide
                              ? 'opacity-100 translate-x-0 scale-100'
                              : 'opacity-0 translate-x-full scale-105'
                              }`}
                        >
                           <img
                              src={slide.image}
                              alt="Architecture"
                              className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-1000"
                           />
                           {/* Badge Overlay - Also Dynamic */}
                           <div className="absolute top-0 right-0 p-8 bg-white/90 backdrop-blur border-b border-l border-gray-200 hidden md:block z-10 transition-all duration-500">
                              <div className="flex flex-col items-center animate-in fade-in duration-700">
                                 <span className="text-3xl font-serif font-bold text-educave-900">{slide.badgeTitle}</span>
                                 <span className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{slide.badgeSub}</span>
                              </div>
                           </div>
                        </div>
                     ))}

                     {/* Progress Bar Bottom */}
                     <div className="absolute bottom-0 left-0 h-1 bg-educave-900 z-20 transition-all duration-[6000ms] ease-linear w-full origin-left key={currentSlide}"></div>
                  </div>

               </div>
            </div>
         </section>

         {/* ... existing sections ... */}
         {/* 2. Manifesto: Structured Grid Layout (Founder Equiv) */}
         <section className="border-t border-gray-300 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">

                  {/* Left: Title */}
                  <div className="lg:col-span-3 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-gray-200 pr-8 scroll-fade-up">
                     <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">The Philosophy</span>
                     <h2 className="text-4xl font-serif font-bold text-educave-900">Education <br /> Redefined.</h2>
                  </div>

                  {/* Middle: Content */}
                  <div className="lg:col-span-6 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-gray-200 lg:px-12 flex flex-col justify-center scroll-fade-up delay-100">
                     <p className="text-2xl md:text-3xl font-serif leading-relaxed text-gray-800 mb-8">
                        "We believe that a university should not just be a repository of past knowledge, but a laboratory for future solutions."
                     </p>
                     <p className="text-gray-500 leading-relaxed mb-8">
                        Founded in 1990, Educave has stripped away the archaic traditions that hinder progress. We focus on interdisciplinary collaboration, ethical leadership, and technological fluency.
                     </p>
                     <div className="flex items-center gap-4 mt-auto">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop" alt="President" className="w-12 h-12 rounded-full grayscale" loading="lazy" decoding="async" />
                        <div>
                           <p className="text-sm font-bold text-educave-900">Dr. Sarah Jenkins</p>
                           <p className="text-xs text-gray-400 uppercase tracking-widest">President</p>
                        </div>
                     </div>
                  </div>

                  {/* Right: Stat */}
                  <div className="lg:col-span-3 py-16 lg:py-24 lg:pl-12 flex flex-col justify-between bg-stone-50 scroll-fade-up delay-200">
                     <div className="space-y-8">
                        <div>
                           <h3 className="text-5xl font-serif font-bold text-educave-900">98%</h3>
                           <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Career Placement</p>
                        </div>
                        <div className="w-full h-px bg-gray-300"></div>
                        <div>
                           <h3 className="text-5xl font-serif font-bold text-educave-900">12:1</h3>
                           <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Student Faculty Ratio</p>
                        </div>
                     </div>
                     <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-800 hover:ml-2 transition-all mt-8 lg:mt-0">
                        Read Annual Report <ArrowRight size={14} />
                     </button>
                  </div>

               </div>
            </div>
         </section>

         {/* 3. The Grid: Bordered Features (Features Equiv) */}
         <section className="bg-educave-900 text-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 md:grid-cols-3">
                  {[
                     { title: "Global Research", icon: <Globe size={32} />, desc: "Collaborating across 50+ countries to solve climate crises.", link: "research" },
                     { title: "Artistic Excellence", icon: <Award size={32} />, desc: "Home to the world-renowned center for performing arts.", link: "gallery" },
                     { title: "Tech Innovation", icon: <Clock size={32} />, desc: "Pioneering AI ethics and quantum computing research.", link: "programs" }
                  ].map((item, i) => (
                     <div
                        key={i}
                        onClick={() => onNavigate?.(item.link)}
                        className="border-r border-b border-white/10 p-12 lg:p-16 hover:bg-white/5 transition-colors group cursor-pointer last:border-r-0 md:last:border-r-0 scroll-fade-up"
                        style={{ transitionDelay: `${i * 100}ms` }}
                     >
                        <div className="text-educave-600 mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                        <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
                        <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
                           Learn More <ArrowRight size={12} />
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 4. Photo Essay / Gallery (Gallery Equiv) */}
         <section className="bg-white py-24 lg:py-32">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col lg:flex-row gap-16">
                  <div className="lg:w-1/3 scroll-fade-up">
                     <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">Campus Life</span>
                     <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900 mb-8">
                        A Culture of <span className="italic text-gray-400">Belonging</span>
                     </h2>
                     <p className="text-gray-500 leading-relaxed mb-8">
                        Life at Educave is a vibrant mix of rigorous study and creative expression. From the bustling Student Union to the serene Botanical Gardens, there is a space for everyone.
                     </p>

                     <div className="space-y-6">
                        {[
                           { title: "The Commons", meta: "Student Hub • Open 24/7" },
                           { title: "Arts Center", meta: "Exhibitions • Workshops" },
                           { title: "Varsity Field", meta: "Athletics • Recreation" }
                        ].map((loc, i) => (
                           <div
                              key={i}
                              onClick={() => onNavigate?.('campus')}
                              className="flex items-center gap-4 group cursor-pointer"
                           >
                              <div className="w-16 h-12 bg-gray-100 overflow-hidden">
                                 <img src={`https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=200&auto=format&fit=crop`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="thumb" loading="lazy" decoding="async" />
                              </div>
                              <div>
                                 <h4 className="font-serif font-bold text-educave-900 group-hover:text-educave-800 transition-colors">{loc.title}</h4>
                                 <p className="text-xs uppercase text-gray-400 tracking-wider">{loc.meta}</p>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>

                  <div className="lg:w-2/3">
                     <div className="relative h-[600px] w-full bg-gray-100 group overflow-hidden scroll-reveal-image">
                        <img
                           src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2000&auto=format&fit=crop"
                           alt="Campus Main"
                           className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                        />
                        <div className="absolute bottom-8 left-8 bg-white p-6 shadow-xl max-w-md hidden md:block">
                           <p className="font-serif italic text-gray-800 text-lg">"The architecture here inspires you to think bigger."</p>
                           <p className="text-xs font-bold uppercase tracking-widest text-educave-800 mt-2">— Mark D., Architecture Student</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 5. Academics: Sticky Index Layout (Academics Equiv) */}
         <section className="bg-stone-100 py-0 border-b border-gray-300">
            <div className="flex flex-col lg:flex-row min-h-screen">

               {/* Left: Sticky Visual */}
               <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen lg:sticky lg:top-0 overflow-hidden relative border-r border-gray-300">
                  {schools.map((s, i) => (
                     <div
                        key={s.id}
                        className={`absolute inset-0 transition-all duration-700 ${activeSchool === i ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                     >
                        <img src={s.img} alt={s.name} className="w-full h-full object-cover grayscale" loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-educave-900/40 mix-blend-multiply"></div>
                        <div className="absolute bottom-12 left-12 p-8 border border-white/30 bg-white/10 backdrop-blur-md max-w-sm">
                           <span className="text-white/60 font-serif text-4xl font-bold block mb-2">{s.id}</span>
                           <p className="text-white text-lg leading-relaxed">{s.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>

               {/* Right: Chapter Index */}
               <div className="w-full lg:w-1/2 bg-stone-50">
                  <div className="p-12 lg:p-24 min-h-screen flex flex-col justify-center scroll-fade-up">
                     <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 block">Academic Departments</span>
                     <div className="space-y-0">
                        {schools.map((s, i) => (
                           <div
                              key={s.id}
                              onMouseEnter={() => setActiveSchool(i)}
                              onClick={() => setActiveSchool(i)}
                              className={`group border-b border-gray-200 py-10 cursor-pointer transition-all duration-300 ${activeSchool === i ? 'pl-8 bg-white border-l-4 border-l-educave-900' : 'hover:pl-4'}`}
                           >
                              <div className="flex items-center justify-between">
                                 <h3 className={`text-3xl md:text-5xl font-serif font-bold transition-colors ${activeSchool === i ? 'text-educave-900' : 'text-gray-300 group-hover:text-gray-500'}`}>
                                    {s.name}
                                 </h3>
                                 <ArrowUpRight size={24} className={`transition-opacity duration-300 ${activeSchool === i ? 'opacity-100 text-educave-800' : 'opacity-0'}`} />
                              </div>
                           </div>
                        ))}
                     </div>
                     <div className="mt-12">
                        <button
                           onClick={() => onNavigate?.('programs')}
                           className="bg-educave-900 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-800 transition-colors"
                        >
                           View Full Course Catalog
                        </button>
                     </div>
                  </div>
               </div>

            </div>
         </section>

         {/* 6. Partners: Minimalist Grid (Logos Equiv) */}
         <section className="bg-white border-b border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-gray-200">
               {["Google", "NASA", "Tesla", "MOMA", "UNICEF"].map((brand, i) => (
                  <div key={i} className="py-12 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-default group scroll-fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                     <span className="font-serif font-bold text-xl text-educave-900 group-hover:text-educave-900">{brand}</span>
                  </div>
               ))}
            </div>
         </section>

         {/* NEW SECTION A: The Innovation Index (Research Tracker) */}
         <section className="py-24 bg-educave-900 text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex items-end justify-between mb-12 scroll-fade-up">
                  <div>
                     <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">Live Research</span>
                     <h2 className="text-4xl md:text-5xl font-serif">Future <span className="italic text-gray-400">Frontiers</span></h2>
                  </div>
                  <div className="hidden md:block text-xs uppercase tracking-widest text-white/50">
                     <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2 animate-pulse"></span>
                     System Active • 2025
                  </div>
               </div>

               <div className="border-t border-white/20">
                  {[
                     { code: "RES-001", title: "Quantum Ethics & AI Governance", status: "Publishing", lead: "Dr. Aris", dept: "Philosophy" },
                     { code: "BIO-099", title: "Synthetic Flora: Urban Lungs", status: "Field Test", lead: "Prof. Chen", dept: "Biology" },
                     { code: "URB-X12", title: "Neo-Cities: Post-Carbon Design", status: "Modeling", lead: "Arch. Ross", dept: "Architecture" },
                     { code: "MED-774", title: "Neural Lace Interfaces", status: "Clinical", lead: "Dr. Gupta", dept: "Neuroscience" }
                  ].map((item, i) => (
                     <div key={i} className="group flex flex-col md:flex-row items-baseline justify-between py-8 border-b border-white/20 hover:bg-white/5 transition-colors cursor-pointer scroll-fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                        <div className="flex items-center gap-6 w-full md:w-auto">
                           <span className="font-mono text-xs text-educave-600 w-16 opacity-70">{item.code}</span>
                           <h3 className="text-xl md:text-3xl font-serif group-hover:translate-x-4 transition-transform duration-500">{item.title}</h3>
                        </div>
                        <div className="flex items-center gap-4 md:gap-12 mt-4 md:mt-0 w-full md:w-auto justify-between md:justify-end">
                           <span className="text-xs uppercase tracking-widest text-gray-500 hidden lg:block">{item.dept}</span>
                           <div className="flex items-center gap-4">
                              <span className="text-xs uppercase tracking-widest text-gray-400">{item.lead}</span>
                              <span className="px-3 py-1 border border-white/20 rounded-full text-[10px] uppercase bg-white/5 group-hover:bg-white group-hover:text-educave-900 transition-colors">{item.status}</span>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>

               <div className="mt-12 text-center md:text-left">
                  <button
                     onClick={() => onNavigate?.('research')}
                     className="text-xs font-bold uppercase tracking-widest text-white border-b border-white pb-1 hover:text-educave-600 hover:border-red-400 transition-colors"
                  >
                     Access Full Database
                  </button>
               </div>
            </div>
         </section>

         {/* 7. The Journal: Editorial List (News Equiv) */}
         <section className="bg-white py-24">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col lg:flex-row justify-between items-end mb-16 scroll-fade-up">
                  <div className="max-w-xl">
                     <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">The Journal</span>
                     <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900">Latest <br /> Insights</h2>
                  </div>
                  <button
                     onClick={() => onNavigate?.('news')}
                     className="hidden lg:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-900 border-b border-gray-900 pb-1"
                  >
                     View Archive <ArrowRight size={14} />
                  </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                  {[
                     { cat: "Research", title: "Decoding the Human Genome: A New Era", date: "Oct 12" },
                     { cat: "Arts", title: "Modernism in Post-War Architecture Exhibition", date: "Oct 08" },
                     { cat: "Campus", title: "Student Union Wins Sustainable Design Award", date: "Sep 29" }
                  ].map((news, i) => (
                     <div
                        key={i}
                        onClick={() => onArticleClick?.(i + 1)}
                        className="group cursor-pointer scroll-scale-in"
                        style={{ transitionDelay: `${i * 100}ms` }}
                     >
                        <div className="w-full h-64 bg-gray-100 mb-6 overflow-hidden">
                           <img
                              src={newsImages[i]}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              alt="news"
                           />
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-4">
                           <span className="text-xs font-bold uppercase tracking-widest text-educave-800">{news.cat}</span>
                           <span className="text-xs text-gray-400 font-serif italic">{news.date}</span>
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-educave-900 group-hover:text-educave-900 transition-colors leading-tight">{news.title}</h3>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* NEW SECTION B: The Alumni Collective (Editorial Testimonials) */}
         <section className="py-32 bg-stone-200 border-t border-gray-300 relative overflow-hidden">
            {/* Decorative Big Letter */}
            <div className="absolute top-0 right-0 text-[300px] font-serif font-bold text-black/5 leading-none pointer-events-none select-none -translate-y-1/4 translate-x-1/4">
               C
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                  {/* Left: Sticky Intro */}
                  <div className="lg:col-span-4">
                     <div className="sticky top-32 scroll-fade-up">
                        <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">The Collective</span>
                        <h2 className="text-5xl md:text-6xl font-serif font-bold text-educave-900 mb-8 leading-[0.9]">
                           Voices <br /> of <span className="italic text-gray-500">Impact.</span>
                        </h2>
                        <p className="text-gray-600 mb-8 text-lg leading-relaxed font-serif">
                           "Educave didn't just teach me how to think; it taught me how to see the world differently."
                        </p>
                        <div className="flex items-center gap-4">
                           <div className="h-px w-12 bg-gray-400"></div>
                           <span className="text-xs font-bold uppercase tracking-widest text-gray-500">50,000+ Alumni</span>
                        </div>
                     </div>
                  </div>

                  {/* Right: Masonry Grid of Voices */}
                  <div className="lg:col-span-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                           {
                              name: "Elena Rodriguez",
                              role: "UN Ambassador",
                              year: "'18",
                              quote: "Diplomacy is an art form I mastered in the halls of the Humanities wing.",
                              img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
                           },
                           {
                              name: "Marcus Thorne",
                              role: "Tech Founder",
                              year: "'21",
                              quote: "The labs here are closer to the future than the present. It changed everything.",
                              img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
                           },
                           {
                              name: "Sarah Jenkins",
                              role: "Award Winning Architect",
                              year: "'15",
                              quote: "I learned that structure is nothing without soul. That is the Educave way.",
                              img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
                           }
                        ].map((alum, i) => (
                           <div key={i} className={`bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group scroll-fade-up ${i === 1 ? 'md:translate-y-16' : ''}`} style={{ transitionDelay: `${i * 150}ms` }}>
                              <div className="flex justify-between items-start mb-6">
                                 <img src={alum.img} className="w-16 h-16 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 rounded-full" alt={alum.name} loading="lazy" decoding="async" />
                                 <span className="font-serif text-4xl text-gray-200 font-bold group-hover:text-educave-300 transition-colors">“</span>
                              </div>
                              <p className="font-serif text-lg text-gray-800 mb-6 leading-relaxed">
                                 {alum.quote}
                              </p>
                              <div className="border-t border-gray-100 pt-4">
                                 <h4 className="font-bold text-sm uppercase tracking-widest text-educave-900">{alum.name} <span className="text-gray-400 ml-1">{alum.year}</span></h4>
                                 <span className="text-xs text-educave-800 font-bold uppercase tracking-wider mt-1 block">{alum.role}</span>
                              </div>
                           </div>
                        ))}

                        {/* Call to Action Card */}
                        <div className="bg-educave-900 p-8 flex flex-col justify-center items-center text-center text-white md:translate-y-16 scroll-fade-up delay-500">
                           <h3 className="font-serif text-2xl font-bold mb-4">Join the Legacy</h3>
                           <p className="text-gray-400 text-sm mb-6">Your story begins here.</p>
                           <button
                              onClick={onApply}
                              className="bg-white text-educave-900 px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-educave-800 hover:text-white transition-colors w-full"
                           >
                              Apply Now
                           </button>
                        </div>

                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* 8. Cinema & Stats: Immersive Video (VideoStats Equiv) */}
         <section className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden bg-educave-900 scroll-scale-in">
            <div className="absolute inset-0">
               <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-40" alt="Video Cover" loading="lazy" decoding="async" />
            </div>

            <div className="relative z-10 text-center text-white">
               <button
                  onClick={() => setShowVideo(true)}
                  className="w-24 h-24 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center mb-8 hover:scale-110 transition-transform group mx-auto"
               >
                  <Play fill="white" className="ml-1" size={32} />
               </button>
               <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">Boundless <br /> Horizon</h2>

               {/* Embedded Stats Strip */}
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/20 pt-12 mt-12 scroll-fade-up delay-300">
                  {[
                     { num: "150+", label: "Programs" },
                     { num: "50k", label: "Alumni" },
                     { num: "92%", label: "Satisfaction" },
                     { num: "Top 10", label: "Innovation" }
                  ].map((stat, i) => (
                     <div key={i} className="text-center">
                        <span className="block text-3xl font-bold font-serif mb-1">{stat.num}</span>
                        <span className="text-xs uppercase tracking-widest text-gray-400">{stat.label}</span>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 9. Admission Form (Shared Component) */}
         <AdmissionForm />

      </div>
   );
};
