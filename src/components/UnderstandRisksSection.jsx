import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RISK_ITEMS } from '../data/landingData';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';
import { AnimatedVisual } from './AnimatedVisual';

export function UnderstandRisksSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="understand-risks"
      className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 border-b border-slate-200/70"
    >
      <SectionBg variant="risks" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative + Animated Diversification Bars */}
          <div className="lg:col-span-5">
            <AnimatedEyebrow text="PLAIN-LANGUAGE RISK" />
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
              Understand the Risks
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Startup investing carries high risk. Many early-stage startups fail, investments are
              illiquid for years, and your stake can be diluted in later rounds. Invest only money
              you can lock away long-term, and spread it across several startups.
            </p>

            <AnimatedVisual variant="risks" />

            <a
              href="#footer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:underline"
            >
              Read our full risk disclosure →
            </a>
          </div>

          {/* Right Column: Interactive Stacked Risk Cards */}
          <div className="lg:col-span-7 space-y-4">
            {RISK_ITEMS.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <motion.button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                  className={`w-full text-left relative overflow-hidden rounded-2xl border p-6 transition-all cursor-pointer ${
                    isActive
                      ? 'border-amber-400 bg-brand-950 text-white shadow-lg'
                      : 'border-slate-200/90 bg-white text-brand-950 shadow-xs hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                        isActive ? 'text-amber-400' : 'text-slate-400'
                      }`}
                    >
                      RISK FACTOR 0{idx + 1}
                    </p>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? 'bg-amber-400 animate-ping' : 'bg-slate-200'
                      }`}
                    />
                  </div>
                  <h3
                    className={`mt-2 text-base font-bold sm:text-lg ${
                      isActive ? 'text-white' : 'text-brand-950'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isActive ? 'text-indigo-100/85' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
