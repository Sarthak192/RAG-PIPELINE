import { chunkDocs } from "./chunkDocument.js";
import { loadDocs } from "./loadDocument.js";
import { tokenize } from "./tokenization.js";

const FILE_PATHS = [
    "../../docs/dario.txt",
    "../../docs/sam.txt",
    "../../docs/musk.txt"
];

export async function retrieveBM25(query) {
    const chunks = []
    for(const filePath of FILE_PATHS) {
        const data = chunkDocs(await loadDocs(filePath));
        for(const [idx, text] of data.entries()) {
            chunks.push({
                payload: {
                    text,
                    filePath,
                    paragraphIndex: idx+1,
                },
                token: tokenize(text),
            })
        }
    }
    const queryTokens = tokenize(query);
    const termWeight = queryTokens.map((token) => {
        const df = chunks.filter(chunk => chunk.token.includes(token)).length;
        const idf = Math.log(1 + (chunks.length - df + 0.5) / (df + 0.5));
        return {
            term: token, idf
        }
    });
    const totalTokens = chunks.reduce((sum, chunk) => chunk.token.length + sum, 0);
    const avgDl = totalTokens / chunks.length;

    const scoreChunk = chunks.map(({payload, token}) => {
        let score = 0;
        for(const {term, idf} of termWeight) {
            const tf = token.filter(t => t === term).length;
            const dl = token.length;
            const k1 = 1.5;
            const b = 0.75;
            const lengthNorm = 1 - b + b * (dl / avgDl);
            const bm25Score = (idf * (tf * (k1 + 1))) / (tf + k1 * lengthNorm)
            score += bm25Score;
        }
        return { payload, score };
    });
    return scoreChunk.filter(chunk => chunk.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
}
