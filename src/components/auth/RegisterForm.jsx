import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Lock, AlertCircle, ArrowRight, Check } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { FieldInput } from '../shared/FieldInput'
import { VioletButton } from '../shared/VioletButton'

function StrengthBar({ pw }) {
  const checks = [pw.length >= 8, /[A-Z]/.test(pw), /\d/.test(pw)]
  const score = checks.filter(Boolean).length
  const colors = ['bg-rose-500', 'bg-amber-400', 'bg-mint-400']
  const labels = ['8+ herufi', 'Herufi kubwa', 'Nambari']
  if (!pw) return null
  return (
    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-2 pt-1">
      <div className="flex gap-1">
        {[0,1,2].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-400 ${i < score ? colors[score-1] : 'bg-white/8'}`} />
        ))}
      </div>
      <div className="flex gap-3 flex-wrap">
        {labels.map((l, i) => (
          <span key={l} className={`flex items-center gap-1 text-[10px] font-mono transition-colors ${checks[i] ? 'text-mint-400' : 'text-white/20'}`}>
            <Check className="w-2.5 h-2.5" /> {l}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export function RegisterForm({ onSwitch }) {
  const { register, isLoading, error, clearError } = useAuth()
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [err, setErr] = useState('')

  const change = useCallback((e) => {
    clearError(); setErr('')
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }, [clearError])

  const submit = useCallback(async (e) => {
    e.preventDefault()
    if (!form.username.trim())                          { setErr('Jina la mtumiaji linahitajika'); return }
    if (!form.email.trim() || !form.email.includes('@')) { setErr('Barua pepe sahihi inahitajika'); return }
    if (form.password.length < 8)                       { setErr('Nywila lazima iwe na herufi 8+'); return }
    await register(form.username.trim(), form.email.trim(), form.password)
  }, [form, register])

  const display = err || error

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
      <h2 className="text-xl font-display font-bold text-white mb-1">Fungua Akaunti</h2>
      <p className="text-sm font-mono text-white/30 mb-7">Anza safari yako na API Collection</p>

      {display && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-500/[0.07] border border-rose-500/20 mb-5"
        >
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <p className="text-sm font-mono text-rose-400/90">{display}</p>
        </motion.div>
      )}

      <form onSubmit={submit} className="space-y-4" noValidate>
        <FieldInput label="Jina la Mtumiaji" name="username" type="text" placeholder="john_dev"
          value={form.username} onChange={change} autoComplete="username"
          left={<User className="w-4 h-4" />} />
        <FieldInput label="Barua Pepe" name="email" type="email" placeholder="wewe@domain.com"
          value={form.email} onChange={change} autoComplete="email"
          left={<Mail className="w-4 h-4" />} />
        <div className="space-y-2">
          <FieldInput label="Nywila" name="password" type="password" placeholder="••••••••••••"
            value={form.password} onChange={change} autoComplete="new-password"
            left={<Lock className="w-4 h-4" />} />
          <StrengthBar pw={form.password} />
        </div>

        <VioletButton type="submit" size="lg" className="w-full mt-5" loading={isLoading} disabled={isLoading}>
          Fungua Akaunti <ArrowRight className="w-4 h-4" />
        </VioletButton>
      </form>

      <p className="mt-5 text-center text-sm font-mono text-white/25">
        Una akaunti?{' '}
        <button onClick={onSwitch} className="text-violet-400/80 hover:text-violet-300 transition-colors focus-ring rounded">
          Ingia sasa
        </button>
      </p>
    </motion.div>
  )
}
