/**
 * spec-gen generate — programmatic API
 *
 * Generates OpenSpec specification files from analysis results using LLM.
 * No side effects (no process.exit, no console.log).
 */
import type { GenerateApiOptions, GenerateResult } from './types.js';
/**
 * Generate OpenSpec specification files from analysis results using LLM.
 *
 * @throws Error if no spec-gen configuration found
 * @throws Error if no analysis found
 * @throws Error if no LLM API key found
 * @throws Error if LLM API connectivity fails
 * @throws Error if pipeline fails
 */
export declare function specGenGenerate(options?: GenerateApiOptions): Promise<GenerateResult>;
//# sourceMappingURL=generate.d.ts.map