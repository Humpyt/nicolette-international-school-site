import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const testimonials = [
        {
            id: 1,
            name: "Alexandra Chen",
            role: "Stanford University '23",
            program: "Robotics Track",
            quote: "The mentorship I received at Educave gave me the confidence to pursue astrophysics. It wasn't just school; it was a launchpad.",
            image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop",
            stats: { label: "Scholarship", value: "$45k" }
        },
        {
            id: 2,
            name: "Marcus Thorne",
            role: "Parent of Alumni",
            program: "Class of 2024",
            quote: "We looked at every prep school in the state. Educave was the only one that focused on character as much as calculus.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
            stats: { label: "Satisfaction", value: "10/10" }
        },
        {
            id: 3,
            name: "Sarah Jenkins",
            role: "Tech Entrepreneur",
            program: "Alumni '18",
            quote: "The Innovation Hub taught me that failure is just data. Today, I run my own startup, and I use lessons from Educave every day.",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
            stats: { label: "Funding", value: "Series A" }
        }
    ];

    const handleNext = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setTimeout(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
            setIsAnimating(false);
        }, 500);
    };

    const handlePrev = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setTimeout(() => {
            setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
            setIsAnimating(false);
        }, 500);
    };

    return (
        <div className="px-4 md:px-6 mb-6">
            <section className="bg-stone-900 rounded-[2.5rem] py-20 md:py-0 relative overflow-hidden text-white min-h-[700px] flex items-center">

                {/* Background Image (Blurred) */}
                <div className="absolute inset-0 z-0">
                    {testimonials[activeIndex] && (
                        <img
                            src={testimonials[activeIndex].image}
                            alt="Background"
                            className={`w-full h-full object-cover opacity-20 blur-3xl transition-all duration-1000 scale-110 ${isAnimating ? 'opacity-0' : 'opacity-20'}`}
                        />
                    )}
                    <div className="absolute inset-0 bg-stone-900/60"></div>
                </div>

                <div className="container mx-auto px-8 md:px-16 relative z-10 w-full">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">

                        {/* Left: Image Card */}
                        <div className="w-full lg:w-5/12 relative">
                            {testimonials[activeIndex] && (
                                <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl group">
                                    <img
                                        src={testimonials[activeIndex].image}
                                        alt={testimonials[activeIndex].name}
                                        className={`w-full h-full object-cover transition-all duration-700 ${isAnimating ? 'scale-110 blur-sm grayscale' : 'scale-100 blur-0 grayscale-0'}`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                                    {/* Floating Stats */}
                                    <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl">
                                        <div className="text-2xl font-bold font-serif">{testimonials[activeIndex].stats.value}</div>
                                        <div className="text-[10px] uppercase tracking-widest opacity-80">{testimonials[activeIndex].stats.label}</div>
                                    </div>

                                    <div className="absolute bottom-8 left-8">
                                        <div className="flex gap-1 mb-2">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={`star-${i}`} size={16} className="text-yellow-400 fill-yellow-400" />
                                            ))}
                                        </div>
                                        <div className="text-sm font-bold uppercase tracking-widest text-educave-600 mb-1">{testimonials[activeIndex].program}</div>
                                        <div className="text-2xl font-serif font-bold">{testimonials[activeIndex].name}</div>
                                        <div className="text-sm opacity-70">{testimonials[activeIndex].role}</div>
                                    </div>
                                </div>
                            )}

                            {/* Decorative Elements */}
                            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-educave-700 rounded-full flex items-center justify-center z-20 shadow-xl">
                                <Quote size={32} className="text-white fill-white" />
                            </div>
                        </div>

                        {/* Right: Content */}
                        <div className="w-full lg:w-7/12">
                            <div className={`transition-all duration-500 transform ${isAnimating ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'}`}>
                                <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-10">
                                    "{testimonials[activeIndex]?.quote}"
                                </h2>

                                <div className="flex items-center gap-8">
                                    <div className="flex gap-4">
                                        <button
                                            onClick={handlePrev}
                                            className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-stone-900 transition-all group"
                                        >
                                            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                                        </button>
                                        <button
                                            onClick={handleNext}
                                            className="w-14 h-14 rounded-full bg-white text-stone-900 flex items-center justify-center hover:bg-educave-700 hover:text-white transition-all group shadow-lg shadow-white/10"
                                        >
                                            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>

                                    <div className="h-px bg-white/20 flex-grow"></div>

                                    <div className="text-right">
                                        <div className="text-3xl font-bold font-serif">0{activeIndex + 1}</div>
                                        <div className="text-xs uppercase tracking-widest opacity-50">/ 0{testimonials.length}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};
