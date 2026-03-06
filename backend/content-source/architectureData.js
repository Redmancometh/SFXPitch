import { buildMilestones, ganttConfig, milestoneCards } from './pitchData.js'

const DAYS_PER_WEEK = 5
const WEEK_RANGE_PATTERN = /Weeks\s+(\d+)-(\d+)/i

function getWeeksInMilestone(windowLabel) {
  const match = windowLabel.match(WEEK_RANGE_PATTERN)

  if (!match) {
    return 1
  }

  const startWeek = Number(match[1])
  const endWeek = Number(match[2])

  if (Number.isNaN(startWeek) || Number.isNaN(endWeek) || endWeek < startWeek) {
    return 1
  }

  return endWeek - startWeek + 1
}

function getMilestoneAllocation(milestone) {
  const hoursPerDay = ganttConfig.workHoursPerDayPerDev
  const cards = milestoneCards.filter((card) => card.milestoneId === milestone.id)

  const devAHours = cards.reduce((sum, card) => {
    if (card.owner.includes('Dev A + Dev B')) {
      return sum + card.durationDays * hoursPerDay
    }

    if (card.owner.includes('Dev A')) {
      return sum + card.durationDays * hoursPerDay
    }

    return sum
  }, 0)

  const devBHours = cards.reduce((sum, card) => {
    if (card.owner.includes('Dev A + Dev B')) {
      return sum + card.durationDays * hoursPerDay
    }

    if (card.owner.includes('Dev B')) {
      return sum + card.durationDays * hoursPerDay
    }

    return sum
  }, 0)

  const plannedHours = devAHours + devBHours
  const phaseWeeks = getWeeksInMilestone(milestone.window)
  const phaseCapacity =
    phaseWeeks * DAYS_PER_WEEK * ganttConfig.workHoursPerDayPerDev * ganttConfig.devCount

  return {
    devAHours,
    devBHours,
    plannedHours,
    phaseCapacity,
    phaseBuffer: phaseCapacity - plannedHours
  }
}

const milestoneAllocations = Object.fromEntries(
  buildMilestones.map((milestone) => [milestone.id, getMilestoneAllocation(milestone)])
)

const totalPlannedHours = Object.values(milestoneAllocations).reduce(
  (sum, allocation) => sum + allocation.plannedHours,
  0
)

const totalCapacity =
  ganttConfig.workDays * ganttConfig.workHoursPerDayPerDev * ganttConfig.devCount
const reserveHours = totalCapacity - totalPlannedHours

function ownerSplitFor(milestoneId) {
  const allocation = milestoneAllocations[milestoneId]
  return `Dev A ${allocation.devAHours}h | Dev B ${allocation.devBHours}h`
}

function plannedHoursFor(milestoneId) {
  return milestoneAllocations[milestoneId].plannedHours
}

function phaseBufferFor(milestoneId) {
  return milestoneAllocations[milestoneId].phaseBuffer
}

export const architectureStats = [
  { label: 'Target Delivery Window', value: '12 Weeks' },
  { label: 'Core Team Size', value: '2 Engineers' },
  { label: 'Delivery Modules', value: '17 mapped to 8 runtime/control blocks' },
  { label: 'Execution Capacity', value: `${totalPlannedHours}h Planned | ${reserveHours}h Reserve` }
]

