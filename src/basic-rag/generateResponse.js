



import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    vertexai: false
});

export async function generateResponse(query, context) {

    const prompt = `
    You are a helpful AI assistant.

    Answer the question using only the provided context.
    If the answer is not available in the context,
    say "I don't have enough information to answer."

    Context:
    ${context}

    Question:
    ${query}

    Answer:
    `;

   try {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt
    });
    return response.text;
} catch (err) {
    if (err.status !== 503) throw err;
    const fallback = await ai.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: prompt
    });
    return fallback.text;
}
    
}


