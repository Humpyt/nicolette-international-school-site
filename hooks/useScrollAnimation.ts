
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollAnimation = () => {
    const location = useLocation();
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // Optional: Stop observing once visible to run only once
                        // observer.unobserve(entry.target); 
                    }
                });
            },
            {
                threshold: 0.1, // Trigger when 10% of element is visible
                rootMargin: '0px 0px -50px 0px', // Offset to trigger slightly before bottom
            }
        );

        const elements = document.querySelectorAll('.scroll-fade-up, .scroll-scale-in, .scroll-reveal-image');
        elements.forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
        };
    }, [location.pathname]); // Re-run when path changes to capture new elements
};
