import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Quote, ArrowRight, Star } from 'lucide-react';


const featuredTestimonials = [
    {
        id: 1,
        name: "Alexandra Chen",
        role: "Master of Architecture, '18",
        quote: "Educave didn't just teach me to build walls; it taught me to break them. My thesis on sustainable urbanism is now a blueprint for three major cities.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
        color: "bg-neutral-950"
    },
    {
        id: 2,
        name: "Marcus Thorne",
        role: "PhD in Quantum Physics",
        quote: "The collaborative ecosystem here is unmatched. I found myself debating ethics with philosophers and coding with engineers. It changed how I see the universe.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
        color: "bg-neutral-900"
    },
    {
        id: 3,
        name: "Sarah Jenkins",
        role: "Student Body President",
        quote: "Leadership is forged in fire here. You aren't coddled; you are challenged. Every day is a test of character, and I wouldn't have it any other way.",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1200&auto=format&fit=crop",
        color: "bg-neutral-800"
    }
];

const gridTestimonials = [
    { name: "Dr. Aris Thorne", role: "Professor", text: "We challenge students to be conscious, not comfortable." },
    { name: "Elena Rodriguez", role: "Fine Arts", text: "The freedom to fail is the most valuable gift I received." },
    { name: "David Kim", role: "Alumni", text: "A rigorous intellectual gym for the mind." },
    { name: "Priya Patel", role: "Engineering", text: "Innovation is the default setting here." },
    { name: "James Wilson", role: "History", text: "History isn't just studied; it's made." },
    { name: "Sofia Rossi", role: "Economics", text: "Real-world impact from day one." },
];

export const TestimonialsPage2: React.FC = () => {
    const navigate = useNavigate();
    const onApply = () => navigate('/apply');
    return (
        <div className="min-h-screen bg-educave-950 text-white font-sans selection:bg-educave-500 selection:text-white">

            {/* Hero */}
            <section className="relative h-[45vh] min-h-[400px] bg-educave-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2000&auto=format&fit=crop"
                        alt="Voices"
                        className="w-full h-full object-cover opacity-20 scroll-scale-in"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-educave-900 via-educave-900/80 to-transparent"></div>
                    {/* Abstract Pattern */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16 h-full flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-6 scroll-fade-up">
                        <span className="w-12 h-0.5 bg-educave-700"></span>
                        <span className="text-xs font-bold tracking-[0.2em] text-educave-200 uppercase">
                            The Unfiltered Truth
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 scroll-fade-up delay-100">
                        Voices <span className="text-educave-200 italic">of Change</span>
                    </h1>
                    <p className="max-w-xl text-lg text-gray-300 leading-relaxed scroll-fade-up delay-200">
                        The collaborative ecosystem here is unmatched. Leadership is forged in fire here. Hear from the students, faculty, and alumni who are shaping the future.
                    </p>
                </div>
            </section>

            {/* 2. STACKING CARDS SECTION */}
            <div className="relative">
                {featuredTestimonials.map((item, index) => (
                    <section
                        key={item.id}
                        className={`sticky top-0 min-h-screen flex items-center justify-center py-20 px-4 md:px-8 lg:px-16 ${item.color} border-t border-white/10 shadow-2xl`}
                        style={{ zIndex: index + 1 }}
                    >
                        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Text Content */}
                            <div className="order-2 lg:order-1">
                                <Quote size={80} className="text-educave-500 mb-8 opacity-80" />
                                <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-12">
                                    "{item.quote}"
                                </h2>
                                <div className="flex items-center gap-6">
                                    <div className="h-px w-16 bg-white/30"></div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white uppercase tracking-wider">{item.name}</h3>
                                        <p className="text-educave-500 font-mono text-sm mt-1">{item.role}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Image */}
                            <div className="order-1 lg:order-2 relative group">
                                <div className="relative aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-educave-900/20 mix-blend-multiply"></div>

                                    {/* Decorative Frame */}
                                    <div className="absolute inset-0 border border-white/20 m-4"></div>
                                </div>
                                {/* Floating Number */}
                                <div className="absolute -top-12 -right-4 text-[10rem] font-black text-white/5 z-[-1]">
                                    0{index + 1}
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* 3. THE WALL OF TRUTH (Grid) */}
            <section className="bg-white text-black py-32 relative z-50">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="mb-20 text-center">
                        <h2 className="text-6xl md:text-8xl font-serif font-bold mb-6">The Verdict</h2>
                        <div className="w-24 h-1 bg-black mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
                        {gridTestimonials.map((item) => (
                            <div key={item.name} className="bg-white p-12 hover:bg-black hover:text-white transition-colors duration-500 group">
                                <div className="flex gap-1 mb-6">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <Star key={star} size={14} className="text-educave-500 fill-current" />
                                    ))}
                                </div>
                                <p className="text-xl font-serif leading-relaxed mb-8 group-hover:text-gray-200">"{item.text}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-black">
                                        {item.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm uppercase tracking-wide">{item.name}</p>
                                        <p className="text-xs text-gray-500 group-hover:text-gray-400">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-32 text-center">
                        <h3 className="text-4xl font-bold mb-8">Ready to join the conversation?</h3>
                        <button
                            onClick={onApply}
                            className="inline-flex items-center gap-4 px-12 py-6 bg-black text-white font-bold uppercase tracking-widest hover:bg-educave-900 transition-colors"
                        >
                            Apply Now <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
};
