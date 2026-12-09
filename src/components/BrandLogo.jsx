import React from 'react';

export function BrandMark({ size = 42, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gemEmeraldLogo" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#245B4E" />
          <stop offset="100%" stopColor="#112E27" />
        </linearGradient>
        <linearGradient id="gemGoldLogo" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0DC94" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A6821E" />
        </linearGradient>
      </defs>
      {/* Faceted Architectural Emerald Octagon */}
      <polygon
        points="20,4 44,4 58,18 58,46 44,60 20,60 6,46 6,18"
        fill="url(#gemEmeraldLogo)"
        stroke="url(#gemGoldLogo)"
        strokeWidth="2.4"
      />
      {/* Inner Chamfer Facet */}
      <polygon
        points="22,10 42,10 52,20 52,44 42,54 22,54 12,44 12,20"
        fill="none"
        stroke="url(#gemGoldLogo)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Botanical Leaf Crown */}
      <path
        d="M32 15C24 22 21 31 24 41C27 42.5 30 43 32 43C34 43 37 42.5 40 41C43 31 40 22 32 15Z"
        fill="#1B453B"
        stroke="url(#gemGoldLogo)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M32 17V45" stroke="url(#gemGoldLogo)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Architectural Terraced Stone Lines */}
      <path d="M18 45.5H46" stroke="url(#gemGoldLogo)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M23 50.5H41" stroke="url(#gemGoldLogo)" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
}

export function BrandLogo({ variant = 'light', compact = false }) {
  const isLight = variant === 'light';
  return (
    <span className={`brand-logo ${isLight ? 'brand-logo--light' : 'brand-logo--dark'}`}>
      <BrandMark size={compact ? 36 : 42} className="brand-logo__mark" />
      <span className="brand-logo__text">
        <span className="brand-logo__title">
          GEM <span className="brand-logo__title-accent">LANDSCAPING</span>
        </span>
        <span className="brand-logo__subtitle">HOLLY SPRINGS, NC • EST. CRAFT</span>
      </span>
    </span>
  );
}
