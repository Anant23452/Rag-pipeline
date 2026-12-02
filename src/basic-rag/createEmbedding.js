import OpenAI from  "openai";
import dotenv from "dotenv";

dotenv.config();

const openai= new OpenAI({
     apiKey: process.env.OPENAI_API_KEY
})

export async function createEmbedding(chunks){

      const embedding = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: chunks,
        dimensions:1536,
        encoding_format:"float"
    });
    console.log(embedding);
    return embedding;

}