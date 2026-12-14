import { motion } from 'motion/react';
import { IMAGES } from '../data/restaurantData';
import { CulinaryImage } from './CulinaryImage';

const STORY_PILLARS = [
  {
    index: '01.',
    title: 'Heirloom Spice & Live Fire',
    detail:
      'Every morning begins by grinding single-origin peppercorns, Kashmiri saffron, and toasted whole aromatics before igniting our oak and binchotan hearth.',
  },
  {
    index: '02.',
    title: 'Seasonal Coastal & Pasture Provenance',
    detail:
      'We partner directly with small-boat line fishermen, biodynamic market gardens, and dry-age ateliers so each menu shift follows the harvest.',
  },
  {
    index: '03.',
    title: 'Crafted for Lingering Evenings',
    detail:
      'Candlelit travertine arches, hushed acoustics, and unhurried pacing allow conversation, aroma, and culinary craft to share center stage.',
  },
];

export function StorySection() {
  return (
    <section id="story" className="bg-[#F7F3EC] text-[#1A1714] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative overflow-hidden bg-[#E7DFD3] aspect-[3/4] lg:aspect-auto lg:h-full min-h-[420px]">
              <CulinaryImage
                src={IMAGES.storyChefHearth}
                alt="Executive chef plating a hearth dish beside travertine arches in the Maison Aurelia open kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#6B6257] tracking-wide">
              The Pass · Open Hearth &amp; Travertine Dining Room
            </p>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#8A682C] font-semibold mb-4">
                Our Story &amp; Culinary Philosophy
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.08] tracking-[-0.015em] text-[#1A1714] font-medium [text-wrap:balance]">
                More Than Just a Meal. It&apos;s an Experience.
              </h2>

              <p className="mt-6 text-base sm:text-lg text-[#4A433B] leading-relaxed max-w-2xl">
                Founded around the belief that true luxury tastes unhurried, Maison Aurelia bridges centuries-old copper-pot dum traditions, Japanese hearth precision, and classical European sauce craft.
              </p>

              <p className="mt-4 text-[15px] text-[#5E564C] leading-relaxed max-w-2xl">
                Chef Julian Thorne and our culinary brigade treat every plate as an intimate dialogue between smoke, saffron, and restraint — welcoming guests into a sanctuary built for milestone celebrations and spontaneous Tuesday evenings alike.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#1A1714]/12 space-y-6">
              {STORY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-4 font-serif text-xl font-medium text-[#1A1714]">
                    <span className="text-[#8A682C] mr-2 tabular-nums">{pillar.index}</span>
                    {pillar.title}
                  </span>
                  <p className="sm:col-span-8 text-sm text-[#5E564C] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#1A1714]/12 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-serif italic text-xl text-[#1A1714]">
                  &ldquo;When spices are roasted whole and patience guides the flame, every dish speaks quietly and lingers long.&rdquo;
                </p>
                <p className="mt-1.5 text-xs tracking-[0.14em] uppercase text-[#6B6257]">
                  Julian Thorne · Executive Chef &amp; Culinary Director
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
