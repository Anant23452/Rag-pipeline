import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});


await client.createCollection("items", {
    vectors: { size: 384, distance: "Cosine" },
});