import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

if (!process.env.QDRANT_HOST) {
    throw new Error("QDRANT_HOST is missing. Set it in the project-root .env file.");
}

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

export async function retrieveDocs(embeddings) {
    const results = await client.query("people", {
        query: embeddings,
        with_payload: true,
        limit: 3
    });
    return results.points;
}
