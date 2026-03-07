import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildMilestones,
  decisionAsks,
  executivePitchSlides,
  executiveSummaryCards,
  executiveSummarySections,
  ganttConfig,
  ganttItems,
  milestoneCards,
  navItems,
  overviewPillars,
  overviewStats,
  phaseSystems,
  releaseGates,
  topRisks
} from '../content-source/pitchData.js'
import {
  moduleBlueprint,
  moduleBlueprintStats,
  moduleBuildOrder,
  moduleWaves,
  platformBaseline
} from '../content-source/moduleBlueprintData.js'
import {
  architectureControls,
  architectureDecisions,
  architectureDiagramEdges,
  architectureFieldSources,
  architectureMapZones,
  architectureDiagramNodes,
  architectureFlow,
  architectureLayers,
  architectureStats,
  runtimeFlowStages,
  workstreamMatrix
} from '../content-source/architectureData.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const outputPath = path.resolve(
  __dirname,
  '..',
  'src',
  'main',
  'resources',
  'presentation',
  'presentation-content.json'
)

const content = {
  pitch: {
    navItems,
    executivePitchSlides,
    overviewStats,
    overviewPillars,
    buildMilestones,
    phaseSystems,
    milestoneCards,
    ganttConfig,
    ganttItems,
    releaseGates,
    executiveSummaryCards,
    executiveSummarySections,
    topRisks,
    decisionAsks
  },
  modules: {
    moduleBlueprintStats,
    platformBaseline,
    moduleWaves,
    moduleBlueprint,
    moduleBuildOrder
  },
  architecture: {
    architectureStats,
    architectureLayers,
    architectureFlow,
    architectureMapZones,
    architectureFieldSources,
    architectureDiagramNodes,
    architectureDiagramEdges,
    runtimeFlowStages,
    workstreamMatrix,
    architectureControls,
    architectureDecisions
  }
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true })
fs.writeFileSync(outputPath, `${JSON.stringify(content, null, 2)}\n`)
console.log(`Wrote ${outputPath}`)
