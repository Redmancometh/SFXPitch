import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePresentationData } from '../context/AppContext'

const priorityLabel = {
  P0: 'Mission Critical',
  P1: 'High Value'
}

const priorityClass = {
  P0: 'priority-p0',
  P1: 'priority-p1'
}

function MilestonesPage() {
  const {
    pitch: { buildMilestones, milestoneCards, phaseSystems }
  } = usePresentationData()
  const fallbackMilestoneId = buildMilestones[0]?.id ?? ''
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCardId, setSelectedCardId] = useState('')
  const requestedMilestoneId = searchParams.get('phase')

  const activeMilestone =
    buildMilestones.find((milestone) => milestone.id === requestedMilestoneId) ?? buildMilestones[0]

  const selectedMilestoneId = activeMilestone?.id ?? fallbackMilestoneId

  const activeSystems = useMemo(
    () => phaseSystems.filter((system) => system.milestoneId === selectedMilestoneId),
    [phaseSystems, selectedMilestoneId]
  )

  const activeCards = useMemo(
    () => milestoneCards.filter((card) => card.milestoneId === selectedMilestoneId),
    [milestoneCards, selectedMilestoneId]
  )

  const selectedCard = useMemo(
    () => activeCards.find((card) => card.id === selectedCardId) ?? activeCards[0],
    [activeCards, selectedCardId]
  )

  const systemCountByMilestone = useMemo(
    () =>
      buildMilestones.reduce((accumulator, milestone) => {
        accumulator[milestone.id] = phaseSystems.filter(
          (system) => system.milestoneId === milestone.id
        ).length
        return accumulator
      }, {}),
    [buildMilestones, phaseSystems]
  )

  const taskCountByMilestone = useMemo(
    () =>
      buildMilestones.reduce((accumulator, milestone) => {
        accumulator[milestone.id] = milestoneCards.filter(
          (card) => card.milestoneId === milestone.id
        ).length
        return accumulator
      }, {}),
    [buildMilestones, milestoneCards]
  )

  const handlePhaseSelect = (phaseId) => {
    setSelectedCardId('')
    setSearchParams({ phase: phaseId })
  }

  return (
    <div className="page-stack">
      <section className="board-wrap">
        <div className="board-header">
          <div>
            <p className="eyebrow">Task Packs</p>
            <h1>HLDA Technical Task Packs</h1>
          </div>
          <p>
            Select a phase, then inspect the grouped SWE work packs that realize the module
            blueprint through gateways, mediators, caches, facades, compilers, and control-plane work.
          </p>
        </div>

        <section className="phase-selector" aria-label="HLDA system milestone phases">
          {buildMilestones.map((milestone, index) => (
            <button
              type="button"
              key={milestone.id}
              className={`phase-box ${milestone.id === selectedMilestoneId ? 'phase-box-active' : ''}`}
              style={{ '--lane-index': index }}
              aria-pressed={milestone.id === selectedMilestoneId}
              onClick={() => handlePhaseSelect(milestone.id)}
            >
              <span className="phase-id">{milestone.id}</span>
              <h2>{milestone.title}</h2>
              <p>{milestone.window}</p>
              <small>
                {systemCountByMilestone[milestone.id]} subsystem tracks |{' '}
                {taskCountByMilestone[milestone.id]} task packs
              </small>
            </button>
          ))}
        </section>

        <article className="phase-detail">
          <header className="phase-detail-header">
            <div>
              <p className="milestone-window">{activeMilestone.window}</p>
              <h2>{activeMilestone.title}</h2>
              <p>{activeMilestone.focus}</p>
            </div>
            <span className="gate-tag">{activeMilestone.gate}</span>
          </header>

          <section className="systems-grid" aria-label={`${activeMilestone.title} module tracks`}>
            {activeSystems.map((system) => (
              <article className="system-box" key={system.id}>
                <p className="task-id">{system.id}</p>
                <h3>{system.name}</h3>
                <p>{system.summary}</p>
                <span className="system-owner">{system.owner}</span>
              </article>
            ))}
          </section>
        </article>

        <section className="package-shell">
          <div className="package-grid" aria-label={`${activeMilestone.title} package selection`}>
            {activeCards.map((card, cardIndex) => (
              <button
                key={card.id}
                type="button"
                className={`package-tile ${selectedCard?.id === card.id ? 'package-tile-active' : ''}`}
                onClick={() => setSelectedCardId(card.id)}
                style={{ '--card-index': cardIndex }}
                aria-pressed={selectedCard?.id === card.id}
              >
                <div className="card-top-row">
                  <span className="task-id">{card.id}</span>
                  <span className={`priority-badge ${priorityClass[card.priority]}`}>
                    {priorityLabel[card.priority]}
                  </span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.objective}</p>
                <div className="tile-meta">
                  <span>{card.owner}</span>
                  <span>{card.plannedHours}h</span>
                  <span>{card.durationDays}d elapsed</span>
                  <span>{card.moduleIds.length} modules</span>
                </div>
              </button>
            ))}
          </div>

          {selectedCard ? (
            <article className="package-focus">
              <p className="eyebrow">Selected Task Pack</p>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.objective}</p>

              <p className="card-subhead">Architectural Pattern</p>
              <div className="arch-chip-row">
                <span>{selectedCard.pattern}</span>
              </div>

              <p className="card-subhead">Modules Covered</p>
              <div className="module-dependency-row">
                {selectedCard.moduleIds.map((moduleId) => (
                  <span key={moduleId}>{moduleId}</span>
                ))}
              </div>

              <p className="card-subhead">Checklist</p>
              <ul className="task-checklist">
                {selectedCard.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="card-subhead">Definition Of Done</p>
              <ul className="dod-list">
                {selectedCard.definitionOfDone.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>

              <div className="pill-row">
                <span>{selectedCard.owner}</span>
                <span>{selectedCard.plannedHours} planned hours</span>
                <span>{selectedCard.durationDays} elapsed days</span>
                <span>{priorityLabel[selectedCard.priority]}</span>
              </div>
            </article>
          ) : null}
        </section>
      </section>
    </div>
  )
}

export default MilestonesPage
