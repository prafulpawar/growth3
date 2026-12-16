import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, Users, TrendingUp } from 'lucide-react';
import { HERO_STATS } from '../data/landingData';

const SLIDES = [
  {
    id: 0,
    titlePre: 'Invest in Startups in India and',
    titleAccent: 'Tap Into High-Growth Ventures',
    tags: 'Direct SPVs  |  SEBI AIF  |  Buy/Sell  |  Seed  |  Pre-Series A',
    subline:
      'Growth91 is an Indian startup investment platform where investors co-invest in vetted early-stage startups alongside experienced angel investors.',
    trust: '75+ startups funded since 2022 · 2,000+ registered investors · SPV-based investing',
    circleEyebrow: 'Vetted Deals',
    circleValue: '7.5%',
    circleSub: 'Selected from 1,000+ startups',
  },
  {
    id: 1,
    titlePre: 'Co-Invest Alongside Marquee Angels &',
    titleAccent: 'SEBI-Registered Venture Funds',
    tags: '₹100 Cr AIF  |  22-Parameter Vetting  |  SPV Units  |  Quarterly Updates',
    subline:
      'Access curated early-stage rounds through deal-specific SPVs and the ₹100 Cr Growth Sense Venture Fund with full diligence packs upfront.',
    trust: '₹100 Cr Growth Sense Venture Fund · Closed July 2025 · SEBI Registered',
    circleEyebrow: '24-Month Survival',
    circleValue: '90%',
    circleSub: 'Portfolio operating at 24 months',
  },
  {
    id: 2,
    titlePre: 'Full Diligence Reports, Alignment &',
    titleAccent: 'Buy/Sell Secondary Liquidity',
    tags: 'Pitch Decks  |  Financials  |  Cap Tables  |  Secondary Liquidity',
    subline:
      'Review pitch decks, financials, and cap tables before you commit. Growth91 founders invest their own capital in every listed round.',
    trust: '5-step evaluation · 1,000+ startups evaluated · Buy/Sell secondary marketplace',
    circleEyebrow: '2025 Fintech Share',
    circleValue: '31%',
    circleSub: 'Largest sector in deal pipeline',
  },
];

