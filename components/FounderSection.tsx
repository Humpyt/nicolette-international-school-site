
import React from 'react';
import { Quote } from 'lucide-react';

export const FounderSection: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Image */}
          <div className="w-full lg:w-5/12 relative group">
             <div className="w-full h-[600px] overflow-hidden bg-gray-100 relative scroll-reveal-image">
               <img 
                 src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=900&auto=format&fit=crop" 
                 alt="Nicolette International School community" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
               />
               {/* Overlay Name */}
               <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
                  <p className="text-white font-serif text-3xl italic">Home Away From Home</p>
                  <p className="text-gold text-xs font-bold uppercase tracking-widest mt-2">Average Class Size: Just 8</p>
               </div>
             </div>
             {/* Decorative Border */}
             <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/40 -z-10 scroll-scale-in delay-300"></div>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-7/12 lg:pl-12">
             <div className="scroll-fade-up">
                <Quote size={48} className="text-educave-100 mb-8" />
             </div>
             
             <h2 className="text-4xl md:text-6xl font-serif font-bold text-educave-900 mb-8 leading-tight scroll-fade-up delay-100">
               &ldquo;We creatively nurture and impart holistic knowledge and life skills — maintaining a balanced nexus between <span className="italic text-educave-800">parent and teacher</span>.&rdquo;
             </h2>
             
             <div className="flex gap-8 mb-10 scroll-fade-up delay-200">
                <div className="w-1 h-24 bg-educave-800 flex-shrink-0"></div>
                <p className="text-lg text-gray-500 leading-relaxed font-light">
                  Our Child Care Center fosters a caring atmosphere crucial for both academic and emotional development. Dedicated educators prioritise innovative teaching methods — critical thinking and creativity — preparing students for a globally interconnected world.</p>
             </div>

             <div className="grid grid-cols-2 gap-8 border-t border-gray-100 pt-8 scroll-fade-up delay-300">
                <div>
                   <span className="block text-4xl font-serif font-bold text-educave-900 mb-1">8</span><span className="text-xs font-bold uppercase tracking-widest text-gray-400">Average Class Size</span>
                </div>
                <div>
                   <span className="block text-4xl font-serif font-bold text-educave-900 mb-1">2–9</span><span className="text-xs font-bold uppercase tracking-widest text-gray-400">Ages · Play Group to Primary</span>
                </div>
             </div>
             
             <div className="mt-12 flex items-center gap-6 text-educave-800 scroll-fade-up delay-400">
                {['Integrity', 'Compassion', 'Courage'].map((word) => (
                  <React.Fragment key={word}>
                    <span className="font-serif italic text-lg">{word}</span>
                    <span className="w-2 h-2 rounded-full bg-gold inline-block last:hidden" />
                  </React.Fragment>
                ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
