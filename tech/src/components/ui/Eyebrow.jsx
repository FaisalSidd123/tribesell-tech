import React from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../../animations/variants';

export function Eyebrow({ children, tone = 'dark', dotColor = 'teal', className = '' }) {
  const bgClass =
    tone === 'light'
      ? 'bg-[#23718F]/10 border-[#23718F]/20 text-[#1A455E]'
      : 'bg-[#121B2E]/90 border-white/10 text-[#A9B4C8]';

  const dotClass =
    dotColor === 'red'
      ? 'bg-[#E1252F]'
      : tone === 'light'
      ? 'bg-[#23718F]'
      : 'bg-[#3A9BBE]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, ease: EASE_PREMIUM }}
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[12px] md:text-[13px] font-bold uppercase tracking-[0.16em] ${bgClass} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} />
      <span>{children}</span>
    </motion.div>
  );
}
