import { handleReply } from "../../../../../../../lib/chat/admin";

export const dynamic = "force-dynamic";

/** Réponse de l'équipe : l'assistant IA se met en pause sur cette conversation. */
export async function POST(request, { params }) {
  const { id } = await params;
  return handleReply(request, id);
}
