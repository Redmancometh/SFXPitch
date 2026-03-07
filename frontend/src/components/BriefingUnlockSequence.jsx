import { useEffect, useMemo, useState } from 'react'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import './BriefingUnlockSequence.css'

const NORMAL_MOTION_SCALE = 3

const BASE_STAGE_DELAYS = {
  sealCheck: 60,
  perimeterScan: 180,
  tabletOpen: 360,
  dossierSync: 540,
  briefingReady: 760
}

const STAGE_DELAYS = Object.fromEntries(
  Object.entries(BASE_STAGE_DELAYS).map(([key, value]) => [key, value * NORMAL_MOTION_SCALE])
)

const NORMAL_COMPLETE_DELAY = 340 * NORMAL_MOTION_SCALE

const STAGE_SEQUENCE = [
  { id: 'seal-check', label: 'Seal Check' },
  { id: 'perimeter-scan', label: 'Perimeter Scan' },
  { id: 'tablet-open', label: 'Tablet Open' },
  { id: 'dossier-sync', label: 'Dossier Sync' },
  { id: 'briefing-ready', label: 'Briefing Ready' }
]

function BriefingUnlockSequence({ ready, onComplete, session, showShellPreview }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [phase, setPhase] = useState('seal-check')
  const [minimumSequenceMet, setMinimumSequenceMet] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined
    }

    const timers = [
      window.setTimeout(() => setPhase('seal-check'), STAGE_DELAYS.sealCheck),
      window.setTimeout(() => setPhase('perimeter-scan'), STAGE_DELAYS.perimeterScan),
      window.setTimeout(() => setPhase('tablet-open'), STAGE_DELAYS.tabletOpen),
      window.setTimeout(() => setPhase('dossier-sync'), STAGE_DELAYS.dossierSync),
      window.setTimeout(() => {
        setPhase('briefing-ready')
        setMinimumSequenceMet(true)
      }, STAGE_DELAYS.briefingReady)
    ]

    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId))
    }
  }, [prefersReducedMotion])

  const resolvedPhase = prefersReducedMotion ? 'briefing-ready' : phase
  const resolvedMinimumSequenceMet = prefersReducedMotion || minimumSequenceMet

  useEffect(() => {
    if (!ready || !resolvedMinimumSequenceMet) {
      return undefined
    }

    const completeTimer = window.setTimeout(() => {
      onComplete()
    }, prefersReducedMotion ? 24 : NORMAL_COMPLETE_DELAY)

    return () => {
      window.clearTimeout(completeTimer)
    }
  }, [onComplete, prefersReducedMotion, ready, resolvedMinimumSequenceMet])

  const statusLine = useMemo(() => {
    if (!ready && resolvedPhase === 'briefing-ready') {
      return 'Briefing shell unlocked. Waiting for the protected HLDA pitch to load.'
    }

    switch (resolvedPhase) {
      case 'seal-check':
        return 'Operative credentials handed off to the secure tablet chassis.'
      case 'perimeter-scan':
        return 'Clearance seam is being swept for tamper signatures.'
      case 'tablet-open':
        return 'Tablet latch released. Briefing glass is rotating into view.'
      case 'dossier-sync':
        return 'Encrypted mission pages are resolving into the field briefing surface.'
      case 'briefing-ready':
      default:
        return 'Briefing tablet is live. Expanding into the command shell.'
    }
  }, [ready, resolvedPhase])

  return (
    <main
      className="briefing-sequence"
      data-briefing-phase={resolvedPhase}
      data-shell-preview={showShellPreview ? 'true' : 'false'}
    >
      <div className="briefing-sequence-backdrop" />

      <section className="briefing-sequence-stage">
        <div className="briefing-operator" aria-hidden="true">
          <div className="briefing-operator-shadow" />
          <div className="briefing-operator-silhouette">
            <span className="operator-head" />
            <span className="operator-torso" />
            <span className="operator-shoulder operator-shoulder-left" />
            <span className="operator-shoulder operator-shoulder-right" />
            <span className="operator-arm" />
          </div>
        </div>

        <div className="briefing-tablet-rig" aria-hidden="true">
          <div className="briefing-tablet-shadow" />
          <div className="briefing-tablet-frame">
            <div className="briefing-tablet-seal" />
            <div className="briefing-tablet-cover">
              <div className="cover-emblem">SFx Tactical</div>
              <div className="cover-code">FIELD DOSSIER / CLASSIFIED</div>
              <div className="cover-seam" />
            </div>

            <div className="briefing-tablet-screen">
              <div className="screen-specular" />
              <div className="screen-header">
                <span>Tablet 07</span>
                <strong>{session.displayName || session.username}</strong>
                <small>Clearance {session.role}</small>
              </div>

              <div className="screen-body">
                <div className="screen-primary-line" />
                <div className="screen-primary-line screen-primary-line-short" />

                <div className="screen-chip-row">
                  <span>briefing</span>
                  <span>hlda</span>
                  <span>secure</span>
                </div>

                <div className="screen-dossier-grid">
                  <div className="dossier-card dossier-card-hot">
                    <p>Packet</p>
                    <strong>briefing payload</strong>
                  </div>
                  <div className="dossier-card">
                    <p>Route</p>
                    <strong>encrypted relay</strong>
                  </div>
                  <div className="dossier-card">
                    <p>Mode</p>
                    <strong>{ready ? 'ready to expand' : 'syncing sections'}</strong>
                  </div>
                </div>

                <div className="screen-progress-track">
                  <span className="screen-progress-fill" />
                </div>
              </div>

              <div className="screen-stamp">
                <span>{ready ? 'briefing ready' : 'decrypting dossier'}</span>
              </div>
            </div>
          </div>
        </div>

        <aside className="briefing-sequence-copy">
          <p className="eyebrow">Operative Handoff</p>
          <h1>Secure Tablet Briefing</h1>
          <p className="briefing-sequence-summary">{statusLine}</p>

          <div className="briefing-sequence-steps" aria-hidden="true">
            {STAGE_SEQUENCE.map((stage) => {
              const isActive = stage.id === resolvedPhase
              const isComplete =
                STAGE_SEQUENCE.findIndex((item) => item.id === resolvedPhase) >=
                STAGE_SEQUENCE.findIndex((item) => item.id === stage.id)

              return (
                <div
                  key={stage.id}
                  className={
                    isActive
                      ? 'briefing-step briefing-step-active'
                      : isComplete
                        ? 'briefing-step briefing-step-complete'
                        : 'briefing-step'
                  }
                >
                  <span />
                  <strong>{stage.label}</strong>
                </div>
              )
            })}
          </div>

          <div className="briefing-sequence-meta">
            <div>
              <p>briefing id</p>
              <strong>hlda-brief-07</strong>
            </div>
            <div>
              <p>delivery mode</p>
              <strong>{ready ? 'command shell handoff' : 'staged decrypt'}</strong>
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}

export default BriefingUnlockSequence
