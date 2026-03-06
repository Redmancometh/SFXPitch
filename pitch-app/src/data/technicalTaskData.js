import { moduleBlueprint } from './moduleBlueprintData.js'

export const buildMilestones = [
  {
    id: 'PH1',
    title: 'Runtime Foundation',
    window: 'Weeks 1-2',
    focus:
      'Stand up the Spring composition root, security chain, relational schema, and shell bootstrap before any live edge traffic is accepted.',
    gate: 'Runtime Foundation Review'
  },
  {
    id: 'PH2',
    title: 'Intake + State Propagation',
    window: 'Weeks 3-5',
    focus:
      'Land Bluetooth intake, telemetry ingress, the mediator spine, the forward cache, and context enrichment.',
    gate: 'Intake + State Sign-Off'
  },
  {
    id: 'PH3',
    title: 'Decision Core',
    window: 'Weeks 6-7',
    focus:
      'Turn mediated state into deterministic alerts, incident timelines, and explainable recommendation outputs.',
    gate: 'Decision Core Readiness'
  },
  {
    id: 'PH4',
    title: 'Operational Vertical Slices',
    window: 'Weeks 8-11',
    focus:
      'Ship the custody, cargo, mission-composition, and reporting slices that sit on top of the core runtime.',
    gate: 'Vertical Slice Readiness'
  },
  {
    id: 'PH5',
    title: 'Control Plane',
    window: 'Weeks 12-12',
    focus:
      'Close with policy approvals, observability, feature controls, and sandbox operations for safe pilot launch.',
    gate: 'Control Plane Go/No-Go'
  }
]

export const phaseSystems = [
  {
    id: 'SYS01',
    milestoneId: 'PH1',
    name: 'Spring Boot Runtime',
    summary: 'Bootstraps the composition root, actuator surface, profile binding, and backend exception policy.',
    owner: 'Dev A'
  },
  {
    id: 'SYS02',
    milestoneId: 'PH1',
    name: 'Identity / Tenant Boundary',
    summary: 'Defines authentication, RBAC, tenant scoping, and actor audit identity.',
    owner: 'Dev A'
  },
  {
    id: 'SYS03',
    milestoneId: 'PH1',
    name: 'Relational Storage',
    summary: 'Establishes PostgreSQL schema, migration flywheel, and repository boundaries.',
    owner: 'Dev B'
  },
  {
    id: 'SYS04',
    milestoneId: 'PH1',
    name: 'Operator Experience Shell + Realtime Gateway',
    summary: 'Provides the Android and web shell surfaces used by later workflow modules.',
    owner: 'Dev B'
  },
  {
    id: 'SYS05',
    milestoneId: 'PH2',
    name: 'Bluetooth Edge Intake',
    summary: 'Handles BLE session state, packet decoding, and store-and-forward uplink staging.',
    owner: 'Dev B'
  },
  {
    id: 'SYS06',
    milestoneId: 'PH2',
    name: 'Telemetry Ingress Gateway',
    summary: 'Normalizes external payloads into signed ingress commands through an anti-corruption layer.',
    owner: 'Dev A'
  },
  {
    id: 'SYS07',
    milestoneId: 'PH2',
    name: 'Mediator Spine + Forward Cache',
    summary: 'Moves validated traffic through an outbox relay and keeps hot read models in Redis.',
    owner: 'Dev A + Dev B'
  },
  {
    id: 'SYS08',
    milestoneId: 'PH2',
    name: 'Context Resolver ACL',
    summary: 'Resolves geo, route, and weather context with provider fallbacks and normalized envelopes.',
    owner: 'Dev A + Dev B'
  },
  {
    id: 'SYS09',
    milestoneId: 'PH3',
    name: 'Alert Policy Flywheel',
    summary: 'Evaluates threshold and anomaly rules continuously against hot state and mediated events.',
    owner: 'Dev A + Dev B'
  },
  {
    id: 'SYS10',
    milestoneId: 'PH3',
    name: 'Incident Mediator',
    summary: 'Correlates signals into one case timeline and maintains lifecycle state transitions.',
    owner: 'Dev A'
  },
  {
    id: 'SYS11',
    milestoneId: 'PH3',
    name: 'Scoring + Explanation Engine',
    summary: 'Produces deterministic recommendations with visible weights, factors, and override journaling.',
    owner: 'Dev B'
  },
  {
    id: 'SYS12',
    milestoneId: 'PH4',
    name: 'Armory Custody Ledger',
    summary: 'Tracks checkout, returns, ammo state, movement orientation, and useful-life inputs.',
    owner: 'Dev A'
  },
  {
    id: 'SYS13',
    milestoneId: 'PH4',
    name: 'Cargo Transit Updater',
    summary: 'Reconciles shipment partner updates into cargo state changes and exception cases.',
    owner: 'Dev B'
  },
  {
    id: 'SYS14',
    milestoneId: 'PH4',
    name: 'Mission Facade + Read Models',
    summary: 'Builds commander-facing and operator-facing read models from shared runtime data.',
    owner: 'Dev A'
  },
  {
    id: 'SYS15',
    milestoneId: 'PH4',
    name: 'Reporting Compiler',
    summary: 'Compiles AAR drafts, KPI rollups, and executive exports from workflow outputs.',
    owner: 'Dev B'
  },
  {
    id: 'SYS16',
    milestoneId: 'PH5',
    name: 'Control Plane + Observability',
    summary: 'Provides approvals, feature controls, telemetry traces, health inspection, and sandbox operations.',
    owner: 'Dev A + Dev B'
  }
]

