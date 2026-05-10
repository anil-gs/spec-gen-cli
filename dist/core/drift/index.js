/**
 * Drift detection module
 *
 * Detects when code changes diverge from existing OpenSpec specifications.
 */
export { getChangedFiles, getFileDiff, getCommitMessages, isGitRepository, getCurrentBranch, resolveBaseRef, classifyFile } from './git-diff.js';
export { buildSpecMap, matchFileToDomains, getSpecContent, parseSpecHeader, parseSpecReferences, inferDomainFromPath, buildADRMap, parseADRRelated } from './spec-mapper.js';
export { detectDrift, detectGaps, detectStaleSpecs, detectUncoveredFiles, detectOrphanedSpecs, isSpecRelevantChange, computeSeverity, extractChangedSpecDomains, enhanceGapsWithLLM, detectADRGaps, detectADROrphaned, extractChangedADRIds } from './drift-detector.js';
//# sourceMappingURL=index.js.map