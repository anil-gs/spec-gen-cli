/**
 * Stage 3: Service Analysis
 *
 * Extracts services/modules from business logic files.
 */
import type { ExtractedEntity, ExtractedService, StageResult, PipelineContext, ProjectSurveyResult } from '../../../types/pipeline.js';
export declare function runStage3(pipeline: PipelineContext, survey: ProjectSurveyResult, entities: ExtractedEntity[], serviceFiles: Array<{
    path: string;
    content: string;
}>, onFile?: (i: number, total: number, file: string) => void): Promise<StageResult<ExtractedService[]>>;
//# sourceMappingURL=stage3-services.d.ts.map