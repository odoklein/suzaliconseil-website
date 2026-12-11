import { redirect } from "next/navigation";
import { getAdminSession } from "../../../lib/admin-auth";
import { getInquiryCounts, getChatAttentionCount } from "../../../lib/admin/queries";
import AdminShell from "./_components/AdminShell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { default: "Admin | Suzali Conseil", template: "%s | Suzali Admin" },
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({ children }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  // Pastilles du menu : une erreur de lecture ne doit jamais bloquer l'admin.
  const [inquiries, chat] = await Promise.all([
    getInquiryCounts().catch(() => null),
    getChatAttentionCount(),
  ]);

  return <AdminShell badges={{ inquiries: inquiries?.new || 0, chat: chat || 0 }}>{children}</AdminShell>;
}
