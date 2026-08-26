import { useNavigate } from 'react-router-dom';
import { ArrowRight, Target, Shield, Zap } from 'lucide-react';

export const AboutPage2: React.FC = () => {
   const navigate = useNavigate();
   const onNavigate = (page: string) => navigate(`/${page}`);


   const timeline = [
      { year: "1954", title: "The Genesis", desc: "Founded in a repurposed industrial loft in Brooklyn, challenging the ivy league status quo." },
      { year: "1982", title: "The Expansion", desc: "Breaking ground on the Arts Wing, a controversial architectural marvel of its time." },
      { year: "2001", title: "The Digital Shift", desc: "First university to integrate coding as a mandatory core requirement for all majors." },
      { year: "2024", title: "The New Era", desc: "Launching the 'Educave Horizon' initiative, redefining global education." }
   ];

   return (
      <div className="font-sans selection:bg-educave-500 selection:text-white bg-educave-950 text-white overflow-hidden">

         {/* Hero */}
         <section className="relative h-[45vh] min-h-[400px] bg-educave-900 text-white overflow-hidden">
            <div className="absolute inset-0">
               <img
                  src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=1000&auto=format&fit=crop"
                  alt="History"
                  className="w-full h-full object-cover opacity-20 scroll-scale-in"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-educave-900 via-educave-900/80 to-transparent"></div>
               {/* Abstract Pattern */}
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 h-full flex flex-col justify-center">
               <div className="flex items-center gap-3 mb-6 scroll-fade-up">
                  <span className="w-12 h-0.5 bg-educave-700"></span>
                  <span className="text-xs font-bold tracking-[0.2em] text-educave-300 uppercase">
                     Story of the Unorthodox
                  </span>
               </div>
               <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 scroll-fade-up delay-100">
                  The <span className="text-educave-300 italic">Origin</span>
               </h1>
               <p className="max-w-xl text-lg text-gray-300 leading-relaxed scroll-fade-up delay-200">
                  Educave was born from a refusal to accept the status quo. We believed that education should not be a privilege guarded by gates, but a force unleashed upon the world.
               </p>
            </div>
         </section>

         {/* 2. MANIFESTO: Scrolling Marquee & Editorial Text */}
         <section className="bg-white text-educave-900 py-24 border-t border-black overflow-hidden relative">
            {/* Marquee */}
            <div className="absolute top-10 left-0 w-full overflow-hidden whitespace-nowrap opacity-5 pointer-events-none">
               <h2 className="text-[10rem] font-black uppercase tracking-tighter animate-marquee">
                  Knowledge is Power • Truth is Absolute • Character is Destiny •
               </h2>
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10 pt-20">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-4">
                     <span className="block w-12 h-12 bg-educave-950 text-white flex items-center justify-center text-xl font-bold mb-6">01</span>
                     <h3 className="text-4xl font-serif font-bold leading-tight">
                        We are not here to replicate the past. We are here to <span className="italic text-educave-900">rewrite</span> it.
                     </h3>
                  </div>
                  <div className="lg:col-span-8 columns-1 md:columns-2 gap-12 space-y-12">
                     <p className="text-lg leading-relaxed text-gray-800">
                        <span className="text-5xl float-left mr-4 mt-[-10px] font-serif font-bold">E</span>ducave was born from a refusal to accept the status quo. In 1954, while others were building ivory towers, we were laying foundations in the streets. We believed that education should not be a privilege guarded by gates, but a force unleashed upon the world.
                     </p>
                     <p className="text-lg leading-relaxed text-gray-600">
                        Today, that spirit of rebellion remains our core operating system. We don't just teach history; we challenge students to make it. Our curriculum is a living, breathing entity that evolves with the pulse of the planet.
                     </p>
                  </div>
               </div>
            </div>
         </section>

         {/* 3. THE CODE: Bento Grid Layout */}
         <section className="bg-educave-950 py-32 relative">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex justify-between items-end mb-16">
                  <h2 className="text-6xl md:text-8xl font-serif font-bold text-white">The <span className="text-gray-600 italic">Code.</span></h2>
                  <ArrowRight className="text-white w-12 h-12 -rotate-45" />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 grid-rows-2 gap-4 h-auto lg:h-[800px]">
                  {/* Card 1: Large Image */}
                  <div className="md:col-span-2 lg:col-span-2 row-span-2 relative group overflow-hidden rounded-sm border border-white/10">
                     <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&fit=crop" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" alt="Community" loading="lazy" decoding="async" />
                     <div className="absolute inset-0 bg-educave-950/40 group-hover:bg-transparent transition-colors"></div>
                     <div className="absolute bottom-8 left-8 max-w-md">
                        <h3 className="text-4xl font-serif font-bold text-white mb-4">Community</h3>
                        <p className="text-gray-300 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0 leading-relaxed">
                           A sanctuary for the outliers. Here, we don't just coexist; we collide, creating sparks that ignite revolutions.
                        </p>
                     </div>
                  </div>

                  {/* Card 2: Dark Solid */}
                  <div className="bg-educave-900 p-8 flex flex-col justify-between group hover:bg-educave-800 transition-colors rounded-sm border border-white/10">
                     <Target size={40} className="text-white mb-4" />
                     <div>
                        <h3 className="text-2xl font-bold mb-4">Precision</h3>
                        <p className="text-white/70 text-sm leading-relaxed">
                           We reject the "good enough." We pursue the absolute. Every theorem, every line of code, every brushstroke is a testament to mastery.
                        </p>
                     </div>
                  </div>

                  {/* Card 3: Light/White */}
                  <div className="bg-white text-educave-900 p-8 flex flex-col justify-between group hover:bg-gray-200 transition-colors rounded-sm">
                     <Zap size={40} className="text-educave-900 mb-4" />
                     <div>
                        <h3 className="text-2xl font-bold mb-4">Impact</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                           Theory is the map; action is the terrain. We forge leaders who don't just understand the world, but have the courage to reshape it.
                        </p>
                     </div>
                  </div>

                  {/* Card 4: Outlined */}
                  <div className="md:col-span-2 lg:col-span-2 border border-white/20 p-12 flex flex-col justify-center items-center text-center group hover:border-white transition-colors rounded-sm">
                     <Shield size={60} className="text-white mb-6 group-hover:scale-110 transition-transform duration-500" />
                     <h3 className="text-4xl font-serif font-bold mb-6">Integrity</h3>
                     <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
                        "Truth is not negotiable. In an era of shifting sands, we stand as the bedrock of unwavering principle."
                     </p>
                  </div>
               </div>
            </div>
         </section>

         {/* 3.5. THE DISCOURSE: Long Form Text */}
         <section className="bg-white text-educave-900 py-32 border-t border-black">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="max-w-4xl mx-auto">
                  <div className="flex items-center gap-4 mb-12">
                     <span className="w-12 h-px bg-educave-950"></span>
                     <span className="text-sm font-bold uppercase tracking-widest">The Discourse</span>
                  </div>

                  <h2 className="text-5xl md:text-7xl font-serif font-bold mb-16 leading-tight">
                     Education is not just about filling a bucket, but <span className="italic text-educave-900">lighting a fire.</span>
                  </h2>

                  <div className="prose prose-lg md:prose-xl prose-headings:font-serif prose-headings:font-bold text-gray-600 leading-relaxed space-y-8">
                     <p>
                        <span className="text-6xl float-left mr-4 mt-[-10px] font-serif font-bold text-educave-900">W</span>e believe that true learning happens at the edges of comfort. It requires a willingness to dismantle long-held beliefs and reconstruct them with stronger evidence. Our pedagogy is designed to provoke, challenge, and inspire.
                     </p>
                     <p>
                        In an age of information abundance, wisdom is the scarcest resource. We don't just teach students how to find answers; we teach them how to ask better questions. The ability to navigate ambiguity, to synthesize disparate ideas, and to communicate with clarity—these are the currencies of the future.
                     </p>

                     <blockquote className="border-l-4 border-educave-900 pl-8 py-4 my-12 italic text-2xl text-educave-900 font-serif">
                        "The function of education is to teach one to think intensively and to think critically. Intelligence plus character—that is the goal of true education."
                     </blockquote>

                     <p>
                        Our campus is a microcosm of the world we want to build: diverse, inclusive, and relentlessly innovative. Here, a poet debates a physicist, a designer collaborates with a data scientist, and an entrepreneur finds common ground with a philosopher. It is in these intersections that magic happens.
                     </p>
                     <p>
                        We invite you to step into this arena. Not as a passive observer, but as an active participant in the great conversation of our time. Bring your doubts, your dreams, and your defiance. We have a place for them all.
                     </p>
                  </div>
               </div>
            </div>
         </section>

         {/* 4. TIMELINE: Vertical Parallax */}
         <section className="bg-white text-educave-900 py-32 overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-4 sticky top-32 h-fit">
                     <h2 className="text-6xl font-serif font-bold mb-8">Time<br />line.</h2>
                     <p className="text-gray-500 text-lg">Tracing the arc of our evolution from a bold idea to a global institution.</p>
                  </div>

                  <div className="lg:col-span-8 border-l border-black/10 pl-20 md:pl-16 space-y-24 pt-32 lg:pt-0">
                     {timeline.map((item, i) => (
                        <div key={i} className="group relative">
                           <span className="absolute -left-[5.5rem] md:-left-[4.5rem] top-2 w-4 h-4 rounded-full bg-educave-950 border-4 border-white group-hover:scale-150 transition-transform duration-300 z-10"></span>
                           <span className="text-6xl md:text-8xl font-black text-gray-100 absolute -top-8 -left-12 md:-top-12 md:-left-4 -z-10 group-hover:text-educave-50/50 transition-colors duration-500">{item.year}</span>
                           <div className="relative z-10">
                              <span className="text-educave-900 font-bold tracking-widest text-sm uppercase mb-2 block">{item.year}</span>
                              <h3 className="text-4xl font-serif font-bold mb-4 group-hover:translate-x-4 transition-transform duration-500">{item.title}</h3>
                              <p className="text-gray-600 text-xl leading-relaxed max-w-lg">{item.desc}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </section>

         {/* 5. LEADERSHIP: The Architects (Step Shape) */}
         <section className="bg-educave-950 py-32 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="text-center mb-20">
                  <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">The Architects</h2>
                  <div className="w-24 h-1 bg-educave-500 mx-auto"></div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                     { name: "Dr. Eleanor Vance", role: "President", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&fit=crop" },
                     { name: "Marcus Thorne", role: "Dean of Arts", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&fit=crop" },
                     { name: "Sarah Jenkins", role: "Dean of Science", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&fit=crop" },
                     { name: "David Kim", role: "Head of Innovation", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&fit=crop" }
                  ].map((person, i) => (
                     <div key={i} className="group relative">
                        {/* Custom Shape Container */}
                        <div className="relative aspect-[3/4] mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                           <div className="absolute inset-0 border border-white/20 translate-x-2 translate-y-2"
                              style={{ clipPath: 'polygon(20% 0%, 100% 0, 100% 85%, 80% 100%, 0 100%, 0% 15%)' }}></div>
                           <div className="absolute inset-0 overflow-hidden bg-educave-900"
                              style={{ clipPath: 'polygon(20% 0%, 100% 0, 100% 85%, 80% 100%, 0 100%, 0% 15%)' }}>
                              <img src={person.img} alt={person.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" loading="lazy" decoding="async" />
                              <div className="absolute inset-0 bg-educave-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-multiply"></div>
                           </div>
                        </div>
                        <div className="text-center">
                           <h3 className="text-xl font-bold text-white group-hover:text-educave-500 transition-colors">{person.name}</h3>
                           <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{person.role}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 6. CTA: The Void */}
         <section className="relative py-40 flex items-center justify-center overflow-hidden bg-white text-educave-900">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-400 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
               <p className="text-sm font-bold uppercase tracking-[0.3em] mb-6 text-educave-900">The Next Chapter</p>
               <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-10 leading-none hover:scale-105 transition-transform duration-700 cursor-default">
                  JOIN THE <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-900 to-black">VANGUARD</span>
               </h2>
               <button
                  onClick={() => onNavigate?.('apply')}
                  className="group relative px-12 py-6 bg-educave-950 text-white font-bold uppercase tracking-widest overflow-hidden"
               >
                  <span className="relative z-10 group-hover:text-educave-900 transition-colors duration-300">Start Application</span>
                  <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
               </button>
            </div>
         </section>

      </div>
   );
};
