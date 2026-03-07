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
  { label: 'Client Surfaces', value: '2' },
  { label: 'Runtime Services', value: '9' },
  { label: 'Primary Backend', value: '1 Spring Boot application' }
]

export const architectureLayers = [
  {
    id: 'L1',
    layer: 'User Surfaces',
    purpose: 'The field app and web console are the two user-facing entry points into HLDA.',
    components: ['Web console', 'Field mobile app', 'Realtime event client']
  },
  {
    id: 'L2',
    layer: 'Ingress Services',
    purpose: 'Bluetooth capture and telemetry ingress accept external input and normalize it before the backend touches it.',
    components: ['Bluetooth processing service', 'Telemetry ingress service', 'Payload validation']
  },
  {
    id: 'L3',
    layer: 'Core Backend Services',
    purpose: 'The Spring Boot backend owns authentication, workflows, orchestration, and the APIs consumed by the clients.',
    components: ['Primary backend service', 'Decision service', 'Cargo updater']
  },
  {
    id: 'L4',
    layer: 'Data Services',
    purpose: 'Relational storage and the forward cache support durable records and fast operational reads.',
    components: ['Relational storage service', 'Forward cache service', 'Artifact storage']
  },
  {
    id: 'L5',
    layer: 'Admin + Delivery Services',
    purpose: 'Reporting, approvals, health checks, and rollback tooling keep the platform governable.',
    components: ['Reporting compiler service', 'Operations / admin service', 'Observability views']
  }
]

export const architectureFlow = [
  'Bluetooth packets and partner updates are captured by dedicated intake services before they reach the backend.',
  'The telemetry ingress service validates and normalizes those inputs into backend-safe commands.',
  'The primary Spring Boot backend authenticates users, executes workflows, and coordinates downstream services.',
  'Context and decision services enrich operational state and emit alerts or recommendations back to the backend.',
  'The backend persists durable records to the relational storage service and publishes hot reads into the forward cache.',
  'Reporting, web, and mobile surfaces consume the same backend-owned workflow state instead of inventing side paths.'
]

export const architectureMapZones = [
  {
    id: 'field',
    label: 'Field Collection',
    caption: 'Weapon sensors, personnel trackers, and cargo tags emitting Bluetooth telemetry',
    x: 3,
    y: 12,
    width: 22,
    height: 76,
    tone: 'cool'
  },
  {
    id: 'runtime',
    label: 'HLDA Runtime',
    caption: 'Ingress, Spring Boot workflows, decisioning, and operator traffic',
    x: 24,
    y: 8,
    width: 49,
    height: 80,
    tone: 'hot'
  },
  {
    id: 'services',
    label: 'Supporting Services',
    caption: 'Context, reporting, durable storage, and operational controls',
    x: 71,
    y: 8,
    width: 26,
    height: 80,
    tone: 'neutral'
  }
]

export const architectureFieldSources = [
  {
    id: 'device-alpha',
    title: 'Weapon Sensor',
    subtitle: 'Shot Count + Shock + Orientation',
    x: 8,
    y: 24
  },
  {
    id: 'device-bravo',
    title: 'Personnel Tracker',
    subtitle: 'Location + Elevation + Welfare',
    x: 10,
    y: 46
  },
  {
    id: 'device-charlie',
    title: 'Cargo Tag',
    subtitle: 'Chain-of-Custody + Transit Mode',
    x: 8,
    y: 68
  }
]

