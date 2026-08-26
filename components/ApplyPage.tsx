import { ArrowRight, Download } from 'lucide-react';

export const ApplyPage: React.FC = () => {
   const APPLY_FORM_URL = 'mailto:info@nicoletteinternationalschool.com?subject=Admission%20Enquiry%20-%20Nicolette';
   const FEES_URL = 'mailto:info@nicoletteinternationalschool.com?subject=Fees%20Information%20Request';

   return (
      <div className="animate-in fade-in duration-700 font-sans bg-educave-50 selection:bg-educave-900 selection:text-white">

         {/* 1. Hero Section: Editorial Split */}
         <section className="relative pt-20 border-b border-gray-200 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col lg:flex-row min-h-[80vh]">

                  {/* Left: Typography & Intro */}
                  <div className="w-full lg:w-1/2 py-16 lg:py-24 pr-0 lg:pr-16 flex flex-col justify-center">
                     <div className="flex items-center gap-2 mb-8">
                        <span className="w-8 h-px bg-educave-800"></span>
                        <span className="text-xs font-bold uppercase tracking-widest text-educave-800">Enrolment Open — Ages 2 to 9</span>
                     </div>

                     <h1 className="text-6xl md:text-8xl font-serif font-bold text-educave-900 leading-[0.9] tracking-tighter mb-8">
                        JOIN OUR <br />
                        <span className="italic text-gray-400">FAMILY.</span>
                     </h1>

                     <p className="text-lg text-gray-600 font-serif leading-relaxed max-w-md mb-12">
                        "Join our nurturing community in Mpererwe — affordable Cambridge education with an average class size of just 8 children."
                     </p>

                     <div className="flex flex-col sm:flex-row gap-4">
                        <a
                           href={APPLY_FORM_URL}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="bg-educave-900 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-700 transition-colors flex items-center justify-center gap-2 group"
                        >
                           Enquire Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                           href={FEES_URL}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="border border-gray-300 text-educave-900 px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-50 transition-colors flex items-center justify-center gap-2 outline-none cursor-pointer"
                        >
                           2026–27 Fee Structure <Download size={16} />
                        </a>
                     </div>
                  </div>

                  {/* Right: Image */}
                  <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-full border-l border-gray-200">
                     <div className="absolute inset-0 overflow-hidden group">
                        <img
                           src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop"
                           alt="Nicolette students"
                           className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 scale-100"
                        />
                        <div className="absolute inset-0 bg-educave-900/10 mix-blend-multiply pointer-events-none"></div>

                        {/* Floating Stats */}
                        <div className="absolute bottom-0 left-0 w-full bg-white/90 backdrop-blur border-t border-gray-200 p-8 hidden md:flex justify-between items-center">
                           <div>
                              <p className="text-3xl font-serif font-bold text-educave-900">8</p><p className="text-xs font-bold uppercase tracking-widest text-gray-400">Avg Class Size</p>
                           </div>
                           <div className="h-8 w-px bg-gray-300"></div>
                           <div>
                              <p className="text-3xl font-serif font-bold text-educave-900">2–9</p><p className="text-xs font-bold uppercase tracking-widest text-gray-400">Ages Welcomed</p>
                           </div>
                           <div className="h-8 w-px bg-gray-300"></div>
                           <div>
                              <p className="text-3xl font-serif font-bold text-educave-900">65</p><p className="text-xs font-bold uppercase tracking-widest text-educave-800">Happy Pupils</p>
                           </div>
                        </div>
                     </div>
                  </div>

               </div>
            </div>
          </section>

          {/* 2. The Process: Minimalist Timeline */}
          <section className="py-24 bg-educave-50">
             <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="mb-16">
                   <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">The Roadmap</span>
                   <h2 className="text-4xl font-serif font-bold text-educave-900">How to <span className="italic text-gray-400">Apply</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Say Hello", desc: "Email or call us — tell us about your little one." },
                      { step: "02", title: "Visit Our Home", desc: "Tour our secure Mpererwe campus, 500m off Namere Road." },
                      { step: "03", title: "Settle In Plan", desc: "We plan a gentle settling-in period tailored to your child." },
                      { step: "04", title: "Welcome Home", desc: "Your child joins their class of eight — and the fun begins!" }
                   ].map((item, i) => (
                      <div key={i} className="group relative pt-8 border-t border-gray-300 hover:border-gold transition-colors duration-500">
                         <span className="absolute -top-3 left-0 text-xs font-bold bg-educave-50 pr-2 text-gray-400 group-hover:text-educave-700 transition-colors">STEP {item.step}</span>
                         <h3 className="text-2xl font-serif font-bold text-educave-900 mb-4 group-hover:translate-x-2 transition-transform duration-300">{item.title}</h3>
                         <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </section>

          {/* 3. Requirements & Image Split */}
          <section className="bg-educave-900 text-white overflow-hidden">
             <div className="flex flex-col lg:flex-row">

                {/* Left: Image */}
                <div className="w-full lg:w-1/2 relative min-h-[500px]">
                   <img
                      src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1600&auto=format&fit=crop"
                      alt="Acacia students"
                      className="absolute inset-0 w-full h-full object-cover opacity-60 hover:scale-105 transition-all duration-1000"
                   />
                   <div className="absolute inset-0 bg-gradient-to-r from-educave-900 to-transparent"></div>
                   <div className="absolute bottom-12 left-12 max-w-md">
                      <p className="font-serif text-2xl italic leading-relaxed mb-4">"Our secure and comfortable setting ensures children feel supported and valued — fostering individuality."</p>
                      <p className="text-xs font-bold uppercase tracking-widest text-gold">— Nicolette International School</p>
                   </div>
                </div>

                {/* Right: Checklist */}
                <div className="w-full lg:w-1/2 p-16 lg:p-24">
                   <span className="text-gold font-bold tracking-widest text-xs uppercase mb-6 block">Checklist</span>
                   <h2 className="text-4xl font-serif font-bold mb-12">What To Bring</h2>

                   <div className="space-y-6">
                      {[
                         "Completed admission enquiry form",
                         "Copy of birth certificate or immunisation card",
                         "Passport-size photos of your child",
                         "Previous report (if transferring)",
                         "A settling-in visit with parent",
                         "Registration fee"
                      ].map((req, i) => (
                         <div key={i} className="flex items-center gap-6 group cursor-default">
                            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-educave-900 transition-colors shrink-0">
                               <span className="text-xs font-bold">{i + 1}</span>
                            </div>
                            <span className="text-lg text-gray-300 font-serif group-hover:text-white transition-colors border-b border-transparent group-hover:border-white/20 pb-1">{req}</span>
                         </div>
                      ))}
                   </div>

                   <div className="mt-12 pt-12 border-t border-white/10">
                      <div className="flex items-center justify-between">
                         <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Find Us</p>
                            <p className="text-2xl font-serif font-bold text-white">Mpererwe, Namere Rd</p>
                         </div>
                         <a
                            href={APPLY_FORM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-educave-900 px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gold transition-colors"
                         >
                            Apply Now
                         </a>
                      </div>
                   </div>
                </div>

             </div>
          </section>

      </div>
   );
};
