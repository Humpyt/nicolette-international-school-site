import { useParams, useNavigate } from 'react-router-dom';

interface AmenityData {
    title: string;
    tag: string;
    stats: string;
    icon: React.ReactNode;
    heroImg: string;
    desc: string;
    longDesc: string;
    features: string[];
    gallery: string[];
    hours: string;
    location: string;
    metric: string;
    metricLabel: string;
}

const amenitiesData: Record<string, AmenityData> = {
    library: {
        title: "Central Library",
        tag: "Knowledge Hub",
        stats: "24/7 Access",
        icon: <BookOpen size={32} />,
        heroImg: "/campus-images/central-library.jpg",
        desc: "A sanctuary of knowledge featuring over 500,000 volumes, 24/7 quiet study pods, and digital archives that bridge the past with the future.",
        longDesc: "Founded in 1990, the Central Library at Educave is more than just a place to store books. It is a state-of-the-art information hub designed for the modern scholar. With floor-to-ceiling glass and soundproof collaborative zones, it offers an environment where deep focus meets collective brilliance.",
        features: [
            "24/7 Study Zones",
            "Digital Archives",
            "Rare Book Collection",
            "Automated Retrieval System",
            "Private Research Pods",
            "On-site Tech Support"
        ],
        gallery: [
            "/campus-images/central-library.jpg",
            "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800",
            "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=800"
        ],
        hours: "Open 24/7",
        location: "Central Campus • Building A",
        metric: "500k+",
        metricLabel: "Volumes Available"
    },
    sports: {
        title: "Varsity Sports Complex",
        tag: "Athletics",
        stats: "Olympic Size",
        icon: <Trophy size={32} />,
        heroImg: "/campus-images/sports-pool.png",
        desc: "Fuel your competitive spirit in our state-of-the-art sports complex. Featuring an Olympic-sized swimming pool and pro-grade gym.",
        longDesc: "The Varsity Sports Complex is the heartbeat of physical excellence at Educave. Designed by world-renowned architects to optimize athlete performance, the facility includes specialized recovery zones, a cryotherapy tank, and biometric tracking in all training areas.",
        features: [
            "Olympic Swimming Pool",
            "Indoor Athletics Track",
            "Pro-grade Gym",
            "Yoga & Pilates Studios",
            "Physiotherapy Center",
            "Steam & Sauna Rooms"
        ],
        gallery: [
            "/campus-images/sports-pool.png",
            "/campus-images/sports-gym.png",
            "/campus-images/sports-track.png"
        ],
        hours: "6:00 AM - 10:00 PM",
        location: "South Campus • Block S",
        metric: "Olympic",
        metricLabel: "Pool Standard"
    },
    union: {
        title: "The Student Union",
        tag: "Social Hub",
        stats: "12 Cafes",
        icon: <Coffee size={32} />,
        heroImg: "/campus-images/student-union.jpg",
        desc: "The social epicenter of Educave. From designer cafes to meeting rooms for over 100 student organizations.",
        longDesc: "The Student Union is a vibrant, multi-level 'indoor city' where students connect across disciplines. It features a transparent design philosophy, ensuring that the energy of campus life is always visible, fostering a sense of community and spontaneous collaboration.",
        features: [
            "Student Organization Offices",
            "Food Court & Cafes",
            "Gaming Lounge",
            "Coworking Spaces",
            "Community Hall",
            "Outdoor Terrace"
        ],
        gallery: [
            "/campus-images/student-union.jpg",
            "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800",
            "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800"
        ],
        hours: "8:00 AM - Midnight",
        location: "West Wing • Commons",
        metric: "100+",
        metricLabel: "Student Clubs"
    },
    innovation: {
        title: "Innovation Hub",
        tag: "Tech Center",
        stats: "15+ Tech Labs",
        icon: <Wifi size={32} />,
        heroImg: "/campus-images/innovation-hub.jpg",
        desc: "Where futuristic ideas become reality. Equipped with 3D printers, VR workstations, and advanced robotics labs.",
        longDesc: "The Innovation Hub is our temple of tech. It functions as a 24-hour incubator for student startups and research projects. With industrial-grade workshops and a high-speed fiber backbone, it provides the tools needed to build the hardware and software of the future.",
        features: [
            "3D Printing Studio",
            "VR / AR Lab",
            "Robotics Workshop",
            "Cybersecurity Hub",
            "Startup Incubator",
            "Electronics Lab"
        ],
        gallery: [
            "/campus-images/innovation-hub.jpg",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800",
            "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800"
        ],
        hours: "9:00 AM - 9:00 PM",
        location: "Science District • Block T",
        metric: "15+",
        metricLabel: "Specialized Labs"
    },
    auditorium: {
        title: "Grand Auditorium",
        tag: "Performance",
        stats: "1K Capacity",
        icon: <Users size={32} />,
        heroImg: "/campus-images/auditorium-main.png",
        desc: "A 1,000-seat architectural marvel designed for world-class acoustics, hosting Nobel lectures and theater productions.",
        longDesc: "The Grand Auditorium is an acoustic masterpiece. Built using sustainably sourced timber and advanced sonic modeling, it offers perfect sound clarity from every seat. It serves as our main stage for global symposia, dramatic arts, and university-wide convocations.",
        features: [
            "Dolby Atmos Sound",
            "Retractable Stage",
            "Backstage Dressing Rooms",
            "VIP Balcony Seating",
            "Interactive Screen Walls",
            "Broadcast Studio Link"
        ],
        gallery: [
            "/campus-images/auditorium-main.png",
            "/campus-images/auditorium-detail.png",
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800"
        ],
        hours: "By Event Schedule",
        location: "Arts District • Building B",
        metric: "1,000",
        metricLabel: "Seat Capacity"
    },
    gardens: {
        title: "Botanical Gardens",
        tag: "Wellness",
        stats: "20 Acres",
        icon: <Sun size={32} />,
        heroImg: "/campus-images/gardens-main.png",
        desc: "Find your peace in our lush botanical gardens housing over 500,000 species of native and exotic plants.",
        longDesc: "The Botanical Gardens serve as a 'living classroom' and a spiritual retreat. Integrated into the campus landscape, they provide a microclimate that cools the surrounding buildings naturally while providing students a sanctuary for meditation and quiet study.",
        features: [
            "Zen Meditation Zone",
            "Exotic Greenhouse",
            "Waterlily Ponds",
            "Outdoor Reading Nooks",
            "Herb Garden",
            "Sculpture Walk"
        ],
        gallery: [
            "/campus-images/gardens-main.png",
            "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=800",
            "https://images.unsplash.com/photo-1523306401731-235709ea7944?q=80&w=800"
        ],
        hours: "Sunrise to Sunset",
        location: "North Perimeter • Green Belt",
        metric: "20",
        metricLabel: "Acres of Green"
    },
    observatory: {
        title: "The Observatory",
        tag: "Discovery",
        stats: "Nightly Tours",
        icon: <Telescope size={32} />,
        heroImg: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=2000",
        desc: "Peer into the cosmos from our historic observatory. Equipped with a vintage 19th-century telescope alongside modern digital sensors.",
        longDesc: "Located at the highest point on campus, the Educave Observatory is a bridge between history and the future. Students have access to real-time celestial tracking and high-resolution imaging for astrophysics research and nightly stargazing sessions.",
        features: [
            "19th Century Telescope",
            "Digital Sky Imaging",
            "Planetary Mapping",
            "Star Gaze Evenings",
            "Astro-photography Gear",
            "Astrophysics Library"
        ],
        gallery: [
            "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=800",
            "https://images.unsplash.com/photo-1543722530-d2c3201371e7?q=80&w=800",
            "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=800"
        ],
        hours: "8:00 PM - 11:00 PM",
        location: "North Tower • Astronomy Wing",
        metric: "1890",
        metricLabel: "Year Established"
    },
    vinyl: {
        title: "The Vinyl Archive",
        tag: "Arts",
        stats: "10K+ Records",
        icon: <Music size={32} />,
        heroImg: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=2000",
        desc: "A hidden gem for audiophiles. Our soundproof vault houses 10,000+ rare vinyl records spanning a century of music.",
        longDesc: "The Vinyl Archive is a dedicated space for acoustic preservation. It features custom-built listening pods, high-fidelity tube amplifiers, and a meticulously cataloged collection of first-press jazz, classical, and avant-garde recordings.",
        features: [
            "Soundproof Pods",
            "Hi-Fi Audio Systems",
            "Rare Jazz Collection",
            "Vinyl Cleaning Service",
            "Listening History Workshops",
            "Digitization Suite"
        ],
        gallery: [
            "https://images.unsplash.com/photo-1542232890-9556cd300895?q=80&w=800",
            "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=800",
            "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=800"
        ],
        hours: "10:00 AM - 6:00 PM",
        location: "Music Dept • Basement Vault",
        metric: "10k+",
        metricLabel: "Rare Records"
    }
};

