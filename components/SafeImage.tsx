import React, { useState } from 'react';
import { ImageOff, Sparkles } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    fallbackIcon?: React.ReactNode;
    overlayClassName?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
    src,
    alt,
    className = "",
    fallbackIcon,
    overlayClassName = "",
    ...props
}) => {
    const [isError, setIsError] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    if (isError || !src) {
        return (
            <div className={`relative w-full h-full min-h-[200px] flex flex-col items-center justify-center overflow-hidden bg-stone-900 ${className}`}>
                {/* Abstract Background for missing image */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-educave-900 via-stone-800 to-educave-700"></div>
                    <div className="absolute top-[-20%] left-[-20%] w-[100%] h-[100%] rounded-full bg-educave-600 blur-[80px]"></div>
                    <div className="absolute bottom-[-20%] right-[-20%] w-[100%] h-[100%] rounded-full bg-stone-700 blur-[80px]"></div>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-4 text-white/40">
                    <div className="p-6 rounded-full bg-white/5 backdrop-blur-md border border-white/10 animate-pulse">
                        {fallbackIcon || <ImageOff size={48} strokeWidth={1} />}
                    </div>
                    <div className="text-center px-6">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-1">Visual Coming Soon</p>
                        <p className="text-xs font-serif italic text-white/20">{alt}</p>
                    </div>
                </div>

                {/* Glassy Overlay decoration */}
                <div className="absolute top-4 right-4 text-educave-600 opacity-30">
                    <Sparkles size={16} />
                </div>
            </div>
        );
    }

    return (
        <div className={`relative w-full h-full overflow-hidden ${className}`}>
            {!isLoaded && (
                <div className="absolute inset-0 bg-stone-200 animate-pulse z-10"></div>
            )}
            <img
                src={src}
                alt={alt}
                onLoad={() => setIsLoaded(true)}
                onError={() => setIsError(true)}
                className={`w-full h-full object-cover transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                {...props}
            />
            {overlayClassName && <div className={overlayClassName}></div>}
        </div>
    );
};
