import { motion } from 'framer-motion';
import { EASE_CALM, VIEWPORT_ONCE } from '../../animations/variants';
import { useReducedMotionPref } from '../../animations/scrollHelpers';

const SIZES = {
  sm: {
    text: 'text-[13px] font-sans font-semibold tracking-normal',
    stroke: 4,
    underlineClass: '-bottom-[3px] h-[5px]',
  },
  md: {
    text: 'text-[18px] sm:text-[20px] font-display font-bold tracking-[-0.015em]',
    stroke: 5,
    underlineClass: '-bottom-[4px] h-[7px]',
  },
  lg: {
    text: 'text-[28px] sm:text-[36px] font-display font-black tracking-[-0.025em]',
    stroke: 6,
    underlineClass: '-bottom-[6px] h-[9px]',
  },
  xl: {
    text: 'text-[clamp(36px,5.6vw,72px)] font-display font-black leading-[1.04] tracking-[-0.035em]',
    stroke: 6,
    underlineClass: '-bottom-[8px] h-[12px]',
  },
};

/**
 * Shared brand signature: "Your Dealership. Simplified."
 * Always renders "Simplified." with the red hand-drawn SVG underline drawing in on view.
 */
export function Tagline({
  size = 'md',
  tone = 'light',
  className = '',
  inline = false,
  immediate = false,
  delay = 0.2,
  underlineOpacity = 1,
}) {
  const reduced = useReducedMotionPref();
  const s = SIZES[size] || SIZES.md;
  const color = tone === 'dark' ? 'text-[#F2F4F7]' : 'text-[#0E1217]';

  const Wrapper = inline ? 'span' : 'div';

  return (
    <Wrapper className={`${inline ? 'inline' : 'inline-block'} ${s.text} ${color} ${className}`}>
      <span>Your Dealership. </span>
      <span className="relative inline-block">
        <span>Simplified.</span>
        <svg
          viewBox="0 0 220 18"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`absolute left-[-1%] right-[-1%] w-[102%] pointer-events-none ${s.underlineClass}`}
          style={{ opacity: underlineOpacity }}
        >
          <motion.path
            d="M3 12 C 58 6, 152 4, 217 10"
            fill="none"
            stroke="#D7263D"
            strokeWidth={s.stroke}
            strokeLinecap="round"
            initial={{ pathLength: reduced ? 1 : 0 }}
            {...(immediate
              ? { animate: { pathLength: 1 } }
              : {
                  whileInView: { pathLength: 1 },
                  viewport: VIEWPORT_ONCE,
                })}
            transition={{
              duration: reduced ? 0 : 0.65,
              ease: EASE_CALM,
              delay: reduced ? 0 : delay,
            }}
          />
        </svg>
      </span>
    </Wrapper>
  );
}
