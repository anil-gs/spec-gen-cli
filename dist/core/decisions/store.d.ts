/**
 * Decision store — CRUD for .spec-gen/decisions/pending.json
 */
import type { PendingDecision, DecisionStore, DecisionStatus } from '../../types/index.js';
export declare function decisionsDir(rootPath: string): string;
export declare function loadDecisionStore(rootPath: string): Promise<DecisionStore>;
export declare function saveDecisionStore(rootPath: string, store: DecisionStore): Promise<void>;
/**
 * Merge incoming decisions into the store, deduplicating by id.
 * Existing decisions are never overwritten.
 */
export declare function upsertDecisions(store: DecisionStore, incoming: PendingDecision[]): DecisionStore;
/** Patch a single decision by id. Returns the updated store (not yet saved). */
export declare function patchDecision(store: DecisionStore, id: string, patch: Partial<PendingDecision>): DecisionStore;
export declare function getDecisionsByStatus(store: DecisionStore, status: DecisionStatus): PendingDecision[];
export declare function getDecisionCount(store: DecisionStore): number;
/** Stable 8-char ID derived from session + domain + title. */
export declare function makeDecisionId(sessionId: string, domain: string, title: string): string;
/** Generate a new session ID for a commit cycle. */
export declare function newSessionId(): string;
//# sourceMappingURL=store.d.ts.map