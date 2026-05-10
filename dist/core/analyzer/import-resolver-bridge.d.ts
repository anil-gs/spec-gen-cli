/**
 * ImportResolverBridge — cross-language import resolution for call graph enrichment.
 *
 * Builds a per-file map of { localName → resolvedSourceFilePath } so that Pass 2
 * of CallGraphBuilder.build() can prefer the imported file when multiple candidates
 * share the same function name.
 *
 * TypeScript / JavaScript / Python are handled via import-parser.ts (existing).
 * Go, Rust, Ruby, Java get lightweight regex parsers here.
 */
import type { FileAnalysis } from './import-parser.js';
/** filePath → Map<localName, resolvedSourceFilePath> */
export type ImportMap = Map<string, Map<string, string>>;
/** Build an ImportMap from TS/JS/Python FileAnalysis objects (from import-parser). */
export declare function buildImportMap(analyses: FileAnalysis[]): ImportMap;
/**
 * Given a caller file and a callee name, return the source file the name was
 * imported from (if known), or undefined.
 */
export declare function findCalleeFileViaImport(importMap: ImportMap, callerFilePath: string, calleeName: string): string | undefined;
export declare function parseGoImports(filePath: string, content: string, allFilePaths: string[]): Map<string, string>;
export declare function parseRustImports(_filePath: string, content: string, allFilePaths: string[]): Map<string, string>;
export declare function parseRubyImports(filePath: string, content: string, allFilePaths: string[]): Map<string, string>;
export declare function parseJavaImports(content: string, allFilePaths: string[]): Map<string, string>;
//# sourceMappingURL=import-resolver-bridge.d.ts.map