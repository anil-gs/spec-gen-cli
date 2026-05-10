/**
 * Decision store — CRUD for .spec-gen/decisions/pending.json
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { logger } from '../../utils/logger.js';
import { SPEC_GEN_DIR, SPEC_GEN_DECISIONS_SUBDIR, DECISIONS_PENDING_FILE, } from '../../constants.js';
import { fileExists } from '../../utils/command-helpers.js';
export function decisionsDir(rootPath) {
    return join(rootPath, SPEC_GEN_DIR, SPEC_GEN_DECISIONS_SUBDIR);
}
export async function loadDecisionStore(rootPath) {
    const path = join(decisionsDir(rootPath), DECISIONS_PENDING_FILE);
    if (!(await fileExists(path))) {
        return emptyStore();
    }
    try {
        const raw = await readFile(path, 'utf-8');
        return JSON.parse(raw);
    }
    catch (err) {
        const code = err.code;
        if (code !== 'ENOENT') {
            logger.warning(`decisions store: failed to read ${path} (${err.message}) — starting fresh`);
        }
        return emptyStore();
    }
}
export async function saveDecisionStore(rootPath, store) {
    const dir = decisionsDir(rootPath);
    await mkdir(dir, { recursive: true });
    const updated = { ...store, updatedAt: new Date().toISOString() };
    await writeFile(join(dir, DECISIONS_PENDING_FILE), JSON.stringify(updated, null, 2) + '\n', 'utf-8');
}
/**
 * Merge incoming decisions into the store, deduplicating by id.
 * Existing decisions are never overwritten.
 */
export function upsertDecisions(store, incoming) {
    const byId = new Map(store.decisions.map((d) => [d.id, d]));
    for (const d of incoming) {
        if (!byId.has(d.id))
            byId.set(d.id, d);
    }
    return { ...store, decisions: [...byId.values()] };
}
/** Patch a single decision by id. Returns the updated store (not yet saved). */
export function patchDecision(store, id, patch) {
    return {
        ...store,
        decisions: store.decisions.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    };
}
export function getDecisionsByStatus(store, status) {
    return store.decisions.filter((d) => d.status === status);
}
export function getDecisionCount(store) {
    return store.decisions.length;
}
/** Stable 8-char ID derived from session + domain + title. */
export function makeDecisionId(sessionId, domain, title) {
    return createHash('sha256').update(`${sessionId}:${domain}:${title}`).digest('hex').slice(0, 8);
}
/** Generate a new session ID for a commit cycle. */
export function newSessionId() {
    return createHash('sha256').update(`${Date.now()}-${Math.random()}`).digest('hex').slice(0, 12);
}
function emptyStore() {
    return {
        version: '1',
        sessionId: newSessionId(),
        updatedAt: new Date().toISOString(),
        decisions: [],
    };
}
//# sourceMappingURL=store.js.map