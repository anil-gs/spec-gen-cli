/**
 * Deterministic Extractor
 *
 * Generates facts.json (consolidated symbols, APIs, flows) and
 * prompts.json (structured LLM-ready context) from analysis results.
 *
 * No LLM calls — purely deterministic extraction from static analysis.
 */
import { join, relative } from 'node:path';
/**
 * Build facts.json — a consolidated view of everything static analysis knows.
 */
export function generateFacts(repoMap, depGraph, artifacts) {
    const cg = artifacts.llmContext?.callGraph ?? { nodes: [], edges: [], hubFunctions: [], entryPoints: [], stats: {} };
    const rs = artifacts.repoStructure ?? {};
    const rootPath = repoMap.metadata.rootPath || process.cwd();
    // Build function registry: index by id for quick lookup
    const fnById = new Map();
    for (const node of cg.nodes ?? []) {
        fnById.set(node.id, node);
    }
    const hubIds = new Set((cg.hubFunctions ?? []).map(h => h.id));
    const entryIds = new Set((cg.entryPoints ?? []).map(e => e.id));
    // Symbols: all functions from call graph enriched with entry/hub markers
    const symbols = (cg.nodes ?? []).map(node => ({
        id: node.id,
        name: node.name,
        file: relativize(node.filePath, rootPath),
        className: node.className ?? null,
        signature: node.signature ?? null,
        docstring: node.docstring ?? null,
        language: node.language ?? null,
        isAsync: node.isAsync ?? false,
        isEntryPoint: entryIds.has(node.id),
        isHub: hubIds.has(node.id),
        fanIn: node.fanIn ?? 0,
        fanOut: node.fanOut ?? 0,
    }));
    // API endpoints from route inventory
    const apiEndpoints = (rs.routeInventory?.routes ?? []).map(r => ({
        method: r.method ?? 'GET',
        path: r.path ?? '',
        handler: r.handler ?? null,
        framework: r.framework ?? null,
        file: r.file ?? null,
    }));
    // Database schemas
    const databaseSchemas = (rs.schemas ?? []).map(s => ({
        name: s.name ?? s.table ?? '',
        type: s.orm ?? 'unknown',
        file: s.file ?? null,
        fields: (s.fields ?? s.columns ?? []).map(f => ({
            name: f.name ?? '',
            type: f.type ?? 'unknown',
            required: f.required ?? f.nullable === false ?? false,
        })),
    }));
    // Environment variables
    const envVars = (rs.envVars ?? []).map(e => ({
        name: e.name ?? '',
        required: e.required ?? false,
        hasDefault: e.hasDefault ?? false,
        files: (e.files ?? []).map(f => relativize(f, rootPath)),
    }));
    // File-level dependency edges
    const dependencies = (depGraph.edges ?? []).map(e => ({
        from: relativize(e.from ?? e.source ?? '', rootPath),
        to: relativize(e.to ?? e.target ?? '', rootPath),
        type: e.type ?? 'import',
    }));
    // Function-level call edges
    const callEdges = (cg.edges ?? []).map(e => ({
        caller: e.callerId ?? '',
        callee: e.calleeId ?? e.calleeName ?? '',
        calleeName: e.calleeName ?? null,
        kind: e.kind ?? 'calls',
        callType: e.callType ?? null,
        line: e.line ?? null,
    }));
    // Entry points
    const entryPoints = (rs.entryPoints ?? []).map(ep => ({
        file: relativize(ep.file ?? '', rootPath),
        type: ep.type ?? 'application-entry',
        initializes: ep.initializes ?? [],
    }));
    // Hub functions
    const hubFunctions = (cg.hubFunctions ?? []).map(h => ({
        id: h.id ?? '',
        name: h.name ?? '',
        file: relativize(h.filePath ?? '', rootPath),
        fanIn: h.fanIn ?? 0,
        fanOut: h.fanOut ?? 0,
    }));
    // Domains
    const domains = (rs.domains ?? []).map(d => ({
        name: d.name ?? '',
        files: (d.files ?? []).map(f => relativize(f, rootPath)),
        entities: d.entities ?? [],
        keyFile: d.keyFile ? relativize(d.keyFile, rootPath) : null,
    }));
    // Architecture layers
    const layers = (rs.architecture?.layers ?? []).map(l => ({
        name: l.name ?? '',
        purpose: l.purpose ?? '',
        fileCount: (l.files ?? []).length,
        representativeFile: l.representativeFile ? relativize(l.representativeFile, rootPath) : null,
    }));
    return {
        version: '1',
        generatedAt: new Date().toISOString(),
        project: {
            name: rs.projectName ?? repoMap.metadata.projectName ?? '',
            type: rs.projectType ?? repoMap.metadata.projectType ?? 'unknown',
            frameworks: rs.frameworks ?? [],
            architecture: {
                pattern: rs.architecture?.pattern ?? 'unknown',
                layers,
            },
        },
        statistics: {
            totalFiles: repoMap.summary.totalFiles ?? 0,
            analyzedFiles: repoMap.summary.analyzedFiles ?? 0,
            totalFunctions: cg.stats?.totalNodes ?? 0,
            totalCallEdges: cg.stats?.totalEdges ?? 0,
            totalDomains: domains.length,
            totalApiEndpoints: apiEndpoints.length,
            totalSchemas: databaseSchemas.length,
            totalEnvVars: envVars.length,
        },
        symbols,
        apiEndpoints,
        databaseSchemas,
        envVars,
        dependencies,
        callEdges,
        entryPoints,
        hubFunctions,
        domains,
    };
}
/**
 * Build prompts.json — structured LLM-ready context grouped by generation stage.
 */
