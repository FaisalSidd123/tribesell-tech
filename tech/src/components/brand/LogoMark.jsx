import { useId } from 'react';

/**
 * Official TribeSell Tech woven logo mark.
 * Uses React.useId() for unique gradient IDs so multiple instances never clash.
 * Always pass `width` (number or CSS string); height stays auto to preserve aspect ratio.
 */
export function LogoMark({ width = 30, className = '', hoverTilt = false, ...rest }) {
  const uid = useId().replace(/:/g, '');
  const redId = `lr-${uid}`;
  const blueId = `lb-${uid}`;

  return (
    <svg
      viewBox="40 25 520 560"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TribeSell Tech"
      style={{ width: typeof width === 'number' ? `${width}px` : width, height: 'auto' }}
      className={`shrink-0 block select-none ${className}`}
      {...rest}
    >
      <defs>
        <linearGradient id={redId} gradientUnits="userSpaceOnUse" x1="260" y1="0" x2="60" y2="320">
          <stop offset="0" stopColor="#D71A3D" />
          <stop offset="1" stopColor="#EA4A5E" />
        </linearGradient>
        <linearGradient id={blueId} gradientUnits="userSpaceOnUse" x1="181" y1="107" x2="-139" y2="427">
          <stop offset="0" stopColor="#23718F" />
          <stop offset="1" stopColor="#1A455E" />
        </linearGradient>
      </defs>
      <g
        transform="translate(148 128) rotate(-17.4)"
        style={{
          transition: hoverTilt ? 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
        }}
      >
        <rect
          width="320"
          height="320"
          fill={`url(#${redId})`}
          className={hoverTilt ? 'logo-red-sq' : ''}
        />
        <rect
          x="-139"
          y="107"
          width="320"
          height="320"
          fill={`url(#${blueId})`}
          className={hoverTilt ? 'logo-blue-sq' : ''}
        />
        <rect
          y="222"
          width="320"
          height="98"
          fill={`url(#${redId})`}
          className={hoverTilt ? 'logo-red-sq' : ''}
        />
      </g>
    </svg>
  );
}

export function LogoWordmark({
  theme = 'light',
  iconWidth = 30,
  fontSize = 19,
  showTag = false,
  className = '',
  id,
}) {
  const textColor = theme === 'dark' ? 'text-white' : 'text-[#0E1217]';
  const tagColor = theme === 'dark' ? 'text-white/60' : 'text-[#626B78]';

  return (
    <span className={`inline-flex items-center gap-[10px] select-none ${className}`}>
      <span id={id} className="inline-flex shrink-0">
        <LogoMark width={iconWidth} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-wordmark font-bold tracking-[-0.015em] leading-none whitespace-nowrap translate-y-[1px] transition-colors duration-300 ${textColor}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          TribeSell <span className="text-[#D7263D]">Tech</span>
        </span>
        {showTag && (
          <span className={`text-[12px] font-medium mt-1 ${tagColor}`}>
            Your Dealership. Simplified.
          </span>
        )}
      </span>
    </span>
  );
}
