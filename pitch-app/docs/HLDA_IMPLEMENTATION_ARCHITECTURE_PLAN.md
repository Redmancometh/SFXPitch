# HLDA Implementation Architecture Plan

## 1. Planning Reset
The transcript is now decomposed into 17 technical modules and 17 grouped SWE task packs. The goal of this pass is not to describe user-facing scenes first; it is to name the actual runtime pieces a team would implement: Spring Boot runtime, relational storage, Bluetooth receiver, mediator spine, forward cache, cargo transit updater, reporting compiler, and the control plane that governs them.

## 2. Delivery Posture
- Delivery window: 12 weeks.
- Team: 2 engineers, 8 hours per day each.
- Planned workload: 808 hours.
- Explicit reserve: 152 hours of buffer for integration defects, security fixes, and pilot hardening.
- Primary implementation shape: one Spring Boot modular monolith, one Android edge shell, one web console, PostgreSQL for durable state, Redis for hot state, and explicit adapter modules at every external boundary.

## 3. Technical Architecture Posture
- Primary runtime: Spring Boot composition root, not a collection of premature microservices.
- Durable state: PostgreSQL with Flyway-backed schema evolution and repository boundaries.
- Hot state: Redis forward cache rebuilt from durable and mediated events.
- Edge intake: Bluetooth packet receiver on Android plus signed telemetry ingress on the backend.
- Decision core: alert flywheel, incident mediator, and scoring engine remain deterministic and explainable.
- Vertical slices: custody ledger, cargo transit updater, mission API composition, and reporting compiler sit on top of the shared runtime.
- Control plane: approvals, rollback, observability, and sandbox operations remain explicit administrative surfaces.

## 4. Technology Baseline
### PB1 Experience Surfaces
One Android edge shell and one web console consume the same backend contracts while keeping field Bluetooth handling on-device.
- Stack: Kotlin + Jetpack Compose; React + Vite; TanStack Query; SSE/WebSocket clients

### PB2 Primary Runtime
One Spring Boot process hosts the composition root, internal mediators, and API composition modules for the pilot.
- Stack: Spring Boot 3; Java 21; Gradle; Spring MVC + SSE

### PB3 Persistence + Cache
Durable state stays in PostgreSQL while Redis handles the forward cache and hot read models.
- Stack: PostgreSQL 16; Flyway; Redis; S3-compatible object storage

### PB4 Intake + Integration
BLE device reads, shipment partner feeds, geospatial APIs, and weather APIs enter through explicit adapter modules.
- Stack: Android BLE stack; Spring ingress adapters; Mapbox APIs; Weather API + shipment feed parsers

### PB5 Decision Core
HLDA recommendation logic stays deterministic through mediator, flywheel, and scoring modules instead of opaque ML infrastructure.
- Stack: Policy tables; Timeline projectors; Weighted scoring; Explanation builders

### PB6 Control Plane
Operational safety depends on explicit approval workflows, trace visibility, auditability, and sandboxed demo controls.
- Stack: OpenTelemetry; Feature flags; Audit tables; Sandbox data loader

## 5. Delivery Waves
### W1 Runtime Foundation (Weeks 1-2)
Stand up the Spring runtime, security chain, relational schema, and operator shell before any live device or cargo data is accepted.
- Modules: M01 Primary Backend (Spring Boot); M02 Identity and Tenant Boundary Module; M03 Relational Long-Term Storage; M04 Operator Experience Shell + Realtime Gateway

### W2 Intake + State Propagation (Weeks 3-5)
Land Bluetooth intake, telemetry ingress, event mediation, the forward cache, and external context enrichment.
- Modules: M05 Bluetooth Processing / Receiving Module; M06 Telemetry Ingress Gateway; M07 Event Mediator / Outbox; M08 Forward Cache; M09 Context Resolver Anti-Corruption Layer

### W3 Decision Core (Weeks 6-7)
Turn mediated events into deterministic alerts, correlated incident timelines, and explainable recommendations.
- Modules: M10 Alert Policy Flywheel; M11 Incident Mediator / Timeline Projector; M12 Recommendation and Scoring Engine

### W4 Operational Vertical Slices (Weeks 8-11)
Ship the concrete custody, cargo, mission-composition, and reporting modules that field operators and leadership actually use.
- Modules: M13 Armory Custody Ledger; M14 Cargo Transit Updater; M15 Mission Operations Facade / API Composition; M16 AAR / KPI Reporting Compiler

### W5 Control Plane (Weeks 12-12)
Finish with policy approvals, feature controls, observability, and sandbox operations for pilot launch.
- Modules: M17 Admin Control Plane + Observability

