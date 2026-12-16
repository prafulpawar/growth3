import React from 'react';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';

export function InsightsSection() {
  return (
    <section
      id="insights"
      className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] py-14 sm:py-16 text-white"
    >
      <SectionBg variant="insights" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <AnimatedEyebrow text="ORIGINAL DATA" dark />
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-white">
              Growth91 Insights
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-indigo-100/80">
              Findings from our own deal data — the same numbers we use when we score a 22-point
              evaluation.
            </p>
            <a
              href="#faq"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
            >
              Read the full deal-data report →
            </a>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/15 bg-white/[0.05] p-6">
              <p className="font-editorial text-3xl font-bold text-amber-400 sm:text-4xl">31%</p>
              <p className="mt-2.5 text-xs leading-relaxed text-indigo-100/85 sm:text-sm">
                of the 1,000+ startups evaluated in 2025 were in fintech — the largest single sector
                in Growth91&apos;s pipeline.
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.05] p-6">
              <p className="font-editorial text-3xl font-bold text-amber-400 sm:text-4xl">₹18 Cr</p>
              <p className="mt-2.5 text-xs leading-relaxed text-indigo-100/85 sm:text-sm">
                median seed pre-money valuation of the deals listed in 2025, up 14% from the 2024
                median.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
