import React from 'react'
import { motion } from 'framer-motion'
import { Download, RotateCcw, CheckCircle2, AlertTriangle, Clock } from 'lucide-react'
import { VioletButton } from '../shared/VioletButton'
import { RingLoader, OrbitPulse } from '../shared/Loaders'

export function DownloadResult({ status, downloadLink, taskName, error, elapsed, taskId, onReset }) {

  /* ── Pending / Submitting ── */
  if (status === 'submitting' || status === 'pending') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center py-7 text-center gap-5"
      >
        {/* Stacked loaders */}
        <div className="relative flex items-center justify-center">
          <RingLoader size={64} color="#8B5CF6" thickness={2} />
          <div className="absolute inset-0 flex items-center justify-center">
            <OrbitPulse />
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-mono text-white/55">
            {status === 'submitting' ? 'Inatuma ombi...' : 'Celery worker inafanya kazi...'}
          </p>
          <div className="flex items-center justify-center gap-3 text-xs font-mono text-white/20">
            {elapsed > 0 && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {elapsed}s
              </span>
            )}
            {taskId && <span>Kazi #{taskId}</span>}
          </div>
        </div>

        {/* Animated progress bar */}
        <div className="w-48 h-0.5 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #8B5CF6, #FBBF24)' }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <p className="text-[10px] font-mono text-white/15 max-w-xs">
          Mfumo wa Celery + Redis unachakata — inapigia kura kila sekunde 3
        </p>
      </motion.div>
    )
  }

  /* ── Success ── */
  if (status === 'success' && downloadLink) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-5"
      >
        {/* Header */}
        <div className="flex flex-col items-center pt-4 pb-2 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="w-14 h-14 rounded-2xl glass-mint flex items-center justify-center mb-3"
            style={{ boxShadow: '0 0 35px rgba(16,185,129,0.3)' }}
          >
            <CheckCircle2 className="w-7 h-7 text-mint-400" />
          </motion.div>
          <h3 className="text-sm font-display font-bold text-white mb-0.5">Imekamilika!</h3>
          {taskName && (
            <p className="text-[11px] font-mono text-white/25 truncate max-w-xs">{taskName}</p>
          )}
        </div>

        {/* Big download button */}
        <motion.a
          href={downloadLink}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative w-full flex items-center justify-center gap-3 px-8 py-5 rounded-xl overflow-hidden group"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(251,191,36,0.1))',
            border: '1px solid rgba(139,92,246,0.35)',
            boxShadow: '0 0 30px rgba(139,92,246,0.15)',
          }}
        >
          {/* Animated sweep */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.12), transparent)',
            }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />
          <Download className="w-5 h-5 text-violet-400 relative z-10"
            style={{ filter: 'drop-shadow(0 0 6px rgba(139,92,246,0.8))' }} />
          <span className="relative z-10 text-base font-mono font-bold text-violet-300">
            Pakua Media
          </span>
          <span className="relative z-10 text-xs font-mono text-amber-400/70 ml-1">↓</span>
        </motion.a>

        {/* Warning about cleanup */}
        <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/[0.06] border border-amber-400/15">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-[10px] font-mono text-amber-400/70 leading-relaxed">
            Faili litafutwa na server baada ya muda (Celery Beat cleanup). Pakua sasa.
          </p>
        </div>

        <VioletButton onClick={onReset} variant="ghost" size="sm" className="w-full">
          <RotateCcw className="w-3.5 h-3.5" /> Omba Nyingine
        </VioletButton>
      </motion.div>
    )
  }

  /* ── Failed ── */
  if (status === 'failed') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-4"
      >
        <div className="flex items-start gap-4 p-4 rounded-xl bg-rose-500/[0.07] border border-rose-500/20">
          <div className="w-9 h-9 rounded-xl bg-rose-500/15 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div>
            <p className="text-sm font-mono text-rose-400 font-semibold mb-1">Ombi Limeshindwa</p>
            <p className="text-[11px] font-mono text-rose-400/60 leading-relaxed">
              {error || 'Kuna tatizo kwenye pipeline ya server.'}
            </p>
          </div>
        </div>
        <VioletButton onClick={onReset} variant="ghost" size="sm" className="w-full">
          <RotateCcw className="w-3.5 h-3.5" /> Jaribu Tena
        </VioletButton>
      </motion.div>
    )
  }

  return null
}
