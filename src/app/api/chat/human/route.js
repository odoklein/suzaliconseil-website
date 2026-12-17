import { handleHumanRequest } from "../../../../lib/chat/visitor";

export const dynamic = "force-dynamic";

/** Le visiteur demande à parler à un conseiller : l'équipe est alertée. */
export async function POST(request) {
  return handleHumanRequest(request);
}
