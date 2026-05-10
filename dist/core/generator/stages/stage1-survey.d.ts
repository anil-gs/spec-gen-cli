/**
 * Stage 1: Project Survey
 *
 * Analyzes repository structure to categorize the project and identify key files.
 */
import type { LLMService } from '../../services/llm-service.js';
import type { PipelineOptions, ProjectSurveyResult, StageResult } from '../../../types/pipeline.js';
import type { LLMContext, RepoStructure } from '../../analyzer/artifact-generator.js';
export declare function runStage1(llm: LLMService, options: PipelineOptions, saveResult: (name: string, result: unknown) => Promise<void>, repoStructure: RepoStructure, llmContext: LLMContext): Promise<StageResult<ProjectSurveyResult>>;
/**
 * Single Stage 1 LLM call for one chunk of files/signatures.
 */
export declare function runStage1WithSection(llm: LLMService, options: PipelineOptions, saveResult: (name: string, result: unknown) => Promise<void>, repoStructure: RepoStructure, fileListingSection: string, isSignatures: boolean, llmContext: LLMContext): Promise<StageResult<ProjectSurveyResult>>;
/**
 * Merge multiple Stage 1 results (from chunked runs) into one.
 * Uses the highest-confidence result for metadata; concatenates + deduplicates file lists.
 */
export declare function mergeStage1Results(results: StageResult<ProjectSurveyResult>[]): StageResult<ProjectSurveyResult>;
//# sourceMappingURL=stage1-survey.d.ts.map