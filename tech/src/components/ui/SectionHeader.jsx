import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionPref } from '../../animations/scrollHelpers';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable bulletproof SectionHeader.
 * Headings are ALWAYS visible by default (never stuck at opacity: 0 inside overflow:hidden).
 * Subtle GSAP entrance runs only after document.fonts.ready with immediateRender: false.
 */
export function SectionHeader({
  label,
  title,
  lead,
  tone = 'light', // 'light' | 'dark'
  align = 'left', // 'left' | 'split'
  rightSlot = null,
  className = '',
}) {
  const wrapRef = useRef(null);
  const h2Ref = useRef(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced || !wrapRef.current || !h2Ref.current) return;
    let alive = true;
    let ctx;

    const setup = () => {
      if (!alive || !h2Ref.current) return;
      ctx = gsap.context(() => {
        gsap.from(h2Ref.current, {
          y: 16,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }, wrapRef);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setup);
    } else {
      setup();
    }

    return () => {
      alive = false;
      ctx?.revert();
    };
  }, [reduced]);

  const isDark = tone === 'dark';
  const labelText = isDark ? 'text-[#B7BEC9]' : 'text-[#626B78]';
  const labelLine = isDark ? 'bg-[#B7BEC9]/60' : 'bg-[#626B78]/60';
  const h2Color = isDark ? 'text-[#F2F4F7]' : 'text-[#0E1217]';
  const leadColor = isDark ? 'text-[#B7BEC9]' : 'text-[#353C47]';

  if (align === 'split') {
    return (
      <div
        ref={wrapRef}
        className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 ${className}`}
      >
        <div className="max-w-[760px]">
          {label && (
            <div className={`inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] leading-none mb-3.5 ${labelText}`}>
              <span className={`w-6 h-px shrink-0 ${labelLine}`} aria-hidden="true" />
              <span>{label}</span>
            </div>
          )}
          <h2
            ref={h2Ref}
            className={`font-display font-bold text-[clamp(34px,3.6vw,54px)] leading-[1.08] tracking-[-0.025em] ${h2Color}`}
          >
            {title}
          </h2>
        </div>

        <div className="lg:max-w-[440px] flex flex-col items-start lg:items-end lg:text-right gap-4">
          {lead && (
            <p className={`text-[18px] leading-[1.6] ${leadColor}`}>{lead}</p>
          )}
          {rightSlot}
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={`max-w-[760px] mb-12 ${className}`}>
      {label && (
        <div className={`inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] leading-none mb-3.5 ${labelText}`}>
          <span className={`w-6 h-px shrink-0 ${labelLine}`} aria-hidden="true" />
          <span>{label}</span>
        </div>
      )}
      <h2
        ref={h2Ref}
        className={`font-display font-bold text-[clamp(34px,3.6vw,54px)] leading-[1.08] tracking-[-0.025em] ${h2Color}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`text-[18px] leading-[1.6] max-w-[620px] mt-4 ${leadColor}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

// Keep a single clean red underline helper (visible text always!)
export function RedUnderline({ children, thick = false }) {
  return (
    <span className="relative inline-block">
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`absolute left-0 right-0 bg-[#D7263D] rounded-full ${
          thick ? '-bottom-[4px] h-[5px] md:h-[6px]' : 'bottom-[0.02em] h-[3px] md:h-[4px]'
        }`}
      />
    </span>
  );
}
