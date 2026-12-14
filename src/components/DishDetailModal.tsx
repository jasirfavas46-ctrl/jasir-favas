import { useEffect, useState } from 'react';
import { Clock, Flame, Minus, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { MenuItem } from '../types';
import { CulinaryImage } from './CulinaryImage';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export function DishDetailModal({ dish, onClose, onAddToCart }: DishDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/78 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl bg-[#13110F] border border-[#C9A461]/25 text-[#F5EFE6] overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#0B0A09]/80 border border-white/15 flex items-center justify-center text-[#FAF7F2] hover:text-[#C9A461] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-[#1A1613]">
                <CulinaryImage
                  src={dish.image}
                  alt={dish.name}
                  title={dish.name}
                  visualKind={dish.visualKind}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span
                        className={`inline-block w-2.5 h-2.5 border ${
                          dish.dietary === 'veg'
                            ? 'border-emerald-400 bg-emerald-500/30'
                            : 'border-amber-400 bg-amber-500/30'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={dish.dietary === 'veg' ? 'text-emerald-300' : 'text-amber-300'}>
                        {dish.dietary === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                      </span>
                    </span>
                    <span aria-hidden="true" className="text-[#A89F91]">·</span>
                    <span className="text-[#A89F91]">{dish.category}</span>
                    {dish.bestseller && (
                      <>
                        <span aria-hidden="true" className="text-[#A89F91]">·</span>
                        <span className="text-[#DFC28C] uppercase tracking-[0.14em] font-semibold">
                          Bestseller
                        </span>
                      </>
                    )}
                  </div>

                  <h3
                    id="dish-modal-title"
                    className="mt-3 font-serif text-3xl text-[#FAF7F2] leading-tight font-medium"
                  >
                    {dish.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#D8D0C3] leading-relaxed">
                    {dish.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#C9A461] mb-1">
                      Kitchen Note
                    </p>
                    <p className="text-sm italic text-[#A89F91] leading-relaxed">
                      {dish.storyNote}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-[#B8B0A2]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C9A461]" />
                      Prep {dish.prepTime}
                    </span>
                    {dish.spiceLevel && (
                      <span className="inline-flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-[#C9A461]" />
                        Profile: {dish.spiceLevel}
                      </span>
                    )}
                  </div>

                  {dish.allergens.length > 0 && (
                    <p className="mt-3 text-xs text-[#A89F91]">
                      Contains: {dish.allergens.join(', ')}
                    </p>
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#A89F91]">
                      Sample Price
                    </span>
                    <span className="font-serif text-3xl text-[#DFC28C] tabular-nums">
                      ${(dish.price * quantity).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center border border-white/20 bg-[#0B0A09]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-10 h-11 flex items-center justify-center text-[#F5EFE6] hover:text-[#DFC28C] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Increase quantity"
                        className="w-10 h-11 flex items-center justify-center text-[#F5EFE6] hover:text-[#DFC28C] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(dish, quantity);
                        onClose();
                      }}
                      className="min-h-[44px] px-6 py-2.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
