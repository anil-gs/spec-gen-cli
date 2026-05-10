/**
 * Call Graph Analyzer
 *
 * Performs static analysis of function calls across source files using tree-sitter.
 * Supports TypeScript/JavaScript, Python, Go, Rust, Ruby, Java, Swift — no LLM, pure AST.
 *
 * Produces:
 *  - FunctionNode[]  — all identified functions/methods
 *  - CallEdge[]      — resolved function→function call relationships
 *  - Hub functions   — high-fanIn nodes (called by many others)
 *  - Entry points    — functions with no internal callers
 *  - Layer violations — cross-layer calls in the wrong direction
 */
import type { ImportMap } from './import-resolver-bridge.js';
export type EdgeConfidence = 'self_cls' | 'type_inference' | 'import' | 'http_endpoint' | 'same_file' | 'name_only' | 'type_name' | 'external';
/** Broad relationship kind */
export type EdgeKind = 'calls' | 'tested_by';
/** Semantic nature of the call at the call site */
export type CallType = 'direct' | 'method' | 'awaited' | 'constructor';
export interface FunctionNode {
    /** Unique ID: "filepath::ClassName.methodName" or "filepath::functionName" */
    id: string;
    name: string;
    filePath: string;
    className?: string;
    isAsync: boolean;
    language: string;
    /** Byte offset range in source (for call attribution) */
    startIndex: number;
    endIndex: number;
    fanIn: number;
    fanOut: number;
    /** First meaningful line of the doc comment / docstring, extracted from AST positions */
    docstring?: string;
    /** Declaration line(s) up to opening brace/colon, whitespace-normalized */
    signature?: string;
    /** True for synthetic nodes representing unresolved external/stdlib calls (e.g. fetch, https.request) */
    isExternal?: boolean;
    /** Classification of external node — used to filter stdlib noise from views */
    externalKind?: ExternalKind;
    /** True for nodes whose source file is a test file (*.test.ts, *_test.py, etc.) */
    isTest?: boolean;
    /** 1-based line number of the function start (computed from startIndex at build time) */
    startLine?: number;
    /** 1-based line number of the function end (computed from endIndex at build time) */
    endLine?: number;
    /** Label-propagation community ID (canonical node id of the community representative) */
    communityId?: string;
    /** Human-readable community label (name of the hub function in the community) */
    communityLabel?: string;
}
/** Broad category of an external (unresolved) call */
export type ExternalKind = 'http' | 'database' | 'filesystem' | 'stdlib' | 'unknown';
export interface CallEdge {
    callerId: string;
    /** Resolved callee ID */
    calleeId: string;
    /** Raw name as it appears in source */
    calleeName: string;
    line?: number;
    confidence: EdgeConfidence;
    /** Broad relationship kind — omitted on legacy/pre-existing edges, treated as 'calls' */
    kind?: EdgeKind;
    /** Semantic call type; only set when kind === 'calls' */
    callType?: CallType;
}
export interface LayerViolation {
    callerId: string;
    calleeId: string;
    callerLayer: string;
    calleeLayer: string;
    reason: string;
}
/**
 * A class or interface as a structural unit, grouping its methods.
 * Derived from FunctionNode.className after the call graph is built.
 */
export interface ClassNode {
    /** Unique ID: first filePath where the class is seen + "::" + className */
    id: string;
    name: string;
    filePath: string;
    language: string;
    /** Direct parent class names (from `extends` / Python base / C++ base) */
    parentClasses: string[];
    /** Implemented interfaces (TypeScript `implements`, Java `implements`) */
    interfaces: string[];
    /** IDs of FunctionNode members that belong to this class */
    methodIds: string[];
    /** Sum of method fanIn values */
    fanIn: number;
    /** Sum of method fanOut values */
    fanOut: number;
    /** True for synthetic file-level module nodes (free functions grouped by file) */
    isModule?: boolean;
}
/**
 * An inheritance or implementation edge between two ClassNodes in the graph.
 */
export interface InheritanceEdge {
    id: string;
    /** ClassNode id of the parent / base / interface */
    parentId: string;
    /** ClassNode id of the child / derived / implementor */
    childId: string;
    kind: 'extends' | 'implements' | 'embeds';
}
export interface CallGraphResult {
    nodes: Map<string, FunctionNode>;
    edges: CallEdge[];
    /** Class-level structural nodes, derived from FunctionNode.className grouping */
    classes: ClassNode[];
    /** Inheritance / implementation edges between ClassNodes */
    inheritanceEdges: InheritanceEdge[];
    /** Functions with fanIn >= HUB_THRESHOLD */
    hubFunctions: FunctionNode[];
    /** Functions with no internal callers (fanIn === 0) */
    entryPoints: FunctionNode[];
    layerViolations: LayerViolation[];
    stats: {
        totalNodes: number;
        totalEdges: number;
        avgFanIn: number;
        avgFanOut: number;
    };
}
/** Serializable version (Maps replaced by arrays) for JSON storage */
export interface SerializedCallGraph {
    nodes: FunctionNode[];
    edges: CallEdge[];
    classes: ClassNode[];
    inheritanceEdges: InheritanceEdge[];
    hubFunctions: FunctionNode[];
    entryPoints: FunctionNode[];
    layerViolations: LayerViolation[];
    stats: CallGraphResult['stats'];
}
export declare class CallGraphBuilder {
    /**
     * Build a call graph from a list of source files.
     *
     * @param files       Source files with path, content, and language
     * @param layers      Optional layer map { layerName: [path prefix, ...] }
     * @param importMap   Optional per-file import map (from ImportResolverBridge)
     */
    build(files: Array<{
        path: string;
        content: string;
        language: string;
    }>, layers?: Record<string, string[]>, importMap?: ImportMap): Promise<CallGraphResult>;
    private detectLayerViolations;
}
export declare function serializeCallGraph(result: CallGraphResult): SerializedCallGraph;
//# sourceMappingURL=call-graph.d.ts.map