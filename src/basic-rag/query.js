import { createEmbedding } from "./createEmbedding.js";
import { retriveChunks } from "./retriveChunks.js";

const query = "What is the company information?";

const embedding= await createEmbedding([query]);

const queryVector = embedding[0].embedding;

const releventChunks= await retriveChunks(queryVector);
console.log(releventChunks);
