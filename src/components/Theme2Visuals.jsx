import React from 'react';
import { motion } from 'framer-motion';

export function Theme2Visual({ variant }) {
  if (variant === 'discover') {
    return (
      <div className="gsap-float rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
            5-STEP DILIGENCE ENGINE
          </span>
          <span className="text-[10px] font-bold text-brand-950">7.5% Selected</span>
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-auto" aria-hidden="true">
          <rect x="12" y="12" width="110" height="96" rx="10" fill="#FAF9F6" stroke="#CBD5E1" />
          <rect x="24" y="28" width="60" height="6" rx="3" fill="#0F0838" />
          <rect x="24" y="42" width="84" height="5" rx="2.5" fill="#94A3B8" />
          <motion.rect
            x="24"
            y="62"
            width="84"
            height="32"
            rx="6"
            fill="#FEF3C7"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          <text x="66" y="82" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="800">
            SPV UNITS
          </text>

          {[34, 52, 70, 90].map((h, idx) => (
            <motion.rect
              key={idx}
              x={148 + idx * 40}
              y={104 - h}
              width="24"
              height={h}
              rx="5"
              fill={idx === 3 ? '#FFA500' : '#0F0838'}
              animate={{ scaleY: [0.75, 1, 0.85, 1] }}
              style={{ transformOrigin: `${160 + idx * 40}px 104px` }}
              transition={{ duration: 2.6, delay: idx * 0.15, repeat: Infinity }}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'eligibility') {
    return (
      <div className="gsap-float rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <svg viewBox="0 0 320 100" className="w-full h-auto" aria-hidden="true">
          <rect x="10" y="12" width="128" height="76" rx="10" fill="#0F0838" />
          <circle cx="40" cy="44" r="13" fill="#FFA500" />
          <rect x="64" y="34" width="58" height="6" rx="3" fill="#fff" />
          <rect x="64" y="48" width="42" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
          <motion.path
            d="M 148 50 L 198 50"
            stroke="#FFA500"
            strokeWidth="3"
            strokeDasharray="5 5"
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
          <rect x="208" y="14" width="102" height="72" rx="10" fill="#FAF9F6" stroke="#FFA500" />
          <motion.circle
            cx="259"
            cy="42"
            r="13"
            fill="#FEF3C7"
            animate={{ scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <path d="M252 42 l5 5 l9 -9" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <text x="259" y="72" textAnchor="middle" fill="#0F0838" fontSize="9.5" fontWeight="700">
            e-KYC &amp; FEMA
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'risks') {
    return (
      <div className="gsap-float rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
            DIVERSIFICATION SPREAD
          </span>
          <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
        </div>
        <svg viewBox="0 0 320 96" className="w-full h-auto" aria-hidden="true">
          {[
            { label: 'S1', h: 32, color: '#0F0838' },
            { label: 'S2', h: 48, color: '#180E54' },
            { label: 'S3', h: 64, color: '#FFA500' },
            { label: 'S4', h: 42, color: '#0F0838' },
            { label: '+N', h: 70, color: '#D97706' },
          ].map((bar, i) => (
            <g key={bar.label}>
              <motion.rect
                x={30 + i * 56}
                y={76 - bar.h}
                width="34"
                height={bar.h}
                rx="6"
                fill={bar.color}
                animate={{ scaleY: [0.65, 1, 0.8, 1] }}
                style={{ transformOrigin: `${47 + i * 56}px 76px` }}
                transition={{ duration: 2.6, delay: i * 0.16, repeat: Infinity }}
              />
              <text x={47 + i * 56} y="91" textAnchor="middle" fill="#0F0838" fontSize="10" fontWeight="700">
                {bar.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'founders') {
    return (
      <div className="gsap-float rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-md">
        <svg viewBox="0 0 300 100" className="w-full h-auto" aria-hidden="true">
          {[28, 46, 62, 82].map((h, idx) => (
            <motion.rect
              key={idx}
              x={24 + idx * 46}
              y={88 - h}
              width="28"
              height={h}
              rx="5"
              fill={idx === 3 ? '#FFA500' : 'rgba(255,255,255,0.25)'}
              animate={{ scaleY: [0.7, 1, 0.85, 1] }}
              style={{ transformOrigin: `${38 + idx * 46}px 88px` }}
              transition={{ duration: 2.4, delay: idx * 0.15, repeat: Infinity }}
            />
          ))}
          <motion.circle
            cx="248"
            cy="52"
            r="20"
            fill="#FFA500"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          />
          <text x="248" y="58" textAnchor="middle" fill="#080424" fontSize="16" fontWeight="800">
            ₹
          </text>
        </svg>
      </div>
    );
  }

  return null;
}
