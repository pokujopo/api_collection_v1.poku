import axios from 'axios'

const BASE_URL = 'https://api-collection-poku.onrender.com'

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

// Attach auth token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ac_token')
  if (token) config.headers.Authorization = `Token ${token}`
  return config
}, Promise.reject)

// Global 401 handler
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ac_token')
      localStorage.removeItem('ac_user')
      window.dispatchEvent(new CustomEvent('ac:unauthorized'))
    }
    return Promise.reject(err)
  }
)

/* ── Auth ─────────────────────────────────────────────── */
export const authApi = {
  register: (data) => api.post('/api/v1/register/', data),
  login:    (data) => api.post('/api/v1/login/', data),
}

/* ── API Key ───────────────────────────────────────────── */
// POST /api/v1/generate-key/  — Auth: Token <token>
export const keyApi = {
  generate: () => api.post('/api/v1/generate-key/'),
}

/* ── Downloads ─────────────────────────────────────────── */
// POST /api/v1/download/        — Header: X-API-Key
// GET  /api/v1/download/status/<id>/
export const downloadApi = {
  start:  (payload, apiKey) =>
    api.post('/api/v1/download/', payload, {
      headers: { 'X-API-Key': apiKey },
    }),
  status: (id) => api.get(`/api/v1/download/status/${id}/`),
}