## 6. Technical Module Catalog
### M01 Primary Backend (Spring Boot)
- Wave: W1 | Window: Weeks 1-2 | Planned effort: 40h | Implementation lane: Spring Composition Root
- Category: Runtime | Runtime block: domain
- Function: Host the primary HLDA API runtime, composition root, profile configuration, and actuator surface so every backend module plugs into one stable process.
- Technology: Spring Boot 3; Java 21; Gradle; Spring MVC + SSE
- Interfaces: REST composition root; SSE /stream/events; GET /actuator/health; internal service ports
- Architectural patterns: composition root; hexagonal boundary; exception translator
- Outputs: bootable backend runtime; service registry; health surface; profile-aware configuration
- Depends on: None
- Transcript coverage: all automated; instantly solve problems
- Build checklist: Spring Boot application shell with package and module boundaries; profile-aware configuration and secret binding; global exception mapping and actuator exposure
- Definition of done: The backend boots cleanly in local, demo, and pilot profiles.; Every downstream module can register through one composition root.; Health and readiness endpoints expose runtime status without leaking secrets.

### M02 Identity and Tenant Boundary Module
- Wave: W1 | Window: Weeks 1-2 | Planned effort: 40h | Implementation lane: Security Chain
- Category: Security | Runtime block: security
- Function: Enforce authentication, organization scoping, RBAC, and actor auditing at every API and workflow boundary crossing.
- Technology: Spring Security 6; OIDC provider; JWT claims; RBAC policy tables
- Interfaces: POST /auth/session; security filter chain; GET /me; authorization annotations
- Architectural patterns: security gateway; tenant boundary; policy enforcement point
- Outputs: authenticated principal; tenant claims; access decisions; actor audit identity
- Depends on: M01, M03
- Transcript coverage: log in based on our credentials; fully personalized page
- Build checklist: OIDC login and refresh flow; organization-aware RBAC policy checks; actor and tenant identifiers on every privileged action
- Definition of done: Unauthorized routes fail before business handlers execute.; Every persona resolves to one tenant-scoped access envelope.; Audit records show actor, tenant, and policy version for sensitive actions.

### M03 Relational Long-Term Storage
- Wave: W1 | Window: Weeks 1-2 | Planned effort: 40h | Implementation lane: Persistence Substrate
- Category: Data | Runtime block: data
- Function: Persist canonical assets, incidents, custody events, shipment states, policies, and audit data in one durable relational store.
- Technology: PostgreSQL 16; Flyway; Spring Data JPA; JSONB + indexed read models
- Interfaces: schema migrations; repository ports; transaction boundaries; read-model SQL views
- Architectural patterns: repository; schema migration flywheel; transaction boundary
- Outputs: canonical rows; migration history; read-model projections; audit evidence
- Depends on: None
- Transcript coverage: from the time a weapon is created; history of events
- Build checklist: initial relational schema for assets, events, shipments, and policy tables; migration runner and seed data path; repository contracts for higher-level modules
- Definition of done: Schema migrations are repeatable and environment-safe.; Canonical identifiers remain stable across ingestion, workflow, and reporting paths.; Read-model queries can be executed without bypassing repository boundaries.

### M04 Operator Experience Shell + Realtime Gateway
- Wave: W1 | Window: Weeks 1-2 | Planned effort: 32h | Implementation lane: Edge Shell Bootstrap
- Category: Experience | Runtime block: experience
- Function: Provide the Android edge shell and web console shell that host later workflow screens without rebuilding session bootstrap or realtime plumbing.
- Technology: Kotlin + Jetpack Compose; React + Vite; TanStack Query; SSE client
- Interfaces: session bootstrap client; incident workspace route registry; local command bus
- Architectural patterns: shell app; realtime gateway; offline queue
- Outputs: mobile shell; web shell; shared navigation; realtime client plumbing
- Depends on: M01
- Transcript coverage: HILDA application on an Android device; returns to the initial screen
- Build checklist: Android shell with session bootstrap and global navigation; web console shell for reporting, admin, and support surfaces; reconnect-safe realtime event client
- Definition of done: A user can log in and reach shell-level navigation without dead ends.; The shell reconnects cleanly after transient network loss.; Field and web shells consume the same authenticated backend contracts.

