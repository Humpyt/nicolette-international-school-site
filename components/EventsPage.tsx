import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Filter, Sparkles, Music, Trophy, BookOpen, Briefcase, ArrowRight } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';

interface Event {
   id: number;
   title: string;
   category: 'Academic' | 'Arts' | 'Sports' | 'Social' | 'Career';
   date: { day: string; month: string };
   time: string;
   location: string;
   img: string;
   desc: string;
}

import { useNavigate } from 'react-router-dom';

const featuredEvent = {
   id: 999,
   title: "Neon Nights: Annual Welcome Concert",
   category: "Social",
   date: "OCT 15",
   location: "University Amphitheater",
   time: "08:00 PM - Late",
   img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2000",
   desc: "Join 5,000+ students for the biggest night of the semester featuring top indie bands, food trucks, and light shows."
};

const events: Event[] = [
   {
      id: 1,
      title: 'Global Leadership Summit 2024',
      category: 'Academic',
      date: { day: '18', month: 'OCT' },
      time: '10:00 AM - 4:00 PM',
      location: 'Main Auditorium',
      img: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=800',
      desc: "Keynote speeches from world leaders and Fortune 500 CEOs on the future of ethical leadership."
   },
   {
      id: 2,
      title: 'Modernism: Art & Design Exhibition',
      category: 'Arts',
      date: { day: '22', month: 'OCT' },
      time: '09:00 AM - 6:00 PM',
      location: 'Creative Arts Center',
      img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800',
      desc: "A showcase of senior thesis projects featuring sculpture, digital media, and architectural models."
   },
   {
      id: 3,
      title: 'Innovate 2.0: Tech Hackathon',
      category: 'Academic',
      date: { day: '05', month: 'NOV' },
      time: '48 Hours Non-Stop',
      location: 'Tech Hub',
      img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800',
      desc: "Code, design, and pitch. Compete for $10,000 in prizes in our annual student hackathon."
   },
   {
      id: 4,
      title: 'Varsity Finals: Educave vs. State',
      category: 'Sports',
      date: { day: '12', month: 'NOV' },
      time: '06:00 PM Kickoff',
      location: 'Varsity Stadium',
      img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800',
      desc: "The biggest rivalry game of the year. Wear red, bring the noise, and support our team."
   },
   {
      id: 5,
      title: 'Fall Career & Internship Expo',
      category: 'Career',
      date: { day: '15', month: 'NOV' },
      time: '11:00 AM - 3:00 PM',
      location: 'Student Union',
      img: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800',
      desc: "Network with recruiters from Google, NASA, Tesla, and 50+ other top employers."
   },
   {
      id: 6,
      title: 'International Food Festival',
      category: 'Social',
      date: { day: '20', month: 'NOV' },
      time: '12:00 PM - 5:00 PM',
      location: 'Campus Green',
      img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800',
      desc: "Taste the world right here on campus. Featuring cuisines from over 30 student cultural clubs."
   }
];

