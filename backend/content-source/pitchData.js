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
  { label: 'Core Workflows', value: '4' },
  { label: 'Asset Traceability Goal', value: '95%' },
  { label: 'AAR Turnaround Goal', value: '< 12 hr' }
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
    summary: 'Track when each major deliverable lands across the 12-week MVP.',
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
    summary: 'Read the short version: what HLDA is, what the MVP includes, key risks, and the decision required.',
    to: '/pitch-pack',
    accent: '#bfccd4'
  }
]

export const executivePitchSlides = [
  {
    id: 'hero',
    kind: 'hero',
    step: '01',
    kicker: 'Precision Software Group',
    title: 'HLDA Platform',
    headline: 'One controlled operating picture for custody, cargo, incidents, and reporting.',
    summary:
      'Precision Software Group is proposing HLDA as a secure, scalable MVP built by the same team that has already supported regulated systems and large live platforms without major security or data-loss failures.',
    stats: [
      { label: 'MVP Window', value: '12 Weeks' },
      { label: 'Core Workflows', value: '4' },
      { label: 'Delivery Team', value: 'Brendan + Colin' },
      { label: 'Scale Proof', value: '20M+ player records' }
    ]
  },
  {
    id: 'problem',
    kind: 'problem',
    step: '02',
    kicker: 'The Gap',
    title: 'Status is fragmented. Response is slower than it should be.',
    summary:
      'Today the operating picture is split across calls, spreadsheets, partner portals, and disconnected systems, which means teams spend time reconciling status before they can act on it.',
    cards: [
      {
        title: 'Custody And Readiness',
        text: 'Current holder, readiness, and maintenance history are hard to reconstruct quickly when the room needs answers now.'
      },
      {
        title: 'Cargo And Movement',
        text: 'Shipment status lives in partner updates and manual follow-up, which makes delays and exceptions harder to manage.'
      },
      {
        title: 'Incidents And Reporting',
        text: 'Teams rebuild the story after the fact instead of working from one current operational picture.'
      }
    ]
  },
  {
    id: 'platform',
    kind: 'platform',
    step: '03',
    kicker: 'The Platform',
    title: 'One system. Field to command.',
    summary:
      'HLDA turns live inputs into one current operating picture with workflow execution, decision support, and leadership reporting built on the same foundation.',
    cards: [
      {
        title: 'Live Intake',
        text: 'Bluetooth/device feeds, partner feeds, and governed ingress boundaries.'
      },
      {
        title: 'Decision Layer',
        text: 'Alerts, incident timelines, and explainable recommendations built on the same data plane.'
      },
      {
        title: 'Operational Workflows',
        text: 'Armory, cargo, mission, and reporting workflows delivered as one product.'
      },
      {
        title: 'Leadership View',
        text: 'AARs, exports, and status views that roll up from system history instead of manual assembly.'
      }
    ]
  },
  {
    id: 'workflows',
    kind: 'workflow',
    step: '04',
    kicker: 'Core Workflows',
    title: 'Built around the work, not the database.',
    summary:
      'The MVP is anchored on the workflows that matter most to the first release instead of spreading effort across speculative edge cases.',
    cards: [
      {
        title: 'Armory Readiness',
        text: 'Track custody, condition, useful-life signals, and readiness without stitching together separate records.'
      },
      {
        title: 'Cargo Transit',
        text: 'Follow movement, delays, discrepancies, and exceptions through one current cargo state.'
      },
      {
        title: 'Incident Response',
        text: 'Turn live signals into alerts, cases, and timelines that can be understood and acted on fast.'
      },
      {
        title: 'Leadership Reporting',
        text: 'Generate after-action reporting and rollups from captured system history.'
      }
    ]
  },
  {
    id: 'scope',
    kind: 'timeline',
    step: '05',
    kicker: 'MVP Scope',
    title: 'The MVP is tightly scoped.',
    summary:
      'The first release proves the foundation, the live data path, and the core workflows without pretending the MVP has to solve every future integration on day one.',
    milestones: [
      {
        title: 'Foundation',
        detail: 'Secure access, core data model, and field + command entry surfaces.'
      },
      {
        title: 'Live Data',
        detail: 'Bluetooth intake, governed ingress, current-state cache, and context enrichment.'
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
        title: 'MVP Readiness',
        detail: 'Controls, rollback, observability, and release-safe operations.'
      }
    ],
    aside: {
      title: 'Why This Scope Works',
      items: [
        'It proves the hardest integration and workflow seams first.',
        'It keeps the first release small enough to deliver cleanly.',
        'It leaves a reusable foundation for later expansion.'
      ]
    }
  },
  {
    id: 'control',
    kind: 'trust',
    step: '06',
    kicker: 'Security And Control',
    title: 'Security is part of the build, not a clean-up phase.',
    summary:
      'PSG approaches HLDA the same way Brendan and Colin handled Labrat: clear access boundaries, durable records, auditable changes, and operational controls built in from the beginning.',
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
        text: 'Sandbox operations, rollback controls, and demo-safe handling are part of the MVP instead of an afterthought.'
      },
      {
        title: 'Operational Visibility',
        text: 'Health, traces, and queue visibility are built in so the system can be trusted when it is shown live.'
      }
    ]
  },
  {
    id: 'delivery',
    kind: 'proof',
    step: '07',
    kicker: 'Why PSG',
    title: 'PSG has already done the hard parts.',
    summary:
      'This is not a theory deck. Brendan and Colin have already built and supported systems where secure records, uptime, and operator trust actually mattered.',
    cards: [
      {
        title: 'Labrat Track Record',
        text: 'Brendan and Colin built and supported Labrat for Medical Management Professionals. Across roughly five years there was not a single breach and no major data-loss event.'
      },
      {
        title: 'Defense And Gaming Experience',
        text: 'Brendan brings direct defense-sector experience and gaming delivery experience, which matters for products that need operational clarity, controlled access, and reliable runtime behavior.'
      },
      {
        title: 'High-Scale LiveOps',
        text: 'Brendan currently supports a gaming liveops platform that handles more than 20 million players and their records, including purchases, currencies, and stats, without significant operational hiccups.'
      },
      {
        title: 'Direct Builder Access',
        text: 'HLDA is being proposed by the same two senior developers who would build it. Architecture, implementation, support, and security responsibility stay close to the people doing the work.'
      }
    ]
  },
  {
    id: 'value',
    kind: 'value',
    step: '08',
    kicker: 'What You Get',
    title: 'What you get by having PSG build the MVP.',
    summary:
      'The result is not just an MVP. It is a working foundation built by a team that already knows how to protect records, support live systems, and keep scope disciplined.',
    cards: [
      {
        title: 'One Current Picture',
        text: 'Custody, cargo, incidents, and reporting can be reviewed in one place instead of across separate systems.'
      },
      {
        title: 'Less Manual Reconstruction',
        text: 'Teams spend less time rebuilding status and more time acting on it.'
      },
      {
        title: 'A Foundation To Extend',
        text: 'The architecture is modular enough to add later workflows without rebuilding the base system or replacing the original delivery team.'
      },
      {
        title: 'A Real Expand / No-Expand Decision',
        text: 'Leadership gets evidence from a working MVP and from PSG’s actual execution quality instead of debating abstract requirements.'
      }
    ]
  },
  {
    id: 'decision',
    kind: 'decision',
    step: '09',
    kicker: 'Decision',
    title: 'Approve PSG to build the HLDA MVP.',
    summary:
      'The main pitch stays focused. The interactive site carries the module, milestone, schedule, architecture, and summary depth when the room wants to go deeper on exactly how PSG would deliver it.'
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
      'HLDA is one system for asset traceability, live alerts, cargo status, mission support, and reporting.'
  },
  {
    id: 'ES2',
    title: 'Why PSG',
    summary:
      'PSG is Brendan and Colin: the same two developers who built and supported Labrat for Medical Management Professionals for years without a breach or major data-loss event.'
  },
  {
    id: 'ES3',
    title: 'Why This Team Scales',
    summary:
      'Brendan also supports a liveops gaming platform serving 20M+ players and their records, which proves PSG already understands security, uptime, and scale.'
  },
  {
    id: 'ES4',
    title: 'What The MVP Includes',
    summary:
      'The MVP delivers secure access, live data intake, decision support, core workflows, and reporting in a 12-week build.'
  }
]

