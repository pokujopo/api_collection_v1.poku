import React from 'react'
import { motion } from 'framer-motion'

export function RingLoader({ size = 44, color = '#8B5CF6', thickness = 2.5, className = '' }) {
  const r  = (size - thickness * 2) / 2
  const cx = size / 2
  const circ = 2 * Math.PI * r

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* Track */}
      <svg width={size} height={size} className="absolute inset-0" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={cx} cy={cx} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={thickness} />
      </svg>
      {/* Spinner */}
      <motion.svg
        width={size} height={size}
        className="absolute inset-0"
        style={{ transform: 'rotate(-90deg)' }}
        animate={{ rotate: ['-90deg', '270deg'] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx={cx} cy={cx} r={r}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeDasharray={circ}
          strokeDashoffset={circ * 0.72}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 5px ${color})` }}
        />
      </motion.svg>
      {/* Center dot */}
      <motion.div
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: color }}
        animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />
    </div>
  )
}

export function OrbitPulse({ className = '' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: 56, height: 56 }}>
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-violet-400/30"
          style={{ width: 16 + i * 16, height: 16 + i * 16 }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0.1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
        />
      ))}
      <div className="w-3 h-3 rounded-full bg-violet-400" style={{ boxShadow: '0 0 12px rgba(139,92,246,0.9)' }} />
    </div>
  )
}

export function DotsLoader({ color = '#A78BFA' }) {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: color }}
          animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}
