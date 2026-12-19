import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_PREMIUM } from '../animations/variants';
import { useReducedMotionPref } from '../animations/scrollHelpers';

export default function Loader({ onComplete }) {
  const reduced = useReducedMotionPref();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('tribesell_loader_seen');
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    sessionStorage.setItem('tribesell_loader_seen', '1');
    const exitDelay = reduced ? 350 : 1050;
    const endDelay = reduced ? 650 : 1400;

    const t1 = setTimeout(() => setExiting(true), exitDelay);
    const t2 = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, endDelay);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visible, reduced, onComplete]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: exiting ? '-100%' : 0 }}
        transition={{ duration: reduced ? 0.25 : 0.45, ease: EASE_PREMIUM }}
        className="fixed inset-0 z-[100] bg-[#070B14] flex flex-col items-center justify-center px-6"
        aria-label="Loading TribeSell Tech"
      >
        <div className="relative flex flex-col items-center">
          {/* Speedometer Ignition Arc */}
          <svg viewBox="0 0 180 100" className="w-48 h-28 overflow-visible" aria-hidden="true">
            <path
              d="M 16 86 A 74 74 0 0 1 164 86"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <motion.path
              d="M 16 86 A 74 74 0 0 1 164 86"
              fill="none"
              stroke="url(#loaderGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0.2 : 0.9, ease: EASE_PREMIUM }}
            />
            <defs>
              <linearGradient id="loaderGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#23718F" />
                <stop offset="55%" stopColor="#3A9BBE" />
                <stop offset="100%" stopColor="#EA4A5E" />
              </linearGradient>
            </defs>
          </svg>

          {/* Two logo squares locking together */}
          <div className="relative -mt-20 w-24 h-24 flex items-center justify-center">
            <motion.div
              initial={reduced ? { x: 0, opacity: 1 } : { x: -46, opacity: 0, rotate: -30 }}
              animate={{ x: -9, y: 8, opacity: 1, rotate: -17.4 }}
              transition={{ duration: 0.65, ease: EASE_PREMIUM }}
              className="w-11 h-11 rounded-[4px] border-2 border-[#3A9BBE] bg-[#23718F]/35 absolute shadow-[0_0_24px_rgba(58,155,190,0.45)]"
            />
            <motion.div
              initial={reduced ? { x: 0, opacity: 1 } : { x: 46, opacity: 0, rotate: 10 }}
              animate={{ x: 9, y: -8, opacity: 1, rotate: -17.4 }}
              transition={{ duration: 0.65, ease: EASE_PREMIUM }}
              className="w-11 h-11 rounded-[4px] border-2 border-[#EA4A5E] bg-[#D71A3D]/40 absolute shadow-[0_0_24px_rgba(225,37,47,0.45)]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: reduced ? 0 : 0.35 }}
            className="mt-4 text-center"
          >
            <p className="font-display font-extrabold text-xl tracking-tight text-[#F4F6FA]">
              TribeSell <span className="text-[#E1252F]">Tech</span>
            </p>
            <p className="text-xs font-medium text-[#A9B4C8] mt-1 tracking-wide">
              Your Dealership. Simplified.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
