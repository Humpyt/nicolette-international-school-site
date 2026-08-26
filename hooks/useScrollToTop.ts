import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook to scroll the window to the top on every route change.
 * This ensures that when navigating to a new page, the user
 * starts at the top rather than at the same scroll position
 * as the previous page.
 */
export const useScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        // Use timeout to ensure the DOM has updated before scrolling
        // This handles cases where the page content height changes after navigation
        const timeout = setTimeout(() => {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant' // We want immediate reset for navigation
            });
        }, 0);

        return () => clearTimeout(timeout);
    }, [pathname]);
};
