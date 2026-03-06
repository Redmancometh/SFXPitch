import { useMemo, useState } from 'react'
import { usePresentationData } from '../context/AppContext'

function ModulesPage() {
  const {
    modules: {
      moduleBlueprint,
      moduleBlueprintStats,
      moduleBuildOrder,
      moduleWaves,
      platformBaseline
    }
  } = usePresentationData()
  const [selectedWaveId, setSelectedWaveId] = useState(moduleWaves[0]?.id ?? '')
  const [selectedModuleId, setSelectedModuleId] = useState(moduleBlueprint[0]?.id ?? '')

  const activeWave = useMemo(
    () => moduleWaves.find((wave) => wave.id === selectedWaveId) ?? moduleWaves[0],
    [moduleWaves, selectedWaveId]
  )

  const activeModules = useMemo(
    () => moduleBlueprint.filter((module) => module.waveId === activeWave.id),
    [activeWave, moduleBlueprint]
  )

  const selectedModule = useMemo(() => {
    const preferred = activeModules.find((module) => module.id === selectedModuleId)
    return preferred ?? activeModules[0] ?? moduleBlueprint[0]
  }, [activeModules, moduleBlueprint, selectedModuleId])

  const moduleLookup = useMemo(
    () => Object.fromEntries(moduleBlueprint.map((module) => [module.id, module])),
    [moduleBlueprint]
  )

  const handleWaveSelect = (waveId) => {
    setSelectedWaveId(waveId)
    const firstModule = moduleBlueprint.find((module) => module.waveId === waveId)

    if (firstModule) {
      setSelectedModuleId(firstModule.id)
    }
  }

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <p className="eyebrow">Transcript Rewritten Into Technical Modules</p>
        <h1>
          HLDA Technical Module Blueprint
          <span>Specific enough to build adapters, mediators, caches, compilers, and control surfaces in sequence</span>
        </h1>
        <p className="hero-copy">
          This page turns the presentation transcript into concrete technical components: a Spring
          Boot primary runtime, relational storage, BLE intake, ingress gateway, mediator spine, forward cache,
          cargo updater, reporting compiler, and the control plane that governs them.
        </p>
      </section>

      <section className="metric-grid" aria-label="HLDA module blueprint metrics">
        {moduleBlueprintStats.map((stat) => (
          <article key={stat.label} className="metric-card">
            <p className="metric-value">{stat.value}</p>
            <p className="metric-label">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Technology Baseline</h2>
          <p>
            One practical pilot stack for the whole program. The modules vary by architectural
            responsibility, not by surprise infrastructure choices.
          </p>
        </div>
        <div className="module-baseline-grid">
          {platformBaseline.map((item) => (
            <article key={item.id} className="module-baseline-card">
              <p>{item.id}</p>
              <h3>{item.title}</h3>
              <span>{item.summary}</span>
              <div className="arch-chip-row">
                {item.stack.map((stackItem) => (
                  <span key={stackItem}>{stackItem}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Wave Diagram</h2>
          <p>
            Select a delivery wave, then inspect the exact technical components that must be
            completed in that window.
          </p>
        </div>
        <div className="module-wave-grid" role="tablist" aria-label="Module delivery waves">
          {moduleWaves.map((wave) => (
            <button
              type="button"
              key={wave.id}
              className={`phase-box ${activeWave.id === wave.id ? 'phase-box-active' : ''}`}
              aria-pressed={activeWave.id === wave.id}
              onClick={() => handleWaveSelect(wave.id)}
            >
              <span className="phase-id">{wave.id}</span>
              <h2>{wave.title}</h2>
              <p>{wave.window}</p>
              <small>
                {moduleBlueprint.filter((module) => module.waveId === wave.id).length} modules
              </small>
            </button>
          ))}
        </div>

        <article className="phase-detail module-wave-detail">
          <header className="phase-detail-header">
            <div>
              <p className="milestone-window">{activeWave.window}</p>
              <h2>{activeWave.title}</h2>
              <p>{activeWave.summary}</p>
            </div>
            <span className="gate-tag">Technical module wave</span>
          </header>

          <section className="module-card-grid" aria-label={`${activeWave.title} modules`}>
            {activeModules.map((module) => (
              <button
                type="button"
                key={module.id}
                className={`package-tile ${selectedModule?.id === module.id ? 'package-tile-active' : ''}`}
                aria-pressed={selectedModule?.id === module.id}
                onClick={() => setSelectedModuleId(module.id)}
              >
                <div className="card-top-row">
                  <span className="task-id">{module.id}</span>
                  <span className="priority-badge priority-p0">{module.category}</span>
                </div>
                <h3>{module.title}</h3>
                <p>{module.function}</p>
                <div className="tile-meta">
                  <span>{module.implementationLane}</span>
                  <span>{module.hours}h</span>
                  <span>{module.interfaces.length} interfaces</span>
                </div>
              </button>
            ))}
          </section>
        </article>
      </section>

      {selectedModule ? (
        <section className="package-shell module-package-shell">
          <article className="package-focus module-focus-panel">
            <p className="eyebrow">Selected Module</p>
            <h3>{selectedModule.title}</h3>
            <p>{selectedModule.function}</p>

            <div className="pill-row">
              <span>{selectedModule.id}</span>
              <span>{selectedModule.buildWindow}</span>
              <span>{selectedModule.implementationLane}</span>
              <span>{selectedModule.hours} planned hours</span>
            </div>

            <p className="card-subhead">Tech Stack</p>
            <div className="arch-chip-row">
              {selectedModule.techStack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <p className="card-subhead">Architectural Patterns</p>
            <div className="arch-chip-row">
              {selectedModule.patterns.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <p className="card-subhead">Interfaces</p>
            <ul className="task-checklist">
              {selectedModule.interfaces.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="card-subhead">Transcript Coverage</p>
            <ul className="task-checklist">
              {selectedModule.transcriptSignals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="card-subhead">Primary Outputs</p>
            <ul className="task-checklist">
              {selectedModule.outputs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="card-subhead">Build Checklist</p>
            <ul className="task-checklist">
              {selectedModule.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="card-subhead">Dependencies</p>
            {selectedModule.dependsOn.length > 0 ? (
              <div className="module-dependency-row">
                {selectedModule.dependsOn.map((dependencyId) => (
                  <span key={dependencyId}>
                    {dependencyId} - {moduleLookup[dependencyId]?.title}
                  </span>
                ))}
              </div>
            ) : (
              <p className="module-empty-state">
                No upstream module. This is a root architectural component.
              </p>
            )}

            <p className="card-subhead">Definition Of Done</p>
            <ul className="dod-list">
              {selectedModule.definitionOfDone.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>
      ) : null}

      <section className="overview-block">
        <div className="board-header">
          <h2>Build Order Spine</h2>
          <p>
            This is the exact technical-component sequence the rest of the rewrite is based on.
            Every later page should trace back to these IDs.
          </p>
        </div>
        <div className="module-order-strip" aria-label="Module build order">
          {moduleBuildOrder.map((moduleId) => (
            <span key={moduleId} className="module-order-chip">
              {moduleId}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ModulesPage
