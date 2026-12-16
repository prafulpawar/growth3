import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS } from '../data/landingData';
import { BrandLogo } from './BrandLogo';

export function Navbar({ activePage, onNavigate, onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDarkNav = activePage === 'home' && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isDarkNav
          ? 'bg-gradient-to-r from-[#0E0049] to-[#1E2077] text-white'
          : 'bg-white/95 backdrop-blur-md text-brand-950 shadow-md border-b border-slate-200/80'
      }`}
    >
      {/* Top Utility Bar */}
      <div
        className={`hidden sm:block border-b transition-colors duration-300 ${
          isDarkNav
            ? 'border-white/10 bg-[#08002E]/60 text-indigo-200/90'
            : 'border-slate-100 bg-[#FAFBFD] text-slate-500'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <p>
            SEBI-Registered AIF &amp; Deal-Specific SPVs —{' '}
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className="font-semibold text-[#FFA500] hover:underline cursor-pointer"
            >
              know more
            </button>
          </p>
          <div
            className={`flex items-center gap-5 font-medium ${
              isDarkNav ? 'text-indigo-100/80' : 'text-slate-600'
            }`}
          >
            <button
              type="button"
              onClick={() => onNavigate('founders')}
              className={`transition-colors cursor-pointer ${
                isDarkNav ? 'hover:text-white' : 'hover:text-brand-950'
              }`}
            >
              Raise Capital
            </button>
            <button
              type="button"
              onClick={() => onNavigate('buy-sell')}
              className={`transition-colors cursor-pointer ${
                isDarkNav ? 'hover:text-white' : 'hover:text-brand-950'
              }`}
            >
              Buy/Sell Liquidity
            </button>
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className={`transition-colors cursor-pointer ${
                isDarkNav ? 'hover:text-white' : 'hover:text-brand-950'
              }`}
            >
              Support
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo
          variant={isDarkNav ? 'white' : 'color'}
          onClick={() => onNavigate('home')}
        />

        {/* Desktop Nav (unclickable across all devices) */}
        <nav
          className="hidden xl:flex items-center gap-6 pointer-events-none select-none"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <span
                key={item.id}
                aria-disabled="true"
                className={`relative inline-flex items-center gap-1.5 py-1 text-[13px] transition-colors duration-300 ${
                  isActive
                    ? 'text-[#FFA500] font-semibold'
                    : isDarkNav
                    ? 'text-white/90 font-medium'
                    : 'text-slate-700 font-medium'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute -top-3 left-0 right-0 h-[3px] rounded-full bg-[#FFA500]"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded bg-[#FFA500] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-950">
                    {item.badge}
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden xl:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('theme2')}
            className={`rounded-lg border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
              isDarkNav
                ? 'border-white/20 bg-white/10 text-white hover:border-[#FFA500]'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#FFA500] hover:text-brand-950'
            }`}
          >
            Theme 2
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className={`rounded-lg border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
              isDarkNav
                ? 'border-white/25 bg-transparent text-white hover:border-white'
                : 'border-slate-300 bg-white text-brand-950 hover:border-brand-950'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="rounded-lg bg-[#FFA500] hover:bg-amber-400 px-4 py-2 text-xs font-bold text-[#0E0049] shadow-sm transition-colors cursor-pointer"
          >
            Get Started
          </button>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`xl:hidden inline-flex items-center justify-center rounded-lg p-2 transition-colors ${
            isDarkNav
              ? 'text-white hover:bg-white/10'
              : 'text-brand-950 hover:bg-slate-100'
          }`}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden overflow-hidden bg-white border-b border-slate-200 shadow-xl text-brand-950"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-1 sm:px-6">
              {NAV_LINKS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <span
                    key={item.id}
                    aria-disabled="true"
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium pointer-events-none select-none ${
                      isActive
                        ? 'bg-[#F0EDFF] text-[#FFA500] font-semibold'
                        : 'text-slate-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="rounded bg-[#FFA500] px-2 py-0.5 text-[10px] font-bold uppercase text-[#0E0049]">
                        {item.badge}
                      </span>
                    )}
                  </span>
                );
              })}
              <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate('theme2');
                  }}
                  className="w-full sm:w-auto rounded-lg border border-[#FFA500] bg-amber-50 px-4 py-2.5 text-sm font-bold text-brand-950"
                >
                  Switch to Theme 2
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signin');
                  }}
                  className="w-full sm:w-1/2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-brand-950"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFA500] px-4 py-2.5 text-sm font-bold text-[#0E0049]"
                >
                  Get Started <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
