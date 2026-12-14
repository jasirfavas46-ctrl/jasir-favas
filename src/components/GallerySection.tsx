import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_PHOTOS } from '../data/restaurantData';
import { CulinaryImage } from './CulinaryImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#0B0A09] text-[#F5EFE6] py-20 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A461] font-medium mb-3">
              Atmosphere &amp; Visual Journal
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#FAF7F2] font-medium [text-wrap:balance]">
              Inside the Kitchen &amp; Dining Room
            </h2>
          </div>
          <p className="text-sm text-[#A89F91] max-w-md leading-relaxed">
            Select any frame to inspect plating detail, hearth craftsmanship, and evening ambience.
          </p>
        </div>

        {/* Masonry-Inspired Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 auto-rows-[240px] gap-5">
          {GALLERY_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveIndex(index)}
              className={`group relative overflow-hidden bg-[#151210] border border-white/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A461] ${photo.spanClass}`}
            >
              <CulinaryImage
                src={photo.image}
                alt={photo.title}
                title={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#DFC28C]">
                  {photo.category}
                </span>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#FAF7F2] font-medium">
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs text-[#D8D0C3]/85 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIndex(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-4xl bg-[#110F0D] border border-[#C9A461]/25 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery viewer"
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/75 border border-white/20 flex items-center justify-center text-[#FAF7F2] hover:text-[#DFC28C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#0B0A09]">
                <CulinaryImage
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous gallery photograph"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/70 border border-white/15 flex items-center justify-center text-[#FAF7F2] hover:text-[#DFC28C] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Next gallery photograph"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/70 border border-white/15 flex items-center justify-center text-[#FAF7F2] hover:text-[#DFC28C] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#C9A461]">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#FAF7F2] mt-0.5">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-[#A89F91] mt-1">{activePhoto.caption}</p>
                </div>
                <span className="text-xs text-[#A89F91] tabular-nums">
                  {activeIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
