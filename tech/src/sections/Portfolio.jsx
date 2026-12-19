import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PrimaryButton } from '../components/ui/Buttons';
import { PROJECTS, PROJECT_CATEGORIES } from '../content/projects';
import { EASE_CALM } from '../animations/variants';

export default function Portfolio() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  const featured = category === 'All' ? filtered.find((p) => p.featured) : null;
  const gridItems = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  return (
    <section
      id="work"
      className="bg-[#0D1014] text-[#F2F4F7] py-16 md:py-[88px] lg:py-[112px]"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <SectionHeader
          tone="dark"
          align="split"
          label="Selected Work"
          title="Built by TribeSell Tech."
          lead="Dealership systems, websites and apps we've shipped."
          rightSlot={
            <div className="flex flex-wrap gap-5 border-b border-[#20252D]">
              {PROJECT_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative pb-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#B7BEC9] hover:text-white'
                    }`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId="workUnderlineV3"
                        transition={{ duration: 0.25, ease: EASE_CALM }}
                        className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#D7263D]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Featured Dealership Case */}
        {featured && (
          <article
            onClick={() => setSelected(featured)}
            className="group cursor-pointer mb-10 rounded-[24px] bg-[#15191F] border border-[#20252D] hover:border-[#2E3540] transition-colors overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 aspect-[16/10] bg-[#0D1014] overflow-hidden">
              <img
                src={encodeURI(featured.image)}
                alt={featured.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>

            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4FA6C4]">
                Featured · {featured.category}
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F2F4F7] mt-2 leading-tight">
                {featured.title}
              </h3>
              <p className="text-[15px] text-[#B7BEC9] leading-relaxed mt-3">
                {featured.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4FA6C4] group-hover:gap-3 transition-all">
                View case <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        )}

        {/* Grid Cards */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {gridItems.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_CALM }}
                onClick={() => setSelected(project)}
                className="group cursor-pointer rounded-[20px] bg-[#15191F] border border-[#20252D] hover:border-[#2E3540] transition-colors overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#0D1014] overflow-hidden relative">
                  <img
                    src={encodeURI(project.image)}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="hidden sm:inline-flex absolute bottom-3 right-3 items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D1014]/90 text-white text-xs font-semibold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    View case <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4FA6C4]">
                    {project.category}
                  </p>
                  <h3 className="font-display font-bold text-[19px] text-[#F2F4F7] mt-1">
                    {project.title}
                  </h3>
                  <p className="text-[14px] text-[#B7BEC9] mt-1 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Light Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              transition={{ duration: 0.25, ease: EASE_CALM }}
              className="relative z-10 w-full max-w-3xl max-h-[88vh] rounded-[24px] bg-white text-[#0E1217] overflow-hidden flex flex-col"
              style={{ boxShadow: 'var(--shadow-float)' }}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white border border-[#E3E6EA] text-[#0E1217] hover:bg-[#F3F4F6] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>

              <div className="overflow-y-auto" data-lenis-prevent="true">
                <div className="aspect-[16/9] bg-[#F3F4F6] overflow-hidden">
                  <img
                    src={encodeURI(selected.image)}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6F8B]">
                      {selected.category} · {selected.year}
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0E1217] mt-1">
                      {selected.title}
                    </h3>
                    <p className="text-sm text-[#626B78] mt-1">{selected.client}</p>
                  </div>

                  <div className="space-y-3 text-[15px] text-[#353C47] leading-relaxed">
                    {selected.detailedDescription.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#0E1217]">
                    {selected.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#1F6F8B] shrink-0 mt-0.5" strokeWidth={2} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-[#E3E6EA]">
                    {selected.liveLink && (
                      <a
                        href={selected.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E3E6EA] hover:border-[#0E1217] text-[#0E1217] text-sm font-semibold transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                        Visit live site
                      </a>
                    )}
                    <PrimaryButton href="#contact" onClick={() => setSelected(null)} size="sm">
                      Build something similar
                    </PrimaryButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
