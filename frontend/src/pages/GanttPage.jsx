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

  const totalCapacity = ganttConfig.workDays * ganttConfig.workHoursPerDayPerDev * ganttConfig.devCount
  const individualCapacity = ganttConfig.workDays * ganttConfig.workHoursPerDayPerDev
  const plannedHours = ganttItems.reduce(
    (sum, item) => sum + item.durationDays * ganttConfig.workHoursPerDayPerDev * item.allocation,
    0
  )

  const devAHours = ganttItems
    .filter((item) => item.owner.includes('Dev A'))
    .reduce((sum, item) => sum + item.durationDays * ganttConfig.workHoursPerDayPerDev, 0)

  const devBHours = ganttItems
    .filter((item) => item.owner.includes('Dev B'))
    .reduce((sum, item) => sum + item.durationDays * ganttConfig.workHoursPerDayPerDev, 0)

  const utilization = Math.round((plannedHours / totalCapacity) * 100)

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
            <p className="eyebrow">Build Timeline</p>
            <h1>HLDA 3-Month Delivery Gantt</h1>
          </div>
          <p>
            Select any timeline bar to see how the rewritten module plan lands on the calendar, the
            owner lane, and the phase gate that follows it.
          </p>
        </div>
      </section>

      <section className="metric-grid">
        <article className="metric-card">
          <p className="metric-value">{totalCapacity}h</p>
          <p className="metric-label">Total Capacity (2 devs x 8h/day)</p>
        </article>
        <article className="metric-card">
          <p className="metric-value">{plannedHours}h</p>
          <p className="metric-label">Planned Workload</p>
        </article>
        <article className="metric-card">
          <p className="metric-value">{utilization}%</p>
          <p className="metric-label">Capacity Utilization</p>
        </article>
        <article className="metric-card">
          <p className="metric-value">{totalCapacity - plannedHours}h</p>
          <p className="metric-label">Risk Buffer</p>
        </article>
      </section>

      <section className="overview-block">
        <div className="gantt-util-shell">
          <div className="gantt-util-labels">
            <p>Timeline Utilization</p>
            <span>{utilization}% scheduled</span>
          </div>
          <div className="gantt-util-track">
            <span style={{ width: `${utilization}%` }} />
          </div>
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
                    <p className="task-id">{item.id}</p>
                    <h4>{item.task}</h4>
                    <p>{item.owner}</p>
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
            <p className="eyebrow">Selected Timeline Item</p>
            <h3>{selectedTask.task}</h3>
            <p>{selectedMilestone?.focus}</p>
            <div className="gantt-focus-grid">
              <div>
                <span>Task ID</span>
                <strong>{selectedTask.id}</strong>
              </div>
              <div>
                <span>Phase</span>
                <strong>{selectedMilestone?.title}</strong>
              </div>
              <div>
                <span>Window</span>
                <strong>{selectedMilestone?.window}</strong>
              </div>
              <div>
                <span>Owner</span>
                <strong>{selectedTask.owner}</strong>
              </div>
              <div>
                <span>Start Day</span>
                <strong>D{selectedTask.startDay}</strong>
              </div>
              <div>
                <span>End Day</span>
                <strong>D{selectedTask.startDay + selectedTask.durationDays - 1}</strong>
              </div>
              <div>
                <span>Duration</span>
                <strong>{selectedTask.durationDays} days</strong>
              </div>
              <div>
                <span>Allocated Hours</span>
                <strong>
                  {selectedTask.durationDays *
                    ganttConfig.workHoursPerDayPerDev *
                    selectedTask.allocation}
                  h
                </strong>
              </div>
            </div>
          </article>
        ) : null}
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Per-Developer Load</h2>
          <p>Balanced allocation is what keeps the module plan credible instead of aspirational.</p>
        </div>
        <div className="dev-load-grid">
          <article className="load-card">
            <h3>Dev A</h3>
            <p>{devAHours}h planned</p>
            <div className="mini-bar">
              <span style={{ width: `${Math.round((devAHours / individualCapacity) * 100)}%` }} />
            </div>
          </article>
          <article className="load-card">
            <h3>Dev B</h3>
            <p>{devBHours}h planned</p>
            <div className="mini-bar">
              <span style={{ width: `${Math.round((devBHours / individualCapacity) * 100)}%` }} />
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default GanttPage
