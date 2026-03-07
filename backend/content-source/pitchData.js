export const navItems = [
  { to: '/pitch', label: 'Pitch' },
  { to: '/overview', label: 'Overview' },
  { to: '/modules', label: 'Modules' },
  { to: '/milestones', label: 'Milestones' },
  { to: '/gantt', label: 'Schedule' },
  { to: '/release-gates', label: 'Readiness' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/pitch-pack', label: 'Summary' }
]

export const overviewStats = [
  { label: 'MVP Window', value: '12 Weeks' },
  { label: 'Full Release Window', value: '6 Months' },
  { label: 'Core Workflows', value: '4' },
  { label: 'Asset Traceability Goal', value: '95%' }
]

export const overviewPillars = [
  {
    id: 'OP1',
    title: 'Modules',
    summary: 'See the major system modules, what each one does, and the stack behind each one.',
    to: '/modules',
    accent: '#0088cb'
  },
  {
    id: 'OP2',
    title: 'Milestones',
    summary: 'See the build broken into concrete milestones, systems, and deliverables.',
    to: '/milestones',
    accent: '#ed1c24'
  },
  {
    id: 'OP3',
    title: 'Schedule',
    summary: 'Track when each major deliverable lands across the first 12 weeks and the path into release.',
    to: '/gantt',
    accent: '#ffcb05'
  },
  {
    id: 'OP4',
    title: 'Readiness',
    summary: 'See what has to be done before each milestone is considered complete.',
    to: '/release-gates',
    accent: '#a5a9a6'
  },
  {
    id: 'OP5',
    title: 'Architecture',
    summary: 'Inspect the system architecture, runtime flow, and major design decisions.',
    to: '/architecture',
    accent: '#879da9'
  },
  {
    id: 'OP6',
    title: 'Summary',
    summary: 'Read the short version: what HLDA is, how PSG would build it, the release path, and the key risks.',
    to: '/pitch-pack',
    accent: '#bfccd4'
  }
]

export const executivePitchSlides = [
  {
    id: 'who-we-are',
    kind: 'hero',
    step: '01',
    kicker: 'Precision Software Group',
    title: 'Who Are We?',
    headline: 'A small software team with real production history in secure, high-stakes systems.',
    summary:
      'PSG is a small firm with direct accountability. The same people shaping HLDA would build it, support it, and stay close to it as it moves from concept into release.',
    stats: [
      { label: 'Company Type', value: 'Independent Firm' },
      { label: 'Work Style', value: 'Direct Ownership' },
      { label: 'Focus', value: 'Secure + Reliable' },
      { label: 'Track Record', value: 'Medtech + Gaming Liveops + Defense' }
    ],
    plateLabel: 'Track Record',
    plateTitle: 'PSG',
    lanes: [
      {
        title: 'Labrat',
        detail: 'Built from scratch as an electronic healthcare repository for Medical Management Professionals with heavy security and reliability requirements, including HIPAA and ISO27001.'
      },
      {
        title: 'Security Discipline',
        detail: 'Deep understanding of the CIA triad: Confidentiality, Integrity, and Availability.'
      },
      {
        title: 'Liveops Experience',
        detail: 'Production support for gaming platforms running at real scale (in one case 20M+ players).'
      },
      {
        title: 'Delivery Style',
        detail: 'The same people design, plan, create, and support it.'
      }
    ],
    primaryAction: { label: 'Open Summary', to: '/pitch-pack' },
    secondaryAction: { label: 'Open Interactive Site', to: '/overview' }
  },
  {
    id: 'hero',
    kind: 'hero',
    step: '02',
    kicker: 'HLDA Platform',
    title: 'HLDA Platform',
    headline: 'A practical path from concept to first market release.',
    summary:
      'HLDA can move from concept into a focused 12-week core build and onward to a first market release in roughly six months, with high availability, redundancy, and data reliability built in from the start.',
    stats: [
      { label: 'MVP Window', value: '12 Weeks' },
      { label: 'Full Release Window', value: '6 Months' },
      { label: 'Operating Focus', value: 'Reliable + Secure' }
    ],
    plateLabel: 'Operational Picture',
    plateTitle: 'HLDA',
    primaryAction: { label: 'Open Interactive Site', to: '/overview' },
    secondaryAction: { label: 'View Architecture', to: '/architecture' }
  },
  {
    id: 'problem',
    kind: 'problem',
    step: '03',
    kicker: 'Challenges',
    title: 'Challenges HLDA has to solve cleanly from day one.',
    summary:
      'The hard part is not any one feature by itself. It is getting connected devices, live tracking, alerts, access control, and reporting to behave like one reliable system across web, mobile, and field use.',
    cards: [
      {
        title: 'Connected Device Intake',
        text: 'Field devices have to pair cleanly, send status reliably, and keep data moving even when the primary path drops and Bluetooth or mobile fallback takes over.'
      },
      {
        title: 'Live Tracking + History',
        text: 'Location updates, movement events, custody changes, and cargo state all need to land in one trustworthy record with enough history to explain what actually happened.'
      },
      {
        title: 'Alerts + Action',
        text: 'The system has to turn raw events into alerts, lock or unlock decisions, user actions, and follow-up reporting without forcing operators to bounce between disconnected tools.'
      }
    ]
  },
  {
    id: 'platform',
    kind: 'platform',
    step: '04',
    kicker: 'Our Solution',
    title: 'One platform from field device to command view.',
    summary:
      'HLDA turns device intake, workflows, and reporting into one system that stays understandable and usable instead of a pile of stitched-together features.',
    cards: [
      {
        title: 'High Availability',
        text: 'The platform is designed so the core operating picture remains usable and dependable instead of collapsing into manual workarounds.'
      },
      {
        title: 'Redundancy',
        text: 'Critical paths, records, and supporting services are not treated as single fragile points.'
      },
      {
        title: 'Data Reliability',
        text: 'Custody, cargo, incidents, and reporting all tie back to the same source record instead of separate systems disagreeing with each other.'
      },
      {
        title: 'Built To Grow',
        text: 'The system is laid out cleanly enough that later phases and the first market release can be added without tearing up the core of the system.'
      }
    ]
  },
  {
    id: 'signal-flow',
    kind: 'workflow',
    step: '05',
    kicker: 'From Signal To Decision',
    title: 'HLDA turns raw field signals into decisions leadership can trust.',
    summary:
      'The point is not to collect more raw events. It is to validate them, reconcile them, and turn them into one current operational picture that can drive immediate action.',
    cards: [
      {
        title: 'Field Signal',
        text: 'Bluetooth devices, mobile users, and partner feeds send custody changes, movement updates, health status, and event signals into one intake path.'
      },
      {
        title: 'Validation + Reconciliation',
        text: 'HLDA checks the signal, aligns it to the right asset or mission context, and filters out the noise that would otherwise confuse operators.'
      },
      {
        title: 'Operational Picture',
        text: 'The system updates one live record for custody, cargo, incidents, and mission state so teams are not operating from conflicting versions.'
      },
      {
        title: 'Immediate Action',
        text: 'Alerts, workflow updates, and leadership reporting fall out of that same record instead of being rebuilt later from scattered notes.'
      }
    ]
  },
  {
    id: 'executive-reporting',
    kind: 'proof',
    step: '06',
    kicker: 'Executive Reporting',
    title: 'Executive reporting without manual reconstruction.',
    summary:
      'Leadership should not have to wait for someone to reconcile five systems after the fact. When the underlying record is clean, the report is already there.',
    cards: [
      {
        title: 'Current Status',
        text: 'One view of asset state, cargo status, incidents, and mission posture without separate brief prep every time leadership asks for an update.'
      },
      {
        title: 'Exceptions',
        text: 'Delays, discrepancies, access issues, and priority alerts are already surfaced with the context needed to explain why they matter.'
      },
      {
        title: 'Incident Timeline',
        text: 'When something goes wrong, HLDA can show what happened, when it happened, and who acted, without rebuilding the sequence by hand.'
      },
      {
        title: 'After-Action Rollup',
        text: 'Reporting comes directly from system history, which cuts down on briefing prep and lowers the risk of leadership being shown a partial or incorrect picture.'
      }
    ]
  },
  {
    id: 'scope',
    kind: 'timeline',
    step: '07',
    kicker: 'Path To First Release',
    title: 'The first 12 weeks establish the core without overbuilding.',
    summary:
      'Phase one establishes the foundation, the live data path, and the core workflows so HLDA can move into a first market release on a clean base instead of a rushed rewrite.',
    milestones: [
      {
        title: 'Foundation',
        detail: 'Secure access, core data model, and field + command entry surfaces.'
      },
      {
        title: 'Live Data',
        detail: 'Bluetooth intake, clean ingest, live status cache, and context enrichment.'
      },
      {
        title: 'Decision Support',
        detail: 'Alerting, case timelines, and explainable next-step recommendations.'
      },
      {
        title: 'Workflows',
        detail: 'Custody, cargo, mission, and reporting delivered on the shared platform.'
      },
      {
        title: 'Release Readiness',
        detail: 'Controls, rollback, observability, and safe release handling.'
      }
    ],
    aside: {
      title: 'Why This Scope Works',
      items: [
        'It proves the hardest reliability problems first.',
        'It keeps the first 12 weeks small enough to deliver cleanly.',
        'It reduces the risk of wasting time on a first build that has to be reworked later.'
      ]
    }
  },
  {
    id: 'control',
    kind: 'trust',
    step: '08',
    kicker: 'Security And Control',
    title: 'Security is part of the build, not a clean-up phase.',
    summary:
      'PSG would approach HLDA the same way it handled Labrat: secure access, durable records, auditable changes, and system controls built in from the start.',
    cards: [
      {
        title: 'Access Boundaries',
        text: 'Authenticated sessions, role-scoped permissions, and explicit API boundaries.'
      },
      {
        title: 'Audit Trail',
        text: 'Policy changes, overrides, and workflow mutations are captured instead of disappearing into manual processes.'
      },
      {
        title: 'Release Safety',
        text: 'Sandbox operations, rollback controls, and demo-safe handling are part of phase one instead of an afterthought.'
      },
      {
        title: 'System Visibility',
        text: 'Health, traces, and queue visibility are built in so the system can be trusted when it is shown live.'
      }
    ]
  },
  {
    id: 'delivery',
    kind: 'proof',
    step: '09',
    kicker: 'Why PSG',
    title: 'PSG has already done the kind of work HLDA requires.',
    summary:
      'PSG is a small team, but the work is direct and accountable. The same people designing HLDA are the ones building it, supporting it, and carrying responsibility for whether it stays stable in real use.',
    cards: [
      {
        title: 'Regulated Systems Record',
        text: 'PSG built and supported Labrat for Medical Management Professionals. Across roughly five years there was not a single breach and no major data-loss event.'
      },
      {
        title: 'Pragmatic Delivery',
        text: 'PSG has already built systems from scratch, handled both frontend and backend work, and stayed responsible for whether the software actually works in production.'
      },
      {
        title: 'Scale Experience',
        text: 'PSG currently supports a gaming liveops platform serving more than 20 million players and the records behind their purchases, redemptions, bans, currencies, and stats.'
      },
      {
        title: 'Continuity',
        text: 'The same team can carry HLDA from the first 12 weeks into release and later phases, which keeps context intact and lowers the risk of rework, handoff loss, or a messy reset.'
      }
    ]
  },
  {
    id: 'value',
    kind: 'value',
    step: '10',
    kicker: 'What SFX Tactical Gets',
    title: 'What SFX Tactical gets by having PSG carry HLDA into first market release.',
    summary:
      'The result is not just an early build. It is a solid base built by a team that already knows how to ship cleanly, keep systems up, protect the record, and avoid wasting time on a weak first release.',
    cards: [
      {
        title: 'High Availability',
        text: 'A system designed to stay dependable in real use, not just look good in a prototype demo.'
      },
      {
        title: 'Redundancy',
        text: 'A system where critical functions are not hanging off a single brittle path.'
      },
      {
        title: 'Data Reliability',
        text: 'A record leadership can trust because workflows, reporting, and day-to-day use all point back to the same source of truth.'
      },
      {
        title: 'A Base To Build On',
        text: 'A base SFX Tactical can take through first market release and beyond without starting over or untangling a rushed first build.'
      }
    ]
  },
  {
    id: 'decision',
    kind: 'decision',
    step: '11',
    kicker: 'Decision',
    title: 'HLDA has a practical path from concept to first market release with PSG.',
    summary:
      'Start with the 12-week core build, keep the system coherent, and carry it forward on the same foundation into release.'
  }
]

export {
  buildMilestones,
  phaseSystems,
  milestoneCards,
  ganttConfig,
  ganttItems,
  releaseGates
} from './technicalTaskData.js'

export const executiveSummaryCards = [
  {
    id: 'ES1',
    title: 'What HLDA Is',
    summary:
      'HLDA is one system for asset traceability, live alerts, cargo status, mission support, and reporting built around a dependable shared operating picture.'
  },
  {
    id: 'ES2',
    title: 'Delivery Record',
    summary:
      'PSG built Labrat from scratch and supported it for Medical Management Professionals without a breach or major data-loss event.'
  },
  {
    id: 'ES3',
    title: 'Operational Scale',
    summary:
      'PSG also supports a liveops gaming platform serving 20M+ players, which proves the team already understands security, uptime, and scale.'
  },
  {
    id: 'ES4',
    title: 'What The First 12 Weeks Include',
    summary:
      'The first 12 weeks deliver secure access, live data intake, decision support, core workflows, and reporting, with high availability, redundancy, and data reliability built in from the start.'
  }
]

export const executiveSummarySections = [
  {
    id: 'psg',
    title: 'Why PSG Is Credible',
    items: [
      'PSG built Labrat from scratch and handled the full technical workload behind it.',
      'Across roughly half a decade, Labrat had no breach and no major data-loss event.',
      'PSG combines regulated-system discipline, defense-sector awareness, and current high-scale gaming liveops experience.',
      'PSG would approach HLDA as a long-term build partner with the same people staying close to the platform as it grows.'
    ]
  },
  {
    id: 'scope',
    title: 'Phase One Scope',
    items: [
      'Secure login and access control for the web console and field-facing flows.',
      'Bluetooth/device intake, partner-feed intake, and a clean ingest layer.',
      'Incident handling, cargo tracking, custody tracking, mission views, and reporting.',
      'Operational controls, observability, and rollback paths for safe demos and early release use.'
    ]
  },
  {
    id: 'proof',
    title: 'What The First 12 Weeks Prove',
    items: [
      'A single platform can replace fragmented traceability and status workflows.',
      'High availability, redundancy, and data reliability can be built into the system from day one.',
      'Field data and partner updates can produce one current operational picture.',
      'Reporting can be generated from system history instead of manual reconstruction.'
    ]
  },
  {
    id: 'result',
    title: 'What Leadership Gets In The First 12 Weeks',
    items: [
      'A working phase-one platform that demonstrates the core HLDA workflows end to end.',
      'A base system that is understandable, modular, and ready for later expansion.',
      'A concrete basis for carrying HLDA into first market release.',
      'Confidence that the system was built by a team with real security and uptime experience and did not cut corners on the first release.'
    ]
  }
]

export const topRisks = [
  {
    id: 'R1',
    title: 'Scope grows before the first release path is settled',
    mitigation:
      'Keep phase one anchored on traceability, alerting, mission support, cargo visibility, and reporting. Defer adjacent ideas.',
    severity: 'High',
    probability: 66,
    impact: 91
  },
  {
    id: 'R2',
    title: 'Device and partner integrations slip',
    mitigation:
      'Stand up adapters early, keep replayable demo data ready, and switch to live feeds as they stabilize.',
    severity: 'High',
    probability: 58,
    impact: 89
  },
  {
    id: 'R3',
    title: 'Users experience separate tools instead of one workflow',
    mitigation:
      'Keep the product centered on one shared picture across field operators, commanders, and leadership.',
    severity: 'Medium',
    probability: 44,
    impact: 81
  }
]

export const decisionAsks = [
  'HLDA has a practical path from concept to first market release, starting with a focused 12-week core build.',
  'That path stays strongest when it remains one shared system with secure web and field surfaces and clean data flow.',
  'The milestone plan provides the working sequence from phase one into first release.'
]
