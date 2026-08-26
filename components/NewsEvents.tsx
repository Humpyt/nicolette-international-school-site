import React from 'react';
import { ArrowRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const NewsEvents: React.FC = () => {
   const navigate = useNavigate();
   const onNavigate = (page: string) => navigate(`/${page}`);
   return (
      <section className="py-24 lg:py-32 bg-educave-50">
         <div className="container mx-auto px-4 md:px-8 lg:px-16">
            <div className="flex justify-between items-end mb-16 scroll-fade-up">
               <div>
                  <span className="text-xs font-bold tracking-widest text-educave-800 uppercase mb-2 block">School News</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900">Latest <span className="italic text-gray-400">Happenings</span></h2>
               </div>
                <button
                   onClick={() => onNavigate?.('admissions')}
                   className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-educave-800 transition-colors"
                >
                   Join Our Community <ArrowRight size={14} />
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* Large Featured Item */}
               <div
                  onClick={() => onNavigate?.('admissions')}
                  className="lg:col-span-2 group cursor-pointer relative overflow-hidden rounded-xl h-[500px] scroll-reveal-image"
               >
                  <img
                     src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1600&auto=format&fit=crop"
                     alt="Nicolette featured story"
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-10 w-full scroll-fade-up delay-200">
                     <span className="bg-gold text-educave-950 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm mb-4 inline-block">Featured</span>
                     <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 leading-tight">Cultural Day: A Vibrant Showcase of Heritage & Diversity</h3>
                     <p className="text-gray-300 line-clamp-2 max-w-xl mb-6">Our annual cultural gala celebrates the backgrounds of our diverse student body — instilling a strong, secure sense of identity in every child.</p>
                     <div className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest">
                        Read Story <ArrowRight size={14} />
                     </div>
                  </div>
               </div>

               {/* Side Stack */}
               <div className="flex flex-col gap-6">
                  {[
                     { id: 4, title: "Digital Literacy Comes to Little Classes", date: "ICT", cat: "Learning", img: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=400&auto=format&fit=crop" },
                     { id: 2, title: "French Joins Our Language Programme", date: "Languages", cat: "Curriculum", img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=400&auto=format&fit=crop" },
                     { id: 3, title: "Enrolment Open for Play Group", date: "Admissions", cat: "Join Us", img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=400&auto=format&fit=crop" }
                  ].map((item, i) => (
                     <div
                        key={item.id}
                         onClick={() => onNavigate?.('contact')}
                        className="flex gap-4 group cursor-pointer bg-white p-4 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow h-full scroll-fade-up"
                        style={{ transitionDelay: `${(i + 1) * 150}ms` }}
                     >
                        <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                           <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex flex-col justify-center">
                           <div className="flex items-center gap-2 mb-2">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-educave-800">{item.cat}</span>
                              <span className="text-[10px] text-gray-400">• {item.date}</span>
                           </div>
                           <h4 className="font-serif font-bold text-educave-900 leading-tight group-hover:text-educave-800 transition-colors">{item.title}</h4>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
};

