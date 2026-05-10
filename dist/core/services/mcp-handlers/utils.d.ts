/**
 * Shared utilities for MCP tool handlers.
 */
import type { LLMContext } from '../../analyzer/artifact-generator.js';
/**
 * Resolve and validate a user-supplied directory path.
 *
 * Ensures the path resolves to an existing directory, which prevents path
 * traversal attacks where a client supplies `"../../../../etc"` or a plain
 * file path instead of a project directory.
 */
export declare function validateDirectory(directory: string, maxDepth?: number): Promise<string>;
export declare function validateDirectoryImpl(directory: string, maxDepth?: number): Promise<string>;
export declare function validateDirectoryDepth(absDir: string, maxDepth: number): void;
/**
 * Strip common API key and token patterns from an error message before
 * returning it to MCP clients, to prevent secret leakage via error responses.
 *
 * @param err - The error to sanitize
 * @param format - Output format: "string" (default) or "json"
 * @returns Sanitized error as string or {message, code} object when format is "json"
 */
export declare function sanitizeMcpError(err: unknown, format?: 'string' | 'json'): string | {
    message: string;
    code: number;
};
/**
 * Resolve a user-supplied relative file path against a validated project root
 * and ensure the result stays within that root. Prevents path traversal via
 * `../` sequences.
 */
export declare function safeJoin(absDir: string, filePath: string): string;
export declare function readCachedContext(directory: string, timeout?: number): Promise<LLMContext | null>;
/** Compute a SHA-256 fingerprint of all source file mtimes+sizes under rootDir. */
export declare function computeProjectFingerprint(rootDir: string): Promise<string>;
/**
 * Returns true if the cached analysis matches the current source files.
 * Uses content-hash fingerprint when available; falls back to TTL check.
 */
export declare function isCacheFresh(directory: string): Promise<boolean>;
export interface MappingEntry {
    requirement: string;
    service: string;
    domain: string;
    specFile: string;
    functions: Array<{
        name: string;
        file: string;
        line: number;
        kind: string;
        confidence: string;
    }>;
}
export interface MappingIndex {
    /** filePath → list of mapping entries that reference it */
    byFile: Map<string, MappingEntry[]>;
    /** domain → list of mapping entries for that domain */
    byDomain: Map<string, MappingEntry[]>;
    entries: MappingEntry[];
}
/** Load and index mapping.json for bidirectional lookup. Returns null if not found. */
export declare function loadMappingIndex(absDir: string, retryCount?: number): Promise<MappingIndex | null>;
/** Clear the mapping cache. Useful for tests to reset state. */
export declare function clearMappingCache(): void;
/** Summarise which specs cover a given file path (for search_code enrichment). */
export declare function specsForFile(index: MappingIndex, filePath: string): Array<{
    requirement: string;
    domain: string;
    specFile: string;
}>;
/** Return functions that implement a given domain/specFile (for search_specs enrichment). */
export declare function functionsForDomain(index: MappingIndex, domain: string): Array<{
    name: string;
    file: string;
    line: number;
    kind: string;
    confidence: string;
    requirement: string;
}>;
//# sourceMappingURL=utils.d.ts.map