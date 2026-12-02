import { QdrantClient } from "@qdrant/js-client-rest";
import * as dotenv from "dotenv";
dotenv.config();



const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});



// Check if the collection exists, if not create it
const { exists } = await qdrant.collectionExists("data");

if (!exists) {
    await qdrant.createCollection("data", {
        vectors: {
            size: 1536,
            distance: "Cosine"
        }
    });

    console.log("Collection created");
} else {
    console.log("Collection already exists");
}






export async function storeEmbedding(filepath, chunks, embedding) {
    const points = chunks.map((chunk, index) => ({
        id: index+1,
        vector: embedding[index].embedding,
        payload: {
            filepath,
            chunk,
            paraIndex: index + 1,
        },
    }));

    await qdrant.upsert("data", { points });
}