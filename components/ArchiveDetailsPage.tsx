
import React from 'react';
import { ArrowLeft, Calendar, Tag, BookOpen, Share2, ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

import { useParams, useNavigate } from 'react-router-dom';

export const ArchiveDetailsPage: React.FC = () => {
    const { archiveId } = useParams<{ archiveId: string }>();
    const navigate = useNavigate();

    const onBack = () => navigate('/archives');
    const onNavigate = (page: string) => navigate(`/${page}`);

    // Fallback ID if param is missing
    const currentId = archiveId || "ham-1";

    // Mock data - in a real app, this would be fetched based on archiveId
    const archiveData = {
        "ham-1": {
            title: "The Hamilton Manuscripts",
            category: "Manuscripts",
            date: "15th Century",
            desc: "A series of illuminated manuscripts detailing early European medical practices. These documents provide a rare glimpse into medieval surgical techniques and herbal remedies used in the British Isles during the late middle ages.",
            fullDesc: "The Hamilton Manuscripts comprise over 200 individual vellum sheets, many containing intricate hand-painted illustrations of botanical specimens and anatomical diagrams. Acquired by the university in 1912, this collection has been central to our understanding of the transition from monastic medicine to university-led medical education.",
            img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200",
            location: "Vault 4, Special Collections",
            condition: "Pristine (Climate Controlled)",
            accessLevel: "Restricted (Appointment Only)"
        },
        "univ-1": {
            title: "University Blueprints (1990)",
            category: "History",
            date: "1990",
            desc: "Original architectural plans and initial sketches of the North Campus development.",
            fullDesc: "These blueprints detail the visionary architecture of the Educave North Campus, designed by Lead Architect Thomas Sterling. The collection includes site maps, structural elevations, and the original hand-drawn concept sketches that laid the foundation for our iconic glass-and-stone aesthetic.",
            img: "/archives/blueprints.png",
            location: "Archives Wing, Box 88",
            condition: "Excellent",
            accessLevel: "Public"
        },
        "oral-1": {
            title: "Civil Rights Oral History",
            category: "Oral History",
            date: "1960s - Present",
            desc: "Digitized audio recordings and transcripts of local community leaders.",
            fullDesc: "A monumental collection of over 500 hours of recorded interviews with activists, organizers, and citizens who participated in the local civil rights movements. This project aims to preserve the authentic voices and lived experiences of those who fought for social justice in our city.",
            img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200",
            location: "Digital Archive / Media Lab",
            condition: "Digital (High-Fidelity)",
            accessLevel: "Academic Subscription"
        },
        "lit-1": {
            title: "First Edition Classics",
            category: "Literature",
            date: "18th - 19th Century",
            desc: "A preserved collection of signed first editions from the Romantic era.",
            fullDesc: "This extraordinary collection features first-print editions of works by Byron, Shelley, and Keats. Many of these volumes contain personal inscriptions and marginalia that offer unique insights into the creative processes of the era's greatest poets.",
            img: "https://images.unsplash.com/photo-1513001900722-370f803f498d?q=80&w=1200",
            location: "Rare Books Room, Shelf 2",
            condition: "Fragile",
            accessLevel: "Restricted"
        }
    }[currentId] || {
        title: "Archive Collection",
        category: "Uncategorized",
        date: "Unknown",
        desc: "Detailed collection information.",
        fullDesc: "Full description of the archival materials.",
        img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200",
        location: "Special Collections Vault",
        condition: "Stable",
        accessLevel: "Inquire for Access"
    };

    return (
        <div className="bg-white min-h-screen font-sans animate-in fade-in duration-700">
            {/* Top Header Strip */}
            <div className="bg-educave-900 py-4 border-b border-white/10 sticky top-0 z-50">
                <div className="container mx-auto px-4 md:px-8 lg:px-16 flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Archives
                    </button>
                    <div className="flex gap-4">
                        <button className="text-white/50 hover:text-white transition-colors"><Share2 size={18} /></button>
                    </div>
                </div>
            </div>

            {/* Hero Section - Editorial Style */}
            <section className="pt-20 pb-16 lg:pt-32 lg:pb-24 border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="flex flex-col lg:flex-row gap-16 lg:items-center">
                        <div className="w-full lg:w-1/2">
                            <div className="inline-flex items-center gap-2 text-educave-600 font-bold text-xs uppercase tracking-[0.2em] mb-6">
                                <Tag size={14} />
                                {archiveData.category}
                            </div>
                            <h1 className="text-5xl md:text-7xl font-serif font-bold text-educave-900 leading-tight mb-8">
                                {archiveData.title}
                            </h1>
                            <div className="flex flex-wrap gap-8 items-center text-gray-400 mb-8 border-y border-gray-100 py-6">
                                <div className="flex items-center gap-3">
                                    <Calendar size={18} className="text-educave-800" />
                                    <span className="text-sm font-bold uppercase tracking-widest text-neutral-900">{archiveData.date}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <BookOpen size={18} className="text-educave-800" />
                                    <span className="text-sm font-bold uppercase tracking-widest text-neutral-900">{archiveData.condition}</span>
                                </div>
                            </div>
                            <p className="text-xl text-gray-500 leading-relaxed font-serif italic mb-10">
                                "{archiveData.desc}"
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => onNavigate?.('contact')}
                                    className="px-8 py-4 bg-educave-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-educave-800 transition-all shadow-lg rounded-sm"
                                >
                                    Request Digital Copy
                                </button>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <div className="relative group overflow-hidden rounded-sm shadow-2xl">
                                <SafeImage src={archiveData.img} className="w-full h-auto aspect-square object-cover transition-transform duration-1000 group-hover:scale-105" alt={archiveData.title} />
                                <div className="absolute inset-0 border-[20px] border-white/5 pointer-events-none"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Content */}
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Left Column: Metadata */}
                        <div className="lg:col-span-4 space-y-8">
                            <div className="bg-white p-8 border border-gray-100 shadow-sm">
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-educave-900 border-b border-gray-100 pb-4 mb-6">Provenance & Metadata</h3>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Collection Id</p>
                                        <p className="text-sm font-bold text-educave-800 uppercase">{archiveId}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Physical Location</p>
                                        <p className="text-sm font-medium text-gray-600">{archiveData.location}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Access Level</p>
                                        <p className="text-sm font-medium text-gray-600">{archiveData.accessLevel}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Rights Status</p>
                                        <p className="text-sm font-medium text-gray-600">© Educave University Trust</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-educave-900 p-8 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-educave-800 rounded-full blur-[50px] opacity-50 -translate-y-1/2 translate-x-1/2"></div>
                                <h4 className="text-xl font-serif font-bold mb-4 relative z-10">Inquiry for Research</h4>
                                <p className="text-xs text-educave-200/70 leading-relaxed mb-6 relative z-10">
                                    Academic researchers may request short-term physical access to restricted items.
                                </p>
                                <button
                                    onClick={() => onNavigate?.('contact')}
                                    className="w-full py-3 bg-white text-educave-900 text-[10px] font-bold uppercase tracking-widest hover:bg-educave-100 transition-colors relative z-10"
                                >
                                    Submit Inquiry
                                </button>
                            </div>
                        </div>

                        {/* Right Column: Full Narrative */}
                        <div className="lg:col-span-8">
                            <div className="max-w-3xl">
                                <h2 className="text-3xl font-serif font-bold text-educave-900 mb-8">Collection Overview</h2>
                                <div className="prose prose-neutral prose-lg text-gray-600">
                                    <p className="mb-6 leading-relaxed">
                                        {archiveData.fullDesc}
                                    </p>
                                    <p className="mb-8 leading-relaxed">
                                        Each item in this collection has been meticulously cataloged and preserved using archival-grade, acid-free materials. The digitized version available through our library portal provides high-resolution imaging that allows for close examination of text and imagery without risking damage to the original artifacts.
                                    </p>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
                    <h2 className="text-4xl font-serif font-bold text-educave-900 mb-8 tracking-tight">Explore More <span className="text-educave-800 italic">Collections</span></h2>
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b-2 border-educave-800 pb-2 hover:text-educave-600 hover:border-educave-600 transition-all"
                    >
                        Return to Archive Collection <ArrowRight size={14} />
                    </button>
                </div>
            </section>
        </div>
    );
};
