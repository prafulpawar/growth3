import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight, CheckCircle2, Lock, Globe, Sparkles } from 'lucide-react';
import { LIVE_DEALS, COMPLETED_DEALS } from '../data/pagesData';
import { AnimatedEyebrow } from '../components/AnimatedEyebrow';
import { SectionBg } from '../components/SectionBg';

const FILTERS = ['All', 'Public', 'Private'];
const INSTRUMENTS = ['All Instruments', 'CCPS', 'CCD'];

export function DealsPage({ onOpenAuth }) {
  const [visibility, setVisibility] = useState('All');
  const [instrument, setInstrument] = useState('All Instruments');
  const [query, setQuery] = useState('');

  const matchDeal = (deal) => {
    const matchesVis = visibility === 'All' || deal.visibility === visibility;
    const matchesInst =
      instrument === 'All Instruments' || deal.instrument.includes(instrument);
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      deal.name.toLowerCase().includes(q) ||
      deal.summary.toLowerCase().includes(q) ||
      (deal.sector && deal.sector.toLowerCase().includes(q)) ||
      (deal.tags && deal.tags.some((t) => t.toLowerCase().includes(q)));
    return matchesVis && matchesInst && matchesQuery;
  };

  const liveFiltered = LIVE_DEALS.filter(matchDeal);
  const completedFiltered = COMPLETED_DEALS.filter(matchDeal);

  return (
    <div>
      {/* Deep Navy Blue Deals Desk Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-14 sm:pt-36 sm:pb-16 text-white">
        <SectionBg variant="data-driven" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <AnimatedEyebrow text="DEAL DESK" dark />
              <h1 className="mt-3 font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Curated Startup <span className="text-amber-400">Deals</span>
              </h1>
              <p className="mt-3 text-base text-indigo-100/85">
                Browse current investment opportunities and completed rounds on Growth91.
              </p>
            </motion.div>

            {/* Filter & Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <div className="inline-flex rounded-xl border border-white/15 bg-white/[0.06] p-1">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setVisibility(f)}
                    className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      visibility === f
                        ? 'bg-amber-500 text-brand-950'
                        : 'text-indigo-200 hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-indigo-300" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search startup or sector..."
                  className="w-full sm:w-56 rounded-xl border border-white/15 bg-white/[0.06] pl-9 pr-3.5 py-2 text-xs text-white placeholder:text-indigo-300/70 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Animated Desk Summary Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              { label: 'Live Rounds', val: `${LIVE_DEALS.length} Open` },
              { label: 'Completed Deals', val: `${COMPLETED_DEALS.length} Funded` },
              { label: 'Instruments', val: 'CCPS & CCD' },
              { label: 'Selection Rate', val: 'Top 7.5%' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-sm"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-sans text-base font-extrabold text-white">{stat.val}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Live Deals Section */}
      <section className="relative overflow-hidden bg-cream-50 py-14 sm:py-18 border-b border-slate-200/70">
        <SectionBg variant="discover" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <AnimatedEyebrow text="OPEN FOR COMMITMENT" />
              <h2 className="mt-2 font-sans text-3xl font-extrabold text-brand-950">
                Live <span className="text-amber-500">Deals</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {INSTRUMENTS.map((inst) => (
                <button
                  key={inst}
                  type="button"
                  onClick={() => setInstrument(inst)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    instrument === inst
                      ? 'bg-brand-950 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-amber-400'
                  }`}
                >
                  {inst}
                </button>
              ))}
            </div>
          </div>

          {liveFiltered.length === 0 ? (
            <p className="mt-8 text-sm text-slate-500">No live deals match your filter.</p>
          ) : (
            <motion.div layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <AnimatePresence>
                {liveFiltered.map((deal, idx) => (
                  <motion.article
                    layout
                    key={deal.name}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    whileHover={{ y: -6 }}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:border-amber-300 hover:shadow-xl"
                  >
                    <div>
                      <div
                        className={`bg-gradient-to-br ${deal.accent} p-6 text-white flex flex-col justify-between min-h-[145px]`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                            {deal.sector}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold">
                            {deal.visibility === 'Private' ? (
                              <Lock className="h-3 w-3 text-amber-300" />
                            ) : (
                              <Globe className="h-3 w-3 text-amber-300" />
                            )}
                            {deal.visibility}
                          </span>
                        </div>
                        <h3 className="mt-4 font-sans text-2xl font-extrabold text-white">
                          {deal.name}
                        </h3>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-brand-950">Stage: {deal.stage}</span>
                          <span className="rounded bg-brand-950 px-2.5 py-0.5 text-[10px] font-bold text-amber-400">
                            {deal.instrument}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">{deal.summary}</p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 px-6 py-4">
                      <button
                        type="button"
                        onClick={() => onOpenAuth('signup')}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-brand-950 hover:bg-amber-400 transition-colors cursor-pointer"
                      >
                        View Deal Memo
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Completed Deals Archive */}
      <section className="relative overflow-hidden bg-white py-14 sm:py-20">
        <SectionBg variant="how-it-works" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <AnimatedEyebrow text="TRACK RECORD" />
              <h2 className="mt-2 font-sans text-3xl font-extrabold text-brand-950">
                Completed <span className="text-amber-500">Deals</span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              {completedFiltered.length} funded rounds
            </span>
          </div>

          <motion.div layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {completedFiltered.map((deal, idx) => (
                <motion.article
                  layout
                  key={deal.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-cream-50/50 p-6 shadow-xs transition-all hover:bg-white hover:border-amber-300 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-sans text-base font-bold text-brand-950">{deal.name}</h3>
                      <span className="shrink-0 rounded bg-brand-950 px-2.5 py-0.5 text-[10px] font-bold text-amber-400">
                        {deal.instrument}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {deal.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {deal.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-brand-950"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Successfully Funded
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
