import { buildContext } from "./buildConext.js";
import { createEmbedding } from "./createEmbedding.js";
import { generateResponse } from "./generateResponse.js";
import { retriveChunks } from "./retriveChunks.js";

const query = "What is the company information?";

const embedding= await createEmbedding([query]);

const queryVector = embedding[0].embedding;

const releventChunks= await retriveChunks(queryVector);
// console.log(releventChunks);
const context = await buildContext(releventChunks);
// console.log("Context:",context);

const response = await generateResponse(query, context);
console.log("Response",response);




