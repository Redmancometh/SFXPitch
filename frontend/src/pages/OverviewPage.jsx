import { Link } from 'react-router-dom'
import { usePresentationData } from '../context/AppContext'

function OverviewPage() {
  const {
    pitch: { buildMilestones, overviewPillars, overviewStats }
  } = usePresentationData()

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <p className="eyebrow">Interactive Pitch Site</p>
        <h1>
          HLDA Interactive Site
          <span>The pitch deck and the exploratory pages are meant to work together</span>
        </h1>
        <p className="hero-copy">
          Use the pitch deck for the main presentation, then move through the modules, milestones,
          schedule, readiness, architecture, and summary pages when the room wants to drill into
          specifics.
        </p>
        <div className="hero-actions">
          <Link className="auth-button" to="/pitch">
            Open Pitch Deck
          </Link>
          <Link className="logout-button" to="/modules">
            Open Modules
          </Link>
        </div>
      </section>

      <section className="metric-grid" aria-label="HLDA build overview metrics">
        {overviewStats.map((stat) => (
          <article key={stat.label} className="metric-card">
            <p className="metric-value">{stat.value}</p>
            <p className="metric-label">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>What This Site Covers</h2>
          <p>Start with any section below when the room wants detail beyond the main pitch.</p>
        </div>
        <div className="overview-pillar-grid">
          {overviewPillars.map((pillar) => (
            <Link
              key={pillar.id}
              className="overview-pillar-card"
              to={pillar.to}
              style={{ '--pillar-accent': pillar.accent }}
            >
              <h3>{pillar.title}</h3>
              <span>{pillar.summary}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>MVP Milestones</h2>
          <p>
            Click any milestone to see what gets built in that window and how the MVP is staged
            across the 12 weeks.
          </p>
        </div>
        <div className="milestone-rail">
          {buildMilestones.map((milestone, index) => (
            <Link
              className="milestone-chip milestone-link"
              key={milestone.id}
              style={{ '--chip-index': index }}
              to={`/milestones?phase=${milestone.id}`}
            >
              <p className="milestone-window">{milestone.window}</p>
              <h3>{milestone.title}</h3>
              <p>{milestone.focus}</p>
              <span className="gate-tag">{milestone.gate}</span>
              <span className="chip-cta">Open Milestone</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default OverviewPage
