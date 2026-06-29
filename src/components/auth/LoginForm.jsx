import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { User, Lock, AlertCircle, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { FieldInput } from '../shared/FieldInput'
import { VioletButton } from '../shared/VioletButton'

export function LoginForm({ onSwitch }) {
  const { login, isLoading, error, clearError } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [err, setErr] = useState('')

  const change = useCallback((e) => {
    clearError(); setErr('')
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }, [clearError])

  const submit = useCallback(async (e) => {
    e.preventDefault()
    if (!form.username.trim()) { setErr('Jina la mtumiaji linahitajika'); return }
    if (!form.password)        { setErr('Nywila inahitajika'); return }
    await login(form.username.trim(), form.password)
  }, [form, login])

  const display = err || error

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
      <h2 className="text-xl font-display font-bold text-white mb-1">Ingia kwenye Mfumo</h2>
      <p className="text-sm font-mono text-white/30 mb-7">Thibitisha utambulisho wako</p>

      {display && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-500/[0.07] border border-rose-500/20 mb-5"
        >
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <p className="text-sm font-mono text-rose-400/90">{display}</p>
        </motion.div>
      )}

      <form onSubmit={submit} className="space-y-4" noValidate>
        <FieldInput label="Jina la Mtumiaji" name="username" type="text" placeholder="jina_lako"
          value={form.username} onChange={change} autoComplete="username"
          left={<User className="w-4 h-4" />} />
        <FieldInput label="Nywila" name="password" type="password" placeholder="••••••••••••"
          value={form.password} onChange={change} autoComplete="current-password"
          left={<Lock className="w-4 h-4" />} />

        <VioletButton type="submit" size="lg" className="w-full mt-5" loading={isLoading} disabled={isLoading}>
          Ingia <ArrowRight className="w-4 h-4" />
        </VioletButton>
      </form>

      <p className="mt-5 text-center text-sm font-mono text-white/25">
        Huna akaunti?{' '}
        <button onClick={onSwitch} className="text-violet-400/80 hover:text-violet-300 transition-colors focus-ring rounded">
          Jisajili sasa
        </button>
      </p>
    </motion.div>
  )
}
