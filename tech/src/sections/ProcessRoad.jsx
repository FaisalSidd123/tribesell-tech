import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PROCESS_STEPS } from '../content/services';
import { useReducedMotionPref } from '../animations/scrollHelpers';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessRoad() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 72%',
      end: 'bottom 68%',
      scrub: 0.45,
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => st.kill();
  }, [reduced]);

  const renderedProgress = reduced ? 1 : progress;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#F3F4F6] text-[#0E1217] py-16 md:py-[88px] lg:py-[112px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <SectionHeader
          label="How We Work"
          title="Four steps from first call to go-live."
          lead="Clear, fast and with you at every step."
        />

        {/* Thin connecting line with small car icon (desktop) */}
        <div className="hidden lg:block relative mb-8">
          <div className="relative h-[2px] w-full bg-[#E3E6EA]">
            <div
              className="absolute left-0 top-0 h-full bg-[#1F6F8B]"
              style={{ width: `${renderedProgress * 100}%` }}
            />
            {!reduced && (
              <img
                src="/images/top-down-car.png"
                alt=""
                aria-hidden="true"
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-auto object-contain select-none pointer-events-none"
                style={{ left: `clamp(24px, ${renderedProgress * 100}%, calc(100% - 24px))` }}
              />
            )}
          </div>
        </div>

        {/* 4 White Step Cards with 48px red numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-[20px] p-7 border border-[#E3E6EA] flex flex-col"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <span className="font-display font-bold text-[48px] leading-none text-[#D7263D] tnum">
                {step.number}
              </span>
              <h3 className="font-display font-bold text-[22px] text-[#0E1217] mt-5">
                {step.title}
              </h3>
              <p className="text-[15px] text-[#353C47] leading-relaxed mt-2">
                {step.description}
              </p>
              {step.note && (
                <p className="text-[13px] font-semibold text-[#1F6F8B] mt-auto pt-4">
                  {step.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
