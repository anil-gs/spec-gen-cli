/**
 * spec-gen setup command
 *
 * Installs workflow skills and agent integration files into the current project.
 * Unlike `analyze --ai-configs` (which generates project-specific context files),
 * `setup` copies static workflow assets that are the same for every project:
 *
 *   - Mistral Vibe skills  -> .vibe/skills/spec-gen-{name}/SKILL.md      (8 skills)
 *   - Cline workflows      -> .clinerules/workflows/spec-gen-{name}.md
 *   - Claude Code skills   -> .claude/skills/spec-gen-{name}/SKILL.md    (8 skills)
 *   - OpenCode skills      -> .opencode/skills/spec-gen-{name}/SKILL.md  (8 skills)
 *   - GSD commands         -> .claude/commands/gsd/spec-gen-{name}.md
 *
 * Files are never overwritten — existing files are skipped silently.
 * Assets are read from the `examples/` directory shipped with the spec-gen package.
 */
import { Command } from 'commander';
export declare const setupCommand: Command;
//# sourceMappingURL=setup.d.ts.map