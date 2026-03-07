import { Link } from 'react-router-dom'
import { usePresentationData } from '../context/AppContext'

function PitchPackPage() {
  const {
    pitch: { decisionAsks, pitchKpis, topRisks }
  } = usePresentationData()

  return (
    <div className="page-stack">
      <section className="pack-card">
        <header>
          <p className="eyebrow">Executive Narrative</p>
          <h1>HLDA Investment Decision Pack</h1>
          <p>
            Visual summary of the value, risk, and approvals required to move HLDA from a strong
            demo story into a credible 12-week pilot.
          </p>
        </header>
      </section>

      <section className="pack-grid">
        <article className="pack-card architecture-link-card">
          <header>
            <p className="eyebrow">Capabilities</p>
            <h2>Capability Blueprint</h2>
          </header>
          <p>
            Review the capability blueprint to see how HLDA delivers secure access, live telemetry,
            incident coordination, cargo visibility, and reporting in one platform.
          </p>
          <Link className="arch-inline-link" to="/modules">
            Open Capability Blueprint
          </Link>
        </article>

        <article className="pack-card architecture-link-card">
          <header>
            <p className="eyebrow">Platform</p>
            <h2>Platform View</h2>
          </header>
          <p>
            Review the platform view for the operating model that keeps field devices, decision
            support, and reporting tied together.
          </p>
          <Link className="arch-inline-link" to="/architecture">
            Open Platform View
          </Link>
        </article>

        <article className="pack-card">
          <header>
            <p className="eyebrow">Business Value</p>
            <h2>KPI Momentum</h2>
          </header>
          <div className="kpi-momentum-grid">
            {pitchKpis.map((kpi, index) => (
              <article key={kpi.label} className="kpi-momentum-card">
                <p>{kpi.label}</p>
                <div className="kpi-momentum-values">
                  <span>{kpi.baseline}</span>
                  <strong>{kpi.target}</strong>
                </div>
                <div className="kpi-momentum-track">
                  <span style={{ '--progress': `${58 + index * 9}%` }} />
                </div>
              </article>
            ))}
          </div>
        </article>

        <article className="pack-card">
          <header>
            <p className="eyebrow">Delivery Risk</p>
            <h2>Risk Heat Overview</h2>
          </header>
          <div className="risk-heat-grid">
            {topRisks.map((risk) => (
              <article key={risk.id} className="risk-heat-card">
                <div className="risk-heat-top">
                  <span>{risk.severity}</span>
                </div>
                <h3>{risk.title}</h3>
                <p>{risk.mitigation}</p>
                <div className="risk-meter">
                  <label>Probability</label>
                  <div>
                    <span style={{ width: `${risk.probability}%` }} />
                  </div>
                </div>
                <div className="risk-meter">
                  <label>Impact</label>
                  <div>
                    <span style={{ width: `${risk.impact}%` }} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </article>
      </section>

      <section className="pack-card">
        <header>
          <p className="eyebrow">Leadership Decisions</p>
          <h2>Immediate Asks For Next Review</h2>
        </header>
        <ol className="decision-list decision-timeline">
          {decisionAsks.map((ask, index) => (
            <li key={ask}>
              <span>Ask {index + 1}</span>
              <p>{ask}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export default PitchPackPage