export const architectureDiagramNodes = [
  {
    id: 'experience',
    title: 'Operator Surfaces',
    subtitle: 'Web Console + Field App',
    x: 55,
    y: 14,
    accent: '#0088cb',
    description:
      'The two user-facing entry points: the field mobile app for collection and action, and the web console for command, oversight, and reporting.',
    responsibilities: [
      'Render authenticated operator and leadership views',
      'Stream live updates and accept workflow commands',
      'Keep the pitch site and the interactive pages tied to the same backend contracts'
    ],
    interfaces: ['React web console', 'Kotlin field app', 'SSE /stream/events'],
    kpi: 'UI interaction p95 < 120ms'
  },
  {
    id: 'edge',
    title: 'Bluetooth Processing Service',
    subtitle: 'Pairing + Packet Decode',
    x: 28,
    y: 46,
    accent: '#6ec3ee',
    description:
      'Receives Bluetooth device traffic (shot count, shock events, piston wear, orientation, location), manages pairing/session state, and stages decoded payloads for uplink.',
    responsibilities: [
      'BLE pairing and reconnect handling for weapon sensors and personnel trackers',
      'Packet decode for activity points: discharge count, shock, wear percentage, GPS, elevation',
      'Offline queueing when network paths are unavailable in austere field conditions'
    ],
    interfaces: ['BLE session manager', 'decoded device packets', 'offline uplink queue'],
    kpi: 'Edge intake p95 < 300ms'
  },
  {
    id: 'ingestion',
    title: 'Telemetry Ingress Service',
    subtitle: 'Normalize + Validate External Input',
    x: 44,
    y: 46,
    accent: '#ed1c24',
    description:
      'Accepts device and partner traffic, validates contracts, and turns external payloads into backend-safe ingress commands.',
    responsibilities: [
      'Payload validation and signature checks',
      'Source verification for device and partner feeds',
      'Canonical ingress command creation'
    ],
    interfaces: ['POST /ingest/telemetry', 'POST /ingest/shipment-event', 'ingress command stream'],
    kpi: 'Validation pass rate > 99%'
  },
  {
    id: 'domain',
    title: 'Primary Backend Service',
    subtitle: 'Spring Boot API + Auth + Workflows',
    x: 58,
    y: 39,
    accent: '#c7181f',
    description:
      'The main Spring Boot application. It owns authentication, authorization, workflow orchestration, APIs, and the internal module composition for the platform.',
    responsibilities: [
      'Authenticate users and enforce role-scoped access',
      'Run incident, custody, mission, and cargo workflows',
      'Expose the APIs and realtime contracts used by the web and field clients'
    ],
    interfaces: ['REST API', 'Spring Security filter chain', 'workflow service ports', 'SSE events'],
    kpi: 'Backend API p95 < 500ms'
  },
  {
    id: 'decision',
    title: 'Decision Service',
    subtitle: 'Alerting + Scoring',
    x: 79,
    y: 20,
    accent: '#ffcb05',
    description:
      'Evaluates alert policy, recommendation scoring, and deterministic decision logic — covering discharge alerts, shock detection, piston wear thresholds, welfare check deadlines, and stolen-weapon flags.',
    responsibilities: [
      'Evaluate alert rules: discharge spikes, 60% piston wear, shock events, missed welfare checks',
      'Score recommendations and build explanations for medevac, maintenance, and escalation',
      'Return deterministic decision outputs to the backend with full audit trace'
    ],
    interfaces: ['alert publication stream', 'recommendation API', 'policy evaluation worker'],
    kpi: 'Alert visibility p95 < 2s'
  },
  {
    id: 'integration',
    title: 'Context Resolver Service',
    subtitle: 'Route + Weather + Support Context',
    x: 79,
    y: 48,
    accent: '#879da9',
    description:
      'Wraps third-party route, weather, elevation, and nearest-support providers behind one normalized service boundary — resolving the same lookups HILDA uses to display nearest aid station and supply point distances.',
    responsibilities: [
      'Resolve route previews, location, elevation, and nearest-support distances',
      'Fetch weather conditions and environmental context with provider fallback',
      'Return normalized context envelopes to the decision path for field and command views'
    ],
    interfaces: ['GET /context/geo', 'GET /context/route-preview', 'context enrichment worker'],
    kpi: 'Context lookup p95 < 800ms'
  },
  {
    id: 'cache',
    title: 'Forward Cache Service',
    subtitle: 'Hot Operational Reads',
    x: 60,
    y: 74,
    accent: '#a5a9a6',
    description:
      'Maintains short-lived hot state for active incidents, assets, and mission reads so operators are not blocked on durable lookups.',
    responsibilities: [
      'Serve hot reads for active operational views',
      'Warm and invalidate cached projections',
      'Rebuild from durable records and event history when needed'
    ],
    interfaces: ['cache namespace', 'projection warmer', 'cache invalidation channel'],
    kpi: 'Hot-read p95 < 150ms'
  },
  {
    id: 'data',
    title: 'Relational Storage Service',
    subtitle: 'Canonical Durable Records',
    x: 79,
    y: 74,
    accent: '#d1d4d1',
    description:
      'Stores the durable operational record for assets, incidents, custody events, shipment state, policy history, and audit evidence.',
    responsibilities: [
      'Persist canonical workflow records',
      'Support rebuilds, replay, and historical reconstruction',
      'Provide stable repository boundaries for backend modules'
    ],
    interfaces: ['repository adapters', 'schema migrations', 'transaction boundaries'],
    kpi: 'Durable query p95 < 1s'
  },
  {
    id: 'reporting',
    title: 'Reporting Compiler Service',
    subtitle: 'AAR + KPI Exports',
    x: 93,
    y: 35,
    accent: '#6ec3ee',
    description:
      'Compiles backend workflow history into after-action reports, KPI summaries, and export-ready artifacts.',
    responsibilities: [
      'Generate AAR payloads from workflow history',
      'Compile leadership reporting views and exports',
      'Publish report artifacts without bypassing backend policy checks'
    ],
    interfaces: ['GET /reports', 'GET /reports/:id/export', 'report artifact writer'],
    kpi: 'Compiled report p95 < 5s'
  },
  {
    id: 'observability',
    title: 'Operations / Admin Service',
    subtitle: 'Approvals + Health + Rollback',
    x: 38,
    y: 74,
    accent: '#ffcb05',
    description:
      'Owns approval flows, release-safe controls, health checks, and observability for the rest of the runtime.',
    responsibilities: [
      'Expose health, trace, and queue visibility',
      'Gate sensitive actions behind approval and audit capture',
      'Support rollback, sandbox reset, and release checks'
    ],
    interfaces: ['health dashboards', 'approval console', 'sandbox controls'],
    kpi: '99.5% platform availability'
  }
]