### M05 Bluetooth Processing / Receiving Module
- Wave: W2 | Window: Weeks 3-5 | Planned effort: 40h | Implementation lane: BLE Intake
- Category: Edge | Runtime block: edge
- Function: Receive device packets over BLE, manage pairing and session state, decode packet frames, and stage uplinks when the network is unavailable.
- Technology: Android BLE APIs; Kotlin coroutines; WorkManager; protobuf/JSON codec
- Interfaces: BLE session manager; device packet decoder; local uplink queue
- Architectural patterns: adapter; session manager; store-and-forward
- Outputs: decoded device packets; pairing state; offline uplink queue; device health flags
- Depends on: M04
- Transcript coverage: communication is being used; temperature; shot count
- Build checklist: BLE pairing and reconnect logic; packet decoder for telemetry, shock, and status frames; offline-forward queue for delayed uplink
- Definition of done: The edge app can reconnect to a known device without manual recovery steps.; Packet decoding is deterministic for all supported frame types.; Offline packets are staged safely until the ingress adapter can accept them.

### M06 Telemetry Ingress Gateway
- Wave: W2 | Window: Weeks 3-5 | Planned effort: 48h | Implementation lane: Ingress Adapter
- Category: Edge | Runtime block: edge
- Function: Translate BLE uplinks and partner telemetry into signed ingress commands with source validation and anti-corruption rules.
- Technology: Spring MVC; Jackson; Bean Validation; HMAC signature filter
- Interfaces: POST /ingest/telemetry; POST /ingest/checkin; POST /ingest/shipment-event
- Architectural patterns: gateway; anti-corruption layer; contract validator
- Outputs: validated ingress commands; source verification results; normalized edge envelopes
- Depends on: M01
- Transcript coverage: location tracking; sentiments; shock was detected
- Build checklist: telemetry and shipment ingress endpoints; signature and source-verification filter; validation path for malformed payload isolation
- Definition of done: Unsupported payloads are rejected before domain state is touched.; Every admitted ingress command carries a verified source identity.; Edge and partner feeds land in one normalized command shape.

### M07 Event Mediator / Outbox
- Wave: W2 | Window: Weeks 3-5 | Planned effort: 48h | Implementation lane: Mediator Spine
- Category: Runtime | Runtime block: ingestion
- Function: Own durable event mediation, outbox relay, retry semantics, and replay control so downstream modules consume ordered domain events instead of raw ingress traffic.
- Technology: PostgreSQL outbox tables; Spring scheduled workers; transactional event publisher; S3 raw archive
- Interfaces: outbox relay worker; replay command endpoint; raw event archive writer
- Architectural patterns: mediator; transactional outbox; replay controller
- Outputs: ordered domain events; replay handles; retry metrics; raw archive references
- Depends on: M03, M06
- Transcript coverage: activity points will be used collectively and simultaneously; all automated
- Build checklist: transactional outbox schema and relay worker; retry and dead-letter handling for failed event delivery; replay command path for time-window rebuilds
- Definition of done: A failed consumer can recover from replay without event duplication.; Domain modules subscribe to mediated events instead of raw ingress commands.; Raw payload references remain attached to mediated events for auditability.

### M08 Forward Cache
- Wave: W2 | Window: Weeks 3-5 | Planned effort: 40h | Implementation lane: Hot Read Cache
- Category: Data | Runtime block: data
- Function: Maintain short-lived hot state for active assets, incidents, and route context so operator reads do not hit the relational store on every interaction.
- Technology: Redis; cache-aside policy; TTL invalidation; cache warming workers
- Interfaces: hot key namespace; cache warming worker; cache invalidation channel
- Architectural patterns: forward cache; read-through cache; cache invalidator
- Outputs: hot read models; cache freshness markers; invalidations; warm state snapshots
- Depends on: M03
- Transcript coverage: drill into the grid; where his team is located
- Build checklist: Redis-backed hot read cache for active incidents and assets; cache warming worker fed by mediated events; TTL and invalidation policy for stale state protection
- Definition of done: Hot-path operator reads can resolve from cache with freshness metadata.; Invalidation rules prevent stale incident and asset state from lingering silently.; The cache can be rebuilt entirely from durable relational and outbox state.

### M09 Context Resolver Anti-Corruption Layer
- Wave: W2 | Window: Weeks 3-5 | Planned effort: 48h | Implementation lane: Context ACL
- Category: Integration | Runtime block: intelligence
- Function: Resolve coordinates, weather, elevation, route previews, and nearest-support lookups into normalized context envelopes for later decision modules.
- Technology: Mapbox APIs; Weather API adapter; PostGIS; rate-limited integration clients
- Interfaces: GET /context/geo; GET /context/route-preview; context enrichment worker
- Architectural patterns: anti-corruption layer; context enricher; provider fallback
- Outputs: normalized context envelopes; route previews; weather snapshots; support proximity results
- Depends on: M08
- Transcript coverage: weather conditions and elevation; nearest location for aid and supplies
- Build checklist: route and geospatial resolver adapters; weather enrichment client with fallback handling; context envelope contract shared with decision modules
- Definition of done: Provider failures degrade gracefully without blocking core ingest or incident flow.; All context outputs are normalized before entering policy and scoring modules.; Nearest-support and route-preview calls are reproducible against fixed test fixtures.

