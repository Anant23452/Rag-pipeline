import { chunkDocs } from "./chunkDocs.js";
import { Filepaths } from "./config.js";
import { readFileContent } from "./loadData.js";
import { tokenizeForBM25 } from "./tokenizeText.js";

export async function retrivalBm25(query, limit = 3) {
    const chunks = [];

    for (const filepath of Filepaths) {

        const data = await readFileContent(filepath);
        const paragraphs = chunkDocs(data);

        for (const [index, text] of paragraphs.entries()) {

            chunks.push({
                payload: {
                    text,
                    filepath,
                    paragraphIndex: index + 1
                },
                tokens: tokenizeForBM25(text)
            });

        }
    }
    // Tokenize the query
    const queryTokens = tokenizeForBM25(query);
    if (queryTokens.length === 0 || chunks.length === 0) return [];

    // Calculate IDF for each query term
    const N = chunks.length;
    const termWeights = queryTokens.map((term) => {
        const df = chunks.filter((chunk) => chunk.tokens.includes(term)).length;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        return { term, idf };
    });

    // Calculate average chunk length (avgdl)
    const totalLength = chunks.reduce((sum, chunk) => sum + chunk.tokens.length, 0);
    const avgdl = totalLength / N || 1;

    // For each chunk: length normalization + BM25 score
    const k1 = 1.2;
    const b = 0.75;

    const scoredChunks = chunks.map(({ payload, tokens }) => {
        let score = 0;
        const dl = tokens.length;

        for (const { term, idf } of termWeights) {
            const tf = tokens.filter((token) => token === term).length;
            if (tf === 0) continue;

            const numerator = tf * (k1 + 1);
            const denominator = tf + k1 * (1 - b + b * (dl / avgdl));
            score += idf * (numerator / denominator);
        }

        return { payload, score };
    });

    // Return top matching chunks sorted from highest score to lowest
    return scoredChunks
        .filter((chunk) => chunk.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

// Temporary testing
const result = await retrivalBm25("What is the company information?");
console.log(JSON.stringify(result, null, 2));
