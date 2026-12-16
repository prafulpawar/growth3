import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageSquare, X, Send, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { SectionBg } from './SectionBg';

export function Theme2Footer({ onOpenAuth, onNavigate }) {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState('');
  const [chatSent, setChatSent] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyDone, setNotifyDone] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatMsg.trim()) return;
    setChatSent(true);
    setChatMsg('');
    setTimeout(() => setChatSent(false), 3500);
  };

  const handleNotifySubmit = (e) => {
    e.preventDefault();
    if (!notifyEmail.trim()) return;
    setNotifyDone(true);
    setNotifyEmail('');
  };

  return (
    <>
      {/* 18. Join Us CTA (#F0EDFF on #F7F7F7) */}
      <section className="relative overflow-hidden border-t border-slate-200 bg-[#F7F7F7] py-14 sm:py-16 text-[#0E0049]">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-3xl font-bold leading-tight text-[#1E135C] sm:text-4xl">
                Join Us to Invest in Startups in India and Support Breakthrough Ventures
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Founded by Sanjay Sarda and Jimish Kapadia, with 27 years of combined experience in
                banking and venture investing — their own capital goes into every deal on the
                platform, alongside 2,000+ registered investors.
              </p>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E135C] hover:text-amber-600 transition-colors cursor-pointer"
              >
                Explore live deals →
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                <p className="text-sm font-bold text-[#1E135C]">
                  Get notified when a new deal opens
                </p>
                {notifyDone ? (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2.5 text-xs text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Subscribed! You&apos;ll receive the diligence pack for our next deal.</span>
                  </div>
                ) : (
                  <form onSubmit={handleNotifySubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="email"
                      required
                      value={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E135C] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-lg bg-[#1E135C] px-5 py-2.5 text-xs font-bold text-white hover:bg-amber-500 hover:text-brand-950 transition-colors cursor-pointer"
                    >
                      Get Started
                    </button>
                  </form>
                )}
                <p className="mt-2.5 text-[11px] text-slate-500">
                  No spam. One email per deal, with the diligence pack inside.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Royal Indigo Footer (#29176F) End-to-End with 3 Aligned Columns */}
      <footer id="footer" className="relative overflow-hidden bg-[#29176F] text-white">
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BrandLogo textClassName="text-white" onClick={() => onNavigate('theme2')} />
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-indigo-100/80">
                Growth91 is an Indian startup investment platform where investors co-invest in
                vetted early-stage startups alongside experienced angel investors.
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                {[
                  { label: 'X', text: '𝕏' },
                  { label: 'Instagram', text: 'IG' },
                  { label: 'LinkedIn', text: 'in' },
                  { label: 'Facebook', text: 'f' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#footer"
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs font-semibold text-indigo-100 hover:border-amber-400 hover:text-amber-400 transition-colors"
                  >
                    {s.text}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">
                  PLATFORM
                </p>
                <ul className="mt-4 space-y-2.5 text-xs text-indigo-100/90">
                  <li>
                    <a href="#deals" onClick={() => onNavigate('deals')} className="hover:text-amber-400">
                      Live Deals
                    </a>
                  </li>
                  <li>
                    <a href="#buy-sell" onClick={() => onNavigate('buy-sell')} className="hover:text-amber-400">
                      Buy/Sell Marketplace
                    </a>
                  </li>
                  <li>
                    <a href="#future-unicorns" onClick={() => onNavigate('future-unicorns')} className="hover:text-amber-400">
                      Future Unicorns
                    </a>
                  </li>
                  <li>
                    <a href="#founders" onClick={() => onNavigate('founders')} className="hover:text-amber-400">
                      For Founders
                    </a>
                  </li>
                  <li>
                    <a href="#resources" onClick={() => onNavigate('resources')} className="hover:text-amber-400">
                      How It Works
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">
                  COMPANY
                </p>
                <ul className="mt-4 space-y-2.5 text-xs text-indigo-100/90">
                  <li>
                    <a href="#about" onClick={() => onNavigate('about')} className="hover:text-amber-400">
                      About Growth91
                    </a>
                  </li>
                  <li>
                    <a href="#about" onClick={() => onNavigate('about')} className="hover:text-amber-400">
                      Founders &amp; Team
                    </a>
                  </li>
                  <li>
                    <a href="#deals" onClick={() => onNavigate('deals')} className="hover:text-amber-400">
                      Track Record
                    </a>
                  </li>
                  <li>
                    <a href="#founders" onClick={() => onNavigate('founders')} className="hover:text-amber-400">
                      Investor Stories
                    </a>
                  </li>
                  <li>
                    <a href="#blog" onClick={() => onNavigate('blog')} className="hover:text-amber-400">
                      Blog &amp; Guides
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">
                  LEGAL &amp; CONTACT
                </p>
                <div className="mt-4 space-y-2 text-xs text-indigo-100/90">
                  <p className="font-bold text-white">Growth Sense Private Limited</p>
                  <p className="text-indigo-200/75">CIN: U65901GJ2022PTC116512</p>
                  <p className="text-indigo-200/80">
                    Registered office: Akola, Maharashtra 444801, India
                  </p>
                  <p>
                    <a href="mailto:invest@growth91.com" className="hover:text-amber-400">
                      invest@growth91.com
                    </a>
                  </p>
                  <p className="pt-1">
                    <a href="#resources" onClick={() => onNavigate('resources')} className="font-semibold text-amber-400 hover:underline">
                      Regulatory &amp; Risk Disclosure →
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6">
            <p className="text-[11px] leading-relaxed text-indigo-200/70">
              Growth91 is a startup investment platform and is not a SEBI-registered investment
              adviser; it does not provide investment advice. Startups are high-risk, illiquid
              investments and you can lose your entire investment. Past performance does not
              guarantee future returns. All figures on this page are as of 30 September 2026 and
              are reviewed quarterly.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-indigo-200/80 sm:flex-row">
            <p>© Growth91 2026. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <a href="#ways-to-invest" className="hover:text-amber-400">Invest</a>
              <a href="#how-it-works" className="hover:text-amber-400">How it works</a>
              <a href="#faq" className="hover:text-amber-400">Learn</a>
              <button type="button" onClick={() => onOpenAuth('signin')} className="hover:text-amber-400 cursor-pointer">
                Log in
              </button>
              <a href="#understand-risks" className="hover:text-amber-400">Terms &amp; Conditions</a>
              <a href="#understand-risks" className="hover:text-amber-400">Privacy Policy</a>
              <a href="#for-founders" className="hover:text-amber-400">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand-900 text-white shadow-xl ring-2 ring-white/20 hover:bg-amber-500 hover:text-brand-950 cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="fixed bottom-5 right-5 z-40">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between bg-brand-950 px-4 py-3 text-white">
                <div>
                  <p className="text-sm font-bold">Growth91 Investor Desk</p>
                  <p className="text-[11px] text-indigo-200">Typically replies in a few minutes</p>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close chat"
                  className="rounded-lg p-1 text-indigo-200 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-4 text-xs text-slate-600 space-y-3">
                <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
                  Hi! Looking to explore live startup deals or our SEBI-registered AIF funds? Ask us
                  anything.
                </div>
                {chatSent && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-emerald-700 font-medium">
                    Thanks! Our investor relations team will reach out shortly.
                  </div>
                )}
                <form onSubmit={handleChatSubmit} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={chatMsg}
                    onChange={(e) => setChatMsg(e.target.value)}
                    placeholder="Type your question..."
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-brand-800 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-brand-950 hover:bg-amber-400 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Open investor support chat"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-900 text-white shadow-xl ring-2 ring-white/20 hover:bg-amber-500 hover:text-brand-950 cursor-pointer"
        >
          {chatOpen ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
        </button>
      </div>
    </>
  );
}