export function Hero({ onOpenAuth }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[active];

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-white text-brand-950"
    >
      {/* Deep Navy Blue Hero Canvas (#0E0049 left to #1E2077 right) */}
      <div className="relative bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-12 sm:pt-36 sm:pb-16 text-white">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
            >
              {/* Left Column */}
              <div className="lg:col-span-7">
                {active === 0 ? (
                  <h1 className="font-sans text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                    {slide.titlePre}{' '}
                    <span className="text-amber-400">{slide.titleAccent}</span>
                  </h1>
                ) : (
                  <h2 className="font-sans text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                    {slide.titlePre}{' '}
                    <span className="text-amber-400">{slide.titleAccent}</span>
                  </h2>
                )}

                <p className="mt-4 text-sm font-semibold tracking-wide text-amber-300/90 sm:text-base">
                  {slide.tags}
                </p>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-indigo-100/85 sm:text-base">
                  {slide.subline}
                </p>

                {/* Single Primary CTA Button */}
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="inline-flex items-center gap-2.5 rounded-full bg-amber-500 px-8 py-4 text-sm font-bold text-brand-950 shadow-xl shadow-amber-500/20 transition-all hover:bg-amber-400 hover:-translate-y-0.5 cursor-pointer sm:text-base"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-4 text-xs font-medium text-indigo-200/80 sm:text-sm">
                    {slide.trust}
                  </p>
                </div>
              </div>

              {/* Right Animated Visual + Floating White Pills */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative flex h-72 w-72 sm:h-80 sm:w-80 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] shadow-2xl backdrop-blur-md">
                  {/* Slide-specific animated illustration */}
                  <div className="flex flex-col items-center justify-center text-center px-6">
                    {active === 0 && (
                      <motion.svg
                        viewBox="0 0 180 140"
                        className="h-32 w-40 mb-1"
                        fill="none"
                        aria-hidden="true"
                      >
                        {/* Rising Bars */}
                        {[
                          { x: 24, h: 36, delay: 0.05 },
                          { x: 56, h: 52, delay: 0.12 },
                          { x: 88, h: 72, delay: 0.19 },
                          { x: 120, h: 92, delay: 0.26 },
                        ].map((bar, idx) => (
                          <motion.rect
                            key={bar.x}
                            x={bar.x}
                            y={124 - bar.h}
                            width="22"
                            height={bar.h}
                            rx="5"
                            fill={idx === 3 ? '#FFA500' : 'rgba(255,255,255,0.88)'}
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.45, delay: bar.delay }}
                            style={{ transformOrigin: `${bar.x + 11}px 124px` }}
                          />
                        ))}
                        {/* Upward Arrow Curve */}
                        <motion.path
                          d="M18 76 C56 72, 102 52, 146 16"
                          stroke="#FFFFFF"
                          strokeWidth="6"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.7, delay: 0.25 }}
                        />
                        <motion.path
                          d="M128 16 L148 15 L146 35"
                          stroke="#FFFFFF"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.75 }}
                        />
                      </motion.svg>
                    )}

                    {active === 1 && (
                      <motion.svg
                        viewBox="0 0 180 140"
                        className="h-32 w-40 mb-1"
                        fill="none"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        aria-hidden="true"
                      >
                        {/* Top Hand */}
                        <path
                          d="M54 24 C74 14, 104 16, 124 28 L138 20 L146 32 L126 42 C104 34, 78 34, 58 40 Z"
                          stroke="#FFFFFF"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Money Bag */}
                        <path
                          d="M78 48 L102 48 L98 58 C114 66, 120 86, 112 102 C105 114, 75 114, 68 102 C60 86, 66 66, 82 58 Z"
                          fill="rgba(255,165,0,0.22)"
                          stroke="#FFFFFF"
                          strokeWidth="5"
                          strokeLinejoin="round"
                        />
                        <text
                          x="90"
                          y="93"
                          textAnchor="middle"
                          fill="#FFA500"
                          fontSize="24"
                          fontWeight="800"
                        >
                          $
                        </text>
                        {/* Cradle Hands */}
                        <path
                          d="M28 84 L48 112 C56 122, 72 126, 84 126"
                          stroke="#FFFFFF"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M152 84 L132 112 C124 122, 108 126, 96 126"
                          stroke="#FFFFFF"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                      </motion.svg>
                    )}

                    {active === 2 && (
                      <motion.svg
                        viewBox="0 0 180 140"
                        className="h-32 w-40 mb-1"
                        fill="none"
                        aria-hidden="true"
                      >
                        {/* Zigzag Rising Arrow */}
                        <motion.path
                          d="M24 72 L64 36 L94 56 L144 14"
                          stroke="#FFFFFF"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.65 }}
                        />
                        <motion.path
                          d="M126 14 L146 13 L145 33"
                          stroke="#FFFFFF"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.55 }}
                        />
                        {/* Dollar Coin */}
                        <circle cx="44" cy="100" r="22" stroke="#FFFFFF" strokeWidth="5" />
                        <text
                          x="44"
                          y="108"
                          textAnchor="middle"
                          fill="#FFA500"
                          fontSize="22"
                          fontWeight="800"
                        >
                          $
                        </text>
                        {/* Coin Stacks */}
                        {[0, 1, 2].map((i) => (
                          <rect
                            key={`s1-${i}`}
                            x="76"
                            y={108 - i * 13}
                            width="28"
                            height="10"
                            rx="5"
                            stroke="#FFFFFF"
                            strokeWidth="3.5"
                          />
                        ))}
                        {[0, 1, 2, 3].map((i) => (
                          <rect
                            key={`s2-${i}`}
                            x="114"
                            y={108 - i * 13}
                            width="28"
                            height="10"
                            rx="5"
                            stroke="#FFA500"
                            strokeWidth="3.5"
                          />
                        ))}
                      </motion.svg>
                    )}

                    <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-200">
                      {slide.circleEyebrow}
                    </p>
                    <p className="font-sans text-3xl font-extrabold text-[#FFA500] sm:text-4xl">
                      {slide.circleValue}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-indigo-100/85">
                      {slide.circleSub}
                    </p>
                  </div>

                  {/* Floating Pill 1 (Left) */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -left-4 sm:-left-8 top-12 rounded-xl bg-white px-3.5 py-2.5 shadow-xl flex items-center gap-2.5 text-brand-950"
                  >
                    <span className="text-lg font-extrabold text-amber-500">₹0</span>
                    <span className="text-[11px] font-semibold leading-tight text-slate-700">
                      Membership
                      <br />
                      Fee
                    </span>
                  </motion.div>

                  {/* Floating Pill 2 (Right) */}
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 3.6, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -right-4 sm:-right-8 top-16 rounded-xl bg-white px-3.5 py-2.5 shadow-xl flex items-center gap-2.5 text-brand-950"
                  >
                    <span className="text-base font-extrabold text-brand-950">75+</span>
                    <span className="text-[11px] font-semibold leading-tight text-slate-700">
                      Startups
                      <br />
                      Funded
                    </span>
                  </motion.div>

                  {/* Floating Pill 3 (Bottom) */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-4 rounded-xl bg-white px-4 py-2.5 shadow-xl flex items-center gap-2.5 text-brand-950"
                  >
                    <span className="text-sm font-extrabold text-amber-500">₹100 Cr</span>
                    <span className="text-[11px] font-semibold text-slate-700">
                      SEBI Venture Fund Closed
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 3-Dot Button Switcher */}
          <div className="mt-10 flex items-center justify-center gap-2.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Go to hero slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active === idx ? 'w-7 bg-amber-400' : 'w-2.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* "Built by industry experts" Strip on White */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-sans text-2xl font-extrabold text-brand-950 sm:text-3xl">
          Built by industry <span className="text-amber-500">experts</span>
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat, idx) => {
            const Icon = idx === 0 ? Users : idx === 1 ? TrendingUp : ShieldCheck;
            return (
              <div key={stat.label} className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F0EDFF] text-[#0E0049]">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-sans text-2xl font-extrabold text-brand-950 sm:text-3xl tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-600">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
