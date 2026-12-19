import { RefreshCw, Smartphone, MessageCircle, Gauge, Globe } from 'lucide-react';
import { SectionHeader, RedUnderline } from '../components/ui/SectionHeader';
import { PrimaryButton } from '../components/ui/Buttons';
import { DealerWebsiteMockup } from '../components/mockups/DealerWebsiteMockup';

const FEATURES = [
  { label: 'Live inventory sync', icon: RefreshCw },
  { label: 'Mobile first', icon: Smartphone },
  { label: 'WhatsApp enquiry button on every car', icon: MessageCircle },
  { label: 'Fast and SEO ready', icon: Gauge },
  { label: 'Your brand, your domain', icon: Globe },
];

export default function DealerWebsites() {
  return (
    <section
      id="dealer-websites"
      className="relative bg-white text-[#0E1217] rounded-t-[32px] -mt-6 z-20 py-16 md:py-[88px] lg:py-[112px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-5">
          <SectionHeader
            label="Dealer Websites"
            title={
              <>
                A website that sells your cars{' '}
                <RedUnderline>while you sleep</RedUnderline>.
              </>
            }
            lead="Modern dealership websites connected to your inventory. Add a car in the system and it's live on your site."
            className="mb-7"
          />

          <ul className="space-y-3">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-center gap-3 text-[15px] font-medium text-[#0E1217]">
                  <Icon className="w-5 h-5 text-[#0E1217] shrink-0" strokeWidth={1.5} />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            <PrimaryButton href="#contact" size="lg">
              Get a dealership website
            </PrimaryButton>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DealerWebsiteMockup />
        </div>
      </div>
    </section>
  );
}
