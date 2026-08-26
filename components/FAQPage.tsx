import React, { useState, useEffect } from 'react';
import { Plus, Mail, HelpCircle, ChevronRight, MessageSquare, Phone, MapPin, Search } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

import { useNavigate } from 'react-router-dom';

export const FAQPage: React.FC = () => {
   const navigate = useNavigate();

   const onNavigate = (page: string) => navigate(`/${page}`);
   const [activeCategory, setActiveCategory] = useState('General');
   const [openIndex, setOpenIndex] = useState<number | null>(0);
   const [mounted, setMounted] = useState(false);
   const [searchQuery, setSearchQuery] = useState('');

   useEffect(() => {
      setMounted(true);
   }, []);

   const categories = [
      { id: 'General', name: 'General', desc: 'Basic information about Nicolette International School.' },
      { id: 'Admissions', name: 'Admissions', desc: 'Joining the Nicolette family.' },
      { id: 'School Life', name: 'School Life', desc: 'Learning approaches and care.' }
   ];

   const allFaqs: Record<string, { q: string; a: string }[]> = {
      'General': [
         { q: "Where is the school located?", a: "In Mpererwe, 500 meters off Namere Road, Kampala, Uganda — a secure and comfortable setting." },
         { q: "Which curriculum do you follow?", a: "We blend the globally recognised Cambridge curriculum (Early Years and Primary) with Uganda's educational framework for holistic, integrated learning." },
         { q: "How large are the classes?", a: "Remarkably small: an average of 8 students per class, with a maximum of 15 — among the smallest in Kampala." },
         { q: "What ages do you accept?", a: "Children aged 2 to 9, across four stages: Play Group, Nursery, Kindergarten, and Lower Primary." }
      ],
      'Admissions': [
         { q: "How do we apply?", a: "Email info@nicoletteinternationalschool.com or call +256 393 248 905 to arrange a visit and begin registration." },
         { q: "Can we tour first?", a: "Please do! Visits are warmly welcomed — come and experience our home away from home." },
         { q: "Is mid-year joining possible?", a: "Yes — with such small classes we can usually welcome children whenever your family is ready." },
         { q: "Do you offer language support?", a: "Yes — support is available for children not yet fluent in English, and French is taught as an additional language." }
      ],
      'School Life': [
         { q: "What teaching approaches do you use?", a: "Three: Project-Based Learning (real-life projects), Inquiry-Based Learning (investigation and research), and Personalised Learning (tailored to each child)." },
         { q: "Is there a focus on nature?", a: "Absolutely — we treat the environment as a valuable teacher, encouraging children to learn from their surroundings and grow in responsibility." },
         { q: "Are meals and care provided?", a: "Our Child Care Center serves as a home away from home, with care routines that support both academic and emotional development." },
         { q: "What special events happen?", a: "Highlights include our famous Cultural Day gala celebrating heritage and diversity, plus project exhibitions throughout the year." }
      ]
   };

   const currentFaqs = allFaqs[activeCategory] ?? allFaqs['General'] ?? [];

   return (
      <div className={`transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'} font-sans text-educave-975 bg-educave-50 selection:bg-educave-200`}>

         {/* 1. ARCHITECTURAL HERO */}
         <section className="relative pt-32 pb-24 overflow-hidden bg-educave-900">
            <div className="absolute inset-0 z-0">
                <img
                   src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2200&auto=format&fit=crop"
                   alt="Nicolette International School"
                   className="w-full h-full object-cover opacity-10 scale-105"
                />
               <div className="absolute inset-0 bg-gradient-to-b from-educave-900/80 via-educave-900/60 to-educave-900"></div>
            </div>

            <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
               <div className="max-w-4xl">
                  <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md animate-in slide-in-from-top duration-700">
                     <HelpCircle size={14} className="text-educave-400" />
                     <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">Support & Guidance</span>
                  </div>

                  <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 leading-[0.9] tracking-tighter animate-in fade-in slide-in-from-bottom duration-1000">
                     Questions, <br />
                     <span className="text-gold italic">Answered.</span>
                  </h1>

                  <p className="text-xl md:text-2xl text-white/60 font-light leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
                     Find comprehensive answers to the most frequent questions from Acacia families.
                  </p>
               </div>
            </div>
         </section>

         {/* 2. SEARCH & NAVIGATION STRIP */}
         <div className="container mx-auto px-6 md:px-12 lg:px-24 -mt-12 relative z-20">
            <div className="bg-white rounded-[32px] shadow-2xl border border-educave-900/5 p-4 flex flex-col md:flex-row items-center gap-4">
               <div className="relative flex-1 w-full md:w-auto">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-educave-900/40" size={18} />
                  <input
                     type="text"
                     placeholder="Search for answers (e.g., 'scholarships', 'tours')..."
                     className="w-full pl-16 pr-6 py-4 rounded-2xl bg-educave-50 border-none focus:ring-2 focus:ring-educave-800 transition-all font-medium placeholder:text-educave-900/30"
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                  />
               </div>
               <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                   <a href="mailto:admissions@acaciaschool.org" className="whitespace-nowrap px-6 py-4 bg-educave-800 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-educave-950/20 active:scale-95 transition-all flex items-center">
                      Email Admissions
                   </a>
                  <button onClick={() => onNavigate?.('contact')} className="whitespace-nowrap px-6 py-4 bg-white border border-educave-900/10 text-educave-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-educave-50 active:scale-95 transition-all">
                     View Contact Index
                  </button>
               </div>
            </div>
         </div>

         {/* 3. MAIN CONTENT */}
         <section className="py-24">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
               <div className="flex flex-col lg:flex-row gap-20">

                  {/* LEFT: Category Navigation */}
                  <div className="w-full lg:w-1/3">
                     <div className="sticky top-12">
                        <div className="inline-flex items-center gap-2 mb-8">
                           <div className="h-px w-8 bg-educave-600"></div>
                           <span className="text-[10px] font-black uppercase tracking-[0.4em] text-educave-600">Browse Topics</span>
                        </div>

                        <div className="space-y-3">
                           {categories.map((cat) => (
                              <button
                                 key={cat.id}
                                 onClick={() => { setActiveCategory(cat.id); setOpenIndex(0); }}
                                 className={`w-full group text-left p-6 rounded-[24px] border transition-all duration-500 flex items-center justify-between ${activeCategory === cat.id ? 'bg-educave-800 border-educave-800 text-white shadow-2xl shadow-educave-900/20' : 'bg-white border-educave-900/5 text-educave-900 hover:border-educave-800/30'}`}
                              >
                                 <div className="flex items-center gap-4">
                                    <div className={`w-2 h-2 rounded-full transition-all duration-500 ${activeCategory === cat.id ? 'bg-educave-400' : 'bg-educave-900/10 group-hover:bg-educave-800/30'}`}></div>
                                    <span className="text-sm font-bold uppercase tracking-widest">{cat.name}</span>
                                 </div>
                                 <ChevronRight size={16} className={`transition-transform duration-500 ${activeCategory === cat.id ? 'translate-x-1 opacity-100' : 'opacity-0'}`} />
                              </button>
                           ))}
                        </div>

                        {/* Advisor Card */}
                        <div className="mt-12 p-8 rounded-[32px] bg-educave-900 text-white relative overflow-hidden group">
                           <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-[1.5s]"></div>
                           <MessageSquare size={32} className="text-educave-400 mb-6" />
                           <h4 className="text-xl font-serif font-bold mb-4">Dedicated Help.</h4>
                           <p className="text-white/50 text-sm font-light leading-relaxed mb-8">
                              Our consultants are available for personalized 1-on-1 calls to discuss your specific situation.
                           </p>
                           <button
                              onClick={() => onNavigate?.('contact')}
                              className="w-full py-4 bg-educave-800 text-white font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-white hover:text-educave-900 transition-all duration-500"
                           >
                              Request Consultation
                           </button>
                        </div>
                     </div>
                  </div>

                  {/* RIGHT: Accordion Area */}
                  <div className="w-full lg:w-2/3">
                     <div className="mb-12">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-educave-600 mb-4 block">Active Category</span>
                        <h2 className="text-5xl font-serif font-bold text-educave-900 mb-6">{activeCategory}</h2>
                        <div className="h-1 w-20 bg-educave-800 rounded-full"></div>
                     </div>

                     <div className="space-y-4">
                        {currentFaqs.map((faq, idx) => (
                           <FAQItem
                              key={faq.q}
                              index={idx}
                              question={faq.q}
                              answer={faq.a}
                              isOpen={openIndex === idx}
                              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                           />
                        ))}
                     </div>

                     {/* Additional Resources */}
                     <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
                         <ResourceCard
                            icon={Mail}
                            title="Email Admissions"
                            val="admissions@acaciaschool.org"
                            desc="We usually reply within one school day."
                         />
                         <ResourceCard
                            icon={Phone}
                            title="Call the School Office"
                            val="+256 393 248 905"
                            desc="Monday to Friday during school hours."
                         />
                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* 4. CAMPUS PRESENCE (MINI) */}
         <section className="py-32 bg-educave-100/50">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-center lg:text-left">
                  <div>
                     <MapPin size={32} className="text-educave-800 mb-6 mx-auto lg:mx-0" />
                     <h3 className="text-2xl font-serif font-bold text-educave-900 mb-4">Find Us</h3>
                     <p className="text-educave-900/50 text-sm leading-relaxed font-light">
                        Mpererwe, 500m off Namere Road, <br />
                        Kampala, <br />
                        Uganda
                     </p>
                  </div>
                  <div className="lg:border-x border-educave-900/10 px-12">
                     <h3 className="text-2xl font-serif font-bold text-educave-900 mb-4">School Hours</h3>
                     <p className="text-educave-900/50 text-sm leading-relaxed font-light">
                        Monday — Friday: <br />
                        7:30 AM — 4:30 PM <br />
                        (East Africa Time)
                     </p>
                  </div>
                  <div>
                     <h3 className="text-2xl font-serif font-bold text-educave-900 mb-4">Accreditations</h3>
                     <div className="flex justify-center lg:justify-start gap-4 mt-6 flex-wrap">
                        {['ACSI', 'MSA', 'Cambridge', 'College Board'].map(hub => (
                           <div key={hub} className="px-3 py-1 rounded-lg bg-educave-800/10 text-educave-800 text-[10px] font-black tracking-widest uppercase">
                              {hub}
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

// SUB-COMPONENTS
const FAQItem = ({ index, question, answer, isOpen, onClick }: { index: number, question: string, answer: string, isOpen: boolean, onClick: () => void }) => (
   <div className={`overflow-hidden rounded-[32px] border transition-all duration-700 ${isOpen ? 'bg-white border-educave-800/20 shadow-xl' : 'bg-transparent border-educave-900/5 hover:border-educave-800/20'}`}>
      <button
         onClick={onClick}
         className="w-full text-left p-8 md:p-10 flex items-start justify-between gap-6 group"
      >
         <div className="flex gap-6">
            <span className={`text-xl font-serif font-bold transition-all duration-500 ${isOpen ? 'text-educave-800 scale-125' : 'text-educave-900/20'}`}>
               {index + 1 < 10 ? `0${index + 1}` : index + 1}
            </span>
            <span className={`text-xl md:text-2xl font-serif font-bold leading-tight transition-colors duration-500 ${isOpen ? 'text-educave-900' : 'text-educave-900/70 group-hover:text-educave-800'}`}>
               {question}
            </span>
         </div>
         <div className={`shrink-0 w-12 h-12 rounded-full border border-educave-900/10 flex items-center justify-center transition-all duration-700 ${isOpen ? 'bg-educave-800 border-educave-800 text-white rotate-45' : 'bg-white text-educave-900 group-hover:bg-educave-50'}`}>
            <Plus size={20} />
         </div>
      </button>

      <div className={`transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
         <div className="px-8 md:px-24 pb-12">
            <div className="h-px w-12 bg-educave-400 mb-8"></div>
            <p className="text-educave-900/60 text-lg font-light leading-relaxed">
               {answer}
            </p>
         </div>
      </div>
   </div>
);

const ResourceCard = ({ icon: Icon, title, val, desc }: { icon: React.ElementType, title: string, val: string, desc: string }) => (
   <div className="p-10 rounded-[40px] bg-white border border-educave-900/5 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
      <div className="w-14 h-14 rounded-2xl bg-educave-100 flex items-center justify-center text-educave-800 mb-8 group-hover:bg-educave-800 group-hover:text-white transition-all">
         <Icon size={24} />
      </div>
      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-educave-600 mb-4">{title}</h4>
      <p className="text-2xl font-serif font-bold text-educave-900 mb-4">{val}</p>
      <p className="text-educave-900/40 text-xs font-light tracking-wide">{desc}</p>
   </div>
);
