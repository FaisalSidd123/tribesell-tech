import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { WhatsAppIcon } from '../ui/Buttons';
import { EASE_CALM, VIEWPORT_ONCE } from '../../animations/variants';
import { useReducedMotionPref } from '../../animations/scrollHelpers';

const DEMO_CARS = [
  { name: '2021 Toyota Camry SE', year: '2021', price: '$18,900', miles: '28k mi', status: 'Available', image: '/images/listing-1.jpg' },
  { name: '2020 Honda CR-V EX', year: '2020', price: '$21,400', miles: '34k mi', status: 'Reserved', image: '/images/listing-2.jpg' },
  { name: '2022 Nissan Rogue SV', year: '2022', price: '$23,800', miles: '19k mi', status: 'Available', image: '/images/listing-3.jpg' },
];

export function DealerWebsiteMockup() {
  const reduced = useReducedMotionPref();

  return (
    <div className="relative h-auto lg:h-[520px] flex flex-col lg:block">
      {/* Back Layer: fully visible rounded dealer-lot.jpg top-right */}
      <div className="hidden lg:block absolute top-0 right-0 w-[85%] h-[340px] rounded-[24px] overflow-hidden border border-[#E3E6EA]">
        <img
          src="/images/dealer-lot.jpg"
          alt="Outdoor car dealership lot with rows of vehicles"
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Front Layer: browser mockup offset cleanly so photo frames it */}
      <div
        className="relative lg:absolute lg:top-[84px] lg:left-0 z-10 w-full lg:w-[90%] rounded-[20px] bg-white border border-[#E3E6EA] overflow-hidden"
        style={{ boxShadow: 'var(--shadow-float)' }}
      >
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#F3F4F6] border-b border-[#E3E6EA]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]" />
          </div>
          <div className="px-3.5 py-0.5 rounded-full bg-white border border-[#E3E6EA] text-[11px] text-[#626B78] font-medium">
            yourdealership.com
          </div>
          <span className="text-[11px] font-semibold text-[#16A34A]">Live sync</span>
        </div>

        <div className="p-4 sm:p-5 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-display font-bold text-sm text-[#0E1217]">Your Dealership</span>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#626B78]">
              <Search className="w-3.5 h-3.5" strokeWidth={1.5} />
              {['Make', 'Model', 'Year', 'Price'].map((f, i) => (
                <span
                  key={f}
                  className={`px-2 py-0.5 rounded-md border ${
                    i === 0
                      ? 'bg-[#E6F1F5] border-[#1F6F8B]/30 text-[#1F6F8B]'
                      : 'bg-[#F3F4F6] border-[#E3E6EA] text-[#353C47]'
                  }`}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Exactly 3 consistent-height cards in one row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
            {DEMO_CARS.map((car, i) => (
              <motion.div
                key={car.name}
                initial={reduced ? { opacity: 1 } : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, ease: EASE_CALM, delay: reduced ? 0 : i * 0.08 }}
                className="rounded-xl bg-white border border-[#E3E6EA] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] relative bg-[#F3F4F6] overflow-hidden">
                  <img src={car.image} alt={car.name} loading="lazy" className="w-full h-full object-cover" />
                  {car.status === 'Reserved' && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#FEF4E6] text-[#B45309] text-[10px] font-semibold">
                      Reserved
                    </span>
                  )}
                </div>
                <div className="p-2.5 flex flex-col flex-1">
                  <p className="text-[11px] font-bold text-[#0E1217] leading-snug">{car.name}</p>
                  <p className="text-[10px] text-[#626B78] tnum mt-0.5">{car.year} · {car.miles}</p>
                  <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#E3E6EA]">
                    <span className="text-xs font-display font-bold text-[#0E1217] tnum">{car.price}</span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#EAF7EE] text-[#15803D] text-[10px] font-semibold">
                      <WhatsAppIcon className="w-2.5 h-2.5" /> Ask
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Phone Mockup placed BELOW / OUTSIDE browser bottom-right so it NEVER covers a card */}
      <div
        className="hidden lg:flex items-center gap-3 absolute bottom-2 right-0 z-20 rounded-[20px] bg-white border border-[#E3E6EA] p-2.5 w-[236px]"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <img
          src="/images/listing-1.jpg"
          alt="Mobile preview"
          loading="lazy"
          className="w-16 h-12 rounded-xl object-cover shrink-0"
        />
        <div className="min-w-0">
          <p className="text-[10px] font-semibold text-[#1F6F8B] uppercase tracking-wider">Mobile View</p>
          <p className="text-xs font-bold text-[#0E1217] truncate">2021 Camry SE</p>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#16A34A]">
            <WhatsAppIcon className="w-3 h-3" /> Tap to enquire
          </span>
        </div>
      </div>

      <p className="text-xs text-[#626B78] mt-3 lg:absolute lg:bottom-2 lg:left-0">Demo data shown.</p>
    </div>
  );
}
