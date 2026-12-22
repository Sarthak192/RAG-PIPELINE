import { chunkDocs } from "./chunkDocument.js";
import { embeddingDocs } from "./embeddingDocument.js";
import { loadDocs } from "./loadDocument.js";
import { storeEmbeddingDocs } from "./storeEmbeddings.js";

processAndStoreDocs("./docs/dario.txt");
processAndStoreDocs("./docs/sam.txt");
processAndStoreDocs("./docs/musk.txt");

async function processAndStoreDocs(filePath) {
    const data = await loadDocs(filePath);
    const chunks = chunkDocs(data);
    const embeddings = await embeddingDocs(chunks);
    await storeEmbeddingDocs(filePath, chunks, embeddings);
}
