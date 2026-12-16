import React from 'react';
import { WAYS_COMPARISON_ROWS } from '../data/landingData';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';

export function WaysToInvestSection() {
  return (
    <section id="ways-to-invest" className="relative overflow-hidden bg-[#F7F7F7] py-16 sm:py-20 border-y border-slate-200/70">
      <SectionBg variant="ways-to-invest" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <AnimatedEyebrow text="SIDE-BY-SIDE COMPARISON" />
          <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
            Ways to Invest in Startups in India
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Four routes to startup investing, side by side. Figures for the other routes are typical
            market values, quoted neutrally — including where Growth91 fits and where it doesn&apos;t.
          </p>
        </div>

        {/* Mobile Stacked Cards (< md) */}
        <div className="mt-8 space-y-4 md:hidden">
          {WAYS_COMPARISON_ROWS.map((row) => (
            <div
              key={row.criterion}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
            >
              <div className="bg-cream-50 px-4 py-2.5 border-b border-slate-200">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-950">
                  {row.criterion}
                </p>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="flex justify-between gap-3 px-4 py-2.5">
                  <span className="text-slate-500">Direct angel</span>
                  <span className="font-medium text-slate-700 text-right">{row.direct}</span>
                </div>
                <div className="flex justify-between gap-3 px-4 py-2.5">
                  <span className="text-slate-500">Angel network</span>
                  <span className="font-medium text-slate-700 text-right">{row.network}</span>
                </div>
                <div className="flex justify-between gap-3 px-4 py-2.5">
                  <span className="text-slate-500">Angel fund (SEBI AIF)</span>
                  <span className="font-medium text-slate-700 text-right">{row.fund}</span>
                </div>
                <div className="flex justify-between gap-3 bg-gradient-to-r from-[#0E0049] to-[#1E2077] px-4 py-3 text-white">
                  <span className="font-bold text-amber-400">Growth91</span>
                  <span className="font-semibold text-right">{row.growth91}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop & Tablet Table (>= md) */}
        <div className="mt-10 hidden md:block overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-cream-50">
                <th className="py-4 px-5 font-semibold text-slate-500 w-[18%]" />
                <th className="py-4 px-4 font-bold text-brand-950">Direct angel</th>
                <th className="py-4 px-4 font-bold text-brand-950">Angel network</th>
                <th className="py-4 px-4 font-bold text-brand-950">Angel fund (SEBI AIF)</th>
                <th className="border-t-4 border-amber-500 bg-gradient-to-r from-[#0E0049] to-[#1E2077] py-4 px-5 text-white">
                  <span className="font-bold">Growth91</span>{' '}
                  <span className="ml-1.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    THIS PLATFORM
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {WAYS_COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="hover:bg-cream-50/50 transition-colors">
                  <td className="py-4 px-5 font-semibold text-brand-950">{row.criterion}</td>
                  <td className="py-4 px-4 text-slate-600">{row.direct}</td>
                  <td className="py-4 px-4 text-slate-600">{row.network}</td>
                  <td className="py-4 px-4 text-slate-600">{row.fund}</td>
                  <td className="bg-brand-950 py-4 px-5 font-semibold text-amber-100">
                    {row.growth91}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Details for the other routes are typical market values, quoted neutrally. See the{' '}
          <a href="#faq" className="font-semibold text-amber-600 hover:underline">
            FAQ
          </a>{' '}
          for Growth91&apos;s investment amounts and fees.
        </p>
      </div>
    </section>
  );
}
