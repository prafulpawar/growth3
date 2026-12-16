import React from 'react';
import { motion } from 'framer-motion';
import { DATA_DRIVEN_STATS } from '../data/landingData';

export function DataDrivenSection() {
  return (
    <section id="data-driven" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Dual-Device #F0EDFF Showcase Card */}
        <div className="rounded-3xl bg-[#F0EDFF] border border-[#1E2077]/15 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Dual-Device Chart Mockup */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-brand-950">
                    22-Parameter Scoring Engine
                  </span>
                  <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                    7.5% Pass Rate
                  </span>
                </div>
                <svg viewBox="0 0 320 140" className="mt-4 w-full h-auto" aria-hidden="true">
                  {[36, 54, 48, 72, 90, 108].map((h, i) => (
                    <motion.rect
                      key={i}
                      x={20 + i * 48}
                      y={124 - h}
                      width="28"
                      height={h}
                      rx="6"
                      fill={i === 5 ? '#FFA500' : '#180E54'}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      style={{ transformOrigin: `${34 + i * 48}px 124px` }}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                    />
                  ))}
                </svg>
              </div>
            </div>

            {/* Right Narrative + 4 Stats */}
            <div className="lg:col-span-6">
              <h2 className="font-sans text-3xl font-extrabold text-brand-950 sm:text-4xl">
                Data-Driven <span className="text-amber-500">Decisions</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Every startup is scored on 22 parameters, including founder track record, market
                size, unit economics and valuation. Fewer than 8% pass.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4">
                {DATA_DRIVEN_STATS.map((item) => (
                  <div
                    key={item.value}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <p className="font-sans text-2xl font-extrabold text-amber-500">{item.value}</p>
                    <p className="mt-1 text-xs font-bold text-brand-950">{item.title}</p>
                    <p className="mt-1 text-[11px] text-slate-500">{item.date}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[11px] text-slate-500">
                Figures as of 30 September 2026. Past performance does not guarantee future returns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
