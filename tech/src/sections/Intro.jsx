import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Calculator,
  CarFront,
  FileText,
  FolderOpen,
  KeyRound,
  Receipt,
  StickyNote,
} from 'lucide-react';
import { useReducedMotionPref } from '../animations/scrollHelpers';

const CHAOS_ITEMS = [
  { icon: FileText, x: -240, y: -150, rot: -14, label: 'Title' },
  { icon: StickyNote, x: 220, y: -165, rot: 11, label: 'Note' },
  { icon: Calculator, x: -310, y: 10, rot: -9, label: 'Calc' },
  { icon: Receipt, x: 295, y: 20, rot: 13, label: 'Bill' },
  { icon: KeyRound, x: -165, y: 155, rot: -18, label: 'Keys' },
  { icon: CarFront, x: 185, y: 145, rot: 8, label: 'Car' },
  { icon: FolderOpen, x: -45, y: -195, rot: -6, label: 'File' },
  { icon: Receipt, x: 85, y: -120, rot: 15, label: 'Slip' },
  { icon: FileText, x: -120, y: -70, rot: 9, label: 'ID' },
  { icon: StickyNote, x: 120, y: 70, rot: -12, label: 'Call' },
  { icon: FileText, x: 35, y: 195, rot: 7, label: 'Doc' },
  { badge: '?', x: -220, y: -65, rot: -15 },
  { badge: '?', x: 235, y: -75, rot: 14 },
  { badge: '?', x: -80, y: 115, rot: -10 },
];

