import { handlePoll, handleSend } from "../../../../lib/chat/visitor";

export const dynamic = "force-dynamic";

/** Nouveaux messages d'une conversation (réponses de l'équipe), jeton dans x-chat-token. */
export async function GET(request) {
  return handlePoll(request);
}

/** Message du visiteur ; réponse de l'assistant IA si l'équipe n'a pas pris la main. */
export async function POST(request) {
  return handleSend(request);
}
