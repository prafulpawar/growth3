import React, { useState } from 'react';
import { Calendar, User, ArrowUpRight, Search, Heart } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/pagesData';
import { InsightsSection } from '../components/InsightsSection';
import { AnimatedEyebrow } from '../components/AnimatedEyebrow';
import { SectionBg } from '../components/SectionBg';

const CATEGORIES = ['All', 'Startup News & Alerts', 'Investment Guide'];

export function BlogPage() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState({});

  const toggleSave = (title) => {
    setSaved((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const articles = BLOG_ARTICLES.filter((a) => {
    const matchesCat = selectedCat === 'All' || a.category === selectedCat;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const featured = BLOG_ARTICLES[3] || BLOG_ARTICLES[0];

  return (
    <div>
      {/* Navy Blue Journal Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E0049] to-[#1E2077] pt-28 pb-14 sm:pt-36 sm:pb-16 text-white">
        <SectionBg variant="insights" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <AnimatedEyebrow text="THE GROWTH91 JOURNAL" dark />
            <h1 className="mt-3 font-sans text-4xl font-extrabold tracking-tight sm:text-5xl">
              Startup questions. <span className="text-amber-400">Clearer answers.</span>
            </h1>
            <p className="mt-3 text-base text-indigo-100/85">
              Practical guides on SEBI angel fund rules, SPV syndicates, capital gains taxation, and
              building a diversified angel portfolio.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Lead Card + Search & Filter Bar (Screenshots 8–10 inspiration) */}
      <section className="bg-cream-50/70 py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Featured Article Banner */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-gradient-to-br from-brand-950 to-brand-800 p-8 text-white flex flex-col justify-between min-h-[220px]">
              <span className="self-start rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-950">
                FEATURED GUIDE
              </span>
              <div>
                <p className="font-sans text-2xl font-extrabold text-amber-400">₹2 Lakh</p>
                <p className="mt-1 text-xs text-indigo-100/80">
                  Beginner&apos;s Sample Angel Portfolio Blueprint
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
                  A GOOD PLACE TO START · 6 MIN READ
                </p>
                <h2 className="mt-2 font-sans text-2xl font-extrabold leading-snug text-brand-950 sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{featured.excerpt}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="font-bold text-brand-950">By {featured.author}</span>
                <span className="font-bold text-amber-600 inline-flex items-center gap-1">
                  Read on Growth91 <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Search & Category Filter Row */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Try SPV, SEBI, or tax..."
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-brand-950 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    selectedCat === cat
                      ? 'bg-amber-500 text-brand-950'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-amber-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Bookmarkable Article Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
              const isSaved = !!saved[article.title];
              return (
                <article
                  key={article.title}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="rounded bg-amber-50 px-2.5 py-1 font-bold text-amber-800">
                        {article.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSave(article.title)}
                        aria-label="Save article"
                        className="rounded-full p-1.5 text-slate-400 hover:bg-amber-50 hover:text-amber-500 cursor-pointer"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isSaved ? 'fill-amber-500 text-amber-500' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <h3 className="mt-4 font-sans text-lg font-extrabold leading-snug text-brand-950 group-hover:text-amber-600 transition-colors">
                      {article.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                      <User className="h-3.5 w-3.5 text-amber-600" />
                      {article.author}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Calendar className="h-3 w-3" />
                      {article.date}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <InsightsSection />
    </div>
  );
}
