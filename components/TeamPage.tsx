
import React from 'react';
import { Quote, Globe, Briefcase, ArrowRight, Users } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

interface BoardMember {
   name: string;
   role: string;
   initials: string;
}

export const TeamPage: React.FC = () => {
   // Real School Board data from acaciaschool.org
   const board: BoardMember[] = [
      { name: 'Ben Kagonyera', role: 'Board Chair — Business Development Manager, UNOC', initials: 'BK' },
      { name: 'Sam Baguma', role: 'Missionary & East Africa Regional Manager, Mission Aviation Fellowship', initials: 'SB' },
      { name: 'Nikki Tuggy', role: 'Secretary — Missionary', initials: 'NT' },
      { name: 'Juliet Ntabgoba Mwesige', role: 'Director, LeadUp Consultancy', initials: 'JM' },
      { name: 'Miriam N Karuhanga', role: 'Director, Cornerstone Charity Centre', initials: 'MK' },
      { name: 'Laura Slater', role: 'World Venture', initials: 'LS' },
      { name: 'Alastair Taylor', role: 'Chief Technical Advisor, CoCoDev Project', initials: 'AT' },
      { name: 'Mauricia Kayizzi', role: 'Head of Global Product Management, ENGIE Energy Access Africa', initials: 'MK' },
      { name: 'Jason Carpenter', role: 'Ex Officio — Head of School', initials: 'JC' }
   ];

   const staffCountries = [
      'United States', 'Uganda', 'United Kingdom', 'Nigeria', 'Ghana',
      'South Africa', 'Tanzania', 'Zimbabwe', 'Zambia', 'New Zealand'
   ];

   return (
      <div className="animate-in fade-in duration-500 bg-white">

         {/* 1. Hero: Editorial Typography */}
         <section className="bg-educave-900 text-white pt-32 pb-20 relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="max-w-4xl">
                  <span className="text-gold font-bold tracking-widest text-xs uppercase mb-6 block animate-fade-in-up scroll-fade-up">Meet the Team</span>
                  <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-[0.9] tracking-tight animate-fade-in-up delay-100 scroll-fade-up delay-100">
                     Dedicated Leaders <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-200 to-white italic">&amp; Educators.</span>
                  </h1>
                  <p className="text-xl text-gray-300 font-light max-w-2xl leading-relaxed animate-fade-in-up delay-200 scroll-fade-up delay-200">
                     Serving with Integrity, Compassion, and Courage — our people are united by a shared commitment to Christ-centred education and academic excellence.
                  </p>
               </div>
            </div>
         </section>

         {/* 2. Spotlight: Head of School */}
         <section className="py-24 bg-educave-50">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                  <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end scroll-scale-in">
                     <div className="relative z-10 p-3 bg-white shadow-2xl rotate-2 w-full max-w-sm">
                        <img
                           src="https://static.wixstatic.com/media/1bec3b_58677de2de924f63bafcef82f99e5d7a~mv2.jpg/v1/fill/w_800,h_1000,al_c,q_90/acacia-staff.jpg"
                           alt="Acacia International School staff"
                           className="w-full h-auto object-cover"
                        />
                        <div className="absolute bottom-4 left-4 right-4 bg-educave-900/95 text-white p-4 shadow-lg hidden md:block">
                           <Quote className="text-gold mb-2" size={20} />
                           <p className="text-xs font-serif italic leading-relaxed">"Students take joy in the hard work of learning — and leave ready to excel in Uganda and across the world."</p>
                        </div>
                     </div>
                     <div className="absolute top-4 right-12 w-full max-w-sm h-full border-2 border-educave-900 -rotate-2 z-0 hidden lg:block"></div>
                  </div>

                  <div className="w-full lg:w-1/2 scroll-fade-up delay-100">
                     <div className="flex items-center gap-4 mb-6">
                        <span className="w-12 h-px bg-educave-800"></span>
                        <span className="text-xs font-bold uppercase tracking-widest text-educave-800">Leadership Vision</span>
                     </div>
                     <h2 className="text-5xl font-serif font-bold text-educave-900 mb-6">Jason Carpenter</h2>
                     <p className="text-lg text-gray-600 mb-6 leading-relaxed font-serif">
                        Head of School
                     </p>
                     <blockquote className="border-l-4 border-educave-800 pl-6 py-2 mb-10">
                        <p className="text-lg text-gray-600 leading-relaxed font-serif italic">
                           "Our overarching goal for our students is that they leave us with a well-rounded, biblical worldview as a foundation for a lifetime of kingdom service — living with Integrity, Compassion, and Courage."
                        </p>
                     </blockquote>

                     <div className="flex flex-wrap gap-4 mb-10">
                        <div className="bg-white border border-gray-200 px-4 py-2 flex items-center gap-2 rounded-full">
                           <Users size={16} className="text-educave-800" /> <span className="text-xs font-bold uppercase">Governed by a Christian School Board</span>
                        </div>
                        <div className="bg-white border border-gray-200 px-4 py-2 flex items-center gap-2 rounded-full">
                           <Globe size={16} className="text-educave-800" /> <span className="text-xs font-bold uppercase">Faculty from 10+ Nations</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </section>

          {/* 3. School Board Grid */}
          <section className="py-24 bg-white">
             <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="flex justify-between items-end mb-16 border-b border-gray-100 pb-8 scroll-fade-up">
                   <h2 className="text-4xl font-serif font-bold text-educave-900">The School Board</h2>
                   <p className="hidden md:block text-gray-400 text-sm max-w-xs text-right">
                      Providing governance, oversight, and strategic direction.
                   </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                   {board.map((member, i) => (
                      <div key={member.name + i} className="group cursor-default scroll-fade-up" style={{ transitionDelay: `${(i % 3) * 100}ms` }}>
                         <div className="relative mb-6 overflow-hidden bg-educave-50 border border-gray-100 aspect-[4/3] flex items-center justify-center hover:bg-educave-900 transition-colors duration-500">
                            <span className="text-7xl font-serif font-bold text-educave-200 group-hover:text-white/10 transition-colors duration-500 select-none">{member.initials}</span>
                            {/* Overlay with Role */}
                            <div className="absolute inset-0 bg-educave-900/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                               <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                                  <div className="w-8 h-1 bg-gold mb-3"></div>
                                  <p className="text-white/90 font-serif italic text-sm leading-relaxed">
                                     {member.role}
                                  </p>
                               </div>
                            </div>
                         </div>

                         {/* Text Info */}
                         <div className="text-center">
                            <h3 className="text-xl font-serif font-bold text-educave-900 mb-1">{member.name}</h3>
                            <p className="text-xs font-bold uppercase tracking-widest text-educave-800 line-clamp-2 md:hidden lg:block">{member.role}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </section>

          {/* 4. A Global Faculty */}
          <section className="py-24 bg-educave-50 border-t border-gray-100">
             <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="max-w-2xl mb-12 scroll-fade-up">
                   <span className="text-educave-800 font-bold tracking-widest uppercase text-xs mb-4 block">Teaching Staff</span>
                   <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900">
                      Qualified. Experienced. <span className="italic text-gray-400">Globally Diverse.</span>
                   </h2>
                   <p className="text-gray-500 mt-6 leading-relaxed">
                      All lead teachers at Acacia are certified educators with international teaching experience. Our faculty brings together professional excellence and a shared commitment to nurturing students academically, spiritually, and personally.
                   </p>
                </div>

                <div className="flex flex-wrap gap-3 scroll-fade-up delay-100">
                   {staffCountries.map((country) => (
                      <span key={country} className="inline-flex items-center gap-2 bg-white border border-gray-200 px-5 py-2.5 rounded-full text-sm font-medium text-gray-700 hover:border-educave-800 hover:text-educave-800 transition-colors">
                         <Globe size={14} className="text-educave-800" />
                         {country}
                      </span>
                   ))}
                </div>
             </div>
          </section>

          {/* 5. Join The Community CTA */}
          <section className="bg-educave-950 py-24 border-t border-white/5 relative overflow-hidden scroll-fade-up">
             <div className="absolute inset-0 opacity-10 bg-[image:radial-gradient(theme(colors.neutral.600)_1px,transparent_1px)] [background-size:32px_32px]"></div>
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-educave-900/20 blur-[100px] rounded-full pointer-events-none"></div>

             <div className="container mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/60 text-[10px] font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                   <Briefcase size={12} className="text-gold" />
                   Work at Acacia
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                   Join Our <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white to-gold italic">Community</span>
                </h2>
                <p className="text-gray-400 max-w-xl mx-auto mb-12 text-lg leading-relaxed font-light">
                   We invite families, partners, and educators to learn, serve, and lead with purpose alongside us in Kampala.
                </p>
                <button
                   onClick={() => window.location.href = 'mailto:info@acaciaschool.org?subject=Careers%20at%20Acacia'}
                   className="group relative px-10 py-5 bg-white text-black text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:pr-14 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                >
                   <span className="relative z-10">Get In Touch</span>
                   <ArrowRight size={16} className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                </button>
             </div>
          </section>

          <AdmissionForm />

      </div>
   );
};
