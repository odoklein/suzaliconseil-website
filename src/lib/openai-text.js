import OpenAI from "openai";

/*
 * Texte généré par OpenAI pour tout le site : articles automatiques (ai-writer.js) et
 * aide IA de l'admin (admin/ai-assist.js). Le chat (chat/ai.js) et les images de
 * couverture (featured-image.js) utilisent la même clé OPENAI_API_KEY.
 *
 * Modèle réglable avec OPENAI_TEXT_MODEL (par défaut gpt-4.1).
 */
export const DEFAULT_TEXT_MODEL = "gpt-4.1";

let client = null;

export function isOpenAiConfigured() {
  return Boolean(process.env.OPENAI_API_KEY);
}

export function textModel() {
  return process.env.OPENAI_TEXT_MODEL || DEFAULT_TEXT_MODEL;
}

function getClient() {
  if (!isOpenAiConfigured()) throw new Error("OPENAI_API_KEY is not set");
  if (!client) {
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 120_000, maxRetries: 1 });
  }
  return client;
}

/**
 * Envoie un prompt et renvoie la réponse JSON analysée (mode JSON d'OpenAI : la réponse
 * est forcément un objet JSON ; le prompt doit mentionner « JSON »).
 * @param {string} prompt
 * @param {{ temperature?: number }} [options]
 * @returns {Promise<object>}
 */
export async function completeJson(prompt, { temperature = 0.4 } = {}) {
  const response = await getClient().chat.completions.create({
    model: textModel(),
    temperature,
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }],
  });
  const raw = response?.choices?.[0]?.message?.content;
  if (!raw) throw new Error("Le modèle n'a rien renvoyé.");
  const match = String(raw).match(/\{[\s\S]*\}/);
  return JSON.parse(match ? match[0] : raw);
}
