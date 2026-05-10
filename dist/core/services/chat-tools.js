/**
 * Tool registry for the diagram chatbot.
 *
 * Each entry in CHAT_TOOLS maps a tool name to:
 *  - description / inputSchema  -- forwarded to the LLM as tool definitions
 *  - execute()                  -- calls the matching handler and returns
 *                                 { result, filePaths } where filePaths is
 *                                 the list of source files to highlight in
 *                                 the dependency graph.
 *
 * To add a future MCP tool: add one entry here pointing to any handler.
 */
import { handleGetCallGraph, handleGetSubgraph, handleAnalyzeImpact, handleGetCriticalHubs, handleGetGodFunctions, handleGetFileDependencies, handleTraceExecutionPath, } from './mcp-handlers/graph.js';
import { handleSearchCode, handleSuggestInsertionPoints, handleSearchSpecs, handleListSpecDomains, handleGetSpec, handleUnifiedSearch, } from './mcp-handlers/semantic.js';
import { handleGetArchitectureOverview, handleGetRefactorReport, handleGetDecisions, } from './mcp-handlers/analysis.js';
import { handleOrient } from './mcp-handlers/orient.js';
// ============================================================================
// HELPERS
// ============================================================================
/** Recursively extract file-path-looking values from tool results for highlighting. */
function extractFilePaths(obj) {
    if (!obj || typeof obj !== 'object')
        return [];
    const paths = [];
    const push = (v) => {
        if (typeof v === 'string' && v.includes('/'))
            paths.push(v);
    };
    const rec = (o) => {
        if (!o || typeof o !== 'object')
            return;
        if (Array.isArray(o)) {
            o.forEach(rec);
            return;
        }
        const r = o;
        for (const [k, v] of Object.entries(r)) {
            if (k === 'file' || k === 'filePath' || k === 'callerFile' || k === 'calleeFile') {
                push(v);
            }
            else if (typeof v === 'object') {
                rec(v);
            }
        }
    };
    rec(obj);
    return [...new Set(paths)];
}
// ============================================================================
// TOOL REGISTRY
// ============================================================================
export const CHAT_TOOLS = [
    // ── Orient (start here) ──────────────────────────────────────────────────
    {
        name: 'orient',
        description: 'START HERE. USE THIS WHEN: beginning any new task — "add X", "fix Y", "where does Z live?". ' +
            'Returns relevant functions, files, spec domains, call neighbours, and insertion points in ONE call. ' +
            'Replaces the need to chain search_code → search_specs → suggest_insertion_points manually.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                task: { type: 'string', description: 'Natural language description of the task' },
                limit: {
                    type: 'number',
                    description: 'Number of relevant functions to return (default: 5)',
                },
            },
            required: ['directory', 'task'],
        },
        async execute(directory, args) {
            const result = await handleOrient(args.directory ?? directory, args.task, args.limit ?? 5);
            const paths = [];
            if (result && typeof result === 'object') {
                const r = result;
                for (const f of r.relevantFiles ?? [])
                    paths.push(f);
            }
            return { result, filePaths: [...new Set(paths)] };
        },
    },
    // ── Architecture overview ────────────────────────────────────────────────
    {
        name: 'get_architecture_overview',
        description: 'USE THIS WHEN: the user asks "how is this project organized?", "what are the main ' +
            'components?", or wants a broad overview before diving in. ' +
            'Returns domain clusters, cross-cluster dependencies, global entry points, and critical ' +
            'hubs in one call — faster than reading package.json + directory tree yourself.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
            },
            required: ['directory'],
        },
        async execute(directory, args) {
            const result = await handleGetArchitectureOverview(args.directory ?? directory);
            const paths = [];
            if (result && typeof result === 'object') {
                const r = result;
                for (const ep of r.globalEntryPoints ?? []) {
                    if (ep.file)
                        paths.push(ep.file);
                }
                for (const hub of r.criticalHubs ?? []) {
                    if (hub.file)
                        paths.push(hub.file);
                }
            }
            return { result, filePaths: [...new Set(paths)] };
        },
    },
    // ── Call graph ───────────────────────────────────────────────────────────
    {
        name: 'get_call_graph',
        description: 'USE THIS WHEN: the user asks "which functions are called the most?", "what are ' +
            'the critical bottlenecks?", or "are there layer violations?". ' +
            'Returns hub functions, entry points, and architecture violations across all files — ' +
            'impossible to reconstruct by reading individual files.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
            },
            required: ['directory'],
        },
        async execute(directory, args) {
            const result = await handleGetCallGraph(args.directory ?? directory);
            return { result, filePaths: extractFilePaths(result) };
        },
    },
    // ── Subgraph ─────────────────────────────────────────────────────────────
    {
        name: 'get_subgraph',
        description: 'USE THIS WHEN: the user needs to trace calls from or to a specific function — ' +
            '"what does X call?", "who calls Y?", "show me the call chain for Z". ' +
            'More targeted than get_call_graph. Works across all files without you having to ' +
            'grep through each one.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                functionName: { type: 'string', description: 'Function name (exact or partial match)' },
                direction: {
                    type: 'string',
                    enum: ['downstream', 'upstream', 'both'],
                    description: 'Direction (default: downstream)',
                },
                maxDepth: { type: 'number', description: 'BFS depth limit (default: 3)' },
            },
            required: ['directory', 'functionName'],
        },
        async execute(directory, args) {
            const result = await handleGetSubgraph(args.directory ?? directory, args.functionName, args.direction ?? 'downstream', args.maxDepth ?? 3, 'json');
            return { result, filePaths: extractFilePaths(result) };
        },
    },
    // ── Execution path tracing ───────────────────────────────────────────────
    {
        name: 'trace_execution_path',
        description: 'USE THIS WHEN debugging: "how does request X reach function Y?", ' +
            '"which call chain produced this error?", "is there a path from A to B?". ' +
            'Returns all paths ordered by hop count. Complements get_subgraph (neighbourhood) ' +
            'with point-to-point tracing.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                entryFunction: { type: 'string', description: 'Starting function name (exact or partial)' },
                targetFunction: { type: 'string', description: 'Target function name (exact or partial)' },
                maxDepth: { type: 'number', description: 'Max path length in hops (default: 6)' },
                maxPaths: { type: 'number', description: 'Max paths returned (default: 10)' },
            },
            required: ['directory', 'entryFunction', 'targetFunction'],
        },
        async execute(directory, args) {
            const result = await handleTraceExecutionPath(args.directory ?? directory, args.entryFunction, args.targetFunction, args.maxDepth ?? 6, args.maxPaths ?? 10);
            return { result, filePaths: extractFilePaths(result) };
        },
    },
    // ── Impact analysis ──────────────────────────────────────────────────────
    {
        name: 'analyze_impact',
        description: 'USE THIS WHEN: the user asks "what breaks if I change X?", "what\'s the blast radius ' +
            'of modifying Y?", or "is it safe to refactor Z?". ' +
            'Returns risk score, fan-in/out, and full upstream/downstream call chains — ' +
            'gives the complete picture without reading every caller file.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                symbol: { type: 'string', description: 'Function name to analyse (exact or partial)' },
                depth: { type: 'number', description: 'Chain depth (default: 2)' },
            },
            required: ['directory', 'symbol'],
        },
        async execute(directory, args) {
            const result = await handleAnalyzeImpact(args.directory ?? directory, args.symbol, args.depth ?? 2);
            return { result, filePaths: extractFilePaths(result) };
        },
    },
    // ── Critical hubs ────────────────────────────────────────────────────────
    {
        name: 'get_critical_hubs',
        description: 'USE THIS WHEN: the user asks "what\'s the most central code?", "what should I ' +
            'refactor to reduce coupling?", or "which functions are shared the most?". ' +
            'Lists the highest fan-in functions — modifying them has the widest blast radius.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                limit: { type: 'number', description: 'Maximum hubs to return (default: 10)' },
                minFanIn: { type: 'number', description: 'Minimum fan-in threshold (default: 3)' },
            },
            required: ['directory'],
        },
        async execute(directory, args) {
            const result = await handleGetCriticalHubs(args.directory ?? directory, args.limit ?? 10, args.minFanIn ?? 3);
            return { result, filePaths: extractFilePaths(result) };
        },
    },
    // ── God functions ────────────────────────────────────────────────────────
    {
        name: 'get_god_functions',
        description: 'USE THIS WHEN: the user asks "which functions do too much?", "what are the worst ' +
            'SRP violations?", or "which functions should be split?". ' +
            'Finds high fan-out orchestrators — the functions most likely to need decomposition.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                filePath: { type: 'string', description: 'Optional: restrict to a specific file' },
                fanOutThreshold: { type: 'number', description: 'Minimum fan-out (default: 8)' },
            },
            required: ['directory'],
        },
        async execute(directory, args) {
            const result = await handleGetGodFunctions(args.directory ?? directory, args.filePath, args.fanOutThreshold ?? 8);
            return { result, filePaths: extractFilePaths(result) };
        },
    },
    // ── Suggest insertion points ─────────────────────────────────────────────
    {
        name: 'suggest_insertion_points',
        description: 'USE THIS WHEN: the user asks "where should I add X?", "where\'s the best place to ' +
            'implement Y?", or "how do I integrate Z into the existing code?". ' +
            'Combines semantic search + call graph to find ranked candidates with context — ' +
            'far more targeted than grepping for similar patterns.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                description: { type: 'string', description: 'Natural language description of the feature' },
                limit: { type: 'number', description: 'Number of candidates (default: 5)' },
            },
            required: ['directory', 'description'],
        },
        async execute(directory, args) {
            const result = await handleSuggestInsertionPoints(args.directory ?? directory, args.description, args.limit ?? 5);
            const paths = [];
            if (result && typeof result === 'object') {
                const r = result;
                for (const c of r.candidates ?? []) {
                    if (c.filePath)
                        paths.push(c.filePath);
                }
            }
            return { result, filePaths: [...new Set(paths)] };
        },
    },
    // ── Semantic code search ─────────────────────────────────────────────────
    {
        name: 'search_code',
        description: "USE THIS WHEN: you don't know which file or function handles a concept — " +
            '"where is rate limiting implemented?", "which function validates tokens?", ' +
            '"what handles authentication?". Beats grep when the function name is unknown. ' +
            'Falls back to keyword search automatically if the embedding server is down.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                query: { type: 'string', description: 'Natural language search query' },
                limit: { type: 'number', description: 'Results to return (default: 10)' },
            },
            required: ['directory', 'query'],
        },
        async execute(directory, args) {
            const result = await handleSearchCode(args.directory ?? directory, args.query, args.limit ?? 10);
            const paths = [];
            if (result && typeof result === 'object') {
                const r = result;
                for (const res of r.results ?? []) {
                    if (res.filePath)
                        paths.push(res.filePath);
                }
            }
            return { result, filePaths: [...new Set(paths)] };
        },
    },
    // ── Spec semantic search (+ domain discovery when query is omitted) ──────
    {
        name: 'search_specs',
        description: 'USE THIS WHEN: the user asks "which spec covers X?", "what does the spec say about Y?", ' +
            '"which requirement describes Z?", or "what domains exist?". ' +
            'Omit query to list available spec domains. Provide a query to search by meaning. ' +
            'Returns linked source files for graph highlighting.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                query: {
                    type: 'string',
                    description: 'Natural language search query (omit to list domains)',
                },
                limit: { type: 'number', description: 'Results to return (default: 10)' },
                domain: { type: 'string', description: 'Filter by domain name (e.g. "auth", "analyzer")' },
                section: {
                    type: 'string',
                    description: 'Filter by section type: "requirements", "purpose", "design", "architecture", "entities"',
                },
            },
            required: ['directory'],
        },
        async execute(directory, args) {
            const dir = args.directory ?? directory;
            // No query → return domain list instead
            if (!args.query) {
                const result = await handleListSpecDomains(dir);
                return { result, filePaths: [] };
            }
            const result = await handleSearchSpecs(dir, args.query, args.limit ?? 10, args.domain, args.section);
            // linkedFiles arrays are returned per result -- collect all for graph highlighting
            const paths = [];
            if (result && typeof result === 'object') {
                const r = result;
                for (const res of r.results ?? []) {
                    for (const f of res.linkedFiles ?? [])
                        paths.push(f);
                }
            }
            return { result, filePaths: [...new Set(paths)] };
        },
    },
    // ── Unified search (code + specs) ──────────────────────────────────────
    {
        name: 'unified_search',
        description: 'USE THIS WHEN: the user asks to search across both code and specs — "find everything ' +
            'related to authentication", "show me code and specs for user validation", or "search ' +
            'for rate limiting implementation and requirements". ' +
            'Combines code and spec indexes with cross-scoring to boost results that are linked ' +
            'through bidirectional mappings. Results include provenance tags (code, spec, or both).',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                query: { type: 'string', description: 'Natural language search query' },
                limit: { type: 'number', description: 'Results to return (default: 10)' },
                language: {
                    type: 'string',
                    description: 'Filter by language (e.g., "TypeScript", "Python")',
                },
                domain: { type: 'string', description: 'Filter by spec domain (e.g., "auth", "analyzer")' },
                section: {
                    type: 'string',
                    description: 'Filter by spec section type: "requirements", "purpose", "design", etc.',
                },
            },
            required: ['directory', 'query'],
        },
        async execute(directory, args) {
            const result = await handleUnifiedSearch(args.directory ?? directory, args.query, args.limit ?? 10, args.language, args.domain, args.section);
            const paths = [];
            if (result && typeof result === 'object') {
                const r = result;
                for (const res of r.results ?? []) {
                    if (res.source?.filePath)
                        paths.push(res.source.filePath);
                }
            }
            return { result, filePaths: [...new Set(paths)] };
        },
    },
    // ── Get spec by domain ───────────────────────────────────────────────────
    {
        name: 'get_spec',
        description: 'USE THIS WHEN: the user asks to read a specific spec domain — "show me the auth ' +
            'spec", "what does the analyzer spec say?", "read the API spec". ' +
            'Returns the full spec content and the functions that implement it, in one call.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                domain: { type: 'string', description: 'Domain name, e.g. "auth" or "analyzer"' },
            },
            required: ['directory', 'domain'],
        },
        async execute(directory, args) {
            const result = await handleGetSpec(args.directory ?? directory, args.domain);
            return { result, filePaths: [] };
        },
    },
    // ── Get file dependencies ────────────────────────────────────────────────
    {
        name: 'get_file_dependencies',
        description: 'USE THIS WHEN: the user asks "what does file X import?", "what files depend on Y?", ' +
            'or when planning a refactor and needing to understand coupling before touching a file. ' +
            'Uses pre-computed in/out degree — no need to grep import statements across the codebase.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                filePath: {
                    type: 'string',
                    description: 'Relative file path, e.g. "src/core/analyzer/vector-index.ts"',
                },
                direction: {
                    type: 'string',
                    enum: ['imports', 'importedBy', 'both'],
                    description: '"imports", "importedBy", or "both" (default)',
                },
            },
            required: ['directory', 'filePath'],
        },
        async execute(directory, args) {
            const result = await handleGetFileDependencies(args.directory ?? directory, args.filePath, args.direction ?? 'both');
            const paths = [];
            if (result && typeof result === 'object') {
                const r = result;
                for (const dep of r.imports ?? []) {
                    if (dep.filePath)
                        paths.push(dep.filePath);
                }
                for (const dep of r.importedBy ?? []) {
                    if (dep.filePath)
                        paths.push(dep.filePath);
                }
            }
            return { result, filePaths: [...new Set(paths)] };
        },
    },
    // ── Architecture Decision Records ────────────────────────────────────────
    {
        name: 'get_decisions',
        description: 'USE THIS WHEN: the user asks "why was X decided?", "is there an ADR about Y?", ' +
            'or "what\'s the rationale behind Z?". Lists documented architectural decisions — ' +
            'gives the "why" that is not visible in the code itself.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
                query: { type: 'string', description: 'Optional text filter on title or content' },
            },
            required: ['directory'],
        },
        async execute(directory, args) {
            const result = await handleGetDecisions(args.directory ?? directory, args.query);
            return { result, filePaths: [] };
        },
    },
    // ── Refactor report ──────────────────────────────────────────────────────
    {
        name: 'get_refactor_report',
        description: 'USE THIS WHEN: the user asks "what should I clean up?", "what\'s the biggest ' +
            'technical debt?", or "what are the worst code quality issues?". ' +
            'Returns a prioritized list: unreachable code, hub overload, god functions, ' +
            'SRP violations, cyclic dependencies — all in one report.',
        inputSchema: {
            type: 'object',
            properties: {
                directory: { type: 'string', description: 'Absolute path to the project directory' },
            },
            required: ['directory'],
        },
        async execute(directory, args) {
            const result = await handleGetRefactorReport(args.directory ?? directory);
            return { result, filePaths: extractFilePaths(result) };
        },
    },
];
// ============================================================================
// HELPERS
// ============================================================================
/** Convert CHAT_TOOLS to the OpenAI function-calling format. */
export function toChatToolDefinitions() {
    return CHAT_TOOLS.map((t) => ({
        type: 'function',
        function: {
            name: t.name,
            description: t.description,
            parameters: t.inputSchema,
        },
    }));
}
//# sourceMappingURL=chat-tools.js.map