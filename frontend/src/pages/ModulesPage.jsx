import { useMemo, useState } from 'react'
import { usePresentationData } from '../context/AppContext'

function ModulesPage() {
  const {
    modules: {
      moduleBlueprint,
      moduleBlueprintStats,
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
        <p className="eyebrow">Capability Blueprint</p>
        <h1>
          HLDA Capability Blueprint
          <span>The platform building blocks behind the product story</span>
        </h1>
        <p className="hero-copy">
          This page shows the platform capabilities required to deliver HLDA credibly: secure
          access, live telemetry, incident coordination, cargo visibility, decision support,
          reporting, and the operating controls that make the pilot safe to run.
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
          <h2>Pilot Platform</h2>
          <p>
            One practical platform stack supports field collection, command visibility, and
            executive reporting without splitting the product story across disconnected systems.
          </p>
        </div>
        <div className="module-baseline-grid">
          {platformBaseline.map((item) => (
            <article key={item.id} className="module-baseline-card">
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
          <h2>Capability Delivery Roadmap</h2>
          <p>
            Select a delivery wave to see which HLDA capabilities come online in that window and
            which platform modules make them possible.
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
            <span className="gate-tag">Delivery wave</span>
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
                  <span className="priority-badge priority-p0">{module.category}</span>
                </div>
                <h3>{module.title}</h3>
                <p>{module.function}</p>
                <div className="tile-meta">
                  <span>{module.category}</span>
                  <span>{module.buildWindow}</span>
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
            <p className="eyebrow">Selected Platform Module</p>
            <h3>{selectedModule.title}</h3>
            <p>{selectedModule.function}</p>

            <div className="pill-row">
              <span>{selectedModule.buildWindow}</span>
              <span>{selectedModule.category}</span>
            </div>

            <p className="card-subhead">Tech Stack</p>
            <div className="arch-chip-row">
              {selectedModule.techStack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <p className="card-subhead">Operating Pattern</p>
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

            <p className="card-subhead">Operational Proof Points</p>
            <ul className="task-checklist">
              {selectedModule.proofPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="card-subhead">Primary Outputs</p>
            <ul className="task-checklist">
              {selectedModule.outputs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="card-subhead">What This Module Brings To The Pilot</p>
            <ul className="task-checklist">
              {selectedModule.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="card-subhead">Requires</p>
            {selectedModule.dependsOn.length > 0 ? (
              <div className="module-dependency-row">
                {selectedModule.dependsOn.map((dependencyId) => (
                  <span key={dependencyId}>{moduleLookup[dependencyId]?.title}</span>
                ))}
              </div>
            ) : (
              <p className="module-empty-state">
                Foundational platform module. No upstream dependency.
              </p>
            )}

            <p className="card-subhead">Pilot Success Test</p>
            <ul className="dod-list">
              {selectedModule.definitionOfDone.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>
      ) : null}

    </div>
  )
}

export default ModulesPage
