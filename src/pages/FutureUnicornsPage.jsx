import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { UNICORN_SPOTLIGHT, UNICORN_KEY_FEATURES } from '../data/pagesData';
import { AnimatedEyebrow } from '../components/AnimatedEyebrow';
import { SectionBg } from '../components/SectionBg';
import { AnimatedVisual } from '../components/AnimatedVisual';

export function FutureUnicornsPage({ onOpenAuth }) {
  const [showAll, setShowAll] = useState(false);
  const visibleStartups = showAll ? UNICORN_SPOTLIGHT : UNICORN_SPOTLIGHT.slice(0, 4);

  return (
    <div>
      {/* Deep Navy Blue Future Unicorns Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-16 sm:pt-36 sm:pb-20 text-white">
        <SectionBg variant="for-founders" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedEyebrow text="EMERGING VENTURES" dark />
              <h1 className="mt-3 font-sans text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
                Future <span className="text-amber-400">Unicorns</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-indigo-100/85 sm:text-lg">
                Connecting innovative startups with visionary investors on the Growth91 platform.
              </p>
              <div className="mt-8">
                <a
                  href="#unicorn-spotlight"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-bold text-brand-950 hover:bg-amber-400 transition-colors"
                >
                  Explore Investments
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AnimatedVisual variant="unicorns" />
            </div>
          </div>
        </div>
      </section>

      {/* Unicorn Spotlight */}
      <section
        id="unicorn-spotlight"
        className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 border-b border-slate-200/70"
      >
        <SectionBg variant="funded-startups" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AnimatedEyebrow text="CURATED DISCOVERY" centered />
            <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              Unicorn Spotlight
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleStartups.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-950 font-sans text-xs font-bold text-amber-400">
                    {item.name.slice(0, 2).toUpperCase()}
                  </div>
                  <h3 className="mt-4 font-sans text-base font-bold text-brand-950">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-950 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-amber-500 hover:text-brand-950 transition-colors cursor-pointer"
                  >
                    View More <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <span className="text-[10px] text-slate-400">{item.updated}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((p) => !p)}
              className="rounded-xl bg-brand-950 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-500 hover:text-brand-950 transition-colors cursor-pointer"
            >
              {showAll ? 'Show Less' : 'Explore all'}
            </button>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <SectionBg variant="how-it-works" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AnimatedEyebrow text="PLATFORM CAPABILITIES" centered />
            <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              Key Features
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {UNICORN_KEY_FEATURES.map((feat) => (
              <div
                key={feat.step}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-cream-50/50 p-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-950 text-xs font-bold text-amber-400">
                  {feat.step}
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold text-brand-950">{feat.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
