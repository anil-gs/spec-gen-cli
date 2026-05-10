/**
 * spec-gen init — programmatic API
 *
 * Detects project type and creates spec-gen configuration.
 * No side effects (no process.exit, no console.log).
 */
import type { InitApiOptions, InitResult } from './types.js';
/**
 * Initialize spec-gen in a project directory.
 *
 * Creates `.spec-gen/config.json`, the `openspec/` directory structure,
 * and updates `.gitignore`.
 *
 * @throws Error if openspec path is outside project root
 * @throws Error if config exists and force is false
 */
export declare function specGenInit(options?: InitApiOptions): Promise<InitResult>;
//# sourceMappingURL=init.d.ts.map