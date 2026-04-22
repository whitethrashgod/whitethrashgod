import { useState, useCallback } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './components/AuthContext'
import Sidebar from './components/Sidebar'
import { Toaster } from './components/UI'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Cases from './pages/Cases'
import CaseDetail from './pages/CaseDetail'
import Upload from './pages/Upload'
import Chatbot from './pages/Chatbot'
import Notifications from './pages/Notifications'
import Admin from './pages/Admin'

let toastId = 0

function AppShell() {
  const { user } = useAuth()
  const loc = useLocation()
  const [toasts, setToasts] = useState([])
  const [unread, setUnread] = useState(3)

  const addToast = useCallback((message) => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  if (!user) {
    return loc.pathname !== '/' ? <Navigate to="/" replace /> : <Login />
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar unreadCount={unread} />
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <Routes>
          <Route path="/dashboard"      element={<Dashboard />} />
          <Route path="/cases"          element={<Cases />} />
          <Route path="/cases/:id"      element={<CaseDetail />} />
          <Route path="/upload"         element={<Upload onToast={addToast} />} />
          <Route path="/chatbot"        element={<Chatbot />} />
          <Route path="/notifications"  element={<Notifications onNotifChange={setUnread} />} />
          <Route path="/admin"          element={<Admin onToast={addToast} />} />
          <Route path="*"               element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
      <Toaster toasts={toasts} />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/*" element={<AppShell />} />
      </Routes>
    </AuthProvider>
  )
}
