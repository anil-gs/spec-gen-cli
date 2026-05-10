/**
 * Mapping Generator
 *
 * Builds a requirement→function mapping artifact from pipeline results and
 * the dependency graph. Written to .spec-gen/analysis/mapping.json.
 *
 * Enables refactoring workflows: dead code detection, naming normalization.
 */
import { writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SIMILARITY_CONTAINMENT_SCORE, SIMILARITY_TOKEN_OVERLAP_WEIGHT, HEURISTIC_MATCH_MIN_SCORE, MAX_HEURISTIC_MATCHES_PER_OP, SPEC_GEN_DIR, SPEC_GEN_ANALYSIS_SUBDIR, OPENSPEC_DIR, ARTIFACT_MAPPING, } from '../../constants.js';
// ============================================================================
// HELPERS
// ============================================================================
/** Normalize a name for fuzzy matching: lowercase, alphanumeric only */
function normalize(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}
/** Split camelCase/PascalCase into tokens for better matching */
function tokenize(name) {
    return name
        .replace(/([A-Z])/g, ' $1')
        .toLowerCase()
        .split(/[\s_-]+/)
        .filter(Boolean);
}
/** Score similarity between an operation name and a function name */
function similarityScore(operationName, functionName) {
    const opNorm = normalize(operationName);
    const fnNorm = normalize(functionName);
    // Exact normalized match
    if (opNorm === fnNorm)
        return 1.0;
    // Containment
    if (fnNorm.includes(opNorm) || opNorm.includes(fnNorm))
        return SIMILARITY_CONTAINMENT_SCORE;
    // Token overlap
    const opTokens = new Set(tokenize(operationName));
    const fnTokens = new Set(tokenize(functionName));
    const intersection = [...opTokens].filter(t => fnTokens.has(t)).length;
    const union = new Set([...opTokens, ...fnTokens]).size;
    if (union === 0)
        return 0;
    return (intersection / union) * SIMILARITY_TOKEN_OVERLAP_WEIGHT;
}
/**
 * Maximum cosine distance to accept a semantic match.
 * Equivalent to cosine similarity >= 0.65 (distance = 1 - similarity).
 */
