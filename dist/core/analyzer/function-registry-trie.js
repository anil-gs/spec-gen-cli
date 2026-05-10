/**
 * Three-way index over FunctionNodes enabling O(1) lookup by:
 *  - simple name ("process")
 *  - qualified name ("ClassName.methodName")
 *  - full ID ("filepath::ClassName.methodName")
 *
 * Replaces the flat Map<string, FunctionNode[]> used in Pass 2 of build(),
 * enabling className-aware resolution when a receiver type is known.
 */
export class FunctionRegistryTrie {
    byName = new Map();
    byQualified = new Map();
    byId = new Map();
    insert(node) {
        this.byId.set(node.id, node);
        const byName = this.byName.get(node.name) ?? [];
        byName.push(node);
        this.byName.set(node.name, byName);
        if (node.className) {
            const key = `${node.className}.${node.name}`;
            const byQ = this.byQualified.get(key) ?? [];
            byQ.push(node);
            this.byQualified.set(key, byQ);
        }
    }
    findBySimpleName(name) {
        return this.byName.get(name) ?? [];
    }
    findByQualifiedName(className, methodName) {
        return this.byQualified.get(`${className}.${methodName}`) ?? [];
    }
    findById(id) {
        return this.byId.get(id);
    }
    allNodes() {
        return Array.from(this.byId.values());
    }
}
//# sourceMappingURL=function-registry-trie.js.map