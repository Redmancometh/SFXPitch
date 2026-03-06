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
          HLDA System Build Plan
          <span>Transcript-Derived Modules Through Release Gates</span>
        </h1>
        <p className="hero-copy">
          This rewrite turns the presentation transcript into a concrete delivery plan with explicit
          modules, a dependency-aware build path, milestone gates, and executive-ready proof that the
          system can be built without hand-waving the seams.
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
          <h2>Pitch Navigation Map</h2>
          <p>Start with the module blueprint, then use the remaining pages to validate timing, gates, and business outcomes.</p>
        </div>
        <div className="overview-pillar-grid">
          {overviewPillars.map((pillar) => (
            <Link
              key={pillar.id}
              className="overview-pillar-card"
              to={pillar.to}
              style={{ '--pillar-accent': pillar.accent }}
            >
              <p>{pillar.id}</p>
              <h3>{pillar.title}</h3>
              <span>{pillar.summary}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>HLDA Delivery Waves And Task Packs</h2>
          <p>
            Click any wave to open the task packs and execution cards. Leadership can
            inspect wave scope, gates, and delivery load in one view.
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
              <span className="chip-cta">View Task Packs</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default OverviewPage