### M10 Alert Policy Flywheel
- Wave: W3 | Window: Weeks 6-7 | Planned effort: 48h | Implementation lane: Policy Flywheel
- Category: Intelligence | Runtime block: intelligence
- Function: Continuously evaluate threshold, geofence, cadence, wear, and anomaly rules against hot state and mediated events to emit deterministic alerts.
- Technology: Spring rules service; policy tables; feature flags; scheduled evaluators
- Interfaces: alert evaluation worker; GET /policies; alert publication stream
- Architectural patterns: flywheel; policy engine; threshold evaluator
- Outputs: deterministic alerts; severity grades; policy version references; rule execution traces
- Depends on: M07, M08, M09
- Transcript coverage: receives an alert about a recent firearm discharge; 60% wear
- Build checklist: rule evaluator for discharge, movement, wear, and anomaly alerts; policy version storage and feature gating; execution trace capture for each emitted alert
- Definition of done: The same inputs under the same policy version always emit the same alert result.; Alert outputs carry enough trace data to explain why they fired.; Policy edits do not require a backend deployment.

### M11 Incident Mediator / Timeline Projector
- Wave: W3 | Window: Weeks 6-7 | Planned effort: 56h | Implementation lane: Incident Mediator
- Category: Intelligence | Runtime block: domain
- Function: Fuse alerts, operator notes, custody updates, and sentiment check-ins into a single correlated case timeline with lifecycle transitions.
- Technology: Spring Boot service module; timeline projection tables; SSE broadcaster; audit trail
- Interfaces: GET /incidents; POST /incidents/:id/status; POST /incidents/:id/notes
- Architectural patterns: mediator; timeline projector; case state machine
- Outputs: incident timelines; case transitions; note streams; correlation links
- Depends on: M07, M09, M10
- Transcript coverage: drill into that alert; history of events; movement, checkouts, and other things
- Build checklist: incident correlation logic and merge rules; timeline projection for alerts, notes, sentiment, and custody events; audited case state transitions
- Definition of done: Operators can reconstruct one incident without leaving HLDA.; Case merges and splits remain deterministic and auditable.; Timeline projections can be rebuilt from mediated events.

### M12 Recommendation and Scoring Engine
- Wave: W3 | Window: Weeks 6-7 | Planned effort: 40h | Implementation lane: Scoring Core
- Category: Intelligence | Runtime block: intelligence
- Function: Generate explainable, deterministic next-action recommendations from incident context, policy weights, and operator overrides.
- Technology: weighted scoring library; policy weight tables; explanation builder; override journal
- Interfaces: GET /incidents/:id/recommendations; GET /incidents/:id/explanation; POST /incidents/:id/recommendations/:recommendationId/override
- Architectural patterns: scoring engine; explanation builder; decision journal
- Outputs: ranked recommendations; explanation payloads; override history; decision confidence
- Depends on: M10
- Transcript coverage: prescription and prediction; non-biased statistical outcome
- Build checklist: weighted scoring model with explicit factor weights; explanation builder that cites source signals; override journal preserving operator rationale
- Definition of done: Every recommendation can show the factors and weights that produced it.; Operator overrides preserve both the original score and the human rationale.; Recommendation outputs remain deterministic for a fixed policy version.

### M13 Armory Custody Ledger
- Wave: W4 | Window: Weeks 8-11 | Planned effort: 56h | Implementation lane: Custody Ledger
- Category: Workflow | Runtime block: domain
- Function: Track checkout, return, ammunition state, movement orientation, maintenance history, and remaining-useful-life inputs in one durable custody ledger.
- Technology: Spring Boot workflow module; PostgreSQL ledger tables; SSE updates; heuristic calculators
- Interfaces: POST /armory/checkouts; POST /armory/returns; GET /custody/:assetId; POST /evidence/:assetId/maintenance
- Architectural patterns: ledger; command handler; heuristic calculator
- Outputs: custody ledger entries; ammo state; maintenance events; useful-life inputs
- Depends on: M03, M11, M12
- Transcript coverage: all the weapons that have been checked out of the armory; life expectancy of those assets
- Build checklist: checkout and return command handlers; movement and holder timeline inside a durable ledger; maintenance and useful-life heuristic input capture
- Definition of done: Each weapon can show current holder, last known position, and round-count state.; Custody writes are auditable and can be replayed into read models.; Remaining-useful-life output cites the underlying maintenance and telemetry inputs.

