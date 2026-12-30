import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { WEDDING_CONFIG, GalleryItem } from '../data/weddingConfig';
import { FloralDivider } from './Botanicals';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = WEDDING_CONFIG.gallery;

  const activeItem: GalleryItem | null = activeIndex !== null ? items[activeIndex] : null;

  const navigate = (dir: -1 | 1) => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + dir + items.length) % items.length);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
            Captured Moments
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
            Memories &amp; Portraits
          </h2>
          <FloralDivider className="mt-4" />
          <p className="mt-4 text-sm text-charcoal-soft max-w-md mx-auto leading-relaxed">
            A curated gallery frame for Nidhi &amp; Keval’s photographs. No stock portraits are used—simply add your actual photos to populate each frame.
          </p>
        </div>

        {/* Editorial Mixed-Proportion Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item, idx) => {
            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : item.aspect === 'landscape'
                  ? 'aspect-[4/3] sm:col-span-2 lg:col-span-2'
                  : 'aspect-square';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-sm paper-card text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${aspectClass}`}
              >
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FBF8F1] to-[#F0EAE0]">
                    <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center mb-4 text-gold group-hover:scale-105 transition-transform">
                      <Camera className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-sage-deep mb-1.5">
                      {item.label}
                    </p>
                    <p className="font-editorial text-xl text-charcoal mb-2">{item.caption}</p>
                    <p className="text-[11px] text-charcoal-soft/80 max-w-[200px] leading-relaxed">
                      {item.placeholderNote}
                    </p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-charcoal/55 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-xs text-ivory tracking-wide">{item.caption}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close viewer"
              className="absolute top-5 right-5 text-ivory/80 hover:text-ivory p-2 rounded-full border border-ivory/20"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 text-ivory/80 hover:text-ivory p-2.5 rounded-full border border-ivory/20 bg-charcoal/40"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-ivory rounded-sm overflow-hidden shadow-2xl border border-gold/30"
            >
              {activeItem.imageUrl ? (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.caption}
                  className="w-full max-h-[70vh] object-contain bg-cream"
                />
              ) : (
                <div className="aspect-[4/3] flex flex-col items-center justify-center p-10 text-center bg-cream">
                  <Camera className="w-8 h-8 text-gold mb-4" />
                  <p className="text-[11px] uppercase tracking-[0.24em] text-sage-deep mb-2">
                    {activeItem.label}
                  </p>
                  <p className="font-editorial text-2xl text-charcoal mb-2">{activeItem.caption}</p>
                  <p className="text-xs text-charcoal-soft max-w-sm leading-relaxed">
                    {activeItem.placeholderNote}
                  </p>
                </div>
              )}
              <div className="px-6 py-4 flex items-center justify-between border-t border-gold/20">
                <span className="font-editorial text-lg text-charcoal">{activeItem.caption}</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-charcoal-soft">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 text-ivory/80 hover:text-ivory p-2.5 rounded-full border border-ivory/20 bg-charcoal/40"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
