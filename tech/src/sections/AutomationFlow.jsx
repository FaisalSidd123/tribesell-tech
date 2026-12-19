import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '../components/ui/SectionHeader';
import { AUTOMATION_STOPS } from '../content/automation';
import { useReducedMotionPref } from '../animations/scrollHelpers';

gsap.registerPlugin(ScrollTrigger);

export default function AutomationFlow() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => setProgress(self.progress),
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, [reduced]);

  const renderedProgress = reduced ? 1 : progress;
  const reachedCount = Math.max(1, Math.ceil(renderedProgress * AUTOMATION_STOPS.length));

  return (
    <section
      id="automation"
      ref={sectionRef}
      className="bg-[#0D1014] text-[#F2F4F7] py-16 md:py-[88px] lg:py-[112px] lg:min-h-[85vh] flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 w-full">
        <SectionHeader
          tone="dark"
          align="split"
          label="Automation Route"
          title={
            <>
              From the lot to the report.{' '}
              <span className="text-[#D7263D]">Automatically.</span>
            </>
          }
          lead="One car, eight steps, zero re-typing."
        />

        {/* Desktop Asphalt Road + Alternating Above/Below 8 Steps */}
        <div className="hidden lg:block relative my-8">
          {/* Top row: odd steps (1, 3, 5, 7) */}
          <div className="grid grid-cols-8 gap-2 mb-0 items-end">
            {AUTOMATION_STOPS.map((stop, idx) => {
              const isTop = idx % 2 === 0;
              const reached = reduced || idx < reachedCount;
              return (
                <div key={`top-${stop.id}`} className="flex flex-col items-center">
                  {isTop ? (
                    <div
                      className={`text-center px-1.5 transition-opacity duration-300 ${
                        reached ? 'opacity-100' : 'opacity-40'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full mx-auto mb-2.5 flex items-center justify-center text-xs font-bold tnum transition-colors ${
                          reached
                            ? 'bg-[#4FA6C4] text-[#0D1014]'
                            : 'bg-[#20252D] text-[#B7BEC9]'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <h3 className="font-display font-bold text-[15px] text-[#F2F4F7] leading-tight">
                        {stop.title}
                      </h3>
                      <p className="text-[12px] text-[#B7BEC9] mt-1 leading-snug">
                        {stop.subtitle}
                      </p>
                      <div className="w-px h-7 bg-[#2E3540] mx-auto mt-3" />
                    </div>
                  ) : (
                    <div className="h-4" />
                  )}
                </div>
              );
            })}
          </div>

          {/* 72px Tall Asphalt Road Strip */}
          <div className="relative h-[72px] w-full rounded-full bg-[#1B1F25] border-y border-[#2E3540] overflow-hidden flex items-center">
            {/* Dashed white center line */}
            <div
              aria-hidden="true"
              className="w-full h-[2px] opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to right, #FFFFFF 0px, #FFFFFF 28px, transparent 28px, transparent 50px)',
              }}
            />

            {/* Real 140px Top-Down Car Cutout with subtle headlight beam */}
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center pointer-events-none"
              style={{
                left: `clamp(80px, ${renderedProgress * 100}%, calc(100% - 80px))`,
              }}
            >
              <img
                src="/images/top-down-car.png"
                alt=""
                aria-hidden="true"
                className="w-[140px] h-auto object-contain relative z-10 select-none"
              />
              {/* Soft white headlight beam ahead */}
              <div
                aria-hidden="true"
                className="w-24 h-12 -ml-4 rounded-r-full blur-md opacity-25 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)',
                }}
              />
            </div>
          </div>

          {/* Bottom row: even steps (2, 4, 6, 8) */}
          <div className="grid grid-cols-8 gap-2 mt-0 items-start">
            {AUTOMATION_STOPS.map((stop, idx) => {
              const isBottom = idx % 2 === 1;
              const reached = reduced || idx < reachedCount;
              return (
                <div key={`bot-${stop.id}`} className="flex flex-col items-center">
                  {isBottom ? (
                    <div
                      className={`text-center px-1.5 transition-opacity duration-300 ${
                        reached ? 'opacity-100' : 'opacity-40'
                      }`}
                    >
                      <div className="w-px h-7 bg-[#2E3540] mx-auto mb-3" />
                      <div
                        className={`w-9 h-9 rounded-full mx-auto mb-2.5 flex items-center justify-center text-xs font-bold tnum transition-colors ${
                          reached
                            ? 'bg-[#4FA6C4] text-[#0D1014]'
                            : 'bg-[#20252D] text-[#B7BEC9]'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <h3 className="font-display font-bold text-[15px] text-[#F2F4F7] leading-tight">
                        {stop.title}
                      </h3>
                      <p className="text-[12px] text-[#B7BEC9] mt-1 leading-snug">
                        {stop.subtitle}
                      </p>
                    </div>
                  ) : (
                    <div className="h-4" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical List */}
        <div className="lg:hidden space-y-4">
          {AUTOMATION_STOPS.map((stop, idx) => (
            <div
              key={stop.id}
              className="flex items-start gap-4 p-4 rounded-2xl bg-[#15191F] border border-[#20252D]"
            >
              <span className="w-9 h-9 rounded-full bg-[#4FA6C4] text-[#0D1014] flex items-center justify-center text-xs font-bold tnum shrink-0">
                {idx + 1}
              </span>
              <div>
                <h3 className="font-display font-bold text-base text-[#F2F4F7]">{stop.title}</h3>
                <p className="text-sm text-[#B7BEC9] mt-0.5">{stop.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center font-display font-bold text-xl sm:text-2xl text-[#F2F4F7] mt-12">
          No re-typing. No lost paperwork.{' '}
          <span className="text-[#D7263D]">No three-day month end.</span>
        </p>
      </div>
    </section>
  );
}