export const architectureLayers = [
  {
    id: 'L1',
    layer: 'Edge Intake',
    purpose: 'Capture device and partner traffic through explicit adapters before it enters the backend runtime.',
    components: [
      'Bluetooth receiver adapter',
      'Signed ingress endpoints',
      'Source verification and request signing'
    ]
  },
  {
    id: 'L2',
    layer: 'Mediation + Admission',
    purpose: 'Normalize ingress commands, relay them through the outbox spine, and keep replay safety explicit.',
    components: [
      'Ingress anti-corruption layer',
      'Transactional outbox relay',
      'Replay control and dead-letter handling'
    ]
  },
  {
    id: 'L3',
    layer: 'Decision Core',
    purpose: 'Enrich state, evaluate policy, and score recommendations with deterministic logic.',
    components: [
      'Context resolver ACL',
      'Alert policy flywheel',
      'Recommendation and scoring engine'
    ]
  },
  {
    id: 'L4',
    layer: 'Workflow Modules',
    purpose: 'Materialize incident, custody, cargo, mission, and reporting workflows on top of the shared runtime.',
    components: [
      'Incident mediator and timeline projector',
      'Custody ledger and cargo reconciler',
      'Mission API composition and reporting compiler'
    ]
  },
  {
    id: 'L5',
    layer: 'Data Plane',
    purpose: 'Persist durable truth in PostgreSQL while serving hot state from Redis and artifacts from object storage.',
    components: [
      'PostgreSQL transactional and read models',
      'Redis forward cache and cache warmers',
      'Object storage for exports and raw evidence'
    ]
  },
  {
    id: 'L6',
    layer: 'Experience + Control Plane',
    purpose: 'Expose composed mission workflows to operators while giving admins approval, rollback, and observability controls.',
    components: [
      'Spring MVC API composition endpoints',
      'Android edge shell and web console',
      'Policy approval console and OTel views'
    ]
  }
]

export const architectureFlow = [
  'Bluetooth packets and partner updates enter through edge adapters and signed ingress endpoints.',
  'The ingress ACL validates and normalizes them into canonical commands.',
  'The mediator spine persists and relays domain events through the outbox and replay path.',
  'The forward cache and context resolver enrich hot state for the decision core.',
  'The alert flywheel, incident mediator, and scoring engine emit workflow-ready outputs.',
  'Mission APIs, custody and cargo modules, and the reporting compiler expose operator and executive views.'
]

