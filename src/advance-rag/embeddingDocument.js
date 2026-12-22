import OpenAI from "openai";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing. Set it in the project-root .env file.");
}

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function embeddingDocs(chunks) {
    const embedding = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: chunks,
        encoding_format: "float",
        dimensions: 1536,
    });
    return embedding.data.map((item) => item.embedding);
}
