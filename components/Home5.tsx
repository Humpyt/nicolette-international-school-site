import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Play, BookOpen, Award, Trophy, ChevronRight, Star, Zap, Globe, Users, ChevronLeft, Palette, X } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { InnovationHub } from './InnovationHub';
import { StudentJourney } from './StudentJourney';
import { TestimonialsSection } from './TestimonialsSection';

import { useNavigate } from 'react-router-dom';

export const Home5: React.FC = () => {
   const navigate = useNavigate();
   const onApply = () => navigate('/apply');
   const onNavigate = (page: string) => navigate(`/${page}`);
   const onArticleClick = (id: number) => navigate(`/news/${id}`);
   const onProgramClick = (id: string) => navigate(`/program/${id}`);

   const scrollContainerRef = useRef<HTMLDivElement>(null);
   const [showVideo, setShowVideo] = useState(false);


   const scroll = (direction: 'left' | 'right') => {
      if (scrollContainerRef.current) {
         const { current } = scrollContainerRef;
         const scrollAmount = direction === 'left' ? -400 : 400;
         current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
   };

   const tracks = [
      {
         id: "01",
         name: "STEM & Robotics",
         icon: <Zap size={24} />,
         desc: "Engineering the future with AP Physics and VEX Robotics competitions.",
         img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop"
      },
      {
         id: "02",
         name: "Global Humanities",
         icon: <Globe size={24} />,
         desc: "Model UN, Debate, and World Literature for the leaders of tomorrow.",
         img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop"
      },
      {
         id: "03",
         name: "Creative Arts",
         icon: <Palette size={24} />,
         desc: "Studio spaces for painting, digital design, and theater production.",
         img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop"
      },
      {
         id: "04",
         name: "Elite Athletics",
         icon: <Trophy size={24} />,
         desc: "Varsity teams competing at state championships in 12 distinct sports.",
         img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1000&auto=format&fit=crop"
      },
      {
         id: "05",
         name: "Student Gov",
         icon: <Users size={24} />,
         desc: "Leadership opportunities that give students a real voice in school policy.",
         img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop"
      }
   ];

   const [currentSlide, setCurrentSlide] = useState(0);

   const heroSlides = [
      {
         id: 1,
         image: "/home4-images/hero-background.jpg",
         title: "Global Perspective",
         tag: "#1 IN DIVERSITY"
      },
      {
         id: 2,
         image: "/home4-images/stem-innovation.jpg",
         title: "Academic Excellence",
         tag: "TOP TIER PREP"
      },
      {
         id: 3,
         image: "/home4-images/future-leaders-new.jpg",
         title: "Future Leaders",
         tag: "STUDENT GOV"
      }
   ];

   useEffect(() => {
      const timer = setInterval(() => {
         setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
      return () => clearInterval(timer);
   }, []);

   return (
      <div className="animate-in fade-in duration-700 font-sans selection:bg-educave-500 selection:text-white bg-stone-200 pb-8">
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

         {/* 1. Hero Card */}
         <div className="pt-12 px-4 md:px-6">
            <section className="relative w-full min-h-[85vh] bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row scroll-scale-in">

               {/* Left: Content - Redesigned Creative Dark Theme */}
               <div className="w-full lg:w-1/2 p-12 md:p-20 flex flex-col justify-center items-center text-center relative z-10 bg-educave-900 overflow-hidden">

                  {/* Decorative Background Elements */}
                  <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                     <div className="absolute -top-24 -left-24 w-96 h-96 bg-educave-accent rounded-full blur-3xl mix-blend-screen animate-pulse duration-[3000ms]"></div>
                     <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600 rounded-full blur-3xl mix-blend-screen opacity-50"></div>
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                  </div>

                  <div className="relative z-20 flex flex-col items-center gap-8">
                     <div
                        onClick={() => onNavigate?.('apply')}
                        className="px-5 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center gap-2 shadow-lg hover:scale-105 transition-transform cursor-pointer"
                     >
                        <span className="w-2 h-2 bg-educave-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">Admissions Open '25</span>
                     </div>

                     <div className="mt-4">
                        <h1 className="text-6xl md:text-8xl font-serif font-bold text-white leading-[0.9] tracking-tight mb-6 drop-shadow-sm">
                           THE <br /> NEXT <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-500 to-orange-500 italic pr-2 animate-pulse">STEP.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 font-medium max-w-md leading-relaxed mx-auto border-t border-white/10 pt-6 mt-6">
                           Educave Prep is where potential meets opportunity. A high school experience designed for the bold.
                        </p>
                     </div>

                     <div className="flex flex-wrap justify-center gap-4 mt-4">
                        <button
                           onClick={onApply}
                           className="group relative px-8 py-4 bg-white text-educave-900 rounded-full text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        >
                           <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-gray-100 to-white transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
                           <span className="relative z-10 flex items-center gap-2 group-hover:gap-3 transition-all">
                              Apply Now <ArrowRight size={16} />
                           </span>
                        </button>
                        <button
                           onClick={() => setShowVideo(true)}
                           className="group px-8 py-4 bg-transparent border border-white/30 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 hover:border-white/50 transition-all flex items-center gap-2 backdrop-blur-sm"
                        >
                           <Play size={14} fill="white" className="group-hover:scale-110 transition-transform" /> Watch Film
                        </button>
                     </div>
                  </div>
               </div>

               {/* Right: Visual - Animated Slideshow */}
               <div className="w-full lg:w-1/2 relative bg-stone-100 min-h-[400px] lg:min-h-full overflow-hidden group">

                  {heroSlides.map((slide, index) => (
                     <div
                        key={slide.id}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
                     >
                        <img
                           src={slide.image}
                           alt={slide.title}
                           className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                        {/* Slide Caption */}
                        <div className={`absolute bottom-12 left-12 right-12 transition-all duration-1000 delay-300 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                           <div className="inline-block px-3 py-1 bg-educave-accent text-white text-[10px] font-bold uppercase tracking-widest rounded mb-3 shadow-lg">
                              {slide.tag}
                           </div>
                           <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2 leading-tight">
                              {slide.title}
                           </h2>
                        </div>
                     </div>
                  ))}

                  {/* Navigation Dots */}
                  <div className="absolute bottom-6 right-8 flex gap-2 z-20">
                     {heroSlides.map((slide, index) => (
                        <button
                           key={slide.id}
                           onClick={() => setCurrentSlide(index)}
                           className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8 bg-white' : 'bg-white/50 hover:bg-white/80'}`}
                        />
                     ))}
                  </div>

                  {/* Floating Stat Badge */}
                  <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 animate-in slide-in-from-top-4 duration-1000 delay-500 z-20">
                     <div className="flex items-center gap-3">
                        <div className="bg-yellow-100 p-2 rounded-xl">
                           <Star className="text-yellow-600 fill-yellow-600" size={20} />
                        </div>
                        <div>
                           <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Ranked</p>
                           <p className="text-xl font-serif font-bold text-educave-900">#1 Regionally</p>
                        </div>
                     </div>
                  </div>

               </div>
            </section>
         </div>

         {/* Marquee Strip */}
         <div className="py-8 overflow-hidden bg-transparent">
            <div className="flex whitespace-nowrap animate-marquee text-stone-400 font-bold text-6xl md:text-8xl opacity-20 font-serif select-none">
               <span className="mx-8">INTEGRITY</span>
               <span className="mx-8">•</span>
               <span className="mx-8">EXCELLENCE</span>
               <span className="mx-8">•</span>
               <span className="mx-8">COMMUNITY</span>
               <span className="mx-8">•</span>
               <span className="mx-8">INTEGRITY</span>
               <span className="mx-8">•</span>
               <span className="mx-8">EXCELLENCE</span>
            </div>
         </div>

         {/* 2. Mission Cards */}
         <div className="px-4 md:px-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {[
                  { title: "Intellect", icon: <BookOpen size={28} />, bg: "bg-white", txt: "text-stone-900", desc: "AP Curriculum & Honors", link: "programs" },
                  { title: "Spirit", icon: <Trophy size={28} />, bg: "bg-educave-accent", txt: "text-white", desc: "Championship Athletics", link: "extracurricular" },
                  { title: "Character", icon: <Award size={28} />, bg: "bg-educave-900", txt: "text-white", desc: "Service & Leadership", link: "about" }
               ].map((item, i) => (
                  <div
                     key={item.title}
                     onClick={() => onNavigate?.(item.link)}
                     className={`${item.bg} ${item.txt} p-10 rounded-[2.5rem] flex flex-col items-start justify-between h-64 shadow-sm hover:shadow-xl transition-shadow duration-300 group scroll-fade-up cursor-pointer`}
                     style={{ transitionDelay: `${i * 100}ms` }}
                  >
                     <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                        {item.icon}
                     </div>
                     <div>
                        <h3 className="text-3xl font-serif font-bold mb-2">{item.title}</h3>
                        <p className="opacity-80 text-sm font-medium uppercase tracking-wider">{item.desc}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* 3. Academics: Horizontal Scroll Snap (The Twist) */}
         <div className="px-4 md:px-6 mb-6">
            <section className="bg-white rounded-[2.5rem] py-16 md:py-24 overflow-hidden shadow-xl scroll-fade-up">
               <div className="container mx-auto px-8 md:px-16">
                  <div className="flex justify-between items-end mb-12">
                     <div>
                        <span className="text-educave-accent font-bold tracking-widest text-xs uppercase mb-3 block">Curriculum</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900">
                           Find Your <span className="italic text-stone-400">Path.</span>
                        </h2>
                     </div>
                     <div className="flex gap-2">
                        <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-100 transition-colors">
                           <ChevronLeft size={20} />
                        </button>
                        <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full bg-educave-900 text-white flex items-center justify-center hover:bg-educave-800 transition-colors">
                           <ChevronRight size={20} />
                        </button>
                     </div>
                  </div>

                  {/* Horizontal Scrolling Cards */}
                  <div
                     ref={scrollContainerRef}
                     className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar"
                     style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                     {tracks.map((track) => (
                        <div
                           key={track.id}
                           onClick={() => onProgramClick?.(track.id)}
                           className="min-w-[300px] md:min-w-[400px] h-[500px] rounded-3xl relative overflow-hidden group cursor-pointer snap-center shrink-0"
                        >
                           <img src={track.img} alt={track.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                           <div className="absolute inset-0 bg-gradient-to-t from-educave-900/90 via-educave-900/20 to-transparent"></div>

                           <div className="absolute bottom-0 left-0 w-full p-8">
                              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-4">
                                 {track.icon}
                              </div>
                              <h3 className="text-2xl font-serif font-bold text-white mb-3">{track.name}</h3>
                              <p className="text-stone-300 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                                 {track.desc}
                              </p>
                              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-400">
                                 Explore Track <ArrowRight size={14} />
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </section>
         </div>

         {/* NEW SECTION: Innovation Hub */}
         <div className="px-4 md:px-6 mb-6">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
               <InnovationHub />
            </div>
         </div>

         {/* NEW SECTION A: The Mentors (Faculty Spotlight) - Redesigned */}
         <div className="px-4 md:px-6 mb-6">
            <section className="bg-educave-900 rounded-[2.5rem] py-20 md:py-28 overflow-hidden relative text-white">
               {/* Background Elements */}
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-educave-accent/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
               <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px] pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

               <div className="container mx-auto px-8 md:px-16 relative z-10">
                  <div className="flex flex-col lg:flex-row gap-16 items-center">

                     {/* Text Content */}
                     <div className="lg:w-1/3 scroll-fade-up">
                        <span className="text-educave-400 font-bold tracking-widest text-xs uppercase mb-4 block">World-Class Faculty</span>
                        <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8 leading-tight">
                           Mentors. <br /> Scholars. <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-400 to-white">Leaders.</span>
                        </h2>
                        <p className="text-stone-400 text-lg leading-relaxed mb-10">
                           Our faculty members are not just teachers; they are pioneers in their fields. With 85% holding advanced degrees, they bring real-world expertise into every classroom.
                        </p>

                        <div className="flex flex-col gap-6">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/10">
                                 <Award size={20} />
                              </div>
                              <div>
                                 <h4 className="font-bold text-xl">12:1</h4>
                                 <p className="text-xs text-stone-500 uppercase tracking-widest">Student-Faculty Ratio</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/10">
                                 <BookOpen size={20} />
                              </div>
                              <div>
                                 <h4 className="font-bold text-xl">85%</h4>
                                 <p className="text-xs text-stone-500 uppercase tracking-widest">Advanced Degrees</p>
                              </div>
                           </div>
                        </div>

                        <button
                           onClick={() => onNavigate?.('team')}
                           className="mt-12 text-white border-b border-educave-500 pb-1 text-xs font-bold uppercase tracking-widest hover:text-educave-400 transition-colors flex items-center gap-2 w-fit"
                        >
                           Meet All Faculty <ArrowRight size={14} />
                        </button>
                     </div>

                     {/* Faculty Cards - Overlapping Layout */}
                     <div className="lg:w-2/3 relative h-[600px] w-full">
                        {[{ name: "Dr. Eleanor Vance", role: "Chair of Sciences", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&fit=crop", z: "z-30", pos: "top-0 left-0 lg:left-12", rot: "-rotate-3" },
                        { name: "Prof. Marcus Cole", role: "Humanities Dept.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&fit=crop", z: "z-20", pos: "top-24 right-0 lg:right-12", rot: "rotate-3" },
                        { name: "SARAH JENKINS", role: "Director of Arts", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&fit=crop", z: "z-10", pos: "bottom-0 left-1/2 -translate-x-1/2", rot: "rotate-0" }
                        ].map((mentor) => (
                           <div key={mentor.name} className={`absolute w-64 md:w-72 bg-white p-4 pb-6 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500 group ${mentor.pos} ${mentor.z} ${mentor.rot} hover:z-50 hover:rotate-0`}>
                              <div className="relative h-64 md:h-72 rounded-xl overflow-hidden mb-4">
                                 <img src={mentor.img} alt={mentor.name} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" loading="lazy" decoding="async" />
                                 <div className="absolute inset-0 bg-educave-900/20 group-hover:bg-transparent transition-colors"></div>
                              </div>
                              <div className="text-center">
                                 <h3 className="text-educave-900 font-serif font-bold text-xl">{mentor.name}</h3>
                                 <p className="text-educave-500 text-xs font-bold uppercase tracking-widest mt-1">{mentor.role}</p>
                              </div>
                           </div>
                        ))}
                     </div>

                  </div>
               </div>
            </section>
         </div>

         {/* 4. Campus Life: Masonry with Rounded Corners */}
         <div className="px-4 md:px-6 mb-6">
            <section className="bg-stone-900 rounded-[2.5rem] py-24 text-white shadow-2xl relative overflow-hidden">
               {/* Background Pattern */}
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-educave-accent/20 rounded-full blur-[120px] pointer-events-none"></div>

               <div className="container mx-auto px-8 md:px-16 relative z-10">
                  <div className="text-center max-w-2xl mx-auto mb-16 scroll-fade-up">
                     <span className="text-educave-400 font-bold tracking-widest text-xs uppercase mb-3 block">Student Life</span>
                     <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Beyond the <br /> Classroom</h2>
                     <p className="text-stone-400 text-lg">
                        High school is about finding your people. With over 40 clubs, teams, and societies, there is a place for everyone at Educave.
                     </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-[800px] md:h-[600px] scroll-scale-in">
                     <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden relative group">
                        <img
                           src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&fit=crop"
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                           alt="Main" loading="lazy" decoding="async"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors pointer-events-none"></div>
                        <span className="absolute top-6 left-6 bg-white text-educave-900 px-4 py-1 rounded-full text-xs font-bold uppercase">The Quad</span>
                     </div>
                     <div className="rounded-3xl overflow-hidden relative group">
                        <img
                           src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=600&fit=crop"
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                           alt="Social" loading="lazy" decoding="async"
                        />
                        <span className="absolute bottom-4 left-4 text-white font-bold text-sm uppercase tracking-wider pointer-events-none">Fall Formal</span>
                     </div>
                     <div
                        onClick={() => onNavigate?.('extracurricular')}
                        className="bg-educave-accent rounded-3xl p-8 flex flex-col justify-center text-center group cursor-pointer hover:bg-educave-800 transition-colors"
                     >
                        <h3 className="text-3xl font-serif font-bold mb-2">45+</h3>
                        <p className="text-educave-200 text-xs font-bold uppercase tracking-widest">Student Clubs</p>
                     </div>
                     <div className="md:col-span-2 rounded-3xl overflow-hidden relative group">
                        <img
                           src="/home5-images/pep-rally.jpg"
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                           alt="Sports" loading="lazy" decoding="async"
                        />
                        <span className="absolute top-6 left-6 bg-educave-900 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Pep Rally</span>
                     </div>
                  </div>
               </div>
            </section>
         </div>

         {/* NEW SECTION: Student Journey */}
         <StudentJourney />

         {/* NEW SECTION: Testimonials */}
         <TestimonialsSection />

         {/* NEW SECTION B: Global Impact (University Placements) */}
         <div className="px-4 md:px-6 mb-6">
            <section className="bg-educave-900 rounded-[2.5rem] py-20 md:py-28 text-white relative overflow-hidden shadow-2xl">
               {/* Abstract Map Background */}
               <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

               <div className="container mx-auto px-8 md:px-16 relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="scroll-fade-up">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm border border-white/10 mb-8">
                           <Globe size={14} className="text-educave-400" />
                           <span className="text-[10px] font-bold uppercase tracking-widest">Global Reach</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">
                           From Here to <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-400 to-white">Anywhere.</span>
                        </h2>
                        <p className="text-stone-300 text-lg leading-relaxed max-w-md mb-12">
                           Our graduates don't just attend top universities; they lead them. Join a network that spans continents and industries.
                        </p>

                        <div className="flex gap-4">
                           <div className="text-center px-6 py-4 bg-white/5 rounded-2xl border border-white/10">
                              <div className="text-3xl font-bold font-serif mb-1">100%</div>
                              <div className="text-[10px] uppercase tracking-widest text-stone-400">College Acceptance</div>
                           </div>
                           <div className="text-center px-6 py-4 bg-white/5 rounded-2xl border border-white/10">
                              <div className="text-3xl font-bold font-serif mb-1">$12M</div>
                              <div className="text-[10px] uppercase tracking-widest text-stone-400">Scholarships Awarded</div>
                           </div>
                        </div>

                        <button
                           onClick={() => onNavigate?.('testimonials')}
                           className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-400 hover:text-white transition-colors"
                        >
                           View Success Stories <ArrowRight size={14} />
                        </button>
                     </div>

                     <div className="relative h-[500px] bg-stone-800/50 rounded-[2rem] p-8 border border-white/10 backdrop-blur-sm scroll-scale-in delay-200">
                        <div className="absolute top-4 left-4 text-xs font-bold uppercase tracking-widest text-stone-500">Recent Acceptances</div>

                        {/* Floating University Cards */}
                        {[{ name: "Stanford University", loc: "California, USA", top: "10%", left: "10%" },
                        { name: "Oxford University", loc: "Oxford, UK", top: "40%", right: "10%" },
                        { name: "MIT", loc: "Massachusetts, USA", bottom: "20%", left: "20%" },
                        { name: "Sorbonne", loc: "Paris, France", top: "20%", right: "30%" }
                        ].map((uni) => (
                           <div key={uni.name} className="absolute bg-white text-educave-900 p-4 rounded-xl shadow-lg hover:scale-110 transition-transform cursor-default" style={{ top: uni.top, left: uni.left, right: uni.right, bottom: uni.bottom }}>
                              <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 bg-stone-100 rounded-full flex items-center justify-center font-serif font-bold text-stone-400">
                                    {uni.name[0]}
                                 </div>
                                 <div>
                                    <h4 className="font-bold text-sm">{uni.name}</h4>
                                    <p className="text-[10px] text-stone-500 uppercase tracking-wider">{uni.loc}</p>
                                 </div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </section>
         </div>

         {/* 5. News Section Redesigned: The Gazette */}
         <div className="px-4 md:px-6 mb-6">
            <section className="bg-white rounded-[2.5rem] py-16 md:py-20 shadow-xl overflow-hidden relative">
               {/* Decorative Top Bar */}
               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-educave-900 via-educave-accent to-educave-900"></div>

               <div className="container mx-auto px-8 md:px-16">
                  <div className="flex justify-between items-end mb-12 scroll-fade-up">
                     <div>
                        <span className="text-stone-400 font-bold tracking-widest text-xs uppercase mb-2 block">Campus News</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-educave-900">The <span className="italic text-educave-accent">Gazette</span></h2>
                     </div>
                     <button
                        onClick={() => onNavigate?.('news')}
                        className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full border border-stone-200 text-xs font-bold uppercase tracking-widest hover:bg-educave-900 hover:text-white transition-all"
                     >
                        View Archive <ArrowRight size={14} />
                     </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                     {/* Featured Story (Left - 7 Cols) */}
                     <div
                        onClick={() => onArticleClick?.(1)}
                        className="lg:col-span-7 group cursor-pointer scroll-fade-up delay-100"
                     >
                        <div className="relative h-[400px] rounded-3xl overflow-hidden mb-6">
                           <img
                              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2000&auto=format&fit=crop"
                              alt="Featured"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                           <div className="absolute bottom-0 left-0 p-8">
                              <span className="bg-educave-accent text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest mb-3 inline-block">
                                 Spotlight
                              </span>
                              <h3 className="text-3xl font-serif font-bold text-white leading-tight mb-2">
                                 Class of 2024 Breaks Ivy League Acceptance Records
                              </h3>
                              <p className="text-white/80 text-sm line-clamp-2 max-w-lg">
                                 Over 40% of our graduating seniors have received early acceptance letters from top-tier universities, marking a historic milestone for Educave Prep.
                              </p>
                           </div>
                        </div>
                     </div>

                     {/* Recent Updates List (Right - 5 Cols) */}
                     <div className="lg:col-span-5 flex flex-col justify-between">
                        <div className="space-y-6">
                           {[
                              { title: "Debate Team Takes Gold at Regionals", date: "Nov 12", cat: "Academic", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=200&fit=crop" },
                              { title: "Winter Musical 'Hamilton' Tickets on Sale", date: "Nov 08", cat: "Arts", img: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=200&fit=crop" },
                              { title: "New Science Wing Construction Begins", date: "Oct 30", cat: "Campus", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=200&fit=crop" }
                           ].map((item, i) => (
                              <div
                                 key={item.title}
                                 onClick={() => onArticleClick?.(i + 2)}
                                 className="flex gap-4 group cursor-pointer p-4 rounded-2xl hover:bg-stone-50 transition-colors border border-transparent hover:border-stone-100 scroll-fade-up"
                                 style={{ transitionDelay: `${(i + 2) * 100}ms` }}
                              >
                                 <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                                 </div>
                                 <div>
                                    <div className="flex items-center gap-2 mb-1">
                                       <span className="text-[10px] font-bold uppercase tracking-widest text-educave-accent">{item.cat}</span>
                                       <span className="text-[10px] text-stone-400 font-medium">• {item.date}</span>
                                    </div>
                                    <h4 className="text-lg font-serif font-bold text-stone-900 leading-tight group-hover:text-educave-900 transition-colors">
                                       {item.title}
                                    </h4>
                                 </div>
                              </div>
                           ))}
                        </div>

                        <div className="mt-6 pt-6 border-t border-stone-100">
                           <div className="flex items-center justify-between text-stone-500 text-xs font-bold uppercase tracking-widest">
                              <span>Next Event: Homecoming</span>
                              <span>5 Days Left</span>
                           </div>
                           <div className="w-full h-1.5 bg-stone-100 rounded-full mt-2 overflow-hidden">
                              <div className="h-full bg-educave-900 w-3/4 rounded-full"></div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>
         </div>

         {/* 6. Footer CTA */}
         <div className="px-4 md:px-6">
            <div className="bg-educave-900 rounded-[2.5rem] overflow-hidden">
               <AdmissionForm />
            </div>
         </div>

         {/* Lightbox Modal */}

      </div>
   );
};
