import React from 'react';
import { FEATURED_IN } from '../data/landingData';

const NEWS_TILES = [
  {
    pub: 'Inc42',
    bg: 'bg-brand-950 text-white',
    headline: 'How Growth91 is structuring SPV-based angel co-investing for Indian founders.',
  },
  {
    pub: 'YourStory',
    bg: 'bg-cream-50 text-brand-950 border-b border-slate-200',
    headline: 'Growth Sense Venture Fund closes ₹100 Cr SEBI-registered early-stage fund.',
  },
  {
    pub: 'Economic Times',
    bg: 'bg-brand-900 text-amber-400',
    headline: '75+ startups funded since 2022 with 22-parameter institutional due diligence.',
  },
  {
    pub: 'Startup Story',
    bg: 'bg-amber-500 text-brand-950',
    headline: 'Bringing Buy/Sell secondary liquidity to early-stage private startup investors.',
  },
];

export function AsFeaturedInSection() {
  return (
    <section id="featured-in" className="bg-white py-16 sm:py-20 border-t border-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Screenshot 10 (Ventura in the News) inspired layout */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-sans text-3xl font-extrabold text-brand-950 sm:text-4xl">
            Growth91 in the <span className="text-amber-500">News</span>
          </h2>
          <a href="#blog" className="text-xs font-bold text-amber-600 hover:underline">
            Visit Media Centre ›
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NEWS_TILES.map((item, idx) => (
            <article
              key={item.pub}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all hover:shadow-md"
            >
              <div className={`flex h-28 items-center justify-center p-4 ${item.bg}`}>
                <span className="font-editorial text-2xl font-bold tracking-tight">
                  {FEATURED_IN[idx] || item.pub}
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold leading-relaxed text-slate-700">
                  {item.headline}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
