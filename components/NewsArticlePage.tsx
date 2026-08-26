
import React, { useEffect, useState } from 'react';
import { ChevronLeft, Calendar, Clock, Facebook, Twitter, Linkedin, Bookmark, Quote, ArrowRight, X } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

import { useParams, useNavigate } from 'react-router-dom';

export const NewsArticlePage: React.FC = () => {
   const { articleId } = useParams<{ articleId: string }>();
   const navigate = useNavigate();
   const [scrollProgress, setScrollProgress] = useState(0);
   const [selectedImage, setSelectedImage] = useState<string | null>(null);

   const onBack = () => navigate('/news');
   const onArticleClick = (id: number) => navigate(`/news/${id}`);

   useEffect(() => {
      const handleScroll = () => {
         const totalScroll = window.scrollY;
         const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
         if (windowHeight > 0) {
            setScrollProgress(totalScroll / windowHeight);
         }
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
   }, []);

   // Mock article data - in a real app this would fetch based on ID
   const article = {
      category: "Research",
      title: "Decoding the Human Genome: A New Era for Medical Science",
      subtitle: "Researchers at Educave have uncovered groundbreaking sequences in the human genome that could pave the way for personalized medicine and curing genetic diseases.",
      date: "October 24, 2024",
      readTime: "8 min read",
      author: "Dr. Sarah Connor",
      authorRole: "Senior Researcher, Educave BioLabs",
      authorImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
      mainImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop"
   };

   return (
      <div className="bg-white min-h-screen font-sans animate-in fade-in duration-500" data-article-id={articleId}>

         {/* Scroll Progress Bar */}
         <div className="fixed top-0 left-0 h-1 bg-educave-700 z-50 transition-all duration-100 ease-out" style={{ width: `${scrollProgress * 100}%` }}></div>

         {/* Navigation */}
         <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-40 py-4">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 flex items-center justify-between">
               <button onClick={onBack} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-educave-900 transition-colors">
                  <ChevronLeft size={16} /> Back to News
               </button>
               <div className="hidden md:flex items-center gap-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-educave-900">Share Article</span>
                  <div className="flex gap-2">
                     <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Twitter size={14} /></button>
                     <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Facebook size={14} /></button>
                     <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Linkedin size={14} /></button>
                  </div>
               </div>
            </div>
         </div>

         {/* Header */}
         <header className="pt-20 pb-12 text-center max-w-4xl mx-auto px-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-educave-50 text-educave-700 text-[10px] font-bold uppercase tracking-widest mb-6 border border-educave-200">
               {article.category}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-educave-900 leading-tight mb-8">
               {article.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 font-serif italic leading-relaxed mb-10">
               {article.subtitle}
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-sm text-gray-500 border-y border-gray-100 py-6">
               <div className="flex items-center gap-3">
                  <img src={article.authorImg} alt={article.author} className="w-10 h-10 rounded-full object-cover" loading="lazy" decoding="async" />
                  <div className="text-left">
                     <p className="font-bold text-educave-900">{article.author}</p>
                     <p className="text-xs uppercase tracking-wide">{article.authorRole}</p>
                  </div>
               </div>
               <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2"><Calendar size={14} /> {article.date}</div>
                  <div className="flex items-center gap-2"><Clock size={14} /> {article.readTime}</div>
               </div>
            </div>
         </header>

         {/* Hero Image */}
         <div className="container mx-auto px-4 md:px-8 lg:px-16 mb-20">
            <div
               className="relative aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
               onClick={() => setSelectedImage(article.mainImage)}
            >
               <img src={article.mainImage} alt="Main" className="w-full h-full object-cover" loading="lazy" decoding="async" />
               <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-8">
                  <p className="text-white/80 text-xs uppercase tracking-widest">Fig 1. DNA Sequencing Lab at Educave Research Center</p>
               </div>
            </div>
         </div>

         {/* Content Layout */}
         <div className="container mx-auto px-4 md:px-8 lg:px-16 mb-24">
            <div className="flex flex-col lg:flex-row gap-16">

               {/* Main Content */}
               <article className="lg:w-2/3 prose prose-lg prose-red max-w-none">
                  <p className="text-xl leading-relaxed text-gray-600 mb-8 font-serif">
                     <span className="float-left text-7xl font-bold font-serif text-educave-900 leading-[0.8] pr-4 mt-2">I</span>
                     n a stunning development that has sent ripples through the scientific community, researchers at Educave University have identified a previously unknown sequence in the human genome. This discovery, detailed in this week’s issue of *Nature*, promises to revolutionize our understanding of genetic inheritance and opens new doors for treating hereditary diseases.
                  </p>

                  <p className="text-gray-600 mb-8 leading-relaxed">
                     For decades, the "dark matter" of our DNA—segments that do not code for proteins—was dismissed as junk. However, Dr. Sarah Connor and her team have spent the last five years meticulously mapping these regions using Educave's proprietary DeepGene™ sequencing technology.
                  </p>

                  <div className="my-12 p-8 bg-educave-50 border-l-4 border-educave-900 rounded-r-xl">
                     <h3 className="text-lg font-bold uppercase tracking-widest text-educave-900 mb-4 flex items-center gap-2">
                        <Bookmark size={18} /> Key Takeaways
                     </h3>
                     <ul className="space-y-3">
                        <li className="flex items-start gap-3 text-gray-700">
                           <span className="w-1.5 h-1.5 bg-educave-800 rounded-full mt-2 shrink-0"></span>
                           Discovery of 'Region X-99' linked to immune system adaptability.
                        </li>
                        <li className="flex items-start gap-3 text-gray-700">
                           <span className="w-1.5 h-1.5 bg-educave-800 rounded-full mt-2 shrink-0"></span>
                           Potential to reverse certain autoimmune disorders within a decade.
                        </li>
                        <li className="flex items-start gap-3 text-gray-700">
                           <span className="w-1.5 h-1.5 bg-educave-800 rounded-full mt-2 shrink-0"></span>
                           Technology developed entirely by Educave student-faculty partnerships.
                        </li>
                     </ul>
                  </div>

                  <h2 className="text-3xl font-serif font-bold text-educave-900 mb-6">The "Ghost" in the Machine</h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                     "What we found was essentially a ghost switch," explains Dr. Connor. "It's a regulatory element that turns other genes on and off based on environmental stress. We've never seen anything quite like it in primates, let alone humans."
                  </p>

                  <div className="my-12 relative">
                     <Quote className="absolute -top-6 -left-6 text-educave-300 w-24 h-24 -z-10" fill="currentColor" />
                     <blockquote className="text-3xl font-serif italic text-educave-900 leading-relaxed text-center px-8">
                        "This isn't just a new gene. It's a new vocabulary for reading the book of life."
                     </blockquote>
                     <p className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mt-4">— Dr. James Wilson, Provost</p>
                  </div>

                  <p className="text-gray-600 mb-8 leading-relaxed">
                     The implications are staggering. If this switch can be manipulated, it could theoretically allow doctors to "toggle" a patient's immune response, preventing rejection in organ transplants or calming the storm of autoimmune diseases like Lupus or Rheumatoid Arthritis without suppressing the entire immune system.
                  </p>

                  <h2 className="text-3xl font-serif font-bold text-educave-900 mb-6">What Comes Next?</h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                     Clinical trials are years away, but the excitement on campus is palpable. The university has already secured a $50 million grant from the National Institutes of Health (NIH) to further this research. A new wing of the Bio-Science center is being dedicated solely to this project, employing over 50 graduate students.
                  </p>

                  <p className="text-gray-600 mb-8 leading-relaxed">
                     As we look to the future, Educave remains committed to pushing the boundaries of what is known. Today, it is the genome. Tomorrow, who knows?
                  </p>
               </article>

               {/* Sidebar */}
               <aside className="lg:w-1/3 space-y-12">

                  {/* Author Card - Removed Sticky */}
                  <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center">
                     <div
                        className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-educave-50 cursor-pointer"
                        onClick={() => setSelectedImage(article.authorImg)}
                     >
                        <img src={article.authorImg} alt={article.author} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                     </div>
                     <h3 className="font-serif font-bold text-xl mb-1">{article.author}</h3>
                     <p className="text-xs uppercase tracking-widest text-educave-800 mb-4">{article.authorRole}</p>
                     <p className="text-gray-500 text-sm leading-relaxed mb-6">
                        Dr. Connor is a Nobel laureate specializing in computational genetics. She has been with Educave for 15 years.
                     </p>
                     <button
                        onClick={() => navigate('/team')}
                        className="w-full py-3 border border-educave-900 text-educave-900 text-xs font-bold uppercase tracking-widest hover:bg-educave-900 hover:text-white transition-colors"
                     >
                        View Publications
                     </button>
                  </div>

                  {/* Trending */}
                  <div>
                     <h4 className="text-sm font-bold uppercase tracking-widest text-educave-900 mb-6 border-b border-gray-200 pb-2">Trending on Campus</h4>
                     <div className="space-y-6">
                        {[
                           { id: 101, title: "Student Union votes to expand library hours to 24/7 for finals week.", time: "2 hours ago" },
                           { id: 102, title: "New sustainable gardening initiative launches at North Campus.", time: "4 hours ago" },
                           { id: 103, title: "Alumni donation secures state-of-the-art VR equipment for engineering lab.", time: "6 hours ago" }
                        ].map((item, i) => (
                           <div key={item.id} onClick={() => onArticleClick?.(item.id)} className="flex gap-4 group cursor-pointer">
                              <span className="text-4xl font-serif font-bold text-gray-200 group-hover:text-educave-200 transition-colors">0{i + 1}</span>
                              <div>
                                 <h5 className="font-bold text-educave-900 leading-tight group-hover:text-educave-700 transition-colors">
                                    {item.title}
                                 </h5>
                                 <span className="text-xs text-gray-400 mt-1 block">{item.time}</span>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Newsletter Mini */}
                  <div className="bg-educave-900 p-8 rounded-xl text-white text-center">
                     <h4 className="font-serif font-bold text-2xl mb-2">Get the Digest</h4>
                     <p className="text-gray-400 text-sm mb-6">Top stories delivered to your inbox weekly.</p>
                     <input type="email" placeholder="Email address" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 mb-3 text-sm focus:outline-none focus:border-red-500" />
                     <button className="w-full py-3 bg-educave-700 font-bold uppercase text-xs tracking-widest rounded-lg hover:bg-educave-700 transition-colors">
                        Subscribe
                     </button>
                  </div>

               </aside>

            </div>
         </div>

         {/* Read Next Section */}
         <section className="bg-educave-50 py-20 border-t border-gray-200">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <h2 className="text-3xl font-serif font-bold text-educave-900 mb-12 text-center">Read Next</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                     { id: 201, title: "The Future of AI in Higher Education Classrooms", category: "Research", readTime: "5 min read", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d" },
                     { id: 202, title: "New Campus Sustainability Metrics Exceed 2024 Goals", category: "Environment", readTime: "4 min read", img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952" },
                     { id: 203, title: "Global Sports Tournament: Educave Secures 12 Gold Medals", category: "Sports", readTime: "6 min read", img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952" }
                  ].map((item) => (
                     <div key={item.id} onClick={() => onArticleClick?.(item.id)} className="group cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                        <div className="h-48 overflow-hidden">
                           <img src={`${item.img}?q=80&w=800&fit=crop`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Related" loading="lazy" decoding="async" />
                        </div>
                        <div className="p-6">
                           <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-800 mb-2">
                              {item.category} <span className="text-gray-300">•</span> {item.readTime}
                           </div>
                           <h3 className="text-xl font-bold font-serif text-educave-900 group-hover:text-educave-700 transition-colors mb-4">
                              {item.title}
                           </h3>
                           <div className="flex items-center gap-2 text-xs font-bold text-gray-400 group-hover:text-educave-900 transition-colors uppercase">
                              Read Article <ArrowRight size={12} />
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         <AdmissionForm />

         {/* Lightbox Modal */}
         {selectedImage && (
            <div
               className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-300"
               onClick={() => setSelectedImage(null)}
            >
               <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors group z-10"
               >
                  <X size={24} className="text-white group-hover:rotate-90 transition-transform duration-300" />
               </button>
               <div
                  className="w-full max-w-5xl mx-4 animate-in zoom-in-95 duration-500"
                  onClick={(e) => e.stopPropagation()}
               >
                  <img src={selectedImage} alt="Fullscreen View" className="w-full h-auto rounded-lg shadow-2xl" />
               </div>
            </div>
         )}
      </div>
   );
};