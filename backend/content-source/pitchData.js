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
    headline: 'A high-availability HLDA MVP built by a team that already knows how to scale and protect critical records.',
    summary:
      'PSG is proposing HLDA as a 12-week MVP built around high availability, redundancy, and data reliability by the same two developers who have already delivered secure regulated systems and large-scale live platforms.',
    stats: [
      { label: 'MVP Window', value: '12 Weeks' },
      { label: 'Delivery Team', value: 'Brendan + Colin' },
      { label: 'Scale Proof', value: '20M+ player records' },
      { label: 'Security Proof', value: '5 years, no major breach' }
    ]
  },
  {
    id: 'problem',
    kind: 'problem',
    step: '02',
    kicker: 'The Problem',
    title: 'The current state is harder to trust than it should be.',
    summary:
      'Without one well-built platform, reliability becomes a people problem. Teams end up reconciling status manually across calls, spreadsheets, and disconnected systems instead of trusting one current picture.',
    cards: [
      {
        title: 'Operational Reliability',
        text: 'When status is spread across disconnected systems, the room cannot tell quickly enough what is current, what is stale, and what is actually trustworthy.'
      },
      {
        title: 'Data Reliability',
        text: 'Manual handoffs and fragmented updates make it easier to lose context, duplicate effort, and weaken confidence in the record.'
      },
      {
        title: 'Availability Under Pressure',
        text: 'If the system picture is not stable and easy to interpret, users fall back to side channels right when uptime and clarity matter most.'
      }
    ]
  },
  {
    id: 'platform',
    kind: 'platform',
    step: '03',
    kicker: 'The Platform',
    title: 'One platform from field device to command view.',
    summary:
      'HLDA turns device intake, operational workflows, and reporting into one controlled system built for stable operations instead of a collection of stitched-together features.',
    cards: [
      {
        title: 'High Availability',
        text: 'The MVP is designed so the core operating picture remains usable and dependable instead of collapsing into manual workarounds.'
      },
      {
        title: 'Redundancy',
        text: 'The platform architecture is laid out so critical runtime paths, records, and supporting services are not treated as single fragile points.'
      },
      {
        title: 'Data Reliability',
        text: 'Custody, cargo, incidents, and reporting all resolve to the same governed record instead of separate systems arguing with each other.'
      },
      {
        title: 'Clear Runtime Design',
        text: 'The platform is already mapped as an understandable service architecture so stakeholders can see how the MVP would actually run.'
      }
    ]
  },
  {
    id: 'workflows',
    kind: 'workflow',
    step: '04',
    kicker: 'Core Workflows',
    title: 'Built around the actual operating workflows.',
    summary:
      'The MVP stays focused on the workflows that prove the platform instead of burying the room in speculative features and implementation detail.',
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
    title: 'The MVP is tightly scoped and easy to understand.',
    summary:
      'The first release proves the foundation, the live data path, and the core workflows without pretending the MVP has to answer every future requirement on day one.',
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
        'It proves the hardest reliability and data-path seams first.',
        'It keeps the first release small enough to deliver cleanly.',
        'It gives SFX Tactical a platform they can understand without reading a technical thesis.'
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
      'PSG approaches HLDA the same way Brendan and Colin handled Labrat: secure access, durable records, auditable changes, and runtime controls built in from the start.',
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
    title: 'PSG has already done the hard parts in real environments.',
    summary:
      'This is not a concept team trying to learn on the job. Brendan and Colin have already built and supported systems where uptime, trust, and protected records were non-negotiable.',
    cards: [
      {
        title: 'Labrat Track Record',
        text: 'Brendan and Colin built and supported Labrat for Medical Management Professionals. Across roughly five years there was not a single breach and no major data-loss event.'
      },
      {
        title: 'Brendan',
        text: 'Brendan created Labrat with Colin, handled both frontend and backend delivery, brings defense-sector experience, and currently supports a liveops platform operating at large scale.'
      },
      {
        title: 'Colin',
        text: 'Colin co-created Labrat, served as CTO, acted as the primary client-facing representative, and combined executive communication with hands-on delivery.'
      },
      {
        title: 'Scale And Reliability Proof',
        text: 'PSG already understands how to support sensitive records, sustain uptime, and run systems where reliability failures would be unacceptable.'
      }
    ]
  },
  {
    id: 'value',
    kind: 'value',
    step: '08',
    kicker: 'What SFX Tactical Gets',
    title: 'What SFX Tactical gets by having PSG build the MVP.',
    summary:
      'The result is not just an MVP. It is a platform foundation built by a team that already knows how to ship cleanly, keep systems up, and protect the record.',
    cards: [
      {
        title: 'High Availability',
        text: 'A system designed to stay dependable in real use, not just look good in a prototype demo.'
      },
      {
        title: 'Redundancy',
        text: 'A foundation that treats continuity seriously so critical functions are not hanging off a single brittle path.'
      },
      {
        title: 'Data Reliability',
        text: 'A platform record leadership can trust because workflows, reporting, and operations all resolve against the same system truth.'
      },
      {
        title: 'A Real Platform Foundation',
        text: 'A modular base SFX Tactical can grow from after the MVP without starting over or untangling a rushed first build.'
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
      'Approve PSG for the 12-week HLDA MVP build. The main pitch keeps the story clear, and the interactive site is there when the room wants to inspect the modules, milestones, schedule, and architecture in detail.'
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
    title: 'Why PSG',
    summary:
      'PSG is Brendan and Colin: the same two developers who built Labrat from scratch and supported it for Medical Management Professionals without a breach or major data-loss event.'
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
      'The MVP delivers secure access, live data intake, decision support, core workflows, and reporting in a 12-week build with high availability, redundancy, and data reliability as first-order concerns.'
  }
]

export const executiveSummarySections = [
  {
    id: 'psg',
    title: 'Why PSG Is Credible',
    items: [
      'Brendan and Colin built Labrat from scratch and served as the company’s entire technical function.',
      'Across roughly half a decade, Labrat had no breach and no major data-loss event.',
      'Brendan brings direct defense-sector experience and current high-scale gaming liveops experience.',
      'Colin combined CTO responsibilities, client liaison work, and hands-on development on the product.'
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
      'High availability, redundancy, and data reliability can be built into the MVP from day one.',
      'Field data and partner updates can produce one current operational picture.',
      'Reporting can be generated from system history instead of manual reconstruction.'
    ]
  },
  {
    id: 'result',
    title: 'What Leadership Gets After 12 Weeks',
    items: [
      'A working MVP that demonstrates the core HLDA workflows end to end.',
      'A platform foundation that is understandable, modular, and ready for later expansion.',
      'A concrete basis for deciding whether to expand beyond the MVP.',
      'Confidence that the system was built by a team with real security and uptime experience.'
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
