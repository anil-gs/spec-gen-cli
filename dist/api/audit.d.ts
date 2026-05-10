/**
 * spec-gen audit — programmatic API
 *
 * Compares current codebase state to the spec snapshot to report coverage gaps.
 * No LLM required.
 */
import type { AuditReport } from '../types/index.js';
import type { AuditApiOptions } from './types.js';
export declare function specGenAudit(options?: AuditApiOptions): Promise<AuditReport>;
//# sourceMappingURL=audit.d.ts.map