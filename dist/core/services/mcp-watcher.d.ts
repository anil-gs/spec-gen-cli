/**
 * McpWatcher — incremental re-indexer for the MCP server's --watch mode.
 *
 * Watches source files for changes and incrementally updates:
 *   1. signatures in llm-context.json (always)
 *   2. vector index (only when embed: true and an embedding server is reachable)
 *
 * The call graph is deliberately excluded — rebuilding it requires full
 * tree-sitter analysis of all call sites and is too expensive for a watch loop.
 * It stays current via the post-commit hook (spec-gen analyze --force --embed).
 */
export interface McpWatcherOptions {
    /** Absolute path to the project root being watched */
    rootPath: string;
    /** Absolute path to .spec-gen/analysis/ — where llm-context.json lives */
    outputPath?: string;
    /** Milliseconds to debounce file-change events (default: 400) */
    debounceMs?: number;
    /** Extra glob patterns to ignore in addition to defaults */
    ignore?: string[];
}
export declare class McpWatcher {
    private readonly rootPath;
    private readonly outputPath;
    private readonly debounceMs;
    private readonly ignore;
    private fsWatcher?;
    private timers;
    private running;
    constructor(options: McpWatcherOptions);
    start(): Promise<void>;
    stop(): Promise<void>;
    private scheduleChange;
    /**
     * Re-index a single changed file.
     * Exposed for unit testing without needing a real file watcher.
     */
    handleChange(absPath: string): Promise<void>;
    private reEmbed;
}
//# sourceMappingURL=mcp-watcher.d.ts.map