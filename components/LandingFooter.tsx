import React from 'react';

export const LandingFooter: React.FC = () => {
    // Use same images as Landing Page "Comprehensive Design" section
    const row1 = Array.from({ length: 14 }, (_, i) => ({ title: `Inner Page ${i + 1}`, image: `/landing/inner-pages/${String(i + 1).padStart(2, '0')}.png` }));
    const row2 = Array.from({ length: 14 }, (_, i) => ({ title: `Inner Page ${i + 15}`, image: `/landing/inner-pages/${String(i + 15).padStart(2, '0')}.png` }));

    return (
        <footer className="bg-educave-950 text-white relative overflow-hidden font-sans border-t border-white/5 py-24">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[20%] w-[800px] h-[800px] rounded-full bg-white/5 blur-[150px]"></div>
                <div className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] rounded-full bg-white/5 blur-[120px]"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 mb-16 text-center">
                <h2 className="text-[12vw] font-serif font-bold leading-none tracking-tighter text-white opacity-10">
                    EDUCAVE
                </h2>
            </div>

            {/* Infinite Scroll Rows */}
            <div className="space-y-6 relative z-10 w-full transition-opacity duration-700">

                {/* Row 1 - Left */}
                <div className="flex gap-6 animate-scroll w-max transition-all duration-700">
                    {[...row1, ...row1, ...row1, ...row1].map((item, i) => (
                        <div key={i} className="w-[300px] md:w-[450px] aspect-video rounded-xl overflow-hidden relative -ml-16 border-4 border-educave-950 shadow-2xl bg-educave-950">
                            <img src={item.image} alt="Footer Gallery" className="w-full h-full object-cover grayscale opacity-40" />
                            <div className="absolute inset-0 bg-educave-800/40 mix-blend-color"></div>
                        </div>
                    ))}
                </div>

                {/* Row 2 - Right */}
                <div className="flex gap-6 animate-scroll-reverse w-max transition-all duration-700">
                    {[...row2, ...row2, ...row2, ...row2].map((item, i) => (
                        <div key={i} className="w-[300px] md:w-[450px] aspect-video rounded-xl overflow-hidden relative -ml-16 border-4 border-educave-950 shadow-2xl bg-educave-950">
                            <img src={item.image} alt="Footer Gallery" className="w-full h-full object-cover grayscale opacity-40" />
                            <div className="absolute inset-0 bg-educave-800/40 mix-blend-color"></div>
                        </div>
                    ))}
                </div>

            </div>

            <div className="relative z-10 text-center mt-12 opacity-30 text-xs tracking-[0.3em] uppercase">
                © 2026 Educave University. Designed for the Future.
            </div>
        </footer>
    );
};
