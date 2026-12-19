import { motion } from 'framer-motion';
import { EASE_CALM } from '../../animations/variants';
import { useReducedMotionPref } from '../../animations/scrollHelpers';

/**
 * Hero-only line mask reveal (always runs immediately on mount).
 */
export function LineReveal({ lines = [], as: Tag = 'h1', className = '', delay = 0 }) {
  const reduced = useReducedMotionPref();

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="block"
            initial={reduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 1 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reduced ? 0 : 0.7,
              ease: EASE_CALM,
              delay: reduced ? 0 : delay + i * 0.08,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function RedUnderline({ children, immediate = false, delay = 0.35 }) {
  const reduced = useReducedMotionPref();
  return (
    <span className="relative inline-block pb-[6px]">
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-[5px] md:h-[6px] bg-[#D7263D] rounded-full origin-left"
        initial={{ scaleX: reduced ? 1 : 0 }}
        {...(immediate
          ? { animate: { scaleX: 1 } }
          : { animate: { scaleX: 1 } })}
        transition={{ duration: reduced ? 0 : 0.65, ease: EASE_CALM, delay }}
      />
    </span>
  );
}
