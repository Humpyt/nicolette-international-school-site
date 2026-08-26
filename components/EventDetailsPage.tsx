import React from 'react';
import { ChevronLeft, Calendar, Clock, MapPin, Facebook, Twitter, Linkedin, AlertCircle, ArrowRight } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';

interface EventDetail {
   id: number;
   title: string;
   category: string;
   date: string;
   time: string;
   location: string;
   price: string;
   image: string;
   description: string[];
   agenda: { time: string; activity: string }[];
   speakers: { name: string; role: string; img: string }[];
   tags: string[];
}

import { useParams, useNavigate } from 'react-router-dom';

// Mock Data mimicking a backend
const eventsData: Record<number, EventDetail> = {
   999: {
      id: 999,
      title: "Neon Nights: Annual Welcome Concert",
      category: "Social",
      date: "Saturday, Oct 15, 2024",
      time: "08:00 PM - 11:30 PM",
      location: "University Amphitheater",
      price: "Free for Students",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2000&auto=format&fit=crop",
      description: [
         "Kick off the semester with Educave's biggest social event of the year! 'Neon Nights' brings together the entire student body for an evening of live music, vibrant light shows, and community celebration.",
         "Featuring performances by top regional indie bands and a headline DJ set, the amphitheater will be transformed into a glowing spectacle. Don't forget to wear your brightest neon gear!",
         "Food trucks from around the city will be serving late-night bites, and the Student Union will host a chill-out zone with bean bags and acoustic sets for those wanting a break from the dance floor."
      ],
      agenda: [
         { time: "07:30 PM", activity: "Doors Open & Food Trucks" },
         { time: "08:00 PM", activity: "Opening Act: The Scholars (Student Band)" },
         { time: "09:00 PM", activity: "Main Support: Indie Rock Collective" },
         { time: "10:00 PM", activity: "Headline DJ Set & Light Show" },
         { time: "11:30 PM", activity: "Event Concludes" }
      ],
      speakers: [
         { name: "DJ Spark", role: "Headliner", img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&fit=crop" },
         { name: "Lisa Chen", role: "Student Union President", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&fit=crop" }
      ],
      tags: ["Music", "Festival", "Food", "Nightlife"]
   },
   1: {
      id: 1,
      title: "Global Leadership Summit 2024",
      category: "Academic",
      date: "Friday, Oct 18, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Main Auditorium",
      price: "$25 (Public) / Free (Students)",
      image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=2000&auto=format&fit=crop",
      description: [
         "The Global Leadership Summit is Educave's premier academic conference, bringing together thought leaders, policymakers, and industry titans to discuss the challenges of the 21st century.",
         "This year's theme, 'Ethical Leadership in a Digital Age,' explores how technology is reshaping governance, corporate responsibility, and social justice.",
         "Attendees will have the opportunity to participate in Q&A sessions, network during the luncheon, and attend breakout workshops focused on specific industries."
      ],
      agenda: [
         { time: "09:30 AM", activity: "Registration & Coffee" },
         { time: "10:00 AM", activity: "Keynote: The Future of Ethics" },
         { time: "11:30 AM", activity: "Panel Discussion: AI & Governance" },
         { time: "01:00 PM", activity: "Networking Lunch" },
         { time: "02:30 PM", activity: "Breakout Workshops" }
      ],
      speakers: [
         { name: "Dr. James Wilson", role: "Provost", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&fit=crop" },
         { name: "Elena Rodriguez", role: "Dean of Sciences", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=200&fit=crop" }
      ],
      tags: ["Leadership", "Business", "Politics", "Networking"]
   }
};

export const EventDetailsPage: React.FC = () => {
   const { eventId } = useParams<{ eventId: string }>();
   const navigate = useNavigate();
   const eventIdNumber = eventId ? parseInt(eventId) : 1;
   const event = eventsData[eventIdNumber] || eventsData[1];

   const onBack = () => navigate('/events');


   const scrollToApply = () => {
      const element = document.getElementById('enrollment-form');
      if (element) {
         element.scrollIntoView({ behavior: 'smooth' });
      } else {
         navigate('/apply');
      }
   };

   return (
      <div className="animate-in fade-in duration-700 font-sans bg-white min-h-screen">

         {/* Top Header Strip - Editorial Style */}
         <div className="bg-educave-950/95 backdrop-blur-md py-4 border-b border-white/10 sticky top-0 z-[100]">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 flex items-center justify-between">
               <button
                  onClick={onBack}
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em] group"
               >
                  <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                  Back to Calendar
               </button>
               <div className="hidden md:flex items-center gap-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-educave-400">{event!.category}</span>
                  <div className="h-4 w-px bg-white/10"></div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">{event!.date}</span>
               </div>
               <button
                  onClick={scrollToApply}
                  className="bg-white text-educave-950 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-educave-100 transition-colors shadow-lg"
               >
                  Book Tickets
               </button>
            </div>
         </div>

         {/* 1. Creative Hero: High-Impact Typography */}
         <section className="relative pt-20 pb-32 overflow-hidden border-b border-gray-100 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
               <div className="w-full lg:w-3/5">
                  <div className="inline-flex items-center gap-3 mb-8 scroll-fade-up">
                     <span className="w-12 h-px bg-educave-800"></span>
                     <span className="text-xs font-bold uppercase tracking-[0.3em] text-educave-800">Exclusive Event</span>
                  </div>
                  <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-educave-900 leading-[0.9] mb-8 tracking-tighter">
                     {event!.title.split(':').map((part, i) => (
                        <React.Fragment key={i}>
                           {i > 0 && <br />}
                           <span className={i > 0 ? "text-transparent bg-clip-text bg-gradient-to-r from-educave-900 to-educave-600 italic" : ""}>{part.trim()}</span>
                        </React.Fragment>
                     ))}
                  </h1>
                  <p className="text-xl text-gray-500 max-w-2xl font-serif italic leading-relaxed mb-12 scroll-fade-up delay-100">
                     "{event!.description[0]}"
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-gray-100 scroll-fade-up delay-200">
                     <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                           <Calendar size={12} className="text-educave-800" />
                           <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Chronology</span>
                        </div>
                        <p className="text-sm font-bold text-educave-900">{event!.date}</p>
                     </div>
                     <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                           <Clock size={12} className="text-educave-800" />
                           <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Duration</span>
                        </div>
                        <p className="text-sm font-bold text-educave-900">{event!.time}</p>
                     </div>
                     <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                           <MapPin size={12} className="text-educave-800" />
                           <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Venue</span>
                        </div>
                        <p className="text-sm font-bold text-educave-900">{event!.location}</p>
                     </div>
                  </div>
               </div>
               <div className="w-full lg:w-2/5">
                  <div className="relative group">
                     {/* Decorative frame */}
                     <div className="absolute inset-0 border-[20px] border-educave-950/5 -m-6 pointer-events-none"></div>
                     <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl relative">
                        <SafeImage
                           src={event!.image}
                           alt={event!.title}
                           className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                        />
                        <div className="absolute inset-0 bg-educave-900/10 mix-blend-overlay"></div>
                     </div>
                     <div className="absolute -bottom-8 -right-8 bg-educave-800 text-white p-8 rounded-sm shadow-2xl hidden md:block animate-bounce-slow">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Admission</p>
                        <p className="text-2xl font-serif font-bold italic">{event!.price}</p>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 2. Main Narrative & Detail Grid */}
         <section className="py-32 bg-neutral-50">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

                  {/* Left: Narrative Content */}
                  <div className="lg:col-span-8 space-y-24">

                     {/* Story/Description */}
                     <div className="max-w-3xl">
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-800 mb-8 border-b border-gray-200 pb-4">The Narrative</h2>
                        <div className="space-y-8">
                           {event!.description.slice(1).map((para, i) => (
                              <p key={i} className="text-xl text-gray-600 font-serif leading-relaxed italic last:text-gray-900 last:not-italic last:text-lg last:font-sans">
                                 {para}
                              </p>
                           ))}
                        </div>

                        <div className="flex flex-wrap gap-3 mt-12">
                           {event!.tags.map((tag, i) => (
                              <span key={i} className="px-4 py-1.5 bg-white border border-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-500 rounded-sm hover:border-educave-800 hover:text-educave-800 transition-all cursor-default shadow-sm">
                                 {tag}
                              </span>
                           ))}
                        </div>
                     </div>

                     {/* Schedule: Timeline Style */}
                     <div>
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-800 mb-12 border-b border-gray-200 pb-4 italic">Chronological Order</h2>
                        <div className="grid grid-cols-1 gap-12 relative">
                           {/* Decorative Vertical Line */}
                           <div className="absolute left-0 lg:left-32 top-0 bottom-0 w-px bg-gray-200"></div>

                           {event!.agenda.map((item, i) => (
                              <div key={i} className="flex flex-col lg:flex-row items-start relative pl-8 lg:pl-0">
                                 {/* Dot */}
                                 <div className="absolute left-[-4px] lg:left-[124px] top-1.5 w-2.5 h-2.5 rounded-full bg-educave-900 border-2 border-white shadow-sm z-10"></div>

                                 <div className="lg:w-32 lg:pr-8 lg:text-right mb-2 lg:mb-0">
                                    <span className="text-[11px] font-bold text-educave-800 tracking-widest font-serif">{item.time}</span>
                                 </div>
                                 <div className="lg:flex-1 lg:pl-12 flex flex-col">
                                    <h4 className="text-2xl font-serif font-bold text-educave-900 tracking-tight leading-none mb-2">{item.activity}</h4>
                                    <span className="w-12 h-0.5 bg-educave-800/10 mb-4"></span>
                                    <p className="text-sm text-gray-500 max-w-md">Experience a curated session designed to foster innovation and community engagement.</p>
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>

                     {/* Venue/Location - Creative Section */}
                     <div>
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-800 mb-12 border-b border-gray-200 pb-4">The Setting</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                           <div className="space-y-6">
                              <h3 className="text-4xl font-serif font-bold text-educave-900">{event!.location}</h3>
                              <p className="text-gray-600 leading-relaxed italic font-serif">
                                 Our designated venue combines historical architecture with state-of-the-art facilities, providing the perfect backdrop for this significant gathering.
                              </p>
                              <div className="flex items-center gap-4 text-educave-800 font-bold text-xs uppercase tracking-widest">
                                 <MapPin size={20} />
                                 <span>Main Campus, Educave District</span>
                              </div>
                           </div>
                           <div className="relative group overflow-hidden rounded-sm aspect-video shadow-xl">
                              <SafeImage
                                 src="/campus-images/auditorium.jpg"
                                 className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-110 transition-all duration-1000"
                                 alt="Main Auditorium"
                              />
                              <div className="absolute inset-0 bg-educave-900/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                           </div>
                        </div>
                     </div>

                  </div>

                  {/* Right: Metadata Sidebar */}
                  <div className="lg:col-span-4 space-y-12">

                     {/* Speakers Column */}
                     <div className="bg-white p-10 border border-gray-100 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-educave-50 rounded-full blur-3xl group-hover:bg-educave-100 transition-colors"></div>
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-educave-900 border-b border-gray-100 pb-6 mb-8 relative z-10">Guest Curators</h3>
                        <div className="space-y-10 relative z-10">
                           {event!.speakers.map((speaker, i) => (
                              <div key={i} className="flex flex-col gap-6 group/item">
                                 <div className="w-full aspect-square overflow-hidden rounded-sm">
                                    <SafeImage src={speaker.img} alt={speaker.name} className="w-full h-full object-cover grayscale group-hover/item:grayscale-0 transition-all duration-700" />
                                 </div>
                                 <div>
                                    <h4 className="text-2xl font-serif font-bold text-educave-900 mb-1">{speaker.name}</h4>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-educave-600">{speaker.role}</p>
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>

                     {/* Register CTA */}
                     <div className="bg-educave-950 p-12 text-white relative overflow-hidden rounded-sm shadow-2xl">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-educave-800 rounded-full blur-[60px] opacity-40 -translate-y-1/2 translate-x-1/2"></div>
                        <h4 className="text-3xl font-serif font-bold mb-6 italic">Secure Your Presence.</h4>
                        <p className="text-sm text-educave-200/70 mb-10 leading-relaxed font-light">
                           Join us for an unforgettable experience. Attendance is limited to ensure a quality engagement for all participants.
                        </p>
                        <button
                           onClick={scrollToApply}
                           className="w-full py-4 bg-white text-educave-950 text-xs font-bold uppercase tracking-[0.2em] hover:bg-educave-50 transition-all mb-6 flex items-center justify-center gap-3 group"
                        >
                           Register Seat <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <div className="flex items-center justify-center gap-6 pt-4 border-t border-white/10">
                           <button className="text-white/40 hover:text-white transition-colors"><Facebook size={18} /></button>
                           <button className="text-white/40 hover:text-white transition-colors"><Twitter size={18} /></button>
                           <button className="text-white/40 hover:text-white transition-colors"><Linkedin size={18} /></button>
                        </div>
                     </div>

                     {/* Help/Inquiry */}
                     <div className="p-10 border border-gray-100 rounded-sm bg-white">
                        <div className="flex items-center gap-4 mb-6 text-educave-800">
                           <AlertCircle size={24} />
                           <h4 className="text-[10px] font-bold uppercase tracking-widest text-educave-900">Inquiries</h4>
                        </div>
                        <p className="text-sm text-gray-500 italic mb-6 leading-relaxed font-serif">
                           "For special accommodations or group reservations, our concierge team is at your disposal."
                        </p>
                        <a href="mailto:curator@educave.edu" className="text-[10px] font-bold uppercase tracking-widest text-educave-800 border-b border-educave-800/30 pb-1 hover:border-educave-800 transition-all">
                           curator@educave.edu
                        </a>
                     </div>

                  </div>
               </div>
            </div>
         </section>

         {/* Admission Form Section */}
         <section id="enrollment-form" className="py-20 bg-white border-t border-gray-100">
            <AdmissionForm />
         </section>
      </div>
   );
};
