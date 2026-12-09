import { isChatStorageReady } from "../../../../lib/chat/store";
import { isAiConfigured } from "../../../../lib/chat/ai";
import { getVapidPublicKey } from "../../../../lib/chat/push";
import AdminChat from "./AdminChat";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Messagerie | Suzali Admin",
  robots: { index: false, follow: false },
};

export default async function AdminChatPage({ searchParams }) {
  const sp = await searchParams;
  const ready = await isChatStorageReady();

  if (!ready) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5">
        <h1 className="text-xl font-bold text-[#0D332B]">Messagerie du chat</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
          Les tables du chat n&apos;existent pas encore dans la base. Exécutez une fois le fichier{" "}
          <code className="rounded bg-gray-100 px-1.5 py-0.5">docs/chat-tables.sql</code> dans la
          console Neon (SQL Editor), puis rechargez cette page. Tant qu&apos;elles n&apos;existent
          pas, la bulle de chat ne s&apos;affiche pas sur le site.
        </p>
      </div>
    );
  }

  return (
    <AdminChat
      initialConversationId={typeof sp?.c === "string" ? sp.c : null}
      vapidPublicKey={getVapidPublicKey()}
      status={{
        ai: isAiConfigured(),
        email: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
      }}
    />
  );
}
