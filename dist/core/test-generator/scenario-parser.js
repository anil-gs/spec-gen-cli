/**
 * Scenario Parser
 *
 * Reads OpenSpec spec files and extracts ParsedScenario objects.
 * Extends specGenGetSpecRequirements to also parse the full G/W/T structure
 * from each "#### Scenario:" block within requirement sections.
 *
 * Mapping enrichment:
 *   If .spec-gen/analysis/mapping.json exists, each scenario is enriched with
 *   FunctionRef[] for the matching requirement (confidence ≥ heuristic).
 */
import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { SPEC_GEN_DIR, SPEC_GEN_ANALYSIS_SUBDIR, ARTIFACT_MAPPING, OPENSPEC_DIR, OPENSPEC_SPECS_SUBDIR, } from '../../constants.js';
import { fileExists } from '../../utils/command-helpers.js';
const DEFAULT_ANNOTATION = {
    skip: false,
    tags: [],
    priority: 'normal',
};
/**
 * Parse a `<!-- spec-gen-test: ... -->` comment immediately following a
 * `#### Scenario:` heading. Returns default values if no annotation present.
 *
 * Supported keys:
 *   skip              flag (presence = true)
 *   skip=true|false
 *   reason="…"        skip reason (only meaningful when skip is set)
 *   tags=smoke,regression
 *   priority=high|normal|low
 */
function parseAnnotation(lines) {
    // Look at the first few non-empty body lines for an HTML comment annotation
    for (const line of lines.slice(0, 3)) {
        const trimmed = line.trim();
        const m = trimmed.match(/^<!--\s*spec-gen-test:\s*(.*?)\s*-->$/i);
        if (!m)
            continue;
        const raw = m[1];
        const result = { skip: false, tags: [], priority: 'normal' };
        // key=value pairs (value may be quoted)
        const pairs = raw.matchAll(/(\w+)(?:=(?:"([^"]*?)"|([^\s"]+)))?/g);
        for (const pair of pairs) {
            const key = pair[1].toLowerCase();
            const value = (pair[2] ?? pair[3] ?? '').trim();
            switch (key) {
                case 'skip':
                    result.skip = value === '' || value.toLowerCase() !== 'false';
                    break;
                case 'reason':
                    result.skipReason = value;
                    break;
                case 'tags':
                    result.tags = value.split(',').map((t) => t.trim()).filter(Boolean);
                    break;
                case 'priority':
                    if (value === 'high' || value === 'low')
                        result.priority = value;
                    break;
            }
        }
        return result;
    }
    return { ...DEFAULT_ANNOTATION };
}
// ============================================================================
// HELPERS
// ============================================================================
/** Slugify a string to kebab-case for file names */
export function toKebabCase(str) {
    return str
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[\s_]+/g, '-')
        .replace(/[^a-zA-Z0-9-]/g, '')
        .toLowerCase();
}
/** Extract bullet text from lines like "- **GIVEN** ..." or "- **given** ..." */
function extractBullets(lines, keyword) {
    const upper = keyword.toUpperCase();
    const results = [];
    for (const line of lines) {
        // Match: - **GIVEN** text  OR  - **given** text  OR  - GIVEN: text
        const m = line.match(new RegExp(`^\\s*[-*]\\s*\\*{0,2}${upper}\\*{0,2}:?\\s*(.+)`, 'i'));
        if (m) {
            results.push(m[1].trim());
        }
    }
    return results;
}
/** Check if a scenario block has a complete G/W/T */
function isComplete(given, when, then) {
    return given.length > 0 && when.length > 0 && then.length > 0;
}
// ============================================================================
// MAPPING LOADER
// ============================================================================
async function loadMapping(rootPath) {
    const map = new Map();
    const mappingPath = join(rootPath, SPEC_GEN_DIR, SPEC_GEN_ANALYSIS_SUBDIR, ARTIFACT_MAPPING);
    if (!(await fileExists(mappingPath)))
        return map;
    try {
        const raw = JSON.parse(await readFile(mappingPath, 'utf-8'));
        const entries = raw?.mappings ?? [];
        for (const entry of entries) {
            if (!entry.requirement || !Array.isArray(entry.functions))
                continue;
            const refs = entry.functions.map((f) => ({
                name: f.name,
                file: f.file,
                line: f.line,
                confidence: f.confidence ?? 'heuristic',
            }));
            map.set(entry.requirement.toLowerCase(), refs);
        }
    }
    catch {
        // Silently ignore malformed mapping
    }
    return map;
}
// ============================================================================
// SPEC FILE WALKER
// ============================================================================
async function findSpecFiles(specsDir, domains) {
    const results = [];
    if (!(await fileExists(specsDir)))
        return results;
    let entries;
    try {
        entries = await readdir(specsDir);
    }
    catch {
        return results;
    }
    for (const entry of entries) {
        // Each entry is a domain directory (or overview, architecture, etc.)
        if (domains && domains.length > 0) {
            const domainLower = entry.toLowerCase();
            const filtered = domains.map((d) => d.toLowerCase());
            if (!filtered.includes(domainLower))
                continue;
        }
        const specFile = join(specsDir, entry, 'spec.md');
        if (await fileExists(specFile)) {
            results.push({ domain: entry, path: specFile });
        }
    }
    return results;
}
// ============================================================================
// CORE PARSER
// ============================================================================
/**
 * Parse all scenarios from OpenSpec spec files.
 *
 * @param opts.rootPath        Project root (default: process.cwd())
 * @param opts.domains         If set, only parse these domains
 * @param opts.excludeDomains  Skip these domains even if included above
 * @param opts.tags            If set, only include scenarios that carry ALL these tags
 * @param opts.limit           Maximum number of scenarios to return (applied after filters)
 * @param opts.includeSkipped  If true, include scenarios marked skip=true (default: false)
 */
