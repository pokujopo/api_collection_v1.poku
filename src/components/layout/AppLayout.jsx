import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, Download, KeyRound, LogOut, Menu, X, ChevronRight, Zap } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { Logo } from '../shared/Logo'
import { SceneBackground } from '../shared/SceneBackground'

const NAV = [
  { to: '/app',          end: true, label: 'Dashibodi',    icon: LayoutDashboard },
  { to: '/app/download',           label: 'Pakua Media',   icon: Download },
  { to: '/app/keys',               label: 'API Keys',      icon: KeyRound },
]

function NavItem({ to, end, label, icon: Icon }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `
        group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-mono
        transition-all duration-200 focus-ring
        ${isActive
          ? 'text-violet-300 bg-violet-500/10 border border-violet-500/20'
          : 'text-white/35 hover:text-white/70 hover:bg-white/[0.04]'
        }
      `}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.div
              layoutId="nav-pill"
              className="absolute inset-0 rounded-xl bg-violet-500/8 border border-violet-500/20"
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            />
          )}
          <Icon className={`w-4 h-4 relative z-10 transition-colors ${isActive ? 'text-violet-400' : 'text-white/25 group-hover:text-white/50'}`} />
          <span className="relative z-10">{label}</span>
          {isActive && <ChevronRight className="w-3 h-3 ml-auto relative z-10 text-violet-400/50" />}
        </>
      )}
    </NavLink>
  )
}

export function AppLayout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mob, setMob] = useState(false)

  const handleLogout = () => { logout(); navigate('/auth') }

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 pb-4 border-b border-white/[0.05]">
        <Logo size={32} />
      </div>

      {/* Status badge */}
      <div className="mx-4 mt-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-mint-500/[0.07] border border-mint-500/15">
        <div className="w-1.5 h-1.5 rounded-full bg-mint-400 animate-pulse-soft" />
        <span className="text-[10px] font-mono text-mint-400/80 tracking-widest uppercase">Sistema Hai</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 mt-2" aria-label="Main navigation">
        {NAV.map(n => <NavItem key={n.to} {...n} />)}
      </nav>

      {/* User + logout */}
      <div className="p-4 border-t border-white/[0.05] space-y-2">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl glass">
          {/* Avatar hex */}
          <div
            className="logo-hex w-8 h-8 flex items-center justify-center shrink-0 text-xs font-mono font-bold text-violet-300"
            style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(251,191,36,0.2))' }}
          >
            {user?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-mono text-white/65 truncate">{user?.username}</p>
            <p className="text-[10px] font-mono text-white/25 tracking-widest">IMEIDHIBITIWA</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-mono text-white/25 hover:text-rose-400 hover:bg-rose-500/[0.05] transition-all duration-200 focus-ring"
        >
          <LogOut className="w-4 h-4" />
          Ondoka
        </button>
      </div>
    </div>
  )

  return (
    <div className="relative min-h-screen flex overflow-hidden">
      <SceneBackground />

      {/* Desktop sidebar */}
      <aside className="hidden md:block relative z-20 w-60 shrink-0 border-r border-white/[0.05] bg-ink-950/60 backdrop-blur-xl">
        <Sidebar />
      </aside>

      {/* Mobile topbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-ink-950/80 backdrop-blur-xl border-b border-white/[0.05] px-4 py-3 flex items-center justify-between">
        <Logo size={28} />
        <button onClick={() => setMob(true)} className="p-2 rounded-lg glass text-white/40 hover:text-white/70 focus-ring">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mob && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
              onClick={() => setMob(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="md:hidden fixed left-0 top-0 bottom-0 z-50 w-72 bg-ink-950/95 backdrop-blur-2xl border-r border-white/[0.07] flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/[0.05]">
                <Logo size={28} />
                <button onClick={() => setMob(false)} className="p-1.5 rounded-lg glass text-white/40 focus-ring">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-auto">
                <Sidebar />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <main className="relative z-10 flex-1 overflow-auto md:pt-0 pt-14">
        <motion.div
          key="content"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="min-h-full"
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}
