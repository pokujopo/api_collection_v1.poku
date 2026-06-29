import React from 'react'
import { motion } from 'framer-motion'

export function Panel({ children, className = '', accent = 'default', delay = 0, noAnimate = false, ...props }) {
  const accents = {
    default: 'glass',
    violet:  'glass-violet',
    amber:   'glass-amber',
    rose:    'glass-rose',
    mint:    'glass-mint',
  }

  const Component = noAnimate ? 'div' : motion.div
  const animProps = noAnimate ? {} : {
    initial:    { opacity: 0, y: 14 },
    animate:    { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay },
  }

  return (
    <Component
      className={`rounded-2xl relative overflow-hidden ${accents[accent] || accents.default} ${className}`}
      {...animProps}
      {...props}
    >
      {children}
    </Component>
  )
}