export const architectureDiagramEdges = [
  { from: 'edge', to: 'ingestion', label: 'Decoded device uplinks' },
  { from: 'ingestion', to: 'domain', label: 'Validated ingress commands' },
  { from: 'experience', to: 'domain', label: 'Operator commands + reads' },
  { from: 'domain', to: 'experience', label: 'Workflow state + events' },
  { from: 'domain', to: 'decision', label: 'State for alerting and scoring' },
  { from: 'integration', to: 'decision', label: 'Context envelopes' },
  { from: 'decision', to: 'domain', label: 'Alerts + recommendations' },
  { from: 'domain', to: 'cache', label: 'Hot projection updates' },
  { from: 'cache', to: 'domain', label: 'Low-latency reads' },
  { from: 'domain', to: 'data', label: 'Canonical writes' },
  { from: 'data', to: 'domain', label: 'Durable reads + replay' },
  { from: 'domain', to: 'reporting', label: 'Case history + KPI input' },
  { from: 'reporting', to: 'experience', label: 'Reports + exports' },
  { from: 'observability', to: 'domain', label: 'Health + approval controls' },
  { from: 'observability', to: 'ingestion', label: 'Ingress telemetry' },
  { from: 'observability', to: 'reporting', label: 'Delivery monitoring' }
]

