import React from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';

export const ContactPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-stone-50 font-sans selection:bg-educave-900 selection:text-white">

            {/* 1. Hero Section: Editorial Split */}
            <section className="relative pt-20 border-b border-gray-200" aria-labelledby="contact-heading">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="flex flex-col lg:flex-row min-h-[70vh]">

                        {/* Left: Typography & Intro */}
                        <div className="w-full lg:w-1/2 py-16 lg:py-24 pr-0 lg:pr-16 flex flex-col justify-center">
                            <div className="flex items-center gap-2 mb-8">
                                <span className="w-8 h-px bg-educave-800"></span>
                                <span className="text-xs font-bold uppercase tracking-widest text-educave-800">Contact</span>
                            </div>

                            <h1 id="contact-heading" className="text-6xl md:text-8xl font-serif font-bold text-educave-900 leading-[0.9] tracking-tighter mb-8">
                                COME AND <br />
                                SEE OUR <br />
                                <span className="italic text-gray-400">COMMUNITY.</span>
                            </h1>

                            <p className="text-lg text-gray-600 font-serif leading-relaxed max-w-md mb-12">
                                "Come and see our secure, comfortable setting in Mpererwe — where children feel supported and valued."
                            </p>

                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-widest text-educave-900 mb-2">General Enquiries</h3>
                                    <p className="text-gray-500 text-sm">info@nicoletteinternationalschool.com</p>
                                    <p className="text-gray-500 text-sm">+256 393 248 905</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-widest text-educave-900 mb-2">Admissions &amp; Finance</h3>
                                    <p className="text-gray-500 text-sm">admissions@acaciaschool.org</p>
                                    <p className="text-gray-500 text-sm">finance@acaciaschool.org</p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Image (Artistic/Grayscale) */}
                        <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-full border-l border-gray-200">
                            <div className="absolute inset-0 overflow-hidden group">
                                <img
                                    src="https://static.wixstatic.com/media/1bec3b_439e60ea560f4a1bb9eae52bd5295a93~mv2.jpg/v1/fill/w_1600,h_1400,al_c,q_90/contact-hero.jpg"
                                    alt="Life at Acacia International School"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 scale-100"
                                />
                                <div className="absolute inset-0 bg-educave-900/10 mix-blend-multiply pointer-events-none"></div>

                                <div className="absolute bottom-8 left-8 bg-white p-6 border border-gray-100 shadow-xl max-w-xs hidden md:block">
                                    <p className="font-serif italic text-gray-800 text-lg">"A warm, engaged community in the heart of Kampala."</p>
                                    <p className="text-xs font-bold uppercase tracking-widest text-educave-800 mt-2">— The Acacia Family</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 2. The Form & Map Section: Minimalist Grid */}
            <section className="bg-white">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="flex flex-col lg:flex-row">

                        {/* Left: The Form (Clean, Sharp) */}
                        <div className="w-full lg:w-7/12 py-20 lg:pr-20 border-r border-gray-100">
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 block">Inquiry Form</span>
                            <h2 className="text-4xl font-serif font-bold text-educave-900 mb-12">Send a Message</h2>

                            <form className="space-y-10" noValidate>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="group relative">
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            aria-required="true"
                                            autoComplete="name"
                                            className="peer w-full border-b border-gray-300 py-3 text-educave-900 focus:border-educave-900 focus:outline-none bg-transparent transition-colors placeholder-transparent"
                                            placeholder="Name"
                                        />
                                        <label htmlFor="name" className="absolute left-0 -top-3.5 text-xs font-bold uppercase tracking-widest text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-educave-900">
                                            Full Name <span className="text-educave-800" aria-label="required">*</span>
                                        </label>
                                    </div>
                                    <div className="group relative">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            aria-required="true"
                                            autoComplete="email"
                                            className="peer w-full border-b border-gray-300 py-3 text-educave-900 focus:border-educave-900 focus:outline-none bg-transparent transition-colors placeholder-transparent"
                                            placeholder="Email"
                                        />
                                        <label htmlFor="email" className="absolute left-0 -top-3.5 text-xs font-bold uppercase tracking-widest text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-educave-900">
                                            Email Address <span className="text-educave-800" aria-label="required">*</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="group relative">
                                    <select
                                        id="subject"
                                        name="subject"
                                        required
                                        aria-required="true"
                                        className="peer w-full border-b border-gray-300 py-3 text-educave-900 focus:border-educave-900 focus:outline-none bg-transparent transition-colors appearance-none rounded-none"
                                    >
                                        <option value="" disabled selected>Select a Topic</option>
                                        <option value="admissions">Admissions Inquiry</option>
                                        <option value="tour">Book a Campus Visit</option>
                                        <option value="fees">Fees &amp; Finance</option>
                                        <option value="careers">Careers at Acacia</option>
                                        <option value="other">General Question</option>
                                    </select>
                                    <label htmlFor="subject" className="absolute left-0 -top-3.5 text-xs font-bold uppercase tracking-widest text-gray-400 transition-all peer-focus:text-educave-900">
                                        Subject <span className="text-educave-800" aria-label="required">*</span>
                                    </label>
                                </div>

                                <div className="group relative">
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        aria-required="true"
                                        rows={4}
                                        className="peer w-full border-b border-gray-300 py-3 text-educave-900 focus:border-educave-900 focus:outline-none bg-transparent transition-colors placeholder-transparent resize-none"
                                        placeholder="Message"
                                    ></textarea>
                                    <label htmlFor="message" className="absolute left-0 -top-3.5 text-xs font-bold uppercase tracking-widest text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-educave-900">
                                        Your Message <span className="text-educave-800" aria-label="required">*</span>
                                    </label>
                                </div>

                                <div className="pt-6">
                                    <button type="submit" className="group flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-educave-900 hover:text-educave-800 transition-colors">
                                        <span className="border-b border-educave-900 group-hover:border-red-500 pb-1 transition-colors">Send Inquiry</span>
                                        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Right: Visual & Info */}
                        <div className="w-full lg:w-5/12 bg-stone-100 border-l border-gray-200">
                            {/* Top Image */}
                            <div className="h-64 w-full overflow-hidden relative group">
                                <img
                                    src="https://static.wixstatic.com/media/1bec3b_5985f1f6539b420dacf8370f5c2e9cac~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_90/campus-side.jpg"
                                    alt="Acacia campus life"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-black/10"></div>
                            </div>

                            {/* Info Content */}
                            <div className="p-12">
                                <h3 className="text-2xl font-serif font-bold text-educave-900 mb-8">Visit Campus</h3>

                                <div className="space-y-8">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 border border-gray-300 flex items-center justify-center text-educave-900 shrink-0">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-educave-900 text-sm uppercase tracking-wide mb-1">Main Campus</p>
                                            <p className="text-gray-500 text-sm leading-relaxed">
                                                Mpererwe, off Namere Road<br /><br />
                                                Kampala, Uganda
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 border border-gray-300 flex items-center justify-center text-educave-900 shrink-0">
                                            <Clock size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-educave-900 text-sm uppercase tracking-wide mb-1">School Hours</p>
                                            <p className="text-gray-500 text-sm leading-relaxed">
                                                Monday — Friday<br />
                                                7:30 AM — 4:30 PM EAT
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 pt-8 border-t border-gray-200">
                                    <p className="font-serif italic text-gray-500 text-sm mb-4">
                                        "We love meeting new families! Book a tour to see our community in action."
                                    </p>
                                    <a href="mailto:admissions@acaciaschool.org?subject=Campus%20Tour%20Request" className="block text-xs font-bold uppercase tracking-widest text-educave-800 hover:text-educave-900 transition-colors">
                                        Book a Tour &rarr;
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. Full Width Map (Grayscale) */}
            <section className="w-full h-[500px] grayscale hover:grayscale-0 transition-all duration-1000 border-t border-gray-200">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127671.1!2d32.59!3d0.36!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177d8b0000000000%3A0x0000000000000000!2sMpererwe%2C%20Kampala!5e0!3m2!1sen!2sug!4v1756000000009!5m2!1sen!2sug"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                ></iframe>
            </section>

        </div>
    );
};
