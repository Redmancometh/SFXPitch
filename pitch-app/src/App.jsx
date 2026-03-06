import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import { navItems } from './data/pitchData'
import ArchitecturePage from './pages/ArchitecturePage'
import GanttPage from './pages/GanttPage'
import MilestonesPage from './pages/MilestonesPage'
import ModulesPage from './pages/ModulesPage'
import OverviewPage from './pages/OverviewPage'
import PitchPackPage from './pages/PitchPackPage'
import ReleaseGatesPage from './pages/ReleaseGatesPage'

function App() {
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

export default App
