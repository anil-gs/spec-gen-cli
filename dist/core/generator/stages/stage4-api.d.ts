/**
 * Stage 4: API Extraction
 *
 * Extracts API endpoints from route/controller files.
 */
import type { ExtractedEndpoint, StageResult, PipelineContext } from '../../../types/pipeline.js';
export declare function runStage4(pipeline: PipelineContext, apiFiles: Array<{
    path: string;
    content: string;
}>, onFile?: (i: number, total: number, file: string) => void): Promise<StageResult<ExtractedEndpoint[]>>;
//# sourceMappingURL=stage4-api.d.ts.map