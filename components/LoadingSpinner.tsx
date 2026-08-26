import React from 'react';

/**
 * Loading Spinner Component
 * 
 * Displays a branded loading indicator while lazy-loaded
 * components are being fetched. Used as Suspense fallback.
 */
export const LoadingSpinner: React.FC = () => (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center">
            {/* Animated spinner with Educave branding colors */}
            <div className="w-12 h-12 border-4 border-educave-200 border-t-educave-800 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading...</p>
        </div>
    </div>
);

/**
 * Inline Loading Spinner
 * 
 * A smaller loading indicator for use within page sections
 * rather than full-page loading states.
 */
export const InlineSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
    const sizeClasses = {
        sm: 'w-4 h-4 border-2',
        md: 'w-8 h-8 border-3',
        lg: 'w-12 h-12 border-4',
    };

    return (
        <div className={`${sizeClasses[size]} border-educave-200 border-t-educave-800 rounded-full animate-spin`}></div>
    );
};
