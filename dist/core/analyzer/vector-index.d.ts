/**
 * VectorIndex
 *
 * Builds and queries a LanceDB vector index over the call graph functions.
 * Each function is represented by a document combining its signature, docstring,
 * file path, language, and topological metadata (fanIn/fanOut, hub, entry point).
 *
 * Storage: <outputDir>/vector-index/  (LanceDB database folder)
 * Table name: "functions"
 *
 * Usage:
 *   // Build (after spec-gen analyze --embed)
 *   await VectorIndex.build(outputDir, nodes, signatures, hubIds, entryPointIds, embedSvc);
 *
 *   // Search
 *   const results = await VectorIndex.search(outputDir, "authenticate user with JWT", embedSvc);
 */
import type { FunctionNode } from './call-graph.js';
import type { FileSignatureMap } from './signature-extractor.js';
import type { EmbeddingService } from './embedding-service.js';
export interface FunctionRecord {
    id: string;
    name: string;
    filePath: string;
    className: string;
    language: string;
    signature: string;
    docstring: string;
    fanIn: number;
    fanOut: number;
    isHub: boolean;
    isEntryPoint: boolean;
    /** Concatenated text used for embedding */
    text: string;
    /** Embedding vector */
    vector: number[];
}
export interface SearchResult {
    record: Omit<FunctionRecord, 'vector'>;
    /**
     * Relevance score.  For hybrid search (default): RRF score, higher = more relevant.
     * For dense-only search: cosine distance from LanceDB, lower = more similar.
     */
    score: number;
}
export declare class VectorIndex {
    /**
     * Build (or rebuild) the vector index from call graph nodes + signatures.
     *
     * When `incremental` is true and an existing index is found, only functions
     * whose text has changed since the last build are re-embedded.  Unchanged
     * functions reuse their cached vectors.  Pass `incremental: false` (or omit
     * when no index exists) to do a full rebuild.
     *
     * Returns a summary of how many functions were embedded vs reused.
     */
    static build(outputDir: string, nodes: FunctionNode[], signatures: FileSignatureMap[], hubIds: Set<string>, entryPointIds: Set<string>, embedSvc: EmbeddingService, 
    /** Optional map of filePath → source content for skeleton-based body indexing */
    fileContents?: Map<string, string>, 
    /** When true, reuse cached vectors for unchanged functions */
    incremental?: boolean): Promise<{
        embedded: number;
        reused: number;
    }>;
    /**
     * Hybrid search over the index: dense (ANN) + sparse (BM25) merged via RRF.
     *
     * Dense recall fetches top `limit*5` candidates from the vector index.
     * Sparse recall scores the full corpus with BM25 (cached per session).
     * Reciprocal Rank Fusion (RRF) combines both rankings into a single list.
     *
     * Set `hybrid: false` to use dense-only search (original behaviour).
     * Returns up to `limit` results sorted by relevance (highest first).
     */
    static search(outputDir: string, query: string, embedSvc: EmbeddingService | null | undefined, opts?: {
        limit?: number;
        language?: string;
        minFanIn?: number;
        /** Enable hybrid dense+sparse retrieval via RRF (default: true when embedSvc available) */
        hybrid?: boolean;
    }): Promise<SearchResult[]>;
    /**
     * BM25-only search: used when no embedding service is available.
     * Scores the full corpus with BM25 and returns the top `limit` results.
     */
    private static _bm25Only;
    /**
     * Returns true if a vector index has been built for this output directory.
     */
    static exists(outputDir: string): boolean;
}
//# sourceMappingURL=vector-index.d.ts.map