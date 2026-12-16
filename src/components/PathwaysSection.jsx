import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Sprout, TrendingUp, ArrowUpRight } from 'lucide-react';
import { PATHWAYS, METRICS } from '../data/landingData';

const ICONS = {
  Layers,
  Sprout,
  TrendingUp,
};

export function PathwaysSection({ onOpenAuth }) {
  return (
    <section
      id="pathways"
      className="relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 py-16 sm:py-20 lg:py-24 text-white"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-72 w-[640px] rounded-full bg-indigo-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-amber-500/25">
            Investment Approach
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Multiple Pathways to Startup Investments
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-indigo-100/85 sm:text-base">
            Explore curated startup investment opportunities through direct investments and
            SEBI-registered Alternative Investment Funds managed by Growth Sense.
          </p>
        </div>

        {/* 3 Pathway Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {PATHWAYS.map((item, idx) => {
            const Icon = ICONS[item.iconName] || Layers;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => onOpenAuth('signup')}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:border-amber-400/50 hover:bg-white/[0.09] hover:-translate-y-1 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/25 border border-indigo-400/30 text-amber-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-indigo-100">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-indigo-100/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                  <span>Explore pathway</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Metrics Bar */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8 backdrop-blur-sm">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:divide-x sm:divide-white/15 text-center">
            {METRICS.map((metric) => (
              <div key={metric.label} className="px-4">
                <p className="font-display text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-indigo-200">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
