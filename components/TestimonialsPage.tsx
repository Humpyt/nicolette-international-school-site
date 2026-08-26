import React, { useState } from 'react';
import { Quote, Play, Star, ArrowRight, ChevronLeft, ChevronRight, Share2, X } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';

interface Testimonial {
    id: number;
    name: string;
    role: string;
    program: string;
    image: string;
    quote: string;
    company: string;
    rating: number;
    social?: {
        platform: 'linkedin' | 'twitter' | 'instagram';
        url: string;
    };
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Class of 2019",
        program: "Computer Science",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
        quote: "Educave didn't just teach me to code; it taught me to solve problems that matter. I'm now leading a team at a major tech firm, and I use the leadership skills I learned here every single day.",
        company: "TechGiant Inc.",
        rating: 5,
        social: { platform: 'linkedin', url: '#' }
    },
    {
        id: 2,
        name: "Marcus Thorne",
        role: "Class of 2021",
        program: "Business Admin",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
        quote: "The network I built at Educave is my most valuable asset. The professors are mentors for life, and my classmates are now my business partners.",
        company: "Founder, Thorne Ventures",
        rating: 5,
        social: { platform: 'twitter', url: '#' }
    },
    {
        id: 3,
        name: "Dr. Elena Rodriguez",
        role: "Class of 2015",
        program: "Biomedical Science",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
        quote: "From the labs to the lecture halls, every moment was designed to challenge us. I felt prepared for medical school from day one.",
        company: "City General Hospital",
        rating: 5,
        social: { platform: 'linkedin', url: '#' }
    },
    {
        id: 4,
        name: "James Chen",
        role: "Class of 2022",
        program: "Fine Arts",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
        quote: "Finding my artistic voice was a journey, and Educave provided the map. The studio facilities are world-class.",
        company: "Freelance Illustrator",
        rating: 5,
        social: { platform: 'instagram', url: '#' }
    },
    {
        id: 5,
        name: "Aisha Patel",
        role: "Class of 2020",
        program: "International Relations",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
        quote: "The global perspective embedded in the curriculum opened my eyes. I'm now working with NGOs to make a real difference.",
        company: "Global Relief Fund",
        rating: 5,
        social: { platform: 'linkedin', url: '#' }
    },
    {
        id: 6,
        name: "David Kim",
        role: "Class of 2018",
        program: "Engineering",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
        quote: "Rigorous, demanding, and incredibly rewarding. Educave pushed me to my limits and showed me what I was capable of.",
        company: "Structural Dynamics",
        rating: 5,
        social: { platform: 'linkedin', url: '#' }
    }
];

const videoStories = [
    {
        id: 1,
        name: "The Innovators",
        desc: "How three students launched a startup from their dorm room.",
        thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
        duration: "3:45",
        youtubeId: "go7QYaQR494"
    },
    {
        id: 2,
        name: "Art in Motion",
        desc: "A behind-the-scenes look at the annual graduate showcase.",
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
        duration: "4:20",
        youtubeId: "go7QYaQR494"
    },
    {
        id: 3,
        name: "Science for Good",
        desc: "Research projects that are changing the local community.",
        thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop",
        duration: "5:10",
        youtubeId: "go7QYaQR494"
    }
];

import { useNavigate } from 'react-router-dom';

