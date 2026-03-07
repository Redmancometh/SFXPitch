import { Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import BriefingUnlockSequence from './components/BriefingUnlockSequence'
import { useAppState, usePresentationData } from './context/AppContext'
import ArchitecturePage from './pages/ArchitecturePage'
import ExecutivePitchPage from './pages/ExecutivePitchPage'
import GanttPage from './pages/GanttPage'
import LoginPage from './pages/LoginPage'
import MilestonesPage from './pages/MilestonesPage'
import ModulesPage from './pages/ModulesPage'
import OverviewPage from './pages/OverviewPage'
import PitchPackPage from './pages/PitchPackPage'
import ReleaseGatesPage from './pages/ReleaseGatesPage'

function LoadingState({ title, summary }) {
  return (
    <div className="app-shell">
      <main className="boot-shell">
        <section className="pack-card boot-card">
          <p className="eyebrow">Secure Gateway</p>
          <h1>{title}</h1>
          <p className="hero-copy">{summary}</p>
        </section>
      </main>
    </div>
  )
}

function ContentFailureState({ contentError, logout, refreshContent }) {
  return (
    <div className="app-shell">
      <main className="boot-shell">
        <section className="pack-card boot-card">
          <p className="eyebrow">Content Load Failure</p>
          <h1>Protected content could not be loaded.</h1>
          <p className="hero-copy">{contentError}</p>
          <div className="auth-actions">
            <button type="button" className="auth-button" onClick={refreshContent}>
              Retry Content Load
            </button>
            <button type="button" className="logout-button" onClick={logout}>
              Sign Out
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

function SecureShell({ previewMode = false }) {
  const { logout, session } = useAppState()
  const { pitch } = usePresentationData()
  const { navItems } = pitch
  const location = useLocation()
  const hideTopNav = location.pathname === '/pitch'
  const shellClassName = [
    'app-shell',
    previewMode ? 'shell-preview-mode' : null,
    hideTopNav ? 'shell-pitch-mode' : null
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={shellClassName}>
      {!hideTopNav ? (
        <header className="top-nav">
          <div className="brand-block">
            <p>SFx Tactical</p>
            <span>Interactive Pitch Site</span>
          </div>
          <nav>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/pitch'}
                className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="top-nav-actions">
            <span className="session-pill">
              {session.displayName || session.username} - {session.role}
            </span>
            <button type="button" className="logout-button" onClick={logout}>
              Logout
            </button>
          </div>
        </header>
      ) : null}

      <main className="app-main">
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/pitch" element={<ExecutivePitchPage />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/modules" element={<ModulesPage />} />
          <Route path="/milestones" element={<MilestonesPage />} />
          <Route path="/gantt" element={<GanttPage />} />
          <Route path="/release-gates" element={<ReleaseGatesPage />} />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/pitch-pack" element={<PitchPackPage />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  const {
    booting,
    content,
    contentError,
    finishLoginTransition,
    loginTransitionActive,
    logout,
    refreshContent,
    session
  } = useAppState()

  if (booting) {
    return (
      <LoadingState
        title="Checking server session"
        summary="The backend auth service is validating the session before any pitch content is rendered."
      />
    )
  }

  if (!session) {
    return <LoginPage />
  }

  if (loginTransitionActive) {
    return (
      <div className="app-shell briefing-transition-shell">
        {content ? (
          <div className="briefing-shell-preview briefing-shell-preview-ready" aria-hidden="true">
            <SecureShell previewMode />
          </div>
        ) : null}

        <BriefingUnlockSequence
          ready={Boolean(content) || Boolean(contentError)}
          onComplete={finishLoginTransition}
          session={session}
          showShellPreview={Boolean(content)}
        />
      </div>
    )
  }

  if (contentError && !content) {
    return (
      <ContentFailureState
        contentError={contentError}
        logout={logout}
        refreshContent={refreshContent}
      />
    )
  }

  if (!content) {
    return (
      <LoadingState
        title="Loading protected pitch content"
        summary="Authentication succeeded. Waiting for the backend to stream the pitch, overview, milestones, architecture, and summary bundle."
      />
    )
  }

  return <SecureShell />
}

export default App
