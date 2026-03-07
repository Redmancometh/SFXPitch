export const navItems = [
  { to: '/', label: 'Overview' },
  { to: '/modules', label: 'Capability Blueprint' },
  { to: '/milestones', label: 'Delivery Plan' },
  { to: '/gantt', label: 'Pilot Timeline' },
  { to: '/release-gates', label: 'Launch Readiness' },
  { to: '/architecture', label: 'Platform View' },
  { to: '/pitch-pack', label: 'Business Case' }
]

export const overviewStats = [
  { label: 'Pilot Window', value: '12 Weeks' },
  { label: 'Core Operational Workflows', value: '4' },
  { label: 'Asset Traceability Goal', value: '95%' },
  { label: 'AAR Turnaround Goal', value: '< 12 hr' }
]

export const overviewPillars = [
  {
    id: 'OP1',
    title: 'Capability Blueprint',
    summary: 'See how HLDA turns field telemetry, cargo visibility, incident response, and reporting into one product story.',
    to: '/modules',
    accent: '#0088cb'
  },
  {
    id: 'OP2',
    title: 'Delivery Plan',
    summary: 'See the rollout path that takes HLDA from platform foundation to pilot launch.',
    to: '/milestones',
    accent: '#ed1c24'
  },
  {
    id: 'OP3',
    title: 'Pilot Timeline',
    summary: 'Track what ships each week and how the plan stays inside the 12-week pilot window.',
    to: '/gantt',
    accent: '#ffcb05'
  },
  {
    id: 'OP4',
    title: 'Launch Readiness',
    summary: 'See the proof points required before each wave advances to demo or pilot use.',
    to: '/release-gates',
    accent: '#a5a9a6'
  },
  {
    id: 'OP5',
    title: 'Platform View',
    summary: 'Inspect the platform design that keeps field devices, command workflows, and reporting aligned.',
    to: '/architecture',
    accent: '#879da9'
  },
  {
    id: 'OP6',
    title: 'Business Case',
    summary: 'Review the outcome targets, delivery risks, and decisions required to move forward.',
    to: '/pitch-pack',
    accent: '#bfccd4'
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

export const pitchKpis = [
  { label: 'Critical Alert Response Time', baseline: '18 min', target: '< 4 min' },
  { label: 'End-To-End Asset Traceability', baseline: '43%', target: '95%' },
  { label: 'After-Action Report Turnaround', baseline: '72 hr', target: '< 12 hr' },
  { label: 'Commander Visibility Into Active Incidents', baseline: 'fragmented', target: 'one live view' }
]

export const topRisks = [
  {
    id: 'R1',
    title: 'Pilot scope expands faster than the proof story',
    mitigation: 'Keep the pilot anchored on traceability, alerting, mission support, cargo visibility, and reporting; defer adjacent ideas.',
    severity: 'High',
    probability: 66,
    impact: 91
  },
  {
    id: 'R2',
    title: 'External device and partner feeds arrive later than planned',
    mitigation: 'Stand up adapters early, keep replayable demo data ready, and switch to live feeds as they stabilize.',
    severity: 'High',
    probability: 58,
    impact: 89
  },
  {
    id: 'R3',
    title: 'Adoption stalls if field and command workflows feel like separate tools',
    mitigation: 'Keep the product story centered on one shared operational picture across field operators, commanders, and leadership.',
    severity: 'Medium',
    probability: 44,
    impact: 81
  }
]

export const decisionAsks = [
  'Approve the 12-week HLDA pilot focused on traceability, alerting, mission support, cargo visibility, and reporting.',
  'Approve the pilot platform choice: shared mobile and web experiences, one modular backend, PostgreSQL + PostGIS, Redis, and governed integrations.',
  'Approve the success metrics and launch gates so expansion is driven by measurable operational proof, not feature drift.'
]
