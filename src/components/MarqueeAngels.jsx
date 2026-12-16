import React from 'react';
import { MARQUEE_STARTUPS } from '../data/landingData';

function StartupBadge({ startup }) {
  return (
    <div className="mx-3 flex min-w-[210px] sm:min-w-[230px] items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-xs transition-all hover:border-indigo-200 hover:shadow-md">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${startup.accent} font-display text-sm font-extrabold text-white shadow-sm`}
      >
        {startup.name.slice(0, 2).toUpperCase()}
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-base font-extrabold tracking-tight text-slate-900">
          {startup.name}
        </p>
        <p className="truncate text-xs font-medium text-slate-500">{startup.tagline}</p>
      </div>
    </div>
  );
}

export function MarqueeAngels() {
  const duplicated = [...MARQUEE_STARTUPS, ...MARQUEE_STARTUPS];

  return (
    <section id="marquee" className="border-y border-slate-100 bg-slate-50/60 py-14 sm:py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-amber-500" />
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl">
          Startups liked by Marquee Angels
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          High-conviction ventures backed by India’s leading operators and angel syndicates
        </p>
      </div>

      {/* Infinite Smooth Marquee */}
      <div className="relative mt-9">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-slate-50 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-slate-50 to-transparent"
          aria-hidden="true"
        />

        <div className="animate-marquee py-2">
          {duplicated.map((startup, idx) => (
            <StartupBadge key={`${startup.name}-${idx}`} startup={startup} />
          ))}
        </div>
      </div>
    </section>
  );
}
