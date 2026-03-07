import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppState, usePresentationData } from '../context/AppContext'
import './ExecutivePitchPage.css'

const DEFAULT_HERO_LANES = [
  {
    title: 'Custody Control',
    detail: 'In scope for phase one'
  },
  {
    title: 'Cargo Visibility',
    detail: 'In scope for phase one'
  },
  {
    title: 'Incident Response',
    detail: 'In scope for phase one'
  },
  {
    title: 'Leadership Reporting',
    detail: 'In scope for phase one'
  }
]

const SLIDE_TONES = {
  roadmap: 'steel',
  hero: 'red',
  problem: 'amber',
  platform: 'blue',
  workflow: 'steel',
  timeline: 'gold',
  trust: 'red',
  proof: 'blue',
  value: 'steel',
  decision: 'red'
}

function getSlideLayoutClass(kind) {
  if (kind === 'problem') {
    return 'pitch-content-layout pitch-content-layout-problem'
  }

  if (kind === 'platform') {
    return 'pitch-content-layout pitch-content-layout-platform'
  }

  if (kind === 'workflow') {
    return 'pitch-content-layout pitch-content-layout-workflow'
  }

  return 'pitch-content-layout'
}

function getCardGridClass(kind) {
  if (kind === 'problem') {
    return 'pitch-card-grid pitch-card-grid-problem'
  }

  if (kind === 'platform') {
    return 'pitch-card-grid pitch-card-grid-platform'
  }

  if (kind === 'workflow') {
    return 'pitch-card-grid pitch-card-grid-workflow'
  }

  if (kind === 'trust') {
    return 'pitch-card-grid pitch-card-grid-wide pitch-card-grid-trust'
  }

  if (kind === 'proof') {
    return 'pitch-card-grid pitch-card-grid-wide pitch-card-grid-proof'
  }

  if (kind === 'value') {
    return 'pitch-card-grid pitch-card-grid-wide pitch-card-grid-value'
  }

  return 'pitch-card-grid'
}

function renderCards(cards, tone, className = 'pitch-card-grid') {
  return (
    <div className={className}>
      {cards.map((card, index) => (
        <article key={card.title} className={`pitch-detail-card pitch-detail-card-${tone}`}>
          <span className="pitch-card-index">{String(index + 1).padStart(2, '0')}</span>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </article>
      ))}
    </div>
  )
}

function renderOperationalPictureSlide(slide) {
  const [fieldInputs, sharedRecord, commandView, leadershipView] = slide.cards

  return (
    <div className="pitch-map-layout">
      <div className="pitch-copy-block pitch-copy-block-wide">
        <h2>{slide.title}</h2>
        <p className="pitch-summary">{slide.summary}</p>
      </div>

      <div className="pitch-op-map">
        <div className="pitch-op-node-cluster">
          <div className="pitch-op-chip-row">
            <span>Bluetooth</span>
            <span>Mobile</span>
            <span>Partner Feed</span>
          </div>
          <article className="pitch-op-node pitch-op-node-input">
            <p>Field Edge</p>
            <strong>{fieldInputs.title}</strong>
            <span>{fieldInputs.text}</span>
          </article>
        </div>

        <div className="pitch-op-line pitch-op-line-left" aria-hidden="true" />

        <div className="pitch-op-hub">
          <div className="pitch-op-hub-ring" aria-hidden="true" />
          <article className="pitch-op-node pitch-op-node-hub">
            <p>Core Record</p>
            <strong>{sharedRecord.title}</strong>
            <span>{sharedRecord.text}</span>
          </article>
        </div>

        <div className="pitch-op-line pitch-op-line-right" aria-hidden="true" />

        <div className="pitch-op-right-rail">
          <article className="pitch-op-node pitch-op-node-output">
            <p>Command</p>
            <strong>{commandView.title}</strong>
            <span>{commandView.text}</span>
          </article>
          <article className="pitch-op-node pitch-op-node-output pitch-op-node-output-alt">
            <p>Leadership</p>
            <strong>{leadershipView.title}</strong>
            <span>{leadershipView.text}</span>
          </article>
        </div>
      </div>
    </div>
  )
}

