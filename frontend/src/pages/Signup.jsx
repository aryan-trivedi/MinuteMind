import React, { useState } from 'react'
import endpoints from '../components/hooks/endpoints'

export default function Signup({ navigate }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(endpoints.signup, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
        credentials: 'include', // include cookies for JWT cookie-based auth
      })
      if (!res.ok) throw new Error('Signup failed')
      // assume backend sets cookie and returns basic user info
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create account</h1>
        <p className="hint">Join and start transcribing your audio files.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <div className="error">{error}</div>}
          <button className="btn accent" type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Sign up'}</button>
        </form>
      </div>
    </div>
  )
}
