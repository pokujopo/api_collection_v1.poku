import React from 'react'
import { motion } from 'framer-motion'
import { KeyRound, Code2, Info } from 'lucide-react'
import { ApiKeyPanel } from '../components/dashboard/ApiKeyPanel'
import { Panel } from '../components/shared/Panel'

export function KeysPage() {
  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg glass-violet flex items-center justify-center">
            <KeyRound className="w-4 h-4 text-violet-400" />
          </div>
          <h1 className="text-xl font-display font-bold text-white">Usimamizi wa API Keys</h1>
        </div>
        <p className="text-sm font-mono text-white/25 ml-11">
          Hatua C — POST /api/v1/generate-key/
        </p>
      </motion.div>

      {/* Key panel */}
      <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}>
        <ApiKeyPanel />
      </motion.div>

      {/* Usage guide */}
      <Panel accent="default" delay={0.2} className="p-6 space-y-5">
        <div className="flex items-center gap-2 mb-1">
          <Info className="w-3.5 h-3.5 text-white/25" />
          <p className="text-[10px] font-mono text-white/25 uppercase tracking-[0.2em]">Maelekezo ya Matumizi</p>
        </div>

        <div className="space-y-4">
          {[
            { n:'01', t:'Hatua ya C — Zalisha Ufunguo', d:'Piga POST /api/v1/generate-key/ ukiweka Token yako kwenye Header ya Authorization.', c:'text-violet-400' },
            { n:'02', t:'Tumia kwenye Maombi',           d:'Kila unapotuma ombi la download, weka X-API-Key: <ufunguo_wako> kwenye Header.', c:'text-amber-400' },
            { n:'03', t:'Zalisha Upya Mara kwa Mara',    d:'Kwa usalama, zalisha ufunguo mpya mara kwa mara au ukishuku ufunguo umevujishwa.', c:'text-mint-400' },
          ].map(({ n, t, d, c }) => (
            <motion.div key={n}
              initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
              transition={{ delay: 0.3 + parseInt(n)*0.08 }}
              className="flex items-start gap-4"
            >
              <span className={`text-xs font-mono font-bold ${c} opacity-50 mt-0.5 shrink-0`}>{n}</span>
              <div>
                <p className="text-xs font-mono text-white/65 font-semibold mb-0.5">{t}</p>
                <p className="text-[11px] font-mono text-white/25 leading-relaxed">{d}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Code example */}
        <div className="pt-4 border-t border-white/[0.05]">
          <div className="flex items-center gap-2 mb-3">
            <Code2 className="w-3.5 h-3.5 text-white/20" />
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">Mfano wa cURL</p>
          </div>
          <div className="glass rounded-xl p-4 font-mono text-[11px] leading-relaxed border border-white/[0.05] overflow-x-auto">
            <div className="space-y-0.5">
              <div><span className="text-violet-400">POST</span> <span className="text-white/35">/api/v1/generate-key/</span></div>
              <div><span className="text-amber-400/70">Authorization:</span> <span className="text-white/25">Token &lt;token_yako&gt;</span></div>
              <div className="mt-3 pt-3 border-t border-white/[0.05]">
                <span className="text-mint-400/70"># Jibu (201 Created)</span>
              </div>
              <div><span className="text-white/20">{'{'}</span></div>
              <div className="pl-4"><span className="text-blue-400/70">"status"</span><span className="text-white/20">: </span><span className="text-amber-300/70">"Success"</span><span className="text-white/20">,</span></div>
              <div className="pl-4"><span className="text-blue-400/70">"message"</span><span className="text-white/20">: </span><span className="text-amber-300/70">"Ufunguo wako umezalishwa..."</span><span className="text-white/20">,</span></div>
              <div className="pl-4"><span className="text-blue-400/70">"api_key"</span><span className="text-white/20">: </span><span className="text-mint-400/70">"ZNJy8Xtx.S3d7WGBwEE5ZN..."</span></div>
              <div><span className="text-white/20">{'}'}</span></div>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  )
}
