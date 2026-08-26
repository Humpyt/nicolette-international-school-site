
import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

interface BreadcrumbItem {
    label: string;
    key?: string;
    active?: boolean;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    variant?: 'light' | 'dark';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, variant = 'dark' }) => {
    const isDark = variant === 'dark';
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(page === 'home' ? '/' : `/${page}`);

    return (
        <nav className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em]" aria-label="Breadcrumb">
            <button
                onClick={() => onNavigate('home')}
                className={`flex items-center gap-2 ${isDark ? 'text-gray-400 hover:text-educave-900' : 'text-white/50 hover:text-white'} transition-colors`}
            >
                <Home size={12} />
                <span>Home</span>
            </button>

            {items.map((item, index) => (
                <React.Fragment key={index}>
                    <ChevronRight size={10} className={isDark ? 'text-gray-300' : 'text-white/20'} />
                    {item.active ? (
                        <span className={isDark ? 'text-educave-900' : 'text-white'}>
                            {item.label}
                        </span>
                    ) : (
                        <button
                            onClick={() => item.key && onNavigate?.(item.key)}
                            className={`${isDark ? 'text-gray-400 hover:text-educave-900' : 'text-white/50 hover:text-white'} transition-colors`}
                        >
                            {item.label}
                        </button>
                    )}
                </React.Fragment>
            ))}
        </nav>
    );
};
