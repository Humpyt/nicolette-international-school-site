import React, { useState } from 'react';
import { ArrowLeft, Trophy, Users, Calendar, MapPin, Star, Zap, Cpu, Play, Target, Music, Globe, TrendingUp, Heart } from 'lucide-react';


import { useParams, useNavigate } from 'react-router-dom';

export const ExtracurricularDetailsPage: React.FC = () => {
  const { clubId } = useParams<{ clubId: string }>();
  const navigate = useNavigate();
  const onNavigate = (page: string) => navigate(`/${page}`);

  // Map clubId to name and category
  let clubName = "Robotics Team";
  let clubCategory = "Tech";

  if (clubId === 'chamber-orchestra') {
    clubName = "Chamber Orchestra";
    clubCategory = "Arts";
  } else if (clubId === 'varsity-soccer') {
    clubName = "Varsity Soccer";
    clubCategory = "Sports";
  } else if (clubId === 'green-earth') {
    clubName = "Green Earth";
    clubCategory = "Social";
  } else if (clubId === 'debate') {
    clubName = "Debate Society";
    clubCategory = "Academic";
  }


  const getClubContent = () => {
    switch (clubName) {
      case "Chamber Orchestra":
        return {
          heroColor: "from-purple-900 via-pink-900 to-rose-900",
          accentColor: "text-purple-600",
          bgAccent: "bg-purple-50",
          heroImage: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=800&fit=crop",
          coverImage: "/chamber_orchestra_hero.png",
          tagline: "Harmony in Every Note",
          description: "Where passion meets performance, creating beautiful music that inspires and moves audiences worldwide.",
          members: "45",
          achievements: 15,
          countries: 6,
          icon: <Music size={20} />,
          skills: ["Classical Performance", "Music Theory", "Orchestral Arrangement", "Conducting"]
        };
      case "Varsity Soccer":
        return {
          heroColor: "from-green-900 via-emerald-900 to-teal-900",
          accentColor: "text-emerald-600",
          bgAccent: "bg-emerald-50",
          heroImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&fit=crop",
          coverImage: "https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=1200&auto=format&fit=crop",
          tagline: "Victory on the Field",
          description: "Building champions through discipline, teamwork, and the relentless pursuit of excellence in collegiate soccer.",
          members: "30",
          achievements: 8,
          countries: 4,
          icon: <Trophy size={20} />,
          skills: ["Athletic Training", "Team Strategy", "Sports Medicine", "Mental Conditioning"]
        };
      case "Green Earth":
        return {
          heroColor: "from-emerald-900 via-green-900 to-lime-900",
          accentColor: "text-emerald-600",
          bgAccent: "bg-emerald-50",
          heroImage: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&fit=crop",
          coverImage: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop",
          tagline: "Cultivating a Greener Tomorrow",
          description: "Our sustainability initiative dedicated to environmental advocacy, community gardening, and zero-waste campus living.",
          members: "120+",
          achievements: 6,
          countries: 3,
          icon: <Heart size={20} />,
          skills: ["Organic Farming", "Eco-Advocacy", "Sustainability Planning", "Waste Reduction"]
        };
      case "Debate Society":
        return {
          heroColor: "from-indigo-900 via-blue-900 to-purple-900",
          accentColor: "text-indigo-600",
          bgAccent: "bg-indigo-50",
          heroImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&fit=crop",
          coverImage: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1200&auto=format&fit=crop",
          tagline: "Words That Change Minds",
          description: "Mastering the art of persuasive communication and critical thinking through competitive debate and public speaking.",
          members: "80",
          achievements: 12,
          countries: 5,
          icon: <Users size={20} />,
          skills: ["Public Speaking", "Logical Reasoning", "Research Analysis", "Argumentation Strategy"]
        };
      default: // Robotics
        return {
          heroColor: "from-slate-900 via-blue-900 to-purple-900",
          accentColor: "text-blue-600",
          bgAccent: "bg-blue-50",
          heroImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&fit=crop",
          coverImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop",
          tagline: "Building the Future",
          description: "Join our award-winning team of engineers, programmers, and innovators as we compete on the world stage.",
          members: "150+",
          achievements: 12,
          countries: 8,
          icon: <Cpu size={20} />,
          skills: ["CAD Design", "Machine Learning", "Control Systems", "3D Printing"]
        };
    }
  };

  const achievements = [
    { year: "2024", title: "Global Innovation Award", desc: "Recognized for excellence in sustainable design and implementation at the International Summit.", icon: <Star size={18} /> },
    { year: "2023", title: "Regional Champions", desc: "First place finish in the Tri-State collegiate competition for the third consecutive year.", icon: <Trophy size={18} /> },
    { year: "2022", title: "Growth Milestone", desc: "Expanded our reach to 5 new international chapters, doubling our global member footprint.", icon: <TrendingUp size={18} /> }
  ];

  const upcomingEvents = [
    { date: "Oct 24", title: "Autumn Showcase", loc: "Main Hall", type: "Exhibition" },
    { date: "Nov 12", title: "Global Networking Workshop", loc: "Virtual / Innovation Hub", type: "Seminar" },
    { date: "Dec 05", title: "End of Year Gala", loc: "City Center", type: "Social" }
  ];

  const leaders = [
    { name: "Marcus Thorne", role: "Team Director", major: "Engineering & Design", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&fit=crop" },
    { name: "Lydia Vance", role: "Creative Lead", major: "Digital Arts", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&fit=crop" },
    { name: "Johnathan Reeve", role: "Operations", major: "Business Admin", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&fit=crop" }
  ];

  const clubContent = getClubContent();
  const [activeTab, setActiveTab] = useState('overview');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);



  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Target size={16} /> },
    { id: 'achievements', label: 'Achievements', icon: <Trophy size={16} /> },
    { id: 'schedule', label: 'Schedule', icon: <Calendar size={16} /> },
    { id: 'team', label: 'Leadership', icon: <Users size={16} /> }
  ];

  return (
    <div className="animate-in fade-in duration-500 bg-white min-h-screen font-sans">

      {/* Full Screen Immersive Hero */}
      <section className="relative h-[85vh] min-h-[600px] flex items-end pb-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={clubContent.coverImage}
            alt={clubName}
            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-educave-950 via-educave-950/60 to-transparent"></div>
          <div className="absolute inset-0 bg-educave-950/30"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-20">
          <button
            onClick={() => onNavigate?.('extracurricular')}
            className="absolute top-8 left-4 md:left-8 lg:left-16 inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors group mb-8"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium tracking-widest uppercase">Back to Directory</span>
          </button>

          <div className="max-w-4xl animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-white/10 backdrop-blur rounded-lg border border-white/10 text-white">
                {clubContent.icon}
              </div>
              <span className="text-educave-200 font-bold tracking-[0.2em] text-xs uppercase">{clubCategory} Organization</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 leading-none">
              {clubName}
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed max-w-2xl mb-8 border-l-2 border-educave-500 pl-6">
              {clubContent.tagline}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate?.('contact')}
                className="px-8 py-4 bg-educave-600 hover:bg-educave-700 text-white text-sm font-bold uppercase tracking-widest transition-all shadow-lg hover:shadow-educave-600/20"
              >
                Join Organization
              </button>
              <button
                onClick={() => setActiveVideoId("go7QYaQR494")}
                className="px-8 py-4 bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 text-white text-sm font-bold uppercase tracking-widest transition-all flex items-center gap-2"
              >
                <Play size={16} fill="currentColor" /> Watch Film
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Nav */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex overflow-x-auto no-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-6 text-sm font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap flex items-center gap-2 ${activeTab === tab.id
                  ? 'border-educave-900 text-educave-900'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
                  }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <section className="py-24 bg-stone-50 min-h-screen">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">

          {/* 1. Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">
              <div className="col-span-1 md:col-span-6 lg:col-span-8 row-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-center">
                <h3 className="text-3xl font-serif font-bold text-educave-900 mb-6">About the Team</h3>
                <p className="text-xl text-gray-500 leading-relaxed mb-6">
                  {clubContent.description} We are committed to fostering an environment where innovation thrives and students can push the boundaries of what is possible.
                </p>
                <div className="flex gap-4">
                  <div className="flex -space-x-3">
                    {[
                      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=100&fit=crop",
                      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&fit=crop",
                      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&fit=crop",
                      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&fit=crop"
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm"
                        alt={`Member ${i + 1}`}
                      />
                    ))}
                  </div>
                  <span className="flex items-center text-sm font-bold text-gray-400">
                    + {clubContent.members} Members
                  </span>
                </div>
              </div>

              <div className="col-span-1 md:col-span-3 lg:col-span-4 bg-educave-900 text-white p-8 rounded-3xl shadow-lg flex flex-col justify-between group">
                <div className="flex justify-between items-start">
                  <Trophy className="text-yellow-400" size={32} />
                  <span className="text-xs font-bold uppercase tracking-widest opacity-50">Awards</span>
                </div>
                <div>
                  <span className="text-6xl font-serif font-bold group-hover:scale-110 block transition-transform origin-left">{clubContent.achievements}</span>
                  <span className="text-sm opacity-70">International Trophies</span>
                </div>
              </div>

              <div className="col-span-1 md:col-span-3 lg:col-span-4 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">
                  <Zap size={16} /> Core Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {clubContent.skills.map(skill => (
                    <span key={skill} className={`px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-semibold`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="col-span-1 md:col-span-6 lg:col-span-4 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-4xl font-serif font-bold text-educave-900">{clubContent.countries}</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Countries Toured</p>
                </div>
                <Globe className="text-gray-200" size={64} />
              </div>

              <div className="col-span-1 md:col-span-6 lg:col-span-8 row-span-2 rounded-3xl overflow-hidden shadow-sm relative group max-h-[400px]">
                <img
                  src={clubContent.heroImage}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Gallery"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <p className="text-white font-serif text-xl italic">"Excellence is not an act, but a habit."</p>
                </div>
              </div>
            </div>
          )}

          {/* 2. Achievements Tab: Vertical Interactive Timeline */}
          {activeTab === 'achievements' && (
            <div className="max-w-4xl mx-auto py-12">
              <div className="relative border-l-2 border-gray-100 ml-4 space-y-16">
                {achievements.map((item, idx) => (
                  <div key={idx} className="relative pl-12 group">
                    <div className="absolute -left-[33px] top-0 w-16 h-16 bg-white border border-gray-100 rounded-full shadow-lg flex items-center justify-center text-educave-900 group-hover:bg-educave-900 group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-educave-600 font-bold mb-2 block">{item.year} Season</span>
                      <h3 className="text-3xl font-serif font-bold text-educave-900 mb-4">{item.title}</h3>
                      <p className="text-gray-500 text-lg leading-relaxed max-w-2xl">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Schedule Tab: List View */}
          {activeTab === 'schedule' && (
            <div className="max-w-5xl mx-auto">
              <div className="space-y-4">
                {upcomingEvents.map((evt, i) => (
                  <div key={i} className="bg-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between border border-gray-100 hover:shadow-xl transition-all group">
                    <div className="flex items-center gap-8 mb-4 md:mb-0">
                      <div className="text-center w-24 border-r border-gray-100 pr-8">
                        <p className="text-xs font-bold uppercase text-gray-400 tracking-widest">{evt.date.split(' ')[0]}</p>
                        <p className="text-3xl font-serif font-bold text-educave-900">{evt.date.split(' ')[1]}</p>
                      </div>
                      <div>
                        <h4 className="text-2xl font-serif font-bold text-educave-900 mb-1">{evt.title}</h4>
                        <p className="text-sm font-medium text-gray-400 flex items-center gap-2">
                          <MapPin size={14} /> {evt.loc}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate?.('contact')}
                      className="px-6 py-2 rounded-full border border-gray-200 text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:bg-educave-900 group-hover:text-white group-hover:border-educave-900 transition-all"
                    >
                      RSVP Event
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Team Tab: Editorial Headshots */}
          {activeTab === 'team' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {leaders.map((person, i) => (
                <div key={i} className="group">
                  <div className="aspect-[4/5] bg-stone-200 rounded-2xl overflow-hidden mb-6 relative">
                    <img src={person.img} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" alt={person.name} />
                    <div className="absolute inset-0 bg-educave-900/0 group-hover:bg-educave-900/10 transition-colors"></div>
                  </div>
                  <div>
                    <h4 className="text-2xl font-serif font-bold text-educave-900 mb-1">{person.name}</h4>
                    <p className="text-educave-600 font-bold uppercase tracking-widest text-[10px] mb-2">{person.role}</p>
                    <p className="text-gray-400 text-xs">{person.major}</p>
                  </div>
                </div>
              ))}

            </div>
          )}

        </div>
      </section>

      {/* CTA */}
      <section className="bg-educave-900 text-white py-24 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white rounded-full"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-10 leading-tight">Ready to Make <br /> Your <span className="italic text-educave-200">Mark?</span></h2>
          <button
            onClick={() => onNavigate?.('contact')}
            className="px-12 py-5 bg-white text-educave-900 rounded-full font-bold text-sm uppercase tracking-[0.2em] hover:scale-105 transition-transform shadow-2xl"
          >
            Apply for Membership
          </button>
        </div>
      </section>


      {/* Video Model Overlay */}
      {activeVideoId && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300">
          <button
            onClick={() => setActiveVideoId(null)}
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
          >
            <span className="sr-only">Close</span>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <div className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

    </div>
  );
};