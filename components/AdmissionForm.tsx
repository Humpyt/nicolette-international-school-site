
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const AdmissionForm: React.FC = () => {
  const navigate = useNavigate();
  const onApply = () => navigate('/admissions');

  return (
    <section className="bg-white py-12 md:py-24 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto">
        <div className="bg-educave-900 rounded-2xl p-8 md:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-educave-800/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

          {/* Left Content */}
          <div className="w-full lg:w-1/2 relative z-10 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <span className="w-8 h-0.5 bg-educave-700"></span>
              <span className="text-educave-300 text-xs font-bold uppercase tracking-widest">Start Your Journey</span>
             </div>
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
               Ready to join <span className="italic text-gold">Acacia?</span>
             </h2>
             <p className="text-gray-300 text-sm mb-6 max-w-md mx-auto lg:mx-0">
               Whether you are just beginning your search or ready to apply, our admissions team is here to support your family every step of the way.
             </p>

             {/* Social Proof */}
             <div className="flex items-center justify-center lg:justify-start gap-4">
               <div className="flex items-center gap-3">
                 {['ACSI Accredited', 'MSA Accredited', 'Cambridge IGCSE'].map((badge, i) => (
                   <div key={badge} className={`px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-[9px] font-bold uppercase tracking-widest ${i === 0 ? 'text-gold' : 'text-gray-300'}`}>
                     {badge}
                   </div>
                 ))}
               </div>
               <div className="text-left">
                 <p className="text-white font-bold text-sm">Ages 2–9</p><p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Four gentle stages</p>
               </div>
             </div>
          </div>

          {/* Right Form */}
          <div className="w-full lg:w-5/12 relative z-10">
            <form className="bg-white/5 backdrop-blur-md p-2 rounded-xl border border-white/10 flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScQnyUCZgZYjwx6Way0OhHietAm731Oofe6q10ycnENYkG6sA/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-grow bg-transparent text-white px-4 py-3 text-sm w-full flex items-center hover:text-gold transition-colors"
              >
                Affordable Cambridge education — enrolment open now
              </a>
              <button
                onClick={onApply}
                className="bg-white text-educave-900 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-educave-100 transition-colors flex items-center justify-center gap-2 shrink-0 shadow-lg whitespace-nowrap"
              >
                START APPLICATION
                <ArrowUpRight size={14} />
              </button>
            </form>
            <p className="text-center lg:text-left text-[10px] text-gray-500 mt-3 px-2">
              Questions? Email info@nicoletteinternationalschool.com or call +256 393 248 905.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