export default function Intro({ onComplete }) {
  const reduced = useReducedMotionPref();
  const uid = useId().replace(/:/g, '');
  const redId = `intro-lr-${uid}`;
  const blueId = `intro-lb-${uid}`;

  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('ts_intro_seen');
  });

  const overlayRef = useRef(null);
  const itemsRef = useRef([]);
  const logoWrapRef = useRef(null);
  const redRectRef = useRef(null);
  const redBarRef = useRef(null);
  const blueRectRef = useRef(null);
  const taglineWrapRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const underlineRef = useRef(null);
  const tlRef = useRef(null);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    sessionStorage.setItem('ts_intro_seen', '1');
    tlRef.current?.kill();
    document.body.style.overflow = '';
    window.__lenis?.start();
    setVisible(false);
    onCompleteRef.current?.();
  }, []);

  useEffect(() => {
    if (!visible) {
      onCompleteRef.current?.();
      return;
    }

    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();

    const onKey = (e) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);

    if (reduced) {
      const t = setTimeout(finish, 600);
      return () => {
        clearTimeout(t);
        window.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
        window.__lenis?.start();
      };
    }

    const tl = gsap.timeline({ onComplete: finish });
    tlRef.current = tl;

    // 0.0 -> 0.7s: CHAOS floats in
    itemsRef.current.forEach((el, i) => {
      if (!el) return;
      const item = CHAOS_ITEMS[i];
      const fromX = item.x * 2.1;
      const fromY = item.y * 2.1;
      tl.fromTo(
        el,
        { x: fromX, y: fromY, opacity: 0, scale: 0.75, rotation: item.rot * 2 },
        {
          x: item.x,
          y: item.y,
          opacity: 1,
          scale: 1,
          rotation: item.rot,
          duration: 0.45,
          ease: 'power2.out',
        },
        i * 0.025
      );
    });

    // 0.7 -> 1.3s: SIMPLIFY converges to center & squares lock into woven logo
    tl.to(
      itemsRef.current,
      {
        x: 0,
        y: 0,
        scale: 0.1,
        opacity: 0,
        duration: 0.45,
        ease: 'expo.in',
        stagger: { amount: 0.1, from: 'edges' },
      },
      0.7
    );

    tl.fromTo(
      logoWrapRef.current,
      { opacity: 0, scale: 0.6 },
      { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' },
      0.92
    );
    tl.fromTo(
      [redRectRef.current, redBarRef.current],
      { x: -120, y: -120, opacity: 0 },
      { x: 0, y: 0, opacity: 1, duration: 0.42, ease: 'back.out(1.6)' },
      0.92
    );
    tl.fromTo(
      blueRectRef.current,
      { x: 120, y: 120, opacity: 0 },
      { x: 0, y: 0, opacity: 1, duration: 0.42, ease: 'back.out(1.6)' },
      0.95
    );

    // 1.3 -> 2.0s: TAGLINE + red hand-drawn underline
    tl.fromTo(
      line1Ref.current,
      { y: '105%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 0.36, ease: 'power3.out' },
      1.3
    );
    tl.fromTo(
      line2Ref.current,
      { opacity: 0, letterSpacing: '0.2em' },
      { opacity: 1, letterSpacing: '-0.03em', duration: 0.42, ease: 'power2.out' },
      1.42
    );
    if (underlineRef.current) {
      const pathLen = underlineRef.current.getTotalLength();
      gsap.set(underlineRef.current, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
      tl.to(
        underlineRef.current,
        { strokeDashoffset: 0, duration: 0.38, ease: 'power2.out' },
        1.62
      );
    }

    // 2.0 -> 2.6s: HAND-OFF logo to exact navbar coordinates & wipe overlay up
    tl.to(
      taglineWrapRef.current,
      { y: -24, opacity: 0, duration: 0.28, ease: 'power2.in' },
      2.0
    );

    tl.add(() => {
      const navLogo = document.getElementById('nav-logo-target');
      const wrap = logoWrapRef.current;
      if (navLogo && wrap) {
        const target = navLogo.getBoundingClientRect();
        const current = wrap.getBoundingClientRect();
        const dx = target.left + target.width / 2 - (current.left + current.width / 2);
        const dy = target.top + target.height / 2 - (current.top + current.height / 2);
        const scale = target.width / current.width;
        gsap.to(wrap, {
          x: dx,
          y: dy,
          scale,
          duration: 0.52,
          ease: 'power3.inOut',
        });
      }
    }, 2.04);

    tl.fromTo(
      overlayRef.current,
      { clipPath: 'inset(0% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'power3.inOut' },
      2.05
    );

    return () => {
      tl.kill();
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [visible, reduced, finish]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      onClick={finish}
      role="dialog"
      aria-label="TribeSell Tech intro animation"
      className="fixed inset-0 z-[120] bg-[#F3F4F6] flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(14,18,23,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,18,23,0.03) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }}
    >
      {/* 14 scattered chaos tiles */}
      {!reduced && (
        <div className="relative flex items-center justify-center w-0 h-0">
          {CHAOS_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                className={`absolute flex items-center justify-center opacity-0 ${
                  item.badge
                    ? 'w-9 h-9 rounded-full bg-[#D7263D] text-white font-display font-black text-base shadow-md'
                    : 'w-14 h-14 rounded-2xl bg-white border border-[#E3E6EA] text-[#353C47] shadow-md'
                }`}
              >
                {item.badge ? item.badge : <Icon className="w-6 h-6" strokeWidth={1.6} />}
              </div>
            );
          })}
        </div>
      )}

      {/* Center Official Woven Logo (96px) */}
      <div
        ref={logoWrapRef}
        className="w-[96px] relative z-10 will-change-transform"
        style={{ opacity: reduced ? 1 : 0 }}
      >
        <svg
          viewBox="40 25 520 560"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="TribeSell Tech"
          className="w-full h-auto block"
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
          <g transform="translate(148 128) rotate(-17.4)">
            <rect ref={redRectRef} width="320" height="320" fill={`url(#${redId})`} />
            <rect ref={blueRectRef} x="-139" y="107" width="320" height="320" fill={`url(#${blueId})`} />
            <rect ref={redBarRef} y="222" width="320" height="98" fill={`url(#${redId})`} />
          </g>
        </svg>
      </div>

      {/* Tagline under the logo */}
      <div
        ref={taglineWrapRef}
        className="mt-7 text-center relative z-10 px-6"
      >
        <div className="font-display font-black text-[clamp(40px,6vw,80px)] leading-[1.02] text-[#0E1217]">
          <span className="block overflow-hidden pb-1">
            <span
              ref={line1Ref}
              className="block tracking-[-0.03em]"
              style={{ opacity: reduced ? 1 : 0 }}
            >
              Your Dealership.
            </span>
          </span>
          <span
            ref={line2Ref}
            className="relative inline-block mt-1"
            style={{
              opacity: reduced ? 1 : 0,
              letterSpacing: reduced ? '-0.03em' : '0.2em',
            }}
          >
            Simplified.
            <svg
              viewBox="0 0 280 20"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="w-full h-[12px] -mt-1 block"
            >
              <path
                ref={underlineRef}
                d="M4 13 C 76 5, 196 5, 276 12"
                fill="none"
                stroke="#D7263D"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="fixed bottom-6 right-6 z-20 px-4 py-2 rounded-full bg-white/80 hover:bg-white border border-[#E3E6EA] text-xs font-semibold text-[#353C47] cursor-pointer transition-colors"
      >
        Skip
      </button>
    </div>
  );
}
