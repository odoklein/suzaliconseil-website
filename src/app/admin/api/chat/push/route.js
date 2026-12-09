import { handlePush } from "../../../../../lib/chat/admin";

export const dynamic = "force-dynamic";

/** Abonne ce navigateur aux notifications bureau ({ subscription }). */
export async function POST(request) {
  return handlePush(request);
}

/** Désabonne ce navigateur ({ endpoint }). */
export async function DELETE(request) {
  return handlePush(request);
}