export function generatePrompts(repoMap, depGraph, artifacts) {
    const rs = artifacts.repoStructure ?? {};
    const cg = artifacts.llmContext?.callGraph ?? { nodes: [], hubFunctions: [], entryPoints: [], stats: {} };
    const rootPath = repoMap.metadata.rootPath || process.cwd();
    // Stage 1: Project Survey
    const surveyContext = {
        project: {
            name: rs.projectName ?? repoMap.metadata.projectName ?? '',
            type: rs.projectType ?? repoMap.metadata.projectType ?? 'unknown',
        },
        frameworks: rs.frameworks ?? [],
        architecture: {
            pattern: rs.architecture?.pattern ?? 'unknown',
            layers: (rs.architecture?.layers ?? []).map(l => l.name),
        },
        languages: repoMap.summary.languages?.slice(0, 5).map(l => l.language) ?? [],
        envVars: (rs.envVars ?? []).map(e => e.name).slice(0, 20),
        entryPoints: (rs.entryPoints ?? []).map(e => ({
            file: relativize(e.file ?? '', rootPath),
            type: e.type,
        })),
        domains: (rs.domains ?? []).map(d => ({
            name: d.name,
            fileCount: (d.files ?? []).length,
            entities: d.entities,
        })),
    };
    const surveyPrompt = `You are analyzing a ${surveyContext.project.type} project named "${surveyContext.project.name}". ` +
        `Identify the main purpose, core domains, and key architectural characteristics.`;
    // Stage 2: Entity Extraction — per-file context from phase2_deep
    const entityFileContext = (artifacts.llmContext?.phase2_deep?.files ?? []).map(f => ({
        path: f.path,
        content: f.content ?? '',
        tokenEstimate: f.tokens ?? 0,
    }));
    const entityPrompt = 'Extract all entities, their properties, relationships, and behaviors from the file samples above.';
    // Stage 3: Architecture Synthesis
    const archContext = {
        hubFunctions: (cg.hubFunctions ?? []).slice(0, 10).map(h => ({
            name: h.name,
            file: relativize(h.filePath ?? '', rootPath),
            fanIn: h.fanIn,
            fanOut: h.fanOut,
        })),
        entryPoints: (cg.entryPoints ?? []).slice(0, 10).map(e => ({
            name: e.name,
            file: relativize(e.filePath ?? '', rootPath),
        })),
        stats: cg.stats ?? {},
    };
    const archPrompt = `Synthesize the system architecture from ${archContext.stats.totalNodes ?? 0} functions ` +
        `across ${archContext.hubFunctions.length} hub functions and ${archContext.entryPoints.length} entry points.`;
    // Also include full call graph as context
    const callGraphContext = {
        nodes: (cg.nodes ?? []).map(n => ({
            id: n.id,
            name: n.name,
            file: relativize(n.filePath ?? '', rootPath),
            className: n.className ?? null,
            signature: n.signature ?? null,
            fanIn: n.fanIn ?? 0,
            fanOut: n.fanOut ?? 0,
        })),
        edges: (cg.edges ?? []).map(e => ({
            callerId: e.callerId,
            calleeId: e.calleeId,
            kind: e.kind ?? 'calls',
        })),
        hubFunctions: (cg.hubFunctions ?? []).length,
        entryPoints: (cg.entryPoints ?? []).length,
    };
    return {
        version: '1',
        generatedAt: new Date().toISOString(),
        project: surveyContext.project,
        stages: [
            {
                id: 'survey',
                stage: 1,
                purpose: 'Project categorization and high-level overview',
                context: surveyContext,
                prompt: surveyPrompt,
                expectedOutput: 'Project name, type, primary domains, architecture pattern, key technologies',
            },
            {
                id: 'entity-extraction',
                stage: 2,
                purpose: 'Core function and entity extraction from significant files',
                fileContext: entityFileContext,
                prompt: entityPrompt,
                expectedOutput: 'Entities with properties, relationships, and key behaviors per domain',
            },
            {
                id: 'architecture',
                stage: 3,
                purpose: 'System architecture synthesis from call graph and dependency analysis',
                context: archContext,
                callGraph: callGraphContext,
                prompt: archPrompt,
                expectedOutput: 'Architecture pattern, data flow, layer boundaries, key integration points',
            },
        ],
    };
}
// ============================================================================
// HELPERS
// ============================================================================
/**
 * Convert an absolute path to a project-relative path.
 * If the path is already relative or outside the project, return as-is.
 */
function relativize(absPath, rootPath) {
    if (!absPath || !rootPath)
        return absPath ?? '';
    const rel = relative(rootPath, absPath);
    // If relative() returns a path starting with '..' or is absolute,
    // the file is outside the project root — return as-is
    if (rel.startsWith('..') || rel.startsWith('/')) {
        return absPath;
    }
    return rel;
}
