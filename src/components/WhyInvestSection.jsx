import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Filter, Scale } from 'lucide-react';
import { WHY_INVEST_CARDS } from '../data/landingData';

const ICONS = { Eye, Filter, Scale };

const SCENARIO_TABS = [
  {
    id: 'spv',
    tab: 'Deal-Specific SPV',
    eyebrow: 'DIRECT CO-INVESTMENT',
    title: 'Invest in individual vetted rounds.',
    body: 'Review the full pitch deck, financials, cap table, and 22-parameter diligence report before committing to any startup.',
  },
  {
    id: 'aif',
    tab: 'SEBI Venture Fund',
    eyebrow: 'DIVERSIFIED PORTFOLIO',
    title: 'Access institutional fund management.',
    body: 'Co-invest through the SEBI-registered ₹100 Cr Growth Sense Venture Fund (closed July 2025) alongside experienced angel syndicates.',
  },
  {
    id: 'secondary',
    tab: 'Buy/Sell Liquidity',
    eyebrow: 'FLEXIBLE EXIT PATHWAY',
    title: 'Explore secondary liquidity.',
    body: 'List or acquire SPV holdings on Growth91 Buy/Sell prior to M&A or IPO events, subject to buyer demand and company consent.',
  },
];

export function WhyInvestSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = SCENARIO_TABS[activeTab];

  return (
    <section id="why-invest" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Tabbed Scenario Switcher (#F0EDFF) */}
        <div className="rounded-3xl bg-[#F0EDFF] border border-[#1E2077]/15 p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
                BUILT FOR INVESTOR CLARITY
              </p>
              <h2 className="mt-2 font-sans text-3xl font-extrabold leading-tight text-brand-950 sm:text-4xl">
                Why Invest in Startups in India{' '}
                <span className="text-amber-500">with Us</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Three reasons, each backed by a verifiable proof point — not marketing adjectives.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-3 gap-2">
                {SCENARIO_TABS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`rounded-xl px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                      activeTab === idx
                        ? 'bg-amber-500 text-brand-950 shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-amber-300'
                    }`}
                  >
                    {t.tab}
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs min-h-[170px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
                      {currentTab.eyebrow}
                    </p>
                    <h3 className="mt-2 font-sans text-xl font-extrabold text-brand-950 sm:text-2xl">
                      {currentTab.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{currentTab.body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Verifiable Pillars (Screenshot 6 inspiration) */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200/80 pt-10 md:grid-cols-3">
          {WHY_INVEST_CARDS.map((card) => {
            const Icon = ICONS[card.icon] || Eye;
            return (
              <div key={card.title} className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-950 text-amber-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-sans text-base font-bold text-brand-950">{card.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{card.description}</p>
                <p className="text-xs font-bold text-amber-600">{card.proof}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
