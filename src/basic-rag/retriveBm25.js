import { chunkDocs } from "./chunkDocs.js";
import { Filepaths } from "./config.js";
import { readFileContent } from "./loadData.js";
import { tokenizeForBM25 } from "./tokenizeText.js";

export async function retrivalBm25(query) {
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
    //using the query to tokenize 
    const queryToken = tokenizeForBM25(query);
    console.log("query tokens:",queryToken);

    const N = chunks.length;
    const termWeights = queryToken.map((term)=>{
        const df = chunks.filter(chunk=> chunk.includes(term)).length;
        const idf = Math.log((N-df+0.5)/(df+0.5));
        return {term, idf};
    })
    console.log("term weight: termWeights ")

    
}

// Temporary testing
 retrivalBm25("what is my name ? ");
