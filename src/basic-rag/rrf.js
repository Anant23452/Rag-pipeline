export async function rrf(resultList, k = 3) {
    const c = 60;
    const scoreMap = new Map();

    for (const results of resultList) {
        if (!results) continue;

        let rank = 0;
        for (const result of results) {
            rank++;

            const filepath = result.payload.filepath ?? result.payload.filename;
            const paraIndex = result.payload.paraIndex ?? result.payload.paragraphIndex;
            const key = `${filepath}#${paraIndex}`;
            const rrfScore = 1 / (c + rank);

            if (scoreMap.has(key)) {
                scoreMap.get(key).score += rrfScore;
            } else {
                scoreMap.set(key, {
                    payload: {
                        filepath,
                        paraIndex,
                        chunk: result.payload.chunk ?? result.payload.text
                    },
                    score: rrfScore
                });
            }
        }
    }

    return [...scoreMap.values()]
        .sort((a, b) => b.score - a.score)
        .slice(0, k);
}