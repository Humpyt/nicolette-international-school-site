import React from 'react';
import { ArrowRight, Globe } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const onApply = () => navigate('/admissions');
  const onNavigate = (page: string) => navigate(`/${page}`);

  return (
    <section id="hero" className="relative w-full min-h-[90vh] bg-educave-50 overflow-hidden flex items-center py-20 lg:py-0" aria-label="Hero section">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("/textures/cubes.png")' }}></div>

      {/* Decorative Blur Orb */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-educave-100 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 opacity-60 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Left Content */}
          <div className="w-full lg:w-1/2 relative z-20">

            {/* Pre-heading */}
            <div className="inline-flex items-center gap-3 mb-8 scroll-fade-up">
              <div
                onClick={() => onNavigate?.('admissions')}
                className="px-3 py-1 border border-educave-900/20 rounded-full bg-white/50 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-educave-900 flex items-center gap-2 cursor-pointer hover:bg-white transition-colors"
              >
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse"></span>
                Admissions Open for 2026–27
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-educave-900 leading-[1.0] mb-8 scroll-fade-up delay-100">
              Raising Up <br />
              <span className="relative inline-block text-educave-900 italic pr-4">
                Servant Leaders
                <svg className="absolute bottom-2 left-0 w-full h-3 text-gold -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" className="opacity-50" />
                </svg>
              </span> <br />
              for Christ.
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed max-w-lg mb-12 font-sans scroll-fade-up delay-200 border-l-4 border-educave-100 pl-6">
              Acacia International School is a Christian international school in Kampala, Uganda — partnering with families to nurture academic excellence, strong character, and a deep sense of purpose from Early Years through High School.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 scroll-fade-up delay-300 items-start">
              <button
                onClick={onApply}
                className="bg-educave-900 text-white px-10 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-educave-800 transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 group"
              >
                Apply for Admission
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 rounded-full border border-gray-300 text-educave-900 font-bold text-xs uppercase tracking-widest hover:bg-white hover:border-gray-400 transition-all flex items-center gap-3 group bg-white/50 backdrop-blur-sm"
                aria-label="Book a campus tour"
              >
                Book a Campus Tour
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 flex items-center gap-8 scroll-fade-up delay-400">
              <div className="flex items-center gap-3">
                {[
                  { letter: 'I', label: 'Integrity' },
                  { letter: 'C', label: 'Compassion' },
                  { letter: 'C', label: 'Courage' }
                ].map((v, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-educave-800 text-white flex items-center justify-center font-serif text-lg border-2 border-white shadow-md">
                    {v.letter}
                  </div>
                ))}
              </div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span className="text-educave-900 block text-lg font-serif">Ages 3–18</span> Early Years to High School
              </div>
            </div>
          </div>

          {/* Right Image Composition - Staggered Arches */}
          <div className="w-full lg:w-1/2 relative h-[600px] hidden lg:block">

            {/* Rotating Badge */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 z-30 scroll-fade-up delay-500">
              <div className="relative w-32 h-32 animate-spin-slow">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                  <text className="text-[11px] font-bold uppercase tracking-widest fill-educave-900">
                    <textPath href="#circlePath" startOffset="0%">
                      Christian International School • Kampala •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe size={24} className="text-educave-800" />
                </div>
              </div>
            </div>

            {/* Arch 1 - Tall & Thin */}
            <div className="absolute top-0 right-8 w-64 h-[550px] rounded-t-full overflow-hidden shadow-2xl z-10 border-[6px] border-white scroll-reveal-image">
              <img
                src="https://static.wixstatic.com/media/1bec3b_e04ad8808c5443948b13369dfad15291~mv2.jpg/v1/fill/w_700,h_1200,al_c,q_90/acacia-student.jpg"
                alt="Acacia Early Years student"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-serif text-lg">Early Years</p>
              </div>
            </div>

            {/* Arch 2 - Shorter & Wide - Staggered */}
            <div className="absolute bottom-0 left-0 w-64 h-[450px] rounded-t-full overflow-hidden shadow-2xl z-20 border-[6px] border-white scroll-reveal-image delay-200">
              <img
                src="https://static.wixstatic.com/media/1bec3b_b485495b6b6f47d992a88935c4f774aa~mv2.jpg/v1/fill/w_700,h_950,al_c,q_90/acacia-high-school.jpg"
                alt="Acacia High School students"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
              {/* Floating Card on Arch 2 */}
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md p-3 rounded-lg shadow-lg scroll-fade-up delay-500">
                <p className="text-[10px] font-bold uppercase tracking-wider mt-1 text-educave-900">100% IGCSE Pass Rate</p>
              </div>
            </div>

            {/* Decorative Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-educave-200 rounded-full -z-10 opacity-50 scroll-scale-in duration-1000"></div>

          </div>

        </div>
      </div>
    </section>
  );
};
