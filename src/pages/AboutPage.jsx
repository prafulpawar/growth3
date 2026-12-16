import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ABOUT_LEADERSHIP, ABOUT_FAQS } from '../data/pagesData';
import { AtAGlanceSection } from '../components/AtAGlanceSection';
import { AnimatedEyebrow } from '../components/AnimatedEyebrow';
import { SectionBg } from '../components/SectionBg';
import { AnimatedVisual } from '../components/AnimatedVisual';

const STORY_MILESTONES = [
  {
    year: '2022',
    label: 'Founded in Akola',
    title: 'From Growth Sense to Growth91',
    detail:
      'Founded by Sanjay Sarda and Jimish Kapadia—bringing 27 years of combined experience in banking and venture investing—to open curated startup co-investing to angel investors.',
  },
  {
    year: '2023–24',
    label: '22-Parameter Vetting',
    title: 'Institutional Diligence & Buy/Sell',
    detail:
      'Evaluated 1,000+ startups on 22 parameters—selecting only 7.5%—and launched Growth91 Buy/Sell to enable compliant secondary liquidity for SPV unit holders.',
  },
  {
    year: 'July 2025',
    label: '₹100 Cr SEBI Close',
    title: 'Growth Sense Venture Fund Closed',
    detail:
      'Closed the SEBI-registered ₹100 Cr Growth Sense Venture Fund, reinforcing institutional alignment alongside deal-specific SPV co-investments.',
  },
  {
    year: '2026',
    label: '75+ Startups Funded',
    title: '2,000+ Registered Investors',
    detail:
      '90% of portfolio startups remain operating 24 months post-round, with follow-on outcomes including IndusUno raising its Series A in 2025.',
  },
];

export function AboutPage({ onOpenAuth }) {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [activeLeader, setActiveLeader] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const milestone = STORY_MILESTONES[activeMilestone];
  const leader = ABOUT_LEADERSHIP[activeLeader];

  const prevLeader = () =>
    setActiveLeader((p) => (p - 1 + ABOUT_LEADERSHIP.length) % ABOUT_LEADERSHIP.length);
  const nextLeader = () => setActiveLeader((p) => (p + 1) % ABOUT_LEADERSHIP.length);

  return (
    <div>
      {/* Deep Navy Blue Culture Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-16 sm:pt-36 sm:pb-20 text-white">
        <SectionBg variant="data-driven" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedEyebrow text="ABOUT US" dark />
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-3 font-sans text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl"
              >
                Growth91 Culture:{' '}
                <span className="text-amber-400">Let&apos;s Grow Together</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-4 text-base font-semibold leading-relaxed text-amber-200/95 sm:text-lg"
              >
                Growth91 is an Indian startup investment platform where investors co-invest in
                vetted early-stage startups alongside experienced angel investors.
              </motion.p>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100/80 sm:text-base">
                We specialize in connecting investors with promising startups, fostering the
                potential Googles and Amazons of tomorrow. Each startup undergoes rigorous vetting
                and due diligence before being listed on our platform. As a final testament of
                trust, we invest in every startup we showcase, aligning our confidence with every
                investor on our platform.
              </p>
            </div>
            <div className="lg:col-span-5">
              <AnimatedVisual variant="about" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Our Story & Milestone Timeline */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20 border-b border-slate-100">
        <SectionBg variant="why-invest" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <AnimatedEyebrow text="ORIGIN & MILESTONES" />
              <h2 className="mt-2 font-sans text-3xl font-extrabold text-brand-950 sm:text-4xl">
                Our <span className="text-amber-500">Story</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Click through our journey from Growth Sense to 75+ funded Indian startups.
            </p>
          </div>

          {/* Interactive Timeline Selector */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STORY_MILESTONES.map((m, idx) => {
              const isActive = activeMilestone === idx;
              return (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setActiveMilestone(idx)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-amber-400 bg-brand-950 text-white shadow-lg'
                      : 'border-slate-200 bg-cream-50/70 text-brand-950 hover:border-amber-300'
                  }`}
                >
                  <p
                    className={`text-xs font-extrabold uppercase tracking-wider ${
                      isActive ? 'text-amber-400' : 'text-amber-600'
                    }`}
                  >
                    {m.year}
                  </p>
                  <p className="mt-1 text-sm font-bold">{m.label}</p>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Spotlight */}
          <div className="mt-5 rounded-2xl border border-slate-200 bg-cream-50/70 p-7 sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
                  MILESTONE · {milestone.year}
                </span>
                <h3 className="mt-2 font-sans text-2xl font-extrabold text-brand-950">
                  {milestone.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  {milestone.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Interactive Our Leadership Team */}
      <section className="relative overflow-hidden bg-brand-950 py-16 sm:py-20 text-white">
        <SectionBg variant="for-founders" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <AnimatedEyebrow text="LEADERSHIP" dark />
              <h2 className="mt-2 font-sans text-3xl font-extrabold text-white sm:text-4xl">
                Our Leadership <span className="text-amber-400">Team</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevLeader}
                aria-label="Previous leader"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-amber-500 hover:text-brand-950 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextLeader}
                aria-label="Next leader"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-amber-500 hover:text-brand-950 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Animated Leader Card */}
          <div className="mt-8 rounded-2xl border border-white/15 bg-white/[0.04] p-7 sm:p-10 backdrop-blur-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 items-center gap-8 md:grid-cols-12"
              >
                <div className="md:col-span-4 flex flex-col items-center text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-amber-400 bg-brand-900 font-sans text-3xl font-extrabold text-white shadow-xl">
                    {leader.initials}
                  </div>
                  <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">
                    {leader.badge}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-sans text-3xl font-extrabold text-white">{leader.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-indigo-100/85 sm:text-base">
                    {leader.bio}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quick Leader Selector Strip */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ABOUT_LEADERSHIP.map((l, idx) => (
              <button
                key={l.name}
                type="button"
                onClick={() => setActiveLeader(idx)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                  activeLeader === idx
                    ? 'border-amber-400 bg-amber-500 text-brand-950'
                    : 'border-white/15 bg-white/[0.04] text-white hover:bg-white/10'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    activeLeader === idx
                      ? 'bg-brand-950 text-amber-400'
                      : 'bg-white/10 text-amber-300'
                  }`}
                >
                  {l.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{l.name}</p>
                  <p
                    className={`truncate text-[10px] font-semibold uppercase ${
                      activeLeader === idx ? 'text-brand-900' : 'text-indigo-200/70'
                    }`}
                  >
                    {l.badge}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AtAGlanceSection />

      {/* About Us FAQs + Meet Our Team CTA */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <SectionBg variant="faq" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <AnimatedEyebrow text="ABOUT FAQ" />
              <h2 className="mt-2 font-sans text-2xl font-extrabold text-brand-950 sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {ABOUT_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className={`rounded-2xl border overflow-hidden transition-colors ${
                      isOpen ? 'border-amber-400 bg-cream-50/70' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-bold text-brand-950 sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180 text-amber-600' : ''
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
                          <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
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

          {/* Interactive Meet Our Team CTA Band */}
          <motion.div
            whileHover={{ y: -3 }}
            className="mt-14 rounded-3xl bg-brand-950 p-8 sm:p-10 text-center text-white shadow-xl"
          >
            <h3 className="font-sans text-2xl font-extrabold sm:text-3xl">Meet Our Team</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-indigo-100/80">
              We&apos;re passionate about connecting you with high-growth startups. Want to chat
              about investment goals or how we meticulously vet deals?
            </p>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-xs font-bold uppercase tracking-wider text-brand-950 hover:bg-amber-400 transition-colors cursor-pointer"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
