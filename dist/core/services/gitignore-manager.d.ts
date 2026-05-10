/**
 * Gitignore management service
 *
 * Handles adding entries to .gitignore
 */
/**
 * Check if .gitignore exists
 */
export declare function gitignoreExists(rootPath: string): Promise<boolean>;
/**
 * Read .gitignore content
 */
export declare function readGitignore(rootPath: string): Promise<string | null>;
/**
 * Check if an entry is already in .gitignore
 */
export declare function isInGitignore(rootPath: string, entry: string): Promise<boolean>;
/**
 * Add an entry to .gitignore
 */
export declare function addToGitignore(rootPath: string, entry: string, comment?: string): Promise<boolean>;
/**
 * Create .gitignore with initial entries
 */
export declare function createGitignore(rootPath: string, entries: {
    entry: string;
    comment?: string;
}[]): Promise<void>;
//# sourceMappingURL=gitignore-manager.d.ts.map