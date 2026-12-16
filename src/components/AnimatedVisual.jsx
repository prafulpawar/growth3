import React from 'react';
import { motion } from 'framer-motion';

export function AnimatedVisual({ variant }) {
  if (variant === 'discover') {
    return (
      <div className="gsap-float mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
            LIVE DILIGENCE PACK
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-brand-950">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
            SPV Ready
          </span>
        </div>
        <svg viewBox="0 0 320 140" className="mt-3 w-full h-auto" aria-hidden="true">
          {/* Document Stack */}
          <rect x="18" y="18" width="96" height="106" rx="10" fill="#FAF9F6" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="30" y="34" width="52" height="6" rx="3" fill="#0F0838" />
          <rect x="30" y="48" width="72" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="30" y="60" width="60" height="5" rx="2.5" fill="#CBD5E1" />
          <motion.rect
            x="30"
            y="78"
            width="68"
            height="28"
            rx="6"
            fill="#FEF3C7"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          <text x="64" y="96" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="800">
            DD PACK
          </text>

          {/* Animated Growth Bars */}
          {[36, 54, 72, 94].map((h, idx) => (
            <motion.rect
              key={idx}
              x={145 + idx * 38}
              y={118 - h}
              width="24"
              height={h}
              rx="5"
              fill={idx === 3 ? '#FFA500' : '#0F0838'}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              style={{ transformOrigin: `${157 + idx * 38}px 118px` }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            />
          ))}

          {/* Upward Arrow */}
          <motion.path
            d="M 150 92 Q 210 72 285 22"
            fill="none"
            stroke="#FFA500"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'eligibility') {
    return (
      <div className="gsap-float mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <svg viewBox="0 0 320 110" className="w-full h-auto" aria-hidden="true">
          <rect x="14" y="16" width="132" height="78" rx="10" fill="#0F0838" />
          <circle cx="44" cy="48" r="14" fill="#FFA500" />
          <rect x="68" y="38" width="62" height="6" rx="3" fill="#fff" />
          <rect x="68" y="52" width="46" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
          <rect x="28" y="72" width="102" height="8" rx="4" fill="rgba(245,158,11,0.3)" />

          {/* Connecting Verification Pulse */}
          <motion.path
            d="M 154 55 L 204 55"
            stroke="#FFA500"
            strokeWidth="3"
            strokeDasharray="5 5"
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />

          <rect x="212" y="20" width="94" height="70" rx="10" fill="#FAF9F6" stroke="#FFA500" strokeWidth="1.5" />
          <motion.circle
            cx="259"
            cy="46"
            r="14"
            fill="#FEF3C7"
            animate={{ scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          <path d="M252 46 l5 5 l10 -10" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <text x="259" y="76" textAnchor="middle" fill="#0F0838" fontSize="9.5" fontWeight="700">
            e-KYC VERIFIED
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'risks') {
    return (
      <div className="gsap-float mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-600">
            PORTFOLIO DIVERSIFICATION
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-brand-950">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
            Spread Across Startups
          </span>
        </div>
        <svg viewBox="0 0 320 115" className="w-full h-auto" aria-hidden="true">
          <rect x="8" y="10" width="304" height="95" rx="12" fill="#FAF9F6" stroke="#E2E8F0" />
          {[
            { label: 'S1', h: 38, color: '#0F0838' },
            { label: 'S2', h: 52, color: '#180E54' },
            { label: 'S3', h: 68, color: '#FFA500' },
            { label: 'S4', h: 46, color: '#0F0838' },
            { label: '+N', h: 74, color: '#D97706' },
          ].map((bar, i) => (
            <g key={bar.label}>
              <motion.rect
                x={32 + i * 54}
                y={84 - bar.h}
                width="34"
                height={bar.h}
                rx="6"
                fill={bar.color}
                initial={{ scaleY: 0.2 }}
                animate={{ scaleY: [0.65, 1, 0.78, 1] }}
                style={{ transformOrigin: `${49 + i * 54}px 84px` }}
                transition={{
                  duration: 2.8,
                  delay: i * 0.18,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
              />
              <text
                x={49 + i * 54}
                y="98"
                textAnchor="middle"
                fill="#0F0838"
                fontSize="10"
                fontWeight="700"
              >
                {bar.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'faq') {
    return (
      <div className="gsap-float mt-6 rounded-2xl border border-slate-200 bg-cream-50 p-5">
        <svg viewBox="0 0 280 100" className="w-full h-auto" aria-hidden="true">
          <rect x="14" y="14" width="252" height="72" rx="12" fill="#0F0838" />
          <motion.circle
            cx="54"
            cy="50"
            r="18"
            fill="#FFA500"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          />
          <text x="54" y="56" textAnchor="middle" fill="#080424" fontSize="18" fontWeight="800">
            ?
          </text>
          <rect x="88" y="34" width="150" height="8" rx="4" fill="#fff" />
          <rect x="88" y="50" width="112" height="6" rx="3" fill="rgba(255,255,255,0.5)" />
          <rect x="88" y="64" width="76" height="6" rx="3" fill="rgba(245,158,11,0.75)" />
        </svg>
      </div>
    );
  }

  if (variant === 'resources') {
    return (
      <div className="gsap-float relative mx-auto w-full max-w-md rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
            PORTFOLIO ANALYTICS
          </span>
        </div>

        <svg viewBox="0 0 360 190" className="mt-4 w-full h-auto" aria-hidden="true">
          <circle cx="80" cy="95" r="42" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="14" />
          <motion.circle
            cx="80"
            cy="95"
            r="42"
            fill="none"
            stroke="#FFA500"
            strokeWidth="14"
            strokeDasharray="264"
            initial={{ strokeDashoffset: 264 }}
            animate={{ strokeDashoffset: 70 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            transform="rotate(-90 80 95)"
          />
          <text x="80" y="101" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">
            ₹
          </text>

          <motion.path
            d="M 155 135 L 195 105 L 235 115 L 285 65 L 335 38"
            fill="none"
            stroke="#FFA500"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
          />
          {[135, 105, 115, 65, 38].map((cy, idx) => (
            <motion.circle
              key={idx}
              cx={155 + idx * 45}
              cy={cy}
              r="4.5"
              fill="#FDE68A"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.25 * idx }}
            />
          ))}

          {[32, 48, 40, 62, 76].map((h, idx) => (
            <motion.rect
              key={idx}
              x={160 + idx * 36}
              y={170 - h}
              width="20"
              height={h}
              rx="4"
              fill={idx === 4 ? '#FFA500' : 'rgba(255,255,255,0.22)'}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              style={{ transformOrigin: `${170 + idx * 36}px 170px` }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'about') {
    return (
      <div className="gsap-float relative mx-auto w-full max-w-md rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md">
        <svg viewBox="0 0 360 200" className="w-full h-auto" aria-hidden="true">
          <motion.circle
            cx="180"
            cy="105"
            r="72"
            fill="rgba(245,158,11,0.08)"
            animate={{ scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {[0, 1, 2, 3].map((i) => (
            <motion.rect
              key={i}
              x="92"
              y={142 - i * 16}
              width="66"
              height="12"
              rx="6"
              fill={i % 2 === 0 ? '#FFA500' : '#FCD34D'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
            />
          ))}
          <motion.rect
            x="185"
            y="80"
            width="82"
            height="76"
            rx="18"
            fill="#FFA500"
            animate={{ y: [80, 75, 80] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="226" y="128" textAnchor="middle" fill="#080424" fontSize="28" fontWeight="800">
            ₹
          </text>
          <motion.path
            d="M 125 68 L 125 32 M 114 43 L 125 32 L 136 43"
            stroke="#FDE68A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 278 60 L 278 24 M 267 35 L 278 24 L 289 35"
            stroke="#FFA500"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 3.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'unicorns') {
    return (
      <div className="gsap-float relative mx-auto w-full max-w-md rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md">
        <svg viewBox="0 0 360 200" className="w-full h-auto" aria-hidden="true">
          <motion.circle
            cx="180"
            cy="100"
            r="68"
            fill="none"
            stroke="rgba(245,158,11,0.35)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '180px 100px' }}
          />
          <motion.path
            d="M 140 145 C 125 110, 145 70, 185 55 L 222 28 L 205 68 C 228 78, 235 108, 222 135 C 208 158, 165 162, 140 145 Z"
            fill="none"
            stroke="#FFA500"
            strokeWidth="4"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <motion.circle
            cx="182"
            cy="102"
            r="16"
            fill="#FFA500"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="182" y="107" textAnchor="middle" fill="#080424" fontSize="13" fontWeight="800">
            G91
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="gsap-float relative mx-auto w-full max-w-md rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md">
      <svg viewBox="0 0 360 190" className="w-full h-auto" aria-hidden="true">
        {[40, 68, 92, 124].map((h, idx) => (
          <motion.rect
            key={idx}
            x={42 + idx * 54}
            y={165 - h}
            width="32"
            height={h}
            rx="6"
            fill={idx === 3 ? '#FFA500' : 'rgba(255,255,255,0.22)'}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ transformOrigin: `${58 + idx * 54}px 165px` }}
            transition={{ duration: 0.65, delay: idx * 0.12 }}
          />
        ))}
        <motion.path
          d="M 48 130 L 112 96 L 166 108 L 245 36"
          fill="none"
          stroke="#FDE68A"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <motion.circle
          cx="306"
          cy="132"
          r="22"
          fill="#FFA500"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <text x="306" y="138" textAnchor="middle" fill="#080424" fontSize="18" fontWeight="800">
          ₹
        </text>
      </svg>
    </div>
  );
}
