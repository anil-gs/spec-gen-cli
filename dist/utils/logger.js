/**
 * Standardized logging interface for spec-gen
 *
 * Provides semantic log levels with specific visual treatments:
 * - DISCOVERY: Finding files, detecting patterns, scanning directories
 * - ANALYSIS: Parsing AST, building graphs, scoring significance
 * - INFERENCE: LLM generating content, making decisions
 * - SUCCESS: Tasks complete successfully
 * - WARNING: Non-fatal issues, skipped files, fallback behavior
 * - ERROR: Fatal errors, missing requirements
 */
import chalk from 'chalk';
import ora from 'ora';
const defaultOptions = {
    quiet: false,
    verbose: false,
    noColor: false,
    timestamps: false,
};
/**
 * Semantic prefixes for each log level.
 * Emoji variants are used in interactive TTY sessions; plain ASCII in CI/pipes.
 */
const PREFIXES_EMOJI = {
    discovery: '🔍',
    analysis: '🔬',
    inference: '🧠',
    success: '✓',
    warning: '⚠',
    error: '✗',
    debug: '→',
};
const PREFIXES_ASCII = {
    discovery: '[scan]',
    analysis: '[analyze]',
    inference: '[infer]',
    success: '[ok]',
    warning: '[warn]',
    error: '[error]',
    debug: '[debug]',
};
const isTTY = process.stdout.isTTY === true;
/**
 * Color functions for each log level
 */
const COLORS = {
    discovery: chalk.cyan,
    analysis: chalk.yellow,
    inference: chalk.magenta,
    success: chalk.green,
    warning: chalk.hex('#FFA500'), // Orange
    error: chalk.red,
    debug: chalk.gray,
};
/**
 * Logger class providing semantic log levels and spinner support
 */
