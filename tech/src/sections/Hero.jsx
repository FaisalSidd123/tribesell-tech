import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { LogoMark } from '../components/brand/LogoMark';
import { Tagline } from '../components/brand/Tagline';
import { PrimaryButton, SecondaryButton } from '../components/ui/Buttons';
import { EASE_CALM } from '../animations/variants';
import { useReducedMotionPref } from '../animations/scrollHelpers';

gsap.registerPlugin(ScrollTrigger);

function HeroUnderline({ children, delay = 0.32, reduced = false }) {
  return (
    <span className="relative inline-block">
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        className="absolute left-0 right-0 -bottom-[2px] md:-bottom-[1px] xl:bottom-[1px] h-[3px] bg-[#D7263D] rounded-full origin-left pointer-events-none"
        initial={{ scaleX: reduced ? 1 : 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: reduced ? 0 : 0.65, ease: EASE_CALM, delay: reduced ? 0 : delay }}
      />
    </span>
  );
}

function OutlineLogoIcon({
  reduced = false,
  delay = 0.9,
  drawDuration = 0.9,
  tintDelay = 1.1,
  strokeWidth = 2,
  strokeOpacity = 0.6,
  tintOpacity = 0.05,
}) {
  return (
    <svg
      viewBox="40 25 520 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block overflow-visible"
      aria-hidden="true"
    >
      <g
        transform="translate(148 128) rotate(-17.4)"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      >
        {/* Teal square underneath */}
        <motion.rect
          x="-139"
          y="107"
          width="320"
          height="320"
          fill={`rgba(31,111,139,${tintOpacity})`}
          stroke="none"
          initial={{ opacity: reduced ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduced ? 0 : 0.4,
            delay: reduced ? 0 : delay + tintDelay,
            ease: EASE_CALM,
          }}
        />
        <motion.rect
          x="-139"
          y="107"
          width="320"
          height="320"
          fill="none"
          stroke="#1F6F8B"
          strokeOpacity={strokeOpacity}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: reduced ? 0 : drawDuration,
            delay: reduced ? 0 : delay,
            ease: [0.65, 0, 0.35, 1],
          }}
        />

        {/* Red square on top */}
        <motion.rect
          width="320"
          height="320"
          fill={`rgba(215,38,61,${tintOpacity})`}
          stroke="none"
          initial={{ opacity: reduced ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduced ? 0 : 0.4,
            delay: reduced ? 0 : delay + tintDelay,
            ease: EASE_CALM,
          }}
        />
        <motion.rect
          width="320"
          height="320"
          fill="none"
          stroke="#D7263D"
          strokeOpacity={strokeOpacity}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: reduced ? 0 : drawDuration,
            delay: reduced ? 0 : delay + 0.2,
            ease: [0.65, 0, 0.35, 1],
          }}
        />
      </g>
    </svg>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const stageFrameRef = useRef(null);
  const stageRef = useRef(null);
  const photoRef = useRef(null);
  const invRef = useRef(null);
  const salesRef = useRef(null);
  const toastRef = useRef(null);
  const trustRowRef = useRef(null);
  const servingCardRef = useRef(null);
  const outlineIconRef = useRef(null);
  const reduced = useReducedMotionPref();
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [logoWidth, setLogoWidth] = useState(null);

  // Dynamically calculate centered outline logo width from stage size with strict clamps
  useEffect(() => {
    const stageFrame = stageFrameRef.current;
    if (!stageFrame || typeof window === 'undefined') return;

    const compute = () => {
      const vw = window.innerWidth;
      if (vw < 768) {
        setLogoWidth(null);
        return;
      }

      const stageRect = stageFrame.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;

      const isTablet = vw < 1024;
      const baseScale = isTablet ? 1.25 : 1.32;
      const targetW = stageRect.width * baseScale;

      const stageCenterX = stageRect.left + stageRect.width / 2;
      const stageCenterYDoc = stageRect.top + window.scrollY + stageRect.height / 2 + 12;

      // Exact normalized stroke bounds from viewBox="40 25 520 560" at translate(148 128) rotate(-17.4deg)
      const TOP_EXT = 0.524;
      const RIGHT_EXT = 0.479;
      const LEFT_EXT = 0.486;

      // 1. Top clamp: >= 24px below navbar (rest height 80px desktop / 72px tablet)
      const navEl = document.querySelector('nav[aria-label="Main"]');
      const navRestBottom = navEl && window.scrollY < 40
        ? navEl.getBoundingClientRect().bottom
        : isTablet ? 72 : 80;
      const topLimit = navRestBottom + 24;
      const topCap = (stageCenterYDoc - topLimit) / TOP_EXT;

      // 2. Right clamp: inside page container right edge and viewport right edge
      const containerRect = containerRef.current?.getBoundingClientRect();
      const rightLimit = containerRect ? Math.min(containerRect.right, vw) : vw;
      const rightCap = (rightLimit - stageCenterX) / RIGHT_EXT;

      // 3. Left clamp: >= 24px from "Serving dealerships" card & trust row (desktop), or container left (tablet)
      let leftCap = Infinity;
      if (isTablet) {
        const leftLimit = containerRect ? Math.max(containerRect.left, 0) : 0;
        leftCap = (stageCenterX - leftLimit) / LEFT_EXT;
      } else {
        const trustRect = trustRowRef.current?.getBoundingClientRect();
        const servingRect = servingCardRef.current?.getBoundingClientRect();
        const copyRight = Math.max(trustRect?.right || 0, servingRect?.right || 0);
        if (copyRight > 0) {
          leftCap = (stageCenterX - (copyRight + 24)) / LEFT_EXT;
        }
      }

      const clamped = Math.min(targetW, topCap, rightCap, leftCap);
      const next = Math.max(260, Math.round(clamped));
      setLogoWidth((prev) => (prev === next ? prev : next));
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(stageFrame);
    if (containerRef.current) ro.observe(containerRef.current);
    if (trustRowRef.current) ro.observe(trustRowRef.current);
    if (servingCardRef.current) ro.observe(servingCardRef.current);
    window.addEventListener('resize', compute);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, []);

  const hasLogoWidth = logoWidth !== null;

  useEffect(() => {
    if (reduced || !sectionRef.current || !hasLogoWidth || !outlineIconRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          outlineIconRef.current,
          { rotate: 0, scale: 1 },
          {
            rotate: 2.4, // -17.4deg -> -15deg
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced, hasLogoWidth]);

  useEffect(() => {
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (photoRef.current) {
          gsap.to(photoRef.current, {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
        if (stageRef.current) {
          gsap.to(stageRef.current, {
            scale: 0.97,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
        [
          { ref: invRef, y: -40 },
          { ref: salesRef, y: -70 },
          { ref: toastRef, y: -20 },
        ].forEach(({ ref, y }) => {
          if (!ref.current) return;
          gsap.to(ref.current, {
            y,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  const handleMove = (e) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return;
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    setShift({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMove}
      className="relative bg-[#F3F4F6] text-[#0E1217] pt-[112px] lg:pt-[120px] pb-16 lg:pb-20 overflow-x-clip lg:min-h-[min(100vh,860px)] flex items-center"
    >
      <div ref={containerRef} className="max-w-[1240px] mx-auto px-5 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left columns 1-6: Copy */}
          <div className="lg:col-span-6 relative">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full nav-glass-light mb-5 relative z-10">
              <LogoMark width={18} />
              <Tagline size="sm" tone="light" immediate delay={0.3} />
            </div>

            <h1 className="relative z-20 font-display font-bold text-[36px] md:text-[48px] xl:text-[clamp(48px,4.2vw,62px)] leading-[1.1] tracking-[-0.02em] text-[#0E1217] max-w-[15ch] text-balance">
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span
                  className="block"
                  initial={reduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: reduced ? 0 : 0.7,
                    ease: EASE_CALM,
                    delay: 0,
                  }}
                >
                  Run your dealership
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
                <motion.span
                  className="block"
                  initial={reduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: reduced ? 0 : 0.7,
                    ease: EASE_CALM,
                    delay: reduced ? 0 : 0.08,
                  }}
                >
                  from{' '}
                  <HeroUnderline delay={0.32} reduced={reduced}>
                    one screen
                  </HeroUnderline>
                  .
                </motion.span>
              </span>
            </h1>

            {/* Lead paragraph */}
            <div className="relative mt-6">
              <motion.p
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_CALM, delay: reduced ? 0 : 0.22 }}
                className="relative z-10 text-[18px] sm:text-[19px] text-[#4A5260] leading-[1.6] max-w-[520px]"
              >
                Inventory, customers, documents, invoices and sales in one simple system.
                Plus the website that sells your cars.
              </motion.p>
            </div>

            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_CALM, delay: reduced ? 0 : 0.28 }}
              className="relative z-10 flex flex-wrap items-center gap-3.5 mt-7"
            >
              <PrimaryButton href="#contact" size="lg" className="w-full sm:w-auto">
                Book a free demo
              </PrimaryButton>
              <SecondaryButton
                href="#process"
                size="lg"
                className="w-full sm:w-auto border-[1.5px] border-[#0E1217]/25 hover:border-[#0E1217]"
              >
                See how it works
              </SecondaryButton>
            </motion.div>

            {/* Trust row + mobile outline logo (under 768px) */}
            <div className="relative mt-6">
              <motion.div
                ref={trustRowRef}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_CALM, delay: reduced ? 0 : 0.34 }}
                className="relative z-10 max-w-[65%] md:max-w-none flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium text-[#626B78]"
              >
                {['Free demo', 'Your own process', 'No commitment'].map((label) => (
                  <span key={label} className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#1F6F8B]" strokeWidth={2} />
                    {label}
                  </span>
                ))}
              </motion.div>

              <div
                aria-hidden="true"
                className="md:hidden pointer-events-none select-none absolute z-0 w-[170px] right-[-56px] top-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={reduced ? undefined : { y: [0, -8, 0] }}
                  transition={
                    reduced
                      ? undefined
                      : { duration: 7, ease: 'easeInOut', repeat: Infinity, delay: 1.55 }
                  }
                >
                  <OutlineLogoIcon
                    reduced={reduced}
                    delay={0.15}
                    drawDuration={0.8}
                    tintDelay={1.0}
                    strokeWidth={2.5}
                    strokeOpacity={0.9}
                    tintOpacity={0.06}
                  />
                </motion.div>
              </div>
            </div>

            {/* Mini proof card */}
            <motion.div
              ref={servingCardRef}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_CALM, delay: reduced ? 0 : 0.42 }}
              className="relative z-10 mt-8 inline-flex items-center gap-3.5 bg-white rounded-[16px] px-[18px] py-[14px] border border-[#E3E6EA]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex -space-x-2.5 shrink-0">
                {['/images/listing-1.jpg', '/images/listing-2.jpg', '/images/listing-3.jpg'].map(
                  (src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-white bg-[#E9ECF0]"
                      style={{ zIndex: 3 - idx }}
                    />
                  )
                )}
              </div>
              <p className="text-[13px] font-medium text-[#353C47] leading-snug max-w-[260px]">
                Serving dealerships in Jamaica, the Caribbean and the US
              </p>
            </motion.div>
          </div>

          {/* Right columns 7-12: Dark Full-Bleed Showroom Photo Stage */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-14 lg:pb-10 lg:pl-10">
            <div ref={stageFrameRef} className="relative">
              {/* Centered Outline TribeSell Logo behind the stage ("the logo holding the showroom") */}
              {logoWidth !== null && (
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none select-none absolute z-0 left-1/2 top-1/2"
                  style={{
                    width: `${logoWidth}px`,
                    transform: 'translate(-50%, calc(-50% + 12px))',
                  }}
                >
                  <div
                    className="w-full"
                    style={{
                      transform: reduced
                        ? 'none'
                        : `translate3d(${shift.x * -8}px, ${shift.y * -8}px, 0)`,
                      transition: reduced ? 'none' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <div ref={outlineIconRef} className="w-full origin-center will-change-transform">
                      <OutlineLogoIcon
                        reduced={reduced}
                        delay={0.9}
                        drawDuration={0.9}
                        tintDelay={1.1}
                        strokeWidth={2}
                        strokeOpacity={0.6}
                        tintOpacity={0.05}
                      />
                    </div>
                  </div>
                </div>
              )}

              <motion.div
                ref={stageRef}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { clipPath: 'inset(100% 0 0 0 round 28px)' }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                className="relative z-10 w-full h-[320px] sm:h-[420px] lg:h-[560px] rounded-[28px] overflow-hidden bg-[#0D1014] will-change-transform"
                style={{ boxShadow: 'var(--shadow-float)' }}
              >
                <motion.img
                  ref={photoRef}
                  src="/images/hero-showroom.jpg"
                  alt="Dark automotive showroom with dramatic lighting on a modern sedan"
                  initial={reduced ? { scale: 1 } : { scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
                  style={{
                    transform: `translate3d(${shift.x * -1.2}%, ${shift.y * -1}%, 0)`,
                  }}
                  className="w-full h-[112%] -mt-[4%] object-cover object-center will-change-transform"
                  fetchPriority="high"
                />

                {/* Single showroom light sweep (runs once on load) */}
                <div
                  aria-hidden="true"
                  className="hero-light-sweep absolute inset-y-0 left-0 w-[30%] pointer-events-none blur-md"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0) 100%)',
                  }}
                />

                {/* Dark bottom vignette for crisp readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(13,16,20,0.75) 0%, rgba(13,16,20,0) 48%)',
                  }}
                />

                {/* Floating Card 2: Dark Sales Card (inside top right of stage, desktop only) */}
                <motion.div
                  ref={salesRef}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE_CALM, delay: reduced ? 0 : 0.72 }}
                  className="hidden lg:block absolute top-6 right-6 z-20 will-change-transform"
                >
                  <div
                    style={{
                      transform: `translate3d(${shift.x * 5}px, ${shift.y * -5}px, 0)`,
                    }}
                    className="w-[230px] rounded-[16px] bg-[#15191F] border border-[#20252D] p-4 transition-transform duration-300 ease-out"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#B7BEC9]">December sales</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#16A34A]/15 text-[#4ADE80] text-[10px] font-semibold tnum">
                        +12% vs Nov
                      </span>
                    </div>
                    <p className="tnum font-display font-bold text-2xl text-[#F2F4F7] mt-1">
                      $486,200
                    </p>
                    <svg viewBox="0 0 180 30" className="w-full h-7 mt-2" aria-hidden="true">
                      <polyline
                        fill="none"
                        stroke="#4FA6C4"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points="2,24 32,19 62,21 92,12 122,14 152,6 178,3"
                      />
                    </svg>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Card 1: Inventory Card (breaking left edge, tablet/desktop) */}
              <motion.div
                ref={invRef}
                initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE_CALM, delay: reduced ? 0 : 0.6 }}
                className="hidden sm:block absolute top-10 lg:top-[34%] left-2 lg:left-[-64px] z-20 will-change-transform"
              >
                <div
                  style={{
                    transform: `translate3d(${shift.x * 6}px, ${shift.y * 4}px, 0)`,
                    boxShadow: 'var(--shadow-float)',
                  }}
                  className="w-[300px] rounded-[16px] bg-white border border-[#E3E6EA] p-3.5 transition-transform duration-300 ease-out"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0E1217]">
                      <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                      Inventory · Live
                    </span>
                    <span className="text-[11px] font-medium text-[#626B78] tnum">30 cars</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { name: '2021 Toyota Camry SE', status: 'Available', color: 'text-[#15803D] bg-[#EAF7EE]', img: '/images/listing-1.jpg' },
                      { name: '2020 Honda CR-V EX', status: 'Reserved', color: 'text-[#B45309] bg-[#FEF4E6]', img: '/images/listing-2.jpg' },
                      { name: '2022 Nissan Rogue SV', status: 'In transit', color: 'text-[#6D28D9] bg-[#F2ECFD]', img: '/images/listing-3.jpg' },
                    ].map((row) => (
                      <div key={row.name} className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={row.img}
                            alt=""
                            className="w-9 h-7 rounded-md object-cover shrink-0 bg-[#E9ECF0]"
                          />
                          <span className="text-[12px] font-semibold text-[#0E1217] truncate">
                            {row.name}
                          </span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${row.color}`}>
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 3: Invoice Toast (breaking bottom edge, visible all sizes) */}
              <motion.div
                ref={toastRef}
                initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE_CALM, delay: reduced ? 0 : 0.84 }}
                className="absolute -bottom-6 right-4 sm:right-[10%] lg:right-[14%] z-20 will-change-transform"
              >
                <div
                  style={{
                    transform: `translate3d(${shift.x * -5}px, ${shift.y * 5}px, 0)`,
                    boxShadow: 'var(--shadow-float)',
                  }}
                  className="w-[272px] sm:w-[288px] rounded-[16px] bg-white border border-[#E3E6EA] px-4 py-3 flex items-center gap-3 transition-transform duration-300 ease-out"
                >
                  <div className="w-9 h-9 rounded-full bg-[#EAF7EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                      <motion.path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: reduced ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, delay: reduced ? 0 : 1.0, ease: EASE_CALM }}
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#0E1217] leading-tight tnum">
                      Invoice INV-2291 generated
                    </p>
                    <p className="text-[11px] text-[#626B78] mt-0.5">Daniel Brooks · just now</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
