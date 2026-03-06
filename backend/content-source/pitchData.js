export const navItems = [
  { to: '/', label: 'Overview' },
  { to: '/modules', label: 'Module Blueprint' },
  { to: '/milestones', label: 'Task Packs' },
  { to: '/gantt', label: 'Build Timeline' },
  { to: '/release-gates', label: 'Release Gates' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/pitch-pack', label: 'Executive Pack' }
]

export const overviewStats = [
  { label: 'HLDA Build Window', value: '12 Weeks' },
  { label: 'Technical Modules', value: '17' },
  { label: 'Planned Capacity', value: '960 Hours' },
  { label: 'Planned Build Load', value: '808 Hours' }
]

export const overviewPillars = [
  {
    id: 'OP1',
    title: 'Module Blueprint',
    summary: 'Inspect the rewritten module-by-module build plan and dependency path.',
    to: '/modules',
    accent: '#e55c5e'
  },
  {
    id: 'OP2',
    title: 'Task Pack Board',
    summary: 'Track gateway, mediator, flywheel, cache, facade, compiler, and control-plane work packs by phase.',
    to: '/milestones',
    accent: '#ca0303'
  },
  {
    id: 'OP3',
    title: 'Timeline Control',
    summary: 'Inspect the task-pack timeline and verify that each architectural slice fits the build window.',
    to: '/gantt',
    accent: '#d49341'
  },
  {
    id: 'OP4',
    title: 'Readiness Gates',
    summary: 'Monitor the gate checks required before each wave can advance.',
    to: '/release-gates',
    accent: '#4b916d'
  },
  {
    id: 'OP5',
    title: 'System Architecture',
    summary: 'Explore how the Spring runtime, ingress adapters, cache, and control plane fit together.',
    to: '/architecture',
    accent: '#97c693'
  },
  {
    id: 'OP6',
    title: 'Executive Decisions',
    summary: 'Review the KPI, rollout, and approval posture attached to the technical module plan.',
    to: '/pitch-pack',
    accent: '#7ec9c1'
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
  { label: 'Transcript Coverage By Explicit Modules', baseline: '0%', target: '100%' },
  { label: 'Critical Alert Response Time', baseline: '18 min', target: '< 4 min' },
  { label: 'End-To-End Asset Traceability', baseline: '43%', target: '95%' },
  { label: 'After-Action Report Turnaround', baseline: '72 hr', target: '< 12 hr' }
]

export const topRisks = [
  {
    id: 'R1',
    title: 'Module seams drift away from the transcript promise',
    mitigation: 'Every module now carries transcript coverage and must cite the scene it supports.',
    severity: 'High',
    probability: 72,
    impact: 92
  },
  {
    id: 'R2',
    title: 'Pilot stack expands into too many moving parts for a 2-engineer team',
    mitigation: 'Keep one modular backend, one mobile shell, and one web console until after pilot proof.',
    severity: 'High',
    probability: 61,
    impact: 94
  },
  {
    id: 'R3',
    title: 'Executive language drifts beyond the modules that are actually staffed',
    mitigation: 'Keep every stakeholder claim tied to an explicit module or task pack; anything without an owner stays out of the pilot scope.',
    severity: 'Medium',
    probability: 47,
    impact: 79
  }
]

export const decisionAsks = [
  'Approve the 17-module blueprint and 17 task-pack execution plan as the baseline for HLDA delivery.',
  'Approve the pilot stack choice: shared mobile and web clients, one modular backend, PostgreSQL + PostGIS, and queue-backed workers.',
  'Approve the scope boundary that only modules and task packs explicitly shown in this plan are in pilot scope; any new workflow claim requires its own named component and build pack.'
]
