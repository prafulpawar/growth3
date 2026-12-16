import React from 'react';
import { motion } from 'framer-motion';

export function AnimatedEyebrow({
  text,
  dark = false,
  centered = false,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`inline-flex items-center gap-2.5 ${centered ? 'justify-center' : ''} ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
        className={`h-px w-7 origin-left ${dark ? 'bg-amber-400' : 'bg-amber-600'}`}
        aria-hidden="true"
      />
      <span
        className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
          dark
            ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 bg-clip-text text-transparent'
            : 'text-amber-600'
        }`}
      >
        {text}
      </span>
      {centered && (
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className={`h-px w-7 origin-right ${dark ? 'bg-amber-400' : 'bg-amber-600'}`}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}
