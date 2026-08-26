import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const NotFound: React.FC = () => {
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(page === 'home' ? '/' : `/${page}`);

    return (
        <div className="min-h-screen bg-educave-975 relative overflow-hidden flex items-center justify-center font-sans selection:bg-educave-500 selection:text-white">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                {/* Gradient Glows */}
                <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-educave-800/10 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-educave-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

                {/* Animated Grid or Lines (Optional techy feel, keeping it subtle) */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                {/* Big 404 Text */}
                <h1 className="text-[12rem] md:text-[18rem] font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-educave-500 to-educave-900 leading-none select-none relative animate-fade-in-up">
                    404
                    {/* Floating particle effect simulation with absolute divs could go here */}
                </h1>

                <div className="space-y-6 max-w-2xl mx-auto -mt-4 md:-mt-12 backdrop-blur-sm bg-educave-950/30 p-8 rounded-2xl border border-educave-800/30 shadow-2xl animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'backwards' }}>
                    <h2 className="text-3xl md:text-4xl font-serif text-white font-medium">
                        Page Not Found
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
                        <button
                            onClick={() => onNavigate('home')}
                            className="group relative px-8 py-4 bg-educave-600 text-white rounded-full font-medium transition-all duration-300 hover:bg-educave-500 hover:shadow-[0_0_20px_rgba(227,93,106,0.4)] hover:-translate-y-1 flex items-center gap-2"
                        >
                            <Home className="w-5 h-5 transition-transform group-hover:scale-110" />
                            <span>Back to Home</span>
                        </button>

                        <button
                            onClick={() => onNavigate('contact')}
                            className="group relative px-8 py-4 bg-transparent border border-educave-700 text-white rounded-full font-medium transition-all duration-300 hover:bg-educave-900/50 hover:border-educave-500 flex items-center gap-2"
                        >
                            <span>Contact Support</span>
                            <ArrowLeft className="w-5 h-5 rotate-180 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Search hint (Optional) */}
            <div className="absolute bottom-12 left-0 w-full text-center text-gray-600 text-sm animate-pulse">
                Lost? Try searching from the home page.
            </div>
        </div>
    );
};
