import { NextResponse } from "next/server";
import { runArticleCron } from "../../../../lib/article-cron.js";
import { articleCronDeps as deps } from "../../../../lib/article-cron-deps.js";

/** Vercel Cron envoie Authorization: Bearer <CRON_SECRET> */
function isAuthorized(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const auth = request.headers.get("authorization");
  return auth === `Bearer ${secret}`;
}

export async function GET(request) {
  return handleCron(request);
}

export async function POST(request) {
  return handleCron(request);
}

// Visible SANS le secret (même sur un 401) : permet de vérifier, avant d'appeler la route avec ?dryRun=1,
// que la version déployée connaît bien ce mode. Une ancienne version l'ignorerait et ferait un vrai appel.
const FEATURES_HEADER = { "x-cron-features": "dry-run,attempt-cap,figure-guard" };

async function handleCron(request) {
  // L'authentification passe AVANT tout, y compris le mode dryRun.
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: FEATURES_HEADER });
  }

  // ?dryRun=1 : exécute les contrôles (auth, cadence, cible, plafond d'essais) en lecture
  // seule et dit ce que ferait un vrai appel, sans appeler Mistral ni rien écrire.
  const dryRunParam = new URL(request.url).searchParams.get("dryRun");
  const dryRun = dryRunParam === "1" || dryRunParam === "true";

  try {
    const { status, body } = await runArticleCron({ dryRun, deps });
    return NextResponse.json(body, { status, headers: FEATURES_HEADER });
  } catch (err) {
    console.error("Cron generate-article error:", err);
    return NextResponse.json(
      { error: err.message || "Generation failed", ...(dryRun ? { dryRun: true } : {}) },
      { status: 500, headers: FEATURES_HEADER },
    );
  }
}
