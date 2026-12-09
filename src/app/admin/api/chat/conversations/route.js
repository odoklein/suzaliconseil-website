import { handleList } from "../../../../../lib/chat/admin";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return handleList(request);
}
