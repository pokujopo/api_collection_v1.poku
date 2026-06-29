import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Download, KeyRound, ArrowRight, Activity, Server, Database, Layers } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useApiKey } from '../hooks/useApiKey'
import { ApiKeyPanel } from '../components/dashboard/ApiKeyPanel'
import { Panel } from '../components/shared/Panel'

/* ── Stat card ── */
function Stat({ icon: Icon, value, label, color, dot, delay }) {
  const colorMap = {
    violet: { icon: 'text-violet-400', bg: 'bg-violet-500/10', dot: 'bg-violet-400' },
    amber:  { icon: 'text-amber-400',  bg: 'bg-amber-500/10',  dot: 'bg-amber-400'  },
    mint:   { icon: 'text-mint-400',   bg: 'bg-mint-500/10',   dot: 'bg-mint-400'   },
    rose:   { icon: 'text-rose-400',   bg: 'bg-rose-500/10',   dot: 'bg-rose-400'   },
  }
  const c = colorMap[color] || colorMap.violet
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22,1,0.36,1] }}
      className="glass rounded-xl p-4 border border-white/[0.05] flex items-center gap-4"
    >
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${c.bg}`}>
        <Icon className={`w-4 h-4 ${c.icon}`} />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-mono font-bold ${c.icon}`}>{value}</span>
          {dot && <div className={`w-1.5 h-1.5 rounded-full ${c.dot} animate-pulse-soft`} />}
        </div>
        <p className="text-[10px] font-mono text-white/25 uppercase tracking-widest">{label}</p>
      </div>
    </motion.div>
  )
}

/* ── Quick action card ── */
function QuickAction({ to, icon: Icon, label, desc, accent, delay }) {
  const accents = {
    violet: { border: 'hover:border-violet-500/25', icon: 'glass-violet', iconText: 'text-violet-400' },
    amber:  { border: 'hover:border-amber-400/25',  icon: 'glass-amber',  iconText: 'text-amber-400'  },
  }
  const a = accents[accent] || accents.violet
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22,1,0.36,1] }}
    >
      <Link to={to}>
        <motion.div
          whileHover={{ x: 5 }}
          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
          className={`group flex items-center gap-4 p-5 glass rounded-xl border border-white/[0.05] ${a.border} transition-all duration-200 cursor-pointer`}
        >
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${a.icon}`}>
            <Icon className={`w-5 h-5 ${a.iconText}`} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-mono font-semibold text-white/80 group-hover:text-white transition-colors">{label}</p>
            <p className="text-[11px] font-mono text-white/25 mt-0.5">{desc}</p>
          </div>
          <ArrowRight className="w-4 h-4 text-white/15 group-hover:text-white/45 transition-colors shrink-0" />
        </motion.div>
      </Link>
    </motion.div>
  )
}

export function DashboardPage() {
  const { user } = useAuth()
  const { apiKey } = useApiKey()
  const hour = new Date().getHours()
  const greet = hour < 12 ? 'Habari za asubuhi' : hour < 18 ? 'Habari za mchana' : 'Habari za jioni'

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4"
      >
        <div>
          <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.25em] mb-1">{greet}</p>
          <h1 className="text-2xl md:text-3xl font-display font-black text-white">
            {user?.username}
            <span className="text-violet-400">.</span>
          </h1>
          <p className="text-sm font-mono text-white/25 mt-1">API Collection — Dashibodi Kuu</p>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-4 py-2 glass rounded-xl border border-white/[0.05]">
          <div className="w-1.5 h-1.5 rounded-full bg-mint-400 animate-pulse-soft" />
          <span className="text-[10px] font-mono text-mint-400/70 uppercase tracking-widest">API Hai</span>
        </div>
      </motion.div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Stat icon={Activity}  value="Hai"    label="Hali ya API"      color="mint"   dot  delay={0.08} />
        <Stat icon={Server}    value="v1"     label="Toleo"            color="violet"      delay={0.13} />
        <Stat icon={Database}  value="Supabase" label="Database"        color="amber"      delay={0.18} />
        <Stat icon={Layers}    value="Celery" label="Task Queue"       color="rose"        delay={0.23} />
      </div>

      {/* ── Main grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Quick actions */}
        <div className="space-y-3">
          <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.25em] px-1 mb-4">
            Vitendo vya Haraka
          </p>
          <QuickAction
            to="/app/download"
            icon={Download} label="Pakua Media" accent="violet" delay={0.28}
            desc="Tuma URL → Celery worker itachakua → Pakua faili"
          />
          <QuickAction
            to="/app/keys"
            icon={KeyRound} label="Simamia API Keys" accent="amber" delay={0.34}
            desc="Zalisha au angalia X-API-Key yako ya siri"
          />
        </div>

        {/* API Key panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.4 }}
        >
          <ApiKeyPanel />
        </motion.div>
      </div>

      {/* ── How it works ── */}
      <Panel accent="default" delay={0.45} className="p-6">
        <p className="text-[10px] font-mono text-white/25 uppercase tracking-[0.25em] mb-5">
          Jinsi Mfumo Unavyofanya Kazi
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { step:'01', title:'Jisajili na Ingia',      desc:'POST /register/ → pata Token. POST /login/ → thibitisha.', color:'text-violet-400' },
            { step:'02', title:'Zalisha X-API-Key',      desc:'POST /generate-key/ na Token yako → pata ufunguo wa siri.', color:'text-amber-400' },
            { step:'03', title:'Omba na Subiri',         desc:'POST /download/ → piga kura /status/{id}/ kila sekunde 3.', color:'text-mint-400' },
          ].map(({ step, title, desc, color }) => (
            <div key={step} className="flex items-start gap-3">
              <span className={`text-xs font-mono font-bold ${color} opacity-60 mt-0.5 shrink-0 w-5`}>{step}</span>
              <div>
                <p className="text-xs font-mono text-white/65 font-semibold mb-0.5">{title}</p>
                <p className="text-[11px] font-mono text-white/25 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}
