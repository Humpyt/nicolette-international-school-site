import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Phone, Mail, ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react';

export const Header: React.FC = React.memo(() => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [academicsDropdownOpen, setAcademicsDropdownOpen] = useState(false);
    const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);

    // Derive current page from URL path
    const currentPage = location.pathname.split('/')[1] || 'home';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = useCallback((page: string) => {
        navigate(page === 'home' ? '/' : `/${page}`);
        setMobileMenuOpen(false);
        setAcademicsDropdownOpen(false);
        setAboutDropdownOpen(false);
        window.scrollTo(0, 0);
    }, [navigate]);

    const academicsLinks = [
        { label: 'Early Years (Ages 3–5)', key: 'program/early-years' },
        { label: 'Elementary (K5–Grade 5)', key: 'program/elementary' },
        { label: 'Middle School (Grades 6–8)', key: 'program/middle-school' },
        { label: 'High School (Grades 9–12)', key: 'program/high-school' },
    ];

    const aboutLinks = [
        { label: 'Mission & Vision', key: 'about' },
        { label: 'Our Team', key: 'team' },
        { label: 'FAQ', key: 'faq' },
    ];

    const isActive = (pages: string[]) => pages.includes(currentPage);

    return (
        <header className="w-full z-[1000] relative">
            {/* Skip Link for Accessibility */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-educave-800 focus:text-white focus:rounded focus:text-sm font-medium"
            >
                Skip to main content
            </a>

            {/* Top Bar */}
            <div className="bg-educave-900 text-white text-xs py-2 px-4 md:px-8 lg:px-16 flex justify-between items-center" role="banner">
                <div className="flex items-center space-x-4">
                    <span className="hidden md:inline text-gray-300 tracking-widest uppercase font-semibold">
                        A Home <span className="text-gold">Away From Home. </span> Courage.
                    </span>
                </div>
                <div className="flex items-center space-x-6">
                    <a href="tel:+256 393 248 905" className="flex items-center space-x-1 hover:text-educave-200 cursor-pointer transition-colors">
                        <Phone size={14} />
                        <span>+256 393 248 905</span>
                    </a>
                    <a href="mailto:info@acaciaschool.org" className="hidden md:flex items-center space-x-1 hover:text-educave-200 cursor-pointer transition-colors">
                        <Mail size={14} />
                        <span>info@acaciaschool.org</span>
                    </a>
                    <span className="hidden lg:flex items-center text-gray-300">
                        Kampala, Uganda
                    </span>
                </div>
            </div>

            {/* Main Navigation */}
            <div className={`transition-all duration-300 border-b bg-white border-gray-100 ${isScrolled ? 'sticky top-0 shadow-md py-2' : 'relative py-4'}`}>
                <div className="container mx-auto px-4 md:px-8 lg:px-16 flex justify-between items-center">
                    {/* Logo */}
                    <button
                        onClick={() => handleNavClick('home')}
                        className="flex items-center gap-3"
                        aria-label="Nicolette International School Home"
                    >
                        <img
                            src="https://ui-avatars.com/api/?name=N&background=43281C&color=F97316&size=128&bold=true"
                            alt="Nicolette International School logo"
                            className="w-11 h-11 object-contain"
                        />
                        <span className="text-left leading-none">
                            <span className="block text-xl font-bold font-serif tracking-tight text-educave-900">NICOLETTE</span>
                            <span className="block text-[9px] uppercase tracking-[0.25em] text-educave-700 mt-1">International School · Kampala</span>
                        </span>
                    </button>

                    {/* Desktop Menu */}
                    <nav className={`hidden lg:flex items-center space-x-8 text-sm tracking-wide font-medium text-gray-800`} role="navigation" aria-label="Main navigation">

                        <button
                            onClick={() => handleNavClick('home')}
                            className={`hover:text-educave-800 transition-colors relative group ${isActive(['home']) ? 'text-educave-800' : ''}`}
                            aria-label="Go to homepage"
                        >
                            HOME.
                            <span className={`absolute -bottom-1 left-0 h-0.5 bg-educave-800 transition-all duration-300 ${isActive(['home']) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                        </button>

                        {/* About Dropdown */}
                        <div
                            className="relative group"
                            onMouseEnter={() => setAboutDropdownOpen(true)}
                            onMouseLeave={() => setAboutDropdownOpen(false)}
                        >
                            <button
                                className={`flex items-center gap-1 hover:text-educave-800 transition-colors relative ${isActive(['about', 'team', 'faq']) ? 'text-educave-800' : ''}`}
                                aria-expanded={aboutDropdownOpen}
                                aria-haspopup="true"
                                aria-label="About dropdown menu"
                            >
                                ABOUT.
                                <ChevronDown size={14} aria-hidden="true" />
                                <span className={`absolute -bottom-1 left-0 h-0.5 bg-educave-800 transition-all duration-300 ${isActive(['about', 'team', 'faq']) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                            </button>

                            <div
                                className={`absolute top-full left-0 w-64 bg-white shadow-xl border-t-2 border-educave-800 py-2 transform transition-all duration-200 origin-top-left z-[100] ${aboutDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                                role="menu"
                                aria-label="About pages"
                            >
                                {aboutLinks.map((item) => (
                                    <button
                                        key={item.key}
                                        onClick={() => handleNavClick(item.key)}
                                        className="block w-full text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-gray-600 hover:bg-educave-50 hover:text-educave-800 transition-colors"
                                        role="menuitem"
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Academics Dropdown */}
                        <div
                            className="relative group"
                            onMouseEnter={() => setAcademicsDropdownOpen(true)}
                            onMouseLeave={() => setAcademicsDropdownOpen(false)}
                        >
                            <button
                                className={`flex items-center gap-1 hover:text-educave-800 transition-colors relative ${currentPage === 'academics' || currentPage === 'program' ? 'text-educave-800' : ''}`}
                                aria-expanded={academicsDropdownOpen}
                                aria-haspopup="true"
                                aria-label="Academics dropdown menu"
                            >
                                ACADEMICS.
                                <ChevronDown size={14} aria-hidden="true" />
                                <span className={`absolute -bottom-1 left-0 h-0.5 bg-educave-800 transition-all duration-300 ${currentPage === 'academics' || currentPage === 'program' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                            </button>

                            <div
                                className={`absolute top-full left-0 w-72 bg-white shadow-xl border-t-2 border-educave-800 py-2 transform transition-all duration-200 origin-top-left z-[100] ${academicsDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                                role="menu"
                                aria-label="Academic programs"
                            >
                                <button
                                    onClick={() => handleNavClick('academics')}
                                    className="block w-full text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-educave-800 border-b border-gray-100 mb-1"
                                    role="menuitem"
                                >
                                    Academic Journey Overview
                                </button>
                                {academicsLinks.map((item) => (
                                    <button
                                        key={item.key}
                                        onClick={() => handleNavClick(item.key)}
                                        className="block w-full text-left px-6 py-3 text-xs font-bold uppercase tracking-widest text-gray-600 hover:bg-educave-50 hover:text-educave-800 transition-colors"
                                        role="menuitem"
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => handleNavClick('admissions')}
                            className={`hover:text-educave-800 transition-colors relative group ${currentPage === 'admissions' ? 'text-educave-800' : ''}`}
                            aria-label="View admissions page"
                        >
                            ADMISSIONS.
                            <span className={`absolute -bottom-1 left-0 h-0.5 bg-educave-800 transition-all duration-300 ${currentPage === 'admissions' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                        </button>

                        <button
                            onClick={() => handleNavClick('contact')}
                            className={`hover:text-educave-800 transition-colors relative group ${currentPage === 'contact' ? 'text-educave-800' : ''}`}
                            aria-label="View contact page"
                        >
                            CONTACT.
                            <span className={`absolute -bottom-1 left-0 h-0.5 bg-educave-800 transition-all duration-300 ${currentPage === 'contact' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                        </button>
                    </nav>

                    {/* Right Actions */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLScQnyUCZgZYjwx6Way0OhHietAm731Oofe6q10ycnENYkG6sA/viewform"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 bg-educave-800 text-white text-xs font-bold tracking-wider hover:bg-educave-900 transition-all duration-300 group"
                            aria-label="Apply for admission"
                        >
                            APPLY NOW
                            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden text-gray-800"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-expanded={mobileMenuOpen}
                        aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
                        aria-controls="mobile-menu"
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <div
                    id="mobile-menu"
                    className="lg:hidden bg-white border-b border-gray-200 shadow-lg absolute w-full top-full left-0 py-6 px-4 flex flex-col space-y-4 animate-in slide-in-from-top-2 z-40 h-[80vh] overflow-y-auto"
                    role="navigation"
                    aria-label="Mobile navigation"
                >
                    <button onClick={() => handleNavClick('home')} className="text-left text-lg font-medium text-gray-800 hover:text-educave-800 border-b border-gray-100 pb-2">HOME.</button>

                    <div className="border-b border-gray-100 pb-2">
                        <p className="text-lg font-medium text-gray-800 mb-2">ABOUT.</p>
                        <div className="pl-4 flex flex-col space-y-2">
                            {aboutLinks.map((page) => (
                                <button
                                    key={page.key}
                                    onClick={() => handleNavClick(page.key)}
                                    className="text-left text-sm font-medium text-gray-500 hover:text-educave-800"
                                >
                                    {page.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="border-b border-gray-100 pb-2">
                        <p className="text-lg font-medium text-gray-800 mb-2">ACADEMICS.</p>
                        <div className="pl-4 flex flex-col space-y-2">
                            <button onClick={() => handleNavClick('academics')} className="text-left text-sm font-semibold text-educave-800">Academic Journey Overview</button>
                            {academicsLinks.map((page) => (
                                <button
                                    key={page.key}
                                    onClick={() => handleNavClick(page.key)}
                                    className="text-left text-sm font-medium text-gray-500 hover:text-educave-800"
                                >
                                    {page.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button onClick={() => handleNavClick('admissions')} className="text-left text-lg font-medium text-gray-800 hover:text-educave-800 border-b border-gray-100 pb-2">ADMISSIONS.</button>

                    <button onClick={() => handleNavClick('contact')} className="text-left text-lg font-medium text-gray-800 hover:text-educave-800 border-b border-gray-100 pb-2">CONTACT.</button>

                    <div className="pt-4 flex flex-col gap-4">
                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLScQnyUCZgZYjwx6Way0OhHietAm731Oofe6q10ycnENYkG6sA/viewform"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 px-5 py-3 bg-educave-800 text-white text-sm font-bold tracking-wider hover:bg-educave-900 transition-colors"
                        >
                            APPLY NOW
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
});
