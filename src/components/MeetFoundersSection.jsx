import React from 'react';
import { FOUNDERS } from '../data/landingData';
import { SectionBg } from './SectionBg';
import { AnimatedEyebrow } from './AnimatedEyebrow';

export function MeetFoundersSection() {
  return (
    <section id="founders" className="relative overflow-hidden bg-cream-50 py-16 sm:py-20">
      <SectionBg variant="founders" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <AnimatedEyebrow text="LEADERSHIP" />
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
              Meet the Founders
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Growth91, founded by Sanjay Sarda and Jimish Kapadia in 2022, invests its own capital
            in every deal it lists.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FOUNDERS.map((founder) => (
            <div
              key={founder.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-950 font-sans text-sm font-bold text-amber-400">
                      {founder.initials}
                    </div>
                    <div>
                      <h3 className="font-sans text-base font-bold text-brand-950">
                        {founder.name}
                      </h3>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-600">
                        {founder.role}
                      </p>
                    </div>
                  </div>

                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${founder.name} LinkedIn`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-xs font-bold text-brand-950 hover:border-amber-400 hover:bg-amber-50"
                  >
                    in
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {founder.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600">
          <span className="font-bold text-brand-950">Investment committee &amp; advisory:</span>{' '}
          Asit Oberoi and other active contributors who shape each listing decision.
        </div>
      </div>
    </section>
  );
}
