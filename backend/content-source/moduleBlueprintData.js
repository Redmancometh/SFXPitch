export const moduleBlueprintStats = [
  { label: 'Platform Capabilities', value: '17' },
  { label: 'Shared Platform Modules', value: '11' },
  { label: 'Operational Workflow Modules', value: '4' },
  { label: 'Delivery Waves', value: '5' }
]

export const platformBaseline = [
  {
    id: 'PB1',
    title: 'Experience Surfaces',
    summary:
      'Field operators and command staff share one product story: live collection at the edge and a secure web view for leadership.',
    stack: ['Kotlin + Jetpack Compose', 'React + Vite', 'TanStack Query', 'SSE/WebSocket clients']
  },
  {
    id: 'PB2',
    title: 'Primary Runtime',
    summary:
      'A single backend keeps the platform coherent, faster to ship, and easier to govern during demonstrations and rollout.',
    stack: ['Spring Boot 3', 'Java 21', 'Gradle', 'Spring MVC + SSE']
  },
  {
    id: 'PB3',
    title: 'Persistence + Cache',
    summary:
      'Canonical records live in a relational store while the forward cache keeps active missions, incidents, and asset views responsive.',
    stack: ['relational storage engine', 'Flyway', 'forward cache service', 'object storage']
  },
  {
    id: 'PB4',
    title: 'Intake + Integration',
    summary:
      'Device data, shipment updates, and environmental context enter HLDA through governed integration points.',
    stack: ['Android BLE stack', 'Spring ingress adapters', 'Mapbox APIs', 'Weather API + shipment feed parsers']
  },
  {
    id: 'PB5',
    title: 'Decision Core',
    summary:
      'Recommendation logic stays deterministic, explainable, and ready for oversight instead of hiding behind opaque automation.',
    stack: ['Policy tables', 'Timeline projectors', 'Weighted scoring', 'Explanation builders']
  },
  {
    id: 'PB6',
    title: 'Control Plane',
    summary:
      'Approval, audit, and observability keep the platform safe to operate, safe to govern, and ready to expand.',
    stack: ['OpenTelemetry', 'Feature flags', 'Audit tables', 'Sandbox data loader']
  }
]

export const moduleWaves = [
  {
    id: 'W1',
    title: 'Foundation',
    window: 'Weeks 1-2',
    summary: 'Establish the secure platform foundation and entry points needed for the core build.'
  },
  {
    id: 'W2',
    title: 'Live Data',
    window: 'Weeks 3-5',
    summary: 'Bring live device, shipment, and environmental data into one current operating picture.'
  },
  {
    id: 'W3',
    title: 'Decision Support',
    window: 'Weeks 6-7',
    summary: 'Turn that operating picture into alerts, incident timelines, and explainable recommendations.'
  },
  {
    id: 'W4',
    title: 'Workflows',
    window: 'Weeks 8-11',
    summary: 'Deliver the custody, cargo, mission, and reporting workflows that users and leadership will actually rely on.'
  },
  {
    id: 'W5',
    title: 'Release Readiness',
    window: 'Weeks 12-12',
    summary: 'Finish with controls, observability, and operational protections so the platform can be released with confidence.'
  }
]