export class Logger {
    options;
    activeSpinner = null;
    constructor(options = {}) {
        this.options = { ...defaultOptions, ...options };
    }
    /**
     * Update logger options
     */
    configure(options) {
        this.options = { ...this.options, ...options };
    }
    /**
     * Get current options
     */
    getOptions() {
        return { ...this.options };
    }
    /**
     * Format a message with optional timestamp
     */
    formatMessage(level, message) {
        const prefix = isTTY && !this.options.noColor ? PREFIXES_EMOJI[level] : PREFIXES_ASCII[level];
        const colorFn = this.options.noColor ? (s) => s : COLORS[level];
        let formattedMessage = `${prefix} ${message}`;
        if (this.options.timestamps) {
            const timestamp = new Date().toISOString();
            formattedMessage = `[${timestamp}] ${formattedMessage}`;
        }
        return colorFn(formattedMessage);
    }
    /**
     * Core log method
     */
    log(level, message) {
        // In quiet mode, only show errors
        if (this.options.quiet && level !== 'error') {
            return;
        }
        // Debug messages only show in verbose mode
        if (level === 'debug' && !this.options.verbose) {
            return;
        }
        // Pause spinner if active to prevent overlap
        if (this.activeSpinner) {
            this.activeSpinner.stop();
        }
        const formattedMessage = this.formatMessage(level, message);
        if (level === 'error') {
            console.error(formattedMessage);
        }
        else {
            console.log(formattedMessage);
        }
        // Resume spinner if it was active
        if (this.activeSpinner) {
            this.activeSpinner.start();
        }
    }
    /**
     * DISCOVERY - Finding files, detecting patterns, scanning directories
     * @example logger.discovery("Discovered 847 files across 23 directories")
     */
    discovery(message) {
        this.log('discovery', message);
    }
    /**
     * ANALYSIS - Parsing AST, building graphs, scoring significance
     * @example logger.analysis("Analyzing dependency graph...")
     */
    analysis(message) {
        this.log('analysis', message);
    }
    /**
     * INFERENCE - LLM is generating content, making decisions
     * @example logger.inference("Inferring system intent from core modules...")
     */
    inference(message) {
        this.log('inference', message);
    }
    /**
     * SUCCESS - Tasks complete successfully
     * @example logger.success("Generated openspec/specs/auth/spec.md")
     */
    success(message) {
        this.log('success', message);
    }
    /**
     * WARNING - Non-fatal issues, skipped files, fallback behavior
     * @example logger.warning("Skipped 12 binary files")
     */
    warning(message) {
        this.log('warning', message);
    }
    /**
     * ERROR - Fatal errors, missing requirements
     * @example logger.error("No .git directory found. Is this a repository?")
     */
    error(message) {
        this.log('error', message);
    }
    /**
     * DEBUG - Verbose debug information (only shown with --verbose)
     * @example logger.debug("Processing file: src/utils/helper.ts")
     */
    debug(message) {
        this.log('debug', message);
    }
    /**
     * Start a spinner for long-running operations
     * @returns Spinner control object with succeed/fail/stop methods
     */
    spinner(message) {
        // Don't show spinners in quiet mode or CI (timestamps mode)
        if (this.options.quiet || this.options.timestamps) {
            // Return a no-op controller
            return new SpinnerController(null, this);
        }
        // Stop any existing spinner
        if (this.activeSpinner) {
            this.activeSpinner.stop();
        }
        const spinner = ora({
            text: message,
            color: 'cyan',
            spinner: 'dots',
        });
        if (!this.options.noColor) {
            spinner.start();
        }
        else {
            // In no-color mode, just print the message
            console.log(`... ${message}`);
        }
        this.activeSpinner = spinner;
        return new SpinnerController(spinner, this);
    }
    /**
     * Register an external spinner so log calls pause/resume it correctly
     */
    setActiveSpinner(spinner) {
        this.activeSpinner = spinner;
    }
    /**
     * Clear the active spinner reference
     */
    clearSpinner() {
        this.activeSpinner = null;
    }
    /**
     * Print a blank line (respects quiet mode)
     */
    blank() {
        if (!this.options.quiet) {
            console.log();
        }
    }
    /**
     * Print a section header
     */
    section(title) {
        if (this.options.quiet)
            return;
        this.blank();
        if (this.options.noColor) {
            console.log(`=== ${title} ===`);
        }
        else {
            console.log(chalk.bold.underline(title));
        }
        this.blank();
    }
    /**
     * Print a key-value pair for summaries
     */
    info(key, value) {
        if (this.options.quiet)
            return;
        if (this.options.noColor) {
            console.log(`  ${key}: ${value}`);
        }
        else {
            console.log(`  ${chalk.dim(key + ':')} ${value}`);
        }
    }
    /**
     * Print a list item
     */
    listItem(item, indent = 0) {
        if (this.options.quiet)
            return;
        const prefix = '  '.repeat(indent) + '•';
        if (this.options.noColor) {
            console.log(`${prefix} ${item}`);
        }
        else {
            console.log(`${chalk.dim(prefix)} ${item}`);
        }
    }
}
/**
 * Controller for spinner operations
 */
export class SpinnerController {
    spinner;
    logger;
    constructor(spinner, logger) {
        this.spinner = spinner;
        this.logger = logger;
    }
    /**
     * Update spinner text
     */
    update(message) {
        if (this.spinner) {
            this.spinner.text = message;
        }
    }
    /**
     * Mark spinner as succeeded
     */
    succeed(message) {
        if (this.spinner) {
            this.spinner.succeed(message);
        }
        else if (message) {
            this.logger.success(message);
        }
        this.logger.clearSpinner();
    }
    /**
     * Mark spinner as failed
     */
    fail(message) {
        if (this.spinner) {
            this.spinner.fail(message);
        }
        else if (message) {
            this.logger.error(message);
        }
        this.logger.clearSpinner();
    }
    /**
     * Mark spinner as warning
     */
    warn(message) {
        if (this.spinner) {
            this.spinner.warn(message);
        }
        else if (message) {
            this.logger.warning(message);
        }
        this.logger.clearSpinner();
    }
    /**
     * Stop spinner without status
     */
    stop() {
        if (this.spinner) {
            this.spinner.stop();
        }
        this.logger.clearSpinner();
    }
    /**
     * Stop spinner and show info
     */
    info(message) {
        if (this.spinner) {
            this.spinner.info(message);
        }
        this.logger.clearSpinner();
    }
}
/**
 * Singleton logger instance for use across the application
 */
export const logger = new Logger();
/**
 * Configure the global logger instance
 */
export function configureLogger(options) {
    logger.configure(options);
}
export default logger;
//# sourceMappingURL=logger.js.map