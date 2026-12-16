import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';

export function ForFoundersSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="for-founders"
      className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] py-14 sm:py-16 text-white border-b border-white/10"
    >
      <SectionBg variant="for-founders" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <AnimatedEyebrow text="FOR FOUNDERS" dark />
            <h2 className="mt-2.5 font-editorial text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Raising Funds? For Founders
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-indigo-100/85 sm:text-base">
              Are you a founder raising a seed or pre-Series A round? Growth91 has funded 75+
              startups and connects them with 2,000+ vetted investors. Submit your startup for the
              22-point evaluation — most applications receive a decision within 4–6 weeks.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm">
              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h3 className="mt-3 text-base font-bold text-white">
                    Application Received
                  </h3>
                  <p className="mt-1.5 text-xs text-indigo-100/80">
                    Our deal sourcing team will review your startup for the 22-point evaluation and
                    respond within 4–6 weeks.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-amber-400 hover:underline cursor-pointer"
                  >
                    Submit another startup
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-medium text-indigo-200 mb-1">
                        Your name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        className="w-full rounded-lg border border-white/15 bg-brand-950/60 px-3 py-2 text-xs text-white placeholder:text-indigo-300/50 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-indigo-200 mb-1">
                        Startup name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Company"
                        className="w-full rounded-lg border border-white/15 bg-brand-950/60 px-3 py-2 text-xs text-white placeholder:text-indigo-300/50 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-indigo-200 mb-1">
                        Work email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@startup.in"
                        className="w-full rounded-lg border border-white/15 bg-brand-950/60 px-3 py-2 text-xs text-white placeholder:text-indigo-300/50 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-indigo-200 mb-1">
                        Stage
                      </label>
                      <select
                        defaultValue="Seed"
                        className="w-full rounded-lg border border-white/15 bg-brand-950/90 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                      >
                        <option value="Angel">Angel</option>
                        <option value="Seed">Seed</option>
                        <option value="Pre-Series A">Pre-Series A</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-amber-500 py-2.5 text-xs font-bold text-brand-950 transition-colors hover:bg-amber-400 cursor-pointer"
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
  );
}