const moduleLookup = Object.fromEntries(moduleBlueprint.map((module) => [module.id, module]))

const milestoneCardDefinitions = [
  {
    id: 'T01',
    title: 'Primary Backend Composition Root',
    milestoneId: 'PH1',
    owner: 'Dev A',
    durationDays: 5,
    priority: 'P0',
    pattern: 'composition root + exception translator',
    moduleIds: ['M01'],
    objective:
      'Stand up the primary Spring runtime and composition root so every later backend module plugs into one stable process.',
    checklist: [
      'Stand up the Spring Boot composition root and profile-aware configuration.',
      'Create the global exception translator and actuator-backed health surface.',
      'Register the internal service ports that later modules will plug into.'
    ],
    definitionOfDone: [
      'The backend boots in local, demo, and pilot profiles.',
      'Every downstream module can register through one composition root.',
      'Health and readiness endpoints expose runtime state without leaking secrets.'
    ]
  },
  {
    id: 'T02',
    title: 'Persistence Substrate + Migration Flywheel',
    milestoneId: 'PH1',
    owner: 'Dev B',
    durationDays: 5,
    priority: 'P0',
    pattern: 'repository + schema migration flywheel',
    moduleIds: ['M03'],
    objective:
      'Lock the relational substrate early so ingest, workflow, and reporting code all target one canonical storage model.',
    checklist: [
      'Create the initial PostgreSQL schema for assets, events, policies, and audit rows.',
      'Install the Flyway migration flywheel and seed-data path.',
      'Publish repository contracts for canonical identifiers and read-model access.'
    ],
    definitionOfDone: [
      'Schema migrations are deterministic and replayable across environments.',
      'Canonical identifiers are stable across assets, incidents, and shipment records.',
      'Repository boundaries exist before workflow modules begin writing data.'
    ]
  },
  {
    id: 'T03',
    title: 'Identity / Tenant Security Gateway',
    milestoneId: 'PH1',
    owner: 'Dev A',
    durationDays: 5,
    priority: 'P0',
    pattern: 'security gateway + tenant boundary + policy enforcement point',
    moduleIds: ['M02'],
    objective:
      'Enforce authentication, tenant scoping, and RBAC only after the persistence substrate exists so policy and audit boundaries are durable from day one.',
    checklist: [
      'Install the OIDC-backed security gateway and refresh flow.',
      'Apply organization-aware RBAC checks and authorization annotations.',
      'Persist actor and tenant identifiers for privileged audit paths.'
    ],
    definitionOfDone: [
      'Unauthorized routes fail before business handlers execute.',
      'Every persona resolves to one tenant-scoped access envelope.',
      'Audit records show actor, tenant, and policy version for sensitive actions.'
    ]
  },
  {
    id: 'T04',
    title: 'Edge Shell Bootstrap + Realtime Gateway',
    milestoneId: 'PH1',
    owner: 'Dev B',
    durationDays: 4,
    priority: 'P1',
    pattern: 'shell app + realtime gateway + offline queue',
    moduleIds: ['M04'],
    objective:
      'Create the Android and web shell surfaces that later workflow modules can snap into without rebuilding session bootstrap or realtime wiring.',
    checklist: [
      'Build the Android shell with global navigation and session bootstrap.',
      'Stand up the web console shell for admin and reporting views.',
      'Wire the reconnect-safe SSE client and local command bus placeholders.'
    ],
    definitionOfDone: [
      'A user can authenticate and land in the shell without dead ends.',
      'Realtime reconnect works after transient network loss.',
      'Field and web shells consume the same authenticated session contract.'
    ]
  },
  {
    id: 'T05',
    title: 'Bluetooth Receiver Adapter + Store-and-Forward Inbox',
    milestoneId: 'PH2',
    owner: 'Dev B',
    durationDays: 5,
    priority: 'P0',
    pattern: 'adapter + store-and-forward',
    moduleIds: ['M05'],
    objective:
      'Turn Bluetooth device traffic into decoded, uplink-ready packets while preserving a clean edge-session boundary.',
    checklist: [
      'Implement the BLE session manager and reconnect policy.',
      'Decode telemetry, shock, and status packets into normalized edge frames.',
      'Persist staged uplinks for later server delivery when the network is unavailable.'
    ],
    definitionOfDone: [
      'Known devices reconnect without manual repair steps.',
      'Supported frame types decode into deterministic edge payloads.',
      'Offline packets survive process restarts until delivered upstream.'
    ]
  },
  {
    id: 'T06',
    title: 'Telemetry Ingress Gateway + Anti-Corruption Layer',
    milestoneId: 'PH2',
    owner: 'Dev A',
    durationDays: 6,
    priority: 'P0',
    pattern: 'gateway + anti-corruption layer + contract validator',
    moduleIds: ['M06'],
    objective:
      'Normalize edge and partner feeds into one signed ingress command model before domain state is touched.',
    checklist: [
      'Create telemetry, check-in, and shipment ingress endpoints.',
      'Add source verification and signature validation filters.',
      'Quarantine malformed payloads before they hit domain workflows.'
    ],
    definitionOfDone: [
      'Every admitted ingress command has a verified source.',
      'Malformed or unsupported payloads fail before domain handlers execute.',
      'Edge and partner feeds resolve into one canonical ingress shape.'
    ]
  },
  {
    id: 'T07',
    title: 'Event Mediator + Transactional Outbox Relay',
    milestoneId: 'PH2',
    owner: 'Dev A',
    durationDays: 6,
    priority: 'P0',
    pattern: 'mediator + transactional outbox',
    moduleIds: ['M07'],
    objective:
      'Move validated ingress commands through one durable mediation spine so downstream logic never consumes raw edge traffic directly.',
    checklist: [
      'Install the transactional outbox schema and relay worker.',
      'Add retry, dead-letter, and replay controls for mediated events.',
      'Attach raw archive references for later audit and rebuild paths.'
    ],
    definitionOfDone: [
      'Mediated events can be replayed without duplication.',
      'Failed relay attempts are visible and recoverable.',
      'Downstream modules subscribe to mediated events rather than raw ingress commands.'
    ]
  },
  {
    id: 'T08',
    title: 'Forward Cache + Read-Model Projector',
    milestoneId: 'PH2',
    owner: 'Dev B',
    durationDays: 5,
    priority: 'P1',
    pattern: 'forward cache + read-model projector + cache invalidator',
    moduleIds: ['M08'],
    objective:
      'Protect operator read paths with a Redis-backed forward cache that is warmed and invalidated from mediated events.',
    checklist: [
      'Create Redis namespaces for active incidents, assets, and route snapshots.',
      'Build the projection warmer that feeds hot read models from mediated events.',
      'Define TTL and invalidation rules for stale-state protection.'
    ],
    definitionOfDone: [
      'Hot-path reads resolve from cache with freshness indicators.',
      'The cache can be rebuilt from durable state after loss.',
      'Invalidation prevents stale incident and asset data from surviving silently.'
    ]
  },
  {
    id: 'T09',
    title: 'Context Resolver ACL + Provider Fallback',
    milestoneId: 'PH2',
    owner: 'Dev A + Dev B',
    durationDays: 3,
    priority: 'P1',
    pattern: 'anti-corruption layer + context enricher + provider fallback',
    moduleIds: ['M09'],
    objective:
      'Normalize geo, route, elevation, and weather providers into one reusable context envelope for later policy and scoring logic.',
    checklist: [
      'Build provider adapters for Mapbox and weather services.',
      'Define the normalized context envelope shared with decision modules.',
      'Install provider fallback and rate-limit handling for degraded conditions.'
    ],
    definitionOfDone: [
      'Context outputs are normalized before entering policy evaluation.',
      'Provider failures degrade cleanly without blocking the core data plane.',
      'Context results are reproducible in fixed integration tests.'
    ]
  },
  {
    id: 'T10',
    title: 'Alert Policy Flywheel',
    milestoneId: 'PH3',
    owner: 'Dev A + Dev B',
    durationDays: 3,
    priority: 'P0',
    pattern: 'flywheel + policy engine',
    moduleIds: ['M10'],
    objective:
      'Convert hot state and mediated events into deterministic alerts through a continuously running policy flywheel.',
    checklist: [
      'Implement threshold, cadence, wear, and anomaly rule evaluation.',
      'Attach policy-version metadata and execution traces to each alert.',
      'Publish alert events into the mediated runtime for later case correlation.'
    ],
    definitionOfDone: [
      'The same inputs under the same policy version always emit the same alert.',
      'Every alert includes the facts and rule path that produced it.',
      'Policy edits do not require a backend redeploy.'
    ]
  },
  {
    id: 'T11',
    title: 'Incident Mediator + Timeline Projector',
    milestoneId: 'PH3',
    owner: 'Dev A',
    durationDays: 7,
    priority: 'P0',
    pattern: 'mediator + timeline projector + case state machine',
    moduleIds: ['M11'],
    objective:
      'Fuse alerts, notes, sentiment check-ins, and custody updates into one auditable case timeline with lifecycle transitions.',
    checklist: [
      'Implement correlation and merge rules for case creation.',
      'Project ordered incident timelines from mediated events.',
      'Install audited case status transitions and note handling.'
    ],
    definitionOfDone: [
      'Operators can reconstruct one incident from one timeline without external tooling.',
      'Case merges and splits remain deterministic and auditable.',
      'Timeline projections can be rebuilt from mediated events.'
    ]
  },
  {
    id: 'T12',
    title: 'Scoring Engine + Explanation Builder',
    milestoneId: 'PH3',
    owner: 'Dev B',
    durationDays: 5,
    priority: 'P0',
    pattern: 'scoring engine + explanation builder',
    moduleIds: ['M12'],
    objective:
      'Generate next-action recommendations that are deterministic, weighted, and reviewable rather than opaque.',
    checklist: [
      'Implement weighted scoring and factor normalization.',
      'Build the explanation payload that cites contributing signals and weights.',
      'Add override journaling so human decisions remain traceable.'
    ],
    definitionOfDone: [
      'Recommendations expose factors and weights, not just a verdict.',
      'Human overrides preserve both the original score and the rationale.',
      'A fixed policy version always produces the same recommendation output.'
    ]
  },
  {
    id: 'T13',
    title: 'Custody Ledger + Useful-Life Heuristic',
    milestoneId: 'PH4',
    owner: 'Dev A',
    durationDays: 7,
    priority: 'P0',
    pattern: 'ledger + heuristic calculator',
    moduleIds: ['M13'],
    objective:
      'Implement the durable law-enforcement custody ledger and the deterministic useful-life input path it depends on.',
    checklist: [
      'Create checkout and return command handlers for custody actions.',
      'Persist movement orientation, ammo state, and maintenance entries in one ledger.',
      'Attach the useful-life heuristic inputs and audit trail to the ledger state.'
    ],
    definitionOfDone: [
      'Each weapon exposes current holder, last known position, and round-count state.',
      'Custody writes are auditable and replayable into read models.',
      'Useful-life estimates cite the underlying telemetry and maintenance inputs.'
    ]
  },
  {
    id: 'T14',
    title: 'Cargo Transit Reconciler + Exception Queue',
    milestoneId: 'PH4',
    owner: 'Dev B',
    durationDays: 7,
    priority: 'P0',
    pattern: 'reconciler + poller + exception queue',
    moduleIds: ['M14'],
    objective:
      'Turn partner shipment updates into a reliable cargo state machine with explicit exception handling for loss, theft, and delay.',
    checklist: [
      'Build the shipment poller and partner feed parsers.',
      'Reconcile partner updates into transport-mode and checkpoint state changes.',
      'Install the exception queue used for delay, theft, and discrepancy handling.'
    ],
    definitionOfDone: [
      'Shipment timelines can be rebuilt from partner updates end to end.',
      'Transport-mode changes and missing checkpoints become explicit state transitions.',
      'Exception cases can be assigned, tracked, and resolved without editing raw event history.'
    ]
  },
  {
    id: 'T15',
    title: 'Mission Facade + Read-Model Assembler',
    milestoneId: 'PH4',
    owner: 'Dev A',
    durationDays: 9,
    priority: 'P0',
    pattern: 'facade + API composition + read model assembler',
    moduleIds: ['M15'],
    objective:
      'Assemble field-facing and commander-facing read models from the core runtime instead of letting clients stitch raw tables together.',
    checklist: [
      'Compose dashboard DTOs for command, readiness, and support views.',
      'Expose fresh-read markers and missing-context indicators in the composed contracts.',
      'Publish the read-model facade used by Android and web clients.'
    ],
    definitionOfDone: [
      'Mission surfaces are driven by one composed contract per view.',
      'Read models expose freshness metadata and error-state fallbacks.',
      'Clients do not perform direct cross-table composition on their own.'
    ]
  },
  {
    id: 'T16',
    title: 'AAR Compiler + KPI Rollup Pipeline',
    milestoneId: 'PH4',
    owner: 'Dev B',
    durationDays: 8,
    priority: 'P0',
    pattern: 'compiler + batch projector + template renderer',
    moduleIds: ['M16'],
    objective:
      'Compile workflow outputs into AAR drafts, KPI rollups, and executive exports with reproducible batch-style logic.',
    checklist: [
      'Build the AAR compiler fed by incident timelines and approvals.',
      'Install KPI rollup jobs for custody, cargo, and mission outcome metrics.',
      'Render PDF and CSV exports from stored compiler inputs.'
    ],
    definitionOfDone: [
      'A closed incident can be compiled into an AAR draft without manual copy-and-paste.',
      'Headline KPIs reconcile back to custody, cargo, and incident source data.',
      'Approved exports are reproducible from persisted compiler inputs.'
    ]
  },
  {
    id: 'T17',
    title: 'Control Plane + Observability Hub',
    milestoneId: 'PH5',
    owner: 'Dev A + Dev B',
    durationDays: 2.5,
    priority: 'P0',
    pattern: 'control plane + observability hub + approval workflow',
    moduleIds: ['M17'],
    objective:
      'Finish the pilot with policy approvals, rollback, observability, feature controls, and sandbox operations in one explicit control plane.',
    checklist: [
      'Install policy approval, versioning, and rollback controls.',
      'Wire OpenTelemetry traces, health checks, and queue diagnostics into one ops surface.',
      'Expose sandbox-load and sandbox-reset actions that do not mutate pilot data.'
    ],
    definitionOfDone: [
      'No policy mutation bypasses approval and audit capture.',
      'Operational health can be inspected before a demo or pilot run.',
      'Sandbox resets do not touch pilot data or historical audit records.'
    ]
  }
]

