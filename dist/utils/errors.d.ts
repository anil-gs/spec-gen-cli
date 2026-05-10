/**
 * Custom error classes for spec-gen with helpful user-facing messages
 */
export type ErrorCode = 'NO_API_KEY' | 'NOT_A_REPOSITORY' | 'OPENSPEC_EXISTS' | 'ANALYSIS_TOO_OLD' | 'NO_HIGH_VALUE_FILES' | 'LLM_RATE_LIMIT' | 'OPENSPEC_VALIDATION_FAILED' | 'ANALYSIS_FAILED' | 'GENERATION_FAILED' | 'VERIFICATION_FAILED' | 'CONFIG_NOT_FOUND' | 'INVALID_CONFIG' | 'FILE_WRITE_ERROR' | 'FILE_READ_ERROR' | 'DRIFT_DETECTED' | 'NO_SPECS_FOUND' | 'UNKNOWN_ERROR';
/**
 * Base error class for spec-gen with code and suggestion
 */
export declare class SpecGenError extends Error {
    code: ErrorCode;
    suggestion?: string | undefined;
    constructor(message: string, code: ErrorCode, suggestion?: string | undefined);
    /**
     * Format error for CLI display with color support
     */
    format(useColor?: boolean): string;
}
/**
 * Error factory functions with predefined messages and suggestions
 */
export declare const errors: {
    noApiKey(): SpecGenError;
    notARepository(): SpecGenError;
    openspecExists(path: string): SpecGenError;
    analysisTooOld(ageHours: number): SpecGenError;
    noHighValueFiles(): SpecGenError;
    llmRateLimit(attempt: number, maxAttempts: number): SpecGenError;
    openspecValidationFailed(details?: string): SpecGenError;
    analysisFailed(reason: string): SpecGenError;
    generationFailed(reason: string): SpecGenError;
    verificationFailed(reason: string): SpecGenError;
    configNotFound(path: string): SpecGenError;
    invalidConfig(path: string, details?: string): SpecGenError;
    fileWriteError(path: string, reason?: string): SpecGenError;
    fileReadError(path: string, reason?: string): SpecGenError;
    driftDetected(issueCount: number): SpecGenError;
    noSpecsFound(): SpecGenError;
    unknown(error: unknown): SpecGenError;
};
/**
 * Type guard to check if an error is a SpecGenError
 */
export declare function isSpecGenError(error: unknown): error is SpecGenError;
/**
 * Format any error for CLI display
 */
export declare function formatError(error: unknown, useColor?: boolean): string;
/**
 * Handle errors in CLI commands by formatting and logging them
 */
export declare function handleError(error: unknown, exit?: boolean): never | void;
//# sourceMappingURL=errors.d.ts.map