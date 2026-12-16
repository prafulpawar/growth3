import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Layers } from 'lucide-react';
import { FUNDED_STARTUPS } from '../data/landingData';

export function FundedStartupsSection({ onOpenAuth }) {
  const [selectedIdx, setSelectedIdx] = useState(4); // IndusUno highlighted by default
  const active = FUNDED_STARTUPS[selectedIdx] || FUNDED_STARTUPS[0];

  return (
    <section id="funded-startups" className="bg-[#F7F7F7] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Brand Indigo & Lavender Showcase Card (#0E0049 -> #1E2077) */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0E0049] to-[#1E2077] p-6 sm:p-10 lg:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h2 className="font-sans text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Startups Funded on Growth91, Backed by Marquee Angels
              </h2>
              <p className="mt-3 text-sm text-amber-50/95">
                Every company is a live portfolio venture with a documented round and marquee
                co-investors.
              </p>

              <div className="mt-6 space-y-3.5 text-sm font-medium text-white">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <Layers className="h-4 w-4" />
                  </span>
                  <span>75+ vetted startups funded across Fintech, SaaS &amp; DeepTech</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <span>Full pitch deck, financials &amp; due-diligence report upfront</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                  <span>IndusUno raised a Series A in 2025 after its Growth91 round</span>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="rounded-xl bg-brand-950 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-brand-800 transition-colors cursor-pointer"
                >
                  View All 75+ Funded Startups
                </button>
              </div>
            </div>

            {/* Right Floating White Portfolio Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white p-6 text-brand-950 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="font-sans text-xl font-extrabold text-brand-950">
                      {active.name}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                      {active.meta}
                    </p>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    Funded Round
                  </span>
                </div>

                {/* Portfolio Switcher Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {FUNDED_STARTUPS.map((s, idx) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        selectedIdx === idx
                          ? 'bg-brand-950 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-amber-50'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">{active.summary}</p>
                <p className="mt-2 text-xs font-semibold text-brand-900">{active.angels}</p>
                {active.outcome && (
                  <p className="mt-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                    {active.outcome}
                  </p>
                )}

                {/* Mini Trajectory Chart */}
                <svg viewBox="0 0 300 72" className="mt-4 w-full h-16" aria-hidden="true">
                  <motion.path
                    key={active.name}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7 }}
                    d="M 8 58 L 65 44 L 125 50 L 185 28 L 245 32 L 292 10"
                    fill="none"
                    stroke="#FFA500"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-brand-950 hover:border-brand-950 cursor-pointer"
                  >
                    Case Study
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-white hover:bg-emerald-600 cursor-pointer"
                  >
                    Explore Deals
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
