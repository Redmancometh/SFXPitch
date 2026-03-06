import { useState } from 'react'
import { useAppState } from '../context/AppContext'

function LoginPage() {
  const { authError, clearAuthError, login, loginPending } = useAppState()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await login({ username, password })
    } catch {
      // The provider exposes the error state; no extra handling needed here.
    }
  }

  return (
    <div className="app-shell">
      <main className="auth-shell">
        <section className="auth-layout">
          <article className="pack-card auth-copy-card">
            <p className="eyebrow">Restricted Briefing</p>
            <h1>HLDA Planning Console</h1>
            <p className="hero-copy">
              The module blueprint, task-pack board, release gates, and executive pack now sit
              behind a backend-authenticated gateway. Frontend routes only render after the server
              confirms the session and returns the protected planning payload.
            </p>
            <div className="kpi-table">
              <div className="kpi-row">
                <p>Access Control</p>
                <span>Backend session</span>
                <strong>Required</strong>
              </div>
              <div className="kpi-row">
                <p>Session Storage</p>
                <span>HttpOnly cookie</span>
                <strong>Server-gated</strong>
              </div>
              <div className="kpi-row">
                <p>Content Delivery</p>
                <span>Protected API</span>
                <strong>No frontend data bundle</strong>
              </div>
            </div>
          </article>

          <section className="pack-card auth-card">
            <p className="eyebrow">Sign In</p>
            <h2>Unlock Presentation Access</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
              <label htmlFor="username">Username</label>
              <input
                id="username"
                className="auth-input"
                autoComplete="username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value)
                  clearAuthError()
                }}
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                className="auth-input"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  clearAuthError()
                }}
              />

              {authError ? <p className="auth-error">{authError}</p> : null}

              <button type="submit" className="auth-button" disabled={loginPending}>
                {loginPending ? 'Authorizing...' : 'Open Secure Briefing'}
              </button>
            </form>
            <p className="auth-meta">
              User access is managed from the backend user catalog, not from the frontend bundle.
            </p>
          </section>
        </section>
      </main>
    </div>
  )
}

export default LoginPage
