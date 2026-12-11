import { redirect } from "next/navigation";
import AdminLoginForm from "./AdminLoginForm";
import { getAdminSession } from "../../../lib/admin-auth";

export const metadata = {
  title: "Admin | Connexion",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <main className="admin-ui flex min-h-dvh items-center justify-center bg-[#0D332B] p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white/10 p-8 shadow-xl">
        <h1 className="mb-1 text-center text-xl font-semibold text-white">Suzali Admin</h1>
        <p className="mb-6 text-center text-sm text-white/80">Articles, demandes et messagerie du site</p>
        <AdminLoginForm />
      </div>
    </main>
  );
}