export async function parseScenarios(opts) {
    const rootPath = opts.rootPath ?? process.cwd();
    const specsDir = join(rootPath, OPENSPEC_DIR, OPENSPEC_SPECS_SUBDIR);
    const excludeSet = new Set((opts.excludeDomains ?? []).map((d) => d.toLowerCase()));
    const requiredTags = opts.tags ?? [];
    const [specFiles, mappingMap] = await Promise.all([
        findSpecFiles(specsDir, opts.domains),
        loadMapping(rootPath),
    ]);
    const scenarios = [];
    for (const { domain, path: specPath } of specFiles) {
        // Domain-level exclusion
        if (excludeSet.has(domain.toLowerCase()))
            continue;
        let content;
        try {
            content = await readFile(specPath, 'utf-8');
        }
        catch {
            continue;
        }
        const specFileRel = specPath.replace(resolve(rootPath) + '/', '');
        // Split into requirement sections (### Requirement: <name>)
        const reqSections = content.split(/^###\s+Requirement:\s*/m);
        for (let ri = 1; ri < reqSections.length; ri++) {
            const reqBlock = reqSections[ri];
            const reqLines = reqBlock.split('\n');
            const requirement = reqLines[0].trim();
            if (!requirement)
                continue;
            const functions = mappingMap.get(requirement.toLowerCase()) ?? [];
            // Split into scenario sections (#### Scenario: <name>)
            const scenarioSections = reqBlock.split(/^####\s+Scenario:\s*/m);
            for (let si = 1; si < scenarioSections.length; si++) {
                const scenBlock = scenarioSections[si];
                const scenLines = scenBlock.split('\n');
                const scenarioName = scenLines[0].trim();
                if (!scenarioName)
                    continue;
                const bodyLines = scenLines.slice(1);
                const given = extractBullets(bodyLines, 'given');
                const when = extractBullets(bodyLines, 'when');
                const then = extractBullets(bodyLines, 'then');
                if (!isComplete(given, when, then)) {
                    // Incomplete G/W/T — skip silently (caller may log)
                    continue;
                }
                // Parse inline annotation (<!-- spec-gen-test: ... -->)
                const annotation = parseAnnotation(bodyLines);
                // Filter: skipped scenarios (unless caller explicitly wants them)
                if (annotation.skip && !opts.includeSkipped)
                    continue;
                // Filter: tag-based inclusion
                if (requiredTags.length > 0) {
                    const hasAll = requiredTags.every((t) => annotation.tags.includes(t));
                    if (!hasAll)
                        continue;
                }
                scenarios.push({
                    domain,
                    specFile: specFileRel,
                    requirement,
                    scenarioName,
                    given,
                    when,
                    then,
                    mappedFunctions: functions,
                    skip: annotation.skip,
                    skipReason: annotation.skipReason,
                    tags: annotation.tags,
                    priority: annotation.priority,
                });
                if (opts.limit && scenarios.length >= opts.limit) {
                    return scenarios;
                }
            }
        }
    }
    return scenarios;
}
//# sourceMappingURL=scenario-parser.js.map