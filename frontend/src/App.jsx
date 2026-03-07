import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import BriefingUnlockSequence from './components/BriefingUnlockSequence'
import { useAppState, usePresentationData } from './context/AppContext'
import ArchitecturePage from './pages/ArchitecturePage'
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

  return (
    <div className={previewMode ? 'app-shell shell-preview-mode' : 'app-shell'}>
      <header className="top-nav">
        <div className="brand-block">
          <p>SFx Tactical</p>
          <span>HLDA System Creation Pitch</span>
        </div>
        <nav>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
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

      <main className="app-main">
        <Routes>
          <Route path="/" element={<OverviewPage />} />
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
        summary="The backend auth gateway is validating the session before any planning content is rendered."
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
        title="Loading protected planning payload"
        summary="Authentication succeeded. Waiting for the backend to stream the module, milestone, gate, and executive content bundle."
      />
    )
  }

  return <SecureShell />
}

export default App
