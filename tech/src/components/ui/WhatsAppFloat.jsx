import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WhatsAppIcon } from './Buttons';
import { getWhatsAppUrl } from '../../content/site';

export function WhatsAppFloat() {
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
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-20 md:bottom-6 right-5 md:right-6 z-50 group flex items-center gap-2.5"
        >
          <span
            className="hidden md:inline-block px-3 py-1.5 rounded-full bg-[#0F1724] text-white text-xs font-semibold opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap"
            style={{ boxShadow: 'var(--shadow-md)' }}
          >
            Chat with us
          </span>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with TribeSell Tech on WhatsApp"
            style={{ boxShadow: 'var(--shadow-md)' }}
            className="w-13 h-13 md:w-14 md:h-14 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white flex items-center justify-center transition-colors"
          >
            <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
