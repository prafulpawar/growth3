import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ALL_FAQS } from '../data/landingData';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';
import { AnimatedVisual } from './AnimatedVisual';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <SectionBg variant="faq" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <AnimatedEyebrow text="10 INVESTOR FAQS" />
            <h2 className="mt-3.5 font-editorial text-3xl font-bold leading-snug tracking-tight text-brand-950">
              Frequently Asked Questions About Investing in Startups in India
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear answers on minimum investment, SPV structures, NRI eligibility, fees, and exit
              timelines.
            </p>
            <AnimatedVisual variant="faq" />
          </motion.div>

          <div className="lg:col-span-8 space-y-3">
            {ALL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: 'easeOut' }}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-amber-400 bg-cream-50/80 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-bold text-brand-950 sm:text-[15px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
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
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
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
  );
}
