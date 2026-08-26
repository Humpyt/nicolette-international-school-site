
import React from 'react';
import { ChevronLeft, Download, Quote, Eye, Share2, Bookmark, User, ArrowRight, ArrowUpRight, Globe, Zap, PlayCircle } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';

import { useParams, useNavigate } from 'react-router-dom';

export const ResearchPaperPage: React.FC = () => {
   const { paperId } = useParams<{ paperId: string }>();
   const navigate = useNavigate();

   const onBack = () => navigate('/research');
   const onPaperClick = (id: number) => navigate(`/research/${id}`);

   const paperIdNumber = paperId ? parseInt(paperId) : 1;
   // ... (Data remains same)
   const paper = {
      id: paperIdNumber,
      title: "The Impact of Artificial Intelligence on Modern Healthcare Diagnostics: A Longitudinal Study",
      journal: "Educave Journal of Science",
      volume: "Vol. 42, Issue 3",
      date: "October 24, 2024",
      authors: [
         { name: "Dr. Sarah Connor", role: "Lead Researcher" },
         { name: "Prof. Alan Grant", role: "Co-Author" },
         { name: "Emily Chen", role: "PhD Candidate" }
      ],
      abstract: "This study examines the integration of machine learning algorithms in early-stage cancer detection across five major teaching hospitals. By analyzing patient outcomes over a five-year period, we demonstrate that AI-assisted diagnostics reduced false negatives by 14% and improved operational efficiency by 22%. The findings suggest a paradigm shift in how pathology departments approach initial screening processes.",
      keywords: ["Artificial Intelligence", "Healthcare", "Diagnostics", "Machine Learning", "Pathology"],
      stats: { views: "12.5k", citations: "142", downloads: "3.1k" }
   };

   return (
      <div className="bg-stone-50 min-h-screen font-sans animate-in fade-in duration-700 text-educave-900 selection:bg-educave-900 selection:text-white">

         {/* 1. TOP META STRIP (Magazine Header Style) */}
         <div className="bg-stone-50 border-b border-gray-300 py-4 sticky top-0 z-40">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 flex justify-between items-center">
               <div className="flex items-center gap-6">
                  <button onClick={onBack} className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-educave-900 transition-colors">
                     <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Collective
                  </button>
                  <div className="hidden lg:flex items-center gap-2">
                     <span className="w-1.5 h-1.5 bg-educave-800 rounded-full"></span>
                     <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Research Journal — {paper.journal}</span>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="hidden md:flex gap-4">
                     <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-educave-900 hover:text-white transition-all"><Share2 size={16} /></button>
                     <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-educave-900 hover:text-white transition-all"><Bookmark size={16} /></button>
                  </div>
                  <a
                     href="/Educave.pdf"
                     download="Educave_Research_Paper.pdf"
                     className="bg-educave-900 text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-educave-800 transition-colors shadow-lg"
                  >
                     <Download size={14} className="inline mr-2" /> Download PDF
                  </a>
               </div>
            </div>
         </div>

         {/* 2. REFINED EDITORIAL HERO SECTION */}
         <section className="relative bg-white border-b border-gray-300 overflow-hidden">
            <div className="container mx-auto px-0 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">

                  {/* Left: Content Column */}
                  <div className="lg:col-span-7 py-16 lg:py-24 px-4 md:px-0 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
                     <div className="max-w-2xl scroll-fade-up">
                        <div className="inline-flex items-center gap-3 mb-8">
                           <span className="w-8 h-px bg-educave-800"></span>
                           <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-educave-800">
                              {paper.journal} — {paper.volume}
                           </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-educave-900 leading-[1.1] tracking-tight mb-10">
                           {paper.title}
                        </h1>

                        <div className="flex flex-wrap gap-10 items-end">
                           <div>
                              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-4 font-bold">Research Team</p>
                              <div className="flex -space-x-3">
                                 {paper.authors.map((author, i) => (
                                    <div
                                       key={i}
                                       title={`${author.name} (${author.role})`}
                                       className="w-12 h-12 rounded-full bg-stone-100 border-2 border-white flex items-center justify-center text-educave-900 shadow-sm overflow-hidden hover:z-10 hover:scale-110 transition-all cursor-help"
                                    >
                                       <User size={20} />
                                    </div>
                                 ))}
                              </div>
                           </div>
                           <div className="hidden sm:block">
                              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-4 font-bold">Publication Date</p>
                              <p className="text-sm font-bold font-serif text-educave-800 italic">{paper.date}</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Right: Visual Column */}
                  <div className="lg:col-span-5 relative h-[400px] lg:h-auto overflow-hidden bg-stone-100">
                     <SafeImage
                        src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop"
                        className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-1000"
                        alt="Research Visual"
                     />
                     {/* Floating Badge Style from Home 3 */}
                     <div className="absolute top-0 right-0 p-8 bg-white/95 backdrop-blur-md border-b border-l border-gray-100 z-10 transition-all duration-500 shadow-sm">
                        <div className="flex flex-col items-center">
                           <span className="text-3xl font-serif font-bold text-educave-900">{paper.stats.citations}</span>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-1">Citations</span>
                        </div>
                     </div>
                     <div className="absolute bottom-8 left-8 bg-educave-900/90 backdrop-blur-sm text-white p-4 shadow-xl border border-white/10 hidden lg:block">
                        <p className="text-[10px] uppercase font-bold tracking-widest mb-1 text-educave-300">Status Active</p>
                        <p className="text-xs font-serif italic">Peer Reviewed & Published in {paper.date.split(', ')[1]}</p>
                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* 3. STRUCTURED GRID CONTENT */}
         <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                  {/* Left Col: The Abstract Manifesto */}
                  <div className="lg:col-span-4 scroll-fade-up">
                     <div className="sticky top-32">
                        <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">The Abstract</span>
                        <div className="relative p-10 bg-stone-50 border border-gray-200 rounded-sm">
                           <Quote className="absolute top-8 left-8 text-educave-100" size={48} fill="currentColor" />
                           <p className="relative z-10 text-2xl font-serif italic text-gray-800 leading-relaxed">
                              "{paper.abstract}"
                           </p>
                           <div className="mt-8 flex flex-wrap gap-2">
                              {paper.keywords.map((kw, i) => (
                                 <span key={i} className="text-[9px] font-bold uppercase tracking-widest border border-gray-200 px-3 py-1 text-gray-400">
                                    #{kw.replace(' ', '')}
                                 </span>
                              ))}
                           </div>
                        </div>

                        {/* Citation Chapter Style */}
                        <div className="mt-12 py-10 border-t border-gray-200">
                           <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">Archive Tracker</p>
                           <div className="flex flex-col gap-4">
                              <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                                 <span className="text-gray-500">ID Reference</span>
                                 <span className="font-mono font-bold">RES-042-X</span>
                              </div>
                              <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                                 <span className="text-gray-500">Library Access</span>
                                 <span className="font-mono font-bold">Level 4</span>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Right Col: The Body Text (Editorial Layout) */}
                  <div className="lg:col-span-8 scroll-fade-up delay-200">
                     <div className="max-w-3xl">
                        <div className="flex items-center gap-4 mb-20">
                           <span className="w-12 h-px bg-educave-800"></span>
                           <h2 className="text-xl font-serif font-bold italic text-educave-900">1. Introduction</h2>
                        </div>

                        <div className="prose prose-xl font-serif text-gray-600 leading-[1.8]">
                           <p className="mb-12 first-letter:text-7xl first-letter:font-bold first-letter:text-educave-900 first-letter:mr-3 first-letter:float-left first-letter:leading-[0.85]">
                              The intersection of artificial intelligence and medical diagnostics represents one of the most promising frontiers in modern healthcare. As caseloads increase and the complexity of pathology reports grows, the need for automated, reliable support systems has never been more critical.
                           </p>
                           <p className="mb-12">
                              Previous studies focused on radiological imaging. However, this paper aims to expand the scope to histological analysis, examining tissue samples at a microscopic level using convolutional neural networks (CNNs).
                           </p>

                           {/* Editorial Figure */}
                           <div className="my-20 relative group">
                              <div className="aspect-[16/9] overflow-hidden border border-gray-200 p-2 bg-white">
                                 <img
                                    src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1000&auto=format&fit=crop"
                                    alt="Data Visualization"
                                    className="w-full h-full object-cover grayscale contrast-125 transition-all duration-1000 group-hover:grayscale-0"
                                 />
                              </div>
                              <div className="absolute -bottom-10 -right-6 p-6 bg-educave-900 text-white max-w-xs shadow-2xl">
                                 <p className="text-[10px] uppercase font-bold tracking-[0.2em] mb-1">Figure 01</p>
                                 <p className="text-xs font-serif italic text-white/80">Neural Mapping diagnostics across 50,000 data nodes.</p>
                              </div>
                           </div>

                           <div className="flex items-center gap-4 mt-32 mb-12">
                              <span className="w-12 h-px bg-educave-800"></span>
                              <h2 className="text-xl font-serif font-bold italic text-educave-900">2. Methodology</h2>
                           </div>
                           <p className="mb-12">
                              We collected over 50,000 de-identified pathology slides from the Educave University Hospital archives. These were digitized and labeled by a team of senior pathologists to create a ground-truth dataset.
                           </p>
                           <p className="mb-20">
                              The AI model was trained using a 70/15/15 split for training, validation, and testing. To ensure robustness, we introduced noise and color variations to simulate real-world scanning imperfections.
                           </p>
                        </div>

                        {/* Impact Stats Block (Home 3 Style) */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-b border-gray-200 my-24 divide-x divide-gray-200">
                           {[
                              { label: "Global Views", val: paper.stats.views, icon: <Eye size={18} /> },
                              { label: "Citations", val: paper.stats.citations, icon: <Quote size={18} /> },
                              { label: "Downloads", val: paper.stats.downloads, icon: <Download size={18} /> }
                           ].map((stat, i) => (
                              <div key={i} className="p-12 text-center group hover:bg-stone-50 transition-colors">
                                 <div className="text-gray-300 mb-6 flex justify-center group-hover:text-educave-800 transition-colors">{stat.icon}</div>
                                 <h4 className="text-5xl font-serif font-bold text-educave-900 mb-2 leading-none">{stat.val}</h4>
                                 <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{stat.label}</p>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 4. CHAPTER INDEX: Related Destinations */}
         <section className="bg-stone-100 py-24 border-t border-gray-300 overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col lg:flex-row min-h-[500px] gap-20">
                  <div className="lg:w-1/3">
                     <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8 block">Next Destinations</span>
                     <h2 className="text-5xl font-serif font-bold text-educave-900 leading-[0.9] mb-8">
                        Keep <br /> <span className="italic text-gray-500">Exploring.</span>
                     </h2>
                     <p className="text-gray-500 leading-relaxed font-serif italic border-l-2 border-gray-200 pl-6 mb-12">
                        "Research at Educave is a perpetual dialogue between disciplines."
                     </p>
                     <button onClick={onBack} className="group inline-flex items-center gap-3 bg-educave-900 text-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest transition-all hover:bg-educave-800">
                        Institutional Archive <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                     </button>
                  </div>

                  <div className="lg:w-2/3 flex flex-col justify-center">
                     <div className="space-y-0">
                        {[
                           { id: 101, title: "Machine Learning in Oncology", meta: "Systems Review 2023", icon: <Globe size={24} /> },
                           { id: 102, title: "Ethics of Automated Diagnostics", meta: "Ethics Review 2024", icon: <Zap size={24} /> },
                           { id: 103, title: "Bio-Synthetic Flora: Urban Lungs", meta: "Biology 2024", icon: <PlayCircle size={24} /> }
                        ].map((item, i) => (
                           <div
                              key={i}
                              onClick={() => onPaperClick?.(item.id)}
                              className="group border-b border-gray-200 py-10 cursor-pointer transition-all duration-300 hover:pl-8 hover:bg-white"
                           >
                              <div className="flex items-center justify-between px-4">
                                 <div className="flex items-center gap-8">
                                    <div className="text-gray-300 group-hover:text-educave-800 transition-colors uppercase font-mono text-xs">{item.meta}</div>
                                    <h3 className="text-3xl font-serif font-bold text-gray-300 group-hover:text-educave-900 transition-colors">
                                       {item.title}
                                    </h3>
                                 </div>
                                 <ArrowUpRight size={24} className="opacity-0 group-hover:opacity-100 text-educave-800 transition-all pointer-events-none" />
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </section>

         <AdmissionForm />
      </div>
   );
};
