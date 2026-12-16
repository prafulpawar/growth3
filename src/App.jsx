import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LocomotiveScroll from 'locomotive-scroll';

import { Navbar } from './components/Navbar';
import { Theme2Navbar } from './components/Theme2Navbar';
import { Hero } from './components/Hero';
import { DiscoverSection } from './components/DiscoverSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FundedStartupsSection } from './components/FundedStartupsSection';
import { DataDrivenSection } from './components/DataDrivenSection';
import { AtAGlanceSection } from './components/AtAGlanceSection';
import { WhyInvestSection } from './components/WhyInvestSection';
import { WaysToInvestSection } from './components/WaysToInvestSection';
import { WhoCanInvestSection } from './components/WhoCanInvestSection';
import { MeetFoundersSection } from './components/MeetFoundersSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AsFeaturedInSection } from './components/AsFeaturedInSection';
import { BlogSection } from './components/BlogSection';
import { InsightsSection } from './components/InsightsSection';
import { UnderstandRisksSection } from './components/UnderstandRisksSection';
import { FaqSection } from './components/FaqSection';
import { ForFoundersSection } from './components/ForFoundersSection';
import { CtaAndFooter } from './components/CtaAndFooter';

import { DealsPage } from './pages/DealsPage';
import { BuySellPage } from './pages/BuySellPage';
import { FoundersPage } from './pages/FoundersPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { FutureUnicornsPage } from './pages/FutureUnicornsPage';
import { Theme2Page } from './pages/Theme2Page';
import { Theme2Footer } from './components/Theme2Footer';
import { AuthPage } from './pages/AuthPage';

gsap.registerPlugin(ScrollTrigger);

const VALID_PAGES = new Set([
  'home',
  'deals',
  'buy-sell',
  'founders',
  'resources',
  'about',
  'blog',
  'future-unicorns',
  'theme2',
  'signin',
  'signup',
]);

function getInitialPage() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.has(path)) return path;
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const mainRef = useRef(null);
  const locoRef = useRef(null);

  const openAuth = (mode) => {
    navigate(mode === 'signup' ? 'signup' : 'signin');
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (VALID_PAGES.has(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Initialize Locomotive Scroll + GSAP ScrollTrigger animations on page render
  useEffect(() => {
    const loco = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.09,
        duration: 1.15,
        smoothWheel: true,
      },
    });
    locoRef.current = loco;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('main section');
      sections.forEach((sec) => {
        if (sec.id === 'home') return;
        gsap.fromTo(
          sec,
          { opacity: 0.75, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 86%',
              once: true,
            },
          }
        );

        const cards = sec.querySelectorAll('article');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sec,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }
      });

      gsap.utils.toArray('.gsap-float').forEach((el) => {
        gsap.to(el, {
          y: -10,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, mainRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      loco.destroy();
      locoRef.current = null;
    };
  }, [activePage]);

  const navigate = (pageId) => {
    setActivePage(pageId);
    window.history.replaceState(null, '', `#${pageId}`);
    if (locoRef.current?.scrollTo) {
      locoRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col overflow-x-hidden bg-white text-slate-900">
      {activePage === 'theme2' ? (
        <Theme2Navbar onNavigate={navigate} onOpenAuth={openAuth} />
      ) : (
        <Navbar activePage={activePage} onNavigate={navigate} onOpenAuth={openAuth} />
      )}

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <Hero onOpenAuth={openAuth} />
            <DiscoverSection />
            <HowItWorksSection />
            <FundedStartupsSection onOpenAuth={openAuth} />
            <DataDrivenSection />
            <AtAGlanceSection />
            <WhyInvestSection />
            <WaysToInvestSection />
            <WhoCanInvestSection />
            <MeetFoundersSection />
            <TestimonialsSection />
            <AsFeaturedInSection />
            <BlogSection />
            <InsightsSection />
            <UnderstandRisksSection />
            <FaqSection />
            <ForFoundersSection />
          </>
        )}
        {activePage === 'deals' && <DealsPage onOpenAuth={openAuth} />}
        {activePage === 'buy-sell' && <BuySellPage onOpenAuth={openAuth} />}
        {activePage === 'founders' && <FoundersPage onOpenAuth={openAuth} />}
        {activePage === 'resources' && <ResourcesPage onOpenAuth={openAuth} />}
        {activePage === 'about' && <AboutPage onOpenAuth={openAuth} />}
        {activePage === 'blog' && <BlogPage />}
        {activePage === 'future-unicorns' && <FutureUnicornsPage onOpenAuth={openAuth} />}
        {activePage === 'theme2' && <Theme2Page onOpenAuth={openAuth} />}
        {(activePage === 'signin' || activePage === 'signup') && (
          <AuthPage mode={activePage} onSwitchMode={openAuth} onNavigate={navigate} />
        )}
      </main>

      {activePage === 'theme2' ? (
        <Theme2Footer onOpenAuth={openAuth} onNavigate={navigate} />
      ) : (
        <CtaAndFooter onOpenAuth={openAuth} />
      )}
    </div>
  );
}
