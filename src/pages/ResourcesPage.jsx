import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RESOURCES_HOW_IT_WORKS,
  RESOURCES_PLATFORM_FAQS,
  DECLARATION_OF_RISK,
  MEMBERSHIP_PLANS,
} from '../data/pagesData';
import { AnimatedEyebrow } from '../components/AnimatedEyebrow';
import { SectionBg } from '../components/SectionBg';
import { AnimatedVisual } from '../components/AnimatedVisual';

export function ResourcesPage({ onOpenAuth }) {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeRisk, setActiveRisk] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState('Premium Membership');

  const currentStep = RESOURCES_HOW_IT_WORKS[activeStep];
  const currentRisk = DECLARATION_OF_RISK[activeRisk];

  return (
    <div>
      {/* Hero with Quick-Jump Navigation */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-14 sm:pt-32 sm:pb-18 text-white">
        <SectionBg variant="insights" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedEyebrow text="INVESTOR RESOURCES" dark />
              <h1 className="mt-4 font-editorial text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Create your startup investment portfolio and enjoy the journey of growth
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-indigo-100/85 sm:text-base">
                Everything you need to know about investing on Growth91—from e-KYC and convenience
                fees to escrow security, risk disclosures, and membership benefits.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-bold text-brand-950 hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Interactive Quick-Jump Strip */}
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  { label: '7-Step Process', href: '#res-how-it-works' },
                  { label: 'Escrow & FAQs', href: '#res-faqs' },
                  { label: 'Risk Disclosure', href: '#res-risks' },
                  { label: 'Membership Plan', href: '#res-membership' },
                ].map((tab) => (
                  <a
                    key={tab.label}
                    href={tab.href}
                    className="rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-indigo-100 hover:border-amber-400 hover:text-amber-300 transition-colors"
                  >
                    {tab.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <AnimatedVisual variant="resources" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 7-Step "How it Works" Explorer */}
      <section
        id="res-how-it-works"
        className="relative overflow-hidden bg-white py-16 sm:py-20 border-b border-slate-100"
      >
        <SectionBg variant="how-it-works" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <AnimatedEyebrow text="INTERACTIVE WALKTHROUGH" />
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                How it Works
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveStep(
                    (p) => (p - 1 + RESOURCES_HOW_IT_WORKS.length) % RESOURCES_HOW_IT_WORKS.length
                  )
                }
                aria-label="Previous step"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-brand-950 hover:bg-brand-950 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 text-xs font-bold text-brand-950 tabular-nums">
                {activeStep + 1} / {RESOURCES_HOW_IT_WORKS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveStep((p) => (p + 1) % RESOURCES_HOW_IT_WORKS.length)}
                aria-label="Next step"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-brand-950 hover:bg-brand-950 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-amber-500"
              animate={{ width: `${((activeStep + 1) / RESOURCES_HOW_IT_WORKS.length) * 100}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Clickable 7-Step Rail */}
            <div className="lg:col-span-5 space-y-2">
              {RESOURCES_HOW_IT_WORKS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left flex items-center gap-3.5 rounded-xl border px-4 py-3 transition-all cursor-pointer ${
                      isActive
                        ? 'border-amber-400 bg-cream-50 shadow-sm'
                        : 'border-slate-200/80 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                        isActive
                          ? 'bg-amber-500 text-brand-950'
                          : 'bg-brand-950 text-amber-400'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="text-sm font-bold text-brand-950">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Spotlight Card */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-brand-950 p-7 sm:p-10 text-white shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.step}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                    STEP {currentStep.step} OF 07
                  </span>
                  <h3 className="mt-3 font-editorial text-3xl font-bold text-white sm:text-4xl">
                    {currentStep.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-indigo-100/85 sm:text-base">
                    {currentStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <span className="text-xs text-indigo-200/75">
                  Click any step on the left or use arrows to explore
                </span>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold text-brand-950 hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  Start Step 01 <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform FAQs with Live Escrow Flow Visual */}
      <section
        id="res-faqs"
        className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 border-b border-slate-200/70"
      >
        <SectionBg variant="discover" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <AnimatedEyebrow text="ESCROW & OPERATIONS" />
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                FAQs
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Answers to how funds move through SEBI-registered trustees, oversubscription rules,
                and portfolio tracking.
              </p>

              {/* Animated Escrow Flow Diagram */}
              <div className="gsap-float mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
                  <ShieldCheck className="h-4 w-4" />
                  REGULATED ESCROW FLOW
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 text-center text-[11px] font-bold">
                  <div className="flex-1 rounded-xl bg-cream-50 p-3 border border-slate-200 text-brand-950">
                    Investor
                  </div>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-amber-500 font-bold"
                  >
                    →
                  </motion.span>
                  <div className="flex-1 rounded-xl bg-brand-950 p-3 text-amber-300">
                    SEBI Escrow
                  </div>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, delay: 0.4, repeat: Infinity }}
                    className="text-amber-500 font-bold"
                  >
                    →
                  </motion.span>
                  <div className="flex-1 rounded-xl bg-cream-50 p-3 border border-slate-200 text-brand-950">
                    Startup
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {RESOURCES_PLATFORM_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer transition-colors ${
                        isOpen ? 'bg-brand-950 text-white' : 'text-brand-950 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-sm font-bold sm:text-base">{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-amber-400' : 'text-slate-400'
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="p-5 text-sm leading-relaxed text-slate-600">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Declaration of Risk Matrix */}
      <section
        id="res-risks"
        className="relative overflow-hidden bg-white py-16 sm:py-20 border-b border-slate-100"
      >
        <SectionBg variant="risks" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <AnimatedEyebrow text="RISK DISCLOSURE" />
            <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              Declaration of Risk
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              By investing through the Growth91 platform, you acknowledge your capability to assume
              the risks associated with startup investments. Select any risk factor to inspect:
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {DECLARATION_OF_RISK.map((item, idx) => {
                const isSelected = activeRisk === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveRisk(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[100px] ${
                      isSelected
                        ? 'border-amber-500 bg-brand-950 text-white shadow-md'
                        : 'border-slate-200 bg-cream-50/70 text-brand-950 hover:border-amber-300'
                    }`}
                  >
                    <AlertTriangle
                      className={`h-4 w-4 ${isSelected ? 'text-amber-400' : 'text-amber-600'}`}
                    />
                    <span className="mt-3 text-xs font-bold sm:text-sm">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-cream-50/70 p-7 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRisk.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
                    RISK FACTOR 0{activeRisk + 1}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-bold text-brand-950">
                    {currentRisk.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {currentRisk.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
                Investing across multiple vetted startups helps mitigate single-company downside.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Membership Plan */}
      <section id="res-membership" className="relative overflow-hidden bg-cream-50 py-16 sm:py-20">
        <SectionBg variant="eligibility" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AnimatedEyebrow text="INVESTOR ACCESS" centered />
            <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              Membership Plan
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MEMBERSHIP_PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.name;
              return (
                <motion.div
                  key={plan.name}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`rounded-2xl border p-7 shadow-xs flex flex-col justify-between cursor-pointer transition-all ${
                    plan.highlighted
                      ? 'border-amber-400 bg-brand-950 text-white shadow-xl'
                      : 'border-slate-200 bg-white text-brand-950'
                  } ${isSelected ? 'ring-2 ring-amber-400 ring-offset-2' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-editorial text-2xl font-bold">{plan.name}</h3>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          plan.highlighted
                            ? 'bg-amber-500 text-brand-950'
                            : 'bg-cream-100 text-brand-950'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3.5 border-t border-current/10 pt-5">
                      {plan.features.map((f) => (
                        <li key={f.text} className="flex items-start gap-3 text-sm">
                          {f.included ? (
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                          ) : (
                            <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                          )}
                          <span
                            className={
                              f.included
                                ? plan.highlighted
                                  ? 'text-indigo-50'
                                  : 'text-slate-700'
                                : 'text-slate-400'
                            }
                          >
                            {f.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenAuth('signup');
                    }}
                    className={`mt-8 w-full rounded-xl py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      plan.highlighted
                        ? 'bg-amber-500 text-brand-950 hover:bg-amber-400'
                        : 'bg-brand-950 text-white hover:bg-brand-800'
                    }`}
                  >
                    {isSelected ? `Get Started with ${plan.name}` : `Choose ${plan.name}`}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
