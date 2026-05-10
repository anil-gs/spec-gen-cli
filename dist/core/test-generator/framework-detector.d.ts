/**
 * Framework Detector
 *
 * Auto-detects the test framework used in a project by inspecting
 * well-known configuration files, without any LLM call.
 *
 * Detection order (first match wins):
 *   1. vitest     — package.json has vitest dependency
 *   2. playwright — package.json has @playwright/test dependency
 *   3. pytest     — pyproject.toml, setup.cfg, or pytest.ini exists
 *   4. gtest      — CMakeLists.txt contains GTest or googletest
 *   5. catch2     — CMakeLists.txt contains Catch2, or catch2 header exists
 *   → falls back to 'vitest' when nothing is detected
 */
import type { TestFramework } from '../../types/test-generator.js';
export declare function detectFramework(rootPath: string): Promise<TestFramework>;
//# sourceMappingURL=framework-detector.d.ts.map