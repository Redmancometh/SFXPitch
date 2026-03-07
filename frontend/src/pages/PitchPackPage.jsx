import { Link } from 'react-router-dom'
import { usePresentationData } from '../context/AppContext'

function PitchPackPage() {
  const {
    pitch: { decisionAsks, executiveSummaryCards, executiveSummarySections, topRisks }
  } = usePresentationData()

  const detailLinks = [
    {
      title: 'Modules',
      description: 'Major system modules, responsibilities, interfaces, and tech stack.',
      to: '/modules'
    },
    {
      title: 'Milestones',
      description: 'Concrete milestones, systems, and what gets delivered at each stage.',
      to: '/milestones'
    },
    {
      title: 'Schedule',
      description: 'Phase-one schedule and the sequence that carries the build into release.',
      to: '/gantt'
    },
    {
      title: 'Architecture',
      description: 'System architecture, runtime flow, and major design choices.',
      to: '/architecture'
    }
  ]

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <header>
          <p className="eyebrow">Supplemental Summary</p>
          <h1>PSG HLDA Proposal Summary</h1>
          <p className="hero-copy">
            Use this page after the main pitch when someone wants the written recap instead of the
            slide-driven presentation. It condenses the PSG case, the first 12 weeks, the path to
            first release, and the major build details in one place.
          </p>
        </header>
      </section>

      <section className="pack-grid">
        {executiveSummaryCards.map((card) => (
          <article key={card.id} className="pack-card">
            <header>
              <p className="eyebrow">Summary</p>
              <h2>{card.title}</h2>
            </header>
            <p>{card.summary}</p>
          </article>
        ))}
      </section>

      <section className="pack-grid">
        {detailLinks.map((link) => (
          <article key={link.to} className="pack-card architecture-link-card">
            <header>
              <p className="eyebrow">Detail Page</p>
              <h2>{link.title}</h2>
            </header>
            <p>{link.description}</p>
            <Link className="arch-inline-link" to={link.to}>
              Open {link.title}
            </Link>
          </article>
        ))}
      </section>

      <section className="pack-grid">
        {executiveSummarySections.map((section) => (
          <article key={section.id} className="pack-card">
            <header>
              <p className="eyebrow">Summary</p>
              <h2>{section.title}</h2>
            </header>
            <ul className="task-checklist">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="overview-block">
        <div className="board-header">
          <h2>Execution Watch Items</h2>
          <p>These are the main delivery conditions PSG is already accounting for in the release plan.</p>
        </div>
        <div className="pack-grid">
          {topRisks.map((risk) => (
            <article key={risk.id} className="pack-card">
              <header>
                <p className="eyebrow">{risk.severity} Priority</p>
                <h2>{risk.title}</h2>
              </header>
              <p>{risk.mitigation}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pack-card">
        <header>
          <p className="eyebrow">Decision Position</p>
          <h2>PSG As Build Partner</h2>
        </header>
        <ol className="decision-list">
          {decisionAsks.map((ask) => (
            <li key={ask}>{ask}</li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export default PitchPackPage
