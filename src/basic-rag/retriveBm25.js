import { LocalTokenizer } from "@google/genai/tokenizer"
import { chunkDocs } from "./chunkDocs.js"
import { Filepaths } from "./config.js"

export async function retrivalBm25(query){
    const chunks = []
    for(const filepath of Filepaths){
        const paragraph = chunkDocs(await LocalTokenizer(filepath));
        // console.log(paragraph)

        for(const [index,text ] of paragraph.entries()){
            chunks.push({
                payload:{
                    text,
                    filepath,
                    paragraphIndex:index+1 
                },
                tokens : tokenizeText(text)
            })
        }
{

}    }
console.log("chunks",chunks);
}