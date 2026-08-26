
import React from 'react';
import { Clock, BookOpen, ArrowUpRight, Sparkles } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

import { useNavigate } from 'react-router-dom';

interface Program {
  id: string;
  title: string;
  faculty: string;
  duration: string;
  credits: string;
  icon: React.ReactNode;
  image: string;
  shortDesc: string;
}

const programs: Program[] = [
  {
    id: "play-group",
    title: "Play Group",
    faculty: "Ages 2–2.9",
    duration: "Play-Based",
    credits: "Cambridge Early Years",
    icon: <Sparkles size={18} />,
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=900&auto=format&fit=crop",
    shortDesc: "Structured activities nurture curiosity in our youngest explorers."
  },
  {
    id: "nursery",
    title: "Nursery",
    faculty: "Ages 3–4",
    duration: "Phonics & Numbers",
    credits: "Cambridge Structured",
    icon: <BookOpen size={18} />,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=900&auto=format&fit=crop",
    shortDesc: "Phonics, numeracy, and creativity in a nurturing environment."
  },
  {
    id: "kindergarten",
    title: "Kindergarten",
    faculty: "Ages 4–5",
    duration: "Guided Exploration",
    credits: "Primary Prep",
    icon: <Sparkles size={18} />,
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=900&auto=format&fit=crop",
    shortDesc: "Guided exploration and skill-building prepare learners for primary."
  },
  {
    id: "lower-primary",
    title: "Lower Primary",
    faculty: "Ages 5–9",
    duration: "Inquiry Learning",
    credits: "Literacy · Numeracy",
    icon: <BookOpen size={18} />,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=900&auto=format&fit=crop",
    shortDesc: "Scientific inquiry and independence through creative, structured lessons."
  }
];

export const ProgramsPage: React.FC = () => {
  const navigate = useNavigate();
  const onProgramClick = (programId: string) => navigate(`/program/${programId}`);

  return (
    <div className="animate-in fade-in duration-500 bg-educave-50 min-h-screen">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[400px] bg-educave-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2200&auto=format&fit=crop"
            alt="Nicolette International School learning"
            className="w-full h-full object-cover opacity-25 scroll-scale-in"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-educave-900 via-educave-900/80 to-transparent"></div>
          {/* Abstract Pattern */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 h-full flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6 scroll-fade-up">
            <span className="w-12 h-0.5 bg-gold"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Our Classes
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 scroll-fade-up delay-100">
            Four Stages, <span className="text-gold italic">One Childhood</span>
          </h1>
          <p className="max-w-xl text-lg text-gray-300 leading-relaxed scroll-fade-up delay-200">
            Specialised classes tailored for young children — aligned with Cambridge Early Years and Primary curricula.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-24 lg:py-32 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 max-w-5xl mx-auto">
            {programs.map((program, idx) => (
              <div
                key={program.id}
                onClick={() => onProgramClick && onProgramClick(program.id)}
                className="group relative h-[520px] w-full rounded-[2.5rem] cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-educave-900 isolate scroll-scale-in overflow-hidden"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full rounded-[2.5rem] overflow-hidden" style={{ WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}>
                  <img
                    src={program.image}
                    alt={program.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 transform-gpu will-change-transform"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:from-educave-900/95 group-hover:via-educave-900/40 transition-colors duration-500"></div>
                </div>

                {/* Border Overlay */}
                <div className="absolute inset-0 rounded-[2.5rem] border border-white/20 pointer-events-none z-30"></div>

                {/* Top Badge */}
                <div className="absolute top-6 left-6 flex items-center gap-2 z-10">
                  <div className="bg-white/20 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                    <Sparkles size={10} className="text-yellow-300" />
                    {program.faculty}
                  </div>
                </div>

                {/* Content - Bottom Aligned */}
                <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end h-full z-10 pointer-events-none">
                  <div className="mt-auto transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-3xl font-serif font-bold text-white mb-2 leading-tight">
                      {program.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-white/70 text-sm mb-4 line-clamp-2 max-w-xs font-medium leading-relaxed">
                      {program.shortDesc}
                    </p>

                    <div className="w-12 h-1 bg-gold mb-6 group-hover:w-full transition-all duration-700"></div>

                    {/* Meta Grid */}
                    <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-4">
                      <div className="flex items-center gap-2 text-white/80">
                        <Clock size={14} className="text-gold" />
                        <span className="text-xs font-bold uppercase tracking-wider">{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white/80">
                        <BookOpen size={14} className="text-gold" />
                        <span className="text-xs font-bold uppercase tracking-wider">{program.credits}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Action */}
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 hover:bg-white hover:text-educave-900 z-20 pointer-events-auto">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-educave-950 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/textures/cubes.png')] opacity-[0.03]"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-educave-950/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-[120px]"></div>

        <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/3 scroll-fade-up">
              <span className="text-gold font-bold tracking-widest text-xs uppercase mb-4 block">The Advantage</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Why Study <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-400 to-white">at Nicolette?</span></h2>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                An affordable Cambridge education where your child is one of eight — not one of eighty.
              </p>
              <button
                onClick={() => navigate('/admissions')}
                className="flex items-center gap-2 text-white border-b border-gold pb-1 text-xs font-bold tracking-widest hover:text-gold transition-colors uppercase inline-block"
              >
                Explore Admissions <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Class of Eight", desc: "An average class size of just 8 (max 15) — unmatched personal attention." },
                { title: "Three Modern Approaches", desc: "Project-based, inquiry-based, and personalised learning in every classroom." },
                { title: "Home Away From Home", desc: "A secure, comfortable childcare centre fostering academic and emotional growth." },
                { title: "Nature as Teacher", desc: "Our environment is a classroom — building responsibility and wonder daily." }
              ].map((item, i) => (
                <div key={item.title} className="flex gap-5 bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors rounded-xl scroll-fade-up" style={{ transitionDelay: `${i * 150}ms` }}>
                  <div className="w-12 h-12 bg-neutral-900 flex items-center justify-center shrink-0 rounded-full border border-white/10 shadow-lg">
                    <BookOpen size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-bold font-serif text-xl mb-3 text-white">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <AdmissionForm />
    </div>
  );
};
