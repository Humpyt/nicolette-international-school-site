import React from 'react';
import { Users, Trophy, BookOpen, Globe, ArrowRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const VideoStats: React.FC = () => {
  const navigate = useNavigate();
  const onNavigate = (page: string) => navigate(`/${page}`);

  return (
    <section className="bg-educave-900 text-white relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-educave-800 rounded-full blur-[120px] opacity-30 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold rounded-full blur-[140px] opacity-10 -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row min-h-[800px]">

        {/* Left: Visual Side */}
        <div className="relative w-full lg:w-1/2 min-h-[400px] lg:min-h-auto group overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1400&auto=format&fit=crop"
            alt="Life at Nicolette International School"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-educave-900 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-educave-900"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10 text-center">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-full border border-white/30 bg-white/5 backdrop-blur-md hover:bg-white hover:text-educave-900 transition-all duration-300 mb-8 text-xs font-bold uppercase tracking-widest"
            >
              Book a Campus Tour
            </button>
            <h3 className="text-3xl font-serif font-bold mb-2">Experience Nicolette</h3>
            <p className="text-educave-200 uppercase tracking-widest text-xs">Come and see our community in action</p>
          </div>
        </div>

        {/* Right: Content & Stats Side */}
        <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center relative z-10">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-gold"></span>
              <span className="text-gold font-bold tracking-widest uppercase text-xs">Nicolette at a Glance</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-8">
              Where Every Child Is <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gold italic">Truly Known</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
              65 children. Average class size of just 8. A secure, comfortable setting where individuality is fostered and every child feels supported and valued.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
            {[
              {
                icon: <Users className="w-6 h-6" />,
                val: "8",
                label: "Average Class Size",
                desc: "Max 15 — never more"
              },
              {
                icon: <BookOpen className="w-6 h-6" />,
                val: "2–9",
                label: "Ages Served",
                desc: "Play Group to Lower Primary"
              },
              {
                icon: <Trophy className="w-6 h-6" />,
                val: "3",
                label: "Learning Approaches",
                desc: "Project · Inquiry · Personalised"
              },
              {
                icon: <Globe className="w-6 h-6" />,
                val: "FR",
                label: "Additional Language",
                desc: "French from early years"
              }
            ].map((stat) => (
              <div key={stat.label} className="group cursor-default">
                <div className="flex items-center gap-4 mb-4 text-gold group-hover:text-white transition-colors">
                  {stat.icon}
                  <span className="text-xs font-bold uppercase tracking-widest">{stat.label}</span>
                </div>
                <div className="text-5xl font-serif font-bold mb-2 group-hover:translate-x-2 transition-transform duration-300">
                  {stat.val}
                </div>
                <p className="text-sm text-gray-400 border-l-2 border-educave-800 pl-3 group-hover:border-gold transition-colors">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-between">
            <p className="text-sm text-gray-400">Want the full picture?</p>
            <button
              onClick={() => onNavigate('about')}
              className="flex items-center gap-2 text-white font-bold text-sm hover:gap-4 transition-all"
            >
              About Acacia <ArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
