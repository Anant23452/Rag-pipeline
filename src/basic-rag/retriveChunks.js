
import { QdrantClient } from "@qdrant/js-client-rest";
import * as dotenv from "dotenv";
dotenv.config();

const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

export async function retriveChunks(queryVector){

    const results = await qdrant.query("data",{
        query:queryVector,
        with_payload:true,
        limit:3,
    })
    return results.points;

}