import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const CampusGallery: React.FC = () => {
  const navigate = useNavigate();
  const onNavigate = (page: string) => navigate(`/${page}`);
  const images = [
    {
      id: "campus",
      src: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=1200&auto=format&fit=crop",
      title: "Our Mpererwe Home",
      location: "Off Namere Road",
      size: "col-span-1 md:col-span-2 row-span-2"
    },
    {
      id: "play",
      src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=700&auto=format&fit=crop",
      title: "Play Group Fun",
      location: "Ages 2+",
      size: "col-span-1 row-span-1"
    },
    {
      id: "nature",
      src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=700&auto=format&fit=crop",
      title: "Learning From Nature",
      location: "Outdoor Discovery",
      size: "col-span-1 row-span-1"
    },
    {
      id: "culture",
      src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1400&auto=format&fit=crop",
      title: "Cultural Day Celebrations",
      location: "Heritage & Diversity",
      size: "col-span-1 md:col-span-2 row-span-1"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">

        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-educave-800 font-bold tracking-widest uppercase text-xs mb-4 block">Our Days at Nicolette</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-educave-900">
              Small School, <span className="italic text-gray-400">Big Love</span>
            </h2>
          </div>
          <button
            onClick={() => onNavigate?.('contact')}
            className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-800 hover:text-educave-900 transition-colors group"
          >
            Explore Our Community <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 md:grid-rows-2 gap-4 h-[1000px] md:h-[600px]">
          {images.map((img) => (
            <div key={img.id} className={`relative group overflow-hidden rounded-sm ${img.size}`}>
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-educave-900/0 group-hover:bg-educave-900/60 transition-colors duration-500"></div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                <div className="flex items-center gap-2 text-educave-200 text-xs font-bold uppercase tracking-widest mb-2">
                  <MapPin className="w-4 h-4" /> {img.location}
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <button
            onClick={() => onNavigate?.('contact')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-educave-800"
          >
            Explore Our Community <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};