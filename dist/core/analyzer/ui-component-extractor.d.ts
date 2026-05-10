/**
 * UI Component Extractor
 *
 * Detects React, Vue, Svelte, and Angular UI components from source files
 * using regex-based analysis (no tree-sitter required).
 *
 * Detection strategy per framework:
 *   - React: function/const export with PascalCase name in JSX/TSX files
 *   - Vue: Single File Components (.vue) with <template> blocks
 *   - Svelte: .svelte files (each file = one component)
 *   - Angular: @Component decorator
 */
export interface ComponentProp {
    name: string;
    type: string;
    required: boolean;
}
export interface UIComponent {
    /** PascalCase component name */
    name: string;
    /** Path relative to project root */
    file: string;
    /** UI framework */
    framework: 'react' | 'vue' | 'svelte' | 'angular';
    /** Whether this is the default export */
    isDefault: boolean;
    /** 1-based line number of the declaration */
    line: number;
    /** Extracted props (up to MAX_PROPS) */
    props: ComponentProp[];
}
/**
 * Extract UI components from a list of absolute file paths.
 *
 * @param filePaths - Absolute paths to source files
 * @param rootDir   - Project root used to compute relative paths in output
 */
export declare function extractUIComponents(filePaths: string[], rootDir: string): Promise<UIComponent[]>;
/**
 * Summarise components by framework for display / artifact embedding.
 */
export declare function summarizeUIComponents(components: UIComponent[]): Record<string, number>;
//# sourceMappingURL=ui-component-extractor.d.ts.map