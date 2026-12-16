import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { FOUNDER_STEPS, FOUNDER_TESTIMONIALS } from '../data/pagesData';
import { AnimatedEyebrow } from '../components/AnimatedEyebrow';
import { SectionBg } from '../components/SectionBg';
import { AnimatedVisual } from '../components/AnimatedVisual';

function FounderPortrait({ initials, bg, size = 'md' }) {
  const dims = size === 'lg' ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-12 w-12';
  return (
    <div
      className={`relative ${dims} shrink-0 overflow-hidden rounded-full bg-gradient-to-br ${bg} p-0.5 ring-2 ring-amber-400/70 shadow-md`}
    >
      <div className="flex h-full w-full items-center justify-center rounded-full bg-brand-900/90">
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <circle cx="32" cy="24" r="11" fill="#FDE68A" opacity="0.92" />
          <path
            d="M14 56c0-10 8-17 18-17s18 7 18 17"
            fill="#FFA500"
            opacity="0.85"
          />
          <text
            x="32"
            y="28"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#080424"
          >
            {initials}
          </text>
        </svg>
      </div>
    </div>
  );
}

export function FoundersPage({ onOpenAuth }) {
  const [selectedQuote, setSelectedQuote] = useState(0);
  const [paused, setPaused] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSelectedQuote((prev) => (prev + 1) % FOUNDER_TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const activeTestimonial = FOUNDER_TESTIMONIALS[selectedQuote];
  const prevQuote = () =>
    setSelectedQuote((p) => (p - 1 + FOUNDER_TESTIMONIALS.length) % FOUNDER_TESTIMONIALS.length);
  const nextQuote = () => setSelectedQuote((p) => (p + 1) % FOUNDER_TESTIMONIALS.length);

  return (
    <div>
      {/* Dark Indigo Founders Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-16 sm:pt-32 sm:pb-20 text-white">
        <SectionBg variant="for-founders" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedEyebrow text="FOR FOUNDERS" dark />
              <h1 className="mt-4 font-editorial text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Access Opportunities with Premier Startup Funding Platform in India
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-indigo-100/85 sm:text-base">
                You&apos;ve already revolutionized your team&apos;s contribution to your mission
                with ESOPs. Now, take it a step further by leveraging your community and
                well-wishers to fuel your growth. With Growth91, you can raise capital efficiently
                and effectively, transforming your supporters into investors.
              </p>
              <p className="mt-3 text-sm font-semibold text-amber-400">
                Raise capital using Growth91
              </p>
              <div className="mt-7">
                <a
                  href="#founder-apply"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-bold text-brand-950 hover:bg-amber-400 transition-colors"
                >
                  Get Started as Founder
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Quick Apply Card */}
            <div
              id="founder-apply"
              className="lg:col-span-5 rounded-2xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">
                22-PARAMETER EVALUATION
              </p>
              <h2 className="mt-1.5 font-editorial text-2xl font-bold text-white">
                Submit Your Pitch
              </h2>
              <p className="mt-1 text-xs text-indigo-200/80">
                Decisions in 4–6 weeks · Access 2,000+ vetted investors.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
                  <p className="mt-2 text-sm font-bold text-white">Pitch Submitted!</p>
                  <p className="mt-1 text-xs text-indigo-100/80">
                    Our investment team will review and reach out shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-5 space-y-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Founder Full Name"
                    className="w-full rounded-xl border border-white/15 bg-brand-950/60 px-3.5 py-2.5 text-xs text-white placeholder:text-indigo-300/60 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Startup Name & Website"
                    className="w-full rounded-xl border border-white/15 bg-brand-950/60 px-3.5 py-2.5 text-xs text-white placeholder:text-indigo-300/60 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work Email"
                    className="w-full rounded-xl border border-white/15 bg-brand-950/60 px-3.5 py-2.5 text-xs text-white placeholder:text-indigo-300/60 focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-amber-500 py-3 text-xs font-bold text-brand-950 hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    Apply to Raise Capital
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* How Our Startup Funding Platform Works */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20 border-b border-slate-100">
        <SectionBg variant="how-it-works" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <AnimatedEyebrow text="FUNDRAISING PROCESS" />
            <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              How Our Startup Funding Platform Works
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FOUNDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-cream-50/60 p-6 shadow-xs"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-950 text-xs font-bold text-amber-400">
                  {item.step}
                </span>
                <h3 className="mt-4 font-sans text-base font-bold text-brand-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="relative overflow-hidden bg-brand-950 py-16 sm:py-20 text-white">
        <SectionBg variant="data-driven" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedEyebrow text="WHAT YOU'LL GET" dark />
              <h2 className="mt-3 font-editorial text-3xl font-bold leading-tight text-white sm:text-4xl">
                Maximize Your Capital Raise with Our Startup Funding Platform
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-indigo-100/85 sm:text-base">
                Growth91&apos;s powerful private deal management option enables Founders, Angel
                Networks, Syndicates, and VCs to carry out their fundraising process online,
                accessible only to their audience. As one of the top fundraising platforms in India,
                Growth91 offers a secure and efficient workflow tailored to your specific round.
              </p>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 cursor-pointer"
              >
                Learn More <ArrowRight className="h-4 w-4 text-amber-400" />
              </button>
            </div>

            <div className="lg:col-span-5">
              <AnimatedVisual variant="founders" />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Testimonials Spotlight */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden bg-cream-50 py-16 sm:py-20"
      >
        <SectionBg variant="founders" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <AnimatedEyebrow text="FOUNDER STORIES" />
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                Founder Testimonials
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Hear directly from founders who trust Growth91® with their capital raise.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevQuote}
                aria-label="Previous founder story"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-brand-950 hover:bg-brand-950 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextQuote}
                aria-label="Next founder story"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-brand-950 hover:bg-brand-950 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Active Featured Founder Card */}
            <div className="lg:col-span-7 rounded-2xl bg-brand-950 p-7 sm:p-9 text-white shadow-xl flex flex-col justify-between min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      {activeTestimonial.highlight}
                    </span>
                    <Quote className="h-7 w-7 text-amber-400/40" />
                  </div>

                  <blockquote className="mt-5 font-editorial text-xl leading-relaxed text-white sm:text-2xl">
                    “{activeTestimonial.quote}”
                  </blockquote>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div className="flex items-center gap-4">
                  <FounderPortrait
                    initials={activeTestimonial.initials}
                    bg={activeTestimonial.avatarBg}
                    size="lg"
                  />
                  <div>
                    <p className="text-base font-bold text-white">{activeTestimonial.name}</p>
                    <p className="text-xs text-indigo-200/85">
                      {activeTestimonial.role}, {activeTestimonial.company}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-amber-300">
                      {activeTestimonial.sector}
                    </p>
                  </div>
                </div>

                <a
                  href="#founder-apply"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
                >
                  Raise on Growth91 <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Interactive Selector Stack */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              {FOUNDER_TESTIMONIALS.map((t, idx) => {
                const isSelected = selectedQuote === idx;
                return (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setSelectedQuote(idx)}
                    className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-amber-400 bg-white shadow-md'
                        : 'border-slate-200 bg-white/75 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <FounderPortrait initials={t.initials} bg={t.avatarBg} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-brand-950">{t.name}</p>
                        <p className="truncate text-xs text-slate-600">
                          {t.role}, {t.company}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] font-medium text-amber-600">
                          {t.sector}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] font-bold text-brand-950">
                      {isSelected ? 'Active' : 'Read →'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