const SEMANTIC_MAX_DISTANCE = 0.35;
export class MappingGenerator {
    rootPath;
    openspecPath;
    semanticSearch;
    constructor(rootPath, openspecPath = OPENSPEC_DIR, semanticSearch) {
        this.rootPath = rootPath;
        this.openspecPath = openspecPath;
        this.semanticSearch = semanticSearch;
    }
    /** Semantic lookup: returns FunctionRefs matched by vector similarity */
    async semanticMatch(query, exportIndex) {
        if (!this.semanticSearch)
            return [];
        let results;
        try {
            results = await this.semanticSearch(query, 5);
        }
        catch {
            return [];
        }
        const matched = [];
        for (const r of results.filter(r => r.score <= SEMANTIC_MAX_DISTANCE)) {
            const refs = exportIndex.get(r.record.name);
            if (refs && refs.length > 0) {
                for (const ref of refs) {
                    matched.push({ ...ref, confidence: 'semantic' });
                }
            }
        }
        return matched.slice(0, MAX_HEURISTIC_MATCHES_PER_OP);
    }
    async generate(pipeline, depGraph) {
        // Build export index: name → list of FunctionRef (multiple files can export same name)
        const exportIndex = new Map();
        for (const node of depGraph.nodes) {
            const relPath = node.file.path;
            for (const exp of node.exports) {
                if (exp.isType)
                    continue; // skip type-only exports
                const ref = {
                    name: exp.name,
                    file: relPath,
                    line: exp.line,
                    kind: exp.kind,
                    confidence: 'llm', // placeholder, overwritten below
                };
                const existing = exportIndex.get(exp.name) ?? [];
                existing.push(ref);
                exportIndex.set(exp.name, existing);
            }
        }
        const mappings = [];
        const mappedFunctionNames = new Set(); // track name+file combos
        for (const service of pipeline.services) {
            const domain = service.domain || 'core';
            const specFile = `${this.openspecPath}/specs/${domain.toLowerCase()}/spec.md`;
            for (const op of service.operations) {
                const functions = [];
                // 1. LLM-provided functionName — direct lookup
                if (op.functionName && op.functionName.trim()) {
                    const refs = exportIndex.get(op.functionName.trim());
                    if (refs && refs.length > 0) {
                        for (const ref of refs) {
                            functions.push({ ...ref, confidence: 'llm' });
                            mappedFunctionNames.add(`${ref.name}::${ref.file}`);
                        }
                    }
                }
                // 2. Semantic fallback — vector similarity on operation name + description
                if (functions.length === 0) {
                    const query = op.description ? `${op.name} ${op.description}` : op.name;
                    const semanticRefs = await this.semanticMatch(query, exportIndex);
                    for (const ref of semanticRefs) {
                        functions.push(ref);
                        mappedFunctionNames.add(`${ref.name}::${ref.file}`);
                    }
                }
                // 3. Heuristic fallback — find best matching export(s)
                if (functions.length === 0) {
                    const scored = [];
                    for (const [name, refs] of exportIndex) {
                        const score = similarityScore(op.name, name);
                        if (score >= HEURISTIC_MATCH_MIN_SCORE) {
                            for (const ref of refs) {
                                scored.push({ ref, score });
                            }
                        }
                    }
                    scored.sort((a, b) => b.score - a.score);
                    const top = scored.slice(0, MAX_HEURISTIC_MATCHES_PER_OP);
                    for (const { ref } of top) {
                        functions.push({ ...ref, confidence: 'heuristic' });
                        mappedFunctionNames.add(`${ref.name}::${ref.file}`);
                    }
                }
                mappings.push({
                    requirement: op.name,
                    service: service.name,
                    domain,
                    specFile,
                    functions,
                });
            }
            // Sub-spec operations: map each sub-component's operations to its callee function
            for (const sub of service.subSpecs ?? []) {
                // The callee is a direct LLM-identified function name — prefer exact match
                const calleeRefs = exportIndex.get(sub.callee) ?? [];
                for (const op of sub.operations ?? []) {
                    const functions = [];
                    // 1. LLM-provided callee — direct lookup
                    if (calleeRefs.length > 0) {
                        for (const ref of calleeRefs) {
                            functions.push({ ...ref, confidence: 'llm' });
                            mappedFunctionNames.add(`${ref.name}::${ref.file}`);
                        }
                    }
                    // 2. Semantic fallback
                    if (functions.length === 0) {
                        const query = op.description ? `${op.name} ${op.description}` : op.name;
                        const semanticRefs = await this.semanticMatch(query, exportIndex);
                        for (const ref of semanticRefs) {
                            functions.push(ref);
                            mappedFunctionNames.add(`${ref.name}::${ref.file}`);
                        }
                    }
                    // 3. Heuristic fallback on operation name
                    if (functions.length === 0) {
                        const scored = [];
                        for (const [name, refs] of exportIndex) {
                            const score = similarityScore(op.name, name);
                            if (score >= HEURISTIC_MATCH_MIN_SCORE) {
                                for (const ref of refs)
                                    scored.push({ ref, score });
                            }
                        }
                        scored.sort((a, b) => b.score - a.score);
                        for (const { ref } of scored.slice(0, MAX_HEURISTIC_MATCHES_PER_OP)) {
                            functions.push({ ...ref, confidence: 'heuristic' });
                            mappedFunctionNames.add(`${ref.name}::${ref.file}`);
                        }
                    }
                    mappings.push({
                        requirement: op.name,
                        service: `${service.name}/${sub.name}`,
                        domain,
                        specFile,
                        functions,
                    });
                }
            }
        }
        // Orphan functions: exported, non-type, not referenced in any mapping
        const orphanFunctions = [];
        for (const [name, refs] of exportIndex) {
            for (const ref of refs) {
                if (!mappedFunctionNames.has(`${name}::${ref.file}`)) {
                    orphanFunctions.push({ ...ref, confidence: 'heuristic' });
                }
            }
        }
        const artifact = {
            generatedAt: new Date().toISOString(),
            mappings,
            orphanFunctions,
            stats: {
                totalRequirements: mappings.length,
                mappedRequirements: mappings.filter(m => m.functions.length > 0).length,
                totalExportedFunctions: [...exportIndex.values()].reduce((s, refs) => s + refs.length, 0),
                orphanCount: orphanFunctions.length,
            },
        };
        await this.write(artifact);
        return artifact;
    }
    async write(artifact) {
        const outPath = join(this.rootPath, SPEC_GEN_DIR, SPEC_GEN_ANALYSIS_SUBDIR, ARTIFACT_MAPPING);
        await writeFile(outPath, JSON.stringify(artifact, null, 2), 'utf-8');
    }
    /** Load an existing mapping artifact */
    static async load(rootPath) {
        try {
            const content = await readFile(join(rootPath, SPEC_GEN_DIR, SPEC_GEN_ANALYSIS_SUBDIR, ARTIFACT_MAPPING), 'utf-8');
            return JSON.parse(content);
        }
        catch {
            return null;
        }
    }
}
//# sourceMappingURL=mapping-generator.js.map