export const moduleBlueprint = [
  {
    id: 'M01',
    waveId: 'W1',
    title: 'Primary Backend (Spring Boot)',
    category: 'Runtime',
    buildWindow: 'Weeks 1-2',
    hours: 40,
    implementationLane: 'Spring Composition Root',
    architectureNodeId: 'domain',
    function:
      'Host the primary HLDA API runtime, composition root, profile configuration, and actuator surface so every backend module plugs into one stable process.',
    techStack: ['Spring Boot 3', 'Java 21', 'Gradle', 'Spring MVC + SSE'],
    interfaces: ['REST composition root', 'SSE /stream/events', 'GET /actuator/health', 'internal service ports'],
    patterns: ['composition root', 'hexagonal boundary', 'exception translator'],
    proofPoints: [
      'One shared backend keeps the platform coherent instead of stitching together isolated demos.',
      'Operational health and configuration discipline make the platform reliable in front of customers.'
    ],
    outputs: ['bootable backend runtime', 'service registry', 'health surface', 'profile-aware configuration'],
    dependsOn: [],
    deliverables: [
      'Spring Boot application shell with package and module boundaries',
      'profile-aware configuration and secret binding',
      'global exception mapping and actuator exposure'
    ],
    definitionOfDone: [
      'The backend boots cleanly in local, staging, and production profiles.',
      'Every downstream module can register through one composition root.',
      'Health and readiness endpoints expose runtime status without leaking secrets.'
    ]
  },
  {
    id: 'M02',
    waveId: 'W1',
    title: 'Identity and Tenant Boundary Module',
    category: 'Security',
    buildWindow: 'Weeks 1-2',
    hours: 40,
    implementationLane: 'Security Chain',
    architectureNodeId: 'domain',
    function:
      'Enforce authentication, organization scoping, RBAC, and actor auditing at every API and workflow boundary crossing.',
    techStack: ['Spring Security 6', 'OIDC provider', 'JWT claims', 'RBAC policy tables'],
    interfaces: ['POST /auth/session', 'security filter chain', 'GET /me', 'authorization annotations'],
    patterns: ['security gateway', 'tenant boundary', 'policy enforcement point'],
    proofPoints: [
      'Every user sees a role-appropriate experience from the moment they sign in.',
      'Access control and auditability make HLDA credible for real organizations, not just demo accounts.'
    ],
    outputs: ['authenticated principal', 'tenant claims', 'access decisions', 'actor audit identity'],
    dependsOn: ['M01', 'M03'],
    deliverables: [
      'OIDC login and refresh flow',
      'organization-aware RBAC policy checks',
      'actor and tenant identifiers on every privileged action'
    ],
    definitionOfDone: [
      'Unauthorized routes fail before business handlers execute.',
      'Every persona resolves to one tenant-scoped access envelope.',
      'Audit records show actor, tenant, and policy version for sensitive actions.'
    ]
  },
  {
    id: 'M03',
    waveId: 'W1',
    title: 'Relational Long-Term Storage',
    category: 'Data',
    buildWindow: 'Weeks 1-2',
    hours: 40,
    implementationLane: 'Persistence Substrate',
    architectureNodeId: 'data',
    function:
      'Persist canonical assets, incidents, custody events, shipment states, policies, and audit data in one durable relational store.',
    techStack: ['relational storage engine', 'Flyway', 'Spring Data JPA', 'indexed read models'],
    interfaces: ['schema migrations', 'repository ports', 'transaction boundaries', 'read-model SQL views'],
    patterns: ['repository', 'schema migration flywheel', 'transaction boundary'],
    proofPoints: [
      'Every asset, incident, and shipment event has a durable source of truth.',
      'Historical reconstruction is built in for investigations, accountability, and reporting.'
    ],
    outputs: ['canonical rows', 'migration history', 'read-model projections', 'audit evidence'],
    dependsOn: [],
    deliverables: [
      'initial relational schema for assets, events, shipments, and policy tables',
      'migration runner and seed data path',
      'repository contracts for higher-level modules'
    ],
    definitionOfDone: [
      'Schema migrations are repeatable and environment-safe.',
      'Canonical identifiers remain stable across ingestion, workflow, and reporting paths.',
      'Read-model queries can be executed without bypassing repository boundaries.'
    ]
  },
  {
    id: 'M04',
    waveId: 'W1',
    title: 'Operator Experience Shell + Realtime Gateway',
    category: 'Experience',
    buildWindow: 'Weeks 1-2',
    hours: 32,
    implementationLane: 'Edge Shell Bootstrap',
    architectureNodeId: 'experience',
    function:
      'Provide the Android edge shell and web console shell that host later workflow screens without rebuilding session bootstrap or realtime plumbing.',
    techStack: ['Kotlin + Jetpack Compose', 'React + Vite', 'TanStack Query', 'SSE client'],
    interfaces: ['session bootstrap client', 'incident workspace route registry', 'local command bus'],
    patterns: ['shell app', 'realtime gateway', 'offline queue'],
    proofPoints: [
      'Field operators and command staff enter the same platform through purpose-built surfaces.',
      'Realtime continuity keeps the experience usable when conditions change in the field.'
    ],
    outputs: ['mobile shell', 'web shell', 'shared navigation', 'realtime client plumbing'],
    dependsOn: ['M01'],
    deliverables: [
      'Android shell with session bootstrap and global navigation',
      'web console shell for reporting, admin, and support surfaces',
      'reconnect-safe realtime event client'
    ],
    definitionOfDone: [
      'A user can log in and reach shell-level navigation without dead ends.',
      'The shell reconnects cleanly after transient network loss.',
      'Field and web shells consume the same authenticated backend contracts.'
    ]
  },
  {
    id: 'M05',
    waveId: 'W2',
    title: 'Bluetooth Processing / Receiving Module',
    category: 'Edge',
    buildWindow: 'Weeks 3-5',
    hours: 40,
    implementationLane: 'BLE Intake',
    architectureNodeId: 'edge',
    function:
      'Receive device packets over BLE, manage pairing and session state, decode packet frames (shot count, shock events, piston wear, location, orientation), and stage uplinks when the network is unavailable.',
    techStack: ['Android BLE APIs', 'Kotlin coroutines', 'WorkManager', 'protobuf/JSON codec'],
    interfaces: ['BLE session manager', 'device packet decoder', 'local uplink queue'],
    patterns: ['adapter', 'session manager', 'store-and-forward'],
    proofPoints: [
      'Field devices feed HLDA live activity points — shot count, shock events, piston wear percentage, and orientation — instead of waiting on manual transcription.',
      'The edge experience remains useful even when connectivity is degraded in austere field conditions.'
    ],
    outputs: ['decoded device packets', 'pairing state', 'offline uplink queue', 'device health flags'],
    dependsOn: ['M04'],
    deliverables: [
      'BLE pairing and reconnect logic',
      'packet decoder for telemetry, shock, and status frames',
      'offline-forward queue for delayed uplink'
    ],
    definitionOfDone: [
      'The edge app can reconnect to a known device without manual recovery steps.',
      'Packet decoding is deterministic for all supported frame types.',
      'Offline packets are staged safely until the ingress adapter can accept them.'
    ]
  },
  {
    id: 'M06',
    waveId: 'W2',
    title: 'Telemetry Ingress Gateway',
    category: 'Edge',
    buildWindow: 'Weeks 3-5',
    hours: 48,
    implementationLane: 'Ingress Adapter',
    architectureNodeId: 'ingestion',
    function:
      'Translate BLE uplinks and partner telemetry into signed ingress commands with source validation and anti-corruption rules.',
    techStack: ['Spring MVC', 'Jackson', 'Bean Validation', 'HMAC signature filter'],
    interfaces: ['POST /ingest/telemetry', 'POST /ingest/checkin', 'POST /ingest/shipment-event'],
    patterns: ['gateway', 'anti-corruption layer', 'contract validator'],
    proofPoints: [
      'Partner and device feeds arrive in one trusted format before they influence decisions.',
      'Governed intake keeps bad data from contaminating operational workflows.'
    ],
    outputs: ['validated ingress commands', 'source verification results', 'normalized edge envelopes'],
    dependsOn: ['M01'],
    deliverables: [
      'telemetry and shipment ingress endpoints',
      'signature and source-verification filter',
      'validation path for malformed payload isolation'
    ],
    definitionOfDone: [
      'Unsupported payloads are rejected before domain state is touched.',
      'Every admitted ingress command carries a verified source identity.',
      'Edge and partner feeds land in one normalized command shape.'
    ]
  },
  {
    id: 'M07',
    waveId: 'W2',
    title: 'Event Mediator / Outbox',
    category: 'Runtime',
    buildWindow: 'Weeks 3-5',
    hours: 48,
    implementationLane: 'Mediator Spine',
    architectureNodeId: 'domain',
    function:
      'Own durable event mediation, outbox relay, retry semantics, and replay control so downstream modules consume ordered domain events instead of raw ingress traffic.',
    techStack: ['relational outbox tables', 'Spring scheduled workers', 'transactional event publisher', 'raw archive'],
    interfaces: ['outbox relay worker', 'replay command endpoint', 'raw event archive writer'],
    patterns: ['mediator', 'transactional outbox', 'replay controller'],
    proofPoints: [
      'Live events can be replayed, audited, and trusted across downstream workflows.',
      'The platform stays resilient when one consumer fails or needs to rebuild state.'
    ],
    outputs: ['ordered domain events', 'replay handles', 'retry metrics', 'raw archive references'],
    dependsOn: ['M03', 'M06'],
    deliverables: [
      'transactional outbox schema and relay worker',
      'retry and dead-letter handling for failed event delivery',
      'replay command path for time-window rebuilds'
    ],
    definitionOfDone: [
      'A failed consumer can recover from replay without event duplication.',
      'Domain modules subscribe to mediated events instead of raw ingress commands.',
      'Raw payload references remain attached to mediated events for auditability.'
    ]
  },
  {
    id: 'M08',
    waveId: 'W2',
    title: 'Forward Cache',
    category: 'Data',
    buildWindow: 'Weeks 3-5',
    hours: 40,
    implementationLane: 'Hot Read Cache',
    architectureNodeId: 'cache',
    function:
      'Maintain short-lived hot state for active assets, incidents, and route context so operator reads do not hit the relational store on every interaction.',
    techStack: ['forward cache engine', 'cache-aside policy', 'TTL invalidation', 'cache warming workers'],
    interfaces: ['hot key namespace', 'cache warming worker', 'cache invalidation channel'],
    patterns: ['forward cache', 'read-through cache', 'cache invalidator'],
    proofPoints: [
      'Command views stay fast even when operational activity is high.',
      'Live status can be refreshed from durable truth instead of drifting into stale guesses.'
    ],
    outputs: ['hot read models', 'cache freshness markers', 'invalidations', 'warm state snapshots'],
    dependsOn: ['M03'],
    deliverables: [
      'forward-cache-backed hot read service for active incidents and assets',
      'cache warming worker fed by mediated events',
      'TTL and invalidation policy for stale state protection'
    ],
    definitionOfDone: [
      'Hot-path operator reads can resolve from cache with freshness metadata.',
      'Invalidation rules prevent stale incident and asset state from lingering silently.',
      'The cache can be rebuilt entirely from durable relational and outbox state.'
    ]
  },
  {
    id: 'M09',
    waveId: 'W2',
    title: 'Context Resolver Anti-Corruption Layer',
    category: 'Integration',
    buildWindow: 'Weeks 3-5',
    hours: 48,
    implementationLane: 'Context ACL',
    architectureNodeId: 'integration',
    function:
      'Resolve coordinates, weather, elevation, route previews, nearest-aid-station lookups, and nearest-supply-point distances into normalized context envelopes for later decision modules.',
    techStack: ['Mapbox APIs', 'Weather API adapter', 'geospatial indexing layer', 'rate-limited integration clients'],
    interfaces: ['GET /context/geo', 'GET /context/route-preview', 'context enrichment worker'],
    patterns: ['anti-corruption layer', 'context enricher', 'provider fallback'],
    proofPoints: [
      'Operational decisions arrive with route, weather, and support context already attached.',
      'External provider failures degrade gracefully instead of freezing the workflow.'
    ],
    outputs: ['normalized context envelopes', 'route previews', 'weather snapshots', 'support proximity results'],
    dependsOn: ['M08'],
    deliverables: [
      'route and geospatial resolver adapters',
      'weather enrichment client with fallback handling',
      'context envelope contract shared with decision modules'
    ],
    definitionOfDone: [
      'Provider failures degrade gracefully without blocking core ingest or incident flow.',
      'All context outputs are normalized before entering policy and scoring modules.',
      'Nearest-support and route-preview calls are reproducible against fixed test fixtures.'
    ]
  },
  {
    id: 'M10',
    waveId: 'W3',
    title: 'Alert Policy Flywheel',
    category: 'Intelligence',
    buildWindow: 'Weeks 6-7',
    hours: 48,
    implementationLane: 'Policy Flywheel',
    architectureNodeId: 'decision',
    function:
      'Continuously evaluate threshold, geofence, cadence, wear, anomaly, and discharge rules against hot state and mediated events to emit deterministic alerts — including shock detection, 60% piston wear warnings, and abnormal round-count spikes.',
    techStack: ['Spring rules service', 'policy tables', 'feature flags', 'scheduled evaluators'],
    interfaces: ['alert evaluation worker', 'GET /policies', 'alert publication stream'],
    patterns: ['flywheel', 'policy engine', 'threshold evaluator'],
    proofPoints: [
      'HLDA surfaces timely alerts without hiding the logic behind them.',
      'Policy changes can adapt the system without rebuilding the platform.'
    ],
    outputs: ['deterministic alerts', 'severity grades', 'policy version references', 'rule execution traces'],
    dependsOn: ['M07', 'M08', 'M09'],
    deliverables: [
      'rule evaluator for discharge, movement, wear, and anomaly alerts',
      'policy version storage and feature gating',
      'execution trace capture for each emitted alert'
    ],
    definitionOfDone: [
      'The same inputs under the same policy version always emit the same alert result.',
      'Alert outputs carry enough trace data to explain why they fired.',
      'Policy edits do not require a backend deployment.'
    ]
  },
  {
    id: 'M11',
    waveId: 'W3',
    title: 'Incident Mediator / Timeline Projector',
    category: 'Intelligence',
    buildWindow: 'Weeks 6-7',
    hours: 56,
    implementationLane: 'Incident Mediator',
    architectureNodeId: 'domain',
    function:
      'Fuse alerts, operator notes, custody updates, welfare check-ins, and health sentiment data into a single correlated case timeline with lifecycle transitions — covering scenarios from medevac requests to stolen-weapon reports.',
    techStack: ['Spring Boot service module', 'timeline projection tables', 'SSE broadcaster', 'audit trail'],
    interfaces: ['GET /incidents', 'POST /incidents/:id/status', 'POST /incidents/:id/notes'],
    patterns: ['mediator', 'timeline projector', 'case state machine'],
    proofPoints: [
      'Operators get one incident picture instead of chasing signals across disconnected tools.',
      'Case history stays reconstructable for review, escalation, and reporting.'
    ],
    outputs: ['incident timelines', 'case transitions', 'note streams', 'correlation links'],
    dependsOn: ['M07', 'M09', 'M10'],
    deliverables: [
      'incident correlation logic and merge rules',
      'timeline projection for alerts, notes, sentiment, and custody events',
      'audited case state transitions'
    ],
    definitionOfDone: [
      'Operators can reconstruct one incident without leaving HLDA.',
      'Case merges and splits remain deterministic and auditable.',
      'Timeline projections can be rebuilt from mediated events.'
    ]
  },
  {
    id: 'M12',
    waveId: 'W3',
    title: 'Recommendation and Scoring Engine',
    category: 'Intelligence',
    buildWindow: 'Weeks 6-7',
    hours: 40,
    implementationLane: 'Scoring Core',
    architectureNodeId: 'decision',
    function:
      'Generate explainable, deterministic next-action recommendations from incident context, policy weights, and operator overrides.',
    techStack: ['weighted scoring library', 'policy weight tables', 'explanation builder', 'override journal'],
    interfaces: ['GET /incidents/:id/recommendations', 'GET /incidents/:id/explanation', 'POST /incidents/:id/recommendations/:recommendationId/override'],
    patterns: ['scoring engine', 'explanation builder', 'decision journal'],
    proofPoints: [
      'Recommended actions are explainable enough for command review and field trust.',
      'Human overrides are preserved as part of the decision record, not lost outside the system.'
    ],
    outputs: ['ranked recommendations', 'explanation payloads', 'override history', 'decision confidence'],
    dependsOn: ['M10'],
    deliverables: [
      'weighted scoring model with explicit factor weights',
      'explanation builder that cites source signals',
      'override journal preserving operator rationale'
    ],
    definitionOfDone: [
      'Every recommendation can show the factors and weights that produced it.',
      'Operator overrides preserve both the original score and the human rationale.',
      'Recommendation outputs remain deterministic for a fixed policy version.'
    ]
  },
  {
    id: 'M13',
    waveId: 'W4',
    title: 'Armory Custody Ledger',
    category: 'Workflow',
    buildWindow: 'Weeks 8-11',
    hours: 56,
    implementationLane: 'Custody Ledger',
    architectureNodeId: 'domain',
    function:
      'Track checkout, return, ammunition state (rounds remaining and discharge history), movement orientation, preventative maintenance schedule, and remaining-useful-life inputs in one durable custody ledger.',
    techStack: ['Spring Boot workflow module', 'relational ledger tables', 'SSE updates', 'heuristic calculators'],
    interfaces: ['POST /armory/checkouts', 'POST /armory/returns', 'GET /custody/:assetId', 'POST /evidence/:assetId/maintenance'],
    patterns: ['ledger', 'command handler', 'heuristic calculator'],
    proofPoints: [
      'Leadership can see who has what, where it moved, rounds remaining, and what condition it is in — the same visibility an armorer like Jerry Smith needs for inventory accountability.',
      'Readiness and preventative maintenance decisions are grounded in live operational history, not manual logbook entries.'
    ],
    outputs: ['custody ledger entries', 'ammo state', 'maintenance events', 'useful-life inputs'],
    dependsOn: ['M03', 'M11', 'M12'],
    deliverables: [
      'checkout and return command handlers',
      'movement and holder timeline inside a durable ledger',
      'maintenance and useful-life heuristic input capture'
    ],
    definitionOfDone: [
      'Each weapon can show current holder, last known position, and round-count state.',
      'Custody writes are auditable and can be replayed into read models.',
      'Remaining-useful-life output cites the underlying maintenance and telemetry inputs.'
    ]
  },
  {
    id: 'M14',
    waveId: 'W4',
    title: 'Cargo Transit Updater',
    category: 'Workflow',
    buildWindow: 'Weeks 8-11',
    hours: 56,
    implementationLane: 'Transit Reconciler',
    architectureNodeId: 'domain',
    function:
      'Poll or receive manufacturer and shipment partner updates, reconcile them into shipment state changes across air, ground, and sea transport modes, and raise exception cases for loss, theft, or delay.',
    techStack: ['scheduled pollers', 'CSV/API feed parsers', 'relational shipment tables', 'exception queue'],
    interfaces: ['POST /shipments/import', 'GET /shipments/:id/events', 'GET /inventory/exceptions', 'POST /inventory/reconcile'],
    patterns: ['reconciler', 'poller', 'exception queue'],
    proofPoints: [
      'Chain-of-custody visibility extends from creation through packaging, shipping, and receiving dock — across air, ground, and sea — so loss, delay, and diversion surface early.',
      'Cargo exceptions become managed cases instead of email-chain surprises.'
    ],
    outputs: ['shipment state changes', 'transport-mode updates', 'inventory exception cases', 'delay or theft flags'],
    dependsOn: ['M03', 'M07', 'M09'],
    deliverables: [
      'shipment poller and feed-ingest adapters',
      'reconciler for transport-mode and checkpoint updates',
      'exception queue for loss, theft, and delay conditions'
    ],
    definitionOfDone: [
      'A shipment timeline can be rebuilt end-to-end from recorded partner updates.',
      'Transport-mode changes and missing checkpoints are visible as explicit state transitions.',
      'Exception cases can be assigned, tracked, and resolved without editing raw event history.'
    ]
  },
  {
    id: 'M15',
    waveId: 'W4',
    title: 'Mission Operations Facade / API Composition',
    category: 'Workflow',
    buildWindow: 'Weeks 8-11',
    hours: 72,
    implementationLane: 'Read Model Composition',
    architectureNodeId: 'domain',
    function:
      'Assemble commander-facing and operator-facing read models that combine incident context, team welfare status, readiness, nearest-aid and nearest-supply options, and weather/elevation data into mobile-ready contracts.',
    techStack: ['Spring MVC DTO assemblers', 'query services', 'Android client DTOs', 'SSE subscriptions'],
    interfaces: ['GET /dod/dashboard', 'GET /teams/:id/live-status', 'GET /support/options'],
    patterns: ['API composition', 'read model assembler', 'facade'],
    proofPoints: [
      'A team leader like Arnold Beamer gets one screen showing team welfare, location, elevation, weather, and nearest aid/supply — instead of juggling five disconnected tools.',
      'Support options and readiness data are composed before the moment of decision, not assembled under pressure.'
    ],
    outputs: ['dashboard DTOs', 'support-option read models', 'readiness summaries', 'operator drill-down contracts'],
    dependsOn: ['M08', 'M10', 'M11', 'M12', 'M13'],
    deliverables: [
      'commander dashboard query assemblers',
      'support-option and readiness DTO composition',
      'mobile-ready read models with freshness markers'
    ],
    definitionOfDone: [
      'Field-facing screens can be driven from one composed contract per view.',
      'Read models expose freshness and missing-context indicators.',
      'The mission surfaces depend on composed DTOs rather than direct table joins in the client.'
    ]
  },
  {
    id: 'M16',
    waveId: 'W4',
    title: 'AAR / KPI Reporting Compiler',
    category: 'Workflow',
    buildWindow: 'Weeks 8-11',
    hours: 64,
    implementationLane: 'Reporting Compiler',
    architectureNodeId: 'reporting',
    function:
      'Compile incident history, cargo exceptions, custody metrics, and saved decisions into AAR drafts, KPI rollups, and exportable executive artifacts.',
    techStack: ['SQL rollups', 'PDF/CSV templating', 'scheduled jobs', 'batch compilers'],
    interfaces: ['POST /aar/drafts', 'POST /aar/:id/approve', 'GET /reports/kpis', 'POST /reports/export'],
    patterns: ['compiler', 'batch projector', 'template renderer'],
    proofPoints: [
      'After-action reporting stops being a manual scramble after the event.',
      'Executive metrics reconcile to operational truth instead of slideware estimates.'
    ],
    outputs: ['AAR drafts', 'approved exports', 'KPI rollups', 'executive report artifacts'],
    dependsOn: ['M11', 'M12', 'M13', 'M14'],
    deliverables: [
      'AAR draft compiler fed by incident timelines',
      'KPI rollup jobs for custody, cargo, and mission outcomes',
      'PDF and CSV renderer for executive exports'
    ],
    definitionOfDone: [
      'A closed incident can be compiled into an AAR draft without manual copying.',
      'Headline KPI values reconcile back to incident, custody, or shipment source data.',
      'Approved report exports are reproducible from stored compiler inputs.'
    ]
  },
  {
    id: 'M17',
    waveId: 'W5',
    title: 'Admin Control Plane + Observability',
    category: 'Control',
    buildWindow: 'Weeks 12-12',
    hours: 40,
    implementationLane: 'Ops Control Plane',
    architectureNodeId: 'observability',
    function:
      'Provide policy approval flows, feature toggles, demo sandbox loading, trace visibility, and health inspection for safe platform operations.',
    techStack: ['OpenTelemetry', 'feature flags', 'audit tables', 'sandbox dataset loader'],
    interfaces: ['POST /admin/policies/:id/approve', 'POST /admin/policies/:id/rollback', 'POST /admin/scenarios/load-sandbox', 'GET /admin/health'],
    patterns: ['control plane', 'observability hub', 'approval workflow'],
    proofPoints: [
      'The platform can be demonstrated and operated safely under explicit approval and rollback controls.',
      'Visibility into health, audit, and sandbox state makes HLDA governable as it scales into DoD, law enforcement, and manufacturing.'
    ],
    outputs: ['approved policy versions', 'trace dashboards', 'sandbox reset operations', 'ops health signals'],
    dependsOn: ['M01', 'M02', 'M03', 'M07', 'M16'],
    deliverables: [
      'policy approval and rollback workflow',
      'trace and health inspection surface',
      'demo sandbox loader and reset controls'
    ],
    definitionOfDone: [
      'No policy mutation bypasses approval and audit capture.',
      'Operational health can be inspected before a stakeholder demo or production run.',
      'Demo resets do not mutate production data or persistent audit history.'
    ]
  }
]

const moduleLookup = Object.fromEntries(moduleBlueprint.map((module) => [module.id, module]))
const moduleBuildOrder = []
const visitingModules = new Set()
const resolvedModules = new Set()

const visitModule = (moduleId) => {
  if (resolvedModules.has(moduleId)) {
    return
  }

  if (visitingModules.has(moduleId)) {
    throw new Error(`Module dependency cycle detected at ${moduleId}`)
  }

  const module = moduleLookup[moduleId]

  if (!module) {
    throw new Error(`Unknown module dependency: ${moduleId}`)
  }

  visitingModules.add(moduleId)
  module.dependsOn.forEach(visitModule)
  visitingModules.delete(moduleId)
  resolvedModules.add(moduleId)
  moduleBuildOrder.push(moduleId)
}

moduleBlueprint.forEach((module) => visitModule(module.id))

export { moduleBuildOrder }
