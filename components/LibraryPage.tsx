import React from 'react';
import { Database, Coffee, ArrowRight, Laptop, Users, Headphones, Clock, MapPin, ExternalLink, Download } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { Breadcrumbs } from './Breadcrumbs';
import { SafeImage } from './SafeImage';

import { useNavigate } from 'react-router-dom';

export const LibraryPage: React.FC = () => {
   const navigate = useNavigate();
   const onApply = () => navigate('/apply');
   const onNavigate = (page: string) => navigate(`/${page}`);


   const spaces = [
      {
         title: "Quiet Zone",
         tag: "Focus",
         desc: "Individual pods with noise-canceling acoustics and adjustable lighting for deep academic work.",
         icon: <Headphones size={20} />,
         img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200",
         occupancy: "45%"
      },
      {
         title: "Group Hub",
         tag: "Collaborate",
         desc: "Dynamic spaces equipped with 4K displays, whiteboards, and modular seating for team projects.",
         icon: <Users size={20} />,
         img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200",
         occupancy: "82%"
      },
      {
         title: "The Social Corner",
         tag: "Network",
         desc: "A relaxed atmosphere with freshly brewed coffee, comfortable lounge seating, and casual reading.",
         icon: <Coffee size={20} />,
         img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200",
         occupancy: "95%"
      }
   ];

   return (
      <div className="animate-in fade-in duration-700 bg-white font-sans text-gray-800 selection:bg-educave-100 overflow-x-hidden">

         {/* 1. Hero: The Knowledge Commons */}
         <section className="relative min-h-[60vh] flex items-center overflow-hidden py-20">
            {/* Background Layer */}
            <div className="absolute inset-0">
               <img
                  src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2500"
                  alt="Classic Bookshelf"
                  className="w-full h-full object-cover scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
               {/* Subtle bottom fade to white */}
               <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent opacity-40"></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="max-w-4xl">
                  <div className="flex items-center gap-4 mb-8">
                     <div className="w-12 h-px bg-educave-400"></div>
                     <span className="text-xs font-bold uppercase tracking-[0.3em] text-educave-300">Intellectual Center</span>
                  </div>

                  <h1 className="text-7xl md:text-9xl font-serif font-bold text-white leading-[0.85] mb-8 tracking-tight">
                     The<br />
                     Knowledge<br />
                     <span className="text-educave-300 italic opacity-90 drop-shadow-sm">Commons.</span>
                  </h1>

                  <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                     <p className="text-xl md:text-2xl text-gray-300 max-w-xl font-light leading-relaxed border-l-2 border-educave-600 pl-6">
                        An integrated ecosystem of physical architecture and digital intelligence, designed for the modern scholar.
                     </p>
                  </div>
               </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 right-12 z-20 text-white/40 hidden lg:block animate-bounce">
               <div className="flex flex-col items-center gap-2">
                  <span className="text-[10px] uppercase tracking-widest vertical-rl">Scroll to Explore</span>
                  <div className="w-px h-12 bg-white/20"></div>
               </div>
            </div>
         </section>

         {/* Breadcrumbs - Integrated */}
         <div className="container mx-auto px-4 md:px-8 lg:px-16 relative py-10 z-30">
            <div className="bg-white inline-block px-6 py-3 rounded-lg shadow-xl border border-gray-100">
               <Breadcrumbs
                  items={[{ label: 'Academics', key: 'programs' }, { label: 'Library Services', active: true }]}
               />
            </div>
         </div>



         {/* 3. Find Your Spot (Environment) */}
         <section className="py-24 container mx-auto px-4 md:px-8 lg:px-16">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
               <div className="max-w-xl">
                  <span className="text-educave-600 font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block">Environment</span>
                  <h2 className="text-5xl md:text-6xl font-serif font-bold text-educave-900 mb-4 tracking-tight">Find Your Spot</h2>
                  <p className="text-stone-500 text-lg font-light leading-relaxed font-serif italic">Curated zones designed to support your physiological and cognitive needs.</p>
               </div>
               <button
                  onClick={() => onNavigate?.('contact')}
                  className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-educave-950 border-b-2 border-educave-950 pb-2 transition-all hover:text-educave-600 hover:border-educave-600"
               >
                  Check Real-time Occupancy
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               {spaces.map((space, idx) => (
                  <div key={space.title} className="group relative flex flex-col h-full animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
                     <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-8 shadow-2xl transition-all duration-700 group-hover:-translate-y-2 group-hover:shadow-educave-900/10">
                        <img
                           src={space.img}
                           alt={space.title}
                           className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-educave-950/80 via-transparent to-transparent"></div>

                        {/* Occupancy Indicator */}
                        <div className="absolute top-6 left-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                           <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full animate-pulse ${parseInt(space.occupancy) > 80 ? 'bg-red-400' : 'bg-green-400'}`}></div>
                              <span className="text-[10px] font-bold text-white tracking-widest uppercase">{space.occupancy} Full</span>
                           </div>
                        </div>

                        {/* Zone Tag */}
                        <div className="absolute bottom-10 left-10">
                           <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-educave-950 shadow-xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                              {space.icon}
                           </div>
                        </div>
                     </div>

                     <div className="px-2">
                        <span className="text-educave-600 font-bold text-[10px] uppercase tracking-widest mb-2 block">{space.tag}</span>
                        <h3 className="text-3xl font-serif font-bold text-educave-950 mb-4 transition-colors group-hover:text-educave-800">{space.title}</h3>
                        <p className="text-stone-500 text-sm leading-relaxed mb-6 lg:max-w-xs">{space.desc}</p>
                        <button
                           onClick={() => onApply?.()}
                           className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-educave-950 group-hover:gap-4 transition-all"
                        >
                           Book Station <ArrowRight size={16} />
                        </button>
                     </div>
                  </div>
               ))}
            </div>
         </section>

         {/* 4. Digital Core: Global Access */}
         <section className="py-32 bg-stone-50">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <div className="relative">
                     <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl z-10 border-[12px] border-white ring-1 ring-black/5">
                        <img
                           src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200"
                           alt="Digital Library"
                           className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-educave-950/20 mix-blend-multiply"></div>
                     </div>
                     {/* Decorative Elements */}
                     <div className="absolute -top-10 -left-10 w-48 h-48 bg-educave-100 rounded-full -z-10 blur-3xl opacity-50"></div>
                     <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-stone-200 rounded-full -z-10 blur-3xl opacity-50"></div>

                     {/* Stat Overlay */}
                     <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-2xl border border-stone-100 z-20 animate-bounce-slow">
                        <div className="text-center">
                           <p className="text-4xl font-serif font-bold text-educave-900 mb-1">2.4M</p>
                           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Digital Licenses</p>
                        </div>
                     </div>
                  </div>

                  <div>
                     <span className="text-educave-600 font-bold tracking-[0.2em] text-[10px] uppercase mb-6 block">Infrastructure</span>
                     <h2 className="text-5xl md:text-6xl font-serif font-bold text-educave-900 mb-8 leading-[1.1]">The Digital <br /><span className="text-educave-600 italic">Core.</span></h2>
                     <p className="text-lg text-stone-600 leading-relaxed mb-10 font-light">
                        Our cloud-integrated library ensures that geographical constraints never limit your intellectual inquiry. Access premium databases from anywhere in the world, 24/7.
                     </p>

                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                        {[
                           { title: "VPN Access", desc: "Secure remote connection to on-campus journals.", icon: <ExternalLink size={18} /> },
                           { title: "Mobile App", desc: "Manage checkouts and holds from your phone.", icon: <Laptop size={18} /> },
                           { title: "24/7 Support", desc: "Live chat with academic research experts.", icon: <Users size={18} /> },
                           { title: "Cloud Storage", desc: "Unlimited research archival for all students.", icon: <Database size={18} /> }
                        ].map((item, i) => (
                           <div key={i} className="flex gap-4 group/item cursor-pointer">
                              <div className="shrink-0 w-10 h-10 bg-white border border-stone-200 rounded-xl flex items-center justify-center text-educave-900 group-hover/item:bg-educave-950 group-hover/item:text-white transition-all duration-300">
                                 {item.icon}
                              </div>
                              <div>
                                 <p className="font-bold text-educave-950 text-sm mb-1">{item.title}</p>
                                 <p className="text-xs text-stone-500">{item.desc}</p>
                              </div>
                           </div>
                        ))}
                     </div>

                     <button
                        onClick={() => onNavigate?.('library-databases')}
                        className="px-10 py-5 bg-educave-950 text-white text-xs font-bold uppercase tracking-[0.2em] rounded-2xl hover:bg-educave-800 transition-all shadow-xl shadow-educave-950/20 active:scale-95"
                     >
                        Enter Library Databases
                     </button>
                  </div>
               </div>
            </div>
         </section>

         {/* 5. Special Collections (Archives) */}
         <section className="py-32 bg-white container mx-auto px-4 md:px-8 lg:px-16">
            <div className="bg-educave-950 rounded-[3rem] overflow-hidden p-10 md:p-20 relative">
               {/* Pattern Overlay */}
               <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent"></div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                  <div className="text-white">
                     <span className="text-educave-400 font-bold tracking-[0.2em] text-[10px] uppercase mb-8 block">Preservation</span>
                     <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">Archives & <br /><span className="text-educave-400 italic">Rare Editions.</span></h2>
                     <p className="text-educave-100/70 text-lg font-light leading-relaxed mb-12">
                        Delve into history with our curated collection of 15th-century manuscripts, original blueprints of the university, and high-resolution digital maps.
                     </p>

                     <div className="space-y-6 mb-12">
                        {[
                           "Hamilton Manuscript Collection (1420)",
                           "Post-Industrial Design Archive",
                           "Oral History of Civil Rights Project",
                           "Digital Cartography Archives"
                        ].map((item, i) => (
                           <button
                              key={i}
                              onClick={() => onNavigate?.('archives')}
                              className="w-full flex items-center justify-between group/archive py-4 border-b border-white/10 hover:border-educave-400 transition-all text-left"
                           >
                              <span className="text-sm font-medium text-educave-50 group-hover/archive:translate-x-2 transition-transform">{item}</span>
                              <ArrowRight size={18} className="text-educave-400 opacity-0 group-hover/archive:opacity-100 group-hover/archive:translate-x-1 transition-all" />
                           </button>
                        ))}
                     </div>

                     <button
                        onClick={() => onNavigate?.('archives')}
                        className="group flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-educave-400 hover:text-white transition-colors"
                     >
                        Request Archive Access <ExternalLink size={14} className="group-hover:rotate-45 transition-transform" />
                     </button>
                  </div>

                  <div className="relative hidden lg:block">
                     <div className="grid grid-cols-2 gap-6 h-full">
                        <div className="pt-20">
                           <div className="aspect-[3/4] rounded-3xl overflow-hidden border-2 border-white/10 shadow-3xl">
                              <SafeImage src="https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=800" className="w-full h-full object-cover sepia-[40%] contrast-110" alt="Old Manuscript" />
                           </div>
                        </div>
                        <div>
                           <div className="aspect-[3/4] rounded-3xl overflow-hidden border-2 border-white/10 shadow-3xl">
                              <SafeImage src="https://images.unsplash.com/photo-1513001900722-370f803f498d?q=80&w=800" className="w-full h-full object-cover grayscale brightness-90" alt="Rare Book" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 6. Contact & Access Strip */}
         <section className="py-20 border-t border-stone-100">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-educave-900 shrink-0">
                        <Clock size={28} />
                     </div>
                     <div>
                        <h4 className="text-xl font-serif font-bold text-educave-950 mb-1">Open 24/7</h4>
                        <p className="text-sm text-stone-500">Access keycard required after 10:00 PM</p>
                     </div>
                  </div>

                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-educave-900 shrink-0">
                        <MapPin size={28} />
                     </div>
                     <div>
                        <h4 className="text-xl font-serif font-bold text-educave-950 mb-1">Central Building</h4>
                        <p className="text-sm text-stone-500">Academic Square, 2nd & 3rd Floor</p>
                     </div>
                  </div>

                  <div className="flex gap-4">
                     <button className="px-6 py-3 border-2 border-stone-100 rounded-xl text-xs font-bold uppercase tracking-widest hover:border-educave-900 hover:text-educave-900 transition-all flex items-center gap-2">
                        <Download size={14} /> Floor Map (PDF)
                     </button>
                     <button onClick={() => onNavigate?.('contact')} className="px-6 py-3 bg-stone-100 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-stone-200 transition-all">
                        Talk to a Librarian
                     </button>
                  </div>
               </div>
            </div>
         </section>

         <AdmissionForm />
      </div>
   );
};