### M14 Cargo Transit Updater
- Wave: W4 | Window: Weeks 8-11 | Planned effort: 56h | Implementation lane: Transit Reconciler
- Category: Workflow | Runtime block: domain
- Function: Poll or receive manufacturer and shipment partner updates, reconcile them into shipment state changes, and raise exception cases for loss, theft, or delay.
- Technology: scheduled pollers; CSV/API feed parsers; PostgreSQL shipment tables; exception queue
- Interfaces: POST /shipments/import; GET /shipments/:id/events; GET /inventory/exceptions; POST /inventory/reconcile
- Architectural patterns: reconciler; poller; exception queue
- Outputs: shipment state changes; transport-mode updates; inventory exception cases; delay or theft flags
- Depends on: M03, M07, M09
- Transcript coverage: shipped, through transport, to the receiving location; reduce the loss of stolen weapons
- Build checklist: shipment poller and feed-ingest adapters; reconciler for transport-mode and checkpoint updates; exception queue for loss, theft, and delay conditions
- Definition of done: A shipment timeline can be rebuilt end-to-end from recorded partner updates.; Transport-mode changes and missing checkpoints are visible as explicit state transitions.; Exception cases can be assigned, tracked, and resolved without editing raw event history.

### M15 Mission Operations Facade / API Composition
- Wave: W4 | Window: Weeks 8-11 | Planned effort: 72h | Implementation lane: Read Model Composition
- Category: Workflow | Runtime block: experience
- Function: Assemble commander-facing and operator-facing read models that combine incident, context, readiness, and support-option data into mobile-ready contracts.
- Technology: Spring MVC DTO assemblers; query services; Android client DTOs; SSE subscriptions
- Interfaces: GET /dod/dashboard; GET /teams/:id/live-status; GET /support/options
- Architectural patterns: API composition; read model assembler; facade
- Outputs: dashboard DTOs; support-option read models; readiness summaries; operator drill-down contracts
- Depends on: M08, M10, M11, M12, M13
- Transcript coverage: where his team is located; potentially a medevac
- Build checklist: commander dashboard query assemblers; support-option and readiness DTO composition; mobile-ready read models with freshness markers
- Definition of done: Field-facing screens can be driven from one composed contract per view.; Read models expose freshness and missing-context indicators.; The mission surfaces depend on composed DTOs rather than direct table joins in the client.

### M16 AAR / KPI Reporting Compiler
- Wave: W4 | Window: Weeks 8-11 | Planned effort: 64h | Implementation lane: Reporting Compiler
- Category: Workflow | Runtime block: experience
- Function: Compile incident history, cargo exceptions, custody metrics, and saved decisions into AAR drafts, KPI rollups, and exportable executive artifacts.
- Technology: SQL rollups; PDF/CSV templating; scheduled jobs; batch compilers
- Interfaces: POST /aar/drafts; POST /aar/:id/approve; GET /reports/kpis; POST /reports/export
- Architectural patterns: compiler; batch projector; template renderer
- Outputs: AAR drafts; approved exports; KPI rollups; executive report artifacts
- Depends on: M11, M12, M13, M14
- Transcript coverage: what his AAR should be; mission efficiency; lives being saved
- Build checklist: AAR draft compiler fed by incident timelines; KPI rollup jobs for custody, cargo, and mission outcomes; PDF and CSV renderer for executive exports
- Definition of done: A closed incident can be compiled into an AAR draft without manual copying.; Headline KPI values reconcile back to incident, custody, or shipment source data.; Approved report exports are reproducible from stored compiler inputs.

### M17 Admin Control Plane + Observability
- Wave: W5 | Window: Weeks 12-12 | Planned effort: 40h | Implementation lane: Ops Control Plane
- Category: Control | Runtime block: observability
- Function: Provide policy approval flows, feature toggles, demo sandbox loading, trace visibility, and health inspection for safe pilot operations.
- Technology: OpenTelemetry; feature flags; audit tables; sandbox dataset loader
- Interfaces: POST /admin/policies/:id/approve; POST /admin/policies/:id/rollback; POST /admin/scenarios/load-sandbox; GET /admin/health
- Architectural patterns: control plane; observability hub; approval workflow
- Outputs: approved policy versions; trace dashboards; sandbox reset operations; ops health signals
- Depends on: M01, M02, M03, M07, M16
- Transcript coverage: for demonstration purposes today; customize for him through process controls
- Build checklist: policy approval and rollback workflow; trace and health inspection surface; demo sandbox loader and reset controls
- Definition of done: No policy mutation bypasses approval and audit capture.; Operational health can be inspected before a stakeholder demo or pilot run.; Demo resets do not mutate pilot data or persistent audit history.

