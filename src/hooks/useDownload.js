import { useState, useRef, useCallback, useEffect } from 'react'
import { downloadApi } from '../services/api'

// Poll every 3 seconds as per API docs
const POLL_MS = 3000

export function useDownload() {
  const [dl, setDl] = useState({
    status: 'idle',    // idle | submitting | pending | success | failed
    taskId: null,
    taskName: null,
    downloadLink: null,
    error: null,
    logs: [],
    elapsed: 0,
    responseData: null,
  })

  const pollRef    = useRef(null)
  const timerRef   = useRef(null)
  const startRef   = useRef(null)

  const log = useCallback((msg, type = 'info') => {
    setDl(s => ({ ...s, logs: [...s.logs, { msg, type, ts: Date.now() }] }))
  }, [])

  const stopAll = useCallback(() => {
    clearInterval(pollRef.current); pollRef.current = null
    clearInterval(timerRef.current); timerRef.current = null
  }, [])

  const startTimer = useCallback(() => {
    startRef.current = Date.now()
    timerRef.current = setInterval(() => {
      setDl(s => ({ ...s, elapsed: Math.floor((Date.now() - startRef.current) / 1000) }))
    }, 1000)
  }, [])

  const pollStatus = useCallback(async (id) => {
    try {
      const res = await downloadApi.status(id)
      const data = res.data
      // API response fields: id, link, format_type, quality, status, name, error_message, download_link
      const rawStatus = (data?.status || '').toLowerCase()

      if (rawStatus === 'success') {
        stopAll()
        log(`✓ Imekamilika — ${data.name || 'faili liko tayari'}`, 'success')
        log(`↓ Link: ${data.download_link}`, 'success')
        setDl(s => ({
          ...s,
          status: 'success',
          downloadLink: data.download_link,
          taskName: data.name,
          responseData: data,
        }))
      } else if (rawStatus === 'failed' || rawStatus === 'error') {
        stopAll()
        const errMsg = data?.error_message || 'Kazi imeshindwa kwenye server'
        log(`✗ ${errMsg}`, 'error')
        setDl(s => ({ ...s, status: 'failed', error: errMsg }))
      } else if (rawStatus === 'cleaned') {
        stopAll()
        log('⚠ Faili limefutwa na server (storage cleanup)', 'warn')
        setDl(s => ({ ...s, status: 'failed', error: 'Faili limesafishwa na server. Omba upya.' }))
      } else {
        // Still pending
        log(`◈ Hali: ${data?.status || 'Inaendelea'} — Celery worker inafanya kazi...`, 'pending')
      }
    } catch (e) {
      if (e.response?.status === 404) {
        log('◈ Kazi imesajiliwa — inasubiri worker...', 'pending')
      } else {
        log(`⚠ Poll error: ${e.message}`, 'warn')
      }
    }
  }, [stopAll, log])

  const submit = useCallback(async (link, formatType, quality, apiKey) => {
    setDl({ status: 'submitting', taskId: null, taskName: null, downloadLink: null, error: null, logs: [], elapsed: 0, responseData: null })

    log('◈ Kuanzisha ombi la kupakua...', 'info')
    log(`◈ URL: ${link}`, 'info')
    log(`◈ Aina: ${formatType}${quality ? ` | Ubora: ${quality}` : ''}`, 'info')

    try {
      const payload = { link, format_type: formatType, quality: quality || '' }
      log('◈ Inatuma kwa Celery worker...', 'info')

      const res = await downloadApi.start(payload, apiKey)
      const id  = res.data?.id || res.data?.task_id
      if (!id) throw new Error('Hakuna ID iliyorejesha')

      log(`◈ Kazi imesajiliwa [ID: ${id}]`, 'info')
      log('◈ Inasubiri matokeo — kuangalia kila sekunde 3...', 'info')

      setDl(s => ({ ...s, status: 'pending', taskId: id }))
      startTimer()

      // Immediate + interval polling
      pollStatus(id)
      pollRef.current = setInterval(() => pollStatus(id), POLL_MS)

      return { ok: true, id }
    } catch (e) {
      const msg = e.response?.data?.detail || e.response?.data?.error || e.message || 'Ombi limeshindwa'
      log(`✗ ${msg}`, 'error')
      setDl(s => ({ ...s, status: 'failed', error: msg }))
      return { ok: false, error: msg }
    }
  }, [log, pollStatus, startTimer])

  const reset = useCallback(() => {
    stopAll()
    setDl({ status: 'idle', taskId: null, taskName: null, downloadLink: null, error: null, logs: [], elapsed: 0, responseData: null })
  }, [stopAll])

  useEffect(() => () => stopAll(), [stopAll])

  return { ...dl, submit, reset }
}
