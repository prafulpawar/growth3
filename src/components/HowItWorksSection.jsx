import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, FileText, ShieldCheck, TrendingUp, UserCheck } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/landingData';
import { BrandLogo } from './BrandLogo';

const STEP_ICONS = [UserCheck, FileText, ShieldCheck, CheckCircle2, TrendingUp];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = HOW_IT_WORKS_STEPS[activeStep];
  const StepIcon = STEP_ICONS[activeStep] || CheckCircle2;

  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20 border-y border-slate-200/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Clickable 5-Step Cards (Screenshots 1–3 inspiration) */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
              FROM SIGN-UP TO EXIT
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Five steps. One clear decision.
            </h2>

            <div className="mt-8 space-y-3">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left flex items-start gap-4 rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#0E0049] bg-[#F0EDFF] shadow-md'
                        : 'border-slate-200/80 bg-[#F7F7F7] hover:bg-[#F0EDFF]/60 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${
                        isActive
                          ? 'bg-amber-500 text-brand-950'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      0{item.step}
                    </span>
                    <div>
                      <h3 className="font-sans text-sm font-bold text-brand-950 sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Step-Synced Phone Mockup (Screenshots 1–3 inspiration) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[300px] rounded-[2.75rem] border-[8px] border-brand-950 bg-cream-50 p-5 shadow-2xl">
              <div className="mx-auto mb-4 h-4 w-24 rounded-full bg-brand-950" />

              <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                <BrandLogo textClassName="text-brand-950 scale-75 origin-left" />
                <span className="tabular-nums">0{current.step} / 05</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6 space-y-4"
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
                    GROWTH91 PROCESS
                  </p>
                  <h3 className="font-sans text-xl font-extrabold leading-snug text-brand-950">
                    {current.title}
                  </h3>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 text-amber-600">
                    <StepIcon className="h-6 w-6" />
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      STEP SUMMARY
                    </p>
                    <p className="text-xs leading-relaxed text-slate-700">{current.description}</p>
                  </div>

                  <div className="rounded-xl bg-amber-100/80 px-4 py-3 text-xs font-bold text-brand-950">
                    Used by all 2,000+ registered investors
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-slate-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
