import React from 'react';
import { Calendar, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/landingData';

export function BlogSection() {
  return (
    <section id="blog" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Screenshot 9 (Bazaar Basics) inspired header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-sans text-3xl font-extrabold text-brand-950 sm:text-4xl">
              Latest News &amp; <span className="text-amber-500">Startup Guides</span>
            </h2>
          </div>
          <p className="max-w-xs text-xs text-slate-500 sm:text-right">
            Curated by Growth91 founders for angel &amp; early-stage investors
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                {/* Dark Indigo Thumbnail Card */}
                <div className="bg-gradient-to-r from-[#0E0049] to-[#1E2077] p-6 text-white min-h-[160px] flex flex-col justify-between">
                  <span className="self-start rounded-full bg-amber-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-950">
                    {post.tag}
                  </span>
                  <h3 className="mt-4 font-sans text-lg font-extrabold leading-snug text-white">
                    {post.title}
                  </h3>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded bg-amber-50 px-2.5 py-0.5 font-bold text-amber-700">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-medium text-slate-600 inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-brand-950" />
                    By <strong className="text-brand-950">{post.author}</strong> · {post.authorCred}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#faq"
            className="inline-flex items-center justify-center rounded-xl bg-brand-950 px-8 py-3 text-xs font-bold text-white hover:bg-brand-800 transition-colors"
          >
            Explore All Guides
          </a>
        </div>
      </div>
    </section>
  );
}
