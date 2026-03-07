import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { moduleBlueprint, moduleWaves, platformBaseline } from '../content-source/moduleBlueprintData.js'
import { buildMilestones, milestoneCards } from '../content-source/technicalTaskData.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const backendRoot = path.resolve(__dirname, '..')
const repoRoot = path.resolve(backendRoot, '..')
const frontendRoot = path.join(repoRoot, 'frontend')

const milestoneLookup = Object.fromEntries(
  buildMilestones.map((milestone) => [milestone.id, milestone])
)
const moduleLookup = Object.fromEntries(moduleBlueprint.map((module) => [module.id, module]))

const tasks = milestoneCards.map((card) => {
  const milestone = milestoneLookup[card.milestoneId]
  const plannedHours = card.plannedHours

  return {
    id: card.id,
    title: card.title,
    milestoneId: card.milestoneId,
    phase: milestone.title,
    buildWindow: milestone.window,
    owner: card.owner,
    durationDays: card.durationDays,
    plannedHours,
    priority: card.priority,
    architecturalPattern: card.pattern,
    moduleIds: card.moduleIds,
    modules: card.moduleIds.map((moduleId) => ({
      id: moduleId,
      title: moduleLookup[moduleId]?.title ?? ''
    })),
    objective: card.objective,
    checklist: card.checklist,
    definitionOfDone: card.definitionOfDone
  }
})

const plannedWorkload = moduleBlueprint.reduce((total, module) => total + module.hours, 0)
const taskPackCount = milestoneCards.length
const reserveHours = 12 * 5 * 8 * 2 - plannedWorkload

