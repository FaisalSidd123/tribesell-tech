import { Check } from 'lucide-react';
import { PrimaryButton, SecondaryButton, WhatsAppIcon } from '../components/ui/Buttons';
import { getWhatsAppUrl } from '../content/site';

const CHECKS = [
  'A live walkthrough with your own process',
  'Honest advice on what to automate first',
  'A clear quote that fits your size',
];

export default function DemoOffer() {
  return (
    <section className="bg-white py-16 md:py-20 px-5 lg:px-8">
      <div className="max-w-[1240px] mx-auto rounded-[28px] bg-[#D7263D] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <h2 className="font-display font-bold text-[clamp(32px,3.6vw,50px)] leading-[1.08] tracking-[-0.025em] text-white">
            See your dealership,{' '}
            <span className="relative inline-block">
              simplified
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-1 h-[4px] bg-white rounded-full"
              />
            </span>
            .
          </h2>

          <ul className="mt-6 space-y-3">
            {CHECKS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[16px] text-white/95 font-medium">
                <Check className="w-5 h-5 text-white shrink-0" strokeWidth={2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3.5 mt-8">
            <PrimaryButton href="#contact" variant="white" size="lg" className="w-full sm:w-auto">
              Book a free demo
            </PrimaryButton>
            <SecondaryButton
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              tone="dark"
              size="lg"
              className="w-full sm:w-auto border-white/60 hover:bg-white/15"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Chat on WhatsApp
            </SecondaryButton>
          </div>
        </div>

        <div className="lg:col-span-5 p-4 lg:p-5 flex">
          <div className="w-full min-h-[260px] lg:min-h-full rounded-[20px] overflow-hidden bg-[#BC1E33]">
            <img
              src="/images/keys-handover.jpg"
              alt="Car dealer handing keys to a customer in a sunlit showroom"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
