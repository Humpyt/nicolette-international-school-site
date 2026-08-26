
import React from 'react';
import { ArrowRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const Academics: React.FC = () => {
   const navigate = useNavigate();
   const onProgramClick = (id: string) => navigate(`/program/${id}`);
   const departments = [
      { id: 'play-group', title: "Play Group", desc: "Ages 2–2.9. Play-based nurturing aligned with the Cambridge Early Years curriculum.", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=900&auto=format&fit=crop" },
      { id: 'nursery', title: "Nursery", desc: "Ages 3–4. Cambridge-structured activities develop phonics, numeracy, and creativity.", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=900&auto=format&fit=crop" },
      { id: 'kindergarten', title: "Kindergarten", desc: "Ages 4–5. Guided exploration and skill-building prepare learners for primary.", img: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=900&auto=format&fit=crop" },
      { id: 'lower-primary', title: "Lower Primary", desc: "Ages 5–9. Core literacy, numeracy, and scientific inquiry with growing independence.", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=900&auto=format&fit=crop" }
   ];

   return (
      <section className="py-32 lg:py-40 bg-white overflow-hidden relative">
         {/* Decorative Background Element */}
         <div className="absolute top-0 right-0 w-1/3 h-full bg-educave-50 -skew-x-12 opacity-50 -z-10 translate-x-20"></div>

         <div className="container mx-auto px-4 md:px-8 lg:px-16 mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 scroll-fade-up">
               <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-4">
                     <span className="w-8 h-0.5 bg-educave-800"></span>
                     <span className="text-xs font-bold tracking-widest text-educave-800 uppercase">Our Classes</span>
                  </div>
                  <h2 className="text-5xl md:text-6xl font-serif font-bold text-educave-900 leading-tight">
                     Age 2 to <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-educave-900 to-educave-700">Age 9.</span>
                  </h2>
               </div>
               <p className="text-gray-500 max-w-xs text-sm leading-relaxed hidden md:block">
                  Four gentle stages — each aligned with the Cambridge Early Years and Primary frameworks.
               </p>
            </div>
         </div>

         {/* Expanding Interactive Grid - Home Style 2 Design */}
         <div className="w-full h-[600px] flex flex-col md:flex-row overflow-hidden border-t border-b border-gray-100 scroll-fade-up delay-200">
            {departments.map((dept, i) => (
               <div
                  key={dept.id}
                  onClick={() => onProgramClick?.(dept.id)}
                  className="group relative flex-1 hover:flex-[3] transition-all duration-700 ease-in-out border-r border-gray-100 overflow-hidden cursor-pointer"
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
                        <span className="md:hidden text-2xl font-serif font-bold text-white">0{i + 1}</span>
                     </div>

                     {/* Expanded State Content */}
                     <div className="opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                        <span className="text-4xl font-serif font-bold text-white/20 mb-2 block">0{i + 1}</span>
                        <h3 className="text-3xl font-serif font-bold text-white mb-4 leading-none">{dept.title}</h3>
                        <p className="text-gray-300 mb-6 max-w-sm leading-relaxed text-sm md:text-base hidden md:block">{dept.desc}</p>
                        <button
                           onClick={(e) => { e.stopPropagation(); onProgramClick?.(dept.id); }}
                           className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-600 hover:text-white transition-colors"
                        >
                           View Programs <ArrowRight size={14} />
                        </button>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </section>
   );
};