const lines = []
lines.push('# HLDA Implementation Architecture Plan')
lines.push('')
lines.push('## 1. Planning Reset')
lines.push(
  `The transcript is now decomposed into ${moduleBlueprint.length} technical modules and ${taskPackCount} grouped SWE task packs. The goal of this pass is not to describe user-facing scenes first; it is to name the actual runtime pieces a team would implement: Spring Boot runtime, relational storage, Bluetooth receiver, mediator spine, forward cache, cargo transit updater, reporting compiler, and the control plane that governs them.`
)
lines.push('')
lines.push('## 2. Delivery Posture')
lines.push('- Delivery window: 12 weeks.')
lines.push('- Team: 2 engineers, 8 hours per day each.')
lines.push(`- Planned workload: ${plannedWorkload} hours.`)
lines.push(`- Explicit reserve: ${reserveHours} hours of buffer for integration defects, security fixes, and pilot hardening.`)
lines.push(
  '- Primary implementation shape: one Spring Boot modular monolith, one Android edge shell, one web console, relational storage for durable state, a forward cache for hot state, and explicit adapter modules at every external boundary.'
)
lines.push('')
lines.push('## 3. Technical Architecture Posture')
lines.push(
  '- Primary runtime: Spring Boot composition root, not a collection of premature microservices.'
)
lines.push(
  '- Durable state: relational storage with Flyway-backed schema evolution and repository boundaries.'
)
lines.push('- Hot state: forward cache rebuilt from durable and mediated events.')
lines.push(
  '- Edge intake: Bluetooth packet receiver on Android plus signed telemetry ingress on the backend.'
)
lines.push(
  '- Decision core: alert flywheel, incident mediator, and scoring engine remain deterministic and explainable.'
)
lines.push(
  '- Vertical slices: custody ledger, cargo transit updater, mission API composition, and reporting compiler sit on top of the shared runtime.'
)
lines.push(
  '- Control plane: approvals, rollback, observability, and sandbox operations remain explicit administrative surfaces.'
)
lines.push('')
lines.push('## 4. Technology Baseline')
for (const baseline of platformBaseline) {
  lines.push(`### ${baseline.id} ${baseline.title}`)
  lines.push(baseline.summary)
  lines.push(`- Stack: ${baseline.stack.join('; ')}`)
  lines.push('')
}
lines.push('## 5. Delivery Waves')
for (const wave of moduleWaves) {
  const modules = moduleBlueprint
    .filter((module) => module.waveId === wave.id)
    .map((module) => `${module.id} ${module.title}`)
    .join('; ')
  lines.push(`### ${wave.id} ${wave.title} (${wave.window})`)
  lines.push(wave.summary)
  lines.push(`- Modules: ${modules}`)
  lines.push('')
}
lines.push('## 6. Technical Module Catalog')
for (const module of moduleBlueprint) {
  lines.push(`### ${module.id} ${module.title}`)
  lines.push(
    `- Wave: ${module.waveId} | Window: ${module.buildWindow} | Planned effort: ${module.hours}h | Implementation lane: ${module.implementationLane}`
  )
  lines.push(`- Category: ${module.category} | Runtime block: ${module.architectureNodeId}`)
  lines.push(`- Function: ${module.function}`)
  lines.push(`- Technology: ${module.techStack.join('; ')}`)
  lines.push(`- Interfaces: ${module.interfaces.join('; ')}`)
  lines.push(`- Architectural patterns: ${module.patterns.join('; ')}`)
  lines.push(`- Outputs: ${module.outputs.join('; ')}`)
  lines.push(`- Depends on: ${module.dependsOn.length ? module.dependsOn.join(', ') : 'None'}`)
  lines.push(`- Transcript coverage: ${(module.transcriptSignals ?? []).join('; ')}`)
  lines.push(`- Build checklist: ${module.deliverables.join('; ')}`)
  lines.push(`- Definition of done: ${module.definitionOfDone.join('; ')}`)
  lines.push('')
}
lines.push('## 7. Task Pack Catalog')
for (const card of milestoneCards) {
  const milestone = milestoneLookup[card.milestoneId]
  const plannedHours = card.durationDays * 8 * (card.owner.includes('Dev A + Dev B') ? 2 : 1)
  const coveredModules = card.moduleIds
    .map((moduleId) => `${moduleId} ${moduleLookup[moduleId]?.title ?? ''}`)
    .join('; ')
  lines.push(`### ${card.id} ${card.title}`)
  lines.push(
    `- Phase: ${milestone.title} | Window: ${milestone.window} | Planned effort: ${plannedHours}h | Owner: ${card.owner}`
  )
  lines.push(`- Architectural pattern: ${card.pattern}`)
  lines.push(`- Modules covered: ${coveredModules}`)
  lines.push(`- Objective: ${card.objective}`)
  lines.push(`- Checklist: ${card.checklist.join('; ')}`)
  lines.push(`- Definition of done: ${card.definitionOfDone.join('; ')}`)
  lines.push('')
}
lines.push('## 8. Non-Negotiable Design Rules')
lines.push(
  '- Keep one Spring Boot modular monolith through pilot. Do not split the primary backend without measured operational need.'
)
lines.push(
  '- Keep relational storage as the only source of durable truth. The forward cache remains a read-optimized layer, not a hidden write store.'
)
lines.push(
  '- Keep Bluetooth intake behind an edge adapter and store-and-forward boundary. Device traffic must not leak straight into domain handlers.'
)
lines.push(
  '- Keep all partner feeds behind anti-corruption layers. Shipment, weather, and route providers are integrations, not domain models.'
)
lines.push(
  '- Keep the alert flywheel, incident mediator, and scoring engine deterministic and explainable. No opaque scoring logic is allowed in pilot.'
)
lines.push(
  '- Keep custody, cargo, mission, and reporting slices on top of the shared runtime and data plane. No vertical slice may invent its own storage contract.'
)
lines.push(
  '- Keep policy approvals, rollback, sandbox resets, and observability in the control plane. No direct mutation path may bypass them.'
)
lines.push('')
lines.push('## 9. Immediate Next Actions')
lines.push('1. Approve the 17-module technical blueprint as the new planning baseline.')
lines.push(`2. Break implementation against the ${taskPackCount} task packs, not against vague scenario promises.`)
lines.push(
  '3. Lock the adapter, mediator, cache, and control-plane boundaries before any extra workflow surface area is added.'
)
lines.push(
  '4. Use the task pack board as the implementation checklist and the module page as the canonical architecture diagram.'
)
lines.push('')

fs.writeFileSync(path.join(repoRoot, 'tasks.draft.json'), JSON.stringify(tasks, null, 2) + '\n')
fs.writeFileSync(path.join(frontendRoot, 'docs', 'HLDA_IMPLEMENTATION_ARCHITECTURE_PLAN.md'), lines.join('\n'))
