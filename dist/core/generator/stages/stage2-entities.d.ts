/**
 * Stage 2: Entity Extraction
 *
 * Extracts core data models/entities from schema files.
 */
import type { ExtractedEntity, StageResult, PipelineContext, ProjectSurveyResult } from '../../../types/pipeline.js';
export declare function runStage2(pipeline: PipelineContext, survey: ProjectSurveyResult, schemaFiles: Array<{
    path: string;
    content: string;
}>, onFile?: (i: number, total: number, file: string) => void): Promise<StageResult<ExtractedEntity[]>>;
//# sourceMappingURL=stage2-entities.d.ts.map