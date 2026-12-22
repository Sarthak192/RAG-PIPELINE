export async function buildContext(relevantChunks) {
    return relevantChunks.map((chunk, idx) => `File: ${chunk.payload.filePath} - Paragraph ${chunk.payload.paragraphIndex}: ${chunk.payload.text}`).join("\n\n");
}
