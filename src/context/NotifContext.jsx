import React, { createContext, useContext, useReducer, useCallback } from 'react'

const Ctx = createContext(null)
let uid = 0

export function NotifProvider({ children }) {
  const [notifs, dispatch] = useReducer((s, a) => {
    if (a.type === 'ADD') return [...s, a.n]
    if (a.type === 'DEL') return s.filter(x => x.id !== a.id)
    return s
  }, [])

  const push = useCallback((message, type = 'info', duration = 4200) => {
    const id = ++uid
    dispatch({ type: 'ADD', n: { id, message, type, duration } })
    if (duration > 0) setTimeout(() => dispatch({ type: 'DEL', id }), duration)
    return id
  }, [])

  const dismiss = useCallback((id) => dispatch({ type: 'DEL', id }), [])
  const success  = useCallback((m, d) => push(m, 'success', d), [push])
  const error    = useCallback((m, d) => push(m, 'error',   d), [push])
  const warn     = useCallback((m, d) => push(m, 'warn',    d), [push])
  const info     = useCallback((m, d) => push(m, 'info',    d), [push])

  return <Ctx.Provider value={{ notifs, push, dismiss, success, error, warn, info }}>{children}</Ctx.Provider>
}

export const useNotif = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('useNotif needs NotifProvider')
  return c
}
