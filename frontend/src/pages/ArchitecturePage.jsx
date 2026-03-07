import { Fragment, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePresentationData } from '../context/AppContext'

function ArchitecturePage() {
  const {
    architecture: {
      architectureControls,
      architectureDecisions,
      architectureDiagramEdges,
      architectureFieldSources,
      architectureDiagramNodes,
      architectureMapZones,
      architectureStats,
      runtimeFlowStages,
      workstreamMatrix
    },
    modules: { moduleBlueprint }
  } = usePresentationData()
  const [selectedNodeId, setSelectedNodeId] = useState(
    architectureDiagramNodes.find((node) => node.id === 'domain')?.id ?? architectureDiagramNodes[0]?.id ?? ''
  )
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
        <p className="eyebrow">Architecture</p>
        <h1>
          HLDA Runtime Service Map
          <span>Actual running services, client surfaces, and how traffic moves between them</span>
        </h1>
        <p className="hero-copy">
          This is the runtime view of HLDA from the field inward: Bluetooth device traffic enters through processing and
          ingress services, flows through the primary Spring Boot backend, and then fans out to decisioning, storage,
          reporting, and operator surfaces.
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
          <h2>Modules By Service</h2>
          <p>
            Each running service below shows the modules that live inside it.
          </p>
        </div>
        <div className="module-baseline-grid">
          {moduleCrosswalk.map((group) => (
            <article key={group.id} className="module-baseline-card">
              <p>{group.subtitle}</p>
              <h3>{group.title}</h3>
              <div className="module-dependency-row">
                {group.modules.map((module) => (
                  <span key={module.id}>{module.title}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <Link className="arch-inline-link" to="/modules">
          Open Modules
        </Link>
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Running Services</h2>
          <p>
            Select any service to inspect what it runs, what it talks to, and where it sits in the runtime path.
          </p>
        </div>
        <div className="arch-diagram-shell">
          <div className="arch-diagram-canvas" role="list" aria-label="HLDA architecture nodes">
            {architectureMapZones.map((zone) => (
              <div
                key={zone.id}
                className={`arch-map-zone arch-map-zone-${zone.tone}`}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  width: `${zone.width}%`,
                  height: `${zone.height}%`
                }}
              >
                <p>{zone.label}</p>
                <span>{zone.caption}</span>
              </div>
            ))}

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
                  <path d="M0,0 L8,4 L0,8 z" fill="rgba(0, 136, 203, 0.78)" />
                </marker>
              </defs>
              {nodeLookup.edge
                ? architectureFieldSources.map((source, index) => {
                    const midX = (source.x + nodeLookup.edge.x) / 2
                    const midY = (source.y + nodeLookup.edge.y) / 2 - 2

                    return (
                      <g key={source.id}>
                        <line
                          className="arch-link-field"
                          x1={source.x + 3}
                          y1={source.y}
                          x2={nodeLookup.edge.x - 8}
                          y2={nodeLookup.edge.y}
                          markerEnd="url(#arch-arrow)"
                        />
                        <circle className="arch-link-dot arch-link-dot-field" r="0.95">
                          <animateMotion
                            dur={`${2.8 + index * 0.3}s`}
                            repeatCount="indefinite"
                            begin={`${index * 0.35}s`}
                            path={`M ${source.x + 3} ${source.y} L ${nodeLookup.edge.x - 8} ${nodeLookup.edge.y}`}
                          />
                        </circle>
                        {index === 1 ? (
                          <text x={midX} y={midY} className="arch-link-field-label">
                            Bluetooth data from devices
                          </text>
                        ) : null}
                      </g>
                    )
                  })
                : null}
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

            {architectureFieldSources.map((source) => (
              <div
                key={source.id}
                className="arch-device-source"
                style={{
                  left: `${source.x}%`,
                  top: `${source.y}%`
                }}
              >
                <p>{source.title}</p>
                <h3>{source.subtitle}</h3>
                <span>Bluetooth</span>
              </div>
            ))}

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
            <p className="eyebrow">Selected Service</p>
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

            <p className="arch-detail-label">Target</p>
            <p className="arch-kpi">{selectedNode.kpi}</p>

            <p className="arch-detail-label">Connected Services</p>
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
          <h2>Request Path</h2>
          <p>Click any stage to inspect how intake becomes workflow state, alerts, cache refresh, and reporting.</p>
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
          <h2>Service Build Sequence</h2>
          <p>The order the runtime services come online across the 12-week MVP.</p>
        </div>
        <div className="arch-workstream-grid">
          {workstreamMatrix.map((phase) => (
            <article key={phase.phase} className="arch-workstream-card">
              <header>
                <h3>{phase.phase}</h3>
                <span>{phase.window}</span>
              </header>
              <p className="arch-workstream-objective">{phase.objective}</p>
              <p className="arch-workstream-label">Core Systems</p>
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
              <p className="arch-workstream-label">Done When</p>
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
              <p className="eyebrow">Controls</p>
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
          <h2>Key Runtime Decisions</h2>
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
