import React, { useState } from 'react';
import { Search, Shield, ArrowRight, Clock } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { useNavigate } from 'react-router-dom';

interface ArchivesPageProps {
    // Component is now self-contained for navigation
}

const collections = [
    {
        id: "ham-1",
        title: "The Hamilton Manuscripts",
        category: "Manuscripts",
        date: "15th Century",
        desc: "A series of illuminated manuscripts detailing early European medical practices.",
        img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200"
    },
    {
        id: "univ-1",
        title: "University Blueprints (1990)",
        category: "History",
        date: "1990",
        desc: "Original architectural plans and initial sketches of the North Campus development.",
        img: "https://images.unsplash.com/photo-1503387762-592be5a52680?q=80&w=1200"
    },
    {
        id: "oral-1",
        title: "Civil Rights Oral History",
        category: "Oral History",
        date: "1960s - Present",
        desc: "Digitized audio recordings and transcripts of local community leaders.",
        img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200"
    },
    {
        id: "lit-1",
        title: "First Edition Classics",
        category: "Literature",
        date: "18th - 19th Century",
        desc: "A preserved collection of signed first editions from the Romantic era.",
        img: "https://images.unsplash.com/photo-1513001900722-370f803f498d?q=80&w=1200"
    }
];

export const ArchivesPage: React.FC<ArchivesPageProps> = () => {
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(`/${page}`);
    const onArchiveClick = (id: string) => navigate(`/archive/${id}`);
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCollections = React.useMemo(() =>
        collections.filter(item =>
            (activeFilter === 'All' || item.category === activeFilter) &&
            (item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.desc.toLowerCase().includes(searchQuery.toLowerCase()))
        ),
        [activeFilter, searchQuery]
    );

    const filterCategories = React.useMemo(() =>
        ['All', 'Manuscripts', 'History', 'Oral History', 'Literature'],
        []
    );

    return (
        <div className="bg-white min-h-screen font-sans animate-in fade-in duration-700">

            {/* Hero - editorial style */}
            <section className="bg-white text-educave-900 pt-40 pb-20 relative overflow-hidden border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10 text-center">
                    <div className="inline-flex items-center gap-3 mb-6 scroll-fade-up">
                        <span className="w-12 h-px bg-educave-800"></span>
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-educave-800">University Heritage</span>
                        <span className="w-12 h-px bg-educave-800"></span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 tracking-tight">
                        The Infinite <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-900 to-educave-600 italic">Chronicles.</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg text-gray-500 font-serif lowercase italic scroll-fade-up delay-100">
                        "where every document is a heartbeat of history, preserved for those who dare to look back to lead forward."
                    </p>
                </div>
            </section>

            {/* Controls - Refined */}
            <section className="relative z-40 bg-white border-b border-gray-100 py-4">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
                        <div className="flex gap-8 overflow-x-auto no-scrollbar max-w-full">
                            {filterCategories.map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setActiveFilter(f)}
                                    className={`relative py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 whitespace-nowrap ${activeFilter === f ? 'text-educave-800' : 'text-gray-400 hover:text-educave-900'}`}
                                >
                                    {f}
                                    {activeFilter === f && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-educave-800 animate-in slide-in-from-left duration-300"></span>
                                    )}
                                </button>
                            ))}
                        </div>
                        <div className="relative w-full lg:w-72 group">
                            <input
                                type="text"
                                placeholder="SEARCH ARCHIVES..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-0 pr-4 py-2 bg-transparent border-b border-gray-200 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-educave-800 transition-all placeholder:text-gray-300"
                            />
                            <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-educave-800 transition-colors" size={14} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid - Redesigned Editorial Layout */}
            <section className="py-24 container mx-auto px-4 md:px-8 lg:px-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
                    {filteredCollections.map((item, index) => (
                        <div
                            key={item.id}
                            className="group flex flex-col md:flex-row gap-8 scroll-fade-up"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Image Part */}
                            <div className="w-full md:w-[45%] shrink-0">
                                <div className="relative overflow-hidden aspect-[4/5] bg-gray-100 cursor-pointer" onClick={() => onArchiveClick?.(item.id)}>
                                    <SafeImage
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                                    />
                                    <div className="absolute inset-0 border border-white/10 group-hover:border-transparent transition-all"></div>
                                </div>
                            </div>

                            {/* Content Part */}
                            <div className="flex flex-col justify-center py-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-educave-600 border border-educave-100 px-2 py-1">{item.category}</span>
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-gray-300">{item.date}</span>
                                </div>

                                <h3 className="text-3xl font-serif font-bold text-educave-900 mb-6 leading-tight group-hover:tracking-tight transition-all duration-500">
                                    {item.title}
                                </h3>

                                <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-xs font-serif italic">
                                    {item.desc}
                                </p>

                                <div className="flex items-center gap-8 border-t border-gray-100 pt-6">
                                    <button
                                        onClick={() => onArchiveClick?.(item.id)}
                                        className="text-[10px] font-bold uppercase tracking-[0.2em] text-educave-900 flex items-center gap-2 group/btn relative"
                                    >
                                        View Details
                                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-educave-800 group-hover/btn:w-full transition-all duration-300"></span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Request Access Form Section */}
            <section className="py-24 bg-educave-900 text-white">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col lg:flex-row">
                        <div className="lg:w-1/2 p-12 bg-educave-800/20">
                            <h2 className="text-3xl font-serif font-bold mb-6">Research Requests</h2>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                Due to the fragile nature of our collections, access to the physical archives is by appointment only. Please submit your research proposal below.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-sm text-gray-300">
                                    <Clock size={20} className="text-educave-500" />
                                    <span>Review period: 3-5 business days</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-300">
                                    <Shield size={20} className="text-educave-500" />
                                    <span>Handling training required for physical access</span>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 p-12">
                            <form className="space-y-4 shadow-none bg-transparent p-0 border-0" onSubmit={e => e.preventDefault()}>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:border-educave-500 outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Affiliation</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:border-educave-500 outline-none transition-all" placeholder="University, Organization, etc." />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Project Description</label>
                                    <textarea className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:border-educave-500 outline-none transition-all h-32 resize-none" placeholder="Explain your research objectives..."></textarea>
                                </div>
                                <button className="w-full py-4 bg-educave-600 hover:bg-educave-500 text-white text-xs font-bold uppercase tracking-widest transition-all rounded-lg">
                                    Submit Research Proposal
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mini Footer Strip */}
            <footer className="py-12 border-t border-gray-200 bg-white">
                <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">© 2024 Educave University Archives. All Rights Reserved.</p>
                    <div className="flex gap-8">
                        <button onClick={() => onNavigate?.('library')} className="text-xs font-bold uppercase tracking-widest text-educave-900 hover:text-educave-600 transition-colors">Digital Library</button>
                        <button onClick={() => onNavigate?.('contact')} className="text-xs font-bold uppercase tracking-widest text-educave-900 hover:text-educave-600 transition-colors">Contact Archivist</button>
                    </div>
                </div>
            </footer>

        </div>
    );
};
