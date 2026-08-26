import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Award, X } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

import { useNavigate } from 'react-router-dom';

export const Home4: React.FC = () => {
   const navigate = useNavigate();
   const onApply = () => navigate('/apply');
   const onNavigate = (page: string) => navigate(`/${page}`);
   const onArticleClick = (id: number) => navigate(`/news/${id}`);
   const [showVideo, setShowVideo] = useState(false);
   const [activeTestimonial, setActiveTestimonial] = useState(0);
   const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

   const heroSlides = [
      {
         id: 1,
         pre: "The New Standard",
         title: "Curiosity",
         highlight: "Unbound.",
         desc: "Where intellect meets instinct. We don't just teach the future; we empower you to create it.",
         img: "/home4-images/stem-innovation.jpg",
         badge: "No. 1 Innovation",
         color: "text-educave-900"
      },
      {
         id: 2,
         pre: "Beyond Borders",
         title: "Global",
         highlight: "Impact.",
         desc: "From local roots to global reach. Our community shapes the world through service and leadership.",
         img: "/home4-images/citizenship.jpg",
         badge: "100+ Partners",
         color: "text-blue-900"
      },
      {
         id: 3,
         pre: "Pure Expression",
         title: "Creative",
         highlight: "Force.",
         desc: "Unleash your potential in an environment that celebrates the arts as a fundamental pillar of truth.",
         img: "/home4-images/arts.jpg",
         badge: "Top Tier Arts",
         color: "text-educave-800"
      }
   ];

   const currentSlide = heroSlides[currentHeroSlide] ?? heroSlides[0] ?? {
      id: 1, pre: '', title: '', highlight: '', desc: '', img: '', badge: '', color: ''
   };

   useEffect(() => {
      const timer = setInterval(() => {
         setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
      return () => clearInterval(timer);
   }, []);

   const testimonials = [
      {
         id: 1,
         quote: "The faculty here didn't just teach me physics; they taught me how to think. Every day was a challenge to be better.",
         author: "Alexandra Chen",
         role: "Class of 2023 • Stanford '27",
         img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&fit=crop"
      },
      {
         id: 2,
         quote: "I found my voice in the debate hall and my passion in the science lab. Educave gave me the freedom to explore both.",
         author: "Marcus Reynolds",
         role: "Class of 2024 • Yale '28",
         img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&fit=crop"
      },
      {
         id: 3,
         quote: "The arts program is unparalleled. I wasn't just a student; I was an artist in residence from day one.",
         author: "Sarah Jenkins",
         role: "Class of 2022 • RISD '26",
         img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&fit=crop"
      },
      {
         id: 4,
         quote: "Community isn't a buzzword here. It's the foundation of everything we do. I've made friends for life.",
         author: "David Kim",
         role: "Class of 2023 • MIT '27",
         img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&fit=crop"
      }
   ];

   const nextTestimonial = () => setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
   const prevTestimonial = () => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

   // Enhanced pathways data structure
   const pathways = [
      {
         id: "01",
         name: "STEM & Innovation",
         code: "STEM",
         desc: "Pioneering research in artificial intelligence, robotics, and computational science to solve tomorrow's challenges through innovative thinking and cutting-edge technology.",
         img: "/home4-images/stem-innovation.jpg",
         features: ["AI & Machine Learning", "Robotics Lab", "Data Science", "Cybersecurity"]
      },
      {
         id: "02",
         name: "Humanities",
         code: "HUM",
         desc: "Exploring the human experience through literature, philosophy, history, and cultural studies across global perspectives to foster deep understanding and critical thinking.",
         img: "/home4-images/humanities.jpg",
         features: ["Literature", "Philosophy", "History", "Cultural Studies"]
      },
      {
         id: "03",
         name: "Global Languages",
         code: "LANG",
         desc: "Mastering languages and cultures to bridge global divides and foster international understanding and diplomacy in our interconnected world.",
         img: "/home4-images/arts.jpg",
         features: ["Spanish", "Mandarin", "French", "Arabic"]
      },
      {
         id: "04",
         name: "Fine Arts",
         code: "ART",
         desc: "Nurturing creative expression through visual arts, music, theater, and digital media in state-of-the-art facilities designed to inspire artistic excellence.",
         img: "/home4-images/fine-arts.jpg",
         features: ["Visual Arts", "Music", "Theater", "Digital Media"]
      }
   ];

   return (
      <div className="animate-in fade-in duration-700 font-sans selection:bg-educave-100 selection:text-educave-900 bg-white">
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

         {/* 1. Hero: "The Dark Avant-Garde" - Immersive & Cinematic */}
         <section className="relative w-full min-h-screen flex flex-col bg-educave-950 text-white overflow-hidden selection:bg-white selection:text-educave-900">

            {/* Ambient Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
               <div className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-educave-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
               <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-4000"></div>
               <div className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] bg-purple-900/10 rounded-full blur-[80px] mix-blend-screen animate-blob animation-delay-2000"></div>
               {/* Grain Overlay */}
               <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
            </div>

            {/* Top Meta Strip - Dark Mode */}
            <div className="container mx-auto px-4 md:px-8 lg:px-16 pt-8 z-20">
               <div className="flex justify-between items-center py-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                     <div className="relative">
                        <span className="absolute inset-0 bg-educave-500 blur-sm rounded-full animate-pulse"></span>
                        <span className="relative block w-2 h-2 bg-educave-500 rounded-full"></span>
                     </div>
                     <span className="text-xs font-bold uppercase tracking-[0.2em] text-educave-700">Est. 1954 • NYC</span>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="hidden md:flex gap-2">
                        {heroSlides.map((_, idx) => (
                           <button
                              key={idx}
                              onClick={() => setCurrentHeroSlide(idx)}
                              className={`h-1 rounded-full transition-all duration-500 ${currentHeroSlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                           />
                        ))}
                     </div>
                     <button
                        onClick={() => onNavigate?.('programs')}
                        className="text-xs font-bold uppercase tracking-widest text-white hover:text-educave-400 transition-colors"
                     >
                        Menu
                     </button>
                  </div>
               </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow container mx-auto px-4 md:px-8 lg:px-16 relative z-10 flex items-center">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full py-12">

                  {/* Left: Typography - Reduced width */}
                  <div className="lg:col-span-5 relative z-20">
                     <div key={currentHeroSlide} className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
                           <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-white">{currentSlide.pre}</span>
                        </div>

                        <h1 className="text-7xl md:text-9xl font-serif font-bold text-white leading-[0.85] tracking-tighter mb-8">
                           {currentSlide.title} <br />
                           <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-300 italic font-light">
                              {currentSlide.highlight}
                           </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-white font-light max-w-lg leading-relaxed mb-12 border-l-2 border-white/50 pl-6">
                           {currentSlide.desc}
                        </p>

                        <div className="flex flex-wrap gap-6">
                           <button onClick={onApply} className="group relative px-8 py-4 bg-white text-educave-900 text-sm font-bold uppercase tracking-widest overflow-hidden transition-all hover:pr-12">
                              <span className="relative z-10">Apply Now</span>
                              <div className="absolute inset-0 bg-educave-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out -z-0"></div>
                              <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10" />
                           </button>
                           <button
                              onClick={() => setShowVideo(true)}
                              className="px-8 py-4 border border-white/20 text-white text-sm font-bold uppercase tracking-widest hover:bg-white/5 transition-all flex items-center gap-3 group"
                           >
                              <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors">
                                 <Play size={10} className="fill-current" />
                              </div>
                              Watch Film
                           </button>
                        </div>
                     </div>
                  </div>

                  {/* Right: Visuals - The Architectural Step Shape (WIDER & DRAMATIC) */}
                  <div className="lg:col-span-7 relative h-[500px] md:h-[650px] flex items-center justify-center lg:-mr-16 xl:-mr-32">
                     <div key={currentHeroSlide} className="relative w-full h-full flex items-center justify-center">

                        {/* Layer 1: Wireframe Echo (Behind) - Shifts on Hover */}
                        <div
                           className="absolute inset-0 border-2 border-white/30 translate-x-6 -translate-y-6 transition-transform duration-700 group-hover:translate-x-8 group-hover:-translate-y-8"
                           style={{
                              clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 78%, 15% 78%)'
                           }}
                        ></div>

                        {/* Layer 2: Main Image Mask */}
                        <div
                           className="relative w-full h-full overflow-hidden shadow-2xl animate-in fade-in slide-in-from-right-8 duration-1000 group"
                           style={{
                              clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 78%, 15% 78%)',
                              filter: 'drop-shadow(0 25px 60px rgba(0,0,0,0.6))'
                           }}
                        >
                           {/* The Image */}
                           <img
                              src={currentSlide.img}
                              className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-[1.5s]"
                              alt="Hero Visual"
                           />

                           {/* Overlays */}
                           <div className="absolute inset-0 bg-gradient-to-t from-educave-900/80 via-transparent to-transparent opacity-60"></div>
                           <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>

                           {/* Integrated Badge in the "Step" (Bottom Left) - Larger */}
                           <div className="absolute bottom-0 left-0 w-[15%] h-[22%] flex items-center justify-center bg-educave-900/90 backdrop-blur-md border-t border-r border-white/10 group-hover:bg-educave-800 transition-colors">
                              <div className="flex flex-col items-center justify-center text-center p-3">
                                 <Award size={28} className="text-white mb-2" />
                                 <span className="text-[11px] font-bold uppercase tracking-widest text-white/80 leading-tight hidden lg:block">Top<br />Tier</span>
                              </div>
                           </div>

                           {/* Main Text Overlay (Bottom Right) - Larger */}
                           <div className="absolute bottom-10 right-10 text-right max-w-md">
                              <span className="block text-4xl md:text-5xl font-serif font-bold text-white mb-2">{currentSlide.badge}</span>
                              <div className="h-1.5 w-16 bg-white ml-auto"></div>
                           </div>
                        </div>

                        {/* Layer 3: Decorative Accent Lines - Enhanced */}
                        <div className="absolute top-[-8%] right-[-3%] w-40 h-40 border-t-2 border-r-2 border-white/10 rounded-tr-3xl opacity-50"></div>
                        <div className="absolute bottom-[25%] left-[-3%] w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                        {/* Additional Floating Element */}
                        <div className="absolute top-[15%] left-[-2%] w-2 h-2 bg-white rounded-full animate-pulse"></div>

                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* 2. Welcome: "The Manifesto" - High Contrast Grid */}
         <section className="bg-white border-b border-black">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
               <div className="p-12 lg:p-24 flex flex-col justify-center border-r border-black relative overflow-hidden group">
                  <div className="absolute inset-0 bg-educave-100 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-in-out -z-10"></div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] mb-8 block text-educave-950 group-hover:text-educave-950 transition-colors">The Philosophy</span>
                  <h2 className="text-5xl md:text-7xl font-serif font-bold text-educave-950 mb-8 leading-[0.9]">
                     Not just a school. <br /> A <span className="italic text-educave-800 group-hover:text-educave-700 transition-colors">movement.</span>
                  </h2>
                  <p className="text-lg text-educave-950 leading-relaxed max-w-md mb-12 group-hover:text-educave-950 transition-colors">
                     "We are dismantling the assembly line of education. At Educave, we don't just teach history; we empower you to write it."
                  </p>
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 rounded-full border-2 border-black overflow-hidden">
                        <img src="/home4-images/headshot.jpg" className="w-full h-full object-cover grayscale" alt="Head" loading="lazy" decoding="async" />
                     </div>
                     <div>
                        <p className="font-bold text-educave-950 uppercase tracking-widest text-xs">Dr. Elizabeth Vance</p>
                        <p className="text-[10px] text-educave-950 font-serif italic">Head of School</p>
                     </div>
                  </div>
               </div>
               <div className="relative h-[50vh] lg:h-auto overflow-hidden">
                  <img src="/home4-images/vision.jpg" className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100" alt="Vision" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute bottom-12 left-12 right-12">
                     <p className="text-white text-3xl font-serif italic leading-tight">"Where intellect meets instinct."</p>
                  </div>
               </div>
            </div>
         </section>

         {/* 3. The Triad: "The Monoliths" - Accordion Style */}
         <section className="h-[600px] flex flex-col md:flex-row bg-educave-950 overflow-hidden">
            {
               [
                  { title: "Scholarship", num: "01", img: "/home4-images/scholarship.jpg", desc: "A commitment to academic excellence and the pursuit of knowledge through rigorous research and critical inquiry into the world's most complex challenges." },
                  { title: "Citizenship", num: "02", img: "/home4-images/citizenship.jpg", desc: "Fostering a sense of global community and ethical leadership, preparing students to be responsible voices and active participants in an interconnected world." },
                  { title: "Stewardship", num: "03", img: "/home4-images/stewardship.jpg", desc: "Cultivating a deep responsibility for our environment and heritage, ensuring that the resources of today are preserved and enhanced for the generations of tomorrow." }
               ].map((item) => (
                  <div
                     key={item.num}
                     className="relative flex-1 group hover:flex-[3] transition-all duration-700 ease-in-out border-r border-white/10 last:border-r-0 overflow-hidden"
                  >
                     <img src={item.img} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-[1s] ease-out grayscale group-hover:grayscale-0" alt={item.title} loading="lazy" decoding="async" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

                     <div className="absolute inset-0 p-8 flex flex-col justify-between">
                        <span className="text-white/20 font-serif text-6xl font-bold group-hover:text-white/40 transition-colors">{item.num}</span>

                        <div className="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                           <h3 className="text-3xl lg:text-5xl font-serif font-bold text-white mb-4 origin-left group-hover:scale-110 transition-transform duration-500">{item.title}</h3>

                           <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-700 ease-in-out">
                              <div className="pt-4 border-t border-white/20">
                                 <p className="text-white/90 text-sm md:text-base font-light leading-relaxed tracking-wide mb-6 max-w-md drop-shadow-md">
                                    {item.desc}
                                 </p>
                                 <div
                                    onClick={(e) => { e.stopPropagation(); onNavigate?.('programs'); }}
                                    className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-educave-400 group-hover:text-educave-300 transition-colors cursor-pointer"
                                 >
                                    <span className="w-8 h-px bg-current"></span>
                                    Explore Program
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               ))
            }
         </section>

         {/* 4. The Mosaic: "The Parallax" - Horizontal Scroll Feel */}
         <section className="py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="mb-20 flex items-end justify-between">
                  <h2 className="text-6xl md:text-8xl font-serif font-bold text-educave-900 leading-none">
                     Life on <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-900 to-educave-900">The Hill.</span>
                  </h2>
                  <div className="hidden md:block w-1/3">
                     <p className="text-educave-950 text-lg">A curated ecosystem of arts, athletics, and traditions that shapes the whole student.</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-[600px]">
                  {/* Big Feature */}
                  <div
                     className="md:col-span-7 h-full relative group overflow-hidden rounded-sm"
                  >
                     <img src="/home4-images/main-content.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0" alt="Main" loading="lazy" decoding="async" />
                     <div className="absolute bottom-8 left-8 bg-white p-6 max-w-xs shadow-2xl">
                        <span className="text-xs font-bold uppercase tracking-widest text-educave-900 mb-2 block">Feature</span>
                        <h3 className="text-2xl font-serif font-bold text-educave-950 group-hover:text-educave-800 transition-colors" onClick={(e) => { e.stopPropagation(); onNavigate?.('events'); }}>The Annual Arts Gala</h3>
                     </div>
                  </div>

                  {/* Vertical Strip */}
                  <div className="md:col-span-5 flex flex-col gap-8 h-full">
                     <div
                        className="flex-1 relative group overflow-hidden rounded-sm"
                     >
                        <img src="/home4-images/dance.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Dance" loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                        <div className="absolute top-4 right-4 text-white text-right">
                           <p className="font-bold text-lg group-hover:text-educave-300 transition-colors" onClick={(e) => { e.stopPropagation(); onNavigate?.('gallery'); }}>Performing Arts</p>
                           <p className="text-xs uppercase tracking-widest opacity-80">30+ Productions</p>
                        </div>
                     </div>
                     <div
                        onClick={() => onNavigate?.('extracurricular')}
                        className="flex-1 bg-educave-900 p-8 flex flex-col justify-center text-white group cursor-pointer hover:bg-black transition-colors rounded-sm"
                     >
                        <Award size={40} className="mb-6 text-educave-100" />
                        <h3 className="text-3xl font-serif font-bold mb-2">Varsity Athletics</h3>
                        <p className="text-white mb-6">25 State Championships in 2024.</p>
                        <span className="text-xs font-bold uppercase tracking-widest border-b border-white/30 pb-1 self-start group-hover:border-white transition-colors">View Teams</span>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 5. The Curriculum: "The Codex" - Accordion Style */}
         <section className="py-32 lg:py-40 bg-white overflow-hidden relative border-t border-black">
            {/* Decorative Background Element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-educave-50 -skew-x-12 opacity-50 -z-10 translate-x-20"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 mb-16">
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 scroll-fade-up">
                  <div className="max-w-2xl">
                     <div className="flex items-center gap-2 mb-4">
                        <span className="w-8 h-0.5 bg-educave-800"></span>
                        <span className="text-xs font-bold tracking-widest text-educave-800 uppercase">Academic Pathways</span>
                     </div>
                     <h2 className="text-5xl md:text-6xl font-serif font-bold text-educave-950 leading-tight">
                        Schools of <span className="italic text-educave-800">Thought.</span>
                     </h2>
                  </div>
                  <p className="text-neutral-600 max-w-xs text-sm leading-relaxed hidden md:block">
                     Immerse yourself in a curriculum designed to challenge, inspire, and prepare you for a rapidly changing world.
                  </p>
               </div>
            </div>

            {/* Expanding Interactive Grid - Home Style 2 Design */}
            <div className="w-full h-[600px] flex flex-col md:flex-row overflow-hidden border-t border-b border-gray-100 scroll-fade-up delay-200">
               {pathways.map((pathway) => (
                  <div
                     key={pathway.id}
                     onClick={() => onNavigate?.('programs')}
                     className="group relative flex-1 hover:flex-[3] transition-all duration-700 ease-in-out border-r border-gray-100 overflow-hidden cursor-pointer"
                  >
                     {/* Background Image */}
                     <div className="absolute inset-0 w-full h-full">
                        <img src={pathway.img} alt={pathway.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-educave-900/60 group-hover:bg-educave-900/80 transition-colors"></div>
                     </div>

                     {/* Content Container */}
                     <div className="relative z-10 h-full p-8 flex flex-col justify-end">
                        {/* Collapsed State: Vertical Text (Visible on Desktop) */}
                        <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300 pointer-events-none md:pointer-events-auto">
                           <h3 className="hidden md:block text-2xl font-serif font-bold text-white opacity-80 rotate-[-90deg] whitespace-nowrap tracking-wider">{pathway.name}</h3>

                        </div>

                        {/* Expanded State Content */}
                        <div className="opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                           <span className="text-4xl font-serif font-bold text-white/20 mb-2 block">{pathway.id}</span>
                           <h3 className="text-3xl font-serif font-bold text-white mb-4 leading-none">{pathway.name}</h3>
                           <p className="text-gray-300 mb-6 max-w-sm leading-relaxed text-sm md:text-base hidden md:block">{pathway.desc}</p>
                           <button
                              onClick={() => onNavigate?.('programs')}
                              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-educave-200 transition-colors"
                           >
                              View Programs <ArrowRight size={14} />
                           </button>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </section>

         {/* 6. Destinations: "The Constellation" - Minimalist Network */}
         <section className="bg-black py-24 text-white border-t border-white/10">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
               <p className="text-educave-700 font-bold uppercase tracking-[0.2em] text-xs mb-16">Matriculation 2024</p>

               <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 max-w-5xl mx-auto">
                  {["Princeton", "Stanford", "Yale", "MIT", "Columbia", "Harvard", "Oxford", "Cambridge", "Dartmouth", "Brown", "Cornell", "UPenn"].map((uni, i) => (
                     <span key={i} className="text-2xl md:text-4xl font-serif font-bold text-white/30 hover:text-white transition-all duration-500 cursor-default hover:scale-110">
                        {uni}
                     </span>
                  ))}
               </div>
            </div>
         </section>

         {/* 7. Campus Notes: "The Feed" - High Fashion Blog Style */}
         <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="border-t border-black pt-8 mb-16 flex justify-between items-start">
                  <h2 className="text-4xl font-serif font-bold text-educave-900">The Journal</h2>
                  <span className="text-xs font-bold uppercase tracking-widest text-educave-800">Latest Stories</span>
               </div>

               <div className="space-y-16">
                  {[
                     { id: 4, cat: "Athletics", title: "State Champions: The Eagles Soar High", date: "Oct 24", img: "/home4-images/athletics.jpg" },
                     { id: 6, cat: "Arts", title: "Winter Concerto: A Symphony of Talent", date: "Nov 02", img: "/home4-images/arts.jpg" },
                     { id: 3, cat: "Innovation", title: "Robotics Team Takes Gold at Worlds", date: "Nov 15", img: "/home4-images/innovation.jpg" }
                  ].map((item) => (
                     <div
                        key={item.id}
                        onClick={() => onArticleClick?.(item.id)}
                        className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center cursor-pointer"
                     >
                        <div className="lg:col-span-3 text-right hidden lg:block">
                           <span className="block text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">{item.date}</span>
                           <span className="block text-xs font-bold uppercase tracking-widest text-educave-600">{item.cat}</span>
                        </div>
                        <div className="lg:col-span-5 order-2 lg:order-2">
                           <h3 className="text-3xl md:text-5xl font-serif font-bold text-educave-950 group-hover:text-educave-800 transition-colors leading-tight mb-4">
                              {item.title}
                           </h3>
                           <p className="text-neutral-600 text-lg leading-relaxed">
                              Read the full story about our students' remarkable achievements and the dedication that led them to victory.
                           </p>
                        </div>
                        <div className="lg:col-span-4 order-1 lg:order-3 overflow-hidden">
                           <img src={item.img} className="w-full h-64 object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={item.title} loading="lazy" decoding="async" />
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 8. Student Voices: Testimonials */}
         <section className="bg-educave-950 py-32 text-white border-t border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-educave-900/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                     <span className="text-xs font-bold uppercase tracking-widest text-educave-700 mb-8 block">Student Voices</span>
                     <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-12">
                        "A place where <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">ambition</span> finds its home."
                     </h2>
                     <div className="flex gap-4">
                        <button onClick={prevTestimonial} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-educave-900 transition-all cursor-pointer">
                           <ArrowRight className="rotate-180" size={20} />
                        </button>
                        <button onClick={nextTestimonial} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-educave-900 transition-all cursor-pointer">
                           <ArrowRight size={20} />
                        </button>
                     </div>
                  </div>

                  <div className="relative min-h-[400px]">
                     {testimonials.map((t, i) => (
                        <div
                           key={t.id}
                           className={`absolute inset-0 transition-all duration-700 ease-in-out ${i === activeTestimonial ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-12 pointer-events-none'}`}
                        >
                           <div className="absolute -top-12 -left-12 text-[10rem] font-serif text-white/5 leading-none">“</div>
                           <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-12 rounded-sm relative h-full flex flex-col justify-between">
                              <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-300 mb-8">
                                 {t.quote}
                              </p>
                              <div className="flex items-center gap-4">
                                 <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
                                    <img src={t.img} className="w-full h-full object-cover" alt={t.author} loading="lazy" decoding="async" />
                                 </div>
                                 <div>
                                    <h4 className="font-bold text-white uppercase tracking-wider text-sm">{t.author}</h4>
                                    <p className="text-xs text-educave-700 uppercase tracking-widest">{t.role}</p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </section>

         {/* 9. At A Glance: Video Background with Stats */}
         <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-black text-white">
            <div className="absolute inset-0 opacity-40">
               <img src="/home4-images/final-background.jpg" className="w-full h-full object-cover" alt="Background" loading="lazy" decoding="async" />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
               <h2 className="text-6xl md:text-9xl font-serif font-bold mb-12 tracking-tighter">
                  Unbound <br /> Potential.
               </h2>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/20 pt-12">
                  {[
                     { label: "Founded", val: "1954" },
                     { label: "Students", val: "850" },
                     { label: "Faculty", val: "12:1" },
                     { label: "College Bound", val: "100%" }
                  ].map((stat, i) => (
                     <div key={i} className="scroll-fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                        <span className="block text-4xl font-bold mb-2">{stat.val}</span>
                        <span className="text-xs uppercase tracking-widest text-white/60">{stat.label}</span>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Admission Form */}
         <AdmissionForm />

      </div>
   );
};
