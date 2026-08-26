import React, { useState } from 'react';
import { Users, Music, Trophy, Code, Heart, ArrowRight, Star } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

import { useNavigate } from 'react-router-dom';

export const ExtracurricularPage: React.FC = () => {
   const navigate = useNavigate();
   const onClubClick = (clubName: string) => {
      const slug = clubName.toLowerCase().replace(/ /g, '-');
      navigate(`/extracurricular/${slug}`);
   };

   const [activeCategory, setActiveCategory] = useState('All');

   const categories = [
      { name: 'All', icon: <Users size={16} /> },
      { name: 'Arts', icon: <Music size={16} /> },
      { name: 'Sports', icon: <Trophy size={16} /> },
      { name: 'Tech', icon: <Code size={16} /> },
      { name: 'Service', icon: <Heart size={16} /> }
   ];

   const clubs = [
      { title: "Robotics Team", cat: "Tech", members: "150+", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&fit=crop", desc: "Building independent autonomous machines." },
      { title: "Chamber Orchestra", cat: "Arts", members: "45", img: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=800&fit=crop", desc: "Classical excellence at the highest level." },
      { title: "Varsity Soccer", cat: "Sports", members: "30", img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&fit=crop", desc: "Championship winning athletic program." },
      { title: "Debate Society", cat: "Arts", members: "80", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&fit=crop", desc: "National champions in policy debate." },
      { title: "Coding Club", cat: "Tech", members: "200+", img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&fit=crop", desc: "Full-stack development and hackathons." },
      { title: "Green Earth", cat: "Service", members: "120", img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=800&fit=crop", desc: "Sustainability initiatives on campus." },
   ];

   const filteredClubs = activeCategory === 'All' ? clubs : clubs.filter(c => c.cat === activeCategory);

   return (
      <div className="animate-in fade-in duration-500 bg-white font-sans selection:bg-educave-200">

         {/* 1. Hero: Cinematic & Editorial */}
         <section className="relative min-h-[80vh] flex items-center bg-educave-950 text-white overflow-hidden theme-dark">
            <div className="absolute inset-0">
               <img
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2500&auto=format&fit=crop"
                  alt="Student Life"
                  className="w-full h-full object-cover opacity-30 scale-105 animate-slow-zoom"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-educave-950 via-educave-950/80 to-transparent"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-educave-950 via-transparent to-transparent"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 pt-20">
               <div className="max-w-4xl">
                  <div className="flex items-center gap-4 mb-8 animate-fade-in-up">
                     <span className="h-px w-12 bg-educave-500"></span>
                     <span className="text-educave-200 font-bold tracking-[0.2em] text-sm uppercase">Campus Life</span>
                  </div>

                  <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif font-medium leading-[0.9] tracking-tight mb-8 animate-fade-in-up delay-100">
                     Beyond <br />
                     <span className="italic text-educave-200">The Classroom.</span>
                  </h1>

                  <p className="max-w-xl text-xl text-gray-400 leading-relaxed animate-fade-in-up delay-200 font-light border-l border-white/20 pl-6 ml-2">
                     Discover a vibrant community where passion meets purpose. With over 50+ student organizations, your journey at Educave is just beginning.
                  </p>
               </div>
            </div>
         </section>

         {/* 2. Interactive Directory (Sticky FIlter) */}
         <section className="py-24 bg-stone-50" id="directory">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                  <div>
                     <h2 className="text-4xl font-serif font-medium text-educave-900 mb-4">Find Your Tribe</h2>
                     <p className="text-gray-500 text-lg">Explore organizations by category.</p>
                  </div>

                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-2">
                     {categories.map((cat) => (
                        <button
                           key={cat.name}
                           onClick={() => setActiveCategory(cat.name)}
                           className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 ${activeCategory === cat.name
                              ? 'bg-educave-900 text-white shadow-xl scale-105'
                              : 'bg-white border border-gray-200 text-gray-500 hover:border-educave-900 hover:text-educave-900'
                              }`}
                        >
                           <span className="flex items-center gap-2">
                              {cat.icon} {cat.name}
                           </span>
                        </button>
                     ))}
                  </div>
               </div>

               {/* Masonry-style Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredClubs.map((club, i) => (
                     <div
                        key={i}
                        className="group relative bg-white rounded-none md:rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
                        onClick={() => onClubClick?.(club.title)}
                     >
                        <div className="aspect-[4/3] overflow-hidden relative">
                           <div className="absolute inset-0 bg-educave-900/0 group-hover:bg-educave-900/20 z-10 transition-colors duration-500"></div>
                           <img
                              src={club.img}
                              alt={club.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[10%] group-hover:grayscale-0"
                              loading="lazy"
                           />
                           <div className="absolute top-4 left-4 z-20">
                              <span className="bg-white/95 backdrop-blur text-educave-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-sm border border-gray-100">
                                 {club.cat}
                              </span>
                           </div>
                        </div>

                        <div className="p-8 relative">
                           <div className="absolute -top-6 right-8 w-12 h-12 bg-educave-600 text-white flex items-center justify-center rounded-full shadow-lg z-20 group-hover:bg-educave-900 transition-colors duration-300">
                              <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                           </div>

                           <h3 className="text-2xl font-serif font-bold text-educave-900 mb-3 group-hover:text-educave-700 transition-colors">
                              {club.title}
                           </h3>
                           <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                              {club.desc}
                           </p>

                           <div className="flex items-center gap-4 pt-6 border-t border-gray-100 text-xs font-bold uppercase tracking-widest text-gray-400">
                              <span className="flex items-center gap-2">
                                 <Users size={14} /> {club.members}
                              </span>
                              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                              <span>Est. 2018</span>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 3. Feature: Magazine Layout */}
         <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                  {/* Left: Content */}
                  <div className="order-2 lg:order-1">
                     <div className="flex items-center gap-4 mb-6">
                        <span className="text-educave-600 font-bold tracking-widest text-xs uppercase">Spotlight</span>
                        <span className="h-px flex-1 bg-gray-100"></span>
                     </div>

                     <h2 className="text-5xl md:text-7xl font-serif font-medium text-educave-900 mb-8 leading-none">
                        The Debate <br />
                        <span className="italic text-gray-400">Union.</span>
                     </h2>

                     <div className="prose prose-lg text-gray-500 mb-8">
                        <p>
                           "We don't just argue; we construct the future." Fresh off their victory at the National Championships, the Educave Debate Union is creating a space for civil discourse.
                        </p>
                     </div>

                     <div className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl border border-stone-100">
                        <img
                           src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&fit=crop"
                           className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                           alt="President"
                           loading="lazy"
                        />
                        <div>
                           <p className="font-serif font-bold text-educave-900 text-lg leading-tight">Sarah Jenkins</p>
                           <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">President, Class of '25</p>
                        </div>
                        <div className="ml-auto">
                           <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-educave-900 hover:text-white hover:border-educave-900 transition-all">
                              <ArrowRight size={16} />
                           </button>
                        </div>
                     </div>
                  </div>

                  {/* Right: Abstract Image Composite */}
                  <div className="order-1 lg:order-2 relative">
                     <div className="relative z-10 rounded-none md:rounded-br-[100px] overflow-hidden shadow-2xl">
                        <img
                           src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&fit=crop"
                           className="w-full h-auto aspect-[4/5] object-cover"
                           alt="Debate Team"
                           loading="lazy"
                        />

                        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                           <div className="flex items-center gap-1 text-yellow-400 mb-2">
                              {[1, 2, 3, 4, 5].map(s => <Star key={s} fill="currentColor" size={14} />)}
                           </div>
                           <p className="text-white font-bold font-serif text-2xl">Ranked #1 in State</p>
                        </div>
                     </div>

                     {/* Decorative Elements */}
                     <div className="absolute -top-8 -right-8 w-64 h-64 bg-educave-50 rounded-full -z-10"></div>
                     <div className="absolute bottom-12 -left-12 w-24 h-24 bg-educave-100 rounded-full -z-10"></div>
                  </div>
               </div>
            </div>
         </section>

         {/* 4. Stats: Visual Band */}
         <section className="bg-educave-900 text-white py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-educave-800/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
                  <div className="p-8 text-center group">
                     <div className="text-6xl lg:text-7xl font-serif font-bold mb-2 group-hover:scale-110 transition-transform duration-500">92%</div>
                     <p className="text-educave-300 text-sm font-bold uppercase tracking-widest">Student Participation</p>
                  </div>
                  <div className="p-8 text-center group">
                     <div className="text-6xl lg:text-7xl font-serif font-bold mb-2 group-hover:scale-110 transition-transform duration-500">25k</div>
                     <p className="text-educave-300 text-sm font-bold uppercase tracking-widest">Service Hours</p>
                  </div>
                  <div className="p-8 text-center group">
                     <div className="text-6xl lg:text-7xl font-serif font-bold mb-2 group-hover:scale-110 transition-transform duration-500">500+</div>
                     <p className="text-educave-300 text-sm font-bold uppercase tracking-widest">Annual Events</p>
                  </div>
               </div>
            </div>
         </section>

         <AdmissionForm />
      </div>
   );
};
