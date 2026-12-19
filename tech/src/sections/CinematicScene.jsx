import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Tagline } from '../components/brand/Tagline';
import { smoothScrollTo, useReducedMotionPref } from '../animations/scrollHelpers';

gsap.registerPlugin(ScrollTrigger);

export default function CinematicScene() {
  const wrapperRef = useRef(null);
  const frameRef = useRef(null);
  const photoRef = useRef(null);
  const flashRef = useRef(null);
  const whiteBgRef = useRef(null);
  const carRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const strikeRef = useRef(null);
  const subRef = useRef(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          frameRef.current,
          { top: '32px', left: '32px', right: '32px', bottom: '32px', borderRadius: '28px' },
          { top: '0px', left: '0px', right: '0px', bottom: '0px', borderRadius: '0px', duration: 0.25, ease: 'none' },
          0
        );
        tl.to(
          photoRef.current,
          { scale: 1.32, xPercent: -3, yPercent: 3, duration: 0.2, ease: 'none' },
          0.25
        );
        tl.fromTo(flashRef.current, { opacity: 0 }, { opacity: 0.9, duration: 0.18 }, 0.27);
        tl.to(whiteBgRef.current, { opacity: 1, duration: 0.1 }, 0.45);
        tl.to(frameRef.current, { opacity: 0, duration: 0.08 }, 0.48);

        tl.fromTo(carRef.current, { x: '-42vw' }, { x: '115vw', duration: 0.3, ease: 'none' }, 0.55);
        tl.fromTo(
          line1Ref.current,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 0.2, ease: 'none' },
          0.6
        );
        tl.fromTo(
          line2Ref.current,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 0.2, ease: 'none' },
          0.64
        );
        tl.fromTo(strikeRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.08 }, 0.79);
        tl.fromTo(subRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.12 }, 0.86);
      });

      mm.add('(max-width: 767px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=120%',
            pin: true,
            scrub: 0.8,
          },
        });
        tl.fromTo(
          frameRef.current,
          { top: '16px', left: '16px', right: '16px', bottom: '16px', borderRadius: '20px' },
          { top: '0px', left: '0px', right: '0px', bottom: '0px', borderRadius: '0px', duration: 0.25 },
          0
        );
        tl.to(flashRef.current, { opacity: 0.85, duration: 0.15 }, 0.25);
        tl.to(whiteBgRef.current, { opacity: 1, duration: 0.1 }, 0.35);
        tl.to(frameRef.current, { opacity: 0, duration: 0.1 }, 0.38);
        tl.fromTo(carRef.current, { x: '-65vw' }, { x: '125vw', duration: 0.35 }, 0.45);
        tl.fromTo(line1Ref.current, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.22 }, 0.52);
        tl.fromTo(line2Ref.current, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.22 }, 0.56);
        tl.fromTo(strikeRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.08 }, 0.75);
        tl.fromTo(subRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.12 }, 0.83);
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    return (
      <section className="bg-white">
        <div className="max-w-[1240px] mx-auto px-5 lg:px-8 pt-8">
          <div className="h-[52vh] max-h-[480px] rounded-[28px] overflow-hidden bg-[#0D1014]">
            <img
              src="/images/showroom-dark.jpg"
              alt="Car under spotlight in a dark studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16 text-center">
          <h2 className="font-display font-black text-[clamp(48px,10vw,148px)] leading-[0.94] tracking-[-0.04em] text-[#0E1217]">
            Sell cars.
            <br />
            Not{' '}
            <span className="text-[#D7263D] relative inline-block">
              paperwork.
              <span className="absolute left-0 right-0 top-1/2 h-[5px] bg-[#D7263D]" />
            </span>
          </h2>
          <p className="text-lg text-[#626B78] mt-5 max-w-2xl mx-auto">
            That&apos;s what we mean by{' '}
            <Tagline size="md" tone="light" inline />
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      className="relative h-screen w-full overflow-hidden bg-white flex items-center justify-center"
      aria-label="Sell cars. Not paperwork."
    >
      {/* Framed dark studio photo expanding from inset 32px, rounded 28px to full-bleed */}
      <div
        ref={frameRef}
        className="absolute overflow-hidden bg-[#0D1014] will-change-[top,left,right,bottom,border-radius]"
        style={{ top: '32px', left: '32px', right: '32px', bottom: '32px', borderRadius: '28px' }}
      >
        <img
          ref={photoRef}
          src="/images/showroom-dark.jpg"
          alt="Modern sedan under one spotlight in a dark studio"
          className="w-full h-full object-cover object-center will-change-transform"
        />
        <div
          ref={flashRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 66% 66%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 30%, rgba(255,255,255,0.18) 70%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* White transition layer */}
      <div ref={whiteBgRef} className="absolute inset-0 bg-white opacity-0 pointer-events-none" />

      {/* Clipped giant statement */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 text-center select-none">
        <div className="font-display font-black text-[52px] sm:text-[92px] lg:text-[clamp(64px,10.5vw,160px)] leading-[0.94] tracking-[-0.04em] text-[#0E1217]">
          <div ref={line1Ref} className="overflow-hidden">Sell cars.</div>
          <div ref={line2Ref} className="overflow-hidden">
            Not{' '}
            <span className="relative inline-block text-[#D7263D]">
              paperwork.
              <span
                ref={strikeRef}
                aria-hidden="true"
                className="absolute left-[-2%] right-[-2%] top-[53%] h-[4px] sm:h-[6px] lg:h-[8px] bg-[#D7263D] rounded-full origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </span>
          </div>
        </div>

        <div ref={subRef} className="mt-8 sm:mt-10 opacity-0">
          <p className="text-[17px] sm:text-[20px] text-[#626B78] max-w-2xl mx-auto">
            That&apos;s what we mean by{' '}
            <Tagline size="md" tone="light" inline />
          </p>
          <button
            type="button"
            onClick={() => smoothScrollTo('#contact')}
            className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#D7263D] hover:text-[#BC1E33] transition-colors cursor-pointer group"
          >
            <span>Book a free demo</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Side-profile car driving across */}
      <div
        ref={carRef}
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 z-20 w-[260px] sm:w-[380px] lg:w-[480px] will-change-transform"
        style={{ transform: 'translate3d(-42vw, -50%, 0)' }}
      >
        <img
          src="/images/drive-car-side.png"
          alt=""
          aria-hidden="true"
          className="w-full h-auto object-contain"
        />
      </div>
    </section>
  );
}