## 7. Task Pack Catalog
### T01 Primary Backend Composition Root
- Phase: Runtime Foundation | Window: Weeks 1-2 | Planned effort: 40h | Owner: Dev A
- Architectural pattern: composition root + exception translator
- Modules covered: M01 Primary Backend (Spring Boot)
- Objective: Stand up the primary Spring runtime and composition root so every later backend module plugs into one stable process.
- Checklist: Stand up the Spring Boot composition root and profile-aware configuration.; Create the global exception translator and actuator-backed health surface.; Register the internal service ports that later modules will plug into.
- Definition of done: The backend boots in local, demo, and pilot profiles.; Every downstream module can register through one composition root.; Health and readiness endpoints expose runtime state without leaking secrets.

### T02 Persistence Substrate + Migration Flywheel
- Phase: Runtime Foundation | Window: Weeks 1-2 | Planned effort: 40h | Owner: Dev B
- Architectural pattern: repository + schema migration flywheel
- Modules covered: M03 Relational Long-Term Storage
- Objective: Lock the relational substrate early so ingest, workflow, and reporting code all target one canonical storage model.
- Checklist: Create the initial PostgreSQL schema for assets, events, policies, and audit rows.; Install the Flyway migration flywheel and seed-data path.; Publish repository contracts for canonical identifiers and read-model access.
- Definition of done: Schema migrations are deterministic and replayable across environments.; Canonical identifiers are stable across assets, incidents, and shipment records.; Repository boundaries exist before workflow modules begin writing data.

### T03 Identity / Tenant Security Gateway
- Phase: Runtime Foundation | Window: Weeks 1-2 | Planned effort: 40h | Owner: Dev A
- Architectural pattern: security gateway + tenant boundary + policy enforcement point
- Modules covered: M02 Identity and Tenant Boundary Module
- Objective: Enforce authentication, tenant scoping, and RBAC only after the persistence substrate exists so policy and audit boundaries are durable from day one.
- Checklist: Install the OIDC-backed security gateway and refresh flow.; Apply organization-aware RBAC checks and authorization annotations.; Persist actor and tenant identifiers for privileged audit paths.
- Definition of done: Unauthorized routes fail before business handlers execute.; Every persona resolves to one tenant-scoped access envelope.; Audit records show actor, tenant, and policy version for sensitive actions.

### T04 Edge Shell Bootstrap + Realtime Gateway
- Phase: Runtime Foundation | Window: Weeks 1-2 | Planned effort: 32h | Owner: Dev B
- Architectural pattern: shell app + realtime gateway + offline queue
- Modules covered: M04 Operator Experience Shell + Realtime Gateway
- Objective: Create the Android and web shell surfaces that later workflow modules can snap into without rebuilding session bootstrap or realtime wiring.
- Checklist: Build the Android shell with global navigation and session bootstrap.; Stand up the web console shell for admin and reporting views.; Wire the reconnect-safe SSE client and local command bus placeholders.
- Definition of done: A user can authenticate and land in the shell without dead ends.; Realtime reconnect works after transient network loss.; Field and web shells consume the same authenticated session contract.

### T05 Bluetooth Receiver Adapter + Store-and-Forward Inbox
- Phase: Intake + State Propagation | Window: Weeks 3-5 | Planned effort: 40h | Owner: Dev B
- Architectural pattern: adapter + store-and-forward
- Modules covered: M05 Bluetooth Processing / Receiving Module
- Objective: Turn Bluetooth device traffic into decoded, uplink-ready packets while preserving a clean edge-session boundary.
- Checklist: Implement the BLE session manager and reconnect policy.; Decode telemetry, shock, and status packets into normalized edge frames.; Persist staged uplinks for later server delivery when the network is unavailable.
- Definition of done: Known devices reconnect without manual repair steps.; Supported frame types decode into deterministic edge payloads.; Offline packets survive process restarts until delivered upstream.

### T06 Telemetry Ingress Gateway + Anti-Corruption Layer
- Phase: Intake + State Propagation | Window: Weeks 3-5 | Planned effort: 48h | Owner: Dev A
- Architectural pattern: gateway + anti-corruption layer + contract validator
- Modules covered: M06 Telemetry Ingress Gateway
- Objective: Normalize edge and partner feeds into one signed ingress command model before domain state is touched.
- Checklist: Create telemetry, check-in, and shipment ingress endpoints.; Add source verification and signature validation filters.; Quarantine malformed payloads before they hit domain workflows.
- Definition of done: Every admitted ingress command has a verified source.; Malformed or unsupported payloads fail before domain handlers execute.; Edge and partner feeds resolve into one canonical ingress shape.

