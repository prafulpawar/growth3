import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Layers, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function AuthPage({ mode = 'signin', onSwitchMode, onNavigate }) {
  const [submitted, setSubmitted] = useState(false);
  const [socialProvider, setSocialProvider] = useState(null);
  const isSignUp = mode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSocialProvider(null);
    setSubmitted(true);
  };

  const handleSocialAuth = (provider) => {
    setSocialProvider(provider);
    setSubmitted(true);
  };

  return (
    <section className="bg-cream-50/70 pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl grid grid-cols-1 lg:grid-cols-12">
          {/* Left Navy Blue Trust Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-950 via-brand-900 to-brand-950 p-8 sm:p-10 text-white flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                GROWTH91 INVESTOR DESK
              </p>
              <h1 className="mt-3 font-sans text-2xl font-extrabold leading-snug sm:text-3xl">
                {isSignUp
                  ? 'Start Co-Investing in Vetted Indian Startups'
                  : 'Welcome Back to Growth91'}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100/80">
                Growth91 is an Indian startup investment platform where investors co-invest in
                vetted early-stage startups alongside experienced angel investors.
              </p>

              <div className="mt-8 space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span className="text-indigo-100/90">
                    22-parameter diligence packs, financials &amp; cap tables upfront
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span className="text-indigo-100/90">
                    Deal-specific SPVs &amp; SEBI-registered Growth Sense Venture Fund
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span className="text-indigo-100/90">
                    75+ startups funded · 2,000+ registered investors
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-5 text-[11px] text-indigo-200/75">
              100% digital e-KYC (PAN, Aadhaar &amp; bank verification) in ~10 minutes.
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-10">
            {/* Mode Switch Tabs */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onSwitchMode('signin');
                }}
                className={`rounded-lg px-5 py-2 text-xs font-bold transition-all cursor-pointer ${
                  !isSignUp
                    ? 'bg-brand-950 text-white shadow-xs'
                    : 'text-slate-600 hover:text-brand-950'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onSwitchMode('signup');
                }}
                className={`rounded-lg px-5 py-2 text-xs font-bold transition-all cursor-pointer ${
                  isSignUp
                    ? 'bg-amber-500 text-brand-950 shadow-xs'
                    : 'text-slate-600 hover:text-brand-950'
                }`}
              >
                Get Started (Sign Up)
              </button>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 py-6 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-4 font-sans text-2xl font-extrabold text-brand-950">
                  {isSignUp ? 'Investor Account Created!' : 'Signed In Successfully'}
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  {socialProvider
                    ? `Authenticated via ${socialProvider}. You can now complete e-KYC and browse live startup deals on Growth91.`
                    : isSignUp
                    ? 'Your onboarding profile is ready. Complete your e-KYC and browse live startup deals on Growth91.'
                    : 'Welcome back! You can now explore live deals, diligence reports, and Buy/Sell listings.'}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('deals')}
                    className="rounded-xl bg-brand-950 px-6 py-3 text-xs font-bold text-white hover:bg-brand-800 cursor-pointer"
                  >
                    Browse Live Deals
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="rounded-xl border border-slate-200 px-6 py-3 text-xs font-bold text-brand-950 hover:bg-slate-50 cursor-pointer"
                  >
                    Back to Home
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="mt-7">
                {/* Social Media Login Buttons */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => handleSocialAuth('Google')}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-brand-950 hover:border-amber-400 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#EA4335"
                        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c6.9 0 9.1-4.8 9.1-7.3 0-.5-.1-.9-.1-1.3H12Z"
                      />
                    </svg>
                    Google
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSocialAuth('LinkedIn')}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-brand-950 hover:border-amber-400 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0A66C2] text-[10px] font-extrabold text-white">
                      in
                    </span>
                    LinkedIn
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSocialAuth('Apple')}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-brand-950 hover:border-amber-400 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.7.8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.1 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.4 1.2-2.4-.1-.1-2.6-1-2.6-4Zm-2.1-6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" />
                    </svg>
                    Apple
                  </button>
                </div>

                <div className="my-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    or continue with email
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-brand-950 focus:border-brand-950 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Investor Category
                      </label>
                      <select
                        defaultValue="Resident Indian"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-brand-950 focus:border-brand-950 focus:outline-none"
                      >
                        <option value="Resident Indian">Resident Indian</option>
                        <option value="NRI (FEMA)">NRI (NRO / NRE)</option>
                        <option value="HUF">HUF</option>
                        <option value="Company / Body Corporate">Company / Body Corporate</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="investor@domain.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-brand-950 focus:border-brand-950 focus:outline-none"
                  />
                </div>

                {isSignUp && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-brand-950 focus:border-brand-950 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-brand-950 focus:border-brand-950 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 text-sm font-bold text-brand-950 shadow-md shadow-amber-500/20 hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  {isSignUp ? 'Create Investor Account' : 'Sign In to Growth91'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
