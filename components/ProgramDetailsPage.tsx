
import React from 'react';
import { Award, ArrowUpRight, ChevronLeft, Briefcase } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { Breadcrumbs } from './Breadcrumbs';
import { programsData } from './acaciaPrograms';

import { useParams, useNavigate } from 'react-router-dom';

export const ProgramDetailsPage: React.FC = () => {
  const { programId } = useParams<{ programId: string }>();
  const navigate = useNavigate();
  const program = programsData[programId || 'early-years'] ?? programsData['early-years'];

  if (!program) {
    navigate('/academics');
    return null;
  }

  const onBack = () => navigate('/academics');
  const onApply = () => navigate('/admissions');
  const onNavigate = (page: string) => navigate(`/${page}`);

  // Scroll to section helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-in fade-in duration-700 bg-stone-50 font-sans selection:bg-educave-200 selection:text-educave-900">

      {/* 1. ULTRA HERO */}
      <section className="relative min-h-[80vh] bg-educave-900 text-stone-50 flex flex-col justify-between overflow-hidden">

        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute right-0 top-0 w-2/3 h-full opacity-20">
            <img src={program.image} className="w-full h-full object-cover mix-blend-overlay" alt="texture" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-educave-900 via-educave-900/95 to-transparent"></div>
          {/* Architectural Lines */}
          <div className="absolute left-16 top-0 w-px h-full bg-white/5 hidden md:block"></div>
          <div className="absolute left-1/3 top-0 w-px h-full bg-white/5 hidden md:block"></div>
          <div className="absolute right-16 top-0 w-px h-full bg-white/5 hidden md:block"></div>
        </div>

        {/* Header / Nav Area */}
        <div className="relative z-20 container mx-auto px-6 md:px-16 pt-8 flex justify-between items-center">
          <button onClick={onBack} className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-educave-900 transition-all">
              <ChevronLeft size={14} />
            </div>
            Back to Academics
          </button>
          <div className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40">
            <span>{program.faculty}</span>
            <span className="w-1 h-1 rounded-full bg-gold"></span>
            <span>Kampala, Uganda</span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 md:px-16 flex-grow flex items-center py-20">
          <div className="max-w-4xl">
            <span className="inline-block px-4 py-2 border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-8 hover:bg-educave-800/10 transition-colors cursor-default">
              {program.subtitle}
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[0.9] tracking-tight mb-8">
              {program.title.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </h1>
            <p className="text-xl md:text-2xl text-stone-400 font-serif italic max-w-2xl border-l-2 border-gold pl-6 my-10">
              {program.description}
            </p>

            <div className="flex flex-col md:flex-row gap-6 mt-12">
              <button onClick={onApply} className="bg-white text-educave-900 px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-educave-800 hover:text-white transition-all shadow-[8px_8px_0px_0px_rgba(201,162,75,0.35)] hover:shadow-none translate-x-0 hover:translate-x-1 hover:translate-y-1">
                Apply for Admission
              </button>
              <button onClick={() => onNavigate('contact')} className="px-10 py-5 text-sm font-bold uppercase tracking-widest text-white border border-white/30 hover:bg-white hover:text-educave-900 transition-colors flex items-center gap-3">
                <ArrowUpRight size={18} /> Book a Tour
              </button>
            </div>
          </div>
        </div>

        {/* Ticker / Stats Strip */}
        <div className="relative z-20 border-t border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="container mx-auto px-6 md:px-16">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {[
                { label: "Ages", val: program.duration },
                { label: "Programme", val: program.credits },
                { label: "Class Size", val: "Soft Cap of 22" },
                { label: "Campus", val: "Zzimwe Road, Kampala" },
              ].map((stat, i) => (
                <div key={i} className="py-6 px-6 group hover:bg-white/5 transition-colors cursor-default">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1 group-hover:text-gold transition-colors">{stat.label}</span>
                  <span className="block text-lg md:text-xl font-serif text-white">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 BREADCRUMBS STRIP */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="container mx-auto px-6 md:px-16">
          <Breadcrumbs
            items={[
              { label: 'Academics', key: 'academics' },
              { label: program.title, active: true }
            ]}
          />
        </div>
      </div>

      {/* 2. MAIN CONTENT - EDITORIAL LAYOUT */}
      <div className="container mx-auto px-6 md:px-16 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Sticky Navigation (Left) */}
          <div className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-24 border-l border-gray-200 pl-6 space-y-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-6">Contents</span>
              {['Overview', 'Curriculum', 'Highlights', 'Admissions'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block text-sm font-bold text-gray-400 hover:text-educave-900 hover:translate-x-2 transition-all text-left uppercase tracking-wider"
                >
                  {item}
                </button>
              ))}

              <div className="pt-12 mt-12 border-t border-gray-200">
                <p className="text-xs text-gray-400 mb-4 font-serif italic">"Educating and inspiring servant leaders for Christ."</p>
                <p className="text-[10px] font-bold text-educave-900 uppercase tracking-widest">— The Acacia Mission</p>
              </div>
            </div>
          </div>

          {/* Content (Right) */}
          <div className="lg:col-span-9 space-y-32">

            {/* SECTION: OVERVIEW */}
            <section id="overview" className="scroll-mt-24">
              <h2 className="text-8xl text-gray-100 font-serif font-bold mb-[-40px] relative z-0 select-none">01</h2>
              <div className="relative z-10 pl-4 border-l-4 border-educave-900 ml-4">
                <span className="text-educave-700 font-bold tracking-widest text-xs uppercase block mb-4">The Vision</span>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-educave-900 mb-8">Program <span className="italic font-light">Overview</span></h3>
              </div>

              <div className="grid md:grid-cols-2 gap-12 mt-12">
                <div className="text-lg text-gray-600 leading-relaxed space-y-6 font-light">
                  {program.overview.map((p, i) => (
                    <p key={i} className={i === 0 ? "first-letter:text-6xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px] first-letter:text-educave-900" : ""}>{p}</p>
                  ))}
                </div>
                <div className="relative h-full min-h-[300px] bg-gray-100 rounded-lg overflow-hidden group">
                  <img src={program.image} alt={program.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-educave-900/10 group-hover:bg-transparent transition-colors"></div>
                </div>
              </div>
            </section>

            {/* SECTION: CURRICULUM (Bento/Mosaic) */}
            <section id="curriculum" className="scroll-mt-24">
              <h2 className="text-8xl text-gray-100 font-serif font-bold mb-[-40px] relative z-0 select-none">02</h2>
              <div className="relative z-10 pl-4 border-l-4 border-educave-900 ml-4 mb-20">
                <span className="text-educave-700 font-bold tracking-widest text-xs uppercase block mb-4">The Learning Journey</span>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-educave-900">Curriculum <span className="italic font-light">Structure</span></h3>
              </div>

              <div className="border-t border-gray-200">
                {program.curriculum.map((year, i) => (
                  <div key={i} className="group py-12 border-b border-gray-200 flex flex-col md:flex-row gap-8 md:gap-16 hover:bg-white/50 transition-colors">
                    {/* Year Indicator */}
                    <div className="w-full md:w-1/4">
                      <span className="text-5xl font-serif text-gray-200 group-hover:text-gold transition-colors block mb-2">0{i + 1}</span>
                      <h4 className="text-sm font-bold text-educave-900 uppercase tracking-widest">{year.year}</h4>
                    </div>

                    {/* Modules List */}
                    <div className="w-full md:w-3/4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12">
                        {year.subjects.map((subject, j) => (
                          <div key={j} className="flex items-baseline gap-4 group/item">
                            <span className="w-1.5 h-1.5 bg-educave-700 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity translate-y-0.5"></span>
                            <span className="text-lg text-gray-600 font-light group-hover/item:text-educave-900 transition-colors">{subject}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION: HIGHLIGHTS */}
            <section id="highlights" className="scroll-mt-24 p-12 bg-educave-900 text-white relative overflow-hidden">
              {/* Decorative Blob */}
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Programme <span className="text-gold italic">Highlights</span></h2>
                    <p className="text-gray-400 max-w-md">What makes this stage of the Acacia journey distinctive.</p>
                  </div>
                  <Briefcase className="text-gold w-16 h-16 opacity-50" />
                </div>

                <div className="flex flex-wrap gap-4">
                  {program.careers.map((career, i) => (
                    <span key={i} className="px-8 py-4 bg-white/5 border border-white/10 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-educave-900 transition-all cursor-default backdrop-blur-sm">
                      {career}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION: ADMISSIONS FORM WRAPPER */}
            <section id="admissions" className="scroll-mt-24">
              <div className="bg-stone-100 border border-stone-200 p-8 md:p-16 text-center">
                <Award className="w-12 h-12 text-educave-900 mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-educave-900 mb-6">Ready to Take the Next Step?</h2>
                <p className="text-gray-600 max-w-lg mx-auto mb-10 text-lg">
                  Applications are reviewed as they are received — and August intake decisions are issued in April. Our admissions team is here to help.
                </p>
                <button onClick={onApply} className="bg-educave-900 text-white px-12 py-5 text-sm font-bold uppercase tracking-widest hover:bg-educave-700 transition-colors shadow-xl">
                  Start Your Application
                </button>
                <p className="mt-8 text-xs text-gray-400 uppercase tracking-widest">
                  Questions? <button onClick={() => onNavigate?.('contact')} className="underline hover:text-educave-900">Contact Admissions</button>
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>

      <AdmissionForm />
    </div>
  );
};
