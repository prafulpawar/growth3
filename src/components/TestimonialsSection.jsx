import React, { useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/landingData';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';

export function TestimonialsSection() {
  const [selected, setSelected] = useState(0);
  const active = TESTIMONIALS[selected];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 border-t border-slate-100"
    >
      <SectionBg variant="testimonials" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <AnimatedEyebrow text="INVESTOR VOICES" />
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
              What Our Investors Say About Growth91
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600">
            Verified investors sharing their experience with deal diligence, documentation, and
            portfolio updates.
          </p>
        </div>

        {/* Asymmetric Spotlight + Selector List */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Featured Quote Spotlight */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-brand-950 p-7 sm:p-9 text-white shadow-lg">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, sIdx) => (
                    <Star key={sIdx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="h-7 w-7 text-amber-400/40" />
              </div>

              <blockquote className="mt-6 font-editorial text-xl leading-relaxed text-white sm:text-2xl">
                “{active.quote}”
              </blockquote>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 font-sans text-xs font-bold text-brand-950">
                  {active.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{active.name}</p>
                  <p className="text-xs text-indigo-200/80">
                    {active.role} · {active.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
                  {active.context}
                </span>
                <a
                  href={active.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${active.name} LinkedIn`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white hover:bg-amber-500 hover:text-brand-950 transition-colors"
                >
                  in
                </a>
              </div>
            </div>
          </div>

          {/* Right Investor Selector Stack */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = selected === idx;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`w-full text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-amber-400 bg-cream-50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isSelected
                            ? 'bg-brand-950 text-amber-400'
                            : 'bg-cream-100 text-brand-950'
                        }`}
                      >
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-brand-950">{item.name}</p>
                        <p className="truncate text-xs text-slate-600">
                          {item.role}, {item.company}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold text-amber-600">
                      {isSelected ? 'Viewing' : 'Read →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
