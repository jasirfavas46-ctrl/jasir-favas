import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { SAMPLE_REVIEWS } from '../data/restaurantData';

export function TestimonialsSection() {
  return (
    <section className="bg-[#F7F3EC] text-[#1A1714] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#1A1714]/12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A682C] font-semibold mb-3">
              Guest Impressions
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#1A1714] font-medium [text-wrap:balance]">
              Evenings Remembered Around Our Table
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6B6257] max-w-md leading-relaxed">
            Sample placeholder guest testimonials below are formatted for demonstration and ready to be replaced with verified reviews.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {SAMPLE_REVIEWS.map((review, index) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FAF7F2] border border-[#1A1714]/12 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1" aria-label={`Rated ${review.rating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#C9A461] text-[#C9A461]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#6B6257] tabular-nums">
                    {review.rating.toFixed(1)} / 5
                  </span>
                </div>

                <p className="mt-6 font-serif text-xl sm:text-[22px] leading-relaxed text-[#1A1714]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-8 pt-5 border-t border-[#1A1714]/10">
                <p className="text-sm font-semibold text-[#1A1714]">
                  {review.guestName}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B6257]">
                  <span>{review.occasion}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.visitLabel}</span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
