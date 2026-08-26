import { useNavigate } from 'react-router-dom';

import React from 'react';
import { Coffee, BookOpen, Wifi, Users, Trophy, ArrowUpRight, Home, Shield, Utensils, Leaf, Map, Compass, Camera, ArrowRight } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';
import { Breadcrumbs } from './Breadcrumbs';

export const CampusPage: React.FC = () => {
  const navigate = useNavigate();

  const onNavigate = (page: string) => navigate(`/${page}`);
  const onAmenityClick = (id: string) => navigate(`/amenities/${id}`);
  return (
    <div className="animate-in fade-in duration-700 bg-white font-sans">

      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden bg-educave-950">
        <div className="absolute inset-0">
          <SafeImage
            src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2301"
            className="w-full h-full object-cover opacity-20 grayscale"
            alt="Campus Architecture"
          />
        </div>

        <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-3 mb-8 scroll-fade-up">
              <span className="w-12 h-px bg-educave-400"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-400">The Living Campus</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-[0.9] mb-12 tracking-tighter">
              A Sanctuary <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-300 via-educave-100 to-educave-400 italic">For Inquiry.</span>
            </h1>
            <p className="text-xl text-educave-200/60 max-w-2xl font-serif italic leading-relaxed scroll-fade-up delay-100">
              "Witness the intersection of historic tradition and future-ready innovation across 150 acres of meticulously curated scholarship."
            </p>
          </div>
        </div>

        {/* Floating Stats - Minimalist */}
        <div className="absolute bottom-0 right-0 p-16 hidden lg:block scroll-fade-up">
          <div className="flex gap-16 border-t border-white/10 pt-12">
            {[
              { num: "150+", label: "Acres" },
              { num: "45", label: "Labs" },
              { num: "100+", label: "Nationalities" }
            ].map((stat, i) => (
              <div key={i} className="text-right">
                <p className="text-3xl font-serif font-bold text-white mb-1">{stat.num}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-educave-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Breadcrumbs - Elegant Strip */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <Breadcrumbs
            items={[{ label: 'Our Campus', active: true }]}
          />
        </div>
      </div>

      {/* 2. THE CHRONICLE: Architectural Legacy */}
      <section className="py-24 lg:py-40 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

            {/* Left: Narrative Side */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-educave-800">The Grounds</span>
                <div className="h-px flex-1 bg-gray-100"></div>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-educave-950 mb-10 leading-tight">
                Historic <span className="italic text-educave-800">Landmarks</span> Built for the <span className="text-educave-700">Digital Age.</span>
              </h2>
              <div className="space-y-8 text-lg text-gray-500 font-serif italic leading-relaxed">
                <p>
                  <span className="text-6xl float-left mr-4 mt-1 font-serif font-bold text-educave-900 leading-[0.5]">O</span>ur campus is a dialogue between eras. From the ivy-covered brick of the Humanities Wing to the solar-active glass of the Innovation Hub, every structure is designed to provoke intellectual curiosity.
                </p>
                <p>
                  We don't view the campus merely as a site of instruction, but as an active participant in your academic journey. Here, corridors act as collaborative conduits and gardens serve as open-air seminar rooms.
                </p>
              </div>
              <div className="mt-16 flex flex-wrap gap-8">
                <button className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-educave-900">
                  Request Campus Map
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <button
                  onClick={() => onNavigate?.('gallery')}
                  className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-educave-800 transition-colors"
                >
                  Launch Virtual Tour
                  <ArrowUpRight size={16} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right: Visual Side (Overlapping Composition) */}
            <div className="lg:col-span-6 relative">
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-neutral-100 shadow-2xl relative z-10">
                <SafeImage
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200"
                  className="w-full h-full object-cover grayscale brightness-95 hover:grayscale-0 transition-all duration-1000"
                  alt="Campus Pillar"
                />
              </div>
              {/* Floating Quote Card */}
              <div className="absolute -bottom-12 -left-12 bg-educave-950 text-white p-12 shadow-2xl rounded-sm hidden md:block z-20 max-w-xs border-l-4 border-educave-400">
                <p className="text-xl font-serif italic mb-6">"The architecture here inspires you to think bigger."</p>
                <div className="h-px w-8 bg-educave-400 mb-4"></div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-educave-400">Class of 2024</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. AMENITIES: The Curated Collective */}
      <section className="py-32 bg-neutral-50 relative overflow-hidden text-educave-950">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="max-w-xl mb-24 scroll-fade-up">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-educave-800 mb-6 block">Legacy Facilities</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-tight">World-Class <span className="italic text-educave-800">Resources</span>.</h2>
            <p className="text-gray-500 font-serif italic">Every amenity is a tool for transformation, designed for the rigorous pursuit of mastery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-1 gap-y-1 bg-gray-200 border border-gray-200 shadow-2xl">
            {[
              {
                title: "Central Library",
                desc: "A sanctuary of over 500,000 volumes with 24/7 private study enclaves.",
                img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800",
                icon: <BookOpen size={20} />, id: "library"
              },
              {
                title: "Varsity Stadium",
                desc: "Olympic-standard athletic infrastructure for championship-level performance.",
                img: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=800",
                icon: <Trophy size={20} />, id: "sports"
              },
              {
                title: "Student Union",
                desc: "The social nexus of campus, featuring artisan cafes and collaboration lounges.",
                img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800",
                icon: <Coffee size={20} />, id: "union"
              },
              {
                title: "Innovation Hub",
                desc: "Quantum computing labs, 3D lithography, and VR research suites.",
                img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800",
                icon: <Wifi size={20} />, id: "innovation"
              },
              {
                title: "Grand Auditorium",
                desc: "A 1000-seat acoustic masterpiece for symposia and performance arts.",
                img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800",
                icon: <Users size={20} />, id: "auditorium"
              },
              {
                title: "Botanical Gardens",
                desc: "Curated species and tranquil waterways for open-air reflection.",
                img: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=800",
                icon: <Leaf size={20} />, id: "gardens"
              }
            ].map((amenity, i) => (
              <div
                key={i}
                onClick={() => onAmenityClick?.(amenity.id)}
                className="group relative h-[450px] overflow-hidden bg-white cursor-pointer"
              >
                <SafeImage
                  src={amenity.img}
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                  alt={amenity.title}
                />
                <div className="absolute inset-0 bg-educave-950/20 mix-blend-multiply transition-opacity opacity-0 group-hover:opacity-40"></div>

                <div className="absolute bottom-0 left-0 w-full p-12">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="w-12 h-12 bg-white text-educave-950 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-educave-950 group-hover:text-white transition-all duration-500">
                      {amenity.icon}
                    </div>
                    <ArrowUpRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" size={24} />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-4 leading-tight">{amenity.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed font-serif italic opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    "{amenity.desc}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RESIDENTIAL LIFE: Home Away From Home */}
      <section className="py-32 lg:py-48 bg-educave-950 relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
          <SafeImage
            src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1200"
            className="w-full h-full object-cover grayscale opacity-30"
            alt="University Residence"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-educave-950 via-educave-950/50 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-educave-400 mb-8 block">Residential Distinction</span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-10 leading-[1.1]">The <span className="italic text-educave-400">Art</span> of <br /> Campus Living.</h2>
            <p className="text-educave-200/60 text-xl font-serif italic mb-12 leading-relaxed">
              "Our residence halls are more than living spaces; they are vibrant microcosms where global perspectives collide and life-long bonds are forged."
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-y border-white/10 py-12 mb-12">
              {[
                { icon: <Home size={18} />, label: "Designer Suites" },
                { icon: <Shield size={18} />, label: "Concierge Security" },
                { icon: <Wifi size={18} />, label: "Gigabit Connectivity" },
                { icon: <Utensils size={18} />, label: "Artisan Dining" }
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-educave-400 group-hover:bg-educave-400 group-hover:text-educave-950 transition-all">
                    {feat.icon}
                  </div>
                  <span className="font-bold text-xs uppercase tracking-widest">{feat.label}</span>
                </div>
              ))}
            </div>

            {/* Buttons Removed per user request */}
          </div>
        </div>
      </section>

      {/* 5. HIDDEN GEMS: The Uncharted Campus */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20 border-b border-gray-100 pb-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-950 mb-4 tracking-tight text-right md:text-left transition-all">Campus <span className="italic text-educave-800">Hidden Gems</span>.</h2>
              <p className="text-gray-500 font-serif leading-relaxed italic">
                Discover the secret sanctuaries cherished by generations of Educave scholars.
              </p>
            </div>
            <div className="flex items-center gap-4 text-educave-950">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Explore Locations</span>
              <Compass className="animate-spin-slow transition-all" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                id: "observatory",
                title: "The Observatory",
                loc: "North Tower",
                img: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=800",
                desc: "19th-century lens for stellar inquiry."
              },
              {
                id: "gardens",
                title: "Sunken Garden",
                loc: "Science Quad",
                img: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=800",
                desc: "A rhythmic refuge of rare flora."
              },
              {
                id: "vinyl",
                title: "Vinyl Archive",
                loc: "Music Dept.",
                img: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=800",
                desc: "10,000+ analog records for audit."
              },
              {
                id: "arts",
                title: "Artist Loft",
                loc: "The Old Mill",
                img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800",
                desc: "River-facing studio for open work."
              }
            ].map((gem, i) => (
              <div
                key={i}
                onClick={() => onAmenityClick?.(gem.id)}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-neutral-100 shadow-xl scroll-fade-up cursor-pointer"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <SafeImage
                  src={gem.img}
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110"
                  alt={gem.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-educave-950 via-educave-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="text-white" size={20} />
                </div>
                <div className="absolute bottom-0 left-0 w-full p-8">
                  <div className="flex items-center gap-2 text-educave-400 mb-2 text-[10px] font-bold uppercase tracking-widest">
                    <Map size={14} /> {gem.loc}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{gem.title}</h3>
                  <p className="text-white/60 text-xs font-serif italic line-clamp-2">"{gem.desc}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionForm />
    </div>
  );
};
