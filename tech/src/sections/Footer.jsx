import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { LogoWordmark } from '../components/brand/LogoMark';
import { WhatsAppIcon } from '../components/ui/Buttons';
import { SITE, getWhatsAppUrl } from '../content/site';
import { smoothScrollTo, useReducedMotionPref } from '../animations/scrollHelpers';
import { EASE_CALM } from '../animations/variants';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Dealership System', href: '#system' },
      { label: 'Dealer Websites', href: '#dealer-websites' },
      { label: 'Free Demo', href: '#contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Web', href: '#services' },
      { label: 'Mobile', href: '#services' },
      { label: 'Design', href: '#services' },
      { label: 'Marketing', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Process', href: '#process' },
      { label: 'Contact', href: '#contact' },
    ],
  },
];

function FooterSignature({ reduced }) {
  const sigRef = useRef(null);
  const inView = useInView(sigRef, { once: true, amount: 0.25 });
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = sigRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const active = reduced || inView;

  return (
    <div
      ref={sigRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="relative pt-16 pb-12 select-none"
    >
      {/* Main Signature */}
      <div className="font-display font-black leading-[1.08] tracking-[-0.04em] flex flex-col md:flex-row md:items-baseline md:justify-between md:whitespace-nowrap gap-y-2 md:gap-x-[0.22em] text-left md:text-center text-[clamp(44px,6.9vw,96px)] pb-3">
        {/* Part 1: "Your Dealership." outline + left-to-right fill sweep to #2B313A */}
        <motion.span
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: EASE_CALM }}
          className="relative inline-block pb-[0.12em] -mb-[0.12em]"
        >
          {/* Base outline stroke */}
          <span
            style={{
              color: 'transparent',
              WebkitTextStroke: '1.5px rgba(255,255,255,0.28)',
            }}
          >
            Your Dealership.
          </span>

          {/* Fill sweep layer (#2B313A filling left -> right) */}
          <motion.span
            aria-hidden="true"
            initial={{ clipPath: reduced ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
            animate={{
              clipPath: active ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
            }}
            transition={{
              duration: reduced ? 0 : 0.9,
              ease: EASE_CALM,
              delay: reduced ? 0 : 0.5,
            }}
            className="absolute inset-0 pointer-events-none pb-[0.12em] -mb-[0.12em]"
            style={{
              color: '#2B313A',
              WebkitTextStroke: '1.5px rgba(255,255,255,0.24)',
            }}
          >
            Your Dealership.
          </motion.span>
        </motion.span>

        {/* Part 2: "Simplified." solid white rising from mask + crisp 7px red SVG underline */}
        <span className="relative inline-block self-start md:self-auto pb-[0.18em]">
          <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              initial={reduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
              animate={{ y: active ? 0 : '105%', opacity: active ? 1 : 0 }}
              transition={{
                duration: reduced ? 0 : 0.6,
                ease: EASE_CALM,
                delay: reduced ? 0 : 1.0,
              }}
              className="block text-white"
            >
              Simplified.
            </motion.span>
          </span>

          <svg
            viewBox="0 0 320 22"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute left-[-1%] right-[-1%] bottom-0 w-[102%] h-[14px] md:h-[16px] pointer-events-none"
          >
            <motion.path
              d="M4 15 C 86 6, 224 5, 316 13"
              fill="none"
              stroke="#D7263D"
              strokeWidth="7"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: active ? 1 : 0 }}
              transition={{
                duration: reduced ? 0 : 0.7,
                ease: EASE_CALM,
                delay: reduced ? 0 : 1.5,
              }}
            />
          </svg>
        </span>
      </div>

      {/* Desktop Hover Spotlight Layer (brightens letters under cursor) */}
      {!reduced && (
        <div
          aria-hidden="true"
          className="hidden md:flex font-display font-black leading-[1.08] tracking-[-0.04em] items-baseline justify-between whitespace-nowrap gap-x-[0.22em] text-[clamp(44px,6.9vw,96px)] absolute inset-x-0 top-16 pointer-events-none pb-3 transition-opacity duration-200"
          style={{
            opacity: spot.active ? 1 : 0,
            color: 'rgba(255,255,255,0.75)',
            WebkitMaskImage: `radial-gradient(220px circle at ${spot.x}px ${spot.y - 64}px, #000 0%, transparent 100%)`,
            maskImage: `radial-gradient(220px circle at ${spot.x}px ${spot.y - 64}px, #000 0%, transparent 100%)`,
          }}
        >
          <span>Your Dealership.</span>
          <span className="pb-[0.18em]">Simplified.</span>
        </div>
      )}
    </div>
  );
}

export default function Footer() {
  const reduced = useReducedMotionPref();

  const handleLink = (e, href) => {
    e.preventDefault();
    smoothScrollTo(href);
  };

  return (
    <footer className="bg-[#08090B] text-white pt-16 md:pt-20 overflow-hidden border-t border-white/6">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" onClick={(e) => handleLink(e, '#top')}>
              <LogoWordmark theme="dark" iconWidth={28} fontSize={22} showTag />
            </a>
            <p className="text-sm text-white/60 max-w-xs leading-relaxed">
              {SITE.description}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-6">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLink(e, link.href)}
                        className="text-sm text-white/65 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-5">
            <div className="flex items-center gap-3">
              <a
                href={SITE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TribeSell Tech on Facebook"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TribeSell Tech on Instagram"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp TribeSell Tech"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
            <a href={SITE.url} className="text-sm font-semibold text-white/85 hover:text-white">
              {SITE.domain}
            </a>
          </div>
        </div>

        {/* Signature ABOVE Copyright */}
        <FooterSignature reduced={reduced} />

        {/* Thin Divider + Copyright Row */}
        <div className="border-t border-white/10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] font-sans text-[#8A93A0] pb-20 md:pb-5">
          <p>&copy; 2026 {SITE.name}. All rights reserved.</p>
          <a href={SITE.url} className="hover:text-white transition-colors">
            {SITE.domain}
          </a>
        </div>
      </div>
    </footer>
  );
}
