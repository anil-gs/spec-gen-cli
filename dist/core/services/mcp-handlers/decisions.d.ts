/**
 * MCP tool handlers: decisions
 *
 * record_decision      — agent records an architectural decision during dev
 * list_decisions       — list pending/approved/all decisions
 * approve_decision     — approve a decision for syncing
 * reject_decision      — reject a decision
 * sync_decisions       — write approved decisions to spec.md files
 */
export declare function handleRecordDecision(directory: string, title: string, rationale: string, consequences?: string, affectedFiles?: string[], supersedes?: string): Promise<unknown>;
export declare function handleListDecisions(directory: string, status?: string): Promise<unknown>;
export declare function handleApproveDecision(directory: string, id: string, note?: string): Promise<unknown>;
export declare function handleRejectDecision(directory: string, id: string, note?: string): Promise<unknown>;
export declare function handleSyncDecisions(directory: string, dryRun?: boolean, id?: string): Promise<unknown>;
//# sourceMappingURL=decisions.d.ts.map