import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ArrowLeftRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BUY_SELL_EXISTING, BUY_SELL_ASPIRING, BUY_SELL_FAQS } from '../data/pagesData';
import { AnimatedEyebrow } from '../components/AnimatedEyebrow';
import { SectionBg } from '../components/SectionBg';

export function BuySellPage({ onOpenAuth }) {
  const [track, setTrack] = useState('existing');
  const [activeSellerCard, setActiveSellerCard] = useState(0);
  const [activeBuyerCard, setActiveBuyerCard] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      {/* Asymmetric Split Hero with On-Load Animations */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-16 sm:pt-32 sm:pb-20 text-white">
        <SectionBg variant="insights" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedEyebrow text="SECONDARY MARKETPLACE" dark />
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
                className="mt-4 font-editorial text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl"
              >
                Explore Startup Investment &amp; Liquidity Opportunities
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
                className="mt-5 max-w-xl text-base leading-relaxed text-indigo-100/85"
              >
                A facilitation platform for existing startup investors and aspiring investors to
                explore private secondary investment opportunities in promising startups.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28, ease: 'easeOut' }}
                className="mt-8"
              >
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-bold text-brand-950 hover:bg-amber-400 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </div>

            {/* Interactive Track Preview Card with Animated Flow */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: 'easeOut' }}
              className="gsap-float lg:col-span-5 rounded-2xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md"
            >
              {/* Animated Transfer Strip */}
              <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-brand-950/60 px-4 py-2.5 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-indigo-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-300 animate-pulse" />
                  Seller SPV Units
                </span>
                <motion.span
                  animate={{ x: [-4, 4, -4], scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-amber-400"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </motion.span>
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  Verified Buyer
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-xl bg-brand-950/70 p-1">
                <button
                  type="button"
                  onClick={() => setTrack('existing')}
                  className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
                    track === 'existing' ? 'bg-amber-500 text-brand-950' : 'text-indigo-200'
                  }`}
                >
                  Existing Investors
                </button>
                <button
                  type="button"
                  onClick={() => setTrack('aspiring')}
                  className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
                    track === 'aspiring' ? 'bg-amber-500 text-brand-950' : 'text-indigo-200'
                  }`}
                >
                  Aspiring Investors
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={track}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5 space-y-3"
                >
                  {(track === 'existing' ? BUY_SELL_EXISTING : BUY_SELL_ASPIRING).map((item, i) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-brand-950/50 p-3.5"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                        0{i + 1} · {item.title}
                      </p>
                      <p className="mt-1 text-xs text-indigo-100/80">{item.description}</p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* For Existing Investors */}
      <section className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 border-b border-slate-200/70">
        <SectionBg variant="discover" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <AnimatedEyebrow text="SELLERS" />
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                For Existing Investors
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Discover streamlined opportunities to gain liquidity for your current startup
                holdings through our trusted facilitation platform.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-amber-500 px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-950 hover:bg-amber-400 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Explore Liquidity <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BUY_SELL_EXISTING.map((item, idx) => {
              const isActive = activeSellerCard === idx;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  onMouseEnter={() => setActiveSellerCard(idx)}
                  onClick={() => setActiveSellerCard(idx)}
                  className={`rounded-2xl border p-6 transition-all cursor-pointer ${
                    isActive
                      ? 'border-amber-400 bg-brand-950 text-white shadow-lg'
                      : 'border-slate-200 bg-white text-brand-950 shadow-xs'
                  }`}
                >
                  <span
                    className={`font-editorial text-2xl font-bold ${
                      isActive ? 'text-amber-400' : 'text-amber-500'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-sans text-base font-bold">{item.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isActive ? 'text-indigo-100/85' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* For Aspiring Investors */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20 border-b border-slate-200/70">
        <SectionBg variant="why-invest" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <AnimatedEyebrow text="BUYERS" />
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                For Aspiring Investors
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Gain access to verified secondary investment opportunities in growth-stage startups
                before broader market access.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand-950 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-800 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Discover Opportunities <ArrowRight className="h-4 w-4 text-amber-400" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BUY_SELL_ASPIRING.map((item, idx) => {
              const isActive = activeBuyerCard === idx;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  onMouseEnter={() => setActiveBuyerCard(idx)}
                  onClick={() => setActiveBuyerCard(idx)}
                  className={`rounded-2xl border p-6 transition-all cursor-pointer ${
                    isActive
                      ? 'border-amber-400 bg-brand-950 text-white shadow-lg'
                      : 'border-slate-200 bg-cream-50/60 text-brand-950 shadow-xs'
                  }`}
                >
                  <span
                    className={`font-editorial text-2xl font-bold ${
                      isActive ? 'text-amber-400' : 'text-brand-950'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-sans text-base font-bold">{item.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isActive ? 'text-indigo-100/85' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secondary Market FAQs — 2-Column Sticky Split Layout */}
      <section className="relative overflow-hidden bg-cream-50 py-16 sm:py-20">
        <SectionBg variant="faq" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Sticky Summary + Safeguards Visual */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <AnimatedEyebrow text="BUY/SELL FAQ" />
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Clear answers on escrow handling, company approvals, pricing revisions, and buyer or
                seller withdrawals on Growth91 Buy/Sell.
              </p>

              <div className="gsap-float mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
                    <ShieldCheck className="h-4 w-4" />
                    SETTLEMENT SAFEGUARDS
                  </span>
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  {[
                    { label: 'Escrow Protection', val: 'Regulated Partner Accounts' },
                    { label: 'Transfer Consent', val: 'Subject to Company RoFR' },
                    { label: 'Ownership Verification', val: 'Cap-Table & KYC Checked' },
                  ].map((row, rIdx) => (
                    <motion.div
                      key={row.label}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: rIdx * 0.1 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between rounded-xl bg-cream-50 px-3.5 py-2.5 border border-transparent hover:border-amber-300 transition-colors"
                    >
                      <span className="text-slate-600">{row.label}</span>
                      <span className="font-bold text-brand-950">{row.val}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Numbered Accordion Stack */}
            <div className="lg:col-span-7 space-y-3">
              {BUY_SELL_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={item.question}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`rounded-2xl border overflow-hidden transition-all ${
                      isOpen
                        ? 'border-amber-400 bg-white shadow-md'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer transition-colors ${
                        isOpen ? 'bg-brand-950 text-white' : 'text-brand-950 hover:bg-cream-50/60'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-sm font-bold sm:text-base">
                        <span
                          className={`text-xs font-bold tabular-nums ${
                            isOpen ? 'text-amber-400' : 'text-amber-600'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        {item.question}
                      </span>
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
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 py-4 text-sm leading-relaxed text-slate-600">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
