import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const THEME2_NAV = [
  { label: 'Overview', href: '#home' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Portfolio', href: '#funded-startups' },
  { label: 'Compare', href: '#ways-to-invest' },
  { label: 'Founders', href: '#founders' },
  { label: 'FAQ', href: '#faq' },
];

export function Theme2Navbar({ onNavigate, onOpenAuth }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-950 text-white">
      {/* Editorial Top Bar */}
      <div className="border-b border-white/10 bg-brand-900/90 px-4 py-1.5 text-center text-[11px] font-medium text-indigo-200">
        SEBI-Registered AIF &amp; Deal-Specific SPVs · 75+ Startups Funded · 2,000+ Registered
        Investors
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo textClassName="text-white" onClick={() => onNavigate('theme2')} />

        <nav className="hidden lg:flex items-center gap-7 pointer-events-none select-none" aria-label="Theme 2 navigation">
          {THEME2_NAV.map((item) => (
            <span
              key={item.label}
              aria-disabled="true"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-100/85"
            >
              {item.label}
            </span>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="rounded border border-white/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-100 hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
          >
            Theme 1
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="text-xs font-bold uppercase tracking-wider text-white hover:text-amber-400 cursor-pointer px-2"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-brand-950 hover:bg-amber-400 transition-colors cursor-pointer"
          >
            Get Started
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label="Toggle Theme 2 menu"
          className="lg:hidden rounded-md p-2 text-white hover:bg-white/10"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-brand-900 px-4 py-4 space-y-2">
          {THEME2_NAV.map((item) => (
            <span
              key={item.label}
              aria-disabled="true"
              className="block rounded px-3 py-2 text-xs font-semibold uppercase tracking-wider text-indigo-100 pointer-events-none select-none"
            >
              {item.label}
            </span>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('home');
              }}
              className="rounded border border-white/25 px-3 py-2 text-xs font-bold text-white"
            >
              Switch to Theme 1
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('signup');
              }}
              className="flex-1 rounded bg-amber-500 px-4 py-2 text-xs font-bold text-brand-950"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
