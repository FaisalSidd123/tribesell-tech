import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useReducedMotionPref } from '../../animations/scrollHelpers';

export function SpeedometerStat({ value, suffix = '', label, gaugePercent = 80, active = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotionPref();
  const [display, setDisplay] = useState(0);
  const [progress, setProgress] = useState(0);

  const shouldRun = active && inView;

  useEffect(() => {
    if (!shouldRun || reduced) return;

    const duration = 1100;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      setProgress(eased * (gaugePercent / 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldRun, value, gaugePercent, reduced]);

  const renderedDisplay = reduced ? value : display;
  const renderedProgress = reduced ? gaugePercent / 100 : progress;

  // Half-circle arc length (r = 34 => pi * 34 ≈ 106.81)
  const arcLen = Math.PI * 34;
  const dashOffset = arcLen * (1 - renderedProgress);
  const needleAngle = -90 + renderedProgress * 180;

  return (
    <div ref={ref} className="flex items-center gap-3.5">
      <div className="relative w-16 h-10 shrink-0">
        <svg viewBox="0 0 80 46" className="w-full h-full overflow-visible" aria-hidden="true">
          {/* Track */}
          <path
            d="M 6 40 A 34 34 0 0 1 74 40"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Value arc */}
          <path
            d="M 6 40 A 34 34 0 0 1 74 40"
            fill="none"
            stroke="url(#gaugeTeal)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={dashOffset}
          />
          {/* Needle */}
          <g transform={`translate(40, 40) rotate(${needleAngle})`}>
            <line x1="0" y1="0" x2="0" y2="-26" stroke="#EA4A5E" strokeWidth="2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="3" fill="#F4F6FA" />
          </g>
          <defs>
            <linearGradient id="gaugeTeal" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#23718F" />
              <stop offset="100%" stopColor="#3A9BBE" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="tnum font-display font-extrabold text-2xl sm:text-[26px] text-[#F4F6FA] leading-none">
          {renderedDisplay}
          <span className="text-[#3A9BBE]">{suffix}</span>
        </span>
        <span className="text-xs font-medium text-[#A9B4C8] mt-1 leading-tight">{label}</span>
      </div>
    </div>
  );
}