export const runtimeFlowStages = [
  {
    id: 'rf1',
    step: '01',
    title: 'Bluetooth / Partner Capture',
    summary: 'Weapon sensors, personnel trackers, and cargo tags stream activity points (shot count, shock, orientation, location) through the field app before the backend sees them.',
    input: 'Device packets + partner feeds',
    output: 'Decoded activity points + feed messages',
    sla: 'p95 < 300ms',
    controls: ['Pairing rules', 'Source verification', 'Offline queueing']
  },
  {
    id: 'rf2',
    step: '02',
    title: 'Telemetry Ingress Service',
    summary: 'Ingress validates those payloads and converts them into canonical backend commands.',
    input: 'Decoded uplinks + feed messages',
    output: 'Validated ingress commands',
    sla: 'Pass rate > 99%',
    controls: ['Contract validator', 'Signature filter', 'Malformed payload quarantine']
  },
  {
    id: 'rf3',
    step: '03',
    title: 'Primary Backend Service',
    summary: 'The Spring Boot backend authenticates the actor, accepts the command, and advances workflow state.',
    input: 'Validated ingress commands + user requests',
    output: 'Workflow mutations + domain events',
    sla: 'API p95 < 500ms',
    controls: ['Spring Security', 'Role enforcement', 'Audit capture']
  },
  {
    id: 'rf4',
    step: '04',
    title: 'Context + Decision Services',
    summary: 'Context lookups (weather, elevation, nearest aid/supply) and deterministic alert/scoring logic enrich the operational picture with actionable intelligence.',
    input: 'Workflow state + external context lookups',
    output: 'Alerts + recommendations + enriched context',
    sla: 'Alert p95 < 2s',
    controls: ['Provider fallback', 'Policy version pinning', 'Explanation traces']
  },
  {
    id: 'rf5',
    step: '05',
    title: 'Storage + Cache Refresh',
    summary: 'Durable records are written once and hot operational reads are refreshed for the active experience.',
    input: 'Workflow mutations + decision output',
    output: 'Canonical records + hot read models',
    sla: 'Read refresh p95 < 150ms',
    controls: ['Transactional writes', 'Projection rebuild', 'Cache invalidation']
  },
  {
    id: 'rf6',
    step: '06',
    title: 'Reporting + Client Delivery',
    summary: 'Clients consume live workflow state while reports and exports are compiled from the same backend-owned history.',
    input: 'Canonical records + hot read models',
    output: 'Operator views + AARs + KPI exports',
    sla: 'Report compile p95 < 5s',
    controls: ['RBAC rendering', 'Compiler reconciliation', 'Export approval checks']
  }
]

