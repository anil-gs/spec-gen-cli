/**
 * EmbeddingService
 *
 * Computes text embeddings via any OpenAI-compatible `/embeddings` endpoint
 * (OpenAI, Ollama, LocalAI, vLLM, LM Studio, …).
 *
 * Configuration (in priority order):
 *   1. Constructor argument `EmbeddingConfig`
 *   2. Environment variables: EMBED_BASE_URL, EMBED_MODEL, EMBED_API_KEY
 *
 * The service batches texts in groups of `batchSize` (default 64) and
 * resolves all batches sequentially to avoid overloading the server.
 */
// ============================================================================
// EMBEDDING SERVICE
// ============================================================================
export class EmbeddingService {
    baseUrl;
    model;
    apiKey;
    batchSize;
    /**
     * Maximum characters per text before truncation.
     * ~24 000 chars ≈ 6 000 words ≈ 8 000 tokens — stays under the 8 192-token
     * limit of most embedding models (nomic-embed-text, text-embedding-3-small…).
     */
    static MAX_CHARS_PER_TEXT = 24000;
    constructor(config) {
        this.baseUrl = config.baseUrl.replace(/\/$/, '');
        this.model = config.model;
        this.apiKey = config.apiKey ?? '';
        this.batchSize = config.batchSize ?? 64;
        if (config.skipSslVerify && process.env.NODE_TLS_REJECT_UNAUTHORIZED !== '0') {
            process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
        }
    }
    /**
     * Build an EmbeddingService from environment variables.
     * Throws if EMBED_BASE_URL or EMBED_MODEL are not set.
     */
    static fromEnv() {
        const baseUrl = process.env.EMBED_BASE_URL;
        const model = process.env.EMBED_MODEL;
        if (!baseUrl)
            throw new Error('EMBED_BASE_URL environment variable is required');
        if (!model)
            throw new Error('EMBED_MODEL environment variable is required');
        return new EmbeddingService({
            baseUrl,
            model,
            apiKey: process.env.EMBED_API_KEY,
            skipSslVerify: process.env.EMBED_SKIP_SSL_VERIFY === '1' || process.env.EMBED_SKIP_SSL_VERIFY === 'true',
        });
    }
    /**
     * Build an EmbeddingService from a SpecGenConfig.
     * Returns null if no embedding config is present.
     */
    static fromConfig(cfg) {
        if (!cfg.embedding?.baseUrl || !cfg.embedding?.model)
            return null;
        return new EmbeddingService({
            baseUrl: cfg.embedding.baseUrl,
            model: cfg.embedding.model,
            apiKey: cfg.embedding.apiKey,
            skipSslVerify: cfg.embedding.skipSslVerify,
            batchSize: cfg.embedding.batchSize,
        });
    }
    /**
     * Compute embeddings for a list of texts.
     * Returns one embedding vector per input text (same order).
     */
    async embed(texts) {
        if (texts.length === 0)
            return [];
        const results = [];
        for (let i = 0; i < texts.length; i += this.batchSize) {
            const batch = texts.slice(i, i + this.batchSize);
            const vectors = await this.callEmbeddingsApi(batch);
            results.push(...vectors);
        }
        return results;
    }
    async callEmbeddingsApi(texts) {
        const url = `${this.baseUrl}/embeddings`;
        // Truncate each text to stay within the model's token limit.
        // Most embedding models (nomic-embed-text, text-embedding-3-small…) cap at
        // 8 192 tokens. Slicing at MAX_CHARS_PER_TEXT characters is a safe
        // approximation (1 token ≈ 4 chars on average).
        const truncated = texts.map(t => t.length > EmbeddingService.MAX_CHARS_PER_TEXT
            ? t.slice(0, EmbeddingService.MAX_CHARS_PER_TEXT)
            : t);
        const headers = {
            'Content-Type': 'application/json',
        };
        if (this.apiKey) {
            headers['Authorization'] = `Bearer ${this.apiKey}`;
        }
        const response = await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify({ input: truncated, model: this.model }),
        });
        if (!response.ok) {
            const body = await response.text().catch(() => '');
            throw new Error(`Embedding API error ${response.status} from ${url}: ${body.slice(0, 200)}`);
        }
        const json = (await response.json());
        if (!Array.isArray(json.data)) {
            throw new Error(`Unexpected embedding response format: missing "data" array`);
        }
        // Sort by index to guarantee order matches input
        const sorted = [...json.data].sort((a, b) => a.index - b.index);
        return sorted.map(d => d.embedding);
    }
}
//# sourceMappingURL=embedding-service.js.map