export const architectureDiagramNodes = [
  {
    id: 'edge',
    title: 'Edge Intake',
    subtitle: 'BLE + Ingress ACL',
    x: 10,
    y: 22,
    accent: '#e55c5e',
    description:
      'Captures Bluetooth telemetry and partner feed traffic before it crosses into the backend runtime.',
    responsibilities: [
      'Bluetooth packet reception and decode staging',
      'Partner feed adaptation and source verification',
      'Signed ingress command creation'
    ],
    interfaces: ['BLE session manager', 'POST /ingest/*', 'partner feed adapters'],
    kpi: 'Ingress p95 < 300ms'
  },
  {
    id: 'ingestion',
    title: 'Mediation Spine',
    subtitle: 'Outbox + Replay',
    x: 30,
    y: 22,
    accent: '#f06a6d',
    description:
      'Normalizes ingress commands, relays domain events through the outbox, and keeps replay controls explicit.',
    responsibilities: [
      'Ingress anti-corruption and validation',
      'Transactional outbox relay and retry handling',
      'Replay control and dead-letter recovery'
    ],
    interfaces: ['Ingress ACL', 'Outbox relay worker', 'Replay controller'],
    kpi: 'Validation pass rate > 99%'
  },
  {
    id: 'intelligence',
    title: 'Decision Core',
    subtitle: 'Context + Flywheel + Scoring',
    x: 50,
    y: 22,
    accent: '#d94648',
    description:
      'Enriches hot state, evaluates policy, and scores recommendations with deterministic logic.',
    responsibilities: [
      'Geo, route, and weather context enrichment',
      'Alert flywheel evaluation',
      'Recommendation scoring and explanation building'
    ],
    interfaces: ['Context resolver', 'Alert publication stream', 'Recommendation API'],
    kpi: 'Alert visibility p95 < 2s'
  },
  {
    id: 'domain',
    title: 'Workflow Modules',
    subtitle: 'Incident + Custody + Cargo',
    x: 70,
    y: 22,
    accent: '#ca0303',
    description:
      'Materializes the incident, custody, cargo, and reporting workflows that sit on top of the shared decision core.',
    responsibilities: [
      'Incident mediation and timeline projection',
      'Custody ledger and cargo reconciliation',
      'Workflow command handling and audit capture'
    ],
    interfaces: ['Workflow service APIs', 'Ledger command handlers', 'Compiler inputs'],
    kpi: 'Domain API p95 < 500ms'
  },
  {
    id: 'experience',
    title: 'Experience Surfaces',
    subtitle: 'Mission APIs + Shells',
    x: 90,
    y: 22,
    accent: '#ff8486',
    description:
      'Exposes composed mission, support, and reporting workflows to Android and web clients.',
    responsibilities: [
      'Mission API composition and read models',
      'Android edge shell and web console delivery',
      'Reporting and export surfaces'
    ],
    interfaces: ['Spring MVC controllers', 'Android shell', 'React web console'],
    kpi: 'UI interaction p95 < 120ms'
  },
  {
    id: 'data',
    title: 'Data Plane',
    subtitle: 'PostgreSQL + Redis + Object',
    x: 62,
    y: 62,
    accent: '#4b916d',
    description:
      'Stores durable truth, hot read state, and export artifacts with explicit rebuild and replay paths.',
    responsibilities: [
      'PostgreSQL transactional state',
      'Redis forward cache and projection warming',
      'Artifact and raw evidence storage'
    ],
    interfaces: ['Repository adapters', 'Cache namespaces', 'Export storage paths'],
    kpi: 'Incident query p95 < 1s'
  },
  {
    id: 'security',
    title: 'Security Plane',
    subtitle: 'OIDC + RBAC',
    x: 24,
    y: 62,
    accent: '#d49341',
    description:
      'Applies tenant-aware authentication, RBAC, and actor auditing across ingress, workflow, and control-plane operations.',
    responsibilities: [
      'OIDC identity and role claims',
      'Tenant and role enforcement',
      'Immutable audit trail and approval signing'
    ],
    interfaces: ['Identity provider', 'Audit ledger'],
    kpi: 'Unauthorized access tolerance: 0'
  },
  {
    id: 'observability',
    title: 'Control Plane',
    subtitle: 'OTel + Approvals',
    x: 84,
    y: 62,
    accent: '#b5db9c',
    description:
      'Owns feature controls, policy approvals, traces, health checks, and sandbox operations for safe pilot execution.',
    responsibilities: [
      'Distributed traces and health checks',
      'Policy approval and rollback controls',
      'Sandbox load and reset operations'
    ],
    interfaces: ['Metrics + logs + traces', 'Approval console', 'Sandbox controls'],
    kpi: '99.5% pilot availability'
  }
]

export const architectureDiagramEdges = [
  { from: 'edge', to: 'ingestion', label: 'Signed ingress commands' },
  { from: 'ingestion', to: 'intelligence', label: 'Mediated domain events' },
  { from: 'intelligence', to: 'domain', label: 'Alert + score signals' },
  { from: 'domain', to: 'experience', label: 'Composed workflow state' },
  { from: 'intelligence', to: 'data', label: 'Projection writes' },
  { from: 'domain', to: 'data', label: 'Canonical state' },
  { from: 'security', to: 'ingestion', label: 'Tenant claims' },
  { from: 'security', to: 'experience', label: 'RBAC + audit' },
  { from: 'observability', to: 'intelligence', label: 'Trace + health telemetry' },
  { from: 'observability', to: 'domain', label: 'Approval telemetry' },
  { from: 'observability', to: 'experience', label: 'UX + KPI traces' }
]

