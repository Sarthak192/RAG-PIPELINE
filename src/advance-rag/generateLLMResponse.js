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

export async function generateLLMResponse(query, context) {
    const response = await openai.responses.create({
    model: "gpt-5.5",
    instructions: `
        You are a helpful AI assistant.
        Use the provided context to answer the query.
        If the answer is not in the context, respond with 'I don't know.'
        IF RESPONSE IS IN MULTIPLE FILES do add multiple file and paragraph references in the answer.
        DO NOT MAKE UP ANSWERS.
        DO NOT MAKE ANSWERS OUT OF CONTEXT
        ALWAYS GIVE INFORMATION ABOUT THE FILE AND PARAGRAPH WHERE THE ANSWER LIES.
        INFORMATION ABOUT THE FILE AND PARAGRAPH SHOULD BE AVAILABLE IN CONTEXT
        RESPONSE SHOULD BE IN A SINGLE LINE - <answer> (<file_path_1, file_path_2...> - paragraph <paragraph_index_1, paragraph_index_2...>)`,
    input: `Question: ${query} Context: ${context}`,
  });
  return response.output_text;
}
