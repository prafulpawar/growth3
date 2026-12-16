import React, { useState } from 'react';
import { ShieldCheck, FileSearch, TrendingUp, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { DISCOVER_QA } from '../data/landingData';
import { BrandLogo } from './BrandLogo';

const ICONS = [UsersIcon, ShieldCheck, TrendingUp];
function UsersIcon(props) {
  return <FileSearch {...props} />;
}

export function DiscoverSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="discover" className="bg-[#F7F7F7] py-16 sm:py-20 border-t border-slate-200/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Two-tone Heading + 3 Interactive Rows (Screenshot 3 inspiration) */}
          <div className="lg:col-span-6">
            <h2 className="font-sans text-3xl font-extrabold leading-tight text-brand-950 sm:text-4xl">
              Discover, Trust, <span className="text-amber-500">Invest</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              Founded in 2022 in Akola, Maharashtra by Sanjay Sarda and Jimish Kapadia, Growth91
              puts the full diligence pack in front of every investor.
            </p>

            <div className="mt-8 space-y-4">
              {DISCOVER_QA.map((item, idx) => {
                const Icon = ICONS[idx] || ShieldCheck;
                const isActive = activeIdx === idx;
                return (
                  <div
                    key={item.question}
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-2xl border p-4 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#1E2077]/30 bg-[#F0EDFF] shadow-xs'
                        : 'border-transparent bg-white hover:bg-[#F0EDFF]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0EDFF] text-[#0E0049]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-sans text-sm font-bold text-brand-950 sm:text-base">
                          {item.question}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <a
                href="#faq"
                className="inline-flex items-center justify-center rounded-xl bg-brand-950 px-7 py-3.5 text-xs font-bold text-white shadow-md hover:bg-brand-800 transition-colors"
              >
                Read all 10 investor FAQs
              </a>
            </div>
          </div>

          {/* Right: Clean Mobile Onboarding Mockup (Screenshot 3 inspiration) */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full max-w-[300px] rounded-[2.5rem] border-[7px] border-slate-100 bg-white p-5 shadow-2xl shadow-slate-200/80"
            >
              <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-slate-200" />
              <div className="flex justify-center">
                <BrandLogo textClassName="text-brand-950" />
              </div>
              <p className="mt-4 text-center text-sm font-bold text-brand-950">Let&apos;s get started</p>

              <div className="mt-5 space-y-2.5">
                {[
                  'Complete e-KYC (PAN & Aadhaar)',
                  'Review Pitch & DD Report',
                  'Commit to Deal SPV',
                  'Receive SPV Units',
                  'Track Quarterly Updates',
                ].map((step) => (
                  <div
                    key={step}
                    className="flex items-center gap-2.5 rounded-xl bg-[#F8F9FC] px-3.5 py-2.5 text-xs font-semibold text-brand-950"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-brand-950 py-2.5 text-center text-xs font-bold text-white">
                Create Investor Account
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
