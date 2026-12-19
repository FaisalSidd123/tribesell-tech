import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bell,
  CarFront,
  ChevronDown,
  FileText,
  Receipt,
  Users,
} from 'lucide-react';
import { LogoMark } from '../components/brand/LogoMark';
import { WhatsAppIcon } from '../components/ui/Buttons';
import { getWhatsAppUrl } from '../content/site';
import { smoothScrollTo, useReducedMotionPref } from '../animations/scrollHelpers';

const LINKS = [
  { id: 'system', label: 'Dealership System', href: '#system', hasMega: true },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'process', label: 'How it works', href: '#process' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const MEGA_FEATURES = [
  { title: 'Inventory', desc: 'Every car, price and status', icon: CarFront, href: '#system' },
  { title: 'Customers', desc: 'Every buyer and their vehicles', icon: Users, href: '#system' },
  { title: 'Documents', desc: 'Filed under the right customer', icon: FileText, href: '#system' },
  { title: 'Invoices', desc: 'One click, no manual effort', icon: Receipt, href: '#system' },
  { title: 'Reminders', desc: 'Sent automatically', icon: Bell, href: '#system' },
  { title: 'Sales reports', desc: 'Live by month and salesperson', icon: BarChart3, href: '#system' },
];

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-[#4FA6C4] focus-visible:outline-offset-2';

export default function Navbar() {
  const reduced = useReducedMotionPref();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [navTheme, setNavTheme] = useState('light'); // 'light' | 'dark'
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSystemExpanded, setMobileSystemExpanded] = useState(false);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });
  const [logoHover, setLogoHover] = useState(false);

  const lastScrollY = useRef(0);
  const closeTimerRef = useRef(null);
  const megaContainerRef = useRef(null);
  const megaPanelRef = useRef(null);
  const megaItemRefs = useRef([]);
  const megaTriggerRef = useRef(null);
  const ctaRef = useRef(null);

  const isDark = navTheme === 'dark' && !mobileOpen;
  const highlightId = hoveredId ?? activeSection;

  // Scroll state: shrink after 80px, hide scrolling down past hero, track 2px progress line
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
      setScrolled(y > 80);

      const heroEl = document.getElementById('top');
      const heroBottom = heroEl ? heroEl.offsetHeight * 0.85 : 640;

      if (!mobileOpen && !megaOpen && y > heroBottom && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= heroBottom) {
        setHidden(false);
      }

      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mobileOpen, megaOpen]);

  // Auto-switch light/dark glass over sections tagged with data-theme
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-theme]'));
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-theme');
            if (theme === 'dark' || theme === 'light') {
              setNavTheme(theme);
            }
          }
        });
      },
      {
        rootMargin: '-40px 0px -90% 0px',
        threshold: 0,
      }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // Scroll-spy for active link highlight
  useEffect(() => {
    const ids = LINKS.map((l) => l.id);
    const ratios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = null;
        let bestRatio = 0;
        ids.forEach((id) => {
          const r = ratios.get(id) || 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        });

        setActiveSection(bestRatio > 0 ? bestId : null);
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [mobileOpen]);

  // Close mega menu on Escape or outside click
  useEffect(() => {
    if (!megaOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        megaTriggerRef.current?.focus();
      }
    };
    const onClickOutside = (e) => {
      if (megaContainerRef.current && !megaContainerRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [megaOpen]);

  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  const openMega = useCallback(() => {
    clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  }, []);

  const scheduleCloseMega = useCallback(() => {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMegaOpen(false), 150);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMegaOpen(false);
    setMobileOpen(false);
    smoothScrollTo(href);
  };

  const handleMegaKeyDown = (e) => {
    if (!megaOpen) return;
    const focusables = megaPanelRef.current
      ? Array.from(megaPanelRef.current.querySelectorAll('a, button'))
      : [];
    if (!focusables.length) return;
    const currentIdx = focusables.indexOf(document.activeElement);

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      focusables[(currentIdx + 1) % focusables.length]?.focus();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      focusables[(currentIdx - 1 + focusables.length) % focusables.length]?.focus();
    } else if (e.key === 'Tab') {
      if (e.shiftKey && currentIdx === 0) {
        e.preventDefault();
        focusables[focusables.length - 1]?.focus();
      } else if (!e.shiftKey && currentIdx === focusables.length - 1) {
        e.preventDefault();
        focusables[0]?.focus();
      }
    }
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMegaOpen(true);
      requestAnimationFrame(() => megaItemRefs.current[0]?.focus());
    } else if (e.key === ' ') {
      e.preventDefault();
      setMegaOpen((p) => !p);
    }
  };

  const handleCtaMove = (e) => {
    if (reduced || !ctaRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ctaRef.current.getBoundingClientRect();
    setCtaOffset({
      x: ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 6,
      y: ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6,
    });
  };

  return (
    <>
      <motion.div
        ref={megaContainerRef}
        initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: hidden ? '-120%' : 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                opacity: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              }
        }
        className="fixed left-1/2 -translate-x-1/2 z-50"
        style={{
          top: scrolled ? '10px' : '16px',
          width: scrolled
            ? 'min(1200px, calc(100% - 32px))'
            : 'min(1240px, calc(100% - 32px))',
          transition: reduced
            ? 'none'
            : 'top 0.3s cubic-bezier(0.22, 1, 0.36, 1), width 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <nav
          aria-label="Main"
          className={`relative w-full rounded-full flex items-center justify-between gap-2 pl-5 pr-2 ${
            isDark ? 'nav-glass-dark' : 'nav-glass-light'
          } ${scrolled ? 'h-[56px]' : 'h-[56px] lg:h-[64px]'}`}
          style={{
            transition: reduced
              ? 'none'
              : 'background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, height 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Clipped 2px bottom scroll progress line */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
          >
            <div
              className="absolute left-0 bottom-0 h-[2px] bg-[#D7263D]"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* Left: Official LogoMark (target anchor for intro hand-off) */}
          <a
            href="#top"
            onClick={(e) => handleNav(e, '#top')}
            onMouseEnter={() => setLogoHover(true)}
            onMouseLeave={() => setLogoHover(false)}
            aria-label="TribeSell Tech home"
            className={`relative z-10 shrink-0 inline-flex items-center gap-[10px] rounded-full py-1 pr-1 ${FOCUS_RING}`}
          >
            <span
              id="nav-logo-target"
              className="inline-flex shrink-0"
              style={{
                transform: logoHover && !reduced ? 'scale(1.06) rotate(-4deg)' : 'scale(1)',
                transition: reduced ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <LogoMark width={28} />
            </span>
            <span
              className={`font-wordmark font-bold text-[17px] lg:text-[19px] tracking-[-0.015em] leading-none whitespace-nowrap translate-y-[1px] transition-colors duration-350 ${
                isDark ? 'text-white' : 'text-[#0E1217]'
              }`}
            >
              TribeSell <span className="text-[#D7263D]">Tech</span>
            </span>
          </a>

          {/* Centre: Inner Pill Track */}
          <div
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex relative z-10 items-center gap-0.5 p-1 rounded-full transition-colors duration-350"
            style={{
              backgroundColor: isDark
                ? 'rgba(255, 255, 255, 0.06)'
                : 'rgba(14, 18, 23, 0.04)',
            }}
          >
            {LINKS.map((link, idx) => {
              const isHighlighted = highlightId === link.id;
              const linkTextClass = isHighlighted
                ? isDark
                  ? 'text-[#0E1217]'
                  : 'text-white'
                : isDark
                ? 'text-[#C9D0DA] hover:text-white'
                : 'text-[#353C47] hover:text-[#0E1217]';

              return (
                <motion.div
                  key={link.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={
                    reduced ? { duration: 0 } : { duration: 0.35, delay: 0.16 + idx * 0.04 }
                  }
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredId(link.id);
                    if (link.hasMega) openMega();
                    else if (megaOpen) scheduleCloseMega();
                  }}
                  onMouseLeave={() => {
                    if (link.hasMega) scheduleCloseMega();
                  }}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId={reduced ? undefined : 'navGlassPill'}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 400, damping: 32 }
                      }
                      className={`absolute inset-0 rounded-full pointer-events-none transition-colors duration-350 ${
                        isDark ? 'bg-white' : 'bg-[#0E1217]'
                      }`}
                    />
                  )}

                  {link.hasMega ? (
                    <button
                      ref={megaTriggerRef}
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="dealership-mega-menu"
                      onClick={() => setMegaOpen((p) => !p)}
                      onKeyDown={handleTriggerKeyDown}
                      className={`relative z-10 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[14.5px] font-medium whitespace-nowrap cursor-pointer transition-colors duration-250 ${FOCUS_RING} ${linkTextClass}`}
                    >
                      <span
                        className="w-[6px] h-[6px] rounded-full bg-[#D7263D] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className={`relative z-10 inline-flex items-center px-4 py-2 rounded-full text-[14.5px] font-medium whitespace-nowrap transition-colors duration-250 ${FOCUS_RING} ${linkTextClass}`}
                    >
                      {link.label}
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right: WhatsApp Icon + Solid Red CTA */}
          <div className="hidden lg:flex relative z-10 items-center gap-2 shrink-0">
            <div className="relative group/wa">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${FOCUS_RING}`}
                style={{ backgroundColor: 'rgba(37, 211, 102, 0.12)' }}
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#1DA851]" />
              </a>
              <span
                role="tooltip"
                className="pointer-events-none absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-[#0E1217] text-white text-[12px] font-medium whitespace-nowrap opacity-0 translate-y-1 group-hover/wa:opacity-100 group-hover/wa:translate-y-0 transition-all duration-150"
              >
                Chat on WhatsApp
              </span>
            </div>

            <a
              ref={ctaRef}
              href="#contact"
              onClick={(e) => handleNav(e, '#contact')}
              onMouseMove={handleCtaMove}
              onMouseLeave={() => setCtaOffset({ x: 0, y: 0 })}
              style={{
                transform: reduced
                  ? 'none'
                  : `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
                transition: reduced
                  ? 'none'
                  : 'background-color 0.2s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`group/cta inline-flex items-center gap-2.5 h-[44px] pl-[18px] pr-[10px] rounded-full bg-[#D7263D] hover:bg-[#BC1E33] text-white text-[14.5px] font-semibold whitespace-nowrap ${FOCUS_RING}`}
            >
              <span>Book a free demo</span>
              <span
                className={`w-6 h-6 rounded-full bg-white text-[#D7263D] flex items-center justify-center shrink-0 ${
                  reduced ? '' : 'transition-transform duration-200 group-hover/cta:translate-x-[3px]'
                }`}
              >
                <ArrowRight
                  className={`w-3.5 h-3.5 ${
                    reduced ? '' : 'transition-transform duration-200 group-hover/cta:-rotate-45'
                  }`}
                  strokeWidth={2.25}
                />
              </span>
            </a>
          </div>

          {/* Mobile Controls (<1024px) */}
          <div className="flex lg:hidden relative z-10 items-center gap-2 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNav(e, '#contact')}
              className={`inline-flex items-center justify-center h-9 px-3.5 rounded-full bg-[#D7263D] hover:bg-[#BC1E33] text-white text-[13px] font-semibold whitespace-nowrap transition-colors ${FOCUS_RING}`}
            >
              Free demo
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className={`w-10 h-10 rounded-full flex flex-col items-center justify-center gap-[5px] cursor-pointer transition-colors ${FOCUS_RING}`}
              style={{
                backgroundColor: isDark
                  ? 'rgba(255, 255, 255, 0.08)'
                  : 'rgba(14, 18, 23, 0.06)',
              }}
            >
              <span
                className={`w-[18px] h-[1.5px] rounded-full transition-all duration-250 ${
                  isDark ? 'bg-white' : 'bg-[#0E1217]'
                } ${mobileOpen ? 'translate-y-[3.25px] rotate-45' : ''}`}
              />
              <span
                className={`w-[18px] h-[1.5px] rounded-full transition-all duration-250 ${
                  isDark ? 'bg-white' : 'bg-[#0E1217]'
                } ${mobileOpen ? '-translate-y-[3.25px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </nav>

        {/* Desktop Light Glass Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              ref={megaPanelRef}
              id="dealership-mega-menu"
              role="region"
              aria-label="Dealership System features"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              onKeyDown={handleMegaKeyDown}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: reduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:grid grid-cols-12 gap-4 absolute left-1/2 -translate-x-1/2 top-[calc(100%+12px)] w-[720px] max-w-[calc(100vw-32px)] nav-mega-glass rounded-[24px] p-4"
            >
              <div className="col-span-7 grid grid-cols-2 gap-1.5">
                {MEGA_FEATURES.map((feat, i) => {
                  const Icon = feat.icon;
                  return (
                    <a
                      key={feat.title}
                      ref={(el) => {
                        megaItemRefs.current[i] = el;
                      }}
                      href={feat.href}
                      onClick={(e) => handleNav(e, feat.href)}
                      className={`group/item flex items-start gap-3 p-3 rounded-[16px] hover:bg-[#F3F4F6] transition-colors ${FOCUS_RING}`}
                    >
                      <span className="w-9 h-9 rounded-[10px] bg-[#F3F4F6] group-hover/item:bg-white flex items-center justify-center shrink-0 transition-colors">
                        <Icon
                          className="w-[18px] h-[18px] text-[#0E1217] group-hover/item:text-[#1F6F8B] transition-colors"
                          strokeWidth={1.65}
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold text-[#0E1217] leading-tight">
                          {feat.title}
                        </span>
                        <span className="block text-[13px] text-[#626B78] leading-snug mt-0.5">
                          {feat.desc}
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="col-span-5 rounded-[18px] bg-[#15191F] p-4 flex flex-col justify-between text-white">
                <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0D1014] aspect-[16/10]">
                  <img
                    src="/CMS.png"
                    alt="TribeSell Tech dealership system preview"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-4">
                  <p className="text-[14px] font-semibold text-white leading-snug">
                    See it with your own process
                  </p>
                  <a
                    href="#contact"
                    onClick={(e) => handleNav(e, '#contact')}
                    className={`mt-3 inline-flex items-center justify-center gap-1.5 w-full h-10 rounded-full bg-[#D7263D] hover:bg-[#BC1E33] text-white text-[13.5px] font-semibold transition-colors ${FOCUS_RING}`}
                  >
                    <span>Book a free demo</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Light Glass Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="lg:hidden fixed inset-0 z-40 nav-mobile-glass text-[#0E1217] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile menu" className="flex flex-col">
              {LINKS.map((link, idx) => (
                <motion.div
                  key={link.id}
                  initial={reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: idx * 0.05 }
                  }
                  className="border-b border-[#0E1217]/10"
                >
                  {link.hasMega ? (
                    <div>
                      <button
                        type="button"
                        aria-expanded={mobileSystemExpanded}
                        onClick={() => setMobileSystemExpanded((p) => !p)}
                        className={`w-full py-4 flex items-center justify-between text-left font-display font-bold text-[28px] sm:text-[32px] leading-tight text-[#0E1217] cursor-pointer ${FOCUS_RING}`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-[#D7263D]" />
                          {link.label}
                        </span>
                        <ChevronDown
                          className={`w-6 h-6 text-[#626B78] transition-transform duration-200 ${
                            mobileSystemExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileSystemExpanded && (
                          <motion.div
                            initial={reduced ? { height: 'auto' } : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduced ? { height: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: reduced ? 0 : 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-4">
                              {MEGA_FEATURES.map((feat) => {
                                const Icon = feat.icon;
                                return (
                                  <a
                                    key={feat.title}
                                    href={feat.href}
                                    onClick={(e) => handleNav(e, feat.href)}
                                    className={`flex items-center gap-3 p-2.5 rounded-xl bg-white/80 border border-[#E3E6EA] ${FOCUS_RING}`}
                                  >
                                    <Icon className="w-4 h-4 text-[#1F6F8B] shrink-0" strokeWidth={1.75} />
                                    <span>
                                      <span className="block text-sm font-semibold text-[#0E1217]">
                                        {feat.title}
                                      </span>
                                      <span className="block text-xs text-[#626B78]">
                                        {feat.desc}
                                      </span>
                                    </span>
                                  </a>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className={`block py-4 font-display font-bold text-[28px] sm:text-[32px] leading-tight text-[#0E1217] hover:text-[#1F6F8B] transition-colors ${FOCUS_RING}`}
                    >
                      {link.label}
                    </a>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-8">
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className={`w-full min-h-[52px] rounded-full bg-[#D7263D] hover:bg-[#BC1E33] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors ${FOCUS_RING}`}
              >
                <span>Book a free demo</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full min-h-[52px] rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors ${FOCUS_RING}`}
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