### T07 Event Mediator + Transactional Outbox Relay
- Phase: Intake + State Propagation | Window: Weeks 3-5 | Planned effort: 48h | Owner: Dev A
- Architectural pattern: mediator + transactional outbox
- Modules covered: M07 Event Mediator / Outbox
- Objective: Move validated ingress commands through one durable mediation spine so downstream logic never consumes raw edge traffic directly.
- Checklist: Install the transactional outbox schema and relay worker.; Add retry, dead-letter, and replay controls for mediated events.; Attach raw archive references for later audit and rebuild paths.
- Definition of done: Mediated events can be replayed without duplication.; Failed relay attempts are visible and recoverable.; Downstream modules subscribe to mediated events rather than raw ingress commands.

### T08 Forward Cache + Read-Model Projector
- Phase: Intake + State Propagation | Window: Weeks 3-5 | Planned effort: 40h | Owner: Dev B
- Architectural pattern: forward cache + read-model projector + cache invalidator
- Modules covered: M08 Forward Cache
- Objective: Protect operator read paths with a Redis-backed forward cache that is warmed and invalidated from mediated events.
- Checklist: Create Redis namespaces for active incidents, assets, and route snapshots.; Build the projection warmer that feeds hot read models from mediated events.; Define TTL and invalidation rules for stale-state protection.
- Definition of done: Hot-path reads resolve from cache with freshness indicators.; The cache can be rebuilt from durable state after loss.; Invalidation prevents stale incident and asset data from surviving silently.

### T09 Context Resolver ACL + Provider Fallback
- Phase: Intake + State Propagation | Window: Weeks 3-5 | Planned effort: 48h | Owner: Dev A + Dev B
- Architectural pattern: anti-corruption layer + context enricher + provider fallback
- Modules covered: M09 Context Resolver Anti-Corruption Layer
- Objective: Normalize geo, route, elevation, and weather providers into one reusable context envelope for later policy and scoring logic.
- Checklist: Build provider adapters for Mapbox and weather services.; Define the normalized context envelope shared with decision modules.; Install provider fallback and rate-limit handling for degraded conditions.
- Definition of done: Context outputs are normalized before entering policy evaluation.; Provider failures degrade cleanly without blocking the core data plane.; Context results are reproducible in fixed integration tests.

### T10 Alert Policy Flywheel
- Phase: Decision Core | Window: Weeks 6-7 | Planned effort: 48h | Owner: Dev A + Dev B
- Architectural pattern: flywheel + policy engine
- Modules covered: M10 Alert Policy Flywheel
- Objective: Convert hot state and mediated events into deterministic alerts through a continuously running policy flywheel.
- Checklist: Implement threshold, cadence, wear, and anomaly rule evaluation.; Attach policy-version metadata and execution traces to each alert.; Publish alert events into the mediated runtime for later case correlation.
- Definition of done: The same inputs under the same policy version always emit the same alert.; Every alert includes the facts and rule path that produced it.; Policy edits do not require a backend redeploy.

### T11 Incident Mediator + Timeline Projector
- Phase: Decision Core | Window: Weeks 6-7 | Planned effort: 56h | Owner: Dev A
- Architectural pattern: mediator + timeline projector + case state machine
- Modules covered: M11 Incident Mediator / Timeline Projector
- Objective: Fuse alerts, notes, sentiment check-ins, and custody updates into one auditable case timeline with lifecycle transitions.
- Checklist: Implement correlation and merge rules for case creation.; Project ordered incident timelines from mediated events.; Install audited case status transitions and note handling.
- Definition of done: Operators can reconstruct one incident from one timeline without external tooling.; Case merges and splits remain deterministic and auditable.; Timeline projections can be rebuilt from mediated events.

### T12 Scoring Engine + Explanation Builder
- Phase: Decision Core | Window: Weeks 6-7 | Planned effort: 40h | Owner: Dev B
- Architectural pattern: scoring engine + explanation builder
- Modules covered: M12 Recommendation and Scoring Engine
- Objective: Generate next-action recommendations that are deterministic, weighted, and reviewable rather than opaque.
- Checklist: Implement weighted scoring and factor normalization.; Build the explanation payload that cites contributing signals and weights.; Add override journaling so human decisions remain traceable.
- Definition of done: Recommendations expose factors and weights, not just a verdict.; Human overrides preserve both the original score and the rationale.; A fixed policy version always produces the same recommendation output.

### T13 Custody Ledger + Useful-Life Heuristic
- Phase: Operational Vertical Slices | Window: Weeks 8-11 | Planned effort: 56h | Owner: Dev A
- Architectural pattern: ledger + heuristic calculator
- Modules covered: M13 Armory Custody Ledger
- Objective: Implement the durable law-enforcement custody ledger and the deterministic useful-life input path it depends on.
- Checklist: Create checkout and return command handlers for custody actions.; Persist movement orientation, ammo state, and maintenance entries in one ledger.; Attach the useful-life heuristic inputs and audit trail to the ledger state.
- Definition of done: Each weapon exposes current holder, last known position, and round-count state.; Custody writes are auditable and replayable into read models.; Useful-life estimates cite the underlying telemetry and maintenance inputs.