export const runtimeFlowStages = [
  {
    id: 'rf1',
    step: '01',
    title: 'BLE / Partner Intake',
    summary: 'Bluetooth packets and partner updates enter through explicit edge adapters.',
    input: 'Device packets + partner feeds',
    output: 'Edge frames + partner payloads',
    sla: 'p95 < 300ms',
    controls: ['BLE session policy', 'Source verification', 'Burst throttling']
  },
  {
    id: 'rf2',
    step: '02',
    title: 'Ingress ACL',
    summary: 'Ingress adapters normalize and validate external data before domain admission.',
    input: 'Edge frames + partner payloads',
    output: 'Canonical ingress commands',
    sla: 'Pass rate > 99%',
    controls: ['Contract validator', 'Signature filter', 'Malformed payload quarantine']
  },
  {
    id: 'rf3',
    step: '03',
    title: 'Mediator + Cache',
    summary: 'Ingress commands become mediated events while hot read models stay current in the forward cache.',
    input: 'Canonical ingress commands',
    output: 'Mediated events + hot state',
    sla: 'p95 < 450ms',
    controls: ['Transactional outbox', 'Replay controller', 'Cache invalidation']
  },
  {
    id: 'rf4',
    step: '04',
    title: 'Context + Flywheel',
    summary: 'Context resolvers enrich hot state and the alert flywheel emits deterministic alert signals.',
    input: 'Mediated events + hot state',
    output: 'Enriched state + alerts',
    sla: 'Alert p95 < 2s',
    controls: ['Provider fallback', 'Policy version pinning']
  },
  {
    id: 'rf5',
    step: '05',
    title: 'Incident / Workflow Modules',
    summary: 'Incident mediation, custody, cargo, and scoring modules materialize canonical workflow state.',
    input: 'Enriched state + alerts',
    output: 'Incident timelines + workflow state',
    sla: 'API p95 < 500ms',
    controls: ['Override audit logging', 'Workflow state validation', 'Ledger integrity']
  },
  {
    id: 'rf6',
    step: '06',
    title: 'Mission / Reporting Delivery',
    summary: 'Mission API composition and reporting compilers expose operator actions, AARs, and KPI exports.',
    input: 'Incident timelines + workflow state',
    output: 'Mission read models + report artifacts',
    sla: 'UI p95 < 120ms',
    controls: ['RBAC rendering', 'Compiler reconciliation checks']
  }
]

