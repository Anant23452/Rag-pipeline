import { buildContext } from "./buildConext.js";
import { createEmbedding } from "./createEmbedding.js";
import { generateResponse } from "./generateResponse.js";
import { retrivalBm25 } from "./retriveBm25.js";
import { retriveChunks } from "./retriveChunks.js";
import { rrf } from "./rrf.js";

const query = "What is the company information?";

const embedding= await createEmbedding([query]);

const queryVector = embedding[0].embedding;


//dense retrival using vector similarity search 

const releventChunks= await retriveChunks(queryVector);
// console.log(releventChunks);


// bm 25 keyword base retrival or sparse retrival using keyword search
  const bm25chunks = await retrivalBm25(queryVector);


// rrf implementation 

const rrfChunks = await rrf([bm25chunks,releventChunks],5);





const context = await buildContext(releventChunks);
// console.log("Context:",context);

const response = await generateResponse(query, context);
console.log("Response",response);




