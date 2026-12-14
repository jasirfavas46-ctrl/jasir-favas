import { ArrowUpRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { SAMPLE_MENU_ITEMS } from '../data/restaurantData';
import type { MenuItem } from '../types';
import { CulinaryImage } from './CulinaryImage';

interface SignatureDishesSectionProps {
  onViewDetails: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export function SignatureDishesSection({
  onViewDetails,
  onAddToCart,
}: SignatureDishesSectionProps) {
  const signatures = SAMPLE_MENU_ITEMS.filter((item) => item.signature);
  const [heroDish, ...secondaryDishes] = signatures;

  if (!heroDish) return null;

  return (
    <section id="signatures" className="bg-[#0B0A09] text-[#F5EFE6] py-20 sm:py-28 border-t border-white/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A461] font-medium mb-3">
              Curated Signatures · Sample Tasting Selection
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#FAF7F2] font-medium [text-wrap:balance]">
              Dishes That Define Our Kitchen
            </h2>
          </div>
          <p className="text-sm text-[#A89F91] max-w-md leading-relaxed">
            Four emblematic creations showcasing slow copper-pot infusions, binchotan ember searing, and patisserie craft. Sample pricing displayed.
          </p>
        </div>

        {/* Lead Feature Dish — Asymmetric Editorial Spread */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-[#12100E] border border-white/10"
        >
          <div className="lg:col-span-7 relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <CulinaryImage
              src={heroDish.image}
              alt={heroDish.name}
              title={heroDish.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#DFC28C] tracking-wide">
                <span className="uppercase tracking-[0.15em] font-semibold">Bestseller</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#A89F91]">{heroDish.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#A89F91]">
                  {heroDish.dietary === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl sm:text-4xl leading-[1.12] text-[#FAF7F2] font-medium">
                {heroDish.name}
              </h3>

              <p className="mt-4 text-[15px] text-[#D8D0C3] leading-relaxed">
                {heroDish.description}
              </p>

              <p className="mt-4 text-sm italic text-[#A89F91] leading-relaxed">
                {heroDish.storyNote}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-[11px] tracking-[0.14em] uppercase text-[#A89F91]">
                  Sample Price
                </span>
                <span className="font-serif text-3xl text-[#DFC28C] tabular-nums">
                  ${heroDish.price.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onViewDetails(heroDish)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/20 text-xs font-medium tracking-[0.08em] uppercase text-[#F5EFE6] hover:border-[#C9A461] hover:text-[#DFC28C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(heroDish)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Remaining 3 Signature Courses — Staggered Editorial Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {secondaryDishes.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between bg-[#12100E] border border-white/10 hover:border-[#C9A461]/40 transition-colors"
            >
              <div>
                <div className="relative overflow-hidden aspect-[4/3] bg-[#181512]">
                  <CulinaryImage
                    src={dish.image}
                    alt={dish.name}
                    title={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {dish.bestseller && (
                      <span className="text-[#DFC28C] uppercase tracking-[0.14em] font-semibold">
                        Bestseller
                      </span>
                    )}
                    <span aria-hidden="true" className="text-[#A89F91]">·</span>
                    <span className="text-[#A89F91]">{dish.category}</span>
                    <span aria-hidden="true" className="text-[#A89F91]">·</span>
                    <span className="text-[#A89F91]">
                      {dish.dietary === 'veg' ? 'Vegetarian' : 'Non-Veg'}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl leading-snug text-[#FAF7F2] font-medium">
                    {dish.name}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#B8B0A2] leading-relaxed line-clamp-3">
                    {dish.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                <span className="font-serif text-2xl text-[#DFC28C] tabular-nums">
                  ${dish.price.toFixed(2)}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onViewDetails(dish)}
                    className="min-h-[40px] px-3 py-2 text-xs font-medium tracking-wide text-[#F5EFE6]/85 hover:text-[#DFC28C] underline underline-offset-4 decoration-white/25 hover:decoration-[#C9A461] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToCart(dish)}
                    className="min-h-[40px] inline-flex items-center gap-1 px-4 py-2 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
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