### T14 Cargo Transit Reconciler + Exception Queue
- Phase: Operational Vertical Slices | Window: Weeks 8-11 | Planned effort: 56h | Owner: Dev B
- Architectural pattern: reconciler + poller + exception queue
- Modules covered: M14 Cargo Transit Updater
- Objective: Turn partner shipment updates into a reliable cargo state machine with explicit exception handling for loss, theft, and delay.
- Checklist: Build the shipment poller and partner feed parsers.; Reconcile partner updates into transport-mode and checkpoint state changes.; Install the exception queue used for delay, theft, and discrepancy handling.
- Definition of done: Shipment timelines can be rebuilt from partner updates end to end.; Transport-mode changes and missing checkpoints become explicit state transitions.; Exception cases can be assigned, tracked, and resolved without editing raw event history.

### T15 Mission Facade + Read-Model Assembler
- Phase: Operational Vertical Slices | Window: Weeks 8-11 | Planned effort: 72h | Owner: Dev A
- Architectural pattern: facade + API composition + read model assembler
- Modules covered: M15 Mission Operations Facade / API Composition
- Objective: Assemble field-facing and commander-facing read models from the core runtime instead of letting clients stitch raw tables together.
- Checklist: Compose dashboard DTOs for command, readiness, and support views.; Expose fresh-read markers and missing-context indicators in the composed contracts.; Publish the read-model facade used by Android and web clients.
- Definition of done: Mission surfaces are driven by one composed contract per view.; Read models expose freshness metadata and error-state fallbacks.; Clients do not perform direct cross-table composition on their own.

### T16 AAR Compiler + KPI Rollup Pipeline
- Phase: Operational Vertical Slices | Window: Weeks 8-11 | Planned effort: 64h | Owner: Dev B
- Architectural pattern: compiler + batch projector + template renderer
- Modules covered: M16 AAR / KPI Reporting Compiler
- Objective: Compile workflow outputs into AAR drafts, KPI rollups, and executive exports with reproducible batch-style logic.
- Checklist: Build the AAR compiler fed by incident timelines and approvals.; Install KPI rollup jobs for custody, cargo, and mission outcome metrics.; Render PDF and CSV exports from stored compiler inputs.
- Definition of done: A closed incident can be compiled into an AAR draft without manual copy-and-paste.; Headline KPIs reconcile back to custody, cargo, and incident source data.; Approved exports are reproducible from persisted compiler inputs.

### T17 Control Plane + Observability Hub
- Phase: Control Plane | Window: Weeks 12-12 | Planned effort: 40h | Owner: Dev A + Dev B
- Architectural pattern: control plane + observability hub + approval workflow
- Modules covered: M17 Admin Control Plane + Observability
- Objective: Finish the pilot with policy approvals, rollback, observability, feature controls, and sandbox operations in one explicit control plane.
- Checklist: Install policy approval, versioning, and rollback controls.; Wire OpenTelemetry traces, health checks, and queue diagnostics into one ops surface.; Expose sandbox-load and sandbox-reset actions that do not mutate pilot data.
- Definition of done: No policy mutation bypasses approval and audit capture.; Operational health can be inspected before a demo or pilot run.; Sandbox resets do not touch pilot data or historical audit records.

## 8. Non-Negotiable Design Rules
- Keep one Spring Boot modular monolith through pilot. Do not split the primary backend without measured operational need.
- Keep PostgreSQL as the only source of durable truth. Redis remains a forward cache, not a hidden write store.
- Keep Bluetooth intake behind an edge adapter and store-and-forward boundary. Device traffic must not leak straight into domain handlers.
- Keep all partner feeds behind anti-corruption layers. Shipment, weather, and route providers are integrations, not domain models.
- Keep the alert flywheel, incident mediator, and scoring engine deterministic and explainable. No opaque scoring logic is allowed in pilot.
- Keep custody, cargo, mission, and reporting slices on top of the shared runtime and data plane. No vertical slice may invent its own storage contract.
- Keep policy approvals, rollback, sandbox resets, and observability in the control plane. No direct mutation path may bypass them.

## 9. Immediate Next Actions
1. Approve the 17-module technical blueprint as the new planning baseline.
2. Break implementation against the 17 task packs, not against vague scenario promises.
3. Lock the adapter, mediator, cache, and control-plane boundaries before any extra workflow surface area is added.
4. Use the task pack board as the implementation checklist and the module page as the canonical architecture diagram.
