import { Link } from 'react-router-dom'
import { usePresentationData } from '../context/AppContext'

function OverviewPage() {
  const {
    pitch: { buildMilestones, overviewPillars, overviewStats }
  } = usePresentationData()

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <p className="eyebrow">SFx Tactical Pitch</p>
        <h1>
          HLDA Pilot Pitch
          <span>Operational Value, Delivery Plan, and Launch Readiness</span>
        </h1>
        <p className="hero-copy">
          HLDA brings asset traceability, live alerting, mission support, cargo visibility, and
          executive reporting into one operating picture. This deck shows why it matters, what the
          pilot includes, and how it can be delivered on a credible 12-week plan.
        </p>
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
          <h2>How To Read This Pitch</h2>
          <p>
            Start with the product capabilities, then use the remaining pages to validate delivery,
            readiness, platform design, and business outcomes.
          </p>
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
          <h2>Pilot Delivery Plan</h2>
          <p>
            Click any wave to see what comes online and how the team stages the pilot without
            breaking credibility on scope discipline or launch readiness.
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
              <span className="chip-cta">Open Delivery Story</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default OverviewPage
