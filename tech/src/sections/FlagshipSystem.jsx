import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHeader, RedUnderline } from '../components/ui/SectionHeader';
import { PrimaryButton } from '../components/ui/Buttons';
import { DealershipScreen } from '../components/mockups/DashboardMockups';
import { DEALERSHIP_FEATURES, FEATURE_CHIPS } from '../content/dealershipSystem';
import { EASE_CALM } from '../animations/variants';
import { useReducedMotionPref } from '../animations/scrollHelpers';

export default function FlagshipSystem() {
  const [activeId, setActiveId] = useState(DEALERSHIP_FEATURES[0].id);
  const itemRefs = useRef([]);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const observers = [];
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(DEALERSHIP_FEATURES[idx].id);
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const activeFeature =
    DEALERSHIP_FEATURES.find((f) => f.id === activeId) || DEALERSHIP_FEATURES[0];

  return (
    <section id="system" className="bg-[#F3F4F6] text-[#0E1217] py-16 md:py-[88px] lg:py-[112px]">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <SectionHeader
          label="Our Flagship"
          title={
            <>
              One system for your <RedUnderline>whole dealership</RedUnderline>.
            </>
          }
          lead="Built for how dealers actually work: on the lot, on the phone and at month end."
        />

        {/* Desktop 40% Accordion / 60% Device centered vertically */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            {DEALERSHIP_FEATURES.map((feat, idx) => {
              const isActive = feat.id === activeId;
              return (
                <button
                  key={feat.id}
                  type="button"
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveId(feat.id)}
                  className={`w-full text-left pl-5 pr-4 py-4 border-l-[3px] border-b border-b-[#E3E6EA] transition-colors cursor-pointer ${
                    isActive
                      ? 'border-l-[#1F6F8B] bg-white/70'
                      : 'border-l-transparent hover:bg-white/40'
                  }`}
                >
                  <h3
                    className={`font-display font-bold text-[19px] transition-colors ${
                      isActive ? 'text-[#0E1217]' : 'text-[#626B78]'
                    }`}
                  >
                    {feat.title}
                  </h3>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25, ease: EASE_CALM }}
                      className="text-[15px] text-[#353C47] leading-relaxed mt-1.5"
                    >
                      {feat.description}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 relative pb-6 pr-4">
            <div
              className="rounded-[20px] bg-white p-2.5 border border-[#E3E6EA]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="rounded-[14px] bg-[#F3F4F6] border border-[#E3E6EA] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-[#E3E6EA]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]" />
                  </div>
                  <span className="text-xs font-medium text-[#626B78]">
                    TribeSell Tech · {activeFeature.title}
                  </span>
                  <span className="text-[11px] font-semibold text-[#1F6F8B]">Live</span>
                </div>

                <div className="p-6 min-h-[360px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFeature.screenKey}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: EASE_CALM }}
                    >
                      <DealershipScreen activeKey={activeFeature.screenKey} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Companion Phone Frame */}
            <div
              className="w-40 rounded-[22px] bg-white border border-[#E3E6EA] p-2 absolute -bottom-2 right-0"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <img
                src="/images/listing-1.jpg"
                alt="Mobile inventory preview"
                loading="lazy"
                className="w-full h-16 rounded-[12px] object-cover mb-2"
              />
              <p className="text-[10px] font-semibold text-[#1F6F8B] uppercase tracking-wider px-0.5">
                Lot Mobile
              </p>
              <p className="text-xs font-bold text-[#0E1217] px-0.5 truncate">2021 Camry SE</p>
              <span className="mt-1 ml-0.5 inline-block px-2 py-0.5 rounded-full bg-[#EAF7EE] text-[#15803D] text-[10px] font-semibold">
                Available
              </span>
            </div>
            <p className="text-xs text-[#626B78] mt-3">Demo data shown.</p>
          </div>
        </div>

        {/* Mobile / Tablet */}
        <div className="lg:hidden space-y-8">
          {DEALERSHIP_FEATURES.map((feat) => (
            <div key={feat.id} className="space-y-3">
              <h3 className="font-display font-bold text-xl text-[#0E1217]">{feat.title}</h3>
              <p className="text-[15px] text-[#353C47] leading-relaxed">{feat.description}</p>
              <div className="rounded-2xl bg-white border border-[#E3E6EA] p-4">
                <DealershipScreen activeKey={feat.screenKey} />
              </div>
            </div>
          ))}
          <p className="text-xs text-[#626B78]">Demo data shown.</p>
        </div>

        {/* Clean 4-col tick list + CTA */}
        <div className="mt-14 pt-10 border-t border-[#E3E6EA]">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3.5">
            {FEATURE_CHIPS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[15px] font-medium text-[#0E1217]">
                <Check className="w-4 h-4 text-[#1F6F8B] shrink-0" strokeWidth={2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-[#E3E6EA]">
            <p className="font-display font-bold text-xl sm:text-2xl text-[#0E1217]">
              See it working with your own dealership process.
            </p>
            <PrimaryButton href="#contact" size="lg" className="shrink-0 w-full sm:w-auto">
              Book a free demo
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