export const workstreamMatrix = [
  {
    phase: 'Foundation',
    milestoneId: 'PH1',
    window: 'Weeks 1-2',
    ownerSplit: ownerSplitFor('PH1'),
    plannedHours: plannedHoursFor('PH1'),
    phaseBuffer: phaseBufferFor('PH1'),
    objective: 'Stand up the primary backend, client shells, and durable storage so the rest of the runtime has somewhere correct to plug in.',
    systems: ['Primary Backend Service', 'Operator Surfaces', 'Relational Storage Service'],
    deliverables: [
      'Bootable Spring Boot backend with auth and role enforcement.',
      'Field and web shells wired to one backend session model.',
      'Durable relational schema and repository contracts.'
    ],
    definitionOfDone: [
      'The backend, client shells, and durable storage all operate together in non-production profiles.',
      'No later workflow module needs to invent its own auth or persistence path.'
    ],
    exit: 'Core runtime in place with one backend, two clients, and durable storage.'
  },
  {
    phase: 'Live Data',
    milestoneId: 'PH2',
    window: 'Weeks 3-5',
    ownerSplit: ownerSplitFor('PH2'),
    plannedHours: plannedHoursFor('PH2'),
    phaseBuffer: phaseBufferFor('PH2'),
    objective: 'Bring device and partner traffic in through explicit intake services and make hot operational state available to the backend.',
    systems: ['Bluetooth Processing Service', 'Telemetry Ingress Service', 'Forward Cache Service'],
    deliverables: [
      'Bluetooth capture and reconnect handling.',
      'Ingress validation for device and shipment traffic.',
      'Hot-read cache and rebuild-safe projections.'
    ],
    definitionOfDone: [
      'External traffic only enters through named intake services.',
      'The cache can be rebuilt from durable backend-owned records.'
    ],
    exit: 'Trusted live input path and hot operational reads are in place.'
  },
  {
    phase: 'Decision Support',
    milestoneId: 'PH3',
    window: 'Weeks 6-7',
    ownerSplit: ownerSplitFor('PH3'),
    plannedHours: plannedHoursFor('PH3'),
    phaseBuffer: phaseBufferFor('PH3'),
    objective: 'Lock alerting, correlation, and scoring behind deterministic service boundaries before expanding the workflow surface area.',
    systems: ['Decision Service', 'Context Resolver Service', 'Primary Backend Service'],
    deliverables: [
      'Deterministic alert evaluation.',
      'Normalized route, weather, and support context.',
      'Backend-owned incident correlation and recommendation delivery.'
    ],
    definitionOfDone: [
      'The same input under the same policy version yields the same decision output.',
      'Decision outputs can be traced back to the source state and context.'
    ],
    exit: 'Decision support is explainable, auditable, and service-contained.'
  },
  {
    phase: 'Workflows',
    milestoneId: 'PH4',
    window: 'Weeks 8-11',
    ownerSplit: ownerSplitFor('PH4'),
    plannedHours: plannedHoursFor('PH4'),
    phaseBuffer: phaseBufferFor('PH4'),
    objective: 'Deliver custody, cargo, mission, and reporting behavior on top of the already-running backend and service map.',
    systems: ['Primary Backend Service', 'Reporting Compiler Service', 'Operator Surfaces'],
    deliverables: [
      'Custody and cargo workflows running through the Spring backend.',
      'Mission and command views exposed to the clients.',
      'Compiled reporting outputs from shared workflow history.'
    ],
    definitionOfDone: [
      'Workflow slices share backend contracts instead of inventing side storage paths.',
      'Reporting output reconciles against the same workflow state seen by operators.'
    ],
    exit: 'End-to-end user workflows are available across the pitch and the interactive site.'
  },
  {
    phase: 'Release Readiness',
    milestoneId: 'PH5',
    window: 'Weeks 12-12',
    ownerSplit: ownerSplitFor('PH5'),
    plannedHours: plannedHoursFor('PH5'),
    phaseBuffer: phaseBufferFor('PH5'),
    objective: 'Finish with admin controls, health visibility, and rollback discipline so the runtime is understandable and safe to operate.',
    systems: ['Operations / Admin Service', 'Primary Backend Service', 'Reporting Compiler Service'],
    deliverables: [
      'Approval and rollback controls.',
      'Health, traces, and queue diagnostics.',
      'Release checks for reporting and intake paths.'
    ],
    definitionOfDone: [
      'Privileged changes cannot bypass approval and audit capture.',
      'Operations can inspect backend, intake, cache, and reporting health before release.'
    ],
    exit: 'The platform is understandable, governable, and ready to operate.'
  }
]

export const architectureControls = [
  {
    title: 'Application Security',
    items: [
      'Authentication and RBAC live inside the primary Spring Boot backend instead of being modeled as a separate runtime service.',
      'Sensitive actions carry actor identity, role context, and audit records from the same backend service.',
      'Client surfaces consume one consistent session and authorization model.'
    ]
  },
  {
    title: 'Reliability',
    items: [
      'Ingress stays idempotent and rebuild-safe.',
      'The forward cache is disposable and can be rebuilt from durable records.',
      'Reporting compiles from canonical workflow history rather than screen-level state.'
    ]
  },
  {
    title: 'Operations',
    items: [
      'Health, traces, approvals, and rollback controls are explicit services, not implied process.',
      'Each named service can be monitored independently.',
      'Release checks cover intake, backend, cache, and reporting paths.'
    ]
  }
]

export const architectureDecisions = [
  'The primary backend is one Spring Boot application and it owns authentication, authorization, and workflow orchestration.',
  'Durable records live in a relational storage service; no document database is part of the core build plan.',
  'The forward cache stays read-optimized only and can always be rebuilt from durable records and event history.'
]
