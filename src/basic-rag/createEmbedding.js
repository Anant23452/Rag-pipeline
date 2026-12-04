
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import { EMBEDDING_MODEL, VECTOR_DIMENSION } from "./config.js";


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    vertexai: false
});

export async function createEmbedding(chunks) {

    const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: chunks,
    config: {
        outputDimensionality: VECTOR_DIMENSION,
        taskType: "RETRIEVAL_DOCUMENT"
    }
});
   return response.embeddings.map((item, index) => ({
    id: index,
    text: chunks[index],
    embedding: item.values
}));
}
