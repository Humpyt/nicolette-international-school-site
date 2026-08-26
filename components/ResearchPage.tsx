
import React from 'react';
import { Microscope, Atom, Globe, ArrowRight } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

import { useNavigate } from 'react-router-dom';

export const ResearchPage: React.FC = () => {
  const navigate = useNavigate();

  const onPaperClick = (id: number) => navigate(`/research/${id}`);
  return (
    <div className="animate-in fade-in duration-500">

      {/* 1. Creative Hero: Immersive Overlay */}
      <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop"
            alt="Research Laboratory"
            className="w-full h-full object-cover scroll-scale-in duration-1000"
          />
          <div className="absolute inset-0 bg-educave-900/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-educave-900 via-transparent to-transparent"></div>
        </div>

        {/* Abstract Particles/Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('/textures/cubes.png')]"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 text-center text-white">
          <div className="inline-flex items-center gap-3 mb-8 border border-white/20 bg-white/5 backdrop-blur-md px-6 py-2 rounded-full scroll-fade-up">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-educave-700 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-educave-800"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest">Innovation Hub</span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold leading-[0.9] mb-8 scroll-fade-up delay-100">
            Future <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-300 to-white italic">Foundries.</span>
          </h1>

          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed mb-12 scroll-fade-up delay-200">
            Where curiosity meets rigor. Join a community of scholars pushing the boundaries of what is known to solve humanity's greatest challenges.
          </p>

          {/* Creative Stats/Tags */}
          <div className="flex flex-wrap justify-center gap-4 scroll-fade-up delay-300">
            {['Quantum Computing', 'Bio-Engineering', 'Climate Science', 'AI Ethics'].map((tag, i) => (
              <span key={i} className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-educave-900 transition-all cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20 scroll-fade-up delay-100">
            <div className="border-l-2 border-educave-800 pl-6">
              <Microscope size={40} className="text-educave-800 mb-4" />
              <h3 className="text-2xl font-serif font-bold mb-2">Medical Sciences</h3>
              <p className="text-gray-500">Leading research in immunology and public health safety.</p>
            </div>
            <div className="border-l-2 border-educave-800 pl-6">
              <Atom size={40} className="text-educave-800 mb-4" />
              <h3 className="text-2xl font-serif font-bold mb-2">Quantum Physics</h3>
              <p className="text-gray-500">Exploring the fundamental blocks of the universe in our Collider Lab.</p>
            </div>
            <div className="border-l-2 border-educave-800 pl-6">
              <Globe size={40} className="text-educave-800 mb-4" />
              <h3 className="text-2xl font-serif font-bold mb-2">Sustainability</h3>
              <p className="text-gray-500">Developing renewable energy sources for a greener future.</p>
            </div>
          </div>

          <h2 className="text-3xl font-serif font-bold mb-10 border-b border-gray-100 pb-4 scroll-fade-up delay-200">Featured Publications</h2>
          <div className="space-y-8">
            {[
              { id: 1, title: "The Impact of AI on Modern Healthcare Diagnostics", journal: "Journal of Science", date: "Oct 2024", img: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400&auto=format&fit=crop", desc: "A comprehensive study involving 3000 participants across 5 years revealing new patterns in early detection." },
              { id: 2, title: "Urban Sustainability in Developing Nations", journal: "Global Policy Review", date: "Sep 2024", img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=400&auto=format&fit=crop", desc: "Analyzing the efficacy of green infrastructure in high-density populations." },
              { id: 3, title: "Quantum Computing: Breaking the Silicon Barrier", journal: "Tech Frontiers", date: "Aug 2024", img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=400&auto=format&fit=crop", desc: "New methods for stabilizing qubits at room temperature." }
            ].map((paper, i) => (
              <div key={paper.id} className="flex flex-col md:flex-row gap-6 hover:bg-educave-50 p-6 rounded-lg transition-colors border border-transparent hover:border-gray-100 scroll-fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-full md:w-48 h-32 bg-gray-200 shrink-0 overflow-hidden rounded-md">
                  <img src={paper.img} className="w-full h-full object-cover" alt="Research" loading="lazy" decoding="async" />
                </div>
                <div>
                  <span className="text-xs font-bold text-educave-800 uppercase mb-2 block">{paper.journal} • {paper.date}</span>
                  <h3 className="text-xl font-bold font-serif text-educave-900 mb-2">{paper.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{paper.desc}</p>
                  <button
                    onClick={() => onPaperClick && onPaperClick(paper.id)}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-educave-900 hover:text-educave-800"
                  >
                    Read Paper <ArrowRight size={14} className="ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AdmissionForm />
    </div>
  );
};