function renderAssetJourneySlide(slide) {
  return (
    <div className="pitch-journey-layout">
      <div className="pitch-copy-block pitch-copy-block-wide">
        <h2>{slide.title}</h2>
        <p className="pitch-summary">{slide.summary}</p>
      </div>

      <div className="pitch-journey-brief">
        <div>
          <p>{slide.scenarioLabel || 'Scenario'}</p>
          <strong>{slide.scenarioName || 'Asset Trace'}</strong>
        </div>
        <div className="pitch-journey-meta">
          {(slide.scenarioMeta || []).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <div className="pitch-journey-board">
        <div className="pitch-journey-track" aria-hidden="true" />
        {slide.cards.map((card, index) => (
          <article key={card.title} className="pitch-journey-step">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{card.title}</strong>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function renderExecutiveReportingSlide(slide) {
  const [currentStatus, exceptions, incidentTimeline, afterActionRollup] = slide.cards

  return (
    <div className="pitch-report-layout">
      <div className="pitch-copy-block pitch-copy-block-wide">
        <h2>{slide.title}</h2>
        <p className="pitch-summary">{slide.summary}</p>
      </div>

      <div className="pitch-report-board">
        <header className="pitch-report-header">
          <div>
            <p>Executive Brief Surface</p>
            <strong>Live Operating Brief</strong>
          </div>
          <div className="pitch-report-status-row">
            <span className="pitch-report-status pitch-report-status-good">Current Status Live</span>
            <span className="pitch-report-status pitch-report-status-alert">Exceptions Visible</span>
          </div>
        </header>

        <div className="pitch-report-metrics">
          {(slide.briefMetrics || []).map((metric) => (
            <article key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </article>
          ))}
        </div>

        <div className="pitch-report-question-rail">
          {(slide.briefQuestions || []).map((question) => (
            <article key={question}>
              <span>Question</span>
              <strong>{question}</strong>
            </article>
          ))}
        </div>

        <div className="pitch-report-grid">
          <article className="pitch-report-card pitch-report-card-primary">
            <p>{currentStatus.title}</p>
            <strong>One briefable view</strong>
            <span>{currentStatus.text}</span>
          </article>

          <article className="pitch-report-card">
            <p>{exceptions.title}</p>
            <strong>Priority exceptions</strong>
            <span>{exceptions.text}</span>
          </article>

          <article className="pitch-report-card">
            <p>{incidentTimeline.title}</p>
            <strong>Traceable sequence</strong>
            <span>{incidentTimeline.text}</span>
          </article>

          <article className="pitch-report-card pitch-report-card-wide">
            <p>{afterActionRollup.title}</p>
            <strong>No reconstruction pass</strong>
            <span>{afterActionRollup.text}</span>
          </article>
        </div>
      </div>
    </div>
  )
}

function renderControlSlide(slide) {
  return (
    <div className="pitch-control-layout">
      <div className="pitch-copy-block pitch-copy-block-wide">
        <h2>{slide.title}</h2>
        <p className="pitch-summary">{slide.summary}</p>
      </div>

      <div className="pitch-control-stack">
        {slide.cards.map((card, index) => (
          <article key={card.title} className="pitch-control-band">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <strong>{card.title}</strong>
              <p>{card.text}</p>
            </div>
          </article>
        ))}
      </div>

      <aside className="pitch-control-outcomes">
        <p>What This Buys Us</p>
        <ul>
          {(slide.outcomes || []).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>
    </div>
  )
}

function renderAgendaSlide(slide) {
  return (
    <div className="pitch-agenda-layout">
      <div className="pitch-copy-block pitch-copy-block-wide">
        <h2>{slide.title}</h2>
        <p className="pitch-summary">{slide.summary}</p>
      </div>

      <div className="pitch-agenda-list">
        {(slide.waypoints || []).map((wp, index) => (
          <article key={wp.label} className="pitch-agenda-item">
            <span className="pitch-agenda-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <strong>{wp.label}</strong>
              <p>{wp.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function renderReleasePathSlide(slide) {
  return (
    <div className="pitch-roadmap-layout">
      <div className="pitch-copy-block pitch-copy-block-wide">
        <h2>{slide.title}</h2>
        <p className="pitch-summary">{slide.summary}</p>
      </div>

      <div className="pitch-roadmap-board">
        <div className="pitch-roadmap-rail" aria-hidden="true" />
        <div className="pitch-roadmap-grid">
          {slide.milestones.map((milestone, milestoneIndex) => (
            <article key={milestone.title} className="pitch-roadmap-step">
              <span>{String(milestoneIndex + 1).padStart(2, '0')}</span>
              <strong>{milestone.title}</strong>
              <p>{milestone.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <aside className="pitch-roadmap-aside">
        <p>{slide.aside.title}</p>
        <ul>
          {slide.aside.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>
    </div>
  )
}

function ExecutivePitchPage() {
  const { logout } = useAppState()
  const {
    pitch: { decisionAsks, executivePitchSlides }
  } = usePresentationData()
  const [activeIndex, setActiveIndex] = useState(0)
  const totalSlides = executivePitchSlides.length
  const activeSlide = executivePitchSlides[activeIndex]
  const progressPercent = useMemo(
    () => `${((activeIndex + 1) / totalSlides) * 100}%`,
    [activeIndex, totalSlides],
  )

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault()
        setActiveIndex((current) => Math.min(current + 1, totalSlides - 1))
      }

      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        setActiveIndex((current) => Math.max(current - 1, 0))
      }

      if (event.key === 'Home') {
        event.preventDefault()
        setActiveIndex(0)
      }

      if (event.key === 'End') {
        event.preventDefault()
        setActiveIndex(totalSlides - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [totalSlides])

  return (
    <div className="executive-pitch-shell">
      <div className="executive-pitch-backdrop" aria-hidden="true">
        <span className="pitch-orb pitch-orb-a" />
        <span className="pitch-orb pitch-orb-b" />
        <span className="pitch-grid" />
        <span className="pitch-crosshair pitch-crosshair-a" />
        <span className="pitch-crosshair pitch-crosshair-b" />
      </div>

      <header className="pitch-toolbar">
        <div className="pitch-toolbar-brand">
          <span className="pitch-toolbar-mark" aria-hidden="true" />
          <div>
            <p>PSG</p>
            <span>Precision Software Group | HLDA Proposal</span>
          </div>
        </div>

        <div className="pitch-toolbar-actions">
          <Link className="pitch-toolbar-link" to="/overview">
            Open Interactive Site
          </Link>
          <button type="button" className="pitch-toolbar-button" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <div className="pitch-stage">
        <aside className="pitch-side-rail">
          <p className="pitch-side-label">Executive Pitch</p>
          <div className="pitch-side-counter">
            <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
            <span>/ {String(totalSlides).padStart(2, '0')}</span>
          </div>
          <div className="pitch-side-progress" aria-hidden="true">
            <span style={{ width: progressPercent }} />
          </div>
          <div className="pitch-side-summary">
            <p>{activeSlide.kicker}</p>
            <strong>{activeSlide.title}</strong>
            <span>{activeSlide.summary}</span>
          </div>
          <div className="pitch-side-list" aria-label="Pitch slide map">
            {executivePitchSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`pitch-side-button ${index === activeIndex ? 'pitch-side-button-active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <span>{slide.step}</span>
                <p>{slide.title}</p>
              </button>
            ))}
          </div>
        </aside>

        <div className="pitch-viewport">
          <div
            className="pitch-track"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {executivePitchSlides.map((slide, index) => {
              const tone = SLIDE_TONES[slide.kind] || 'steel'
              const contentLayoutClass = getSlideLayoutClass(slide.kind)
              const cardGridClass = getCardGridClass(slide.kind)
              const heroLanes = slide.lanes || DEFAULT_HERO_LANES
              const primaryAction = slide.primaryAction || { label: 'Open Interactive Site', to: '/overview' }
              const secondaryAction = slide.secondaryAction || { label: 'View Architecture', to: '/architecture' }

              return (
                <section
                  key={slide.id}
                  className={`pitch-slide pitch-slide-${slide.kind} pitch-slide-tone-${tone}`}
                  aria-hidden={index !== activeIndex}
                >
                  <div className={`pitch-slide-panel pitch-slide-panel-${tone}`}>
                    <div className="pitch-panel-header">
                      <div className="pitch-slide-meta">
                        <span>Slide {slide.step}</span>
                        <p>{slide.kicker}</p>
                      </div>
                      <div className={`pitch-panel-pill pitch-panel-pill-${tone}`}>{slide.kicker}</div>
                    </div>

                    {slide.kind === 'roadmap' ? renderAgendaSlide(slide) : null}

                    {slide.kind === 'hero' ? (
                      <div className="pitch-hero-layout">
                        <div className="pitch-copy-block">
                          <h1>{slide.title}</h1>
                          <p className="pitch-headline">{slide.headline}</p>
                          <p className="pitch-summary">{slide.summary}</p>
                          <div className="pitch-action-row">
                            <Link className="pitch-primary-link" to={primaryAction.to}>
                              {primaryAction.label}
                            </Link>
                            <Link className="pitch-secondary-link" to={secondaryAction.to}>
                              {secondaryAction.label}
                            </Link>
                          </div>
                        </div>

                        <div className="pitch-hero-plate">
                          <div className="pitch-hero-emblem">
                            <span />
                            <span />
                          </div>
                          <p>{slide.plateLabel || 'Operational Picture'}</p>
                          <strong>{slide.plateTitle || 'HLDA'}</strong>
                          <div className="pitch-stat-grid">
                            {slide.stats.map((stat) => (
                              <article key={stat.label}>
                                <span>{stat.label}</span>
                                <strong>{stat.value}</strong>
                              </article>
                            ))}
                          </div>
                          <div className="pitch-hero-lanes">
                            {heroLanes.map((lane) => (
                              <article key={lane.title}>
                                <span>{lane.title}</span>
                                <p>{lane.detail}</p>
                              </article>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {slide.id === 'operational-picture' ? renderOperationalPictureSlide(slide) : null}

                    {(slide.id === 'asset-journey' || slide.id === 'armorer-journey' || slide.id === 'squad-status-journey')
                      ? renderAssetJourneySlide(slide) : null}

                    {slide.id === 'executive-reporting' ? renderExecutiveReportingSlide(slide) : null}

                    {slide.id === 'control' ? renderControlSlide(slide) : null}

                    {slide.id === 'scope' ? renderReleasePathSlide(slide) : null}

                    {(slide.kind === 'problem' || slide.kind === 'platform' || slide.kind === 'workflow') &&
                    slide.id !== 'operational-picture' &&
                    slide.id !== 'asset-journey' &&
                    slide.id !== 'armorer-journey' &&
                    slide.id !== 'squad-status-journey' ? (
                      <div className={contentLayoutClass}>
                        <div className="pitch-copy-block pitch-copy-block-wide">
                          <h2>{slide.title}</h2>
                          <p className="pitch-summary">{slide.summary}</p>
                        </div>
                        {renderCards(slide.cards, tone, cardGridClass)}
                      </div>
                    ) : null}

                    {slide.kind === 'timeline' && slide.id !== 'scope' ? (
                      <div className="pitch-timeline-layout">
                        <div className="pitch-copy-block pitch-copy-block-wide">
                          <h2>{slide.title}</h2>
                          <p className="pitch-summary">{slide.summary}</p>
                          <div className="pitch-timeline-column">
                            {slide.milestones.map((milestone, milestoneIndex) => (
                              <article key={milestone.title} className="pitch-timeline-item">
                                <strong>{String(milestoneIndex + 1).padStart(2, '0')}</strong>
                                <div>
                                  <span>{milestone.title}</span>
                                  <p>{milestone.detail}</p>
                                </div>
                              </article>
                            ))}
                          </div>
                        </div>

                        <aside className="pitch-aside-card">
                          <p>{slide.aside.title}</p>
                          <ul>
                            {slide.aside.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </aside>
                      </div>
                    ) : null}

                    {(slide.kind === 'trust' || slide.kind === 'proof' || slide.kind === 'value') &&
                    slide.id !== 'executive-reporting' &&
                    slide.id !== 'control' ? (
                      <div className="pitch-content-layout">
                        <div className="pitch-copy-block pitch-copy-block-wide">
                          <h2>{slide.title}</h2>
                          <p className="pitch-summary">{slide.summary}</p>
                        </div>
                        {renderCards(slide.cards, tone, cardGridClass)}
                      </div>
                    ) : null}

                    {slide.kind === 'decision' ? (
                      <div className="pitch-close-layout">
                        <div className="pitch-copy-block pitch-copy-block-wide">
                          <h2>{slide.title}</h2>
                          <p className="pitch-summary">{slide.summary}</p>

                          {slide.decisionStats ? (
                            <div className="pitch-decision-stats">
                              {slide.decisionStats.map((stat) => (
                                <article key={stat.label} className="pitch-decision-stat">
                                  <span>{stat.label}</span>
                                  <strong>{stat.value}</strong>
                                </article>
                              ))}
                            </div>
                          ) : null}

                          <ol className="pitch-decision-list">
                            {decisionAsks.map((ask) => (
                              <li key={ask}>{ask}</li>
                            ))}
                          </ol>
                        </div>

                        <div className="pitch-close-panel">
                          <p>Path Forward</p>
                          <strong>Start clean, keep the system coherent, and carry it forward on the same foundation.</strong>
                          <span>
                            The interactive site remains available for diligence on modules, milestones, schedule, architecture, and the written summary.
                          </span>
                          <div className="pitch-action-stack">
                            <Link className="pitch-primary-link" to="/overview">
                              Open Interactive Site
                            </Link>
                            <Link className="pitch-secondary-link" to="/modules">
                              Open Modules
                            </Link>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </div>

      <footer className="pitch-controls">
        <button
          type="button"
          className="pitch-arrow"
          onClick={() => setActiveIndex((current) => Math.max(current - 1, 0))}
          disabled={activeIndex === 0}
          aria-label="Previous slide"
        >
          <span aria-hidden="true">{'<'}</span>
        </button>

        <div className="pitch-dots" aria-label="Slide navigation">
          {executivePitchSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={`pitch-dot ${index === activeIndex ? 'pitch-dot-active' : ''}`}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <div className="pitch-counter">
          <span>{String(activeIndex + 1).padStart(2, '0')}</span>
          <p>/ {String(totalSlides).padStart(2, '0')}</p>
        </div>

        <button
          type="button"
          className="pitch-arrow"
          onClick={() => setActiveIndex((current) => Math.min(current + 1, totalSlides - 1))}
          disabled={activeIndex === totalSlides - 1}
          aria-label="Next slide"
        >
          <span aria-hidden="true">{'>'}</span>
        </button>
      </footer>
    </div>
  )
}

export default ExecutivePitchPage
