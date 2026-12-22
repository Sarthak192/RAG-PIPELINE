import { buildContext } from "./buildContext.js";
import { embeddingDocs } from "./embeddingDocument.js";
import { generateLLMResponse } from "./generateLLMResponse.js";
import { retrieveBM25 } from "./retreiveBM25.js";
import { retrieveDocs } from "./retrieveDocument.js";
import { RRF } from "./rrf.js";

const query = "Who build Anthtropic and who were the co-founders?";

const [embeddings] = await embeddingDocs([query]);
// const relevantDocs = await retrieveDocs(embeddings);
// const bm25Results = await retrieveBM25(query);
const [relevantDocs, bm25Results] = await Promise.all([retrieveDocs(embeddings), retrieveBM25(query)]);
const chunks = await RRF([relevantDocs, bm25Results], 3);
const context = await buildContext(chunks);
const response = await generateLLMResponse(query, context);
console.log("Response:", response);