export const EventsPage: React.FC = () => {
   const navigate = useNavigate();

   const onEventClick = (id: number) => navigate(`/events/${id}`);
   const [activeFilter, setActiveFilter] = useState<string>('All');

   const filteredEvents = React.useMemo(() =>
      activeFilter === 'All' ? events : events.filter(e => e.category === activeFilter),
      [activeFilter]
   );

   const categories = React.useMemo(() => [
      { name: 'All', icon: <Filter size={14} /> },
      { name: 'Academic', icon: <BookOpen size={14} /> },
      { name: 'Arts', icon: <Sparkles size={14} /> },
      { name: 'Sports', icon: <Trophy size={14} /> },
      { name: 'Social', icon: <Music size={14} /> },
      { name: 'Career', icon: <Briefcase size={14} /> }
   ], []);

   return (
      <div className="animate-in fade-in duration-700 bg-white min-h-screen font-sans">

         {/* 1. Creative Hero Section */}
         <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden bg-educave-950 border-b border-white/5">
            <div className="absolute inset-0">
               <SafeImage
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2000"
                  className="w-full h-full object-cover opacity-20 grayscale"
                  alt="Event Crowd"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-educave-950 via-educave-950/80 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
               <div className="max-w-4xl">
                  <div className="inline-flex items-center gap-3 mb-8 scroll-fade-up">
                     <span className="w-12 h-px bg-educave-400"></span>
                     <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-400">Calendar of Impact</span>
                  </div>
                  <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-[0.9] mb-12 tracking-tighter">
                     Moments <br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-300 via-educave-100 to-educave-400 italic">Redefined.</span>
                  </h1>
                  <p className="text-xl text-educave-200/60 max-w-2xl font-serif italic leading-relaxed scroll-fade-up delay-100">
                     "Witness the convergence of thought leadership, artistic expression, and athletic excellence across our vibrant campus community."
                  </p>
               </div>
            </div>

            {/* Floating Decorative Text */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 hidden lg:block opacity-[0.03] select-none pointer-events-none">
               <span className="text-[20rem] font-serif font-bold italic leading-none">Experience</span>
            </div>
         </section>

         {/* 2. Editorial Featured Spotlight */}
         <section className="relative z-20 -mt-16 mb-32 group">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div
                  onClick={() => onEventClick && onEventClick(featuredEvent.id)}
                  className="bg-educave-900 overflow-hidden rounded-sm shadow-2xl flex flex-col lg:flex-row cursor-pointer relative"
               >
                  {/* Image with overlay */}
                  <div className="lg:w-3/5 relative aspect-video lg:aspect-auto overflow-hidden">
                     <SafeImage
                        src={featuredEvent.img}
                        alt="Featured Event"
                        className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 ease-out"
                     />
                     <div className="absolute inset-0 bg-educave-900/20 mix-blend-multiply"></div>
                     <div className="absolute top-12 left-12">
                        <span className="px-6 py-2 bg-white text-educave-900 text-[10px] font-bold uppercase tracking-[0.3em] shadow-2xl">Headline Spotlight</span>
                     </div>
                  </div>

                  {/* Content area */}
                  <div className="lg:w-2/5 p-12 lg:p-20 flex flex-col justify-center bg-educave-900 border-l border-white/5 relative">
                     {/* Decorative background number */}
                     <div className="absolute bottom-0 right-0 opacity-5 -mb-4 -mr-4 select-none pointer-events-none">
                        <span className="text-[12rem] font-serif font-bold text-white">01</span>
                     </div>

                     <div className="flex items-center gap-4 mb-8">
                        <div className="h-px w-8 bg-educave-400"></div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-educave-400">{featuredEvent.category}</span>
                     </div>

                     <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-[1.1] tracking-tight group-hover:text-educave-200 transition-colors">
                        {featuredEvent.title}
                     </h2>

                     <p className="text-educave-200/60 mb-10 text-lg leading-relaxed font-serif italic">
                        "{featuredEvent.desc}"
                     </p>

                     <div className="flex flex-col gap-6 mb-12 border-y border-white/10 py-8">
                        <div className="flex items-center gap-4 text-white/70">
                           <Calendar size={18} className="text-educave-400" />
                           <span className="text-sm font-bold uppercase tracking-widest">{featuredEvent.date}</span>
                        </div>
                        <div className="flex items-center gap-4 text-white/70">
                           <MapPin size={18} className="text-educave-400" />
                           <span className="text-sm font-bold uppercase tracking-widest">{featuredEvent.location}</span>
                        </div>
                     </div>

                     <button className="inline-flex items-center gap-3 text-white text-[10px] font-bold uppercase tracking-[0.3em] group/btn">
                        Explore Event Details
                        <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                     </button>
                  </div>
               </div>
            </div>
         </section>

         {/* 3. Catalog Controls & Grid */}
         <section className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">

               {/* Controls Bar */}
               <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20 border-b border-gray-100 pb-12">
                  <div className="max-w-xl">
                     <h2 className="text-4xl font-serif font-bold text-educave-900 mb-4 tracking-tight">University <span className="italic text-educave-800">Archive</span>.</h2>
                     <p className="text-gray-500 font-serif leading-relaxed italic">
                        Filter our collective experiences by academic discipline or cultural significance.
                     </p>
                  </div>

                  <div className="flex flex-wrap gap-8">
                     {categories.map((cat) => (
                        <button
                           key={cat.name}
                           onClick={() => setActiveFilter(cat.name)}
                           className={`relative py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${activeFilter === cat.name ? 'text-educave-950' : 'text-gray-400 hover:text-educave-900'}`}
                        >
                           {cat.name}
                           {activeFilter === cat.name && (
                              <span className="absolute -bottom-[49px] left-0 w-full h-0.5 bg-educave-950 animate-in slide-in-from-left-full duration-500"></span>
                           )}
                        </button>
                     ))}
                  </div>
               </div>

               {/* Event Cards Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
                  {filteredEvents.map((event, index) => (
                     <div
                        key={event.id}
                        onClick={() => onEventClick && onEventClick(event.id)}
                        className="group cursor-pointer scroll-fade-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                     >
                        <div className="relative aspect-[4/5] overflow-hidden mb-8 rounded-sm bg-neutral-100 shadow-sm">
                           <SafeImage
                              src={event.img}
                              alt={event.title}
                              className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                           />
                           <div className="absolute inset-0 bg-educave-900/5 mix-blend-multiply"></div>

                           {/* Date floating badge */}
                           <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-4 shadow-xl">
                              <span className="block text-2xl font-serif font-bold text-educave-900 leading-none mb-1">{event.date.day}</span>
                              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">{event.date.month}</span>
                           </div>
                        </div>

                        <div className="space-y-4">
                           <div className="flex items-center gap-3">
                              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-educave-700">{event.category}</span>
                              <div className="h-px flex-1 bg-gray-100"></div>
                           </div>
                           <h3 className="text-2xl font-serif font-bold text-educave-900 leading-tight group-hover:text-educave-800 transition-all">
                              {event.title}
                           </h3>
                           <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed font-serif italic mb-6">
                              "{event.desc}"
                           </p>
                           <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                              <div className="flex items-center gap-2">
                                 <Clock size={12} className="text-educave-800" /> {event.time}
                              </div>
                              <div className="flex items-center gap-2">
                                 <MapPin size={12} className="text-educave-800" /> {event.location}
                              </div>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Admission Form Section */}
         <section className="py-32 bg-neutral-50 border-t border-gray-100">
            <AdmissionForm />
         </section>
      </div>
   );
};