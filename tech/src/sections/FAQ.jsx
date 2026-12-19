import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { WhatsAppIcon } from '../components/ui/Buttons';
import { FAQ_ITEMS } from '../content/faq';
import { getWhatsAppUrl } from '../content/site';
import { EASE_CALM } from '../animations/variants';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#F3F4F6] text-[#0E1217] py-16 md:py-[88px] lg:py-[112px]">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <SectionHeader
            label="FAQ"
            title="Questions dealers ask us."
            className="mb-8"
          />

          <div
            className="rounded-[20px] bg-white border border-[#E3E6EA] p-6"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <h3 className="font-display font-bold text-lg text-[#0E1217]">
              Still have questions?
            </h3>
            <p className="text-sm text-[#626B78] mt-1.5 leading-relaxed">
              Send us a quick message and we&apos;ll answer straight away.
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp us
            </a>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-8 border-t border-[#E3E6EA]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-[#E3E6EA]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-lg text-[#0E1217]">
                    {item.question}
                  </span>
                  <Plus
                    className={`w-5 h-5 text-[#0E1217] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-[#1F6F8B]' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_CALM }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-[16px] text-[#353C47] leading-[1.65] max-w-[65ch]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
