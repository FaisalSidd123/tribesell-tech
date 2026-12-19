import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { SectionHeader, RedUnderline } from '../components/ui/SectionHeader';
import { PAIN_POINTS } from '../content/painPoints';

function SolutionSnippet({ id }) {
  if (id === 'documents') {
    return (
      <div className="flex flex-wrap gap-1.5 mt-3">
        {['Title', 'Bill of sale', 'Customer ID', 'INV-2291'].map((doc) => (
          <span
            key={doc}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[11px] font-semibold text-[#0E1217]"
          >
            <Check className="w-3 h-3 text-[#1F6F8B]" strokeWidth={2} />
            {doc}
          </span>
        ))}
      </div>
    );
  }
  if (id === 'inventory') {
    return (
      <div className="flex flex-wrap gap-1.5 mt-3 tnum text-[11px] font-semibold">
        <span className="px-2.5 py-1 rounded-full bg-[#EAF7EE] text-[#15803D]">20 Available</span>
        <span className="px-2.5 py-1 rounded-full bg-[#FEF4E6] text-[#B45309]">4 Reserved</span>
        <span className="px-2.5 py-1 rounded-full bg-[#EBF0FE] text-[#1D4ED8]">6 Sold</span>
      </div>
    );
  }
  if (id === 'reports') {
    return (
      <div className="mt-3 flex items-center justify-between px-3 py-2 rounded-lg bg-[#F3F4F6] text-xs tnum">
        <span className="font-bold text-[#0E1217]">$486,200</span>
        <span className="font-semibold text-[#1F6F8B]">Live</span>
      </div>
    );
  }
  return (
    <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F3F4F6] text-xs">
      <Check className="w-3.5 h-3.5 text-[#16A34A]" strokeWidth={2} />
      <span className="font-semibold text-[#0E1217]">INV-2291 sent automatically</span>
    </div>
  );
}

export default function PainPoints() {
  const [active, setActive] = useState(0);
  const panelRefs = useRef([]);

  useEffect(() => {
    const observers = [];
    panelRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(idx);
          });
        },
        { rootMargin: '-30% 0px -45% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="pain-points"
      className="relative bg-white text-[#0E1217] rounded-t-[32px] -mt-6 z-20 py-16 md:py-[88px] lg:py-[112px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Column with visible H2 & lead */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <SectionHeader
            label="Sound Familiar?"
            title={
              <>
                Spreadsheets, paperwork, missed follow-ups.{' '}
                <RedUnderline>Sound familiar?</RedUnderline>
              </>
            }
            lead="Every dealer we talk to has at least one of these. Most have all four."
            className="mb-8"
          />

          <ul className="hidden lg:block border-t border-[#E3E6EA]">
            {PAIN_POINTS.map((p, idx) => {
              const isCurrent = idx === active;
              return (
                <li key={p.id} className="border-b border-[#E3E6EA]">
                  <button
                    type="button"
                    onClick={() =>
                      panelRefs.current[idx]?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      })
                    }
                    className={`w-full flex items-center gap-4 py-3.5 text-left transition-colors cursor-pointer ${
                      isCurrent ? 'text-[#0E1217]' : 'text-[#626B78]/75 hover:text-[#353C47]'
                    }`}
                  >
                    <span className="text-xs font-semibold tnum w-6">{p.number}</span>
                    <span className="font-display font-bold text-[15px]">{p.shortLabel}</span>
                    {isCurrent && (
                      <span className="ml-auto w-2 h-2 rounded-full bg-[#1F6F8B]" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Scrolling Panels (max image height 380px so full comparison fits in 1440x900) */}
        <div className="lg:col-span-7 space-y-8">
          {PAIN_POINTS.map((item, idx) => (
            <article
              key={item.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              className="bg-white rounded-[24px] overflow-hidden border border-[#E3E6EA]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="w-full h-[220px] sm:h-[300px] lg:h-[340px] max-h-[380px] overflow-hidden bg-[#E9ECF0]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Two-column Old Way vs With TribeSell Tech */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E3E6EA]">
                <div className="p-6">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#FCE9EC] text-[#D7263D] text-[11px] font-semibold mb-3">
                    The old way
                  </span>
                  <h3 className="font-display font-bold text-[18px] text-[#0E1217] leading-snug">
                    {item.oldTitle}
                  </h3>
                  <p className="text-[15px] text-[#626B78] leading-relaxed mt-2">
                    {item.oldBody}
                  </p>
                </div>

                <div className="p-6">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#E6F1F5] text-[#1F6F8B] text-[11px] font-semibold mb-3">
                    With TribeSell Tech
                  </span>
                  <h4 className="font-display font-bold text-[18px] text-[#0E1217] leading-snug">
                    {item.newTitle}
                  </h4>
                  <p className="text-[15px] text-[#626B78] leading-relaxed mt-2">
                    {item.newBody}
                  </p>
                  <SolutionSnippet id={item.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