export const executiveSummarySections = [
  {
    id: 'psg',
    title: 'Why PSG Is Credible',
    items: [
      'Brendan and Colin built and supported Labrat for Medical Management Professionals.',
      'Across roughly half a decade, Labrat had no breach and no major data-loss event.',
      'Brendan also brings defense-sector experience that is directly relevant to controlled systems and operational workflows.',
      'Brendan currently supports a liveops platform handling 20M+ players and their records, including purchases, stats, and currencies, without significant hiccups.'
    ]
  },
  {
    id: 'scope',
    title: 'MVP Scope',
    items: [
      'Secure login and access control for the web console and field-facing flows.',
      'Bluetooth/device intake, partner-feed intake, and a governed ingress layer.',
      'Incident handling, cargo tracking, custody tracking, mission views, and reporting.',
      'Operational controls, observability, and rollback paths for safe demos and MVP usage.'
    ]
  },
  {
    id: 'proof',
    title: 'What The MVP Is Meant To Prove',
    items: [
      'A single platform can replace fragmented traceability and status workflows.',
      'Field data and partner updates can produce one current operational picture.',
      'Alerts, incident timelines, and recommendations can be explained and audited.',
      'Reporting can be generated from system history instead of manual reconstruction.'
    ]
  },
  {
    id: 'result',
    title: 'What Leadership Gets After 12 Weeks',
    items: [
      'A working MVP that demonstrates the core HLDA workflows end to end.',
      'A modular architecture that can be extended without redoing the foundation.',
      'A concrete basis for deciding whether to expand beyond the MVP.',
      'A clearer picture of integration risk, adoption risk, and the next release scope.'
    ]
  }
]

export const topRisks = [
  {
    id: 'R1',
    title: 'Scope grows before the first release is proven',
    mitigation:
      'Keep the MVP anchored on traceability, alerting, mission support, cargo visibility, and reporting. Defer adjacent ideas.',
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
      'Keep the product centered on one shared operational picture across field operators, commanders, and leadership.',
    severity: 'Medium',
    probability: 44,
    impact: 81
  }
]

export const decisionAsks = [
  'Approve PSG to build the 12-week HLDA MVP and its initial scope.',
  'Approve the platform approach: mobile and web clients, one Spring Boot backend, relational storage, a forward cache, and governed integrations.',
  'Approve the milestone plan and PSG as the delivery team for the MVP.'
]
