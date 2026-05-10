/**
 * Maps drift results to the test files that cover the affected domains.
 * Scans test files for // spec-gen: {JSON} metadata tags (written by spec-gen test).
 * No LLM required.
 */
import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileExists } from '../../utils/command-helpers.js';
// ============================================================================
// INTERNALS
// ============================================================================
const TEST_FILE_EXTENSIONS = /\.(spec|test)\.[tj]sx?$|_test\.(py|cpp|cc)$|^test_.*\.py$/;
const TAG_REGEX = /(?:\/\/|#)\s*spec-gen:\s*(\{[^\n]+\})/g;
async function walkTestFiles(dir) {
    const results = [];
    if (!(await fileExists(dir)))
        return results;
    async function walk(current) {
        let entries;
        try {
            entries = await readdir(current);
        }
        catch {
            return;
        }
        for (const entry of entries) {
            if (['node_modules', '.git', 'dist', 'build'].includes(entry))
                continue;
            const full = join(current, entry);
            if (TEST_FILE_EXTENSIONS.test(entry)) {
                results.push(full);
            }
            else if (!entry.includes('.')) {
                await walk(full);
            }
        }
    }
    await walk(dir);
    return results;
}
async function scanDomainTags(absPath) {
    let content;
    try {
        content = await readFile(absPath, 'utf-8');
    }
    catch {
        return [];
    }
    const domains = new Set();
    TAG_REGEX.lastIndex = 0;
    let m;
    while ((m = TAG_REGEX.exec(content)) !== null) {
        try {
            const tag = JSON.parse(m[1]);
            if (typeof tag.domain === 'string')
                domains.add(tag.domain.toLowerCase());
        }
        catch { /* malformed tag */ }
    }
    return [...domains];
}
// ============================================================================
// MAIN
// ============================================================================
export async function suggestTestsForDrift(driftResult, rootPath, testDirs = ['spec-tests', 'src']) {
    const absRoot = resolve(rootPath);
    // Extract the set of drifted domains from the drift result
    const driftedDomains = new Set(driftResult.issues
        .map((i) => i.domain)
        .filter((d) => typeof d === 'string' && d.length > 0)
        .map((d) => d.toLowerCase()));
    if (driftedDomains.size === 0) {
        return { domains: [], allFiles: [] };
    }
    // Walk test directories and collect all test files
    const allTestFiles = [];
    for (const dir of testDirs) {
        const absDir = join(absRoot, dir);
        allTestFiles.push(...(await walkTestFiles(absDir)));
    }
    // For each test file, check which domains it covers
    const filesByDomain = new Map();
    const scenarioCountByDomain = new Map();
    await Promise.all(allTestFiles.map(async (absPath) => {
        const coveredDomains = await scanDomainTags(absPath);
        const relPath = absPath.replace(absRoot + '/', '');
        for (const domain of coveredDomains) {
            if (!driftedDomains.has(domain))
                continue;
            if (!filesByDomain.has(domain))
                filesByDomain.set(domain, new Set());
            filesByDomain.get(domain).add(relPath);
            scenarioCountByDomain.set(domain, (scenarioCountByDomain.get(domain) ?? 0) + 1);
        }
    }));
    // Build result, ordered by domain name
    const domains = [...filesByDomain.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([domain, files]) => ({
        domain,
        testFiles: [...files].sort(),
        scenarioCount: scenarioCountByDomain.get(domain) ?? 0,
    }));
    const allFiles = [...new Set(domains.flatMap((d) => d.testFiles))];
    return { domains, allFiles };
}
//# sourceMappingURL=test-suggester.js.map