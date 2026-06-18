import React, { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../data';
import { ChevronLeft, ChevronRight, X, ZoomIn, Compass } from 'lucide-react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');

  const categories = ['All', 'Health', 'Education', 'Clean Water', 'Local Economy', 'Environment', 'Peace'];
  const years = ['All', '2025-26', '2024-25', '2023-24'];

  // Lightbox view states
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter list
  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchYear = selectedYear === 'All' || item.year === selectedYear;
      return matchCat && matchYear;
    });
  }, [selectedCategory, selectedYear]);

  // Click handler to open lightbox
  const openLightbox = (imageIndexInFiltered: number) => {
    const item = filteredItems[imageIndexInFiltered];
    const originalIndex = GALLERY_ITEMS.findIndex(g => g.id === item.id);
    if (originalIndex !== -1) {
      setLightboxIndex(originalIndex);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <div id="gallery-exploration" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">

      {/* Full-width premium Page Hero */}
      <PageHero
        title="Snapshots of Our Impact"
        badge="Visual History"
        description="A collection of photo journals, handover ceremonies, and on-ground community meetings documenting our ongoing initiatives."
        iconName="Compass"
        bgImage="assets/Rotary-hero.png"
      />

      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="space-y-12">

            {/* Filter Row controls */}
            <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl space-y-4 border border-slate-200/50 dark:border-slate-800/80">

              {/* Theme categories selection */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-500 font-mono uppercase tracking-wider block">Filter by Cause:</span>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${selectedCategory === cat
                          ? 'bg-blue-700 border-blue-800 text-white shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-400 dark:hover:bg-slate-800'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Year categories selection */}
              <div className="space-y-1 pt-3 border-t border-slate-200/50 dark:border-slate-800/50">
                <span className="text-xs font-bold text-slate-500 font-mono uppercase tracking-wider block">Filter by Year:</span>
                <div className="flex flex-wrap gap-2">
                  {years.map((yr) => (
                    <button
                      key={yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${selectedYear === yr
                          ? 'bg-amber-500 border-amber-600 text-slate-950 shadow'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-400 dark:hover:bg-slate-800'
                        }`}
                    >
                      {yr === 'All' ? 'All Years' : yr}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Image Grid panel */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, i) => (
                  <div
                    key={item.id}
                    onClick={() => openLightbox(i)}
                    className="group relative bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
                  >

                    {/* Photo Canvas */}
                    <div className="relative h-64 overflow-hidden bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Overlay details zoom trigger */}
                      <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                        <div className="bg-white/15 backdrop-blur px-4 py-2.5 rounded-xl border border-white/20 text-white flex items-center gap-1.5 text-xs font-semibold">
                          <ZoomIn className="h-4 w-4" />
                          <span>View Fullscreen</span>
                        </div>
                      </div>

                      {/* Subheading Float Badges */}
                      <span className="absolute bottom-4 left-4 text-[10px] font-mono font-bold bg-slate-950/80 text-amber-400 px-2.5 py-1 rounded-lg border border-slate-700 backdrop-blur-sm shadow">
                        {item.year}
                      </span>

                      <span className="absolute top-4 right-4 text-[10px] font-mono font-bold bg-blue-700/95 text-white px-2.5 py-1 rounded-lg shadow">
                        {item.category}
                      </span>
                    </div>

                    {/* Detail block */}
                    <div className="p-4 space-y-1">
                      <h4 className="font-bold text-slate-950 dark:text-white text-sm tracking-tight leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-400  leading-relaxed truncate">
                        {item.description}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
                <Compass className="h-10 w-10 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No media gallery items match selected filters.</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSelectedYear('All'); }}
                  className="text-xs text-blue-700 dark:text-blue-400 hover:underline mt-2 font-mono font-bold"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* FULL-SCREEN LIGHTBOX OVERLAY */}
            {activeItem && (
              <div className="fixed inset-0 bg-slate-950/95 z-50 flex flex-col justify-between items-center p-4 backdrop-blur animate-fade-in text-white">

                {/* Lightbox header bar */}
                <div className="w-full max-w-5xl flex justify-between items-center pt-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono font-bold text-amber-400 tracking-wider uppercase bg-white/10 px-2.5 py-0.5 rounded-md">{activeItem.category} • {activeItem.year}</span>
                    <h4 className="font-extrabold text-sm md:text-base tracking-tight leading-none pt-0.5 text-slate-200">{activeItem.title}</h4>
                  </div>
                  <button
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close Lightbox"
                    className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center border border-white/10 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Core Image canvas + Next/Prev controls */}
                <div className="relative w-full max-w-5xl flex items-center justify-between gap-4 flex-1 my-6">

                  {/* Prev Trigger */}
                  <button
                    onClick={handlePrev}
                    aria-label="Previous Image"
                    className="absolute left-2 md:left-4 z-10 p-3 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-2xl cursor-pointer min-h-[48px] min-w-[48px] flex items-center justify-center transition-all shadow-md hover:scale-105"
                  >
                    <ChevronLeft className="h-6 w-6 text-white" />
                  </button>

                  {/* Img frame */}
                  <div className="w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
                    <img
                      src={activeItem.image}
                      alt={activeItem.title}
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full object-contain rounded-2xl border border-white/5 shadow-22xl select-none"
                    />
                  </div>

                  {/* Next Trigger */}
                  <button
                    onClick={handleNext}
                    aria-label="Next Image"
                    className="absolute right-2 md:right-4 z-10 p-3 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-2xl cursor-pointer min-h-[48px] min-w-[48px] flex items-center justify-center transition-all shadow-md hover:scale-105"
                  >
                    <ChevronRight className="h-6 w-6 text-white" />
                  </button>

                </div>

                {/* Caption block footer */}
                <div className="w-full max-w-3xl text-center pb-4 space-y-1 border-t border-white/10 pt-4">
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
                    {activeItem.description}
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono pt-1">
                    File Index {lightboxIndex! + 1} of {GALLERY_ITEMS.length} • Registered Offline Cache
                  </div>
                </div>

              </div>
            )}

          </RevealSection>
        </div>
      </div>
    </div>
  );
}
