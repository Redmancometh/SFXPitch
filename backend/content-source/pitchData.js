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
    title: 'HLDA has to solve more than one obvious problem at once.',
    summary:
      'What looks simple in a feature list becomes difficult in execution because identity, devices, connectivity, location, access actions, and reporting all have to work together under real conditions.',
    cards: [
      {
        title: 'Identity Across Surfaces',
        text: 'The system has to handle web and mobile login, secondary users, biometrics or PINs, and role-based access without turning account control into a mess.'
      },
      {
        title: 'Device Onboarding',
        text: 'Safeguards have to be discovered, registered, named, configured, and associated cleanly, including Bluetooth pairing, WiFi setup, and device metadata.'
      },
      {
        title: 'Location And Movement',
        text: 'Real-time tracking, map views, location history, and geofencing all have to stay current without losing continuity when connectivity changes.'
      },
      {
        title: 'Secure Access Actions',
        text: 'Check-in, check-out, lock, and unlock actions all need identity verification, audit trails, and clear failure handling when the system or device path is degraded.'
      },
      {
        title: 'Alert Handling',
        text: 'Alerts are not just notifications. Users need acknowledgment, response, resolution, escalation, and cross-platform delivery that still works when teams are mobile.'
      },
      {
        title: 'Reporting Burden',
        text: 'If event history, movement, incidents, and user actions do not stay tied together, every leadership update turns into manual reconstruction.'
      }
    ]
  },
  {
    id: 'challenge-depth',
    kind: 'problem',
    step: '04',
    kicker: 'Challenge Depth',
    title: 'The hard part is keeping all of that coherent under stress.',
    summary:
      'The PDF makes the system seams clear: offline behavior, fallback routing, event history, notification delivery, and one shared picture across web, mobile, and device flows. Those are build problems, not just feature bullets.',
    cards: [
      {
        title: 'Offline + Sync',
        text: 'Mobile clients have to continue capturing critical actions and data offline, then safely synchronize later without corrupting the record.'
      },
      {
        title: 'Fallback Connectivity',
        text: 'When direct cloud paths fail, data may need to bridge through Bluetooth or WiFi and then move back into the main platform when connectivity returns.'
      },
      {
        title: 'Event History',
        text: 'Movement and non-movement events need to be searchable, filterable, role-scoped, and preserved well enough to explain what actually happened.'
      },
      {
        title: 'Notification Routing',
        text: 'Alerts and notifications have to reach the right people across web, mobile, push, and messaging channels without losing delivery accountability.'
      },
      {
        title: 'One Shared Picture',
        text: 'Dashboard views, maps, logs, alerts, and reports all need to point back to the same live state instead of becoming separate truths.'
      },
      {
        title: 'Release Complexity',
        text: 'A first release has to cover enough of these seams to be real, while still staying coherent enough that it does not collapse into rework.'
      }
    ]
  },
  {
    id: 'platform',
    kind: 'platform',
    step: '05',
    kicker: 'Our HLDA Build',
    title: 'Our version keeps HLDA coherent from day one.',
    summary:
      'The difference is not just the feature list. Our build keeps device intake, workflows, reporting, and release controls on one foundation instead of turning HLDA into a collection of disconnected contractor pieces.',
    cards: [
      {
        title: 'Shared Backend',
        text: 'Our build keeps HLDA on one backend so data, workflows, and reporting stay aligned instead of drifting into separate subsystems.'
      },
      {
        title: 'Single Source Record',
        text: 'Custody, cargo, incidents, and reporting all point back to the same record, which keeps the system explainable under stress.'
      },
      {
        title: 'Reliability Built In',
        text: 'Critical paths, health visibility, and safe rollback are designed in early instead of getting bolted on when the system starts to wobble.'
      },
      {
        title: 'Clean Release Path',
        text: 'The system is laid out cleanly enough that phase one can move into first release without tearing up the core of the build.'
      }
    ]
  },
  {
    id: 'operational-picture',
    kind: 'workflow',
    step: '06',
    kicker: 'One Operational Picture',
    title: 'Field, command, and leadership stay on the same live picture.',
    summary:
      'Our version of HLDA keeps device intake, workflows, and leadership visibility tied to one operational picture, so the organization is not fighting different versions of the truth.',
    cards: [
      {
        title: 'Field Inputs',
        text: 'Bluetooth devices, mobile users, and partner feeds all feed the same intake layer instead of spinning up separate data paths.'
      },
      {
        title: 'Shared Live Record',
        text: 'Signals are validated and reconciled into one current record for asset state, cargo movement, incidents, and mission context.'
      },
      {
        title: 'Command View',
        text: 'Command users see current status, active exceptions, and the context needed to act without waiting for a separate reconciliation step.'
      },
      {
        title: 'Leadership View',
        text: 'Leadership sees the same record surfaced at a higher level, which means briefs and decisions are grounded in the live state of the system.'
      }
    ]
  },
  {
    id: 'asset-journey',
    kind: 'workflow',
    step: '07',
    kicker: 'Asset Journey',
    title: 'One transfer can be followed end to end without losing the story.',
    summary:
      'Scenario: an issued safeguard leaves the armory, moves in transit, reports an unexpected unlock attempt outside the approved route, and still produces a clean record for command and leadership. Our build keeps that story intact from start to finish.',
    scenarioLabel: 'Scenario',
    scenarioName: 'Transfer 0312',
    scenarioMeta: ['Armory issue', 'Transit movement', 'Unexpected unlock attempt', 'Leadership brief'],
    cards: [
      {
        title: 'Issue',
        text: 'The record begins with who checked the safeguard out, which asset it belongs to, where it was assigned, and what state it was in when it left the armory.'
      },
      {
        title: 'Movement',
        text: 'Transit updates, location changes, and handoffs stay attached to that same record instead of disappearing into a separate tracking view.'
      },
      {
        title: 'Unlock Alert',
        text: 'During transit, the safeguard reports an unexpected unlock attempt outside the approved route. The alert, command acknowledgement, and resulting actions attach to the same transfer history already in progress.'
      },
      {
        title: 'Brief',
        text: 'Command and leadership get the same story pulled from the live record, not a secondhand reconstruction made after the fact.'
      }
    ]
  },
  {
    id: 'executive-reporting',
    kind: 'proof',
    step: '08',
    kicker: 'Executive Reporting',
    title: 'Leadership gets answers without waiting for a manual rebuild of the story.',
    summary:
      'The reporting surface should answer the handful of questions executives actually ask: what is happening now, what needs attention, what changed, and what happened if something went wrong.',
    briefMetrics: [
      { label: 'Active Exceptions', value: 'Visible Now' },
      { label: 'Current Asset State', value: 'Live' },
      { label: 'Incident Timeline', value: 'Traceable' }
    ],
    briefQuestions: [
      'What needs attention right now?',
      'Which asset or transfer changed state?',
      'If there was an incident, what exactly happened?'
    ],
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
    step: '09',
    kicker: 'Week 12 To Month 6',
    title: 'Phase one gives our HLDA build a real path into first release.',
    summary:
      'The first 12 weeks put the backbone in place. The months after that are about hardening, widening coverage, and taking the same system into first market release without a reset.',
    milestones: [
      {
        title: 'Week 12',
        detail: 'Core system in place: secure access, live intake, shared record, core workflows, and reporting running on one foundation.'
      },
      {
        title: 'Month 4',
        detail: 'Hardening and edge handling: degraded connectivity behavior, integration cleanup, and reliability tightening under real usage patterns.'
      },
      {
        title: 'Month 5',
        detail: 'Broader operational readiness: deeper reporting, final workflow coverage, and release controls tightened for customer use.'
      },
      {
        title: 'Month 6',
        detail: 'First market release on the same core build, with no need to throw away phase one and start over.'
      }
    ],
    aside: {
      title: 'Why Our Path Works',
      items: [
        'Phase one proves the hard system seams first.',
        'The same foundation carries forward into release.',
        'It avoids the classic contractor pattern of a strong demo followed by a rebuild.'
      ]
    }
  },
  {
    id: 'control',
    kind: 'trust',
    step: '10',
    kicker: 'Security And Control',
    title: 'Control is designed into the system, not layered on after trouble starts.',
    summary:
      'PSG would approach HLDA the same way it handled Labrat: secure access, durable records, auditable changes, and operational controls built in from the start because trust comes from how the system behaves under pressure.',
    outcomes: [
      'Leadership can trust that sensitive actions are attributable.',
      'Operators can see why a command failed instead of guessing.',
      'Demos and early releases stay governed instead of improvised.',
      'The system remains explainable when questions are asked later.'
    ],
    cards: [
      {
        title: 'Access Boundaries',
        text: 'Authenticated sessions, role-scoped permissions, secondary checks for sensitive actions, and explicit API boundaries.'
      },
      {
        title: 'Audit Trail',
        text: 'Policy changes, overrides, lock or unlock actions, and workflow mutations are captured instead of disappearing into manual processes.'
      },
      {
        title: 'Release Safety',
        text: 'Sandbox operations, rollback controls, and demo-safe handling are part of phase one instead of getting improvised in front of stakeholders.'
      },
      {
        title: 'System Visibility',
        text: 'Health, traces, queue visibility, and failure context are built in so the system can be trusted when it is shown live and understood when it misbehaves.'
      }
    ]
  },
  {
    id: 'delivery',
    kind: 'proof',
    step: '11',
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
    step: '12',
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
    step: '13',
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
