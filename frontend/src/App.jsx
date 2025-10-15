import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import TopBar from './components/TopBar'
import LowerPanel from './components/LowerPanel'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import endpoints from './components/hooks/endpoints'

export default function App() {
  const [view, setView] = useState('transcript')
  const [fileText, setFileText] = useState('')
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  // try to get current user (backend should check JWT cookie)
  useEffect(() => {
    let mounted = true
    fetch(endpoints.me, { credentials: 'include' }).then(r => r.ok ? r.json() : null).then(data => {
      if (!mounted) return
      setUser(data)
    }).catch(() => {})
    return () => { mounted = false }
  }, [])

  return (
    <div className="app-root">
      <div className="container">
        <TopBar onSelect={(v) => setView(v)} />

        <Routes>
          <Route path="/" element={(
            <LowerPanel view={view} fileText={fileText} onFileLoad={(text) => { setFileText(text); setView('file') }} onChangeView={(v) => setView(v)} />
          )} />

          <Route path="/signup" element={<Signup navigate={(p) => navigate(p)} />} />
          <Route path="/login" element={<Login navigate={(p) => navigate(p)} />} />

          <Route path="/dashboard" element={<ProtectedRoute user={user}><Dashboard /></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  )
}

function ProtectedRoute({ user, children }){
  const navigate = useNavigate()
  useEffect(() => {
    if (user === null) return // still loading
    if (!user) navigate('/login')
  }, [user])
  if (!user) return <div style={{padding:24}}>Checking authentication...</div>
  return children
}