const moduleToCardId = Object.fromEntries(
  milestoneCardDefinitions.flatMap((card) =>
    card.moduleIds.map((moduleId) => [moduleId, card.id])
  )
)
const cardLookup = Object.fromEntries(
  milestoneCardDefinitions.map((card) => [
    card.id,
    {
      ...card,
      plannedHours: card.moduleIds.reduce(
        (total, moduleId) => total + (moduleLookup[moduleId]?.hours ?? 0),
        0
      )
    }
  ])
)

const orderedMilestoneCards = []
const visitingCards = new Set()
const resolvedCards = new Set()

const visitCard = (cardId) => {
  if (resolvedCards.has(cardId)) {
    return
  }

  if (visitingCards.has(cardId)) {
    throw new Error(
      `Task pack dependency cycle detected at ${cardId}`
    )
  }

  const card = cardLookup[cardId]

  if (!card) {
    throw new Error(
      `Unknown task pack dependency: ${cardId}`
    )
  }

  visitingCards.add(cardId)

  const dependencyCardIds = [
    ...new Set(
      card.moduleIds.flatMap((moduleId) =>
        (moduleLookup[moduleId]?.dependsOn ?? [])
          .map((dependencyId) => moduleToCardId[dependencyId])
          .filter((dependencyCardId) => dependencyCardId && dependencyCardId !== cardId)
      )
    )
  ]

  dependencyCardIds.forEach(visitCard)
  visitingCards.delete(cardId)
  resolvedCards.add(cardId)
  orderedMilestoneCards.push(card)
}

