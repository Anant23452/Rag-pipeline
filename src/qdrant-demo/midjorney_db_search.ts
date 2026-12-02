import { QdrantClient } from "@qdrant/js-client-rest";
import * as dotenv from "dotenv";
dotenv.config();

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});


//only thing we have to change is the collection name from "items" to "midjourney_db" and the query text to "gibli art"

  
    //   error: 'Wrong input: Vector dimension error: expected dim: 512, got 384' because the vector size of the midjourney_db collection is 512, while the vector size of the items collection is 384. So we need to change the query text to "gibli art" and the collection name to "midjourney_db" to get the correct results.

const queryText = "gibli art";

const results = await client.query("midjourney_db", {
    query: {
        text: queryText,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    with_payload: true,
    limit: 5,
});

for (const result of results.points) {
    console.log(`Item: ${result.payload?.item_name || "N/A"}`);
    console.log(`Score: ${result.score}`);
    console.log(`Description: ${result.payload?.description || "N/A"}`);
    console.log(`Price: ${result.payload?.price || "N/A"}`);
    console.log("---");
}