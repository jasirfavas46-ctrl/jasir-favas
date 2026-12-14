import { RESTAURANT_PROFILE } from '../data/restaurantData';

export function Footer() {
  return (
    <footer className="bg-[#0B0A09] text-[#A89F91] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="font-serif text-2xl tracking-[0.14em] uppercase text-[#FAF7F2]"
            >
              {RESTAURANT_PROFILE.brandName}
            </a>
            <p className="mt-4 text-sm text-[#A89F91] leading-relaxed max-w-sm">
              {RESTAURANT_PROFILE.tagline}. Crafted around heirloom spices, live-fire cookery, and unhurried evening hospitality.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.16em] text-[#DFC28C] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-[#FAF7F2] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#FAF7F2] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FAF7F2] transition-colors">
                  Digital Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FAF7F2] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reservations" className="hover:text-[#FAF7F2] transition-colors">
                  Book a Table
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#DFC28C] mb-4">
              Opening Hours
            </p>
            <ul className="space-y-2 text-sm">
              {RESTAURANT_PROFILE.hours.map((item) => (
                <li key={item.days}>
                  <span className="block text-[#F5EFE6]">{item.days}</span>
                  <span className="text-xs tabular-nums">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#DFC28C] mb-4">
              Contact &amp; Social
            </p>
            <p className="text-sm text-[#F5EFE6]">{RESTAURANT_PROFILE.addressLine1}</p>
            <p className="text-xs mt-0.5">{RESTAURANT_PROFILE.addressLine2}</p>
            <p className="mt-3 text-sm tabular-nums">
              <a
                href={RESTAURANT_PROFILE.phoneHref}
                className="text-[#FAF7F2] hover:text-[#DFC28C] transition-colors"
              >
                {RESTAURANT_PROFILE.phoneDisplay}
              </a>
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs uppercase tracking-wider">
              <a
                href={RESTAURANT_PROFILE.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC28C] hover:text-[#FAF7F2] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={RESTAURANT_PROFILE.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC28C] hover:text-[#FAF7F2] transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={RESTAURANT_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC28C] hover:text-[#FAF7F2] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7C7367]">
          <p>© {new Date().getFullYear()} Maison Aurelia. All rights reserved.</p>
          <p>
            Sample menu items, pricing, address, and reviews are illustrative placeholders ready for live venue branding.
          </p>
        </div>
      </div>
    </footer>
  );
}
