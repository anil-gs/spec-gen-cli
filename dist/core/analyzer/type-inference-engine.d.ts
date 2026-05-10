/**
 * TypeInferenceEngine — lightweight regex-based type inference for 7 languages.
 *
 * Given the source text of a single function body, returns a map of
 * { variableName → className } inferred from declarations, annotations,
 * and constructor calls.
 *
 * Intentionally NOT a full type system — false positives are acceptable;
 * false negatives (missing resolutions) are the only cost.  Only class names
 * starting with an uppercase letter are tracked (conventional in all supported
 * languages), which eliminates most false positives from primitive types.
 */
import type { FunctionRegistryTrie } from './function-registry-trie.js';
import type { FunctionNode } from './call-graph.js';
/** variableName → className */
export type InferredTypes = Map<string, string>;
export declare function inferTypesFromSource(source: string, language: string): InferredTypes;
/**
 * Given a receiver variable name and a method name, look up the inferred type
 * of the receiver and resolve the method to a FunctionNode via the trie.
 */
export declare function resolveViaTypeInference(calleeObject: string, calleeName: string, inferredTypes: InferredTypes, trie: FunctionRegistryTrie): FunctionNode | undefined;
//# sourceMappingURL=type-inference-engine.d.ts.map