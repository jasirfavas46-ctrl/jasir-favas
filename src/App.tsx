import { useCallback, useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CartDrawer } from './components/CartDrawer';
import { ContactLocationSection } from './components/ContactLocationSection';
import { DishDetailModal } from './components/DishDetailModal';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { SpecialOffersSection } from './components/SpecialOffersSection';
import { StorySection } from './components/StorySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { CartItem, MenuItem } from './types';

const CART_STORAGE_KEY = 'maison_aurelia_cart_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCart = useCallback((item: MenuItem, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: Math.min(20, entry.quantity + quantity) }
            : entry
        );
      }
      return [...prev, { item, quantity }];
    });
    setToastMessage(`Added ${quantity} × ${item.name}`);
  }, []);

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cart]
  );

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5EFE6]">
      {/* Google Maps Platform Tier 1/2 Quota Banner (Demo Key Defense) */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection />
        <StorySection />
        <SignatureDishesSection
          onViewDetails={setSelectedDish}
          onAddToCart={(item) => handleAddToCart(item, 1)}
        />
        <MenuSection
          cart={cart}
          onViewDetails={setSelectedDish}
          onAddToCart={(item) => handleAddToCart(item, 1)}
          onUpdateQuantity={handleUpdateQuantity}
        />
        <SpecialOffersSection
          onAddOfferToCart={(item) => {
            handleAddToCart(item, 1);
            setCartOpen(true);
          }}
        />
        <GallerySection />
        <TestimonialsSection />
        <ReservationSection />
        <ContactLocationSection quotaExceeded={mapsQuotaExceeded} />
      </main>

      <Footer />

      {/* Dish Detail Popup */}
      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Non-intrusive Add-to-Cart Feedback Toast */}
      <AnimatePresence>
        {toastMessage && !cartOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 sm:bottom-6 right-5 z-40 max-w-xs bg-[#161310] border border-[#C9A461]/45 px-4 py-3 shadow-2xl flex items-center justify-between gap-4"
          >
            <span className="text-xs text-[#FAF7F2] truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setCartOpen(true);
              }}
              className="text-xs font-semibold uppercase tracking-wider text-[#DFC28C] hover:text-[#FAF7F2] whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Compact Fixed Cart Access (stays well under 15% mobile viewport cap) */}
      {cartCount > 0 && !cartOpen && (
        <div className="sm:hidden fixed bottom-4 inset-x-4 z-30">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="w-full h-12 px-5 bg-[#C9A461] text-[#0B0A09] shadow-xl flex items-center justify-between text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">{cartCount} Items in Bag</span>
            </span>
            <span className="tabular-nums">${cartSubtotal.toFixed(2)} · View</span>
          </button>
        </div>
      )}
    </div>
  );
}
