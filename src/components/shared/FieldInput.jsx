import React, { forwardRef } from 'react'
import { motion } from 'framer-motion'

export const FieldInput = forwardRef(function FieldInput(
  { label, error, hint, left, right, className = '', wrapClass = '', ...props }, ref
) {
  return (
    <div className={`space-y-1.5 ${wrapClass}`}>
      {label && (
        <label className="block text-[10px] font-mono text-white/35 uppercase tracking-[0.2em]">
          {label}
        </label>
      )}
      <div className="relative">
        {left && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none z-10">
            {left}
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full rounded-xl py-3.5 text-sm font-mono text-white placeholder-white/15
            bg-white/[0.04] border transition-all duration-250 outline-none
            ${error
              ? 'border-rose-500/40 focus:border-rose-500/60 focus:shadow-[0_0_16px_rgba(244,63,94,0.1)]'
              : 'border-white/8 focus:border-violet-500/50 focus:shadow-[0_0_16px_rgba(139,92,246,0.12)] focus:bg-white/[0.06]'
            }
            ${left  ? 'pl-10' : 'px-4'}
            ${right ? 'pr-10' : ''}
            ${className}
          `}
          {...props}
        />
        {right && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 z-10">
            {right}
          </div>
        )}
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
          className="text-[11px] font-mono text-rose-400 flex items-center gap-1"
        >
          <span className="opacity-60">▲</span> {error}
        </motion.p>
      )}
      {hint && !error && (
        <p className="text-[11px] font-mono text-white/20">{hint}</p>
      )}
    </div>
  )
})
