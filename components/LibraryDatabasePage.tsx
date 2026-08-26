import React, { useState } from 'react';
import { Search, ExternalLink, Filter, Layers, Zap, MessageSquare, Star } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const LibraryDatabasePage: React.FC = () => {
    const navigate = useNavigate();
    const onNavigate = (page: string) => navigate(`/${page}`);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeLetter, setActiveLetter] = useState('All');

    const databases = [
        { name: "Academic Search Premier", provider: "EBSCO", tags: ["Multidisciplinary", "Full-text"], desc: "The world's most valuable and comprehensive scholarly, multi-disciplinary full-text database.", featured: true },
        { name: "BioOne Complete", provider: "BioOne", tags: ["Biological", "Ecological"], desc: "A full-text database of 200+ high-quality titles from 150+ publishers." },
        { name: "Business Source Complete", provider: "EBSCO", tags: ["Business", "Finance"], desc: "The world's definitive scholarly business database, providing the leading collection of bibliographic and full-text content." },
        { name: "Engineering Village", provider: "Elsevier", tags: ["Engineering", "Technology"], desc: "The most comprehensive database of engineering literature in the world." },
        { name: "IEEE Xplore", provider: "IEEE", tags: ["Technology", "Computing"], desc: "A powerful resource for discovery of scientific and technical content published by IEEE." },
        { name: "JSTOR", provider: "ITHAKA", tags: ["Arts & Sciences", "Humanities"], desc: "A digital library of academic journals, books, and primary source objects.", featured: true },
        { name: "MEDLINE", provider: "PubMed", tags: ["Medicine", "Healthcare"], desc: "Authoritative medical information on medicine, nursing, dentistry, and more." },
        { name: "Nature Journals", provider: "Nature Portfolio", tags: ["Science", "Research"], desc: "Access to prestigious scientific journals covering health, physics, and ecology.", featured: true },
        { name: "OECD iLibrary", provider: "OECD", tags: ["Economics", "Social Sciences"], desc: "The online library of the Organisation for Economic Cooperation and Development." },
        { name: "PsycINFO", provider: "APA", tags: ["Psychology", "Behavioral"], desc: "The world's largest resource devoted to peer-reviewed literature in behavioral science." },
        { name: "SAGE Journals", provider: "SAGE", tags: ["Social Sciences", "Management"], desc: "High-quality journals in health, engineering, and the social sciences." },
        { name: "Web of Science", provider: "Clarivate", tags: ["Science", "Multidisciplinary"], desc: "The world's most trusted publisher-independent global citation database." }
    ];

    const alphabet = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

    const filteredDatabases = databases.filter(db =>
        (activeLetter === 'All' || db.name.startsWith(activeLetter)) &&
        (db.name.toLowerCase().includes(searchQuery.toLowerCase()) || db.desc.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="bg-white min-h-screen font-sans animate-in fade-in duration-500">

            {/* Header */}
            <section className="bg-educave-50 border-b border-gray-200 pt-32 pb-16">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="max-w-3xl">
                        <span className="text-educave-500 font-bold tracking-widest text-xs uppercase mb-4 block">Digital Resources</span>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-educave-900 mb-6">Research <span className="italic text-gray-400">Databases.</span></h1>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            Connect to premium academic content. Access millions of journals, articles, and primary sources from our curated subscription list.
                        </p>
                    </div>
                </div>
            </section>

            {/* A-Z Selector & Search */}
            <section className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
                <div className="container mx-auto px-4 md:px-8 lg:px-16 py-4">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-wrap gap-1 justify-center md:justify-start">
                            {alphabet.map(char => (
                                <button
                                    key={char}
                                    onClick={() => setActiveLetter(char)}
                                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${activeLetter === char ? 'bg-educave-900 text-white' : 'text-gray-400 hover:text-educave-900 hover:bg-gray-100'}`}
                                >
                                    {char}
                                </button>
                            ))}
                        </div>
                        <div className="relative group max-w-2xl">
                            <input
                                type="text"
                                placeholder="Filter databases by name or content..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:border-educave-800 focus:bg-white transition-all shadow-inner"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-educave-800 transition-colors" size={20} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Database List */}
            <section className="py-20 container mx-auto px-4 md:px-8 lg:px-16">

                <div className="mb-12 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                    <Filter size={14} /> Showing {filteredDatabases.length} Databases
                </div>

                <div className="space-y-6">
                    {filteredDatabases.length > 0 ? (
                        filteredDatabases.map((db) => (
                            <div key={db.name} className="group flex flex-col md:flex-row gap-8 p-8 rounded-3xl border border-gray-100 hover:border-educave-200 hover:shadow-xl hover:shadow-educave-900/5 transition-all duration-500 bg-white relative overflow-hidden">
                                {db.featured && (
                                    <div className="absolute top-0 right-0 py-1.5 px-6 bg-educave-500 text-white text-[10px] font-bold uppercase tracking-widest origin-top-right rotate-45 translate-x-3 translate-y-[-2px]">
                                        Featured
                                    </div>
                                )}

                                <div className="md:w-1/4">
                                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-educave-800 mb-2">
                                        <Layers size={12} /> {db.provider}
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-educave-900 mb-4 group-hover:text-educave-600 transition-colors">{db.name}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {db.tags.map(tag => (
                                            <span key={tag} className="px-2 py-0.5 rounded bg-gray-50 text-[10px] text-gray-400 uppercase font-bold tracking-tight">{tag}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="md:w-2/4 flex items-center">
                                    <p className="text-gray-500 text-sm leading-relaxed">{db.desc}</p>
                                </div>

                                <div className="md:w-1/4 flex items-center md:justify-end gap-3">
                                    <button className="flex-1 md:flex-none px-6 py-3 bg-educave-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-educave-700 transition-all flex items-center justify-center gap-2">
                                        Log In <ExternalLink size={14} />
                                    </button>
                                    <button className="p-3 border border-gray-200 rounded-xl text-gray-300 hover:text-educave-900 hover:border-educave-900 transition-all">
                                        <Star size={18} />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-40 border-2 border-dashed border-gray-100 rounded-3xl">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                                <Search size={32} />
                            </div>
                            <h3 className="text-xl font-serif font-bold text-educave-900 mb-2">No databases found</h3>
                            <p className="text-gray-400">Try adjusting your search terms or selecting another letter.</p>
                        </div>
                    )}
                </div>

            </section>

            {/* Help Section */}
            <section className="bg-gray-50 py-24 mb-20">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-serif font-bold text-educave-900 mb-6 leading-tight">Need help with your <span className="italic">literature review?</span></h2>
                            <p className="text-gray-500 mb-8 leading-relaxed">
                                Our reference librarians are available to assist you with advanced search strategies, finding specific manuscripts, and citation management.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button onClick={() => onNavigate?.('contact')} className="px-8 py-4 bg-educave-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-educave-700 transition-all flex items-center gap-3">
                                    <MessageSquare size={16} /> Book a Consultation
                                </button>
                                <button className="px-8 py-4 border border-educave-900 text-educave-900 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-educave-900 hover:text-white transition-all">
                                    Research Guides
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl skew-y-1">
                                <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Help" />
                            </div>
                            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs -skew-y-1">
                                <Zap className="text-educave-500 mb-4" size={24} />
                                <p className="font-bold text-educave-900 mb-1">Instant Librarian</p>
                                <p className="text-xs text-gray-500 leading-relaxed">Get 24/7 chat support for technical issues with database proxies and library logins.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};
