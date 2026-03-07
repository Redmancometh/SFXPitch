import { useMemo, useState } from 'react'
import { usePresentationData } from '../context/AppContext'

function getMilestone(buildMilestones, milestoneId) {
  return buildMilestones.find((item) => item.id === milestoneId)
}

function GanttPage() {
  const {
    pitch: { buildMilestones, ganttConfig, ganttItems }
  } = usePresentationData()
  const [selectedTaskId, setSelectedTaskId] = useState(ganttItems[0]?.id ?? '')
  const totalWeeks = Math.ceil(ganttConfig.workDays / 5)
  const weekTicks = Array.from({ length: totalWeeks }, (_, index) => ({
    label: `W${index + 1}`
  }))

  const selectedTask = useMemo(
    () => ganttItems.find((item) => item.id === selectedTaskId) ?? ganttItems[0],
    [ganttItems, selectedTaskId]
  )

  const selectedMilestone = useMemo(
    () => getMilestone(buildMilestones, selectedTask?.milestoneId),
    [buildMilestones, selectedTask]
  )

  return (
    <div className="page-stack">
      <section className="overview-block">
        <div className="board-header">
          <div>
            <p className="eyebrow">Pilot Timeline</p>
            <h1>HLDA 12-Week Pilot Timeline</h1>
          </div>
          <p>
            Select any timeline bar to see how the pilot lands on the calendar and which readiness
            checkpoint it supports.
          </p>
        </div>
      </section>

      <section className="gantt-shell">
        <section className="gantt-wrap">
          <div className="gantt-track-head" style={{ '--week-count': totalWeeks }}>
            {weekTicks.map((tick) => (
              <span key={tick.label}>{tick.label}</span>
            ))}
          </div>

          <div className="gantt-table">
            {ganttItems.map((item) => {
              const leftPct = ((item.startDay - 1) / ganttConfig.workDays) * 100
              const widthPct = (item.durationDays / ganttConfig.workDays) * 100
              const isActive = selectedTask?.id === item.id

              return (
                <article
                  className={`gantt-row ${isActive ? 'gantt-row-active' : ''}`}
                  key={item.id}
                  onClick={() => setSelectedTaskId(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelectedTaskId(item.id)
                    }
                  }}
                >
                  <div className="gantt-meta">
                    <h4>{item.task}</h4>
                  </div>
                  <div className="gantt-line">
                    <div className="week-grid" style={{ '--week-count': totalWeeks }} />
                    <div
                      className={`gantt-bar ${item.owner.includes('+') ? 'shared-bar' : ''}`}
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    >
                      {item.durationDays}d
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {selectedTask ? (
          <article className="gantt-focus-panel">
            <p className="eyebrow">Timeline Focus</p>
            <h3>{selectedTask.task}</h3>
            <p>{selectedMilestone?.focus}</p>
            <div className="gantt-focus-grid">
              <div>
                <span>Delivery Wave</span>
                <strong>{selectedMilestone?.title}</strong>
              </div>
              <div>
                <span>Window</span>
                <strong>{selectedMilestone?.window}</strong>
              </div>
              <div>
                <span>Checkpoint</span>
                <strong>{selectedMilestone?.gate}</strong>
              </div>
            </div>
          </article>
        ) : null}
      </section>

    </div>
  )
}

export default GanttPage