milestoneCardDefinitions.forEach((card) => visitCard(card.id))

export const milestoneCards = orderedMilestoneCards

export const ganttConfig = {
  workDays: 60,
  workHoursPerDayPerDev: 8,
  devCount: 2
}

const ganttItemDefinitions = [
  { id: 'G01', cardId: 'T01', startDay: 1, allocation: 1 },
  { id: 'G02', cardId: 'T02', startDay: 1, allocation: 1 },
  { id: 'G03', cardId: 'T03', startDay: 6, allocation: 1 },
  { id: 'G04', cardId: 'T04', startDay: 6, allocation: 1 },
  { id: 'G05', cardId: 'T05', startDay: 11, allocation: 1 },
  { id: 'G06', cardId: 'T06', startDay: 11, allocation: 1 },
  { id: 'G07', cardId: 'T07', startDay: 17, allocation: 1 },
  { id: 'G08', cardId: 'T08', startDay: 16, allocation: 1 },
  { id: 'G09', cardId: 'T09', startDay: 21, allocation: 2 },
  { id: 'G10', cardId: 'T10', startDay: 26, allocation: 2 },
  { id: 'G11', cardId: 'T11', startDay: 29, allocation: 1 },
  { id: 'G12', cardId: 'T12', startDay: 29, allocation: 1 },
  { id: 'G13', cardId: 'T13', startDay: 36, allocation: 1 },
  { id: 'G14', cardId: 'T14', startDay: 36, allocation: 1 },
  { id: 'G15', cardId: 'T15', startDay: 43, allocation: 1 },
  { id: 'G16', cardId: 'T16', startDay: 43, allocation: 1 },
  { id: 'G17', cardId: 'T17', startDay: 56, allocation: 2 }
]

