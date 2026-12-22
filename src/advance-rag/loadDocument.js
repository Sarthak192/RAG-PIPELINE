import { readFile } from "node:fs/promises";

export async function loadDocs(filePath) {
    return await readFile(filePath, "utf8");
}
