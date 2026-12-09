import { handleStatus } from "../../../../lib/chat/visitor";

export const dynamic = "force-dynamic";

/** La bulle de chat ne s'affiche que si le chat est prêt (tables créées). */
export async function GET() {
  return handleStatus();
}
