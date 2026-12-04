import { buildContext } from "./buildConext.js";
import { createEmbedding } from "./createEmbedding.js";
import { generateResponse } from "./generateResponse.js";
import { retriveChunks } from "./retriveChunks.js";

const query = "What is the company information?";

const embedding= await createEmbedding([query]);

const queryVector = embedding[0].embedding;


//dense retrival using vector similarity search 

const releventChunks= await retriveChunks(queryVector);
// console.log(releventChunks);


// bm 25 keyword base retrival or sparse retrival using keyword search


// rrf implementation 





const context = await buildContext(releventChunks);
// console.log("Context:",context);

const response = await generateResponse(query, context);
console.log("Response",response);




