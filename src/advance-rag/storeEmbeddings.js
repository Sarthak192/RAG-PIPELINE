import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

if (!process.env.QDRANT_HOST) {
    throw new Error("QDRANT_HOST is missing. Set it in the project-root .env file.");
}

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

await client.createCollection("people", {
    vectors: { size: 1536, distance: "Cosine" },
});

export async function storeEmbeddingDocs(filePath, chunks, embeddings) {
    const points = chunks.map((chunk, idx) => ({
        id: randomUUID(),
        vector: embeddings[idx],
        payload: {
            text: chunk,
            filePath,
            paragraphIndex: idx+1,
        },
    }));
    await client.upsert("people", { points });
}
