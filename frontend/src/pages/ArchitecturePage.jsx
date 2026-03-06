import { Fragment, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePresentationData } from '../context/AppContext'

function ArchitecturePage() {
  const {
    architecture: {
      architectureControls,
      architectureDecisions,
      architectureDiagramEdges,
      architectureDiagramNodes,
      architectureStats,
      runtimeFlowStages,
      workstreamMatrix
    },
    modules: { moduleBlueprint }
  } = usePresentationData()
  const [selectedNodeId, setSelectedNodeId] = useState(architectureDiagramNodes[0]?.id ?? '')
  const [selectedFlowId, setSelectedFlowId] = useState(runtimeFlowStages[0]?.id ?? '')
  const [hoveredEdgeKey, setHoveredEdgeKey] = useState('')

  const selectedNode = useMemo(
    () => architectureDiagramNodes.find((node) => node.id === selectedNodeId) ?? architectureDiagramNodes[0],
    [architectureDiagramNodes, selectedNodeId]
  )

  const selectedFlow = useMemo(
    () => runtimeFlowStages.find((stage) => stage.id === selectedFlowId) ?? runtimeFlowStages[0],
    [runtimeFlowStages, selectedFlowId]
  )

  const selectedFlowIndex = useMemo(
    () => runtimeFlowStages.findIndex((stage) => stage.id === selectedFlow.id),
    [runtimeFlowStages, selectedFlow]
  )

  const nodeLookup = useMemo(
    () => Object.fromEntries(architectureDiagramNodes.map((node) => [node.id, node])),
    [architectureDiagramNodes]
  )

  const connectedEdges = useMemo(
    () =>
      architectureDiagramEdges.filter(
        (edge) => edge.from === selectedNode.id || edge.to === selectedNode.id
      ),
    [architectureDiagramEdges, selectedNode]
  )

  const moduleCrosswalk = useMemo(
    () =>
      architectureDiagramNodes
        .map((node) => ({
          id: node.id,
          title: node.title,
          subtitle: node.subtitle,
          modules: moduleBlueprint.filter((module) => module.architectureNodeId === node.id)
        }))
        .filter((group) => group.modules.length > 0),
    [architectureDiagramNodes, moduleBlueprint]
  )

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <p className="eyebrow">Implementation Architecture</p>
        <h1>
          HLDA Target System Design
          <span>System Diagram Under The Module Blueprint</span>
        </h1>
        <p className="hero-copy">
          This is the system-level diagram that supports the module plan. Use it to validate where
          each transcript-derived module lives, how runtime hand-offs work, and which control
          boundaries cannot be skipped.
        </p>
      </section>

      <section className="metric-grid" aria-label="Architecture headline metrics">
        {architectureStats.map((stat) => (
          <article key={stat.label} className="metric-card">
            <p className="metric-value">{stat.value}</p>
            <p className="metric-label">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Module Crosswalk</h2>
          <p>
            This is the bridge from the runtime diagram back to the module blueprint. Each runtime
            block lists the module IDs that actually live there.
          </p>
        </div>
        <div className="module-baseline-grid">
          {moduleCrosswalk.map((group) => (
            <article key={group.id} className="module-baseline-card">
              <p>{group.subtitle}</p>
              <h3>{group.title}</h3>
              <div className="module-dependency-row">
                {group.modules.map((module) => (
                  <span key={module.id}>
                    {module.id} - {module.title}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <Link className="arch-inline-link" to="/modules">
          Open Full Module Blueprint
        </Link>
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>System Interaction Diagram</h2>
          <p>
            Visual map of HLDA layers and control planes. Select any node to inspect implementation
            detail.
          </p>
        </div>
        <div className="arch-diagram-shell">
          <div className="arch-diagram-canvas" role="list" aria-label="HLDA architecture nodes">
            <svg className="arch-diagram-links" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <marker
                  id="arch-arrow"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 z" fill="rgba(229, 92, 94, 0.7)" />
                </marker>
              </defs>
              {architectureDiagramEdges.map((edge, index) => {
                const fromNode = nodeLookup[edge.from]
                const toNode = nodeLookup[edge.to]

                if (!fromNode || !toNode) {
                  return null
                }

                const edgeKey = `${edge.from}-${edge.to}-${index}`
                const isNodeConnected =
                  edge.from === selectedNode.id || edge.to === selectedNode.id
                const isHovered = hoveredEdgeKey === edgeKey
                const isActive = isNodeConnected || isHovered
                const midX = (fromNode.x + toNode.x) / 2
                const midY = (fromNode.y + toNode.y) / 2

                return (
                  <g key={edgeKey} className={isActive ? 'arch-link-active' : ''}>
                    <line
                      className="arch-link-base"
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      markerEnd="url(#arch-arrow)"
                    >
                      <title>{edge.label}</title>
                    </line>
                    <line
                      className="arch-link-trail"
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      markerEnd="url(#arch-arrow)"
                      style={{ '--trail-delay': `${index * 180}ms` }}
                    />
                    <line
                      className="arch-link-hit"
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      onMouseEnter={() => setHoveredEdgeKey(edgeKey)}
                      onMouseLeave={() => setHoveredEdgeKey('')}
                    />
                    <circle className="arch-link-dot" r="0.8">
                      <animateMotion
                        dur={`${2.4 + (index % 3) * 0.4}s`}
                        repeatCount="indefinite"
                        begin={`${index * 0.25}s`}
                        path={`M ${fromNode.x} ${fromNode.y} L ${toNode.x} ${toNode.y}`}
                      />
                    </circle>
                    {isActive ? (
                      <text x={midX} y={midY - 1} className="arch-link-label">
                        {edge.label}
                      </text>
                    ) : null}
                  </g>
                )
              })}
            </svg>

            {architectureDiagramNodes.map((node) => (
              <button
                type="button"
                key={node.id}
                className={`arch-node ${selectedNode.id === node.id ? 'arch-node-active' : ''}`}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  '--node-accent': node.accent
                }}
                onClick={() => setSelectedNodeId(node.id)}
                aria-pressed={selectedNode.id === node.id}
              >
                <p>{node.subtitle}</p>
                <h3>{node.title}</h3>
              </button>
            ))}
          </div>

          <article className="arch-node-detail">
            <p className="eyebrow">Component Detail</p>
            <h3>{selectedNode.title}</h3>
            <p>{selectedNode.description}</p>

            <p className="arch-detail-label">Responsibilities</p>
            <ul className="arch-detail-list">
              {selectedNode.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="arch-detail-label">Interfaces</p>
            <div className="arch-chip-row">
              {selectedNode.interfaces.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <p className="arch-detail-label">Primary KPI</p>
            <p className="arch-kpi">{selectedNode.kpi}</p>

            <p className="arch-detail-label">Connected Paths</p>
            <ul className="arch-path-list">
              {connectedEdges.map((edge, index) => (
                <li key={`${edge.from}-${edge.to}-${index}`}>
                  <strong>{nodeLookup[edge.from]?.title}</strong>
                  <span className="arch-path-arrow" aria-hidden="true">
                    {'>'}
                  </span>
                  <strong>{nodeLookup[edge.to]?.title}</strong>
                  <small>{edge.label}</small>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Runtime Flow Diagram</h2>
          <p>Click any stage to inspect hand-offs, controls, and service-level expectations.</p>
        </div>

        <div className="runtime-diagram-shell">
          <div className="runtime-track" role="tablist" aria-label="HLDA runtime stages">
            {runtimeFlowStages.map((stage, index) => (
              <Fragment key={stage.id}>
                <button
                  type="button"
                  className={`runtime-node ${selectedFlow.id === stage.id ? 'runtime-node-active' : ''}`}
                  aria-pressed={selectedFlow.id === stage.id}
                  onClick={() => setSelectedFlowId(stage.id)}
                >
                  <span>{stage.step}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.summary}</p>
                </button>
                {index < runtimeFlowStages.length - 1 ? (
                  <span
                    className={`runtime-connector ${
                      index < selectedFlowIndex ? 'runtime-connector-active' : ''
                    }`}
                    aria-hidden="true"
                  />
                ) : null}
              </Fragment>
            ))}
          </div>

          <article className="runtime-detail">
            <p className="eyebrow">Selected Stage</p>
            <h3>
              {selectedFlow.step} - {selectedFlow.title}
            </h3>
            <p>{selectedFlow.summary}</p>
            <div className="runtime-progress">
              <p className="arch-detail-label">Flow Progress</p>
              <div className="runtime-progress-bar">
                <span
                  style={{
                    width: `${Math.round(((selectedFlowIndex + 1) / runtimeFlowStages.length) * 100)}%`
                  }}
                />
              </div>
            </div>
            <div className="runtime-meta-grid">
              <div>
                <p className="arch-detail-label">Input</p>
                <p>{selectedFlow.input}</p>
              </div>
              <div>
                <p className="arch-detail-label">Output</p>
                <p>{selectedFlow.output}</p>
              </div>
              <div>
                <p className="arch-detail-label">SLA</p>
                <p>{selectedFlow.sla}</p>
              </div>
            </div>

            <p className="arch-detail-label">Controls</p>
            <ul className="arch-detail-list">
              {selectedFlow.controls.map((control) => (
                <li key={control}>{control}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Phase Workstream Matrix</h2>
          <p>Architecture execution aligned to the 12-week delivery model.</p>
        </div>
        <div className="arch-workstream-grid">
          {workstreamMatrix.map((phase) => (
            <article key={phase.phase} className="arch-workstream-card">
              <header>
                <h3>{phase.phase}</h3>
                <span>{phase.window}</span>
              </header>
              <p className="arch-workstream-meta">
                {phase.ownerSplit} | {phase.plannedHours}h planned | {phase.phaseBuffer}h buffer
              </p>
              <p className="arch-workstream-objective">{phase.objective}</p>
              <p className="arch-workstream-label">Module Tracks</p>
              <ul>
                {phase.systems.map((system) => (
                  <li key={system}>{system}</li>
                ))}
              </ul>
              <p className="arch-workstream-label">Deliverables</p>
              <ul className="arch-deliverable-list">
                {phase.deliverables.map((deliverable) => (
                  <li key={deliverable}>{deliverable}</li>
                ))}
              </ul>
              <p className="arch-workstream-label">Definition Of Done</p>
              <ul className="arch-dod-list">
                {phase.definitionOfDone.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{phase.exit}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pack-grid">
        {architectureControls.map((control) => (
          <article key={control.title} className="pack-card">
            <header>
              <p className="eyebrow">Control Domain</p>
              <h2>{control.title}</h2>
            </header>
            <ul className="arch-control-list">
              {control.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="pack-card">
        <header>
          <p className="eyebrow">Architecture Decisions</p>
          <h2>Decisions Required To Execute</h2>
        </header>
        <ol className="decision-list">
          {architectureDecisions.map((decision) => (
            <li key={decision}>{decision}</li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export default ArchitecturePage
