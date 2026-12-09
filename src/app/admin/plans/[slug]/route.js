import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "../../../../lib/admin-auth";

// Pages internes (plans, checklists) réservées à l'équipe : mêmes accès que l'admin.
// Les fichiers vivent dans /private-pages, hors de /public, donc jamais servis sans session.
const DIR = path.join(process.cwd(), "private-pages");
const SLUG = /^[a-z0-9-]{1,80}$/;

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const { slug } = await params;
  if (!(await getAdminSession())) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  if (!SLUG.test(slug)) return new NextResponse("Page introuvable", { status: 404 });

  let html;
  try {
    html = await readFile(path.join(DIR, `${slug}.html`), "utf8");
  } catch {
    return new NextResponse("Page introuvable", { status: 404 });
  }

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
    },
  });
}
