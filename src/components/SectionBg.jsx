import React from 'react';

/**
 * Renders a unique, subtle animated background layer per section
 * using strictly the brand palette (brand-950, brand-900, cream-50, white, amber-500).
 */
export function SectionBg({ variant }) {
  switch (variant) {
    case 'discover':
      // Drifting warm amber & indigo soft orbs on cream
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-drift-slow absolute -top-24 -left-24 h-80 w-80 rounded-full bg-amber-400/12 blur-3xl" />
          <div className="animate-drift-reverse absolute bottom-0 right-0 h-96 w-96 rounded-full bg-brand-900/[0.05] blur-3xl" />
        </div>
      );

    case 'how-it-works':
      // Panning fine dot matrix on white
      return (
        <div
          className="pointer-events-none absolute inset-0 animate-grid-pan opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1.25px, transparent 1.25px)',
            backgroundSize: '24px 24px',
          }}
          aria-hidden="true"
        />
      );

    case 'funded-startups':
      // Diagonal architectural stripes + drifting amber glow on cream
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, transparent, transparent 28px, rgba(15,8,56,0.03) 28px, rgba(15,8,56,0.03) 29px)',
            }}
          />
          <div className="animate-drift-slow absolute top-1/3 -right-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        </div>
      );

    case 'data-driven':
      // Pulsing concentric radar rings + panning dark grid on brand-950
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="animate-grid-pan absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="animate-pulse-ring absolute -left-24 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full border border-amber-400/20" />
          <div className="animate-pulse-ring absolute -left-10 top-1/2 -translate-y-1/2 h-[280px] w-[280px] rounded-full border border-white/15" />
        </div>
      );

    case 'at-a-glance':
      // Subtle horizontal ledger lines + corner amber glow
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.3]"
            style={{
              backgroundImage:
                'linear-gradient(to bottom, rgba(15,8,56,0.035) 1px, transparent 1px)',
              backgroundSize: '100% 36px',
            }}
          />
          <div className="animate-drift-reverse absolute -bottom-16 left-1/3 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
        </div>
      );

    case 'why-invest':
      // Light sweep beam + floating indigo/amber orbs on white
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-400/[0.06] to-transparent" />
          <div className="animate-drift-slow absolute -bottom-20 right-10 h-72 w-72 rounded-full bg-brand-900/[0.04] blur-3xl" />
        </div>
      );

    case 'ways-to-invest':
      // Vertical architectural columns + subtle bottom glow
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(15,8,56,0.03) 1px, transparent 1px)',
              backgroundSize: '80px 100%',
            }}
          />
          <div className="animate-drift-slow absolute top-0 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-amber-400/[0.08] blur-3xl" />
        </div>
      );

    case 'eligibility':
      // Crosshatch subtle blueprint + drifting orb on cream
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="animate-grid-pan absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(245,158,11,0.35) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="animate-drift-reverse absolute top-10 right-10 h-64 w-64 rounded-full bg-brand-900/[0.04] blur-3xl" />
        </div>
      );

    case 'founders':
      // Soft radial spotlight behind leadership cards
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-pulse-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-amber-400/[0.07] blur-3xl" />
        </div>
      );

    case 'testimonials':
      // Drifting dual orbs on white
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-drift-slow absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="animate-drift-reverse absolute bottom-0 left-10 h-72 w-72 rounded-full bg-brand-900/[0.04] blur-3xl" />
        </div>
      );

    case 'featured-in':
      // Horizontal shimmer sweep across press strip
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-sweep absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-amber-500/[0.07] to-transparent" />
        </div>
      );

    case 'blog':
      // Editorial vertical margin rules + soft corner glow
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-drift-reverse absolute -top-16 -left-16 h-72 w-72 rounded-full bg-amber-400/[0.08] blur-3xl" />
          <div className="animate-drift-slow absolute bottom-0 right-12 h-64 w-64 rounded-full bg-brand-900/[0.04] blur-3xl" />
        </div>
      );

    case 'insights':
      // Dark indigo animated sweep + glowing amber orb
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-400/[0.07] to-transparent" />
          <div className="animate-drift-slow absolute -right-16 -bottom-16 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />
        </div>
      );

    case 'risks':
      // Subtle amber warning pulse on cream
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-pulse-ring absolute right-1/4 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-amber-500/[0.09] blur-3xl" />
        </div>
      );

    case 'faq':
      // Clean panning micro-grid on white
      return (
        <div
          className="pointer-events-none absolute inset-0 animate-grid-pan opacity-[0.25]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15,8,56,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,8,56,0.03) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />
      );

    case 'for-founders':
      // Dark indigo concentric rings + drifting amber glow
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-drift-slow absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-amber-500/12 blur-3xl" />
          <div className="animate-pulse-ring absolute -right-24 -bottom-24 h-96 w-96 rounded-full border border-white/10" />
        </div>
      );

    case 'footer':
      // Deep indigo drifting aurora
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-drift-reverse absolute top-0 left-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="animate-drift-slow absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-amber-500/[0.08] blur-3xl" />
        </div>
      );

    default:
      return null;
  }
}
