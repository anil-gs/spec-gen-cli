/**
 * Digest generator — converts OpenSpec markdown files into a plain-English
 * summary for human review.  Source spec files are never modified.
 */
export interface DigestScenario {
    name: string;
    summary: string;
}
export interface DigestRequirement {
    name: string;
    scenarios: DigestScenario[];
}
export interface DigestDomain {
    name: string;
    description: string;
    requirements: DigestRequirement[];
}
export interface DigestResult {
    domains: DigestDomain[];
    totalRequirements: number;
    totalScenarios: number;
}
export declare function generateDigest(opts: {
    rootPath: string;
    domains?: string[];
    openspecDir?: string;
}): Promise<DigestResult>;
export declare function renderDigestMarkdown(result: DigestResult): string;
//# sourceMappingURL=digest-generator.d.ts.map