import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Eye,
  Filter,
  Scale,
  Calendar,
} from 'lucide-react';
import {
  HERO_STATS,
  DISCOVER_QA,
  HOW_IT_WORKS_STEPS,
  FUNDED_STARTUPS,
  DATA_DRIVEN_STATS,
  AT_A_GLANCE_FACTS,
  WHY_INVEST_CARDS,
  WAYS_COMPARISON_ROWS,
  ELIGIBILITY_ITEMS,
  FOUNDERS,
  TESTIMONIALS,
  FEATURED_IN,
  BLOG_POSTS,
  RISK_ITEMS,
  ALL_FAQS,
} from '../data/landingData';

const WHY_ICONS = { Eye, Filter, Scale };

export function Theme2Page({ onOpenAuth }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [testimonialOffset, setTestimonialOffset] = useState(0);
  const [founderSubmitted, setFounderSubmitted] = useState(false);

  const orderedTestimonials = [
    TESTIMONIALS[testimonialOffset],
    TESTIMONIALS[(testimonialOffset + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialOffset + 2) % TESTIMONIALS.length],
  ];

  return (
    <div className="bg-white text-slate-900">
      {/* 1. HERO (Exact Page 3 Spec: Left Editorial H1, Subline, 2 Buttons, 4-Col Bottom Stats) */}
      <section
        id="home"
        className="bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-14 pb-12 sm:pt-20 sm:pb-16 text-white"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
              INDIA&apos;S STARTUP CO-INVESTMENT PLATFORM · SINCE 2022
            </p>
            <h1 className="mt-4 font-editorial text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.75rem]">
              Invest in Startups in India and Tap Into High-Growth Ventures
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-indigo-100/85 sm:text-lg">
              Growth91 is an Indian startup investment platform where investors co-invest in vetted
              early-stage startups alongside experienced angel investors.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-brand-950 hover:bg-amber-400 transition-colors cursor-pointer"
              >
                Get Started
              </button>
              <a
                href="#how-it-works"
                className="rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                See how it works
              </a>
            </div>

            <p className="mt-6 text-xs font-medium text-indigo-200/75 sm:text-sm">
              75+ startups funded since 2022 · 2,000+ registered investors · SPV-based investing
            </p>
          </div>

          <div className="mt-12 border-t border-white/15 pt-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-editorial text-2xl font-bold text-white sm:text-3xl tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-indigo-200/75">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. DISCOVER, TRUST, INVEST (Exact Page 5 Spec: Left Summary + Right 3 Stacked Q&A Cards) */}
      <section id="discover" className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
                ABOUT GROWTH91
              </p>
              <h2 className="mt-2.5 font-editorial text-3xl font-bold leading-tight text-brand-950 sm:text-4xl">
                Discover, Trust, Invest in the Future of Indian Startups
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Founded in 2022 in Akola, Maharashtra by Sanjay Sarda and Jimish Kapadia, Growth91
                puts the full diligence pack in front of every investor.
              </p>
              <a
                href="#faq"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:underline"
              >
                Read all 10 investor FAQs →
              </a>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {DISCOVER_QA.map((item) => (
                <div
                  key={item.question}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <h3 className="font-sans text-base font-bold text-brand-950">{item.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW GROWTH91 WORKS (Exact Page 6 Spec: 5 Numbered Horizontal Columns) */}
      <section id="how-it-works" className="bg-white py-16 sm:py-20 border-y border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
              HOW IT WORKS
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              How to Invest in Startups with Growth91
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              Five steps from sign-up to exit. The same process is used by all 2,000+ registered
              investors on the platform.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-400 bg-amber-50 text-xs font-bold text-amber-700">
                  {item.step}
                </div>
                <h3 className="mt-4 font-sans text-sm font-bold text-brand-950">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STARTUPS FUNDED (Exact Page 6 Spec: 6-Card 3x2 Portfolio Grid) */}
      <section id="funded-startups" className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                Startups Funded on Growth91, Backed by Marquee Angels
              </h2>
              <p className="mt-2.5 text-sm text-slate-600">
                Every company below is a live portfolio company with a documented round — sector,
                stage, year and the angels who co-invested alongside Growth91.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="shrink-0 text-xs font-bold text-amber-600 hover:underline cursor-pointer"
            >
              View all 75+ funded startups →
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FUNDED_STARTUPS.map((company) => (
              <article
                key={company.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <div>
                  <p className={`text-xl ${company.logoStyle}`}>{company.name}</p>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-600">
                    {company.meta}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{company.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 space-y-1.5">
                  <p className="text-xs text-slate-500">{company.angels}</p>
                  {company.outcome && (
                    <p className="text-xs font-semibold text-amber-600">{company.outcome}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="pt-1 text-xs font-bold text-brand-950 hover:text-amber-600 cursor-pointer"
                  >
                    Read case study →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DATA-DRIVEN DECISIONS (Exact Page 7 Spec: Dark 4-Stat Band) */}
      <section className="bg-brand-950 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              INVESTMENT STRATEGY
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold sm:text-4xl">
              Data-Driven Decisions
            </h2>
            <p className="mt-3 text-sm text-indigo-100/80">
              Every startup is scored on 22 parameters, including founder track record, market size,
              unit economics and valuation. Fewer than 8% pass.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DATA_DRIVEN_STATS.map((item) => (
              <div
                key={item.value}
                className="rounded-xl border border-white/15 bg-white/[0.04] p-6"
              >
                <p className="font-editorial text-3xl font-bold text-amber-400">{item.value}</p>
                <p className="mt-2.5 text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-xs text-indigo-200/70">{item.date}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-indigo-200/70">
            Figures as of 30 September 2026. Past performance does not guarantee future returns.{' '}
            <a href="#understand-risks" className="underline hover:text-amber-300">
              See methodology &amp; risk disclosure →
            </a>
          </p>
        </div>
      </section>

      {/* 6. GROWTH91 AT A GLANCE (Exact Page 8 Spec: Left KEY FACTS + Right 2-Col Key-Value Grid) */}
      <section className="bg-cream-50 py-16 sm:py-20 border-b border-slate-200/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
                KEY FACTS
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                Growth91 at a Glance
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                The facts, as key-value pairs, exactly as they&apos;d appear in a regulatory filing
                or a due-diligence summary. Verified quarterly.
              </p>
            </div>

            <div className="lg:col-span-8">
              <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {AT_A_GLANCE_FACTS.map((fact) => (
                  <div key={fact.label} className="border-b border-slate-200 pb-3">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-brand-950">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY INVEST IN STARTUPS IN INDIA WITH US (Exact Page 9 Spec: 3 Equal Cards + Amber Proof Pill) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              Why Invest in Startups in India with Us
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              Three reasons, each with a verifiable proof point — not marketing adjectives.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_INVEST_CARDS.map((card) => {
              const Icon = WHY_ICONS[card.icon] || Eye;
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-cream-50/70 p-6"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-950 text-amber-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-sans text-base font-bold text-brand-950">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5">
                    <p className="text-xs font-semibold text-amber-900">{card.proof}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. WAYS TO INVEST IN STARTUPS IN INDIA (Exact Page 10 Spec: 4-Route Table) */}
      <section id="ways-to-invest" className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              Ways to Invest in Startups in India
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              Four routes to startup investing, side by side. Figures for the other routes are
              typical market values, quoted neutrally — including where Growth91 fits and where it
              doesn&apos;t.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-cream-50">
                  <th className="py-4 px-5" />
                  <th className="py-4 px-4 font-bold text-brand-950">Direct angel</th>
                  <th className="py-4 px-4 font-bold text-brand-950">Angel network</th>
                  <th className="py-4 px-4 font-bold text-brand-950">Angel fund (SEBI AIF)</th>
                  <th className="bg-brand-950 py-4 px-5 text-white">
                    <span className="font-bold">Growth91</span>{' '}
                    <span className="ml-1 text-[10px] font-bold uppercase text-amber-400">
                      THIS PLATFORM
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {WAYS_COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-3.5 px-5 font-semibold text-brand-950">{row.criterion}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.direct}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.network}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.fund}</td>
                    <td className="bg-brand-950 py-3.5 px-5 font-semibold text-white">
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

      {/* 9. WHO CAN INVEST WITH GROWTH91 (Exact Page 10 Spec: Left Eligibility + Right 4 Stacked Rows) */}
      <section className="bg-cream-50 py-16 sm:py-20 border-y border-slate-200/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
                ELIGIBILITY
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                Who Can Invest with Growth91
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Growth91 is open to resident Indian individuals, NRIs, HUFs and companies who
                complete KYC. You need a PAN, Aadhaar and a bank account in your name. NRI
                investments go through an NRO/NRE account, subject to FEMA rules. Accredited investor
                status is not required for SPV-based deals.{' '}
                <a href="#faq" className="font-semibold text-amber-600 hover:underline">
                  See the FAQ for investment amounts →
                </a>
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {ELIGIBILITY_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white px-5 py-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <div>
                    <h3 className="text-sm font-bold text-brand-950">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-600">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. MEET THE FOUNDERS (Exact Page 11 Spec: 3 Founder Cards + Advisory Note) */}
      <section id="founders" className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
            Meet the Founders
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Growth91, founded by Sanjay Sarda and Jimish Kapadia in 2022, invests its own capital
            in every deal it lists.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FOUNDERS.map((f) => (
              <div
                key={f.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-950 text-xs font-bold text-white">
                      {f.initials}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-brand-950">{f.name}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                        {f.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">{f.bio}</p>
                </div>
                <a
                  href={f.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-brand-950 hover:text-amber-600"
                >
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-brand-950 text-[10px] font-bold text-white">
                    in
                  </span>
                  LinkedIn
                </a>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">
            Investment committee &amp; advisory: Asit Oberoi and other active contributors who shape
            each listing decision.
          </p>
        </div>
      </section>

      {/* 11. WHAT OUR INVESTORS SAY (Exact Page 12 Spec: 3-Col Carousel) */}
      <section className="bg-white py-16 sm:py-20 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              What Our Investors Say About Growth91
            </h2>
          </div>

          <div className="relative mt-10">
            <button
              type="button"
              onClick={() =>
                setTestimonialOffset((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-brand-950 text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setTestimonialOffset((p) => (p + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-brand-950 text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {orderedTestimonials.map((t) => (
                <article
                  key={t.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">{t.quote}</p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-950 text-xs font-bold text-white">
                        {t.initials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-brand-950">{t.name}</p>
                        <p className="text-xs text-slate-500">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                    <a
                      href={t.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-brand-950 hover:text-amber-600"
                    >
                      in
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. AS FEATURED IN (Exact Page 11 Spec) */}
      <section className="bg-cream-50 py-10 border-y border-slate-200/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            AS FEATURED IN
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {FEATURED_IN.map((pub) => (
              <span key={pub} className="font-editorial text-lg font-bold text-slate-500">
                {pub}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 13. LATEST NEWS AND TRENDS (Exact Page 12 Spec: 3-Col Blog Cards with Named Authors) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
              Latest News and Trends in Indian Startup Investments
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Stay informed about the latest news, trends, and insights on investing in Indian
              startups through our expert-curated guides.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.title}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div>
                  <div className={`bg-gradient-to-br ${post.accent} p-5 border-b border-slate-100`}>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-950">
                      {post.tag}
                    </span>
                    <p className="mt-2 font-editorial text-lg font-bold text-brand-950">
                      {post.title}
                    </p>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded bg-indigo-50 px-2.5 py-1 font-semibold text-brand-900">
                        {post.category}
                      </span>
                      <span className="font-medium text-slate-600">By {post.author}</span>
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.date}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. GROWTH91 INSIGHTS (Exact Page 13 Spec) */}
      <section className="bg-brand-950 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                ORIGINAL DATA
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold">Growth91 Insights</h2>
              <p className="mt-3 text-sm text-indigo-100/80">
                Findings from our own deal data — the same numbers we use when we score a 22-point
                evaluation.
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/15 bg-white/[0.04] p-6">
                <p className="font-editorial text-3xl font-bold text-amber-400">31%</p>
                <p className="mt-2 text-xs text-indigo-100/85 sm:text-sm">
                  of the 1,000+ startups evaluated in 2025 were in fintech — the largest single
                  sector in Growth91&apos;s pipeline.
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.04] p-6">
                <p className="font-editorial text-3xl font-bold text-amber-400">₹18 Cr</p>
                <p className="mt-2 text-xs text-indigo-100/85 sm:text-sm">
                  median seed pre-money valuation of the deals listed in 2025, up 14% from the 2024
                  median.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15. UNDERSTAND THE RISKS (Exact Page 13 Spec: Left Narrative + Right 3 Stacked Risk Cards) */}
      <section id="understand-risks" className="bg-cream-50 py-16 sm:py-20 border-b border-slate-200/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
                PLAIN-LANGUAGE RISK
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-brand-950 sm:text-4xl">
                Understand the Risks
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Startup investing carries high risk. Many early-stage startups fail, investments are
                illiquid for years, and your stake can be diluted in later rounds. Invest only money
                you can lock away long-term, and spread it across several startups.
              </p>
              <a
                href="#footer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-600 hover:underline"
              >
                Read our full risk disclosure →
              </a>
            </div>
            <div className="lg:col-span-7 space-y-3">
              {RISK_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-4"
                >
                  <h3 className="text-sm font-bold text-brand-950">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 16. FAQ (Exact Page 15 Spec: 2-Col Card with All 10 Questions) */}
      <section id="faq" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-editorial text-2xl font-bold text-brand-950 sm:text-3xl">
                  Frequently Asked Questions About Investing in Startups in India
                </h2>
              </div>
              <div className="lg:col-span-8 divide-y divide-slate-200">
                {ALL_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 py-1 text-left cursor-pointer"
                      >
                        <span className="text-sm font-bold text-brand-950 sm:text-[15px]">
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
                            <p className="pt-2 text-sm leading-relaxed text-slate-600">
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
        </div>
      </section>

      {/* 17. RAISING FUNDS? FOR FOUNDERS (Exact Page 15 Spec: Left Text + Right 4-Field Form) */}
      <section className="bg-brand-950 py-14 text-white border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                FOR FOUNDERS
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold sm:text-4xl">
                Raising Funds? For Founders
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100/85">
                Are you a founder raising a seed or pre-Series A round? Growth91 has funded 75+
                startups and connects them with 2,000+ vetted investors. Submit your startup for
                the 22-point evaluation — most applications receive a decision within 4–6 weeks.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6">
                {founderSubmitted ? (
                  <p className="py-4 text-center text-sm font-bold text-amber-300">
                    Application received — our team will review and respond within 4–6 weeks.
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFounderSubmitted(true);
                    }}
                    className="space-y-3"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        className="rounded-lg border border-white/15 bg-brand-950/60 px-3 py-2 text-xs text-white placeholder:text-indigo-300/50 focus:border-amber-400 focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Company"
                        className="rounded-lg border border-white/15 bg-brand-950/60 px-3 py-2 text-xs text-white placeholder:text-indigo-300/50 focus:border-amber-400 focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        placeholder="you@startup.in"
                        className="rounded-lg border border-white/15 bg-brand-950/60 px-3 py-2 text-xs text-white placeholder:text-indigo-300/50 focus:border-amber-400 focus:outline-none"
                      />
                      <select
                        defaultValue="Seed"
                        className="rounded-lg border border-white/15 bg-brand-950/90 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                      >
                        <option value="Angel">Angel</option>
                        <option value="Seed">Seed</option>
                        <option value="Pre-Series A">Pre-Series A</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-lg bg-amber-500 py-2.5 text-xs font-bold text-brand-950 hover:bg-amber-400 cursor-pointer"
                    >
                      Apply to raise on Growth91
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
