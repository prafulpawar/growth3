import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { ELIGIBILITY_ITEMS } from '../data/landingData';

export function WhoCanInvestSection() {
  const [first, second, third, fourth] = ELIGIBILITY_ITEMS;

  return (
    <section id="eligibility" className="bg-white py-16 sm:py-20 border-b border-slate-200/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
            ELIGIBILITY &amp; ONBOARDING
          </p>
          <h2 className="mt-2 font-sans text-3xl font-extrabold text-brand-950 sm:text-4xl">
            Who Can Invest with <span className="text-amber-500">Growth91</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Open to resident Indian individuals, NRIs, HUFs and companies who complete online KYC.
            Accredited investor status is not required for SPV-based deals.
          </p>
        </div>

        {/* 2x2 Cards with Central Advisor/Verification Centerpiece (Screenshot 11 inspiration) */}
        <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left 2 Cards */}
          <div className="lg:col-span-4 space-y-6">
            {[first, third].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#1E2077]/15 bg-[#F0EDFF] p-6 shadow-sm text-center"
              >
                <h3 className="font-sans text-lg font-extrabold text-brand-950">{item.title}</h3>
                <div className="mx-auto my-2.5 h-0.5 w-10 bg-amber-500" />
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">{item.subtitle}</p>
              </div>
            ))}
          </div>

          {/* Central Investor Verification Medallion */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative flex flex-col items-center justify-center rounded-3xl bg-gradient-to-r from-[#0E0049] to-[#1E2077] px-8 py-10 text-center text-white shadow-2xl w-full max-w-xs">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-brand-950 shadow-lg">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                10-MINUTE DIGITAL KYC
              </p>
              <h3 className="mt-2 font-sans text-xl font-extrabold text-white">
                Resident Indians, NRIs, HUFs &amp; Corporates
              </h3>
              <p className="mt-2 text-xs text-indigo-200/80">
                FEMA-compliant NRO/NRE onboarding for NRI investors.
              </p>
              <a
                href="#faq"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-5 py-2 text-xs font-bold text-brand-950 hover:bg-amber-400 transition-colors"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Check FAQ Amounts
              </a>
            </div>
          </div>

          {/* Right 2 Cards */}
          <div className="lg:col-span-4 space-y-6">
            {[second, fourth].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#1E2077]/15 bg-[#F0EDFF] p-6 shadow-sm text-center"
              >
                <h3 className="font-sans text-lg font-extrabold text-brand-950">{item.title}</h3>
                <div className="mx-auto my-2.5 h-0.5 w-10 bg-amber-500" />
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
