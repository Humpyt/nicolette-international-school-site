import React from 'react';
import { Target, Eye, Quote, ShieldCheck, TreePalm } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { Breadcrumbs } from './Breadcrumbs';
import { SafeImage } from './SafeImage';


export const AboutPage: React.FC = () => {
   return (
      <div className="animate-in fade-in duration-700 bg-white">

         {/* 1. HERO SECTION */}
         <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden bg-educave-950">
            <div className="absolute inset-0">
               <SafeImage
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2200&auto=format&fit=crop"
                  className="w-full h-full object-cover opacity-25"
                  alt="Nicolette International School campus"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-educave-950 via-educave-950/80 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="max-w-4xl">
                  <div className="inline-flex items-center gap-3 mb-8 scroll-fade-up">
                     <span className="w-12 h-px bg-gold"></span>
                     <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold">About Us</span>
                  </div>
                  <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-[0.9] mb-12 tracking-tighter">
                     Creatively Nurturing.<br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-300 via-white to-gold italic">Wholly Educating.</span>
                  </h1>
                  <p className="text-xl text-educave-200/60 max-w-2xl font-serif italic leading-relaxed scroll-fade-up delay-100">
                     We recognise the environment as a valuable teacher — encouraging students to learn and grow from their surroundings.
                  </p>
               </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute bottom-0 right-0 p-16 hidden lg:block scroll-fade-up">
               <div className="relative w-48 h-48 border border-white/10 rounded-full flex items-center justify-center animate-spin-slow">
                  <div className="absolute inset-0 flex items-center justify-center">
                     <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em] whitespace-nowrap">Nurture • Explore • Grow • Nicolette • </span>
                  </div>
                  <TreePalm className="text-gold" size={32} />
               </div>
            </div>
         </section>

         {/* Breadcrumbs - Minimalist Strip */}
         <div className="bg-white border-b border-gray-100 py-4">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <Breadcrumbs
                  items={[{ label: 'About Nicolette', active: true }]}
               />
            </div>
         </div>

         {/* 2. WHO WE ARE */}
         <section className="py-24 lg:py-40 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">

                  {/* Left: Dramatic Image Composition */}
                  <div className="lg:col-span-5 relative scroll-fade-up">
                     <div className="aspect-[3/4] overflow-hidden rounded-sm bg-neutral-100">
                        <SafeImage
                           src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=900&auto=format&fit=crop"
                           className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                           alt="Nicolette student"
                        />
                     </div>
                     <div className="absolute -bottom-12 -right-12 w-2/3 aspect-square overflow-hidden border-[12px] border-white shadow-2xl rounded-sm hidden md:block">
                        <SafeImage
                           src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop"
                           className="w-full h-full object-cover"
                           alt="Nicolette students"
                        />
                     </div>
                  </div>

                  {/* Right: Narrative Content */}
                  <div className="lg:col-span-7 pt-12 lg:pt-0">
                     <div className="flex items-center gap-4 mb-8">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-educave-800">Who We Are</span>
                        <div className="h-px flex-1 bg-gray-100"></div>
                     </div>
                     <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-educave-950 mb-10 leading-tight">
                        Holistic knowledge, life skills, and <span className="italic text-educave-800">individuality</span> — nurtured.
                     </h2>
                     <div className="space-y-8 text-lg text-gray-500 font-serif italic leading-relaxed">
                        <p>
                           <span className="text-6xl float-left mr-4 mt-1 font-serif font-bold text-educave-900 leading-[0.5]">N</span>icolette International School takes pride in providing comprehensive education that begins with specialised classes tailored for young children. We blend the globally recognised Cambridge curriculum with Uganda's educational framework for holistic integrated learning.
                        </p>
                        <p>
                          Our comprehensive approach extends beyond academics to social, emotional, and physical well-being — empowering students to become compassionate, curious, and well-rounded individuals prepared for success.
                        </p>
                     </div>

                     {/* Stats Grid - Minimalist */}
                     <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 mt-16 pt-12 border-t border-gray-100">
                        <div>
                           <p className="text-4xl font-serif font-bold text-educave-900 mb-1">8</p><p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Avg Class Size</p>
                        </div>
                        <div>
                           <p className="text-4xl font-serif font-bold text-educave-900 mb-1">65</p><p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pupils · One Big Family</p>
                        </div>
                        <div className="col-span-2 lg:col-span-1">
                           <p className="text-4xl font-serif font-bold text-educave-900 mb-1">2–9</p><p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Ages · Four Stages</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 3. CORE PILLARS: Dark Immersive Grid */}
         <section className="bg-educave-950 py-32 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
               <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="text-center mb-24 scroll-fade-up">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Built Upon <span className="italic text-gold">Approaches</span></h2>
                  <p className="text-educave-200/50 max-w-xl mx-auto font-serif italic">The principles that shape who we are and everything we do.</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
                  {[
                     {
                        title: "Project-Based Learning",
                        desc: "Real-life projects broaden minds and create problem-solving attitudes.",
                        icon: <Target size={32} />,
                        num: "I"
                     },
                     {
                        title: "Inquiry-Based Learning",
                        desc: "Investigation, research, and critical thinking turn questions into knowledge.",
                        icon: <Eye size={32} />,
                        num: "II"
                     },
                     {
                        title: "Personalised Learning",
                        desc: "Instruction tailored to individual needs, interests, and learning styles.",
                        icon: <ShieldCheck size={32} />,
                        num: "III"
                     }
                  ].map((pillar, i) => (
                     <div key={pillar.title} className="group relative bg-white/5 border border-white/5 p-16 hover:bg-white hover:text-educave-950 transition-all duration-700 ease-out scroll-fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                        <div className="mb-12 relative">
                           <div className="w-14 h-14 bg-educave-800 text-white rounded-full flex items-center justify-center group-hover:bg-educave-950 group-hover:scale-110 transition-all duration-500 shadow-xl">
                              {pillar.icon}
                           </div>
                           <span className="absolute top-0 right-0 text-7xl font-serif font-bold text-white/[0.03] group-hover:text-educave-900/[0.05] transition-colors leading-none select-none">
                              {pillar.num}
                           </span>
                        </div>
                        <h3 className="text-3xl font-serif font-bold mb-6 group-hover:translate-x-2 transition-transform duration-500">{pillar.title}</h3>
                        <p className="text-educave-200/60 group-hover:text-educave-950/70 text-lg leading-relaxed font-serif italic">
                           "{pillar.desc}"
                        </p>
                        <div className="mt-12 h-px w-12 bg-gold group-hover:w-full transition-all duration-1000"></div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 4. OUR FAITH FOUNDATION */}
         <section className="py-32 lg:py-48 bg-neutral-50 relative">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="bg-white shadow-2xl rounded-sm border border-gray-100 p-12 lg:p-24 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-educave-800"></div>

                  <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center relative z-10">
                     <div className="w-full lg:w-1/3 relative scroll-fade-up">
                        <div className="aspect-[4/5] overflow-hidden rounded-sm group-hover:scale-105 transition-all duration-1000 shadow-2xl">
                           <SafeImage
                              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop"
                              className="w-full h-full object-cover"
                              alt="Nicolette school life"
                           />
                        </div>
                        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-educave-950 text-white p-8 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                           <Quote size={40} fill="currentColor" fillOpacity={0.2} />
                        </div>
                     </div>

                     <div className="w-full lg:w-2/3 scroll-fade-up delay-100">
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-800 mb-8 block">Learning From Nature</span>
                        <h2 className="text-3xl lg:text-5xl font-serif font-bold mb-10 text-educave-950 leading-tight">
                           &ldquo;This connection with nature instills a sense of responsibility and deepens their understanding of <span className="italic text-educave-800">the world around them</span>.&rdquo;
                        </h2>

                        <div className="flex flex-wrap items-center gap-10 mt-12 border-t border-gray-100 pt-10">
                           <div>
                              <p className="text-xl font-bold text-educave-950 mb-1">Compassionate. Curious. Well-Rounded.</p>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-educave-700">The Nicolette Promise</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 5. THE ACACIA JOURNEY: Vertical Timeline */}
         <section className="py-24 lg:py-40 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
                  <div className="lg:col-span-12 scroll-fade-up">
                     <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-800 mb-6 block">The Pathway</span>
                     <h2 className="text-5xl md:text-7xl font-serif font-bold text-educave-950 mb-12">One Continuous Journey,<br /><span className="italic text-educave-800">Play Group to Lower Primary.</span></h2>
                  </div>
               </div>

               <div className="relative border-l border-gray-100 ml-4 md:ml-0 md:pl-0">
                  <div className="space-y-40">
                     {[
                        {
                           year: 'Ages 2–2.9',
                           tagline: 'Play Group',
                           title: 'First Steps Together',
                           desc: 'Foundational play-based nurturing aligned with Cambridge Early Years.',
                           img: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1400&auto=format&fit=crop",
                           align: 'right'
                        },
                        {
                           year: 'Ages 3–4',
                           tagline: 'Nursery',
                           title: 'Phonics & Wonder',
                           desc: 'Cambridge-structured activities develop phonics, numeracy, and creativity.',
                           img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1400&auto=format&fit=crop",
                           align: 'left'
                        },
                        {
                           year: 'Ages 4–5',
                           tagline: 'Kindergarten',
                           title: 'Explorers Take Shape',
                           desc: 'Guided exploration and skill-building prepare learners for primary school.',
                           img: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=1400&auto=format&fit=crop",
                           align: 'right'
                        },
                        {
                           year: 'Ages 5–9',
                           tagline: 'Lower Primary',
                           title: 'Independent Minds Grow',
                           desc: 'Core literacy, numeracy, and scientific inquiry — progressively independent.',
                           img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1400&auto=format&fit=crop",
                           align: 'left'
                        }
                     ].map((milestone) => (
                        <div key={milestone.year} className={`relative md:flex items-center gap-24 ${milestone.align === 'left' ? 'md:flex-row-reverse' : ''} scroll-fade-up`}>
                           {/* Timeline Dot */}
                           <div className="absolute -left-[1.25rem] md:left-1/2 md:-translate-x-1/2 top-4 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center z-10 shadow-xl">
                              <div className="w-4 h-4 rounded-full bg-educave-800"></div>
                           </div>

                           {/* Content Side */}
                           <div className={`md:w-1/2 ${milestone.align === 'right' ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                              <span className="text-5xl md:text-7xl font-serif font-bold text-gray-50 mb-4 block leading-none">{milestone.year}</span>
                              <div className={`inline-flex items-center gap-3 mb-6 ${milestone.align === 'right' ? 'md:flex-row-reverse' : ''}`}>
                                 <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-educave-700">{milestone.tagline}</span>
                                 <div className="w-12 h-px bg-educave-800"></div>
                              </div>
                              <h4 className="text-3xl font-serif font-bold text-educave-950 mb-6">{milestone.title}</h4>
                              <p className="text-lg text-gray-500 font-serif italic leading-relaxed max-w-lg md:ml-auto">
                                 "{milestone.desc}"
                              </p>
                           </div>

                           {/* Image Side */}
                           <div className="hidden md:block md:w-1/2">
                              <div className="aspect-video overflow-hidden rounded-sm bg-neutral-100 shadow-2xl hover:scale-105 transition-transform duration-1000">
                                 <SafeImage
                                    src={milestone.img}
                                    className="w-full h-full object-cover"
                                    alt={milestone.title}
                                 />
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </section>

         {/* 6. ACCREDITATION: Minimalist Prestige Strip */}
         <section className="py-24 bg-educave-950 border-y border-white/5">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
               <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gold mb-12 block">Curriculum & Frameworks</span>
               <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-1000">
                  <span className="text-2xl font-serif font-bold text-white tracking-widest">Cambridge International</span>
                  <span className="text-2xl font-serif font-bold text-white tracking-widest">NCDC Uganda</span>
                  <span className="text-2xl font-serif font-bold text-white tracking-widest">EYFS Principles</span>
                  <span className="text-2xl font-serif font-bold text-white tracking-widest">French Programme</span>
               </div>
            </div>
         </section>

         <AdmissionForm />
      </div>
   );
};