export const ganttItems = ganttItemDefinitions.map((item) => {
  const card = cardLookup[item.cardId]

  if (!card) {
    throw new Error(
      `Unknown gantt task pack: ${item.cardId}`
    )
  }

  return {
    id: item.id,
    task: card.title,
    owner: card.owner,
    milestoneId: card.milestoneId,
    startDay: item.startDay,
    durationDays: card.durationDays,
    allocation: item.allocation
  }
})

export const releaseGates = [
  {
    id: 'runtime-foundation',
    milestoneId: 'PH1',
    label: 'Runtime Foundation',
    checkpoint: 'End of Week 2',
    readiness: 63,
    accent: '#b17042',
    objective:
      'Prove the composition root, tenant boundary, relational substrate, and shell bootstrap before edge integrations begin.',
    entryCriteria: [
      { name: 'Module taxonomy and build order approved', done: true },
      { name: 'Environment profile strategy defined', done: true },
      { name: 'Security boundary assumptions reviewed', done: false }
    ],
    exitCriteria: [
      { name: 'Spring runtime boots in all target profiles', done: true },
      { name: 'Baseline schema migrations execute cleanly', done: false },
      { name: 'Shell surfaces authenticate against the runtime', done: true }
    ],
    qualityVectors: [
      { label: 'Module Completeness', score: 58 },
      { label: 'Stability', score: 51 },
      { label: 'Security', score: 55 },
      { label: 'Operational Readiness', score: 46 }
    ]
  },
  {
    id: 'intake-state',
    milestoneId: 'PH2',
    label: 'Intake + State Propagation',
    checkpoint: 'End of Week 5',
    readiness: 71,
    accent: '#d49341',
    objective:
      'Validate that edge inputs become mediated, cacheable, and context-enriched state without bypassing adapter boundaries.',
    entryCriteria: [
      { name: 'Runtime foundation checklist signed', done: false },
      { name: 'Schema contracts for edge and shipment payloads approved', done: true },
      { name: 'Cache invalidation strategy drafted', done: true }
    ],
    exitCriteria: [
      { name: 'Bluetooth intake and ingress adapters operational', done: true },
      { name: 'Mediator spine and replay controls functioning', done: true },
      { name: 'Hot read cache and context resolver triaged for defects', done: false }
    ],
    qualityVectors: [
      { label: 'Module Completeness', score: 73 },
      { label: 'Stability', score: 65 },
      { label: 'Security', score: 69 },
      { label: 'Operational Readiness', score: 62 }
    ]
  },
  {
    id: 'decision-core',
    milestoneId: 'PH3',
    label: 'Decision Core',
    checkpoint: 'End of Week 7',
    readiness: 74,
    accent: '#e55c5e',
    objective:
      'Confirm deterministic alerting, incident mediation, and explainable scoring before vertical workflows begin consuming them.',
    entryCriteria: [
      { name: 'Ingress, cache, and context modules validated', done: true },
      { name: 'Policy versioning model locked', done: true },
      { name: 'Case lifecycle vocabulary reviewed', done: true },
      { name: 'Override audit assumptions reviewed', done: false }
    ],
    exitCriteria: [
      { name: 'Alert flywheel produces deterministic outputs', done: true },
      { name: 'Incident timelines rebuild from mediated events', done: false },
      { name: 'Recommendation explanations are reviewable', done: true }
    ],
    qualityVectors: [
      { label: 'Module Completeness', score: 83 },
      { label: 'Stability', score: 66 },
      { label: 'Security', score: 68 },
      { label: 'Operational Readiness', score: 61 }
    ]
  },
  {
    id: 'vertical-slices',
    milestoneId: 'PH4',
    label: 'Operational Vertical Slices',
    checkpoint: 'End of Week 11',
    readiness: 86,
    accent: '#ca0303',
    objective:
      'Demonstrate that custody, cargo, mission composition, and reporting modules all run on top of the same runtime and data plane.',
    entryCriteria: [
      { name: 'Decision core exit criteria met', done: false },
      { name: 'Vertical-slice module ownership assigned', done: true },
      { name: 'Reporting templates and export policy approved', done: true },
      { name: 'Exception-handling playbooks drafted', done: true }
    ],
    exitCriteria: [
      { name: 'Custody and cargo slices execute end to end', done: true },
      { name: 'Mission read models and reports reconcile to source data', done: false },
      { name: 'Vertical-slice KPI pack is operational', done: true }
    ],
    qualityVectors: [
      { label: 'Module Completeness', score: 93 },
      { label: 'Stability', score: 84 },
      { label: 'Security', score: 81 },
      { label: 'Operational Readiness', score: 87 }
    ]
  },
  {
    id: 'control-plane',
    milestoneId: 'PH5',
    label: 'Control Plane',
    checkpoint: 'End of Week 12',
    readiness: 94,
    accent: '#4b916d',
    objective:
      'Finish pilot readiness with approvals, observability, feature controls, and sandbox operations that keep launch safe.',
    entryCriteria: [
      { name: 'Vertical-slice exit criteria met', done: false },
      { name: 'OpenTelemetry instrumentation baseline complete', done: true },
      { name: 'Sandbox isolation model reviewed', done: true },
      { name: 'Rollback governance approved', done: true }
    ],
    exitCriteria: [
      { name: 'Policy approvals and rollback path recorded', done: true },
      { name: 'Health and trace dashboards are live', done: true },
      { name: 'Sandbox reset runbook scheduled', done: true }
    ],
    qualityVectors: [
      { label: 'Module Completeness', score: 97 },
      { label: 'Stability', score: 92 },
      { label: 'Security', score: 92 },
      { label: 'Operational Readiness', score: 95 }
    ]
  }
]
