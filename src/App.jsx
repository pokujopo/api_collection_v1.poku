import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { NotifProvider } from './context/NotifContext'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { AppLayout } from './components/layout/AppLayout'
import { Toasts } from './components/shared/Toasts'
import { RingLoader } from './components/shared/Loaders'
import { AuthPage } from './pages/AuthPage'
import { DashboardPage } from './pages/DashboardPage'
import { DownloadPage } from './pages/DownloadPage'
import { KeysPage } from './pages/KeysPage'
import { NotFoundPage } from './pages/NotFoundPage'

function Spinner() {
  return (
    <div className="min-h-screen bg-[#08070D] flex items-center justify-center">
      <RingLoader size={48} />
    </div>
  )
}

function Protected({ children }) {
  return (
    <ProtectedRoute>
      <AppLayout>{children}</AppLayout>
    </ProtectedRoute>
  )
}

export default function App() {
  return (
    <NotifProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toasts />
          <Suspense fallback={<Spinner />}>
            <Routes>
              <Route path="/"                element={<Navigate to="/app" replace />} />
              <Route path="/auth"            element={<AuthPage />} />
              <Route path="/app"             element={<Protected><DashboardPage /></Protected>} />
              <Route path="/app/download"    element={<Protected><DownloadPage /></Protected>} />
              <Route path="/app/keys"        element={<Protected><KeysPage /></Protected>} />
              <Route path="*"               element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </NotifProvider>
  )
}
