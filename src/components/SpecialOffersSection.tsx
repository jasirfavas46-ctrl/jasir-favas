import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { SPECIAL_OFFERS } from '../data/restaurantData';
import type { MenuItem } from '../types';
import { CulinaryImage } from './CulinaryImage';

interface SpecialOffersSectionProps {
  onAddOfferToCart: (item: MenuItem) => void;
}

export function SpecialOffersSection({ onAddOfferToCart }: SpecialOffersSectionProps) {
  return (
    <section className="bg-[#F7F3EC] text-[#1A1714] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#1A1714]/12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A682C] font-semibold mb-3">
              Seasonal Invitations &amp; Chef Pairings
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#1A1714] font-medium [text-wrap:balance]">
              Curated Tasting Bundles &amp; Celebrations
            </h2>
          </div>
          <p className="text-sm text-[#5E564C] max-w-md leading-relaxed">
            Illustrative seasonal bundles pairing our most requested courses with artisanal desserts.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SPECIAL_OFFERS.map((offer, idx) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FAF7F2] border border-[#1A1714]/12 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DDD0]">
                  <CulinaryImage
                    src={offer.image}
                    alt={offer.title}
                    title={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A682C] font-medium">
                    <span className="uppercase tracking-[0.14em]">{offer.kicker}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6B6257]">{offer.availability}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl leading-snug text-[#1A1714] font-medium">
                    {offer.title}
                  </h3>

                  <p className="mt-2 text-xs tracking-wide uppercase text-[#6B6257]">
                    {offer.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-[#4A433B] leading-relaxed">
                    {offer.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-5 border-t border-[#1A1714]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl text-[#1A1714] tabular-nums">
                    ${offer.samplePrice.toFixed(2)}
                  </span>
                  <span className="text-sm text-[#7C7367] line-through tabular-nums">
                    ${offer.originalSamplePrice.toFixed(2)}
                  </span>
                  <span className="text-xs text-[#6B6257]">Sample bundle</span>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="#reservations"
                    className="min-h-[42px] inline-flex items-center px-4 py-2 border border-[#1A1714]/25 text-xs font-medium tracking-[0.08em] uppercase text-[#1A1714] hover:border-[#8A682C] hover:text-[#8A682C] transition-colors whitespace-nowrap shrink-0"
                  >
                    Reserve Table
                  </a>
                  <button
                    type="button"
                    onClick={() => onAddOfferToCart(offer.menuItemEquivalent)}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2 bg-[#1A1714] text-[#FAF7F2] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#8A682C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Bundle</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
