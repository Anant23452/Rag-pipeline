
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    vertexai: false
});

export async function createEmbedding(chunks) {

    const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: chunks,
    config: {
        outputDimensionality: 1536,
        taskType: "RETRIEVAL_DOCUMENT"
    }
});
   return response.embeddings.map((item, index) => ({
    id: index,
    text: chunks[index],
    embedding: item.values
}));
}
