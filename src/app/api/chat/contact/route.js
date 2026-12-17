import { handleContact } from "../../../../lib/chat/visitor";

export const dynamic = "force-dynamic";

/** Le visiteur laisse son nom et son email pour être recontacté. */
export async function POST(request) {
  return handleContact(request);
}