export const TestimonialsPage: React.FC = () => {
    const navigate = useNavigate();

    const onNavigate = (page: string) => navigate(`/${page}`);
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
    const [testimonialIndex, setTestimonialIndex] = useState(0);

    const nextFeatured = () => setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    const prevFeatured = () => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    const currentFeatured = testimonials[testimonialIndex] || testimonials[0];
    if (!currentFeatured) return null;

    return (
        <div className="animate-in fade-in duration-700 bg-white min-h-screen font-sans selection:bg-educave-500 selection:text-white">

            {/* 1. Cinematic Hero Section */}
            <section className="relative h-[80vh] flex items-center overflow-hidden bg-educave-950">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/campus-images/testimonials-hero.jpg"
                        alt="Students"
                        className="w-full h-full object-cover opacity-40 grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-educave-950 via-educave-950/80 to-transparent"></div>
                </div>

                <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full animate-in slide-in-from-bottom-4 duration-700">
                            <span className="w-2 h-2 rounded-full bg-educave-500 animate-pulse"></span>
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">Voice of the Future</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-[0.9] tracking-tighter mb-8 italic">
                            Infinite <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-400 to-educave-100 not-italic">Legacy.</span>
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-xl mb-12 font-light">
                            Witness the transformative journeys of our global community. From local challenges to international impact.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <button
                                onClick={() => onNavigate?.('apply')}
                                className="px-10 py-5 bg-white text-educave-950 text-[10px] font-bold uppercase tracking-widest hover:bg-educave-500 hover:text-white transition-all duration-500 shadow-2xl"
                            >
                                Share Your Story
                            </button>
                            <button className="flex items-center gap-4 group">
                                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-educave-950 transition-all duration-500">
                                    <Play size={20} fill="currentColor" />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white">Watch Trailer</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Vertical Decorative Label */}
                <div className="absolute right-8 bottom-32 hidden lg:block origin-bottom-right -rotate-90">
                    <span className="text-[10px] font-bold uppercase tracking-[1em] text-white/20 whitespace-nowrap">EXTRACURRICULAR EXCELLENCE • SINCE 1925</span>
                </div>
            </section>

            {/* 2. The Spotlight: Compact Editorial Story */}
            <section className="relative py-24 z-20">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="max-w-5xl mx-auto bg-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden group border border-gray-100/50">
                        <div className="flex flex-col lg:flex-row">

                            {/* Visual Portrait - Narrower and Shorter */}
                            <div className="lg:w-1/4 relative h-[350px] lg:h-auto overflow-hidden bg-stone-100">
                                <SafeImage
                                    src={currentFeatured.image}
                                    alt={currentFeatured.name}
                                    className="grayscale group-hover:grayscale-0 transition-all duration-1000 opacity-90 group-hover:opacity-100 scale-105 group-hover:scale-100"
                                />
                                <div className="absolute inset-0 bg-educave-950/20 mix-blend-overlay"></div>

                                <div className="absolute bottom-6 left-6 text-white z-10">
                                    <div className="h-0.5 w-8 bg-educave-500 mb-2"></div>
                                    <p className="font-serif text-xl font-bold tracking-tight">{currentFeatured.name}</p>
                                </div>
                            </div>

                            {/* Content side - Reduced Padding and Font Size */}
                            <div className="lg:w-3/4 p-8 lg:p-14 flex flex-col justify-center relative bg-white">
                                <Quote className="text-educave-500/5 absolute -top-8 -left-8" size={180} />

                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-educave-500">Perspective 0{testimonialIndex + 1}</span>
                                    </div>

                                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-medium text-educave-950 leading-snug mb-8 tracking-tight italic">
                                        "{currentFeatured.quote}"
                                    </h2>

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pt-8 border-t border-gray-50">
                                        <div className="flex flex-col gap-0.5">
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-educave-600">{currentFeatured.role}</p>
                                            <p className="text-[11px] text-gray-400 font-serif italic">{currentFeatured.company}</p>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={prevFeatured}
                                                className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-educave-950 hover:bg-educave-950 hover:text-white transition-all duration-500"
                                            >
                                                <ChevronLeft size={20} />
                                            </button>
                                            <button
                                                onClick={nextFeatured}
                                                className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-educave-950 hover:bg-educave-950 hover:text-white transition-all duration-500"
                                            >
                                                <ChevronRight size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. The Grid: Dynamic Masonry Layout */}
            <section className="py-32 bg-stone-50 overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
                        <div className="max-w-2xl text-left">
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-500 mb-6 block">Alumni Chronicles</span>
                            <h2 className="text-5xl md:text-7xl font-serif font-bold text-educave-950 leading-[0.9] tracking-tighter">
                                The Master <br /> <span className="italic text-gray-400">Class.</span>
                            </h2>
                        </div>
                        <div className="flex flex-col items-end gap-4">
                            <div className="flex -space-x-4 mb-4">
                                {testimonials.map((t, idx) => (
                                    <img key={idx} src={t.image} className="w-12 h-12 rounded-full border-4 border-stone-50 object-cover" alt="" />
                                ))}
                                <div className="w-12 h-12 rounded-full border-4 border-stone-50 bg-educave-950 flex items-center justify-center text-[10px] font-bold text-white">
                                    +5K
                                </div>
                            </div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Join the Global Collective</p>
                        </div>
                    </div>

                    <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12">
                        {testimonials.map((t) => (
                            <div
                                key={t.id}
                                className="break-inside-avoid bg-white p-12 hover:shadow-2xl transition-all duration-700 group relative border border-gray-50 flex flex-col items-start text-left"
                            >
                                <div className="absolute top-0 left-0 w-1 h-0 bg-educave-500 group-hover:h-full transition-all duration-700"></div>

                                <div className="flex justify-between w-full mb-10">
                                    <div className="flex gap-1">
                                        {[...Array(5)].map((_, idx) => (
                                            <Star key={idx} size={10} className="text-educave-500 fill-educave-500" />
                                        ))}
                                    </div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-300 group-hover:text-educave-500 transition-colors">#{t.id.toString().padStart(2, '0')}</div>
                                </div>

                                <p className="text-xl font-serif leading-relaxed text-gray-800 mb-10 italic">
                                    "{t.quote}"
                                </p>

                                <div className="flex items-center gap-5 mt-auto pt-10 border-t border-gray-100 w-full text-left">
                                    <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                                    <div>
                                        <h5 className="font-bold text-educave-950 text-sm mb-1">{t.name}</h5>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-educave-600">{t.program}</p>
                                    </div>
                                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 group-hover:duration-500">
                                        <button className="text-gray-400 hover:text-educave-950"><Share2 size={16} /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Film Archive: High-End Video Section */}
            <section className="py-32 bg-educave-950 text-white selection:bg-white selection:text-educave-950 overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center mb-32">
                        <div className="lg:col-span-5 text-left">
                            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-educave-400 mb-8 block">Campus Chronicles</span>
                            <h2 className="text-6xl md:text-8xl font-serif font-bold leading-tight tracking-tighter mb-12 italic">
                                Motion <br /> <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Stories.</span>
                            </h2>
                            <p className="text-xl text-gray-400 font-light leading-relaxed mb-12 max-w-sm">
                                Experience the atmosphere, the intensity, and the joy of campus life through our curated film archive.
                            </p>
                            <button className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] group">
                                <span className="pb-1 border-b border-white group-hover:border-educave-400 group-hover:text-educave-400 transition-all">View All episodes</span>
                                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="relative aspect-video rounded-sm overflow-hidden group">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
                                    className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-1000"
                                    alt="Main Video"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <button
                                        onClick={() => setActiveVideoId("go7QYaQR494")}
                                        className="w-32 h-32 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md bg-white/5 hover:bg-white hover:text-educave-950 transition-all duration-700"
                                    >
                                        <Play fill="currentColor" size={40} />
                                    </button>
                                </div>
                                <div className="absolute bottom-10 left-10">
                                    <span className="text-[10px] font-bold uppercase tracking-widest bg-educave-500 px-4 py-2">Editors Pick</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {videoStories.map((video, idx) => (
                            <div
                                key={video.id}
                                className="group cursor-pointer text-left"
                                onClick={() => setActiveVideoId(video.youtubeId)}
                            >
                                <div className="relative aspect-[4/3] mb-8 overflow-hidden">
                                    <img src={video.thumbnail} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" alt="" />
                                    <div className="absolute inset-0 bg-educave-950/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
                                        <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center text-white">
                                            <Play size={20} fill="currentColor" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-6 left-6 text-[10px] font-bold uppercase tracking-widest text-white/60 font-mono">
                                        EPS {idx + 1} // {video.duration}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-serif font-bold mb-3 italic tracking-tight">{video.name}</h3>
                                <p className="text-gray-500 text-sm font-light leading-relaxed">{video.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Modal Overlay */}
            {activeVideoId && (
                <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
                    <button
                        onClick={() => setActiveVideoId(null)}
                        className="absolute top-10 right-10 text-white hover:text-educave-500 transition-colors"
                    >
                        <X size={40} />
                    </button>
                    <div className="w-full max-w-6xl aspect-video shadow-2xl relative">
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

            {/* 5. Metrics: Minimalist Impact Stats */}
            <section className="py-48 bg-white overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24">
                        {[
                            { label: "Global Network", val: "50k", unit: "Alumni" },
                            { label: "Placement Rate", val: "95", unit: "% Grad" },
                            { label: "Academic Trust", val: "98", unit: "% Sat" },
                            { label: "Our History", val: "125", unit: "Years" }
                        ].map((s) => (
                            <div key={s.label} className="flex flex-col items-start group text-left">
                                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-300 mb-6 group-hover:text-educave-500 transition-colors">Statistical Fact</span>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-7xl md:text-8xl font-serif font-bold text-educave-950 tracking-tighter">{s.val}</span>
                                    <span className="text-2xl font-serif italic text-educave-500">{s.unit}</span>
                                </div>
                                <div className="h-px w-full bg-gray-100 mb-6">
                                    <div className="h-full w-0 bg-educave-950 group-hover:w-full transition-all duration-1000 ease-out"></div>
                                </div>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="pb-24">
                <AdmissionForm />
            </section>
        </div>
    );
};
