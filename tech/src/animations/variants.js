export const EASE_CALM = [0.22, 1, 0.36, 1];
export const VIEWPORT_ONCE = { once: true, amount: 0.2 };

export const fadeUp = (delay = 0, y = 16) => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_CALM, delay },
  },
});

export const imageReveal = {
  hidden: { clipPath: 'inset(6% 6% 6% 6% round 20px)', opacity: 0.4 },
  visible: {
    clipPath: 'inset(0% 0% 0% 0% round 20px)',
    opacity: 1,
    transition: { duration: 0.8, ease: EASE_CALM },
  },
};
