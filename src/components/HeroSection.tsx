import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/restaurantData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[640px] h-screen max-h-[980px] w-full overflow-hidden bg-[#0B0A09] flex items-end"
    >
      {/* Subtle animated cinematic background */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0.85 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <motion.img
          src={IMAGES.heroFineDining}
          alt="Candlelit fine dining table at Maison Aurelia featuring diver scallops, seared tenderloin, and forged brass cutlery"
          referrerPolicy="no-referrer"
          animate={{ scale: [1.0, 1.035, 1.0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full object-cover object-center will-change-transform"
        />
      </motion.div>

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/55 to-[#0B0A09]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/80 via-[#0B0A09]/25 to-transparent"
      />

      {/* Editorial Hero Foreground */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-14 sm:pb-20 pt-28">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[#DFC28C] mb-4 font-medium"
          >
            Maison Aurelia · Contemporary Hearth &amp; Heritage Gastronomy
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.5rem,5.4vw,4.85rem)] leading-[1.03] tracking-[-0.015em] text-[#FAF7F2] font-medium [text-wrap:balance]"
          >
            Where Every Bite Tells a Story.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base sm:text-lg text-[#F5EFE6]/85 leading-relaxed max-w-xl"
          >
            Discover exceptional flavours, unforgettable moments and a dining experience crafted with passion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#reservations"
              className="inline-flex items-center gap-2.5 min-h-[48px] px-7 py-3.5 border border-[#F5EFE6]/35 bg-[#0B0A09]/45 backdrop-blur-sm text-[#FAF7F2] text-xs font-semibold tracking-[0.12em] uppercase hover:border-[#C9A461] hover:text-[#DFC28C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A461] focus-visible:outline-offset-2"
            >
              <span>Reserve Your Table</span>
            </a>
          </motion.div>
        </div>

        {/* Quiet bottom editorial strip */}
        <div className="mt-12 pt-6 border-t border-[#F5EFE6]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#F5EFE6]/70">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Tuesday – Sunday Service</span>
            <span aria-hidden="true">·</span>
            <span>Open Hearth Kitchen &amp; Tasting Counter</span>
            <span aria-hidden="true">·</span>
            <span>Private Cellar Dining</span>
          </div>
          <a
            href="#story"
            className="inline-flex items-center gap-2 text-[#DFC28C] hover:text-[#FAF7F2] transition-colors tracking-[0.12em] uppercase"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
