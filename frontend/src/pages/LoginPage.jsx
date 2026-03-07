import { useEffect, useMemo, useState } from 'react'
import { useAppState } from '../context/AppContext'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

function LoginPage() {
  const { authError, clearAuthError, login, loginPending } = useAppState()
  const prefersReducedMotion = usePrefersReducedMotion()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [phase, setPhase] = useState('intro-dark')

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined
    }

    const wakeTimer = window.setTimeout(() => setPhase('screen-wakes'), 100)
    const readyTimer = window.setTimeout(() => setPhase('credentials-ready'), 520)

    return () => {
      window.clearTimeout(wakeTimer)
      window.clearTimeout(readyTimer)
    }
  }, [prefersReducedMotion])

  const resolvedPhase = loginPending
    ? 'scan-in-progress'
    : authError
      ? 'access-denied'
      : prefersReducedMotion
        ? 'credentials-ready'
        : phase

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await login({ username, password })
    } catch {
      // Provider-owned error state handles the denied branch.
    }
  }

  const statusLine = useMemo(() => {
    if (loginPending) {
      return 'Credential seal check in progress. Verifying operator access.'
    }

    if (authError) {
      return 'Access denied. Reconfirm credentials and try the secure gateway again.'
    }

    switch (resolvedPhase) {
      case 'intro-dark':
        return 'Secure login console is waking and waiting for an authorized operator.'
      case 'screen-wakes':
        return 'Secure sign-in surface is online and ready for credential entry.'
      case 'credentials-ready':
      default:
        return 'Enter credentials to continue into the protected workspace.'
    }
  }, [authError, loginPending, resolvedPhase])

  return (
    <div className="app-shell">
      <main className="auth-shell" data-auth-phase={resolvedPhase}>
        <section className="auth-layout auth-layout-solo">
          <section className="auth-console-shell auth-console-shell-solo">
            <div className="auth-card">
              <div className="auth-card-header">
                <p className="eyebrow">Operator Access</p>
                <h2>Secure Login</h2>
                <p className="auth-status-copy" aria-live="polite">
                  {statusLine}
                </p>
              </div>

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
                    if (!loginPending) {
                      setPhase('credentials-ready')
                    }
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
                    if (!loginPending) {
                      setPhase('credentials-ready')
                    }
                  }}
                />

                {authError ? <p className="auth-error">{authError}</p> : null}

                <button type="submit" className="auth-button" disabled={loginPending}>
                  {loginPending ? 'Authenticating...' : 'Authenticate'}
                </button>
              </form>

              <div className="auth-console-strip" aria-hidden="true">
                <span>access gateway</span>
                <span>{loginPending ? 'scan active' : 'credentials ready'}</span>
                <span>{authError ? 'access denied' : 'locked'}</span>
              </div>

              <p className="auth-meta">
                Access is managed from the backend user catalog. Protected data is requested only
                after the session is accepted.
              </p>
            </div>
          </section>
        </section>
      </main>
    </div>
  )
}

export default LoginPage
