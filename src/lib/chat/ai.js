import OpenAI from "openai";
import { getSystemPrompt } from "./knowledge.js";

/*
 * Réponse de l'assistant via l'API OpenAI (clé OPENAI_API_KEY, déjà utilisée
 * pour les images de l'admin). Modèle réglable avec OPENAI_CHAT_MODEL.
 */
const DEFAULT_MODEL = "gpt-4.1-mini";
const HISTORY_LIMIT = 16; // derniers messages envoyés au modèle
const MAX_OUTPUT_TOKENS = 500;

let client = null;

export function isAiConfigured() {
  return Boolean(process.env.OPENAI_API_KEY);
}

function getClient() {
  if (!client) {
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 30_000, maxRetries: 1 });
  }
  return client;
}

/**
 * @param {{ role: string, content: string }[]} history messages de la conversation, du plus ancien au plus récent
 * @returns {Promise<string>} texte de la réponse
 */
export async function generateAssistantReply(history) {
  if (!isAiConfigured()) throw new Error("OPENAI_API_KEY manquant");

  const input = history
    .filter((m) => m.role !== "system")
    .slice(-HISTORY_LIMIT)
    .map((m) => ({
      role: m.role === "visitor" ? "user" : "assistant",
      // Les réponses de l'équipe sont signées pour que le modèle sache qui a parlé.
      content: m.role === "admin" ? `[Réponse d'un conseiller Suzali] ${m.content}` : m.content,
    }));

  const response = await getClient().responses.create({
    model: process.env.OPENAI_CHAT_MODEL || DEFAULT_MODEL,
    instructions: await getSystemPrompt(),
    input,
    max_output_tokens: MAX_OUTPUT_TOKENS,
    store: false,
  });

  const text = (response.output_text || "").trim();
  if (!text) throw new Error("Réponse vide du modèle");
  return text;
}
