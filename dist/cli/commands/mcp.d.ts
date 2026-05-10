/**
 * spec-gen MCP Server
 *
 * Exposes spec-gen's static analysis capabilities as Model Context Protocol
 * tools, usable from Cline, Claude Code, or any MCP-compatible AI agent.
 *
 * Transport: stdio (standard for editor-embedded MCP servers)
 *
 * Configuration for Cline / Claude Code:
 *   {
 *     "mcpServers": {
 *       "spec-gen": {
 *         "command": "node",
 *         "args": ["/path/to/spec-gen/dist/cli/index.js", "mcp"]
 *       }
 *     }
 *   }
 */
import { Command } from 'commander';
import { sanitizeMcpError, validateDirectory } from '../../core/services/mcp-handlers/utils.js';
import { handleGetCallGraph, handleGetSubgraph, handleAnalyzeImpact, handleGetLowRiskRefactorCandidates, handleGetLeafFunctions, handleGetCriticalHubs, handleGetGodFunctions, handleGetFileDependencies, handleTraceExecutionPath } from '../../core/services/mcp-handlers/graph.js';
import { handleSearchCode, handleSuggestInsertionPoints, handleSearchSpecs } from '../../core/services/mcp-handlers/semantic.js';
import { handleAnalyzeCodebase, handleGetArchitectureOverview, handleGetRefactorReport, handleGetDuplicateReport, handleGetSignatures, handleGetMapping, handleCheckSpecDrift, handleGetFunctionSkeleton, handleGetRouteInventory, handleGetMiddlewareInventory, handleGetSchemaInventory, handleGetUIComponents, handleGetEnvVars, handleAuditSpecCoverage, handleGenerateTests, handleGetTestCoverage, handleGetMinimalContext, handleGetCluster, handleDetectChanges } from '../../core/services/mcp-handlers/analysis.js';
export { sanitizeMcpError, validateDirectory };
export { handleGetCallGraph, handleGetSubgraph, handleAnalyzeImpact, handleGetLowRiskRefactorCandidates, handleGetLeafFunctions, handleGetCriticalHubs, handleGetGodFunctions, handleGetFileDependencies, handleTraceExecutionPath, handleSearchCode, handleSuggestInsertionPoints, handleSearchSpecs, handleAnalyzeCodebase, handleGetArchitectureOverview, handleGetRefactorReport, handleGetDuplicateReport, handleGetSignatures, handleGetMapping, handleCheckSpecDrift, handleGetFunctionSkeleton, handleGetRouteInventory, handleGetMiddlewareInventory, handleGetSchemaInventory, handleGetUIComponents, handleGetEnvVars, handleAuditSpecCoverage, handleGenerateTests, handleGetTestCoverage, handleGetMinimalContext, handleGetCluster, handleDetectChanges, };
export declare const TOOL_DEFINITIONS: ({
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            task: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            force: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            filePattern: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            functionName: {
                type: string;
                description: string;
            };
            direction: {
                type: string;
                enum: string[];
                description: string;
            };
            maxDepth: {
                type: string;
                description: string;
            };
            format: {
                type: string;
                enum: string[];
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            entryFunction: {
                type: string;
                description: string;
            };
            targetFunction: {
                type: string;
                description: string;
            };
            maxDepth: {
                type: string;
                description: string;
            };
            maxPaths: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            format?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            domain: {
                type: string;
                description: string;
            };
            orphansOnly: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            base: {
                type: string;
                description: string;
            };
            files: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
            domains: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
            failOn: {
                type: string;
                enum: string[];
                description: string;
            };
            maxFiles: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            symbol: {
                type: string;
                description: string;
            };
            depth: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            filePattern: {
                type: string;
                description: string;
            };
            task?: undefined;
            force?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            filePattern: {
                type: string;
                description: string;
            };
            sortBy: {
                type: string;
                enum: string[];
                description: string;
            };
            task?: undefined;
            force?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            minFanIn: {
                type: string;
                description: string;
            };
            task?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            filePath: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            filePath: {
                type: string;
                description: string;
            };
            fanOutThreshold: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            description: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            language: {
                type: string;
                description: string;
            };
            task?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            language: {
                type: string;
                description: string;
            };
            minFanIn: {
                type: string;
                description: string;
            };
            task?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            domain: {
                type: string;
                description: string;
            };
            section: {
                type: string;
                description: string;
            };
            task?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            query: {
                type: string;
                description: string;
            };
            limit: {
                type: string;
                description: string;
            };
            language: {
                type: string;
                description: string;
            };
            domain: {
                type: string;
                description: string;
            };
            section: {
                type: string;
                description: string;
            };
            task?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            domain: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            filePath: {
                type: string;
                description: string;
            };
            functionName: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            filePath: {
                type: string;
                description: string;
            };
            direction: {
                type: string;
                enum: string[];
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            description: {
                type: string;
                description: string;
            };
            slug: {
                type: string;
                description: string;
            };
            storyContent: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            storyFilePath: {
                type: string;
                description: string;
            };
            description: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            query: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            maxUncovered: {
                type: string;
                description: string;
            };
            hubThreshold: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            domains: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
            framework: {
                type: string;
                enum: string[];
                description: string;
            };
            useLlm: {
                type: string;
                description: string;
            };
            dryRun: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            domains: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
            minCoverage: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            functionName: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            base: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            title: {
                type: string;
                description: string;
            };
            rationale: {
                type: string;
                description: string;
            };
            consequences: {
                type: string;
                description: string;
            };
            affectedFiles: {
                type: string;
                items: {
                    type: string;
                };
                description: string;
            };
            supersedes: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            status?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            status: {
                type: string;
                enum: string[];
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            id?: undefined;
            note?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            id: {
                type: string;
                description: string;
            };
            note: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            dryRun?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            directory: {
                type: string;
                description: string;
            };
            dryRun: {
                type: string;
                description: string;
            };
            id: {
                type: string;
                description: string;
            };
            task?: undefined;
            limit?: undefined;
            force?: undefined;
            filePattern?: undefined;
            functionName?: undefined;
            direction?: undefined;
            maxDepth?: undefined;
            format?: undefined;
            entryFunction?: undefined;
            targetFunction?: undefined;
            maxPaths?: undefined;
            domain?: undefined;
            orphansOnly?: undefined;
            base?: undefined;
            files?: undefined;
            domains?: undefined;
            failOn?: undefined;
            maxFiles?: undefined;
            symbol?: undefined;
            depth?: undefined;
            sortBy?: undefined;
            minFanIn?: undefined;
            filePath?: undefined;
            fanOutThreshold?: undefined;
            description?: undefined;
            language?: undefined;
            query?: undefined;
            section?: undefined;
            slug?: undefined;
            storyContent?: undefined;
            storyFilePath?: undefined;
            maxUncovered?: undefined;
            hubThreshold?: undefined;
            framework?: undefined;
            useLlm?: undefined;
            minCoverage?: undefined;
            title?: undefined;
            rationale?: undefined;
            consequences?: undefined;
            affectedFiles?: undefined;
            supersedes?: undefined;
            status?: undefined;
            note?: undefined;
        };
        required: string[];
    };
})[];
export declare const mcpCommand: Command;
//# sourceMappingURL=mcp.d.ts.map