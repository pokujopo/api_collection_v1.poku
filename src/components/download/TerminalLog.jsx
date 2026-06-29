import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal } from 'lucide-react'
import { DotsLoader } from '../shared/Loaders'

const typeColor = {
  info:    'text-white/45',
  success: 'text-mint-400',
  error:   'text-rose-400',
  warn:    'text-amber-400',
  pending: 'text-violet-400/70',
}

function LogLine({ log, i }) {
  const ts = new Date(log.ts).toLocaleTimeString('en-GB', { hour12:false })
  return (
    <motion.div
      initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }}
      transition={{ duration:0.18, delay: i * 0.02 }}
      className="flex items-start gap-3 py-[3px]"
    >
      <span className="text-white/15 text-[10px] font-mono shrink-0 mt-px w-14">{ts}</span>
      <span className={`text-[11px] font-mono leading-snug ${typeColor[log.type] || typeColor.info}`}>{log.msg}</span>
    </motion.div>
  )
}

export function TerminalLog({ logs, status }) {
  const endRef = useRef(null)
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [logs.length])

  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/[0.06]">
      {/* Header bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/[0.05] bg-black/25">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-mint-400/50" />
        </div>
        <div className="flex items-center gap-2 ml-1">
          <Terminal className="w-3 h-3 text-white/20" />
          <span className="text-[10px] font-mono text-white/20 tracking-widest uppercase">Celery Worker — STDOUT</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {status === 'pending' && <DotsLoader color="#A78BFA" />}
          {status === 'success' && <div className="w-1.5 h-1.5 rounded-full bg-mint-400" />}
          {status === 'failed'  && <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />}
          <span className="text-[9px] font-mono text-white/15 uppercase tracking-widest">{status}</span>
        </div>
      </div>

      {/* Log body */}
      <div className="p-4 h-52 overflow-y-auto space-y-0 scan-wrap data-lines">
        {logs.length === 0 && (
          <p className="text-[11px] font-mono text-white/15 italic">Inasubiri amri<span className="cursor" /></p>
        )}
        <AnimatePresence>
          {logs.map((l, i) => <LogLine key={l.ts + i} log={l} i={i} />)}
        </AnimatePresence>
        {status === 'pending' && (
          <motion.div animate={{ opacity:[0,1,0] }} transition={{ duration:1.2, repeat:Infinity }}
            className="text-[11px] font-mono text-violet-400/40 pt-1"
          >
            ▶ Inachakata...
          </motion.div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  )
}
