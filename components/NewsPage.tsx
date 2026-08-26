
import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Search, TrendingUp, Clock, Bookmark, Share2 } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { Breadcrumbs } from './Breadcrumbs';

interface Article {
   id: number;
   category: string;
   title: string;
   excerpt: string;
   date: string;
   author: string;
   image: string;
   readTime: string;
   featured?: boolean;
}

import { useNavigate } from 'react-router-dom';

export const NewsPage: React.FC = () => {
   const navigate = useNavigate();

   const onArticleClick = (id: number) => navigate(`/news/${id}`);
   const [activeCategory, setActiveCategory] = useState('All');

   const articles: Article[] = [
      {
         id: 1,
         category: "Research",
         title: "Decoding the Human Genome: A New Era for Medical Science",
         excerpt: "Researchers at Educave have uncovered groundbreaking sequences in the human genome that could pave the way for personalized medicine and curing genetic diseases.",
         date: "Oct 24, 2024",
         author: "Dr. Sarah Connor",
         readTime: "8 min read",
         image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop",
         featured: true
      },
      {
         id: 2,
         category: "Campus Life",
         title: "Student Union Wins National Sustainable Design Award",
         excerpt: "The newly renovated Student Union building has been recognized for its zero-carbon footprint and innovative use of recycled materials.",
         date: "Oct 22, 2024",
         author: "Mark Daily",
         readTime: "4 min read",
         image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: 3,
         category: "Academics",
         title: "Launching the New School of AI Ethics",
         excerpt: "Educave University announces a new interdisciplinary school dedicated to exploring the moral implications of artificial intelligence.",
         date: "Oct 20, 2024",
         author: "Prof. Alan Grant",
         readTime: "6 min read",
         image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: 4,
         category: "Sports",
         title: "Varsity Soccer Team Secures State Championship Title",
         excerpt: "In a thrilling overtime victory, the Educave Eagles defeated their rivals to bring home the trophy for the first time in a decade.",
         date: "Oct 18, 2024",
         author: "Sports Desk",
         readTime: "3 min read",
         image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: 5,
         category: "Alumni",
         title: "Alumni Spotlight: From Dorm Room to CEO",
         excerpt: "Jane Doe ('15) shares her journey of building a billion-dollar tech unicorn starting from a project in her sophomore year.",
         date: "Oct 15, 2024",
         author: "Alumni Relations",
         readTime: "10 min read",
         image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop"
      },
      {
         id: 6,
         category: "Arts",
         title: "Modernism in Post-War Architecture Exhibition Opens",
         excerpt: "The Gallery at Educave presents a retrospective on mid-century modern design featuring rare blueprints and models.",
         date: "Oct 12, 2024",
         author: "Arts Curator",
         readTime: "5 min read",
         image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop"
      }
   ];

   const categories = ["All", "Research", "Academics", "Campus Life", "Sports", "Arts", "Alumni"];

   const featuredArticle = articles.find(a => a.featured);
   const standardArticles = activeCategory === "All"
      ? articles.filter(a => !a.featured)
      : articles.filter(a => a.category === activeCategory && !a.featured);

   return (
      <div className="animate-in fade-in duration-500 font-sans bg-educave-50">

         {/* 1. Editorial Hero */}
         <section className="bg-white border-b border-gray-200 pt-24 pb-12 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center relative z-10">
               <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="h-px w-12 bg-educave-900"></div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-educave-900">The Educave Chronicle</span>
                  <div className="h-px w-12 bg-educave-900"></div>
               </div>
               <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-educave-900 tracking-tighter leading-none mb-8">
                  CAMPUS <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-600 to-educave-900 italic">NEWS</span>
               </h1>
               <p className="text-gray-500 max-w-xl mx-auto text-lg font-serif italic">
                  "Stories of innovation, achievement, and community from the heart of the university."
               </p>
            </div>
         </section>

         {/* Breadcrumbs */}
         <div className="bg-white border-b border-gray-100 py-3">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <Breadcrumbs
                  items={[{ label: 'News & Stories', active: true }]}
               />
            </div>
         </div>

         {/* 2. Featured Story */}
         <section className="py-16 container mx-auto px-4 md:px-8 lg:px-16">
            {featuredArticle && (
               <div
                  onClick={() => onArticleClick && onArticleClick(featuredArticle.id)}
                  className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
               >
                  <div className="lg:col-span-8 relative overflow-hidden rounded-sm">
                     <img
                        src={featuredArticle.image}
                        alt={featuredArticle.title}
                        className="w-full h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
                     />
                     <div className="absolute top-6 left-6 bg-educave-600 text-white px-4 py-2 text-xs font-bold uppercase tracking-widest shadow-lg">
                        Featured Story
                     </div>
                  </div>
                  <div className="lg:col-span-4 flex flex-col justify-center h-full">
                     <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                        <span className="text-educave-800">{featuredArticle.category}</span>
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span>{featuredArticle.date}</span>
                     </div>
                     <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-educave-900 leading-tight mb-6 group-hover:text-educave-600 transition-colors">
                        {featuredArticle.title}
                     </h2>
                     <p className="text-gray-500 leading-relaxed mb-8 line-clamp-3">
                        {featuredArticle.excerpt}
                     </p>

                     <div className="flex items-center justify-between border-t border-gray-200 pt-6 mt-auto">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop" alt="Author" loading="lazy" decoding="async" />
                           </div>
                           <div>
                              <p className="text-xs font-bold text-educave-900 uppercase">{featuredArticle.author}</p>
                              <p className="text-[10px] text-gray-400 uppercase tracking-wide">{featuredArticle.readTime}</p>
                           </div>
                        </div>
                        <div className="flex gap-3 text-gray-400">
                           <Bookmark size={18} className="hover:text-educave-900 transition-colors" />
                           <Share2 size={18} className="hover:text-educave-900 transition-colors" />
                        </div>
                     </div>
                  </div>
               </div>
            )}
         </section>

         {/* 3. Trending Ticker & Categories */}
         <div className="border-y border-gray-200 bg-white sticky top-0 z-30 shadow-sm">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col md:flex-row items-center justify-between py-2 gap-4 md:gap-0">

                  {/* Ticker */}
                  <div className="hidden lg:flex items-center gap-4 py-4 border-r border-gray-200 pr-8">
                     <span className="flex items-center gap-2 text-educave-600 font-bold text-xs uppercase tracking-widest animate-pulse">
                        <TrendingUp size={14} /> Trending
                     </span>
                     <div className="h-4 w-px bg-gray-300"></div>
                     <p className="text-sm text-educave-900 font-medium truncate w-64">
                        New Library Wing opens to students next Monday...
                     </p>
                  </div>

                  {/* Categories */}
                  <div className="flex overflow-x-auto no-scrollbar py-4 gap-8 w-full md:w-auto px-4 md:px-0 items-center">
                     {categories.map(cat => (
                        <button
                           key={cat}
                           onClick={() => setActiveCategory(cat)}
                           className={`text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors relative group ${activeCategory === cat ? 'text-educave-900' : 'text-gray-400 hover:text-educave-900'}`}
                        >
                           {cat}
                           <span className={`absolute -bottom-4 left-0 w-full h-0.5 bg-educave-900 transition-transform duration-300 ${activeCategory === cat ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                        </button>
                     ))}
                  </div>

                  {/* Search - Styled Consistently with Programs Page */}
                  <div className="relative w-full md:w-auto min-w-[300px] group ml-4">
                     <input
                        type="text"
                        placeholder="Search news..."
                        className="w-full pl-10 pr-4 py-2.5 bg-educave-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-educave-800 focus:ring-1 focus:ring-educave-800 focus:bg-white transition-all placeholder:text-gray-400"
                     />
                     <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-educave-800 transition-colors" size={16} />
                  </div>

               </div>
            </div>
         </div>

         {/* 4. News Grid */}
         <section className="py-20 container mx-auto px-4 md:px-8 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
               {standardArticles.map((article) => (
                  <article
                     key={article.id}
                     onClick={() => onArticleClick && onArticleClick(article.id)}
                     className="flex flex-col group cursor-pointer h-full"
                  >
                     <div className="relative overflow-hidden mb-6 aspect-[3/2]">
                        <img
                           src={article.image}
                           alt={article.title}
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-educave-900">
                           {article.category}
                        </div>
                     </div>

                     <div className="flex-1 flex flex-col">
                        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium mb-3">
                           <Calendar size={12} /> {article.date}
                           <span className="mx-1">•</span>
                           <Clock size={12} /> {article.readTime}
                        </div>

                        <h3 className="text-2xl font-serif font-bold text-educave-900 mb-3 leading-tight group-hover:text-educave-600 transition-colors">
                           {article.title}
                        </h3>

                        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                           {article.excerpt}
                        </p>

                        <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                           <div className="flex items-center gap-2">
                              <User size={14} className="text-gray-400" />
                              <span className="text-xs font-bold text-gray-600 uppercase">{article.author}</span>
                           </div>
                           <span className="text-xs font-bold uppercase tracking-widest text-educave-500 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                              Read <ArrowRight size={12} />
                           </span>
                        </div>
                     </div>
                  </article>
               ))}
            </div>

            {standardArticles.length === 0 && (
               <div className="text-center py-20">
                  <p className="text-gray-500 text-lg font-serif italic">No stories found in this category.</p>
                  <button onClick={() => setActiveCategory('All')} className="mt-4 text-educave-900 font-bold uppercase text-xs border-b border-educave-900 pb-1">View All News</button>
               </div>
            )}

            <div className="mt-16 text-center">
               <button className="px-8 py-4 border border-gray-200 text-educave-900 text-xs font-bold uppercase tracking-widest hover:bg-educave-900 hover:text-white transition-all">
                  Load More Stories
               </button>
            </div>
         </section>

         {/* 5. Newsletter Creative - Updated BG to Footer Color (#050505) */}
         <section className="bg-educave-950 text-white py-24 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[image:radial-gradient(theme(colors.white)_1px,transparent_1px)] [background-size:30px_30px]"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                  <div className="max-w-2xl">
                     <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">
                        Stay in the <span className="italic text-educave-400">Loop.</span>
                     </h2>
                     <p className="text-xl text-gray-300 font-light">
                        Join 25,000+ students, alumni, and faculty receiving the weekly Educave digest.
                     </p>
                  </div>

                  <div className="w-full lg:w-auto">
                     <form className="flex flex-col sm:flex-row gap-4">
                        <input
                           type="email"
                           placeholder="Enter your email"
                           className="px-6 py-4 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-educave-400 min-w-[300px]"
                        />
                        <button onClick={(e) => e.preventDefault()} className="px-8 py-4 bg-white text-educave-900 font-bold uppercase tracking-widest text-xs hover:bg-educave-50 transition-colors">
                           Subscribe
                        </button>
                     </form>
                     <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-wider">No spam. Unsubscribe anytime.</p>
                  </div>
               </div>
            </div>
         </section>

         <AdmissionForm />
      </div>
   );
};
