/**
 * MCP tool handlers for call-graph analysis:
 * get_call_graph, get_subgraph, analyze_impact, get_critical_hubs,
 * get_leaf_functions, get_low_risk_refactor_candidates, get_god_functions,
 * trace_execution_path.
 */
import type { SerializedCallGraph, FunctionNode } from '../../analyzer/call-graph.js';
/**
 * Build forward (caller→callees) and backward (callee→callers) adjacency maps
 * from a serialised call graph, returning both maps and a node lookup.
 *
 * Includes inheritance edges: parent class methods point forward to all child
 * class methods so blast-radius BFS propagates through the class hierarchy.
 */
export declare function buildAdjacency(cg: SerializedCallGraph): {
    nodeMap: Map<string, FunctionNode>;
    forward: Map<string, Set<string>>;
    backward: Map<string, Set<string>>;
};
/** BFS up to `maxDepth`. Returns a map of visited node-id → depth reached. */
export declare function bfs(seeds: string[], adjacency: Map<string, Set<string>>, maxDepth: number): Map<string, number>;
/**
 * Compute a risk score [0–100] for a node.
 *
 * Weights: fan-in × 4, fan-out × 2, isHub × 20, blastRadius × 1.5. Capped at 100.
 */
export declare function computeRiskScore(node: FunctionNode, blastRadius: number, isHub: boolean): number;
/** Derive a plain-language refactoring strategy from the risk profile. */
export declare function recommendStrategy(riskScore: number, fanIn: number, fanOut: number, isHub: boolean): {
    approach: string;
    rationale: string;
};
export declare function nodeToSummary(n: FunctionNode | undefined): {
    name: string;
    file: string;
    className: string | null;
    depth: number;
};
/**
 * Return the call graph summary from cached analysis.
 */
export declare function handleGetCallGraph(directory: string): Promise<unknown>;
/**
 * Extract a depth-limited subgraph centred on a named function.
 * Falls back to semantic search if no exact name match is found.
 */
export declare function handleGetSubgraph(directory: string, functionName: string, direction?: 'downstream' | 'upstream' | 'both', maxDepth?: number, format?: 'json' | 'mermaid'): Promise<unknown>;
/**
 * Deep impact analysis for a single symbol.
 * Falls back to semantic search if no exact name match is found.
 */
export declare function handleAnalyzeImpact(directory: string, symbol: string, depth?: number): Promise<unknown>;
/**
 * Return the N safest functions to refactor.
 */
export declare function handleGetLowRiskRefactorCandidates(directory: string, limit?: number, filePattern?: string): Promise<unknown>;
/**
 * Return leaf functions (fan-out === 0).
 */
export declare function handleGetLeafFunctions(directory: string, limit?: number, filePattern?: string, sortBy?: 'fanIn' | 'name' | 'file'): Promise<unknown>;
/**
 * Return critical hub functions ranked by composite criticality.
 */
export declare function handleGetCriticalHubs(directory: string, limit?: number, minFanIn?: number): Promise<unknown>;
/**
 * Detect god functions (high fan-out) and return their call-graph neighborhood.
 */
export declare function handleGetGodFunctions(directory: string, filePath?: string, fanOutThreshold?: number): Promise<unknown>;
/**
 * Return the file-level import dependencies for a given file.
 *
 * Uses the dependency-graph.json produced by `spec-gen analyze`.
 * direction:
 *   "imports"  — files this file depends on (outgoing edges)
 *   "importedBy" — files that depend on this file (incoming edges)
 *   "both"     — both directions
 */
export declare function handleGetFileDependencies(directory: string, filePath: string, direction?: 'imports' | 'importedBy' | 'both'): Promise<unknown>;
/**
 * Find all execution paths between two functions in the call graph.
 * Useful for debugging: "how does request X reach function Y?",
 * "which call chain produced this error?".
 *
 * Uses DFS with visited-set cycle detection. Returns paths ordered
 * by hop count (shortest first), capped at maxPaths.
 */
export declare function handleTraceExecutionPath(directory: string, entryFunction: string, targetFunction: string, maxDepth?: number, maxPaths?: number): Promise<unknown>;
//# sourceMappingURL=graph.d.ts.map