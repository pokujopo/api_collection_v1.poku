import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, AlertTriangle } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#08070D] flex items-center justify-center p-6">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="text-center space-y-6 max-w-sm">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl glass border border-white/[0.07]">
          <AlertTriangle className="w-9 h-9 text-amber-400" />
        </div>
        <div>
          <h1 className="text-5xl font-mono font-black text-white mb-2">404</h1>
          <p className="text-sm font-mono text-white/25">Ukurasa huu haupatikani kwenye mfumo</p>
        </div>
        <Link to="/app">
          <button className="inline-flex items-center gap-2 px-6 py-3 glass-violet rounded-xl text-sm font-mono text-violet-400 border border-violet-500/25 hover:border-violet-400/40 transition-all mx-auto">
            <Home className="w-4 h-4" /> Rudi Nyumbani
          </button>
        </Link>
      </motion.div>
    </div>
  )
}
