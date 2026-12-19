import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { smoothScrollTo } from '../animations/scrollHelpers';

export default function ServicesBento() {
  return (
    <section
      id="services"
      className="bg-[#0D1014] text-[#F2F4F7] py-16 md:py-[88px] lg:py-[112px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <SectionHeader
          tone="dark"
          align="split"
          label="What Else We Build"
          title="Beyond dealerships."
          lead="We also design and build websites, apps, brands and campaigns for businesses that want to grow."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* Large Featured Tile: Dealership Systems with perspective screenshot */}
          <article
            onClick={() => smoothScrollTo('#system')}
            className="group cursor-pointer md:col-span-2 lg:col-span-6 lg:row-span-2 rounded-[24px] bg-[#15191F] border border-[#20252D] hover:border-[#2E3540] transition-colors overflow-hidden flex flex-col justify-between min-h-[460px]"
          >
            <div className="p-7 sm:p-9">
              <h3 className="font-display font-bold text-3xl text-[#F2F4F7] leading-tight">
                Dealership Systems
              </h3>
              <p className="text-[#B7BEC9] text-[16px] leading-relaxed mt-2.5 max-w-md">
                Inventory, customers, documents, invoices and sales in one simple system.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#4FA6C4] group-hover:gap-3 transition-all">
                Explore the system <ArrowRight className="w-4 h-4" />
              </span>
            </div>

            <div className="px-6 pt-2 -mb-6 flex-1 flex items-end overflow-hidden [perspective:1000px]">
              <img
                src="/CMS.png"
                alt="Dealership management system dashboard"
                loading="lazy"
                className="w-full h-[290px] object-cover object-top rounded-t-xl border border-[#2E3540] transition-transform duration-500 [transform:rotateX(8deg)_rotateY(-8deg)] group-hover:[transform:rotateX(4deg)_rotateY(-4deg)_scale(1.04)]"
              />
            </div>
          </article>

          {/* 4 Small Dark Tiles */}
          {[
            {
              title: 'Web Development',
              desc: 'Fast, modern, SEO ready websites and web platforms.',
              img: '/portfolio_web.png',
              alt: 'Web development screenshot',
            },
            {
              title: 'Mobile Apps',
              desc: 'Native and cross-platform apps for iOS and Android.',
              img: '/portfolio_mobile.png',
              alt: 'Mobile app interface screenshot',
            },
            {
              title: 'Brand & UI Design',
              desc: 'Clean identities and interfaces people enjoy using.',
              img: '/portfolio_design.png',
              alt: 'Brand and UI design screenshot',
            },
            {
              title: 'Digital Marketing',
              desc: 'Campaigns that bring real leads, not just likes.',
              img: '/hero_dashboard.png',
              alt: 'Digital marketing analytics dashboard',
            },
          ].map((tile) => (
            <article
              key={tile.title}
              className="group lg:col-span-3 rounded-[24px] bg-[#15191F] border border-[#20252D] hover:border-[#2E3540] transition-colors overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0D1014]">
                <img
                  src={tile.img}
                  alt={tile.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-bold text-[19px] text-[#F2F4F7]">
                  {tile.title}
                </h3>
                <p className="text-[14px] text-[#B7BEC9] mt-1.5 leading-relaxed">
                  {tile.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
