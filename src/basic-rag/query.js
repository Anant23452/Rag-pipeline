import { createEmbedding } from "./createEmbedding";
import { retriveChunks } from "./retriveChunks";

const query = "What is the price of the Pro plan?";

const [embedding] = await createEmbedding([query]);

const releventChunks= await retriveChunks(embedding);
console.log(releventChunks);
