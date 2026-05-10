/**
 * Types for spec-driven test generation.
 *
 * These types flow through the test-generator pipeline:
 *   parseScenarios → matchThenClauses → renderTests → writeTestFiles
 * and the coverage pipeline:
 *   analyzeTestCoverage → TestCoverageReport
 */
/** Maps framework → generated file extension */
export const FRAMEWORK_EXTENSIONS = {
    vitest: '.spec.ts',
    playwright: '.spec.ts',
    pytest: '_test.py',
    gtest: '_test.cpp',
    catch2: '_test.cpp',
};
//# sourceMappingURL=test-generator.js.map