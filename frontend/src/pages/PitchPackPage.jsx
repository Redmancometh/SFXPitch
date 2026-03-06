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
            Visual summary of the value, risk, and approvals required to deliver the rewritten
            module-by-module HLDA plan on the current 12-week pilot schedule.
          </p>
        </header>
      </section>

      <section className="pack-grid">
        <article className="pack-card architecture-link-card">
          <header>
            <p className="eyebrow">Modules</p>
            <h2>Module Blueprint</h2>
          </header>
          <p>
            Review the transcript-derived module plan before looking at KPIs. The rest of the pack
            assumes those module seams are the source of truth.
          </p>
          <Link className="arch-inline-link" to="/modules">
            Open Module Blueprint
          </Link>
        </article>

        <article className="pack-card architecture-link-card">
          <header>
            <p className="eyebrow">Architecture</p>
            <h2>Implementation Summary</h2>
          </header>
          <p>
            Review the system architecture page for layer boundaries, runtime flow, and control
            domains that the module plan depends on.
          </p>
          <Link className="arch-inline-link" to="/architecture">
            Open Architecture Summary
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
                  <p>{risk.id}</p>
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
