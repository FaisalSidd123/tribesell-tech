import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, LifeBuoy } from 'lucide-react';
import { Eyebrow } from '../components/ui/Eyebrow';
import { LineReveal } from '../components/ui/LineReveal';
import {
  BeforeDealershipVisual,
  AfterDealershipVisual,
} from '../components/mockups/DashboardMockups';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../animations/variants';

const RESULT_CHIPS = [
  'Find any document in seconds',
  'Know your stock at a glance',
  'Month end in minutes, not days',
];

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const draggingRef = useRef(false);
  const containerRef = useRef(null);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(92, Math.max(8, pct)));
  };

  return (
    <section className="relative bg-[#F2EEE8] text-[#0B1220] py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <Eyebrow tone="light" dotColor="teal" className="mb-5">
            Before &amp; After
          </Eyebrow>
          <LineReveal
            as="h2"
            lines={['The same dealership.', 'Two very different days.']}
            className="font-display font-extrabold text-[34px] sm:text-5xl lg:text-[54px] leading-[1.1] tracking-[-0.025em] text-[#0B1220]"
          />
          <p className="text-[#5B6577] text-base sm:text-lg mt-4">
            Drag the steering wheel to compare the old paper workflow with one clean screen.
          </p>
        </div>

        {/* Comparison Slider */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: EASE_PREMIUM }}
          ref={containerRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          className="relative w-full max-w-5xl mx-auto h-[440px] sm:h-[380px] rounded-[24px] overflow-hidden border border-[#0B1220]/12 shadow-[0_28px_70px_-24px_rgba(11,18,32,0.28)] select-none touch-none cursor-ew-resize"
        >
          {/* After layer (full right) */}
          <div className="absolute inset-0">
            <AfterDealershipVisual />
          </div>

          {/* Before layer (clipped left) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <BeforeDealershipVisual />
          </div>

          {/* Divider line + steering-wheel handle */}
          <div
            className="absolute top-0 bottom-0 w-[3px] bg-white shadow-[0_0_20px_rgba(0,0,0,0.45)] z-20 pointer-events-none"
            style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0B1220] border-2 border-white text-white shadow-xl flex items-center justify-center">
              <LifeBuoy className="w-6 h-6 text-[#3A9BBE]" strokeWidth={1.75} />
            </div>
          </div>

          {/* Accessible range input */}
          <input
            type="range"
            min="8"
            max="92"
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Compare before and after dealership workflow"
            className="sr-only"
          />
        </motion.div>

        {/* Three Result Chips */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {RESULT_CHIPS.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#0B1220]/10 text-sm font-semibold text-[#0B1220] shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4 text-[#23718F]" strokeWidth={2} />
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
