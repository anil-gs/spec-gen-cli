/**
 * spec-gen test command
 *
 * Reports spec test coverage across the project by scanning test files
 * for spec-gen annotation tags:
 *
 *   // spec-gen: {"domain":"auth","requirement":"UserLogin","scenario":"SuccessfulLogin",...}
 *   # spec-gen: ...  (Python)
 *
 * Options:
 *   --discover      Extend coverage via semantic test title matching (requires --use-llm)
 *   --min-coverage  Exit 1 if effective coverage is below N% (CI gate)
 *   --domains       Limit report to specific domains
 *   --test-dirs     Directories to scan (default: spec-tests,src)
 *   --json          Machine-readable output
 *
 * To write tests with real assertions, use the spec-gen-write-tests skill
 * (Vibe: /spec-gen-write-tests, Cline: spec-gen-write-tests workflow).
 */
import { Command } from 'commander';
export declare const testCommand: Command;
//# sourceMappingURL=test.d.ts.map