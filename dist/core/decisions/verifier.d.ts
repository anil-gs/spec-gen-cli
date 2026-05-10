/**
 * Decision verifier
 *
 * Cross-checks consolidated decisions against the actual git diff to:
 *  - "verified"  — decision has clear code evidence
 *  - "phantom"   — recorded but no matching change found in diff
 *  - "missing"   — significant diff change not covered by any decision
 */
import type { LLMService } from '../services/llm-service.js';
import type { PendingDecision } from '../../types/index.js';
export interface VerificationResult {
    verified: PendingDecision[];
    phantom: PendingDecision[];
    missing: Array<{
        file: string;
        description: string;
    }>;
}
export declare function verifyDecisions(decisions: PendingDecision[], diff: string, llm: LLMService, commitMessages?: string): Promise<VerificationResult>;
//# sourceMappingURL=verifier.d.ts.map