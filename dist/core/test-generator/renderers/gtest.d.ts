/**
 * Google Test renderer
 * Produces C++ test files using the Google Test (GTest) framework.
 */
import type { ParsedScenario } from '../../../types/test-generator.js';
import type { ThenMatch } from '../then-matchers.js';
export declare function renderGtest(domain: string, requirement: string, scenarios: ParsedScenario[], matchesByScenario: ThenMatch[][]): string;
//# sourceMappingURL=gtest.d.ts.map