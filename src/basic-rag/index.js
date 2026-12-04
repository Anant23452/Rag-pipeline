import { chunkDocs } from "./chunkDocs.js";
import { Filepaths } from "./config.js";
import { createEmbedding } from "./createEmbedding.js";
import { readFileContent } from "./loadData.js";
import {storeEmbedding} from "./storeEmbedding.js";

//example usage
for(const filepath of Filepaths){
 await processFile(filepath);

}

async function  processFile(filepath){
    //read the file content
const data = await readFileContent(filepath);
// console.log(data);


//chunk the data into smaller chunks
const chunks= chunkDocs(data);

//create embedding 
const embedding = await createEmbedding(chunks);
// console.log( embedding);

//storing embedding into db
await storeEmbedding(filepath,chunks,embedding);
}