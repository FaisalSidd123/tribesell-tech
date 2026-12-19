import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Tagline } from '../components/brand/Tagline';
import { useReducedMotionPref } from '../animations/scrollHelpers';

const PROMISES = [
  {
    value: 1,
    label: 'system',
    desc: 'for inventory, customers, documents, invoices and sales',
  },
  {
    value: 0,
    label: 're-typing',
    desc: "enter it once, it's everywhere",
  },
  {
    value: 1,
    label: 'click',
    desc: 'to generate an invoice',
  },
];

function PromiseStat({ value, label, desc }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotionPref();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduced) return;
    if (value === 0) {
      let n = 4;
      const timer = setInterval(() => {
        n -= 1;
        setDisplay(Math.max(0, n));
        if (n <= 0) clearInterval(timer);
      }, 95);
      return () => clearInterval(timer);
    }
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 450);
      setDisplay(Math.round(t * value));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  return (
    <div ref={ref} className="text-center px-4">
      <p className="font-display font-black text-[56px] sm:text-[68px] leading-none text-[#0E1217] tnum">
        {reduced ? value : display}
      </p>
      <p className="font-display font-bold text-xl text-[#1F6F8B] mt-2">{label}</p>
      <p className="text-[15px] text-[#626B78] mt-1.5 max-w-[260px] mx-auto leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

export default function SimplifiedPromise() {
  return (
    <section
      data-theme="light"
      className="bg-white text-[#0E1217] py-24"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 text-center">
        <Tagline size="xl" tone="light" />

        <div className="mt-14 pt-12 border-t border-[#E3E6EA] grid grid-cols-1 md:grid-cols-3 gap-10 md:divide-x md:divide-[#E3E6EA]">
          {PROMISES.map((p) => (
            <PromiseStat key={p.label} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
