import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { RingLoader } from '../shared/Loaders'

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center">
      <div className="text-center space-y-4">
        <RingLoader size={52} />
        <p className="text-[10px] font-mono text-white/20 tracking-[0.3em] uppercase">Inaanzisha</p>
      </div>
    </div>
  )
  if (!isAuthenticated) return <Navigate to="/auth" replace />
  return children
}
