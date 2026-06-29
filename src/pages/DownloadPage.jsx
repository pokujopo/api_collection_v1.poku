import React, { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, AlertCircle, ArrowRight, Terminal } from 'lucide-react'
import { useDownload } from '../hooks/useDownload'
import { useApiKey } from '../hooks/useApiKey'
import { isValidUrl } from '../utils/urlUtils'
import { UrlInput } from '../components/download/UrlInput'
import { FormatSelector } from '../components/download/FormatSelector'
import { TerminalLog } from '../components/download/TerminalLog'
import { DownloadResult } from '../components/download/DownloadResult'
import { VioletButton } from '../components/shared/VioletButton'
import { Panel } from '../components/shared/Panel'

export function DownloadPage() {
  const { apiKey } = useApiKey()
  const dl = useDownload()

  const [url,      setUrl]      = useState('')
  const [format,   setFormat]   = useState('video')
  const [quality,  setQuality]  = useState('720p')
  const [urlError, setUrlError] = useState('')

  const isProcessing = dl.status === 'submitting' || dl.status === 'pending'
  const isDone       = dl.status === 'success' || dl.status === 'failed'

  const handleSubmit = useCallback(async () => {
    setUrlError('')
    if (!url.trim())              { setUrlError('URL ya media inahitajika'); return }
    if (!isValidUrl(url.trim()))  { setUrlError('Ingiza URL sahihi (http:// au https://)'); return }
    if (!apiKey)                   return
    await dl.submit(url.trim(), format, format === 'video' ? quality : '', apiKey)
  }, [url, format, quality, apiKey, dl])

  const handleReset = useCallback(() => {
    dl.reset(); setUrl(''); setUrlError('')
  }, [dl])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !isProcessing && !isDone && apiKey) handleSubmit()
  }, [handleSubmit, isProcessing, isDone, apiKey])

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto" onKeyDown={handleKeyDown}>
      {/* Header */}
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg glass-violet flex items-center justify-center">
            <Download className="w-4 h-4 text-violet-400" />
          </div>
          <h1 className="text-xl font-display font-bold text-white">Pakua Media</h1>
        </div>
        <p className="text-sm font-mono text-white/25 ml-11">
          POST /api/v1/download/ → Celery → GET /status/{'{id}'}/
        </p>
      </motion.div>

      {/* No API key warning */}
      <AnimatePresence>
        {!apiKey && (
          <motion.div
            initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-amber-500/[0.07] border border-amber-400/20"
          >
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-mono text-amber-400 font-semibold">X-API-Key Inahitajika</p>
              <p className="text-[11px] font-mono text-amber-400/60 mt-0.5">
                Lazima uzalishe API Key kwanza kabla ya kupakua.
              </p>
            </div>
            <Link to="/app/keys">
              <span className="flex items-center gap-1 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors shrink-0">
                Zalisha <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Left: form */}
        <div className="lg:col-span-3 space-y-4">
          <Panel className="p-6 space-y-6">
            {/* URL */}
            <div>
              <UrlInput
                value={url}
                onChange={e => { setUrl(e.target.value); setUrlError('') }}
                disabled={isProcessing || isDone}
              />
              {urlError && (
                <motion.p initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }}
                  className="mt-2 text-[11px] font-mono text-rose-400 flex items-center gap-1"
                >
                  <span className="opacity-60">▲</span> {urlError}
                </motion.p>
              )}
            </div>

            {/* Format & quality */}
            <FormatSelector
              format={format} quality={quality}
              onFormat={setFormat} onQuality={setQuality}
              disabled={isProcessing || isDone}
            />

            {/* Submit */}
            {dl.status === 'idle' && (
              <>
                <VioletButton
                  onClick={handleSubmit}
                  size="lg"
                  className="w-full"
                  disabled={!apiKey || !url}
                >
                  <Download className="w-4 h-4" />
                  Tuma Ombi la Kupakua
                </VioletButton>
                {apiKey && (
                  <p className="text-center text-[10px] font-mono text-white/15">
                    Bonyeza <kbd className="px-1.5 py-0.5 rounded glass border border-white/8 text-white/20 font-mono text-[9px]">Enter</kbd> kutuma
                  </p>
                )}
              </>
            )}
          </Panel>

          {/* Result panel */}
          <AnimatePresence>
            {(isProcessing || isDone) && (
              <Panel className="p-6">
                <DownloadResult
                  status={dl.status}
                  downloadLink={dl.downloadLink}
                  taskName={dl.taskName}
                  error={dl.error}
                  elapsed={dl.elapsed}
                  taskId={dl.taskId}
                  onReset={handleReset}
                />
              </Panel>
            )}
          </AnimatePresence>
        </div>

        {/* Right: terminal + info */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}>
            <TerminalLog logs={dl.logs} status={dl.status} />

            {/* Config info */}
            <Panel noAnimate className="p-4 mt-4 space-y-3">
              <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">Maelezo ya Ombi</p>
              <div className="space-y-2">
                {[
                  { k:'Mwisho (Endpoint)', v:'POST /api/v1/download/' },
                  { k:'Aina ya faili',     v:`${format}` },
                  { k:'Ubora',             v: format === 'video' ? quality : 'Bora zaidi' },
                  { k:'Kura (Polling)',    v:'Kila sekunde 3' },
                  { k:'Hali',             v: dl.status, hi: true },
                ].map(({ k, v, hi }) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/20">{k}</span>
                    <span className={`text-[10px] font-mono ${hi ? 'text-violet-400' : 'text-white/45'} truncate max-w-[140px] text-right`}>{v}</span>
                  </div>
                ))}
              </div>
            </Panel>

            {/* API docs tip */}
            <div className="flex items-start gap-2.5 p-3.5 glass rounded-xl border border-white/[0.05] mt-3">
              <Terminal className="w-3.5 h-3.5 text-violet-400/50 shrink-0 mt-0.5" />
              <p className="text-[10px] font-mono text-white/20 leading-relaxed">
                Status inaweza kuwa: <span className="text-amber-400/60">Pending</span> → <span className="text-mint-400/60">Success</span> au <span className="text-rose-400/60">Failed</span>. Faili linafutwa baada ya muda (Celery Beat).
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
