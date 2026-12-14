import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface CulinaryImageProps {
  src: string;
  alt: string;
  className?: string;
  visualKind?: 'photo' | 'soup-art' | 'beverage-art';
  title?: string;
  priority?: boolean;
}

export function CulinaryImage({
  src,
  alt,
  className = '',
  visualKind = 'photo',
  title,
  priority = false,
}: CulinaryImageProps) {
  const [failed, setFailed] = useState(false);

  if (visualKind === 'soup-art') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1B1713] via-[#12100E] to-[#0B0A09] flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="soupGlow" cx="50%" cy="48%" r="45%">
              <stop offset="0%" stopColor="#C9A461" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0B0A09" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="brothGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFC28C" />
              <stop offset="55%" stopColor="#B88337" />
              <stop offset="100%" stopColor="#6D4415" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="#12100E" />
          <circle cx="160" cy="120" r="100" fill="url(#soupGlow)" />
          <ellipse cx="160" cy="130" rx="84" ry="52" fill="#1E1A16" stroke="#C9A461" strokeOpacity="0.35" strokeWidth="1.5" />
          <ellipse cx="160" cy="126" rx="68" ry="38" fill="url(#brothGold)" fillOpacity="0.88" />
          <ellipse cx="152" cy="122" rx="18" ry="9" fill="#FAF7F2" fillOpacity="0.18" />
          <circle cx="174" cy="130" r="5" fill="#4A6B49" />
          <circle cx="145" cy="128" r="4" fill="#4A6B49" />
          <path d="M135 80 Q142 66 136 52" stroke="#C9A461" strokeOpacity="0.4" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M162 76 Q170 60 163 44" stroke="#C9A461" strokeOpacity="0.45" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M186 82 Q192 68 187 55" stroke="#C9A461" strokeOpacity="0.35" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
        <span className="absolute bottom-3 left-3 text-[11px] tracking-[0.16em] uppercase text-[#DFC28C]/80 font-medium">
          Tableside Broth
        </span>
      </div>
    );
  }

  if (visualKind === 'beverage-art') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1C1612] via-[#12100E] to-[#0B0A09] flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 320 240"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="glassGlow" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor="#DFC28C" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0B0A09" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="elixir" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DFC28C" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#B86B2B" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#5C2414" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="320" height="240" fill="#12100E" />
          <circle cx="160" cy="112" r="96" fill="url(#glassGlow)" />
          <path d="M108 76 H212 C210 122 186 140 160 140 C134 140 110 122 108 76 Z" fill="url(#elixir)" stroke="#DFC28C" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="160" y1="140" x2="160" y2="188" stroke="#DFC28C" strokeOpacity="0.65" strokeWidth="2" />
          <ellipse cx="160" cy="190" rx="34" ry="7" fill="none" stroke="#DFC28C" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="176" cy="96" r="10" fill="#8C2F1C" fillOpacity="0.85" stroke="#DFC28C" strokeOpacity="0.4" />
          <circle cx="144" cy="108" r="2.2" fill="#FAF7F2" fillOpacity="0.6" />
          <circle cx="156" cy="94" r="1.6" fill="#FAF7F2" fillOpacity="0.5" />
          <circle cx="168" cy="116" r="2" fill="#FAF7F2" fillOpacity="0.5" />
        </svg>
        <span className="absolute bottom-3 left-3 text-[11px] tracking-[0.16em] uppercase text-[#DFC28C]/80 font-medium">
          Botanical Pairing
        </span>
      </div>
    );
  }

  if (failed || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1C1814] via-[#13110F] to-[#0B0A09] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Utensils className="w-7 h-7 text-[#C9A461]/70 mb-2" strokeWidth={1.4} />
        <p className="font-serif text-base text-[#F5EFE6]/85 line-clamp-2">
          {title || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
