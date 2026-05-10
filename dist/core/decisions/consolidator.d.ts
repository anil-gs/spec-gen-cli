/**
 * Decision consolidator
 *
 * Calls LLM to merge/resolve draft decisions from a session into a clean set.
 * Resolves contradictions and collapses superseded decisions.
 */
import type { LLMService } from '../services/llm-service.js';
import type { PendingDecision, DecisionStore, SpecMap } from '../../types/index.js';
export interface ConsolidateResult {
    decisions: PendingDecision[];
    supersededIds: string[];
}
export declare function consolidateDrafts(store: DecisionStore, llm: LLMService, specMap?: SpecMap): Promise<ConsolidateResult>;
//# sourceMappingURL=consolidator.d.ts.map