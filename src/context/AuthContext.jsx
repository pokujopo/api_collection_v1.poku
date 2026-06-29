import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { authApi } from '../services/api'

const Ctx = createContext(null)

const init = { user: null, token: null, isAuthenticated: false, isLoading: true, error: null }

function reducer(s, a) {
  switch (a.type) {
    case 'RESTORE':    return { ...s, user: a.user, token: a.token, isAuthenticated: true, isLoading: false }
    case 'SUCCESS':    return { ...s, user: a.user, token: a.token, isAuthenticated: true, isLoading: false, error: null }
    case 'LOGOUT':     return { ...init, isLoading: false }
    case 'LOADING':    return { ...s, isLoading: a.v }
    case 'ERROR':      return { ...s, error: a.msg, isLoading: false }
    case 'CLEAR_ERR':  return { ...s, error: null }
    case 'NO_SESSION': return { ...s, isLoading: false }
    default:           return s
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init)

  useEffect(() => {
    const token   = localStorage.getItem('ac_token')
    const userRaw = localStorage.getItem('ac_user')
    if (token && userRaw) {
      try   { dispatch({ type: 'RESTORE', user: JSON.parse(userRaw), token }) }
      catch { localStorage.removeItem('ac_token'); localStorage.removeItem('ac_user'); dispatch({ type: 'NO_SESSION' }) }
    } else { dispatch({ type: 'NO_SESSION' }) }
  }, [])

  useEffect(() => {
    const h = () => logout()
    window.addEventListener('ac:unauthorized', h)
    return () => window.removeEventListener('ac:unauthorized', h)
  }, [])

  const login = useCallback(async (username, password) => {
    dispatch({ type: 'LOADING', v: true }); dispatch({ type: 'CLEAR_ERR' })
    try {
      const res = await authApi.login({ username, password })
      const { token, user_id } = res.data
      const user = { id: user_id, username }
      localStorage.setItem('ac_token', token)
      localStorage.setItem('ac_user',  JSON.stringify(user))
      dispatch({ type: 'SUCCESS', user, token })
      return { ok: true }
    } catch (e) {
      const msg = e.response?.data?.detail || e.response?.data?.non_field_errors?.[0] || 'Imeshindwa — jaribu tena'
      dispatch({ type: 'ERROR', msg }); return { ok: false, error: msg }
    }
  }, [])

  const register = useCallback(async (username, email, password) => {
    dispatch({ type: 'LOADING', v: true }); dispatch({ type: 'CLEAR_ERR' })
    try {
      const res = await authApi.register({ username, email, password })
      const { token, user_id } = res.data
      const user = { id: user_id, username, email }
      localStorage.setItem('ac_token', token)
      localStorage.setItem('ac_user',  JSON.stringify(user))
      dispatch({ type: 'SUCCESS', user, token })
      return { ok: true }
    } catch (e) {
      const d = e.response?.data
      const msg = d?.username?.[0] || d?.email?.[0] || d?.password?.[0] || d?.detail || 'Usajili umeshindwa'
      dispatch({ type: 'ERROR', msg }); return { ok: false, error: msg }
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('ac_token')
    localStorage.removeItem('ac_user')
    localStorage.removeItem('ac_apikey')
    dispatch({ type: 'LOGOUT' })
  }, [])

  const clearError = useCallback(() => dispatch({ type: 'CLEAR_ERR' }), [])

  return <Ctx.Provider value={{ ...state, login, register, logout, clearError }}>{children}</Ctx.Provider>
}

export const useAuth = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAuth needs AuthProvider')
  return c
}