import React from 'react';
import {
    BookOpen,
    Trophy,
    Coffee,
    Wifi,
    Users,
    Sun,
    ArrowUpRight,
    MapPin,
    Sparkles,
    Music,
    Telescope,
    Zap,
    Globe,
    ArrowRight,
    ArrowLeft
} from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';

export const AmenitiesPage: React.FC = () => {
    const { amenityId } = useParams<{ amenityId: string }>();
    const navigate = useNavigate();

    const onApply = () => navigate('/apply');
    const onNavigate = (page: string) => navigate(`/${page}`);
    const onAmenityClick = (id: string) => navigate(`/amenities/${id}`);

    const currentId = amenityId || 'library';
    const currentAmenity = amenitiesData[currentId] ?? amenitiesData['library'];

    if (!currentAmenity) {
        navigate('/campus');
        return null;
    }

    const otherAmenities = Object.entries(amenitiesData)
        .filter(([id]) => id !== currentId)
        .slice(0, 3);

    return (
        <div className="animate-in fade-in duration-700 font-sans selection:bg-educave-900 selection:text-white bg-stone-50">

            {/* 1. Hero Section: Home 3 Style Magazine Cover */}
            <section className="relative w-full min-h-screen flex flex-col pt-20 bg-stone-50">
                <div className="container mx-auto px-4 md:px-8 lg:px-16 flex-grow flex flex-col">

                    {/* Top Meta Strip */}
                    <div className="flex justify-between items-center py-6 border-b border-gray-300 z-20 relative">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-educave-800 rounded-full"></span>
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Facility Guide — Est. 1990</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-gray-400">
                                <button
                                    onClick={() => onNavigate?.('campus')}
                                    className="hover:text-educave-900 transition-colors flex items-center gap-2"
                                >
                                    <ArrowLeft size={14} /> Back to Campus
                                </button>
                                <span>OPEN: {currentAmenity.hours}</span>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex flex-col lg:flex-row h-full flex-grow py-8 gap-8 lg:gap-0 relative">

                        {/* Text Col */}
                        <div className="w-full lg:w-1/3 flex flex-col justify-end pb-12 lg:pr-12 order-2 lg:order-1 relative z-10">
                            <div className="animate-in slide-in-from-bottom-4 fade-in duration-700">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-educave-50 border border-educave-100 text-educave-800 mb-6 font-bold uppercase tracking-[0.2em] text-[10px]">
                                    <Sparkles size={12} /> {currentAmenity.tag}
                                </div>
                                <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif font-bold text-educave-900 leading-[0.85] tracking-tighter mb-8">
                                    {currentAmenity.title.split(' ')[0]} <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-educave-700 to-educave-900">
                                        {currentAmenity.title.split(' ').slice(1).join(' ')}
                                    </span>
                                </h1>
                                <p className="text-lg text-gray-500 font-serif italic max-w-sm mb-8 leading-relaxed">
                                    "{currentAmenity.desc}"
                                </p>
                                <div className="flex gap-4">
                                    <button
                                        onClick={onApply}
                                        className="bg-educave-900 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-800 transition-colors"
                                    >
                                        Book A Visit
                                    </button>
                                    <button
                                        onClick={() => onNavigate?.('contact')}
                                        className="border border-gray-300 text-educave-900 px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                                    >
                                        Contact Desk
                                    </button>
                                </div>
                            </div>

                            {/* Controls Style Navigation */}
                            <div className="flex gap-2 mt-12">
                                <button
                                    onClick={() => onNavigate?.('campus')}
                                    className="w-12 h-12 border border-gray-300 flex items-center justify-center hover:bg-educave-900 hover:text-white transition-colors"
                                >
                                    <ArrowLeft size={20} />
                                </button>
                                <div className="flex-grow flex items-center px-4 border border-gray-300 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                    Discover More Facilities
                                </div>
                            </div>
                        </div>

                        {/* Image Col */}
                        <div className="w-full lg:w-2/3 order-1 lg:order-2 relative min-h-[500px] lg:h-auto overflow-hidden">
                            <div className="absolute inset-0 w-full h-full">
                                <SafeImage
                                    src={currentAmenity.heroImg}
                                    alt={currentAmenity.title}
                                    fallbackIcon={currentAmenity.icon}
                                    className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-1000"
                                />
                                {/* Badge Overlay */}
                                <div className="absolute top-0 right-0 p-8 bg-white/90 backdrop-blur border-b border-l border-gray-200 hidden md:block z-20 transition-all duration-500">
                                    <div className="flex flex-col items-center">
                                        <span className="text-3xl font-serif font-bold text-educave-900">{currentAmenity.metric}</span>
                                        <span className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{currentAmenity.metricLabel}</span>
                                    </div>
                                </div>
                                {/* Location Tag */}
                                <div className="absolute bottom-12 right-12 p-6 bg-educave-900 text-white hidden lg:block z-10">
                                    <div className="flex items-center gap-3">
                                        <MapPin size={20} className="text-educave-600" />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-white/50">Location</p>
                                            <p className="text-sm font-serif font-bold tracking-wide">{currentAmenity.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Progress Bar Bottom */}
                            <div className="absolute bottom-0 left-0 h-1 bg-educave-900 z-20 w-full"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Manifesto Section */}
            <section className="border-t border-gray-300 bg-white">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">

                        {/* Left: Title */}
                        <div className="lg:col-span-3 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-gray-200 pr-8">
                            <span className="text-educave-800 font-bold tracking-widest text-xs uppercase mb-4 block">The Facility</span>
                            <h2 className="text-4xl font-serif font-bold text-educave-900">Functional <br /> Artistry.</h2>
                        </div>

                        {/* Middle: Content */}
                        <div className="lg:col-span-6 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-gray-200 lg:px-12 flex flex-col justify-center">
                            <p className="text-2xl md:text-3xl font-serif leading-relaxed text-gray-800 mb-8">
                                "{currentAmenity.longDesc}"
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 mt-8">
                                {currentAmenity.features.map((feature: string, i: number) => (
                                    <div key={i} className="flex items-center gap-3 border-b border-gray-100 pb-4">
                                        <div className="w-1.5 h-1.5 bg-educave-800 rounded-full"></div>
                                        <span className="text-sm font-bold uppercase tracking-widest text-gray-600">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Quick Stats */}
                        <div className="lg:col-span-3 py-16 lg:py-24 lg:pl-12 flex flex-col justify-between bg-stone-50">
                            <div className="space-y-12">
                                <div>
                                    <div className="text-educave-800 mb-4">{currentAmenity.icon}</div>
                                    <h3 className="text-5xl font-serif font-bold text-educave-900">{currentAmenity.stats}</h3>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Facility Rating</p>
                                </div>
                                <div className="w-full h-px bg-gray-300"></div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Security</span>
                                        <span className="text-xs font-bold uppercase tracking-widest text-educave-900">Level 4</span>
                                    </div>
                                    <div className="w-full h-1 bg-gray-200">
                                        <div className="w-[85%] h-full bg-educave-900"></div>
                                    </div>
                                    <div className="flex justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest">
                                        <span>ID Authentication Required</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={onApply}
                                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-800 hover:ml-2 transition-all mt-12 lg:mt-0"
                            >
                                Schedule Facility Tour <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Global Tracker Style Grid */}
            <section className="bg-educave-900 text-white border-t border-white/10">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {[
                            { title: "Smart Access", icon: <Wifi size={32} />, desc: "Biometric and RFID-enabled secure building access for all current students." },
                            { title: "Energy Zero", icon: <Zap size={32} />, desc: "This facility is powered by 100% on-site renewable energy systems." },
                            { title: "Global Lab", icon: <Globe size={32} />, desc: "Connected to a network of 50+ partner universities via high-speed uplink." }
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="border-r border-b border-white/10 p-12 lg:p-16 hover:bg-white/5 transition-colors group last:border-r-0 md:last:border-r-0"
                            >
                                <div className="text-educave-600 mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
                                <p className="text-white/50 leading-relaxed text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Editorial Gallery Row */}
            <section className="bg-white py-24 border-b border-gray-200">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="md:w-1/2 aspect-video overflow-hidden group relative">
                            <SafeImage
                                src={currentAmenity.gallery[0]}
                                alt="Gallery 1"
                                fallbackIcon={currentAmenity.icon}
                                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-1000"
                            />
                            <div className="absolute bottom-6 left-6 p-4 bg-white/90 backdrop-blur shadow-xl translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-educave-900">Internal Architecture</p>
                            </div>
                        </div>
                        <div className="md:w-1/2 flex flex-col gap-8">
                            <div className="h-full grid grid-cols-2 gap-8">
                                <div className="overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                                    <SafeImage src={currentAmenity.gallery[1]} alt="Gallery 2" fallbackIcon={currentAmenity.icon} className="w-full h-full object-cover" />
                                </div>
                                <div className="overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                                    <SafeImage src={currentAmenity.gallery[2]} alt="Gallery 3" fallbackIcon={currentAmenity.icon} className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="p-8 bg-stone-100 border border-gray-200 flex items-center justify-between group cursor-pointer" onClick={() => onNavigate?.('gallery')}>
                                <div>
                                    <h4 className="font-serif text-lg font-bold text-educave-900">View Asset Library</h4>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">100+ High Resolution Images</p>
                                </div>
                                <ArrowUpRight size={24} className="text-gray-300 group-hover:text-educave-900 transition-colors" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Chapter Index Layout */}
            <section className="bg-stone-100 border-b border-gray-300 overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="flex flex-col lg:flex-row min-h-[600px]">
                        <div className="lg:w-1/3 py-24 lg:pr-12">
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 block">Next Destinations</span>
                            <h2 className="text-5xl font-serif font-bold text-educave-900 leading-[0.9] mb-8">
                                Keep <br /> <span className="italic text-gray-500">Exploring.</span>
                            </h2>
                            <p className="text-gray-500 leading-relaxed font-serif italic border-l-2 border-gray-200 pl-6 mb-12">
                                "Our campus is an ecosystem designed for perpetual discovery."
                            </p>
                            <button
                                onClick={() => onNavigate?.('campus')}
                                className="bg-educave-900 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-800 transition-colors"
                            >
                                View All Facilities
                            </button>
                        </div>

                        <div className="lg:w-2/3 flex flex-col justify-center py-24">
                            <div className="space-y-0">
                                {otherAmenities.map(([id, data]) => (
                                    <div
                                        key={id}
                                        onClick={() => onAmenityClick?.(id)}
                                        className="group border-b border-gray-200 py-8 cursor-pointer transition-all duration-300 hover:pl-8 hover:bg-white"
                                    >
                                        <div className="flex items-center justify-between px-4">
                                            <div className="flex items-center gap-8">
                                                <span className="text-xs font-mono text-gray-300">{data.stats}</span>
                                                <h3 className="text-3xl md:text-5xl font-serif font-bold text-gray-300 group-hover:text-educave-900 transition-colors">
                                                    {data.title}
                                                </h3>
                                            </div>
                                            <ArrowUpRight size={24} className="opacity-0 group-hover:opacity-100 text-educave-800 transition-all" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Branding Strip */}
            <section className="bg-white border-b border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-200">
                    {["Innovation Hub", "Strategic Research", "Performance Arts", "Athletic Dept"].map((brand, i) => (
                        <div key={i} className="py-12 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-default group">
                            <span className="font-serif font-bold text-sm uppercase tracking-[0.2em] text-educave-900">{brand}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. Final Form */}
            <AdmissionForm />
        </div>
    );
};
