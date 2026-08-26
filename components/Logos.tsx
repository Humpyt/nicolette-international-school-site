import React from 'react';

export const Logos: React.FC = () => {
    const partners = [
        "Cambridge International",
        "Uganda NCDC Framework",
        "French Language",
        "Project-Based Learning"
    ];

    return (
        <section className="py-20 bg-educave-50 border-y border-educave-100 overflow-hidden">
            <div className="container mx-auto px-4 mb-10 text-center">
                <span className="text-educave-800 font-bold tracking-[0.2em] uppercase text-[10px]">
                    Curriculum & Approach
                </span>
            </div>

            <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div className="animate-marquee whitespace-nowrap flex items-center gap-16 md:gap-32">
                    {/* First Set */}
                    {partners.map((partner, i) => (
                        <span key={i} className="text-2xl md:text-3xl font-serif font-bold text-gray-300 hover:text-educave-900 transition-colors duration-300 cursor-default select-none">
                            {partner}
                        </span>
                    ))}
                    {/* Duplicate Set for infinite scroll */}
                    {partners.map((partner, i) => (
                        <span key={`dup-${i}`} className="text-2xl md:text-3xl font-serif font-bold text-gray-300 hover:text-educave-900 transition-colors duration-300 cursor-default select-none">
                            {partner}
                        </span>
                    ))}
                    {/* Triplicate Set for safety on wide screens */}
                    {partners.map((partner, i) => (
                        <span key={`tri-${i}`} className="text-2xl md:text-3xl font-serif font-bold text-gray-300 hover:text-educave-900 transition-colors duration-300 cursor-default select-none">
                            {partner}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};
