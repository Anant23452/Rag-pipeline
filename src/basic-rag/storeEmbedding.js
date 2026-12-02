import { QdrantClient } from "@qdrant/js-client-rest";
import * as dotenv from "dotenv";
dotenv.config();

const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});


await qdrant.createCollection("data", {
    vectors: { size: 1536, distance: "Cosine" },
});
export async function storeEmbedding(filepath, chunks, embedding) {
    const points = chunks.map((chunk, index) => ({
        id: index+1,
        vector: embedding[index],
        payload: {
            filepath,
            chunk,
            paraIndex: index + 1,
        },
    }));

    await qdrant.upsert("data", { points });
}