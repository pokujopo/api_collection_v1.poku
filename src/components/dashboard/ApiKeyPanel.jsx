import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { KeyRound, Copy, Eye, EyeOff, RefreshCw, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react'
import { useApiKey } from '../../hooks/useApiKey'
import { useNotif } from '../../context/NotifContext'
import { Panel } from '../shared/Panel'
import { VioletButton } from '../shared/VioletButton'
import { OrbitPulse } from '../shared/Loaders'

/* ── Init screen ── */
function InitScreen({ onGenerate, loading, error }) {
  return (
    <div className="text-center py-6">
      <div className="relative inline-flex items-center justify-center mb-7">
        {[0,1,2].map(i => (
          <motion.div key={i} className="absolute rounded-full border border-violet-500/20"
            style={{ width: 48 + i*28, height: 48 + i*28 }}
            animate={{ scale:[1,1.25,1], opacity:[0.5,0,0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i*0.45 }}
          />
        ))}
        <div className="w-16 h-16 rounded-2xl glass-violet flex items-center justify-center" style={{ boxShadow:'0 0 40px rgba(139,92,246,0.25)' }}>
          <KeyRound className="w-7 h-7 text-violet-400" />
        </div>
      </div>

      <h3 className="text-base font-display font-bold text-white mb-2">Ufunguo wa API Unahitajika</h3>
      <p className="text-sm font-mono text-white/30 mb-7 max-w-xs mx-auto leading-relaxed">
        Zalisha ufunguo wako wa siri ili kulinda maombi ya kupakua media
      </p>

      {error && (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
          className="mb-5 p-3 rounded-xl bg-rose-500/[0.07] border border-rose-500/20 text-sm font-mono text-rose-400"
        >
          {error}
        </motion.div>
      )}

      <VioletButton onClick={onGenerate} loading={loading} size="lg" className="mx-auto">
        <Sparkles className="w-4 h-4" />
        Zalisha Ufunguo Sasa
      </VioletButton>
    </div>
  )
}

/* ── Key display ── */
function KeyDisplay({ apiKey, maskedKey, revealed, justGenerated, onToggle, onCopy }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const ok = await onCopy()
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 2000) }
  }

  return (
    <div className="space-y-4">
      {justGenerated && (
        <motion.div initial={{ opacity:0, y:-6 }} animate={{ opacity:1, y:0 }}
          className="flex items-center gap-2 p-3 rounded-lg bg-mint-500/[0.08] border border-mint-500/20"
        >
          <CheckCircle2 className="w-4 h-4 text-mint-400 shrink-0" />
          <p className="text-xs font-mono text-mint-400">Ufunguo umezalishwa kwa mafanikio!</p>
        </motion.div>
      )}

      <div className="space-y-1.5">
        <label className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">X-API-Key</label>
        <div className="flex items-center gap-2">
          <div className="flex-1 glass rounded-xl p-3.5 font-mono text-xs border border-white/8 min-w-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span key={revealed?'r':'m'} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                className={`block truncate ${revealed ? 'text-violet-300' : 'text-white/25 tracking-widest'}`}
              >
                {revealed ? apiKey : maskedKey}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex flex-col gap-1.5 shrink-0">
            <button onClick={onToggle}
              className="p-2.5 glass rounded-lg border border-white/8 text-white/35 hover:text-violet-400 hover:border-violet-500/25 transition-all focus-ring"
              aria-label={revealed ? 'Ficha' : 'Onyesha'}
            >
              {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button onClick={handleCopy}
              className={`p-2.5 glass rounded-lg border transition-all focus-ring
                ${copied ? 'border-mint-500/30 text-mint-400' : 'border-white/8 text-white/35 hover:text-amber-400 hover:border-amber-400/25'}`}
              aria-label="Nakili"
            >
              {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {revealed && (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
          className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/[0.07] border border-amber-400/15"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-[11px] font-mono text-amber-400/80">Usishirikishe ufunguo huu na mtu yeyote. Tekeleza kama nywila.</p>
        </motion.div>
      )}
    </div>
  )
}

export function ApiKeyPanel() {
  const { apiKey, maskedKey, loading, error, revealed, justGenerated, generate, revoke, toggleReveal, copyKey } = useApiKey()
  const { success, error: notifErr } = useNotif()
  const [regen, setRegen] = useState(false)

  const handleGenerate = async () => {
    const res = await generate()
    if (res.ok) success('Ufunguo umezalishwa!')
    else notifErr(res.error)
  }

  const handleRegen = async () => {
    setRegen(true); revoke()
    await new Promise(r => setTimeout(r, 300))
    const res = await generate(); setRegen(false)
    if (res.ok) success('Ufunguo mpya umezalishwa!')
    else notifErr(res.error)
  }

  return (
    <Panel accent="violet" className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg glass-violet flex items-center justify-center">
            <KeyRound className="w-4 h-4 text-violet-400" />
          </div>
          <div>
            <h3 className="text-sm font-display font-bold text-white">Usimamizi wa API Key</h3>
            <p className="text-[11px] font-mono text-white/25">Hatua C — Kuzalisha ufunguo wa siri</p>
          </div>
        </div>
        {apiKey && (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-mint-400 animate-pulse-soft" />
            <span className="text-[10px] font-mono text-mint-400/70 uppercase tracking-widest">Hai</span>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!apiKey ? (
          <motion.div key="init" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
            <InitScreen onGenerate={handleGenerate} loading={loading} error={error} />
          </motion.div>
        ) : (
          <motion.div key="display" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="space-y-5">
            <KeyDisplay
              apiKey={apiKey} maskedKey={maskedKey} revealed={revealed}
              justGenerated={justGenerated} onToggle={toggleReveal} onCopy={copyKey}
            />
            <div className="pt-3 border-t border-white/[0.05] flex items-center gap-3">
              <VioletButton onClick={handleRegen} variant="ghost" size="sm" loading={regen}>
                <RefreshCw className="w-3.5 h-3.5" /> Zalisha Upya
              </VioletButton>
              <span className="ml-auto text-[10px] font-mono text-white/20">Iko tayari kupakua</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Panel>
  )
}
