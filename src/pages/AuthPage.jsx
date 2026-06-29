import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, Cpu, ShieldCheck, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { LoginForm } from '../components/auth/LoginForm'
import { RegisterForm } from '../components/auth/RegisterForm'
import { Logo } from '../components/shared/Logo'

const STEPS = [
  { icon: Layers, label: 'Hatua A — Jisajili',       desc: 'Fungua akaunti na upate Token ya uthibitisho' },
  { icon: ShieldCheck, label: 'Hatua C — Zalisha Key', desc: 'Pata X-API-Key yako ya siri kupitia POST /generate-key/' },
  { icon: Cpu, label: 'Hatua D — Omba & Subiri',      desc: 'Tuma link, Celery worker itachakua, piga kura kila 3s' },
]

export function AuthPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const [mode, setMode] = useState('login')

  if (!isLoading && isAuthenticated) return <Navigate to="/app" replace />

  return (
    <div className="min-h-screen flex overflow-hidden relative bg-[#08070D]">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-48 -right-48 w-[700px] h-[700px] rounded-full opacity-[0.08]"
          style={{ background:'radial-gradient(circle at 40% 40%, #8B5CF6, transparent 70%)', animation:'orbDrift 14s ease-in-out infinite' }} />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.05]"
          style={{ background:'radial-gradient(circle, #FBBF24, transparent 70%)', animation:'orbDrift 18s ease-in-out infinite reverse' }} />
        <div className="absolute inset-0 grid-overlay" />
      </div>

      {/* ── Left panel ── */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex relative z-10 flex-col justify-between w-[52%] p-14 border-r border-white/[0.05]"
      >
        {/* Logo */}
        <Logo size={38} />

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
          className="max-w-lg"
        >
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-violet-500/20 mb-7">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse-soft" />
            <span className="text-[10px] font-mono text-violet-400/80 tracking-[0.2em] uppercase">
              Celery + Redis + Supabase
            </span>
          </div>

          <h1 className="text-5xl font-display font-black leading-[1.04] text-white mb-5">
            Pakua media{' '}
            <span
              className="block text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #A78BFA 0%, #C4B5FD 40%, #FBBF24 100%)' }}
            >
              popote duniani.
            </span>
          </h1>
          <p className="text-lg text-white/30 font-sans leading-relaxed">
            Mfumo wa kisasa wa kupakua video na sauti kutoka majukwaa yote — kwa nguvu ya AI na Celery workers.
          </p>

          {/* Steps */}
          <div className="mt-10 space-y-3">
            {STEPS.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-start gap-4 p-4 glass rounded-xl border border-white/[0.05]"
              >
                <div className="w-9 h-9 rounded-lg glass-violet flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-xs font-mono text-white/70 font-semibold mb-0.5">{label}</p>
                  <p className="text-[11px] font-mono text-white/25 leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-white/15">© 2025 API Collection</span>
          <div className="w-1 h-1 rounded-full bg-white/10" />
          <span className="text-[10px] font-mono text-white/15">Render · Supabase · Celery</span>
        </div>
      </motion.div>

      {/* ── Right panel — form ── */}
      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        className="relative z-10 flex-1 flex items-center justify-center p-6 lg:p-12"
      >
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden mb-10">
            <Logo size={32} />
          </div>

          <div className="glass rounded-2xl p-8 border border-white/[0.07]"
            style={{ boxShadow: '0 0 60px rgba(139,92,246,0.06), 0 24px 64px rgba(0,0,0,0.4)' }}>

            {/* Tab switcher */}
            <div className="flex gap-1 p-1 glass rounded-xl mb-8 border border-white/[0.05]">
              {[['login','Ingia'],['register','Jisajili']].map(([m, lbl]) => (
                <button key={m} onClick={() => setMode(m)}
                  className={`flex-1 py-2.5 rounded-[10px] text-[11px] font-mono font-medium tracking-widest uppercase transition-all duration-200 focus-ring
                    ${mode === m
                      ? 'bg-violet-500/15 text-violet-300 border border-violet-500/25 shadow-[0_0_12px_rgba(139,92,246,0.12)]'
                      : 'text-white/25 hover:text-white/55'
                    }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {mode === 'login'
                ? <LoginForm    key="login"    onSwitch={() => setMode('register')} />
                : <RegisterForm key="register" onSwitch={() => setMode('login')}    />
              }
            </AnimatePresence>
          </div>

          {/* Bottom badge */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <Zap className="w-3 h-3 text-violet-400/40" />
            <span className="text-[10px] font-mono text-white/15">
              Imesalimishwa na Supabase Auth · Token-based
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
