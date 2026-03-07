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
      return 'Biometric seal check in progress. Passing credentials into the field tablet.'
    }

    if (authError) {
      return 'Clearance rejected. Reconfirm credentials and reissue the tablet handshake.'
    }

    switch (resolvedPhase) {
      case 'intro-dark':
        return 'Tablet chassis sealed. Waiting for an authorized operator.'
      case 'screen-wakes':
        return 'Briefing glass is waking and staging the secure sign-in surface.'
      case 'credentials-ready':
      default:
        return 'Enter credentials to unlock the classified mission briefing.'
    }
  }, [authError, loginPending, resolvedPhase])

  return (
    <div className="app-shell">
      <main className="auth-shell" data-auth-phase={resolvedPhase}>
        <section className="auth-layout">
          <article className="auth-stage-card">
            <div className="auth-stage-chassis" aria-hidden="true">
              <div className="auth-stage-agent">
                <span className="auth-stage-agent-head" />
                <span className="auth-stage-agent-body" />
                <span className="auth-stage-agent-arm" />
              </div>

              <div className="auth-stage-tablet">
                <div className="auth-stage-tablet-rim" />
                <div className="auth-stage-tablet-panel">
                  <div className="auth-stage-tablet-cover">
                    <p>SFx Tactical</p>
                    <strong>Classified briefing tablet</strong>
                    <span>seal engaged</span>
                  </div>

                  <div className="auth-stage-tablet-screen">
                    <header>
                      <span>briefing id 07</span>
                      <strong>HLDA briefing</strong>
                      <small>{loginPending ? 'verifying' : 'standby'}</small>
                    </header>

                    <div className="auth-stage-screen-body">
                      <div className="auth-stage-screen-line" />
                      <div className="auth-stage-screen-line auth-stage-screen-line-short" />
                      <div className="auth-stage-screen-chips">
                        <span>secure relay</span>
                        <span>agent handoff</span>
                        <span>field tablet</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="auth-briefing-copy">
              <p className="eyebrow">Restricted Briefing</p>
              <h1>Operative Tablet Handoff</h1>
              <p className="hero-copy">
                A sealed field tablet unlocks, validates the operator, and expands into the
                protected HLDA planning briefing.
              </p>

              <div className="auth-facts-strip">
                <div>
                  <p>delivery</p>
                  <strong>server-gated session</strong>
                </div>
                <div>
                  <p>surface</p>
                  <strong>classified tablet shell</strong>
                </div>
                <div>
                  <p>payload</p>
                  <strong>protected briefing API</strong>
                </div>
              </div>
            </div>
          </article>

          <section className="auth-console-shell">
            <div className="auth-card">
              <div className="auth-card-header">
                <p className="eyebrow">Operator Sign-In</p>
                <h2>Unlock Briefing Surface</h2>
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
                  {loginPending ? 'Authorizing Operative...' : 'Open Secure Briefing'}
                </button>
              </form>

              <div className="auth-console-strip" aria-hidden="true">
                <span>clearance envelope</span>
                <span>{loginPending ? 'scan active' : 'credentials ready'}</span>
                <span>{authError ? 'access denied' : 'tablet sealed'}</span>
              </div>

              <p className="auth-meta">
                User access is managed from the backend user catalog. Protected briefing data is
                requested only after the session is accepted.
              </p>
            </div>
          </section>
        </section>
      </main>
    </div>
  )
}

export default LoginPage
