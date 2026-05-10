/**
 * Shared constants for spec-gen
 *
 * Centralises magic numbers so they're easy to find, reason about, and change.
 */
/** Hidden directory where spec-gen stores its state */
export declare const SPEC_GEN_DIR = ".spec-gen";
/** Analysis artifacts sub-directory */
export declare const SPEC_GEN_ANALYSIS_SUBDIR = "analysis";
/** LLM log sub-directory */
export declare const SPEC_GEN_LOGS_SUBDIR = "logs";
/** Verification reports sub-directory */
export declare const SPEC_GEN_VERIFICATION_SUBDIR = "verification";
/** Generation outputs sub-directory */
export declare const SPEC_GEN_OUTPUTS_SUBDIR = "outputs";
/** Spec backups sub-directory */
export declare const SPEC_GEN_BACKUPS_SUBDIR = "backups";
/** Generation intermediate files sub-directory */
export declare const SPEC_GEN_GENERATION_SUBDIR = "generation";
/** Run metadata sub-directory */
export declare const SPEC_GEN_RUNS_SUBDIR = "runs";
/** Config file name inside SPEC_GEN_DIR */
export declare const SPEC_GEN_CONFIG_FILENAME = "config.json";
/** Relative path to the spec-gen config file */
export declare const SPEC_GEN_CONFIG_REL_PATH = ".spec-gen/config.json";
/** Relative path to the analysis output directory */
export declare const SPEC_GEN_ANALYSIS_REL_PATH = ".spec-gen/analysis";
/** Default openspec root directory name */
export declare const OPENSPEC_DIR = "openspec";
/** Default relative path used when creating a new openspec directory */
export declare const DEFAULT_OPENSPEC_PATH = "./openspec";
/** Default openspec specs sub-directory */
export declare const OPENSPEC_SPECS_SUBDIR = "specs";
/** Default openspec decisions sub-directory */
export declare const OPENSPEC_DECISIONS_SUBDIR = "decisions";
/** Config file name inside the openspec directory */
export declare const OPENSPEC_CONFIG_FILENAME = "config.yaml";
/** Filename for the repository structure artifact */
export declare const ARTIFACT_REPO_STRUCTURE = "repo-structure.json";
/** Filename for the dependency graph artifact */
export declare const ARTIFACT_DEPENDENCY_GRAPH = "dependency-graph.json";
/** Filename for the LLM context artifact */
export declare const ARTIFACT_LLM_CONTEXT = "llm-context.json";
/** Filename for the requirement mapping artifact */
export declare const ARTIFACT_MAPPING = "mapping.json";
/** Filename for the refactor priorities artifact */
export declare const ARTIFACT_REFACTOR_PRIORITIES = "refactor-priorities.json";
/** Filename for the content-hash fingerprint used for cache invalidation */
export declare const ARTIFACT_FINGERPRINT = "fingerprint.json";
/** Filename for the repository map artifact (saved by RepositoryMapper) */
export declare const ARTIFACT_REPOSITORY_MAP = "repository-map.json";
/** Filename for the generation report saved to outputs/ */
export declare const ARTIFACT_GENERATION_REPORT = "generation-report.json";
/** Filename for the shutdown state file */
export declare const ARTIFACT_SHUTDOWN_STATE = "shutdown-state.json";
export declare const ARTIFACT_RAG_MANIFEST = "rag-manifest.json";
/** Filename for the spec coverage snapshot artifact */
export declare const ARTIFACT_SPEC_SNAPSHOT = "spec-snapshot.json";
/** Filename for the parity audit report artifact */
export declare const ARTIFACT_AUDIT_REPORT = "audit-report.json";
/** Filename for the database schema inventory artifact */
export declare const ARTIFACT_SCHEMA_INVENTORY = "schema-inventory.json";
/** Filename for the API route inventory artifact */
export declare const ARTIFACT_ROUTE_INVENTORY = "route-inventory.json";
/** Filename for the middleware inventory artifact */
export declare const ARTIFACT_MIDDLEWARE_INVENTORY = "middleware-inventory.json";
/** Filename for the UI component inventory artifact */
export declare const ARTIFACT_UI_INVENTORY = "ui-inventory.json";
/** Filename for the environment variable inventory artifact */
export declare const ARTIFACT_ENV_INVENTORY = "env-inventory.json";
/** Default maximum context window for Claude models (tokens) */
export declare const CLAUDE_MAX_CONTEXT_TOKENS = 200000;
/** Default maximum context window for Mistral Vibe (tokens) */
export declare const MISTRAL_VIBE_MAX_CONTEXT_TOKENS = 128000;
/** Default maximum output tokens for Claude models */
export declare const CLAUDE_MAX_OUTPUT_TOKENS = 16000;
/** Default maximum output tokens for Mistral Vibe */
export declare const MISTRAL_VIBE_MAX_OUTPUT_TOKENS = 4096;
/** Maximum buffer size for LLM CLI output (bytes) — 50 MB */
export declare const LLM_CLI_MAX_BUFFER_BYTES: number;
/** Timeout for LLM CLI calls (ms) — 5 minutes */
export declare const LLM_CLI_TIMEOUT_MS = 300000;
/** Default maximum number of files to include in analysis */
export declare const DEFAULT_MAX_FILES = 500;
/** Default maximum number of changed files to check in drift detection */
export declare const DEFAULT_DRIFT_MAX_FILES = 100;
/** How old (ms) an analysis can be before being considered stale (1 hour) */
export declare const ANALYSIS_STALE_THRESHOLD_MS: number;
/** How old (ms) an analysis can be before being re-used in 'run' (1 hour) */
export declare const ANALYSIS_REUSE_THRESHOLD_MS: number;
/** Default port for the Vite viewer server */
export declare const DEFAULT_VIEWER_PORT = 5173;
/** Default host for the Vite viewer server */
export declare const DEFAULT_VIEWER_HOST = "127.0.0.1";
/** Maximum allowed chat request body size (bytes) — 512 KB */
export declare const MAX_CHAT_BODY_BYTES: number;
/** Maximum search query length (characters) */
export declare const MAX_QUERY_LENGTH = 1000;
/** Estimated system prompt overhead per LLM call (tokens) */
export declare const LLM_SYSTEM_PROMPT_OVERHEAD_TOKENS = 500;
/** Estimated output / input token ratio for spec generation tasks */
export declare const GENERATION_OUTPUT_RATIO = 0.4;
export declare const DEFAULT_ANTHROPIC_MODEL = "claude-sonnet-4-20250514";
export declare const DEFAULT_OPENAI_MODEL = "gpt-4o";
export declare const DEFAULT_OPENAI_COMPAT_MODEL = "mistral-large-latest";
export declare const DEFAULT_GEMINI_MODEL = "gemini-2.0-flash";
export declare const DEFAULT_COPILOT_MODEL = "gpt-4o";
/** Lighter model used for interactive chat (lower cost, faster) */
export declare const DEFAULT_CHAT_OPENAI_MODEL = "gpt-4o-mini";
/** Minimum Node.js major version required */
export declare const MIN_NODE_MAJOR_VERSION = 20;
/** Analysis age (hours) beyond which doctor warns it may be stale */
export declare const ANALYSIS_AGE_WARNING_HOURS = 24;
/** Minimum available disk space (MB) before doctor reports failure */
export declare const MIN_DISK_SPACE_FAIL_MB = 200;
/** Minimum available disk space (MB) before doctor reports a warning */
export declare const MIN_DISK_SPACE_WARN_MB = 500;
/** Default maximum number of retries for LLM API calls */
export declare const DEFAULT_LLM_MAX_RETRIES = 3;
/** Default initial retry delay (ms) */
export declare const DEFAULT_LLM_INITIAL_DELAY_MS = 1000;
/** Default maximum retry delay (ms) */
export declare const DEFAULT_LLM_MAX_DELAY_MS = 30000;
/** Default timeout for LLM API calls (ms) — 2 minutes */
export declare const DEFAULT_LLM_TIMEOUT_MS = 120000;
/** Default cost warning threshold (USD) */
export declare const DEFAULT_LLM_COST_WARNING_THRESHOLD = 10;
/** Fraction of max context tokens at which a warning is emitted */
export declare const CONTEXT_LIMIT_WARNING_RATIO = 0.9;
/** Maximum characters of diff content passed to LLM context */
export declare const DIFF_MAX_CHARS = 4000;
/** Stage 1 (project survey) max output tokens */
export declare const STAGE1_MAX_TOKENS = 3000;
/** Stage 2 (entity extraction) max output tokens per file chunk */
export declare const STAGE2_MAX_TOKENS = 4000;
/** Stage 3 (service analysis) max output tokens per file chunk */
export declare const STAGE3_MAX_TOKENS = 4000;
/** Stage 4 (API extraction) max output tokens per file chunk */
export declare const STAGE4_MAX_TOKENS = 4000;
/** Stage 5 (architecture synthesis) max output tokens */
export declare const STAGE5_MAX_TOKENS = 3000;
/** Stage 6 (ADR enrichment) max output tokens */
export declare const STAGE6_MAX_TOKENS = 5000;
/** Max file content characters passed per chunk to stages 2–4 */
export declare const STAGE_CHUNK_MAX_CHARS = 8000;
/** Max characters of skeleton excerpt appended to graph prompt */
export declare const SKELETON_EXCERPT_MAX_CHARS = 4000;
/** Max characters for a standalone skeleton used as fallback for large files without god functions */
export declare const SKELETON_STANDALONE_MAX_CHARS = 10000;
/** Verification engine: max tokens for file-purpose prediction */
export declare const VERIFICATION_PREDICTION_MAX_TOKENS = 1000;
/** Drift detector: max tokens for LLM change classification */
export declare const DRIFT_CLASSIFICATION_MAX_TOKENS = 200;
/** Max output tokens for chat agent turns (Anthropic) */
export declare const CHAT_AGENT_MAX_TOKENS = 4096;
/** Characters of API error body included in error messages */
export declare const API_ERROR_PREVIEW_LENGTH = 300;
/** Fallback estimated tokens for the project survey phase when not yet computed */
export declare const DEFAULT_SURVEY_ESTIMATED_TOKENS = 2000;
/** Max high-value files retained after scoring */
export declare const HIGH_VALUE_FILES_LIMIT = 50;
/** Max high-value files shown in text summary */
export declare const HIGH_VALUE_FILES_PREVIEW_LIMIT = 20;
/** Max entry points shown in text summary */
export declare const ENTRY_POINTS_PREVIEW_LIMIT = 10;
/** Max languages shown in text summary */
export declare const LANGUAGES_PREVIEW_LIMIT = 10;
/** Max directories shown in text summary */
export declare const DIRECTORIES_PREVIEW_LIMIT = 15;
/** Risk score weight for fan-in (callers) */
export declare const RISK_SCORE_FAN_IN_WEIGHT = 4;
/** Risk score weight for fan-out (callees) */
export declare const RISK_SCORE_FAN_OUT_WEIGHT = 2;
/** Risk score bonus when the node is a hub */
export declare const RISK_SCORE_HUB_BONUS = 20;
/** Risk score weight for blast radius */
export declare const RISK_SCORE_BLAST_RADIUS_WEIGHT = 1.5;
/** Risk score at or below which a function is considered low-risk */
export declare const RISK_SCORE_LOW_THRESHOLD = 20;
/** Risk score at or below which a function is considered medium-risk */
export declare const RISK_SCORE_MEDIUM_THRESHOLD = 45;
/** Fan-out at or above which a function is treated as a god-function */
export declare const GOD_FUNCTION_FAN_OUT_THRESHOLD = 8;
/** Fan-out threshold for SRP (single-responsibility) refactoring recommendation */
export declare const REFACTOR_SRP_FAN_OUT_THRESHOLD = 5;
/** Maximum fan-in for a node to be a low-risk refactor candidate */
export declare const LOW_RISK_MAX_FAN_IN = 2;
/** Maximum fan-out for a node to be a low-risk refactor candidate */
export declare const LOW_RISK_MAX_FAN_OUT = 3;
/** Default minimum fan-in to be classified as a critical hub */
export declare const CRITICAL_HUBS_DEFAULT_MIN_FAN_IN = 3;
/** Default subgraph traversal depth */
export declare const SUBGRAPH_DEFAULT_MAX_DEPTH = 3;
/** Maximum allowed subgraph traversal depth */
export declare const SUBGRAPH_MAX_DEPTH_LIMIT = 20;
/** Default max depth for trace_execution_path BFS */
export declare const TRACE_PATH_DEFAULT_MAX_DEPTH = 6;
/** Maximum number of paths returned by trace_execution_path */
export declare const TRACE_PATH_MAX_PATHS = 10;
/** Criticality score weight for fan-in */
export declare const CRITICALITY_FAN_IN_WEIGHT = 3;
/** Criticality score weight for fan-out */
export declare const CRITICALITY_FAN_OUT_WEIGHT = 1.5;
/** Criticality score bonus when a node has layer violations */
export declare const CRITICALITY_VIOLATION_BONUS = 10;
/** Fan-in at or above which a hub is treated as heavily depended-upon */
export declare const HUB_HIGH_FAN_IN_THRESHOLD = 8;
/** Fan-out at or above which a hub is treated as an orchestration-heavy god-function */
export declare const HUB_HIGH_FAN_OUT_THRESHOLD = 5;
/** Stability score at or above which a hub can be refactored now */
export declare const STABILITY_SCORE_CAN_REFACTOR = 60;
/** Stability score at or above which a hub can be refactored after stabilising deps */
export declare const STABILITY_SCORE_STABILISE_FIRST = 30;
/** Default number of refactor candidates to return */
export declare const LOW_RISK_REFACTOR_CANDIDATES_DEFAULT_LIMIT = 5;
/** Default number of leaf functions to return */
export declare const LEAF_FUNCTIONS_DEFAULT_LIMIT = 20;
/** Similarity score returned for containment matches (one name includes the other) */
export declare const SIMILARITY_CONTAINMENT_SCORE = 0.8;
/** Weight applied to Jaccard token-overlap similarity */
export declare const SIMILARITY_TOKEN_OVERLAP_WEIGHT = 0.7;
/** Minimum heuristic similarity score to include a function as a candidate match */
export declare const HEURISTIC_MATCH_MIN_SCORE = 0.7;
/** Maximum number of heuristic fallback matches returned per operation */
export declare const MAX_HEURISTIC_MATCHES_PER_OP = 2;
/** Max hub functions included in Stage 5 architecture prompt */
export declare const STAGE5_HUB_FUNCTIONS_LIMIT = 8;
/** Max entry points included in Stage 5 architecture prompt */
export declare const STAGE5_ENTRY_POINTS_LIMIT = 8;
/** Max layer violations included in Stage 5 architecture prompt */
export declare const STAGE5_VIOLATIONS_LIMIT = 5;
/** Max refactor priority entries (god functions, cycles, SRP violations) shown to Stage 5 */
export declare const STAGE5_REFACTOR_PRIORITIES_LIMIT = 8;
/** Max dependency cycles shown to Stage 5 */
export declare const STAGE5_CYCLES_LIMIT = 3;
/** Approximate tokens per character used for LLM context token estimation (~4 chars/token) */
export declare const TOKENS_PER_CHAR_DEFAULT = 0.25;
/** Max characters of file content included per file in Phase 2 (deep analysis) */
export declare const PHASE2_FILE_CONTENT_MAX_CHARS = 10000;
/** Max characters of file content included per file in Phase 3 (validation) */
export declare const PHASE3_FILE_CONTENT_MAX_CHARS = 5000;
/** Max files shown in dependency diagram (Mermaid) */
export declare const DEPENDENCY_DIAGRAM_MAX_FILES = 30;
/** Max number of top refactor issues returned by analyze_codebase */
export declare const TOP_REFACTOR_ISSUES_LIMIT = 10;
/** Composite score semantic weight for suggest_insertion_points */
export declare const INSERTION_SEMANTIC_WEIGHT = 0.6;
/** Composite score structural weight for suggest_insertion_points */
export declare const INSERTION_STRUCTURAL_WEIGHT = 0.4;
/** Structural bonus scores per insertion role */
export declare const INSERTION_ROLE_BONUS_ENTRY_POINT = 1;
export declare const INSERTION_ROLE_BONUS_ORCHESTRATOR = 0.8;
export declare const INSERTION_ROLE_BONUS_HUB = 0.6;
export declare const INSERTION_ROLE_BONUS_INTERNAL = 0.4;
export declare const INSERTION_ROLE_BONUS_UTILITY = 0.3;
/** Fan-out threshold at or above which a node is classified as an orchestrator */
export declare const INSERTION_ORCHESTRATOR_FAN_OUT_THRESHOLD = 5;
/** Maximum files included in LLM deep analysis phase */
export declare const MAX_DEEP_ANALYSIS_FILES = 20;
/** Fraction of high-value files selected for LLM deep analysis */
export declare const DEEP_ANALYSIS_FILE_RATIO = 0.3;
/** Maximum files included in LLM validation phase */
export declare const MAX_VALIDATION_FILES = 5;
/** Estimated cost (USD) above which the generate command prompts for confirmation */
export declare const COST_CONFIRMATION_THRESHOLD = 0.5;
/** Base score added for each fan-in/fan-out excess block */
export declare const REFACTOR_EXCESS_BASE_SCORE = 2;
/** Maximum proportional score boost for excess fan-in */
export declare const MAX_FAN_IN_SCORE_BOOST = 3;
/** Maximum proportional score boost for excess fan-out */
export declare const MAX_FAN_OUT_SCORE_BOOST = 3;
/** Base score added for SRP violations */
export declare const SRP_BASE_SCORE = 1.5;
/** Per-requirement penalty above SRP_MAX_REQUIREMENTS */
export declare const SRP_PER_REQUIREMENT_PENALTY = 0.5;
/** Score added for clone group membership */
export declare const CLONE_GROUP_MEMBERSHIP_SCORE = 1.5;
/** Maximum call-graph depth considered "shallow" (bonus for refactoring) */
export declare const SHALLOW_FUNCTION_DEPTH_MAX = 2;
/** Score bonus for shallow functions with issues */
export declare const SHALLOW_FUNCTION_SCORE_BONUS = 0.5;
/** Sub-directory inside SPEC_GEN_DIR where pending decisions are stored */
export declare const SPEC_GEN_DECISIONS_SUBDIR = "decisions";
/** Filename for the pending decisions store */
export declare const DECISIONS_PENDING_FILE = "pending.json";
/** Maximum number of changed files passed to the consolidation LLM */
export declare const DECISIONS_EXTRACTION_MAX_FILES = 50;
/** Maximum diff characters fed to the consolidation LLM per file */
export declare const DECISIONS_DIFF_MAX_CHARS = 12000;
/** Max output tokens for consolidation LLM call */
export declare const DECISIONS_CONSOLIDATION_MAX_TOKENS = 2000;
/** Max output tokens for verification LLM call */
export declare const DECISIONS_VERIFICATION_MAX_TOKENS = 1500;
//# sourceMappingURL=constants.d.ts.map