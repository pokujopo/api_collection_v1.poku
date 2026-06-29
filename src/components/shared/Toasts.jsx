import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react'
import { useNotif } from '../../context/NotifContext'

const cfg = {
  success: { Icon: CheckCircle2, color: 'text-mint-400', border: 'border-mint-500/25',  bar: 'bg-mint-400',    bg: 'bg-mint-500/6' },
  error:   { Icon: XCircle,      color: 'text-rose-400', border: 'border-rose-500/25',  bar: 'bg-rose-400',    bg: 'bg-rose-500/6' },
  warn:    { Icon: AlertTriangle, color: 'text-amber-400', border: 'border-amber-400/25', bar: 'bg-amber-400',  bg: 'bg-amber-500/6' },
  info:    { Icon: Info,          color: 'text-violet-400', border: 'border-violet-500/25', bar: 'bg-violet-400', bg: 'bg-violet-500/6' },
}

function Toast({ n, onDismiss }) {
  const c = cfg[n.type] || cfg.info
  const { Icon } = c
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 64, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 64, scale: 0.88, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={`relative glass rounded-xl overflow-hidden max-w-sm w-full border ${c.border} ${c.bg}`}
    >
      <div className="flex items-start gap-3 p-4">
        <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${c.color}`} />
        <p className="text-white/75 text-sm leading-relaxed flex-1 font-sans">{n.message}</p>
        <button onClick={() => onDismiss(n.id)} className="text-white/25 hover:text-white/60 transition-colors focus-ring rounded mt-0.5">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      {n.duration > 0 && (
        <motion.div
          className={`absolute bottom-0 left-0 h-[2px] ${c.bar} opacity-40`}
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: n.duration / 1000, ease: 'linear' }}
        />
      )}
    </motion.div>
  )
}

export function Toasts() {
  const { notifs, dismiss } = useNotif()
  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none" aria-live="polite">
      <AnimatePresence mode="popLayout">
        {notifs.map(n => (
          <div key={n.id} className="pointer-events-auto">
            <Toast n={n} onDismiss={dismiss} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}
