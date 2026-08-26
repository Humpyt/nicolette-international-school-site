import React, { useState } from 'react';
import { Image as ImageIcon, PlayCircle, X, ChevronLeft, ChevronRight, Maximize2, Share2, Check } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';
import { SafeImage } from './SafeImage';

export const GalleryPage: React.FC = () => {

   const [activeFilter, setActiveFilter] = useState('All');
   const [selectedImage, setSelectedImage] = useState<number | null>(null);
   const [isLightboxVisible, setIsLightboxVisible] = useState(false);
   const [isShared, setIsShared] = useState(false);

   const images = [
      { id: 1, src: "/gallery-images/main-quad-sunset.jpg", cat: "Campus", span: "col-span-1 md:col-span-2 row-span-2", title: "Main Quad at Sunset" },
      { id: 2, src: "/gallery-images/commencement-2024.jpg", cat: "Student Life", span: "col-span-1 row-span-1", title: "Commencement 2024" },
      { id: 3, src: "/gallery-images/varsity-rowing.jpg", cat: "Sports", span: "col-span-1 row-span-1", title: "Varsity Rowing" },
      { id: 4, src: "/gallery-images/student-art-gallery.jpg", cat: "Arts", span: "col-span-1 row-span-2", title: "Student Art Gallery" },
      { id: 5, src: "/gallery-images/study-group.jpg", cat: "Student Life", span: "col-span-1 row-span-1", title: "Study Group" },
      { id: 6, src: "/gallery-images/bio-tech-lab.jpg", cat: "Research", span: "col-span-1 md:col-span-2 row-span-1", title: "Bio-Tech Lab" },
      { id: 7, src: "/gallery-images/central-library.jpg", cat: "Campus", span: "col-span-1 row-span-1", title: "Central Library Interior" },
      { id: 8, src: "/gallery-images/football-championship.jpg", cat: "Sports", span: "col-span-1 row-span-1", title: "Football Championship" },
      { id: 9, src: "/gallery-images/historical-hall.jpg", cat: "Campus", span: "col-span-1 row-span-1", title: "Historical Hall" },
   ];

   const filteredImages = activeFilter === 'All' ? images : images.filter(img => img.cat === activeFilter);
   const categories = ["All", "Campus", "Student Life", "Arts", "Sports", "Research"];

   const openLightbox = (id: number) => {
      setSelectedImage(id);
      setIsLightboxVisible(true);
      document.body.style.overflow = 'hidden';
   };

   const closeLightbox = () => {
      setIsLightboxVisible(false);
      document.body.style.overflow = 'unset';
   };

   const navigateImage = (direction: 'next' | 'prev') => {
      if (selectedImage === null) return;
      const currentIndex = images.findIndex(img => img.id === selectedImage);
      let newIndex;
      if (direction === 'next') {
         newIndex = (currentIndex + 1) % images.length;
      } else {
         newIndex = (currentIndex - 1 + images.length) % images.length;
      }
      const nextImg = images[newIndex];
      if (nextImg) setSelectedImage(nextImg.id);
      setIsShared(false); // Reset share status on navigation
   };

   const handleShare = async () => {
      const shareData = {
         title: currentLightboxImage?.title || 'Educave Gallery',
         text: `Check out this photo from Educave University: ${currentLightboxImage?.title}`,
         url: window.location.href,
      };

      try {
         if (navigator.share) {
            await navigator.share(shareData);
         } else {
            await navigator.clipboard.writeText(window.location.href);
            setIsShared(true);
            setTimeout(() => setIsShared(false), 2000);
         }
      } catch (err) {
         console.error('Share failed:', err);
      }
   };

   const currentLightboxImage = selectedImage !== null ? images.find(img => img.id === selectedImage) : null;

   return (
      <div className="animate-in fade-in duration-500 bg-white min-h-screen font-sans">

         {/* Hero */}
         <section className="relative py-24 bg-educave-900 text-white overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('/textures/cubes.png')]"></div>
            <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center relative z-10">
               <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
                  <ImageIcon size={14} /> <span className="text-xs font-bold uppercase tracking-widest">Visual Archive</span>
               </div>
               <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Campus <span className="text-educave-600 italic">Lens.</span></h1>
               <p className="text-gray-300 max-w-2xl mx-auto text-lg font-light">
                  A curated collection of moments that define the Educave experience. From architectural marvels to fleeting moments of student joy.
               </p>
            </div>
         </section>

         {/* Filter Bar */}
         <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-4">
               <div className="flex flex-wrap justify-center gap-2">
                  {categories.map(cat => (
                     <button
                        key={cat}
                        onClick={() => setActiveFilter(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeFilter === cat ? 'bg-educave-900 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                     >
                        {cat}
                     </button>
                  ))}
               </div>
               <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                  Showing {filteredImages.length} Photos
               </div>
            </div>
         </div>

         {/* Masonry Grid */}
         <section className="py-16 bg-educave-50">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
                  {filteredImages.map((img) => (
                     <div
                        key={img.id}
                        onClick={() => openLightbox(img.id)}
                        className={`relative group overflow-hidden rounded-xl cursor-zoom-in ${activeFilter === 'All' ? img.span : 'col-span-1 row-span-1'}`}
                     >
                        <SafeImage
                           src={img.src}
                           alt={img.title}
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                           fallbackIcon={<ImageIcon size={32} className="text-white/20" />}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300"></div>

                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                           <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20">
                              <Maximize2 size={16} />
                           </div>
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                           <span className="text-[10px] font-bold uppercase tracking-widest text-educave-600 mb-1">{img.cat}</span>
                           <h3 className="text-white font-serif font-bold text-lg">{img.title}</h3>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Video Tour Strip */}
         <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
               <div className="relative rounded-2xl overflow-hidden h-[500px] group cursor-pointer">
                  <img src="/gallery-images/virtual-tour.jpg" className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" alt="Video" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-educave-900/40 flex flex-col items-center justify-center text-white">
                     <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-educave-900 mb-6 shadow-[0_0_40px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform">
                        <PlayCircle size={40} fill="currentColor" className="border-none" />
                     </button>
                     <h2 className="text-4xl font-serif font-bold">Take a Virtual Tour</h2>
                     <p className="mt-4 text-lg text-gray-200">Explore our 150-acre campus from anywhere in the world.</p>
                  </div>
               </div>
            </div>
         </section>

         <AdmissionForm />

         {/* Creative Lightbox Overlay */}
         <div
            className={`fixed inset-0 z-[100] transition-all duration-500 flex items-center justify-center ${isLightboxVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
         >
            {/* Dynamic Blur Background */}
            <div
               className={`absolute inset-0 bg-educave-950/95 backdrop-blur-xl transition-opacity duration-700 ${isLightboxVisible ? 'opacity-100' : 'opacity-0'}`}
               onClick={closeLightbox}
            ></div>

            {/* Top Toolbar */}
            <div className={`absolute top-0 left-0 w-full p-6 flex justify-between items-center z-[110] transition-transform duration-500 delay-100 ${isLightboxVisible ? 'translate-y-0' : '-translate-y-full'}`}>
               <div className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-full bg-educave-800 flex items-center justify-center font-bold text-xs">
                     {images.findIndex(img => img.id === selectedImage) + 1}
                  </div>
                  <div>
                     <p className="text-xs font-bold uppercase tracking-widest text-white/50">{currentLightboxImage?.cat}</p>
                     <p className="font-serif text-lg">{currentLightboxImage?.title}</p>
                  </div>
               </div>
               <div className="flex gap-2">
                  <button
                     onClick={handleShare}
                     className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${isShared ? 'bg-educave-700 border-educave-500 text-white' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'}`}
                  >
                     {isShared ? <Check size={18} /> : <Share2 size={18} />}
                  </button>
                  <button onClick={closeLightbox} className="w-12 h-12 rounded-full bg-educave-900 border border-educave-800 flex items-center justify-center text-white hover:bg-red-600 transition-colors ml-4 shadow-xl"><X size={24} /></button>
               </div>
            </div>

            {/* Main Image Container */}
            <div className={`relative z-[105] w-full max-w-6xl px-4 flex items-center justify-center transition-all duration-700 ${isLightboxVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>

               {/* Controls */}
               <button
                  onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
                  className="absolute left-8 lg:-left-20 w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-educave-900 transition-all group z-[110]"
               >
                  <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
               </button>

               <div className="relative group/image">
                  <SafeImage
                     src={currentLightboxImage?.src}
                     alt={currentLightboxImage?.title}
                     className="max-h-[80vh] w-auto h-auto rounded-lg shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10"
                  />
                  {/* Grainy Texture Overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-20 contrast-125 mix-blend-soft-light bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
               </div>

               <button
                  onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
                  className="absolute right-8 lg:-right-20 w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-educave-900 transition-all group z-[110]"
               >
                  <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>

            {/* Bottom Strip */}
            <div className={`absolute bottom-0 left-0 w-full p-12 text-center transition-opacity duration-500 delay-300 ${isLightboxVisible ? 'opacity-100' : 'opacity-0'}`}>
               <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Shot on location — Educave NYC Campus</p>
            </div>
         </div>
      </div>
   );
};
