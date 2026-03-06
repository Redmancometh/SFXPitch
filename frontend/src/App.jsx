import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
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

function SecureShell() {
  const { logout, refreshContent, session, contentError } = useAppState()
  const { pitch } = usePresentationData()
  const { navItems } = pitch

  if (contentError) {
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

  return (
    <div className="app-shell">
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
  const { booting, content, session } = useAppState()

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
