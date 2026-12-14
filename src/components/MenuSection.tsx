import { useMemo, useState } from 'react';
import { Minus, Plus, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, RESTAURANT_PROFILE, SAMPLE_MENU_ITEMS } from '../data/restaurantData';
import type { CartItem, DietaryType, MenuCategory, MenuItem } from '../types';
import { CulinaryImage } from './CulinaryImage';

interface MenuSectionProps {
  cart: CartItem[];
  onViewDetails: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export function MenuSection({
  cart,
  onViewDetails,
  onAddToCart,
  onUpdateQuantity,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All Items');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | DietaryType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const cartQuantities = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of cart) {
      counts[entry.item.id] = entry.quantity;
    }
    return counts;
  }, [cart]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SAMPLE_MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All Items' && item.category !== selectedCategory) {
        return false;
      }
      if (dietaryFilter !== 'all' && item.dietary !== dietaryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  return (
    <section
      id="menu"
      className="bg-[#110F0D] text-[#F5EFE6] py-20 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Heading & Sample Pricing Notice */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A461] font-medium mb-3">
              Interactive Digital Menu
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#FAF7F2] font-medium [text-wrap:balance]">
              Explore Our Culinary Repertoire
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#A89F91] max-w-md leading-relaxed">
            {RESTAURANT_PROFILE.sampleNotice}
          </p>
        </div>

        {/* Search & Dietary Controls */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients, or cuisine..."
              aria-label="Search menu dishes"
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 bg-[#0B0A09] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#7C7367] focus:outline-none focus:border-[#C9A461] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#A89F91] hover:text-[#FAF7F2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by dietary preference"
            className="inline-flex items-center p-1 bg-[#0B0A09] border border-white/12 self-start"
          >
            {(
              [
                { key: 'all', label: 'All Dishes' },
                { key: 'veg', label: 'Vegetarian' },
                { key: 'non-veg', label: 'Non-Veg' },
              ] as const
            ).map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setDietaryFilter(option.key)}
                className={`min-h-[38px] px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dietaryFilter === option.key
                    ? 'bg-[#C9A461] text-[#0B0A09] font-semibold'
                    : 'text-[#B8B0A2] hover:text-[#FAF7F2]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Rail (All 11 Categories) */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-white/10"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[42px] px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#C9A461] text-[#0B0A09] border-[#C9A461] font-semibold'
                    : 'bg-transparent text-[#D8D0C3] border-white/12 hover:border-[#C9A461]/50 hover:text-[#DFC28C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Meta */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#A89F91]">
          <span className="tabular-nums">
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
            {selectedCategory !== 'All Items' ? ` in ${selectedCategory}` : ''}
          </span>
          {(selectedCategory !== 'All Items' || dietaryFilter !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Items');
                setDietaryFilter('all');
                setSearchQuery('');
              }}
              className="text-[#DFC28C] hover:text-[#FAF7F2] underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 py-16 px-6 text-center border border-white/10 bg-[#0B0A09]">
            <p className="font-serif text-2xl text-[#FAF7F2]">
              No matching dishes found
            </p>
            <p className="mt-2 text-sm text-[#A89F91]">
              Try adjusting your search term, dietary filter, or category selection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Items');
                setDietaryFilter('all');
                setSearchQuery('');
              }}
              className="mt-6 min-h-[44px] px-6 py-2.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#DFC28C] transition-colors cursor-pointer"
            >
              Show All Menu Items
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => {
              const qty = cartQuantities[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between bg-[#161310] border border-white/10 hover:border-[#C9A461]/40 transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onViewDetails(item)}
                      className="block w-full text-left relative overflow-hidden aspect-[4/3] bg-[#0B0A09] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A461]"
                      aria-label={`Inspect details for ${item.name}`}
                    >
                      <CulinaryImage
                        src={item.image}
                        alt={item.name}
                        title={item.name}
                        visualKind={item.visualKind}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                          item.imageFocus || 'object-center'
                        }`}
                      />
                    </button>

                    <div className="p-5 sm:p-6">
                      {/* Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <span
                            className={`inline-block w-2.5 h-2.5 border ${
                              item.dietary === 'veg'
                                ? 'border-emerald-400 bg-emerald-500/35'
                                : 'border-amber-400 bg-amber-500/35'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              item.dietary === 'veg' ? 'text-emerald-300' : 'text-amber-300'
                            }
                          >
                            {item.dietary === 'veg' ? 'Vegetarian' : 'Non-Veg'}
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-[#7C7367]">·</span>
                        <span className="text-[#A89F91]">{item.category}</span>
                        {item.bestseller && (
                          <>
                            <span aria-hidden="true" className="text-[#7C7367]">·</span>
                            <span className="text-[#DFC28C] uppercase tracking-[0.12em] font-semibold">
                              Bestseller
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-serif text-[22px] leading-snug text-[#FAF7F2] font-medium">
                        <button
                          type="button"
                          onClick={() => onViewDetails(item)}
                          className="text-left hover:text-[#DFC28C] transition-colors cursor-pointer"
                        >
                          {item.name}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[#B8B0A2] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-serif text-2xl text-[#DFC28C] tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>
                      <span className="block text-[11px] text-[#7C7367]">
                        Sample price
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onViewDetails(item)}
                        className="min-h-[40px] px-2.5 py-2 text-xs text-[#D8D0C3] hover:text-[#DFC28C] underline underline-offset-4 decoration-white/20 hover:decoration-[#C9A461] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Details
                      </button>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center border border-[#C9A461]/50 bg-[#0B0A09]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-10 h-10 flex items-center justify-center text-[#FAF7F2] hover:text-[#DFC28C] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-[#DFC28C] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Add one more ${item.name}`}
                            className="w-10 h-10 flex items-center justify-center text-[#FAF7F2] hover:text-[#DFC28C] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
