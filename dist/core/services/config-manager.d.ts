/**
 * Configuration management service
 *
 * Handles reading/writing .spec-gen/config.json and openspec/config.yaml
 */
import type { ProjectType, SpecGenConfig } from '../../types/index.js';
/**
 * OpenSpec config.yaml structure
 */
export interface OpenSpecConfig {
    schema?: string;
    context?: string;
    'spec-gen'?: {
        generatedAt?: string;
        domains?: string[];
        confidence?: number;
        sourceProject?: string;
    };
    [key: string]: unknown;
}
/**
 * Get default spec-gen configuration
 */
export declare function getDefaultConfig(projectType: ProjectType, openspecPath: string): SpecGenConfig;
/**
 * Read spec-gen configuration from .spec-gen/config.json
 */
export declare function readSpecGenConfig(rootPath: string): Promise<SpecGenConfig | null>;
/**
 * Write spec-gen configuration to .spec-gen/config.json
 */
export declare function writeSpecGenConfig(rootPath: string, config: SpecGenConfig): Promise<void>;
/**
 * Check if spec-gen config already exists
 */
export declare function specGenConfigExists(rootPath: string): Promise<boolean>;
/**
 * Read OpenSpec config.yaml if it exists
 */
export declare function readOpenSpecConfig(openspecPath: string): Promise<OpenSpecConfig | null>;
/**
 * Write OpenSpec config.yaml
 */
export declare function writeOpenSpecConfig(openspecPath: string, config: OpenSpecConfig): Promise<void>;
/**
 * Check if openspec directory exists
 */
export declare function openspecDirExists(openspecPath: string): Promise<boolean>;
/**
 * Check if openspec/config.yaml exists
 */
export declare function openspecConfigExists(openspecPath: string): Promise<boolean>;
/**
 * Create minimal OpenSpec directory structure
 */
export declare function createOpenSpecStructure(openspecPath: string): Promise<void>;
/**
 * Merge existing OpenSpec config with spec-gen metadata
 */
export declare function mergeOpenSpecConfig(existing: OpenSpecConfig | null, specGenMeta: OpenSpecConfig['spec-gen']): OpenSpecConfig;
//# sourceMappingURL=config-manager.d.ts.map