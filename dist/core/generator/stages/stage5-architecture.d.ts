/**
 * Stage 5: Architecture Synthesis
 *
 * Synthesizes architecture overview from previous analysis results.
 */
import type { ArchitectureSynthesis, ExtractedEntity, ExtractedEndpoint, ExtractedService, PipelineContext, ProjectSurveyResult, StageResult } from '../../../types/pipeline.js';
import type { DependencyGraphResult } from '../../analyzer/dependency-graph.js';
import type { SerializedCallGraph } from '../../analyzer/call-graph.js';
import type { RefactorReport } from '../../analyzer/refactor-analyzer.js';
export declare function runStage5(pipeline: PipelineContext, survey: ProjectSurveyResult, entities: ExtractedEntity[], services: ExtractedService[], endpoints: ExtractedEndpoint[], depGraph?: DependencyGraphResult, callGraph?: SerializedCallGraph, refactorReport?: RefactorReport): Promise<StageResult<ArchitectureSynthesis>>;
//# sourceMappingURL=stage5-architecture.d.ts.map