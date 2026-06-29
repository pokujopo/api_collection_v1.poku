import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Video, Music } from 'lucide-react'

// Per API docs: format_type = "video" | "audio", quality = "1080p" | "720p" | "360p" (leave blank for audio)
const FORMATS = [
  { value: 'video', label: 'Video', sub: 'MP4 + sauti', icon: Video },
  { value: 'audio', label: 'Audio', sub: 'MP3 / AAC',   icon: Music },
]

const QUALITIES = [
  { value: '1080p', label: '1080p', sub: 'Full HD' },
  { value: '720p',  label: '720p',  sub: 'HD Ready' },
  { value: '360p',  label: '360p',  sub: 'Kawaida'  },
]

export function FormatSelector({ format, quality, onFormat, onQuality, disabled }) {
  return (
    <div className="space-y-5">
      {/* Format */}
      <div className="space-y-2">
        <label className="block text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
          Aina ya Faili
        </label>
        <div className="flex gap-2">
          {FORMATS.map(({ value, label, sub, icon: Icon }) => {
            const active = format === value
            return (
              <button
                key={value}
                onClick={() => onFormat(value)}
                disabled={disabled}
                aria-pressed={active}
                className={`
                  flex-1 flex items-center gap-3 p-3.5 rounded-xl border text-left
                  transition-all duration-200 focus-ring
                  ${active
                    ? 'glass-violet border-violet-500/30 shadow-[0_0_16px_rgba(139,92,246,0.12)]'
                    : 'glass border-white/[0.07] hover:border-white/[0.14]'
                  }
                  ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors
                  ${active ? 'bg-violet-500/20' : 'bg-white/5'}`}>
                  <Icon className={`w-4 h-4 transition-colors ${active ? 'text-violet-400' : 'text-white/25'}`} />
                </div>
                <div>
                  <p className={`text-sm font-mono font-semibold transition-colors ${active ? 'text-violet-300' : 'text-white/55'}`}>
                    {label}
                  </p>
                  <p className="text-[10px] font-mono text-white/25">{sub}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Quality — only for video */}
      <AnimatePresence>
        {format === 'video' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="space-y-2 overflow-hidden"
          >
            <label className="block text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
              Ubora wa Video
            </label>
            <div className="grid grid-cols-3 gap-2">
              {QUALITIES.map(({ value, label, sub }) => {
                const active = quality === value
                return (
                  <button
                    key={value}
                    onClick={() => onQuality(value)}
                    disabled={disabled}
                    aria-pressed={active}
                    className={`
                      p-3 rounded-xl border text-center transition-all duration-200 focus-ring
                      ${active
                        ? 'glass-amber border-amber-400/30 shadow-[0_0_14px_rgba(251,191,36,0.1)]'
                        : 'glass border-white/[0.07] hover:border-white/[0.14]'
                      }
                      ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
                    `}
                  >
                    <p className={`text-sm font-mono font-bold transition-colors ${active ? 'text-amber-300' : 'text-white/50'}`}>
                      {label}
                    </p>
                    <p className="text-[10px] font-mono text-white/20 mt-0.5">{sub}</p>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
