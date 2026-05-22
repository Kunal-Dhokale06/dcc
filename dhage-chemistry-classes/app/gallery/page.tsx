'use client';

import React, { useState, useEffect } from 'react';

import { Image, ChevronLeft, ChevronRight, X, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { getGalleryItems } from '@/lib/db';
import { GalleryItem } from '@/types';
import { INITIAL_GALLERY } from '@/data/mockData';

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    async function loadGallery() {
      try {
        const data = await getGalleryItems();
        setItems(data);
      } catch (e) {
        setItems(INITIAL_GALLERY);
      } finally {
        setLoading(false);
      }
    }
    loadGallery();
  }, []);

  const categories = ['All', 'Classroom', 'Events', 'Seminars', 'Activities'];

  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter(x => x.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const showPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  return (
    <div className="flex flex-col w-full relative">
      
      {/* 1. Header Section */}
      <section className="bg-navy-950 text-white py-16 sm:py-24 text-center relative border-b border-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <SlidersHorizontal className="h-12 w-12 text-chemgreen-400 mx-auto animate-float" />
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Institute Gallery
          </h1>
          <p className="text-navy-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Take a look inside our classrooms, seminars, workshops, and student awards ceremonies.
          </p>
        </div>
      </section>

      {/* 2. Category Filter Bar */}
      <section className="py-6 border-b border-navy-100 dark:border-navy-900 bg-slate-50 dark:bg-navy-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  closeLightbox();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-chemgreen-500 text-white'
                    : 'bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 text-navy-700 dark:text-navy-300 hover:border-chemgreen-500/25'
                }`}
              >
                {cat === 'All' ? 'All Photos' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Masonry Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(n => (
                <div key={n} className="animate-pulse bg-slate-100 dark:bg-navy-900 aspect-[4/3] rounded-2xl" />
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-16 text-center space-y-2 text-navy-500">
              <Image className="h-12 w-12 mx-auto opacity-35" />
              <p className="font-bold text-lg">No photos found in this category.</p>
              <p className="text-xs">Select another category or refresh.</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredItems.map((item, index) => (
                <div 
                  key={item.id}
                  onClick={() => openLightbox(index)}
                  className="break-inside-avoid relative rounded-2xl overflow-hidden cursor-pointer border border-navy-100 dark:border-navy-900 group shadow-sm hover:shadow-lg hover:border-chemgreen-500/30 transition-all duration-300"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  {/* Overlay text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                    <span className="text-[10px] font-bold text-chemgreen-400 uppercase tracking-widest">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-sm leading-snug mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 4. Lightbox Overlay Drawer */}
      {lightboxIndex !== null && (
          <div 
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            {/* Header controls */}
            <div className="absolute top-4 inset-x-4 flex justify-between items-center text-white z-50">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-400">
                Photo {lightboxIndex + 1} of {filteredItems.length} • {filteredItems[lightboxIndex].category}
              </span>
              <button 
                onClick={closeLightbox}
                className="p-2 bg-navy-900/60 rounded-full hover:bg-red-500 text-white transition-colors cursor-pointer focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Left Nav Button */}
            <button 
              onClick={showPrev}
              className="absolute left-4 p-3 bg-navy-900/40 rounded-full hover:bg-chemgreen-500 text-white transition-all cursor-pointer z-50 pointer-events-auto"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            {/* Main Image View */}
            <div className="max-w-5xl max-h-[80vh] w-full flex flex-col items-center justify-center relative select-none">
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[72vh] object-contain rounded-lg border border-navy-800 shadow-2xl"
                onClick={e => e.stopPropagation()} // prevent close on image click
              />
              <div className="text-center text-white mt-4 max-w-xl">
                <h3 className="font-bold text-base leading-snug">{filteredItems[lightboxIndex].title}</h3>
              </div>
            </div>

            {/* Right Nav Button */}
            <button 
              onClick={showNext}
              className="absolute right-4 p-3 bg-navy-900/40 rounded-full hover:bg-chemgreen-500 text-white transition-all cursor-pointer z-50 pointer-events-auto"
            >
              <ChevronRight className="h-7 w-7" />
            </button>

          </div>
      )}

    </div>
  );
}
