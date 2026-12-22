export function chunkDocs(data) {
    return data.split('\n\n').map(chunk => chunk.trim()).filter(chunk => chunk.length > 0);
}
