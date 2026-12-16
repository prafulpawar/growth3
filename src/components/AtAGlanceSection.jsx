import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AT_A_GLANCE_FACTS } from '../data/landingData';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';

const CATEGORIES = [
  { id: 'all', label: 'All Facts (10)' },
  {
    id: 'platform',
    label: 'Platform & Team',
    keys: ['FOUNDED', 'HEADQUARTERS', 'FOUNDERS', 'STARTUPS FUNDED', 'INVESTORS ON PLATFORM'],
  },
  {
    id: 'capital',
    label: 'Capital & Structure',
    keys: ['CAPITAL DEPLOYED', 'SECTORS', 'INVESTMENT STRUCTURE', 'EXIT OPTIONS', 'WHO CAN INVEST'],
  },
];

export function AtAGlanceSection() {
  const [activeCat, setActiveCat] = useState('all');
  const [selectedKey, setSelectedKey] = useState(AT_A_GLANCE_FACTS[0].label);

  const catObj = CATEGORIES.find((c) => c.id === activeCat);
  const visibleFacts =
    activeCat === 'all' || !catObj?.keys
      ? AT_A_GLANCE_FACTS
      : AT_A_GLANCE_FACTS.filter((f) => catObj.keys.includes(f.label));

  return (
    <section
      id="at-a-glance"
      className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 border-b border-slate-200/70"
    >
      <SectionBg variant="at-a-glance" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Dark Indigo Left Dossier Header */}
            <div className="bg-gradient-to-r from-[#0E0049] to-[#1E2077] p-7 sm:p-9 text-white lg:col-span-4 flex flex-col justify-between">
              <div>
                <AnimatedEyebrow text="KEY FACTS" dark />
                <h2 className="mt-3 font-editorial text-3xl font-bold tracking-tight text-white">
                  Growth91 at a Glance
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-indigo-100/80">
                  The facts, as key-value pairs, exactly as they&apos;d appear in a regulatory
                  filing or a due-diligence summary.
                </p>

                {/* Interactive Category Switcher */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const isActive = activeCat === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCat(cat.id)}
                        className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-amber-500 text-brand-950 shadow-sm'
                            : 'border border-white/15 bg-white/[0.04] text-indigo-100 hover:bg-white/10'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                  </span>
                  Verified quarterly
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300/70">
                  Click any fact
                </span>
              </div>
            </div>

            {/* Interactive Key-Value Dossier Grid */}
            <div className="p-6 sm:p-8 lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.dl
                  key={activeCat}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {visibleFacts.map((fact, idx) => {
                    const isSelected = selectedKey === fact.label;
                    return (
                      <motion.div
                        key={fact.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.03 }}
                        whileHover={{ y: -2 }}
                        onClick={() => setSelectedKey(fact.label)}
                        className={`group relative rounded-xl px-4 py-3.5 border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-amber-400 bg-brand-950 text-white shadow-md'
                            : 'border-slate-200/80 bg-cream-50/70 text-brand-950 hover:border-amber-300 hover:bg-white'
                        }`}
                      >
                        <dt
                          className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                            isSelected ? 'text-amber-400' : 'text-slate-400'
                          }`}
                        >
                          {fact.label}
                        </dt>
                        <dd
                          className={`mt-1.5 text-sm font-semibold leading-snug ${
                            isSelected ? 'text-white' : 'text-brand-950'
                          }`}
                        >
                          {fact.value}
                        </dd>
                      </motion.div>
                    );
                  })}
                </motion.dl>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
