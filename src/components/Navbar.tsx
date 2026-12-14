import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, cartSubtotal, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0B0A09]/92 backdrop-blur-md border-b border-[#C9A461]/15'
            : 'bg-gradient-to-b from-[#0B0A09]/85 via-[#0B0A09]/45 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-serif text-xl sm:text-2xl tracking-[0.14em] uppercase text-[#FAF7F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A461] focus-visible:outline-offset-4"
          >
            Maison Aurelia
          </a>

          {/* Zone 2: Concise single-line text navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-[0.08em] uppercase text-[#F5EFE6]/85"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#DFC28C] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C9A461] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A461] focus-visible:outline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Cart Trigger */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open order bag with ${cartCount} items`}
              className="relative inline-flex items-center gap-2 min-h-[42px] px-3 py-2 text-xs font-medium tracking-wide text-[#F5EFE6] hover:text-[#DFC28C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A461]"
            >
              <ShoppingBag className="w-4 h-4 text-[#C9A461]" strokeWidth={1.6} />
              <span className="hidden sm:inline tabular-nums">
                {cartCount > 0 ? `${cartCount} · $${cartSubtotal.toFixed(0)}` : 'Order'}
              </span>
              {cartCount > 0 && (
                <span className="sm:hidden tabular-nums text-[11px] font-semibold text-[#DFC28C]">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="#reservations"
              className="hidden md:inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
            >
              Book a Table
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5EFE6] hover:text-[#C9A461] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 bg-[#0B0A09]/98 backdrop-blur-lg border-b border-[#C9A461]/20 px-6 py-6 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="min-h-[44px] flex items-center justify-between py-2.5 border-b border-white/8 font-serif text-2xl text-[#FAF7F2] hover:text-[#DFC28C] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-sans tracking-[0.14em] uppercase text-[#C9A461]/70">
                    Explore
                  </span>
                </a>
              ))}
              <div className="pt-5 flex flex-col gap-3">
                <a
                  href="#reservations"
                  onClick={handleLinkClick}
                  className="min-h-[46px] flex items-center justify-center bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#DFC28C] transition-colors"
                >
                  Book a Table
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
