/**
 * Git diff integration for drift detection
 *
 * Shells out to git to determine what files changed between the current
 * working tree and a base ref (typically main/master).
 */
import type { ChangedFile } from '../../types/index.js';
export interface GitDiffOptions {
    rootPath: string;
    baseRef: string;
    pathFilter?: string[];
    includeUnstaged: boolean;
}
export interface GitDiffResult {
    resolvedBase: string;
    files: ChangedFile[];
    hasUnstagedChanges: boolean;
    currentBranch: string;
}
/**
 * Classify a file path as test/config/generated
 */
export declare function classifyFile(filePath: string): Pick<ChangedFile, 'isTest' | 'isConfig' | 'isGenerated' | 'extension'>;
/**
 * Check if a file is a skippable binary/lock file
 */
export declare function isSkippableFile(filePath: string): boolean;
/**
 * Check if the given path is a git repository
 */
export declare function isGitRepository(rootPath: string): Promise<boolean>;
/**
 * Get the current branch name
 */
export declare function getCurrentBranch(rootPath: string): Promise<string>;
/**
 * Validate a user-supplied git ref to prevent unexpected git argument injection.
 * Allows branch/tag names, SHA hashes, relative refs (HEAD~1, @{upstream}), and
 * the empty-tree SHA. Rejects refs containing shell metacharacters or null bytes.
 */
export declare function validateGitRef(ref: string): void;
/**
 * Resolve a base ref, falling back through main → master → HEAD~1
 */
export declare function resolveBaseRef(rootPath: string, preferredRef: string): Promise<string>;
/**
 * Get the unified diff content for a specific file against a base ref.
 * Returns the diff text, truncated to maxChars to fit LLM context windows.
 */
export declare function getFileDiff(rootPath: string, filePath: string, baseRef: string, maxChars?: number): Promise<string>;
/**
 * Get commit messages between baseRef and HEAD as a single string.
 * Returns empty string if no commits or git fails.
 */
export declare function getCommitMessages(rootPath: string, baseRef: string): Promise<string>;
/**
 * Get changed files between working tree and a base ref
 */
export declare function getChangedFiles(options: GitDiffOptions): Promise<GitDiffResult>;
//# sourceMappingURL=git-diff.d.ts.map