export const workstreamMatrix = [
  {
    phase: 'Runtime Foundation',
    milestoneId: 'PH1',
    window: 'Weeks 1-2',
    ownerSplit: ownerSplitFor('PH1'),
    plannedHours: plannedHoursFor('PH1'),
    phaseBuffer: phaseBufferFor('PH1'),
    objective: 'Stand up the composition root, security chain, relational substrate, and shell bootstrap before any live intake begins.',
    systems: ['Spring Composition Root', 'Security Chain', 'Migration Flywheel'],
    deliverables: [
      'Bootable Spring runtime with tenant boundary wiring.',
      'Repeatable schema migration path and canonical repository contracts.',
      'Android and web shell bootstrap ready for later workflow modules.'
    ],
    definitionOfDone: [
      'The runtime, schema, and shell can be exercised end to end in non-production profiles.',
      'The technical baseline is ready for intake and mediator work.'
    ],
    exit: 'Bootable runtime foundation with schema and shell bootstrap.'
  },
  {
    phase: 'Intake + State Propagation',
    milestoneId: 'PH2',
    window: 'Weeks 3-5',
    ownerSplit: ownerSplitFor('PH2'),
    plannedHours: plannedHoursFor('PH2'),
    phaseBuffer: phaseBufferFor('PH2'),
    objective: 'Accept edge and partner traffic through adapters, relay it through the mediator spine, and keep hot state current in the cache.',
    systems: ['Bluetooth Adapter', 'Ingress ACL', 'Mediator + Cache'],
    deliverables: [
      'Bluetooth intake and ingress ACL contracts.',
      'Transactional outbox relay and replay controls.',
      'Forward cache plus normalized context envelopes.'
    ],
    definitionOfDone: [
      'External feeds enter the platform only through adapter boundaries.',
      'Hot read state can be rebuilt from durable and mediated state.'
    ],
    exit: 'Operational intake path with mediator, cache, and context resolver.'
  },
  {
    phase: 'Decision Core',
    milestoneId: 'PH3',
    window: 'Weeks 6-7',
    ownerSplit: ownerSplitFor('PH3'),
    plannedHours: plannedHoursFor('PH3'),
    phaseBuffer: phaseBufferFor('PH3'),
    objective: 'Lock deterministic policy evaluation, incident mediation, and scoring before operational slices begin consuming them.',
    systems: ['Alert Flywheel', 'Incident Mediator', 'Scoring Engine'],
    deliverables: [
      'Alert flywheel outputs with policy-version traces.',
      'Incident timelines and case transitions built from mediated events.',
      'Explainable recommendation payloads plus override audit capture.'
    ],
    definitionOfDone: [
      'The same inputs always yield the same alert and score results under a fixed policy version.',
      'An operator can trace a recommendation back to its underlying signals and rules.'
    ],
    exit: 'Deterministic decision core with auditable timelines and scores.'
  },
  {
    phase: 'Operational Vertical Slices',
    milestoneId: 'PH4',
    window: 'Weeks 8-11',
    ownerSplit: ownerSplitFor('PH4'),
    plannedHours: plannedHoursFor('PH4'),
    phaseBuffer: phaseBufferFor('PH4'),
    objective: 'Ship the custody, cargo, mission-composition, and reporting modules as concrete vertical slices on top of the shared core.',
    systems: ['Custody Ledger', 'Cargo Updater', 'Mission + Reporting'],
    deliverables: [
      'Custody ledger and useful-life heuristic outputs.',
      'Cargo reconciliation plus exception-queue handling.',
      'Mission API composition and AAR/KPI compiler outputs.'
    ],
    definitionOfDone: [
      'Each vertical slice depends on shared module contracts rather than its own storage shortcuts.',
      'Reporting and mission read models reconcile with custody, cargo, and incident state.'
    ],
    exit: 'Operational vertical slices running end to end on the shared runtime.'
  },
  {
    phase: 'Control Plane',
    milestoneId: 'PH5',
    window: 'Weeks 12-12',
    ownerSplit: ownerSplitFor('PH5'),
    plannedHours: plannedHoursFor('PH5'),
    phaseBuffer: phaseBufferFor('PH5'),
    objective: 'Finish with explicit approval workflows, feature controls, sandbox safety, and observability for pilot launch.',
    systems: ['Policy Approval', 'Sandbox Ops', 'OTel + Health'],
    deliverables: [
      'Policy approval and rollback controls.',
      'Sandbox load and reset operations.',
      'OpenTelemetry traces, health checks, and queue diagnostics.'
    ],
    definitionOfDone: [
      'No privileged mutation path bypasses approval and audit capture.',
      'Operations can inspect health, traces, and sandbox state before launch.'
    ],
    exit: 'Control plane ready for safe demo and pilot operation.'
  }
]

export const architectureControls = [
  {
    title: 'Security',
    items: [
      'OIDC identity with tenant-scoped claims and Spring Security enforcement.',
      'Least-privilege service boundaries around adapters, workflows, and control-plane actions.',
      'Immutable audit trail for approvals, overrides, and workflow mutations.'
    ]
  },
  {
    title: 'Reliability',
    items: [
      'Transactional outbox relay and idempotent replay controls.',
      'Forward cache rebuild path from durable truth.',
      'Dead-letter and replay tooling for mediator recovery.'
    ]
  },
  {
    title: 'Operations',
    items: [
      'Distributed traces from BLE intake through report compilation.',
      'Health dashboards for cache, replay, queue, and sandbox state.',
      'Alerting mapped to control-plane approval and pilot support workflows.'
    ]
  }
]

export const architectureDecisions = [
  'Approve a Spring Boot modular monolith as the primary backend baseline.',
  'Keep Redis as a forward cache only and PostgreSQL as the durable source of truth.',
  'Confirm named owners for adapter, mediator, compiler, and control-plane modules.'
]
