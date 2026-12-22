export async function RRF(resultList, k = 3) {
    const c = 60;
    const fused = new Map();
    for (const results of resultList) {
        let rank = 0
        for(const {payload} of results) {
            const key = payload.filePath + "#" + payload.paragraphIndex;
            rank = rank + 1;
            if(!fused.has(key)) fused.set(key, {payload, score: 0});
            fused.get(key).score += 1 / (c + rank)
        }
    }
    return [...fused.values()].sort((a, b) => b.score - a.score).slice(0, k);
}
