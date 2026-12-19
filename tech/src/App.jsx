import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { WhatsAppFloat } from './components/ui/WhatsAppFloat';
import { StickyMobileCTA } from './components/ui/StickyMobileCTA';

import Intro from './sections/Intro';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import StatsMarqueeStrip from './sections/StatsMarqueeStrip';
import PainPoints from './sections/PainPoints';
import CinematicScene from './sections/CinematicScene';
import FlagshipSystem from './sections/FlagshipSystem';
import AutomationFlow from './sections/AutomationFlow';
import SimplifiedPromise from './sections/SimplifiedPromise';
import DealerWebsites from './sections/DealerWebsites';
import ServicesBento from './sections/ServicesBento';
import ProcessRoad from './sections/ProcessRoad';
import Portfolio from './sections/Portfolio';
import DemoOffer from './sections/DemoOffer';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { useReducedMotionPref } from './animations/scrollHelpers';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      delete window.__lenis;
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [reduced]);

  return (
    <div className="min-h-screen w-full bg-[#F3F4F6] text-[#0E1217] relative overflow-x-clip">
      <Intro />
      <Navbar />

      <main>
        <div data-theme="light">
          <Hero />
        </div>
        <div data-theme="dark">
          <StatsMarqueeStrip />
        </div>
        <div data-theme="light">
          <PainPoints />
        </div>
        <div data-theme="dark">
          <CinematicScene />
        </div>
        <div data-theme="light">
          <FlagshipSystem />
        </div>
        <div data-theme="dark">
          <AutomationFlow />
        </div>
        <SimplifiedPromise />
        <div data-theme="light">
          <DealerWebsites />
        </div>
        <div data-theme="dark">
          <ServicesBento />
        </div>
        <div data-theme="light">
          <ProcessRoad />
        </div>
        <div data-theme="dark">
          <Portfolio />
        </div>
        <div data-theme="light">
          <DemoOffer />
          <FAQ />
        </div>
        <div data-theme="dark">
          <Contact />
        </div>
      </main>

      <div data-theme="dark">
        <Footer />
      </div>
      <WhatsAppFloat />
      <StickyMobileCTA />
    </div>
  );
}
