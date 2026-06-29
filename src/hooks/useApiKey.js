import { useState, useCallback } from 'react'
import { keyApi } from '../services/api'

export function useApiKey() {
  const [apiKey,   setApiKey]   = useState(() => localStorage.getItem('ac_apikey') || null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [justGenerated, setJustGenerated] = useState(false)

  const generate = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const res = await keyApi.generate()
      // Response: { status, message, api_key }
      const key = res.data?.api_key || res.data?.key || Object.values(res.data).find(v => typeof v === 'string' && v.includes('.'))
      if (!key) throw new Error('Hakuna ufunguo uliorejesha')
      localStorage.setItem('ac_apikey', key)
      setApiKey(key)
      setJustGenerated(true)
      setTimeout(() => setJustGenerated(false), 3000)
      return { ok: true, key }
    } catch (e) {
      const msg = e.response?.data?.detail || e.response?.data?.message || e.message || 'Imeshindwa kuzalisha ufunguo'
      setError(msg); return { ok: false, error: msg }
    } finally { setLoading(false) }
  }, [])

  const revoke       = useCallback(() => { localStorage.removeItem('ac_apikey'); setApiKey(null); setRevealed(false) }, [])
  const toggleReveal = useCallback(() => setRevealed(r => !r), [])
  const copyKey      = useCallback(async () => {
    if (!apiKey) return false
    try { await navigator.clipboard.writeText(apiKey); return true } catch { return false }
  }, [apiKey])

  // Masked: first 8 chars + dots + last 4 chars  e.g. "ZNJy8Xtx.S3d7WGBw..."
  const maskedKey = apiKey
    ? `${apiKey.slice(0, 12)}${'•'.repeat(16)}${apiKey.slice(-4)}`
    : null

  return { apiKey, maskedKey, loading, error, revealed, justGenerated, generate, revoke, toggleReveal, copyKey }
}
