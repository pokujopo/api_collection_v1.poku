import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link2, X, Clipboard, CheckCircle2 } from 'lucide-react'
import { isValidUrl, detectPlatform } from '../../utils/urlUtils'

const PLACEHOLDERS = [
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://instagram.com/p/ABC123...',
  'https://twitter.com/user/status/...',
  'https://tiktok.com/@user/video/...',
  'https://vimeo.com/123456789',
  'https://soundcloud.com/artist/track',
]

export function UrlInput({ value, onChange, disabled }) {
  const [focused,  setFocused]  = useState(false)
  const [pidx,     setPidx]     = useState(0)
  const [pasted,   setPasted]   = useState(false)
  const inputRef = useRef(null)

  // Cycle placeholder when empty
  useEffect(() => {
    if (value) return
    const t = setInterval(() => setPidx(i => (i + 1) % PLACEHOLDERS.length), 2800)
    return () => clearInterval(t)
  }, [value])

  const valid    = value && isValidUrl(value)
  const platform = value ? detectPlatform(value) : null

  const paste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (text && isValidUrl(text.trim())) {
        onChange({ target: { value: text.trim() } })
        setPasted(true)
        setTimeout(() => setPasted(false), 2000)
      }
    } catch { inputRef.current?.focus() }
  }, [onChange])

  const clear = useCallback(() => {
    onChange({ target: { value: '' } })
    inputRef.current?.focus()
  }, [onChange])

  return (
    <div className="space-y-2">
      <label className="block text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
        URL ya Media
      </label>

      {/* Input container */}
      <div
        className={`
          relative flex items-center rounded-xl border transition-all duration-300
          bg-white/[0.03]
          ${focused
            ? 'border-violet-500/50 shadow-[0_0_0_3px_rgba(139,92,246,0.08),0_0_20px_rgba(139,92,246,0.08)]'
            : valid
            ? 'border-mint-500/35'
            : 'border-white/[0.07] hover:border-white/[0.12]'
          }
          ${disabled ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        {/* Left icon */}
        <div className="pl-4 pr-2.5 shrink-0">
          {valid
            ? <CheckCircle2 className="w-4 h-4 text-mint-400" style={{ filter: 'drop-shadow(0 0 6px rgba(16,185,129,0.7))' }} />
            : <Link2 className="w-4 h-4 text-white/20" />
          }
        </div>

        {/* Input */}
        <div className="relative flex-1 min-w-0">
          <input
            ref={inputRef}
            type="url"
            value={value}
            onChange={onChange}
            disabled={disabled}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full bg-transparent py-4 text-sm font-mono text-white outline-none placeholder-transparent"
            aria-label="URL ya media"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
          />
          {/* Animated placeholder */}
          {!value && (
            <div className="absolute inset-0 flex items-center pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={focused ? 'focus' : pidx}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="text-sm font-mono text-white/12 truncate"
                >
                  {focused ? 'Bandika au andika URL hapa...' : PLACEHOLDERS[pidx]}
                </motion.span>
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1 pr-3 shrink-0">
          {value ? (
            <button
              onClick={clear}
              disabled={disabled}
              className="p-1.5 rounded-lg text-white/20 hover:text-white/60 hover:bg-white/5 transition-all focus-ring"
              aria-label="Futa URL"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={paste}
              disabled={disabled}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-all focus-ring
                ${pasted ? 'text-mint-400' : 'text-white/25 hover:text-violet-400/80 hover:bg-violet-500/8'}`}
              aria-label="Bandika kutoka clipboard"
            >
              {pasted ? <CheckCircle2 className="w-3 h-3" /> : <Clipboard className="w-3 h-3" />}
              {pasted ? 'Imebandikwa' : 'Bandika'}
            </button>
          )}
        </div>
      </div>

      {/* Platform badge */}
      <AnimatePresence>
        {platform && valid && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-2"
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: platform.color, boxShadow: `0 0 6px ${platform.color}` }}
            />
            <span className="text-[11px] font-mono" style={{ color: platform.color }}>
              {platform.name} imetambuliwa
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-[11px] font-mono text-white/18">
        Inakubaliana na YouTube, Instagram, TikTok, Twitter, Vimeo na zaidi ya 1000+
      </p>
    </div>
  )
}
