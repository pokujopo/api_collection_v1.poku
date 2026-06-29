import React, { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

export function VioletButton({
  children, className = '', variant = 'primary', size = 'md',
  disabled = false, loading = false, onClick, type = 'button', ...props
}) {
  const ref = useRef(null)
  const [ripples, setRipples] = useState([])
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMove = useCallback((e) => {
    if (disabled || loading) return
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setPos({ x: (e.clientX - r.left - r.width / 2) * 0.12, y: (e.clientY - r.top - r.height / 2) * 0.12 })
  }, [disabled, loading])

  const onLeave = useCallback(() => setPos({ x: 0, y: 0 }), [])

  const onClickInner = useCallback((e) => {
    if (disabled || loading) return
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const id = Date.now()
    setRipples(rr => [...rr, { id, x: e.clientX - r.left, y: e.clientY - r.top }])
    setTimeout(() => setRipples(rr => rr.filter(x => x.id !== id)), 700)
    onClick?.(e)
  }, [disabled, loading, onClick])

  const styles = {
    primary: {
      bg: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 50%, #A78BFA 100%)',
      shadow: '0 0 30px rgba(139,92,246,0.35), 0 4px 20px rgba(0,0,0,0.4)',
      hoverShadow: '0 0 50px rgba(139,92,246,0.5)',
      text: 'text-white',
      border: 'border border-violet-500/40',
    },
    amber: {
      bg: 'linear-gradient(135deg, #D97706 0%, #F59E0B 50%, #FCD34D 100%)',
      shadow: '0 0 30px rgba(251,191,36,0.35), 0 4px 20px rgba(0,0,0,0.4)',
      hoverShadow: '0 0 50px rgba(251,191,36,0.5)',
      text: 'text-ink-950 font-bold',
      border: 'border border-amber-400/40',
    },
    ghost: {
      bg: 'rgba(255,255,255,0.04)',
      shadow: 'none',
      hoverShadow: '0 0 20px rgba(139,92,246,0.15)',
      text: 'text-white/60 hover:text-white/90',
      border: 'border border-white/8 hover:border-white/16',
    },
    danger: {
      bg: 'linear-gradient(135deg, #BE123C, #F43F5E)',
      shadow: '0 0 20px rgba(244,63,94,0.3)',
      hoverShadow: '0 0 40px rgba(244,63,94,0.45)',
      text: 'text-white',
      border: 'border border-rose-500/40',
    },
  }

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-sm',
    xl: 'px-10 py-5 text-base',
  }

  const s = styles[variant] || styles.primary
  const sz = sizes[size] || sizes.md

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClickInner}
      animate={{ x: pos.x, y: pos.y }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className={`
        relative overflow-hidden rounded-xl font-mono font-medium tracking-wide
        transition-all duration-300 cursor-pointer select-none focus-ring
        disabled:opacity-40 disabled:cursor-not-allowed
        ${s.text} ${s.border} ${sz} ${className}
      `}
      style={{ background: s.bg, boxShadow: s.shadow }}
      onMouseEnter={e => { if (!disabled && !loading) e.currentTarget.style.boxShadow = s.hoverShadow }}
      onMouseLeave2={e => { e.currentTarget.style.boxShadow = s.shadow }}
      {...props}
    >
      {/* Ripples */}
      {ripples.map(r => (
        <span
          key={r.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: r.x - 12, top: r.y - 12,
            width: 24, height: 24,
            background: 'rgba(255,255,255,0.25)',
            animation: 'ping 700ms ease-out forwards',
          }}
        />
      ))}

      {/* Shimmer overlay */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s linear infinite',
        }}
      />

      {/* Content */}
      <span className={`relative z-10 flex items-center justify-center gap-2 ${loading ? 'opacity-0' : ''}`}>
        {children}
      </span>

      {/* Loader */}
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg className="w-4 h-4 animate-spin-slow" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
            <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </span>
      )}
    </motion.button>
  )
}
