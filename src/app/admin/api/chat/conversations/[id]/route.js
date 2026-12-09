import { handleThread, handleUpdate } from "../../../../../../lib/chat/admin";

export const dynamic = "force-dynamic";

/** Messages d'une conversation (?after=<id>, ?read=1 pour la marquer lue). */
export async function GET(request, { params }) {
  const { id } = await params;
  return handleThread(request, id);
}

/** { mode: "ai" | "human", status: "open" | "closed" } */
export async function PATCH(request, { params }) {
  const { id } = await params;
  return handleUpdate(request, id);
}
