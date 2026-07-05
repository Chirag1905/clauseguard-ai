import OpenAI from "openai";

// Initialize the OpenAI client pointing to Mesh API's base URL
export const mesh = new OpenAI({
    baseURL: "https://api.meshapi.ai/v1",
    apiKey: process.env.MESH_API_KEY,
});

// Centralized model routing for the hackathon.
// Mesh API expects provider-prefixed model IDs such as "openai/gpt-4o".
const fallbackModel = "openai/gpt-4o";

export const MODELS = {
    primary: process.env.MESH_MODEL ?? fallbackModel,
    verifier: process.env.MESH_VERIFIER_MODEL ?? fallbackModel,
    translator: process.env.MESH_TRANSLATOR_MODEL ?? fallbackModel,
} as const;