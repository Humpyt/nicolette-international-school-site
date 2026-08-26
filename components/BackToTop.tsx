
import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Toggle visibility based on scroll position
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);

        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    // Scroll to top smoothly
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <>
            <div
                className={`fixed bottom-8 right-8 z-[999] transition-all duration-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
                    }`}
            >
                <button
                    onClick={scrollToTop}
                    className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-educave-600 hover:bg-educave-800 text-white shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none overflow-hidden"
                    aria-label="Back to Top"
                >
                    {/* Creative background animation */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-educave-800 to-educave-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Arrow Icon with animation */}
                    <ArrowUp className="w-6 h-6 relative z-10 transition-transform duration-300 group-hover:-translate-y-1" />

                    {/* Second arrow following the first one for a nice effect */}
                    <ArrowUp className="w-6 h-6 absolute z-10 translate-y-8 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 text-educave-100" />
                </button>


            </div>
        </>
    );
};
