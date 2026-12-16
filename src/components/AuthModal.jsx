import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function AuthModal({ mode, onClose, onSwitchMode }) {
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isSignUp = mode === 'signup';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-950/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <BrandLogo textClassName="text-brand-900" />

          {submitted ? (
            <div className="mt-6 text-center py-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-brand-900">
                {isSignUp ? 'Welcome to Growth91!' : 'Signed in successfully'}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {isSignUp
                  ? 'Your investor onboarding request has been received. Explore curated deals in your dashboard.'
                  : 'Redirecting you to live startup deals and portfolio insights.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-6 w-full rounded-xl bg-brand-900 py-3 text-sm font-bold text-white hover:bg-brand-800 cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-brand-900">
                {isSignUp ? 'Start Investing in Startups' : 'Welcome Back, Investor'}
              </h3>
              <p className="mt-1.5 text-sm text-slate-500">
                {isSignUp
                  ? 'Join 3,000+ registered investors backing India’s next unicorns.'
                  : 'Sign in to access live deals, memos, and your portfolio.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {isSignUp && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Aarav Mehta"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-800 focus:outline-none"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="investor@domain.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-800 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 text-sm font-bold text-white shadow-md shadow-amber-500/20 hover:bg-amber-600 transition-colors cursor-pointer"
                >
                  {isSignUp ? 'Create Investor Account' : 'Sign In'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <p className="mt-5 text-center text-xs text-slate-500">
                {isSignUp ? 'Already have an account?' : 'New to Growth91?'}{' '}
                <button
                  type="button"
                  onClick={() => onSwitchMode(isSignUp ? 'signin' : 'signup')}
                  className="font-bold text-brand-900 hover:text-amber-600 cursor-pointer"
                >
                  {isSignUp ? 'Sign In' : 'Get Started'}
                </button>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
