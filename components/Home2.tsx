
import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Play, Users, Award, Quote, Star, X } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';

import { useNavigate } from 'react-router-dom';

export const Home2: React.FC = () => {
   const navigate = useNavigate();
   const onNavigate = (page: string) => navigate(`/${page}`);
   const onArticleClick = (id: number) => navigate(`/news/${id}`);

   const [activeTestimonial, setActiveTestimonial] = useState(0);
   const [showVideo, setShowVideo] = useState(false);

   const testimonials = [
      {
         name: "Maya Lin",
         role: "Political Science '25",
         quote: "The debate society here isn't just a club; it's where I found my voice and learned to lead with confidence.",
         image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1000&auto=format&fit=crop"
      },
      {
         name: "Chloe Verner",
         role: "Digital Arts '26",
         quote: "I never thought code could be poetic until I took the Creative Computing track. Simply transformative.",
         image: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=1000&auto=format&fit=crop"
      },
      {
         name: "Arthur Sterling",
         role: "Alumni '05 - Fintech Pioneer",
         quote: "The foundation I built at Educave didn't just prepare me for the industry; it prepared me to reshape it.",
         image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
      },
      {
         name: "David Chen",
         role: "Engineering '25",
         quote: "The facilities are world-class. Working on real-world engineering problems changed my perspective.",
         image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop"
      }
   ];

   useEffect(() => {
      const interval = setInterval(() => {
         setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
   }, [testimonials.length]);

   const nextTestimonial = () => setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
   const prevTestimonial = () => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

   return (
      <div className="animate-in fade-in duration-700 font-sans selection:bg-educave-200 selection:text-educave-900">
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

         {/* 1. Hero Section Redesigned: Centered & Majestic */}
         <section className="relative w-full min-h-[85vh] flex flex-col items-center justify-center bg-white overflow-hidden pt-20">
            {/* ... content omitted for brevity (same as before) ... */}
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-educave-100/50 -skew-y-3 origin-top-left z-0"></div>

            <div className="container mx-auto px-4 relative z-10 text-center">
               <div className="inline-flex items-center gap-2 mb-6 scroll-fade-up">
                  <span className="w-8 h-px bg-educave-800"></span>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-educave-800">Est. 1990 • New York</span>
                  <span className="w-8 h-px bg-educave-800"></span>
               </div>

               <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-educave-900 tracking-tight leading-[0.9] mb-8 scroll-fade-up delay-100">
                  EDUC<span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-800 to-educave-500">AVE.</span>
               </h1>

               <p className="max-w-2xl mx-auto text-xl text-neutral-500 font-serif italic mb-12 scroll-fade-up delay-200">
                  "Where tradition meets innovation. Sculpting the global leaders of tomorrow through excellence in arts, sciences, and humanity."
               </p>

               {/* Floating Images Composition */}
               <div className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[500px] mt-8">
                  {/* Center Main Image */}
                  <div
                     className="absolute left-1/2 top-0 -translate-x-1/2 w-full md:w-2/3 h-full z-10 shadow-2xl overflow-hidden rounded-t-full border-t-8 border-educave-900"
                  >
                     <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="University Main" loading="lazy" decoding="async" />
                  </div>

                  {/* Left Floating Card */}
                  <div className="hidden md:block absolute left-0 bottom-10 w-64 p-6 bg-white shadow-xl border-l-4 border-educave-800 z-20 animate-fade-in-left scroll-fade-up delay-400">
                     <div className="flex items-center gap-2 mb-2">
                        <Award className="text-educave-800" size={24} />
                        <span className="font-bold text-neutral-900">#1 Ranked</span>
                     </div>
                     <p className="text-xs text-neutral-500">Voted best campus environment in NYC for 5 consecutive years.</p>
                  </div>

                  {/* Right Floating Card */}
                  <div className="hidden md:block absolute right-0 top-20 w-64 p-6 bg-educave-900 text-white shadow-xl z-0 transform translate-x-4 animate-fade-in-right scroll-fade-up delay-500">
                     <div className="flex items-center gap-3 mb-4">
                        <Users size={24} className="text-educave-300" />
                        <div>
                           <p className="text-2xl font-bold font-serif">50k+</p>
                           <p className="text-xs text-neutral-400 uppercase tracking-widest">Alumni</p>
                        </div>
                     </div>
                     <button
                        onClick={() => onNavigate?.('about2')}
                        className="w-full py-2 bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-widest transition-colors"
                     >
                        about 2
                     </button>
                  </div>
               </div>
            </div>
         </section>

         {/* 2. Founder / About Section Redesigned: Dark Mode Side-by-Side */}
         <section className="bg-educave-900 text-white py-24 lg:py-32 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 bg-[image:radial-gradient(theme(colors.white)_1px,transparent_1px)] [background-size:30px_30px]"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                  <div className="w-full lg:w-1/2 order-2 lg:order-1 scroll-fade-up">
                     <span className="text-educave-400 font-bold tracking-widest text-xs uppercase mb-4 block">The Visionary</span>
                     <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                        "Education is the <br /> kindling of a <span className="text-educave-400 italic">flame</span>."
                     </h2>
                     <p className="text-neutral-400 leading-relaxed mb-8 text-lg">
                        Since 1990, we have dedicated ourselves to a singular mission: to empower the next generation with the critical thinking skills necessary to navigate a complex world. Educave isn't just a university; it's a crucible for change.
                     </p>

                     <div className="flex items-center gap-4 mt-8">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop" className="w-16 h-16 rounded-full border-2 border-educave-500 p-1" alt="Founder" loading="lazy" decoding="async" />
                        <div>
                           <h4 className="text-xl font-serif font-bold text-white">Amelia K. Hamilton</h4>
                           <p className="text-xs text-neutral-500 uppercase tracking-widest">Founding President</p>
                        </div>
                        <div className="ml-auto">
                           {/* Abstract Signature */}
                           <svg width="100" height="40" viewBox="0 0 120 40" className="stroke-white opacity-50 fill-none" strokeWidth="2">
                              <path d="M10,20 Q30,5 50,20 T90,20 T110,20" />
                           </svg>
                        </div>
                     </div>
                  </div>

                  <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
                     <div
                        className="relative z-10 border-[12px] border-white/5 shadow-2xl scroll-reveal-image"
                     >
                        <img src="/inClass_v2.jpg" className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700" alt="University History" loading="lazy" decoding="async" />
                     </div>
                     <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-educave-600 z-0 hidden md:block scroll-scale-in delay-200"></div>
                     <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-educave-600 z-20 hidden md:block scroll-scale-in delay-300"></div>
                  </div>
               </div>
            </div>
         </section>

         {/* 3. The Educave Standard - Dark Arch Composition */}
         <section className="py-32 lg:py-48 bg-neutral-950 text-white relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:60px_60px]"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="flex flex-col lg:flex-row items-center gap-20">

                  {/* Left: Content & Stats */}
                  <div className="w-full lg:w-1/2 relative z-20">
                     <div className="inline-flex items-center gap-3 mb-8 scroll-fade-up">
                        <div className="px-3 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-educave-400 flex items-center gap-2">
                           <span className="w-2 h-2 bg-educave-500 rounded-full animate-pulse"></span>
                           The Standard
                        </div>
                     </div>

                     <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-8 scroll-fade-up delay-100">
                        Forging <br />
                        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 italic pr-4">
                           Legacies
                           <svg className="absolute bottom-2 left-0 w-full h-3 text-educave-500 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" className="opacity-50" />
                           </svg>
                        </span>
                     </h2>

                     <p className="text-lg text-neutral-400 leading-relaxed max-w-lg mb-12 font-sans scroll-fade-up delay-200 border-l-4 border-educave-900 pl-6">
                        We don't just grant degrees; we ignite the potential within. Join a community where ambition is the currency and excellence is the only standard.
                     </p>

                     {/* Stats Grid */}
                     <div className="grid grid-cols-2 gap-8 scroll-fade-up delay-300">
                        <div>
                           <div className="text-4xl font-serif font-bold text-white mb-1">#1</div>
                           <div className="text-xs text-gray-500 uppercase tracking-widest">Global Ranking</div>
                        </div>
                        <div>
                           <div className="text-4xl font-serif font-bold text-white mb-1">98%</div>
                           <div className="text-xs text-gray-500 uppercase tracking-widest">Employment Rate</div>
                        </div>
                        <div>
                           <div className="text-4xl font-serif font-bold text-white mb-1">12:1</div>
                           <div className="text-xs text-gray-500 uppercase tracking-widest">Student Ratio</div>
                        </div>
                        <div>
                           <div className="text-4xl font-serif font-bold text-white mb-1">50k+</div>
                           <div className="text-xs text-gray-500 uppercase tracking-widest">Alumni Network</div>
                        </div>
                     </div>
                  </div>

                  {/* Right: Staggered Arches (Dark Mode Version) */}
                  <div className="w-full lg:w-1/2 relative h-[600px] hidden lg:block">

                     {/* Rotating Badge */}
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 z-30 scroll-fade-up delay-500">
                        <div className="relative w-32 h-32 animate-spin-slow">
                           <svg viewBox="0 0 100 100" className="w-full h-full">
                              <path id="circlePathDark" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                              <text className="text-[11px] font-bold uppercase tracking-widest fill-white">
                                 <textPath href="#circlePathDark" startOffset="0%">
                                    Excellence • Innovation • Impact •
                                 </textPath>
                              </text>
                           </svg>
                           <div className="absolute inset-0 flex items-center justify-center">
                              <Award size={24} className="text-educave-500" />
                           </div>
                        </div>
                     </div>

                     {/* Arch 1 - Tall & Thin */}
                     <div
                        className="absolute top-0 right-8 w-64 h-[550px] rounded-t-full overflow-hidden shadow-2xl z-10 border-[1px] border-white/10 scroll-reveal-image group"
                     >
                        <img
                           src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop"
                           alt="Architecture"
                           className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                        />
                        <div className="absolute inset-0 bg-educave-900/40 group-hover:bg-transparent transition-colors duration-500"></div>
                     </div>

                     {/* Arch 2 - Shorter & Wide - Staggered */}
                     <div
                        className="absolute bottom-0 left-0 w-64 h-[450px] rounded-t-full overflow-hidden shadow-2xl z-20 border-[1px] border-white/10 scroll-reveal-image delay-200 group"
                     >
                        <img
                           src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop"
                           alt="Students"
                           className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                        />
                        <div className="absolute inset-0 bg-educave-900/40 group-hover:bg-transparent transition-colors duration-500"></div>

                        {/* Floating Card */}
                        <div className="absolute bottom-6 right-6 bg-educave-900/90 backdrop-blur-md p-4 rounded-lg shadow-lg border border-white/10 scroll-fade-up delay-500">
                           <div className="flex items-center gap-1 text-educave-500 mb-1">
                              <Star size={12} fill="currentColor" />
                              <Star size={12} fill="currentColor" />
                              <Star size={12} fill="currentColor" />
                              <Star size={12} fill="currentColor" />
                              <Star size={12} fill="currentColor" />
                           </div>
                           <p className="text-[10px] font-bold uppercase tracking-wider text-white">World Class Faculty</p>
                        </div>
                     </div>

                  </div>

               </div>
            </div>
         </section>

         {/* NEW SECTION: Global Presence - Modern Editorial Redesign */}
         <section className="py-32 bg-white text-educave-900 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
               {/* Header */}
               <div className="flex flex-col items-center text-center mb-24 scroll-fade-up">
                  <span className="text-educave-500 font-bold tracking-widest text-xs uppercase mb-4">Our Footprint</span>
                  <h2 className="text-6xl md:text-8xl font-serif font-bold tracking-tight mb-6">
                     The Global <span className="italic text-neutral-400">Campus</span>
                  </h2>
                  <p className="max-w-2xl text-lg text-neutral-500 leading-relaxed font-serif">
                     Education without borders. We have established world-class centers of excellence in three of the most culturally significant cities on Earth.
                  </p>
               </div>

               {/* Staggered Editorial Grid */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">

                  {/* Location 1: London */}
                  <div className="group flex flex-col gap-6 mt-0 md:mt-20 scroll-fade-up delay-100">
                     <div className="relative overflow-hidden aspect-[3/4] rounded-sm">
                        <img src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="London" loading="lazy" decoding="async" />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 text-xs font-bold uppercase tracking-widest">
                           Europe
                        </div>
                     </div>
                     <div className="border-l-2 border-neutral-100 pl-6 group-hover:border-educave-500 transition-colors duration-500">
                        <h3 className="text-3xl font-serif font-bold mb-2">London</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-4">
                           The <span className="font-bold text-educave-900">Policy Hub</span>. Located in Bloomsbury, focusing on international law and AI ethics.
                        </p>
                        <button
                           onClick={() => onNavigate?.('gallery')}
                           className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-500 hover:text-educave-900 transition-colors"
                        >
                           Explore Campus <ArrowRight size={14} />
                        </button>
                     </div>
                  </div>

                  {/* Location 2: Singapore */}
                  <div className="group flex flex-col gap-6 mt-0 scroll-fade-up delay-200">
                     <div className="order-2 md:order-1 border-l-2 border-neutral-100 pl-6 group-hover:border-educave-500 transition-colors duration-500 mb-6 md:mb-0">
                        <h3 className="text-3xl font-serif font-bold mb-2">Singapore</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-4">
                           The <span className="font-bold text-educave-900">Tech Gateway</span>. A futuristic campus driving fintech and sustainable urbanism.
                        </p>
                        <button
                           onClick={() => onNavigate?.('gallery')}
                           className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-500 hover:text-educave-900 transition-colors"
                        >
                           Explore Campus <ArrowRight size={14} />
                        </button>
                     </div>
                     <div className="order-1 md:order-2 relative overflow-hidden aspect-[3/4] rounded-sm">
                        <img src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Singapore" loading="lazy" decoding="async" />
                        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 text-xs font-bold uppercase tracking-widest">
                           Asia
                        </div>
                     </div>
                  </div>

                  {/* Location 3: Cape Town */}
                  <div className="group flex flex-col gap-6 mt-0 md:mt-32 scroll-fade-up delay-300">
                     <div className="relative overflow-hidden aspect-[3/4] rounded-sm">
                        <img src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" alt="Cape Town" loading="lazy" decoding="async" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 text-xs font-bold uppercase tracking-widest">
                           Africa
                        </div>
                     </div>
                     <div className="border-l-2 border-neutral-100 pl-6 group-hover:border-educave-500 transition-colors duration-500">
                        <h3 className="text-3xl font-serif font-bold mb-2">Cape Town</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-4">
                           The <span className="font-bold text-educave-900">Sustainability Lab</span>. Pioneering research in renewable energy and climate resilience.
                        </p>
                        <button
                           onClick={() => onNavigate?.('gallery')}
                           className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-500 hover:text-educave-900 transition-colors"
                        >
                           Explore Campus <ArrowRight size={14} />
                        </button>
                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* 4. Gallery Redesigned: Mosaic Grid */}
         <section className="w-full bg-white">
            <div className="grid grid-cols-2 md:grid-cols-4 h-[600px] md:h-[500px]">
               {/* Fixed Image 1 */}
               <div
                  className="col-span-2 md:col-span-2 relative group overflow-hidden scroll-scale-in"
               >
                  <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Campus Life" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-educave-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <span className="text-white font-serif text-3xl">Campus Life</span>
                  </div>
               </div>

               <div
                  onClick={() => onNavigate?.('gallery')}
                  className="relative group overflow-hidden bg-educave-800 flex items-center justify-center p-8 text-center scroll-scale-in delay-100 cursor-pointer"
               >
                  <div>
                     <h3 className="text-white font-serif text-2xl mb-2">Visual Tour</h3>
                     <p className="text-educave-200 text-sm">Explore our facilities</p>
                     <ArrowRight className="text-white mx-auto mt-4 group-hover:translate-x-2 transition-transform" />
                  </div>
               </div>

               <div
                  className="relative group overflow-hidden scroll-scale-in delay-200"
               >
                  <img src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Library" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-educave-900/20 group-hover:bg-educave-900/40 transition-colors"></div>
               </div>

               <div
                  className="relative group overflow-hidden scroll-scale-in delay-300"
               >
                  <img src="/visual_tour_students_new.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Students" loading="lazy" decoding="async" />
               </div>

               <div
                  className="col-span-2 md:col-span-1 relative group overflow-hidden scroll-scale-in delay-400"
               >
                  <img src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Building" loading="lazy" decoding="async" />
               </div>
            </div>
         </section>

         {/* 5. Academics Redesigned: Expanding Horizontal Strips */}
         <section className="bg-white">
            {/* Header Area */}
            <div className="container mx-auto px-4 md:px-8 lg:px-16 pt-24 pb-12">
               <div className="flex flex-col md:flex-row justify-between items-end scroll-fade-up mb-20">
                  <div className="max-w-2xl">
                     <span className="text-xs font-bold tracking-widest text-educave-800 uppercase mb-2 block">Academics</span>
                     <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900">Schools of <span className="text-educave-800 border-b-4 border-educave-800">Thought</span></h2>
                  </div>
                  <p className="hidden md:block text-gray-500 max-w-xs text-right text-sm">
                     Explore our specialized departments designed to propel your career.
                  </p>
               </div>
               {/* Expanding Interactive Grid */}
               <div className="w-full h-[600px] flex flex-col md:flex-row overflow-hidden border-t border-b border-neutral-100 scroll-fade-up delay-200">
                  {
                     [
                        { id: '01', title: 'Arts & Humanities', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop', desc: 'Creative expression meets critical analysis.' },
                        { id: '02', title: 'Social Sciences', img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop', desc: 'Understanding the complex fabric of society.' },
                        { id: '03', title: 'Business', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop', desc: 'Leadership for the global marketplace.' },
                        { id: '04', title: 'Technology', img: '/technology_new.jpg', desc: 'Innovating for a digital future.' },
                        { id: '05', title: 'Engineering', img: '/engineering_new.jpg', desc: 'Building the infrastructure of tomorrow.' }
                     ].map((dept) => (
                        <div
                           key={dept.id}
                           className="group relative flex-1 hover:flex-[3] transition-all duration-700 ease-in-out border-r border-neutral-100 overflow-hidden cursor-pointer"
                        >
                           {/* Background Image */}
                           <div className="absolute inset-0 w-full h-full">
                              <img src={dept.img} alt={dept.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" loading="lazy" decoding="async" />
                              <div className="absolute inset-0 bg-educave-900/60 group-hover:bg-educave-900/80 transition-colors"></div>
                           </div>

                           {/* Content Container */}
                           <div className="relative z-10 h-full p-8 flex flex-col justify-end">
                              {/* Collapsed State: Vertical Text (Visible on Desktop) */}
                              <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300 pointer-events-none md:pointer-events-auto">
                                 <h3 className="hidden md:block text-2xl font-serif font-bold text-white opacity-80 rotate-[-90deg] whitespace-nowrap tracking-wider">{dept.title}</h3>

                              </div>

                              {/* Expanded State Content */}
                              <div className="opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                                 <span className="text-4xl font-serif font-bold text-white/20 mb-2 block">{dept.id}</span>
                                 <h3 className="text-3xl font-serif font-bold text-white mb-4 leading-none">{dept.title}</h3>
                                 <p className="text-neutral-300 mb-6 max-w-sm leading-relaxed text-sm md:text-base hidden md:block">{dept.desc}</p>
                                 <button
                                    onClick={() => onNavigate?.('programs')}
                                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-400 hover:text-white transition-colors"
                                 >
                                    View Programs <ArrowRight size={14} />
                                 </button>
                              </div>
                           </div>
                        </div>
                     ))
                  }
               </div>
            </div>
         </section>

         {/* 6. Logos Redesigned: Minimalist Strip */}
         <section className="bg-educave-900 py-12 border-t border-educave-800">
            <div className="container mx-auto px-4 overflow-hidden">
               <p className="text-center text-educave-200/50 text-xs font-bold uppercase tracking-widest mb-8">Trusted by Global Partners</p>
               <div className="mask-linear-gradient w-full overflow-hidden">
                  <div className="flex whitespace-nowrap animate-marquee">
                     {[
                        "Google Education", "Microsoft Learn", "NASA Arts", "TATE Modern", "CERN Lab",
                        "Google Education", "Microsoft Learn", "NASA Arts", "TATE Modern", "CERN Lab"
                     ].map((partner, i) => (
                        <div key={i} className="mx-12 text-white/40 font-serif text-3xl font-bold hover:text-white transition-colors cursor-pointer">
                           {partner}
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </section>

         {/* 7. News Redesigned: Journal Style */}
         <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="text-center mb-16 scroll-fade-up">
                  <span className="text-xs font-bold tracking-widest text-educave-800 uppercase border-b border-educave-800 pb-1">The Journal</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900 mt-4">Campus <span className="italic text-gray-400">Chronicles</span></h2>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Featured Article */}
                  <div
                     onClick={() => onArticleClick?.(1)}
                     className="group cursor-pointer scroll-fade-up delay-100"
                  >
                     <div className="overflow-hidden rounded-xl mb-6">
                        <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop" className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110" alt="News Main" loading="lazy" decoding="async" />
                     </div>
                     <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                        <span className="text-educave-800">Academic</span>
                        <span>•</span>
                        <span>Oct 12, 2024</span>
                     </div>
                     <h3 className="text-3xl font-serif font-bold text-educave-900 mb-3 group-hover:text-educave-800 transition-colors">
                        Educave Launches New Institute for Artificial Intelligence Ethics
                     </h3>
                     <p className="text-gray-500 leading-relaxed">
                        In a groundbreaking move, the university has dedicated a new wing to the study of ethical AI, bringing together philosophers and coders.
                     </p>
                  </div>

                  {/* Side List */}
                  <div className="flex flex-col gap-8 justify-center">
                     {[
                        { id: 4, date: "Sep 28", title: "Fall Sports Season Begins with a Victory", cat: "Sports" },
                        { id: 2, date: "Sep 24", title: "Guest Lecture: Nobel Laureate Dr. P. Smith", cat: "Events" },
                        { id: 3, date: "Sep 15", title: "Sustainability Initiative Reduces Campus Waste by 40%", cat: "Campus" }
                     ].map((news, i) => (
                        <div
                           key={news.id}
                           onClick={() => onArticleClick?.(news.id)}
                           className="flex gap-6 group cursor-pointer border-b border-gray-100 pb-8 last:border-0 scroll-fade-up"
                           style={{ transitionDelay: `${(i + 2) * 100}ms` }}
                        >
                           <div className="shrink-0 w-20 h-20 bg-gray-100 rounded-lg flex flex-col items-center justify-center text-center">
                              <span className="text-2xl font-bold text-educave-800 font-serif">{news.date.split(' ')[1]}</span>
                              <span className="text-xs uppercase text-gray-500">{news.date.split(' ')[0]}</span>
                           </div>
                           <div>
                              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block group-hover:text-educave-800">{news.cat}</span>
                              <h4 className="text-xl font-serif font-bold text-educave-900 group-hover:text-educave-800 transition-colors">{news.title}</h4>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </section>

         {/* 8. Video/Stats Redesigned: Immersive Overlay */}
         <section className="relative h-[600px] flex items-center justify-center overflow-hidden scroll-scale-in">
            <div className="absolute inset-0">
               <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Video BG" loading="lazy" decoding="async" />
               <div className="absolute inset-0 bg-educave-900/80 mix-blend-multiply"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12 text-white">
               <div className="w-full md:w-1/2">
                  <span className="text-educave-300 font-bold uppercase tracking-widest text-xs mb-4 block animate-pulse">Live the Experience</span>
                  <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8">Unstoppable <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Momentum.</span></h2>
                  <button
                     onClick={() => setShowVideo(true)}
                     className="flex items-center gap-4 cursor-pointer group"
                  >
                     <div className="w-16 h-16 rounded-full bg-white text-educave-900 flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform">
                        <Play fill="currentColor" size={24} />
                     </div>
                     <span className="font-bold text-sm uppercase tracking-widest border-b border-white pb-1 group-hover:text-educave-200 group-hover:border-educave-200 transition-colors">Watch Campus Tour</span>
                  </button>
               </div>

               <div className="w-full md:w-1/2 grid grid-cols-2 gap-6">
                  {[
                     { label: "Majors", val: "100+" },
                     { label: "Students", val: "15k" },
                     { label: "Faculty", val: "1.2k" },
                     { label: "Acres", val: "150" }
                  ].map((stat, i) => (
                     <div key={stat.label} className="bg-white/10 backdrop-blur-sm p-6 border border-white/20 rounded-sm hover:bg-white/20 transition-colors scroll-fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                        <h3 className="text-4xl font-serif font-bold mb-2">{stat.val}</h3>
                        <p className="text-xs font-bold uppercase tracking-widest text-educave-200">{stat.label}</p>
                     </div>
                  ))}
               </div>
            </div>
         </section >

         {/* NEW SECTION: Student Voices - Creative Redesign (Bento Grid) */}
         <section className="py-32 bg-neutral-100">
            <div className="container mx-auto px-4">
               <div className="flex flex-col md:flex-row justify-between items-end mb-16 scroll-fade-up">
                  <h2 className="text-5xl md:text-6xl font-serif font-bold text-neutral-900">
                     Student <span className="italic text-educave-500">Stories</span>
                  </h2>
                  <div className="flex gap-2">
                     <button onClick={prevTestimonial} className="p-4 rounded-full border border-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"><ArrowLeft size={20} /></button>
                     <button onClick={nextTestimonial} className="p-4 rounded-full border border-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"><ArrowRight size={20} /></button>
                  </div>
               </div>

               {/* Bento Grid Layout */}
               <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">

                  {/* Large Portrait Item - Dynamic Slider */}
                  <div className="md:col-span-2 md:row-span-2 h-[500px] md:h-auto relative rounded-3xl overflow-hidden group scroll-scale-in">
                     {testimonials.map((testimonial, index) => (
                        <div
                           key={testimonial.name}
                           className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === activeTestimonial ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                        >
                           <SafeImage src={testimonial.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={testimonial.name} />
                           {/* Added overflow-y-auto to text container for extra safety on small screens, though fixed height should help */}
                           <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-12">
                              <Quote className="text-educave-500 mb-4 shrink-0" size={40} />
                              <p className="text-xl md:text-3xl font-serif text-white leading-relaxed mb-6 line-clamp-6 md:line-clamp-none">
                                 "{testimonial.quote}"
                              </p>
                              <div className="transform translate-y-0 transition-transform duration-500 shrink-0">
                                 <p className="text-white font-bold text-lg">{testimonial.name}</p>
                                 <p className="text-neutral-400 text-sm uppercase tracking-widest">{testimonial.role}</p>
                              </div>
                           </div>
                        </div>
                     ))}

                     {/* Progress Indicators */}
                     <div className="absolute bottom-8 right-8 z-20 flex gap-2">
                        {testimonials.map((testimonial, idx) => (
                           <button
                              key={`dot-${testimonial.name}`}
                              onClick={() => setActiveTestimonial(idx)}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeTestimonial ? 'bg-educave-500 w-6' : 'bg-white/50 hover:bg-white'}`}
                           />
                        ))}
                     </div>
                  </div>

                  {/* Quote Block */}
                  <div className="md:col-span-1 md:row-span-1 bg-white p-8 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow scroll-fade-up delay-100">
                     <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" className="w-12 h-12 rounded-full object-cover" alt="Student" loading="lazy" decoding="async" />
                        <div>
                           <p className="font-bold text-neutral-900">Michael O.</p>
                           <p className="text-xs text-neutral-500">MBA Candidate</p>
                        </div>
                     </div>
                     <p className="text-neutral-600 italic mt-4">"The network I built here secured my Series A funding before I even graduated."</p>
                     <div className="mt-4 flex gap-1">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />)}
                     </div>
                  </div>

                  {/* Stat Block */}
                  <div className="md:col-span-1 md:row-span-1 bg-educave-900 p-8 rounded-3xl shadow-sm flex flex-col justify-center items-center text-center text-white relative overflow-hidden group scroll-fade-up delay-200">
                     <div className="absolute inset-0 bg-educave-600/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full blur-3xl"></div>
                     <h3 className="text-6xl font-bold mb-2 relative z-10">98%</h3>
                     <p className="text-neutral-400 text-sm uppercase tracking-widest relative z-10">Career Placement</p>
                  </div>

                  {/* Another Portrait (Wide) */}
                  <div className="md:col-span-2 md:row-span-1 relative rounded-3xl overflow-hidden group scroll-scale-in delay-300">
                     <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Group" loading="lazy" decoding="async" />
                     <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all cursor-pointer">
                           Meet the Class of '24
                        </div>
                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* Admission Form (Shared Component) */}
         <AdmissionForm />

      </div>
   );
};
