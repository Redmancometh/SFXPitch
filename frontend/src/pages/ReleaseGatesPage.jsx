import { useMemo, useState } from 'react'
import { usePresentationData } from '../context/AppContext'

function getReadinessLabel(score) {
  if (score >= 85) {
    return 'Strong'
  }

  if (score >= 70) {
    return 'Advancing'
  }

  if (score >= 60) {
    return 'Building'
  }

  return 'Emerging'
}

function ReleaseGatesPage() {
  const {
    pitch: { buildMilestones, releaseGates }
  } = usePresentationData()
  const [selectedId, setSelectedId] = useState(releaseGates[0]?.id ?? '')

  const stage = useMemo(
    () => releaseGates.find((item) => item.id === selectedId) ?? releaseGates[0],
    [releaseGates, selectedId]
  )
  const stageMilestone = useMemo(
    () => buildMilestones.find((item) => item.id === stage.milestoneId),
    [buildMilestones, stage]
  )

  return (
    <div className="page-stack">
      <section className="overview-block">
        <div className="board-header">
          <div>
            <p className="eyebrow">Launch Readiness</p>
            <h1>HLDA Pilot Readiness Center</h1>
          </div>
          <p>
            Each wave is tied to measurable proof that HLDA is ready for the next demo, pilot
            milestone, or executive review.
          </p>
        </div>
        <div className="gate-progress-strip">
          {releaseGates.map((item, index) => (
            <div key={item.id} className="gate-progress-item">
              <header>
                <p>{item.label}</p>
                <span>{getReadinessLabel(item.readiness)}</span>
              </header>
              <div className="gate-progress-track">
                <span style={{ width: `${item.readiness}%`, '--stage-accent': item.accent }} />
              </div>
              {index < releaseGates.length - 1 ? <i aria-hidden="true" /> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="release-shell">
        <div className="stage-rail" aria-label="Release gate stages">
          {releaseGates.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={item.id === selectedId}
              className={`stage-button ${item.id === selectedId ? 'stage-active' : ''}`}
              style={{ '--stage-accent': item.accent }}
              onClick={() => setSelectedId(item.id)}
            >
              <p>
                {buildMilestones.find((milestone) => milestone.id === item.milestoneId)?.window}
              </p>
              <h3>{item.label}</h3>
              <span>
                {item.checkpoint} - {getReadinessLabel(item.readiness)}
              </span>
            </button>
          ))}
        </div>

        <article className="stage-detail">
          <header>
            <p className="eyebrow">Pilot Readiness Snapshot</p>
            <h2>{stage.label}</h2>
            <p className="stage-link-meta">
              Linked milestone: {stageMilestone?.title} ({stageMilestone?.window})
            </p>
            <p>{stage.objective}</p>
          </header>

          <div className="readiness-row">
            <div
              className="readiness-ring"
              style={{
                '--ring-value': `${stage.readiness}%`,
                '--ring-accent': stage.accent
              }}
              aria-label={`${stage.label} readiness ${stage.readiness} percent`}
            >
              <span>{getReadinessLabel(stage.readiness)}</span>
              <small>Pilot proof</small>
            </div>

            <div className="quality-grid">
              {stage.qualityVectors.map((vector) => (
                <div key={vector.label} className="quality-row">
                  <p>{vector.label}</p>
                  <div className="quality-bar">
                    <span style={{ width: `${vector.score}%`, background: stage.accent }} />
                  </div>
                  <strong>{vector.score}%</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="criteria-grid">
            <section>
              <h3>Proof Already In Place</h3>
              <ul>
                {stage.entryCriteria.map((criterion) => (
                  <li key={criterion.name}>
                    <span className={criterion.done ? 'dot-ok' : 'dot-pending'} aria-hidden="true" />
                    <span>{criterion.name}</span>
                    <span className="criterion-status">
                      {criterion.done ? 'Ready' : 'Still landing'}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3>Proof Still To Land</h3>
              <ul>
                {stage.exitCriteria.map((criterion) => (
                  <li key={criterion.name}>
                    <span className={criterion.done ? 'dot-ok' : 'dot-pending'} aria-hidden="true" />
                    <span>{criterion.name}</span>
                    <span className="criterion-status">
                      {criterion.done ? 'Ready' : 'Still landing'}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </section>
    </div>
  )
}

export default ReleaseGatesPage
