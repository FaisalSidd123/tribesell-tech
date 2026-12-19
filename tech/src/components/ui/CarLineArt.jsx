import React from 'react';

// Small crisp side-view car icon (used in scroll progress road, pain point indicator, automation route, process road)
export function TinyCarIcon({ className = 'w-4 h-4', color = '#3A9BBE', accent = '#EA4A5E' }) {
  return (
    <svg
      viewBox="0 0 32 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 10.5L5.2 6.8C5.9 5.6 7.2 4.8 8.6 4.8H18.4C19.8 4.8 21.1 5.5 22 6.6L24.5 9.2H27.8C29 9.2 30 10.2 30 11.4V12H2V11.2C2 10.8 2.4 10.5 3 10.5Z"
        fill={color}
      />
      <path
        d="M8.5 6.1H17.5C18.4 6.1 19.2 6.5 19.8 7.1L21.5 8.8H6.8L8.5 6.1Z"
        fill="#070B14"
        fillOpacity="0.65"
      />
      <rect x="2" y="10.2" width="2.2" height="1.2" rx="0.5" fill={accent} />
      <rect x="28.3" y="10.2" width="2" height="1.2" rx="0.5" fill="#FFFFFF" />
      <circle cx="8.5" cy="12.2" r="2.6" fill="#0B1220" stroke="#F4F6FA" strokeWidth="1" />
      <circle cx="23.5" cy="12.2" r="2.6" fill="#0B1220" stroke="#F4F6FA" strokeWidth="1" />
    </svg>
  );
}

// Large single-stroke side-profile car outline for Hero & Demo Offer backgrounds
export function HeroCarOutline({ strokeRef, className = '', showGlow = false }) {
  return (
    <svg
      viewBox="0 0 920 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="headlightBeam" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
          <stop offset="35%" stopColor="rgba(186,230,253,0.18)" />
          <stop offset="100%" stopColor="rgba(186,230,253,0)" />
        </radialGradient>
        <radialGradient id="taillightGlow" cx="100%" cy="50%" r="100%">
          <stop offset="0%" stopColor="rgba(225,37,47,0.55)" />
          <stop offset="100%" stopColor="rgba(225,37,47,0)" />
        </radialGradient>
      </defs>

      {/* Headlight glow */}
      <g style={{ opacity: showGlow ? 1 : 0, transition: 'opacity 1.1s ease-out' }}>
        <ellipse cx="818" cy="154" rx="110" ry="38" fill="url(#headlightBeam)" />
        <ellipse cx="106" cy="150" rx="54" ry="20" fill="url(#taillightGlow)" />
      </g>

      {/* Sleek single-line coupe/sedan silhouette */}
      <path
        ref={strokeRef}
        d="M 40 198 L 116 198 M 116 198 C 116 164 143 137 177 137 C 211 137 238 164 238 198 L 580 198 C 580 164 607 137 641 137 C 675 137 702 164 702 198 L 762 198 C 779 198 790 185 786 169 C 783 156 771 146 752 141 L 680 124 C 655 118 625 112 592 106 L 496 66 C 464 53 416 49 360 52 C 304 55 244 74 188 106 L 130 112 C 110 114 97 125 93 142 L 90 168 C 89 184 99 198 116 198 M 204 106 C 258 79 310 66 364 64 C 414 62 454 66 486 78 L 552 107 L 204 106 Z M 378 65 L 366 106 M 177 198 m -24 0 a 24 24 0 1 0 48 0 a 24 24 0 1 0 -48 0 M 641 198 m -24 0 a 24 24 0 1 0 48 0 a 24 24 0 1 0 -48 0"
        stroke="#3A9BBE"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}
