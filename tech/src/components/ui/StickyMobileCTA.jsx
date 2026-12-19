import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { smoothScrollTo } from '../../animations/scrollHelpers';

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="md:hidden fixed bottom-0 inset-x-0 z-40 px-4 py-3 bg-white border-t border-[#E6E8EC]"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo('#contact');
            }}
            className="w-full min-h-[46px] flex items-center justify-center gap-2 rounded-full bg-[#D7263D] hover:bg-[#B91D32] font-semibold text-sm text-white"
          >
            Book a free demo
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
