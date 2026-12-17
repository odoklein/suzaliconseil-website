import webpush from "web-push";
import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { adminPushSubscriptions } from "../../db/schema.js";

/*
 * Notifications bureau de l'équipe (Web Push) : arrivent même quand l'onglet
 * de l'admin est fermé, tant que le navigateur tourne.
 * Clés VAPID : VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY (npx web-push generate-vapid-keys),
 * VAPID_SUBJECT optionnel (mailto:…). Sans elles, rien n'est envoyé.
 */

let configured = null;

export function getVapidPublicKey() {
  return process.env.VAPID_PUBLIC_KEY || null;
}

function ensureConfigured() {
  if (configured !== null) return configured;
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) {
    configured = false;
    return false;
  }
  try {
    webpush.setVapidDetails(
      process.env.VAPID_SUBJECT || "mailto:contact@suzaliconseil.com",
      publicKey,
      privateKey,
    );
    configured = true;
  } catch (error) {
    console.error("push: clés VAPID invalides", error);
    configured = false;
  }
  return configured;
}

export async function saveSubscription(subscription) {
  const endpoint = subscription?.endpoint;
  const p256dh = subscription?.keys?.p256dh;
  const auth = subscription?.keys?.auth;
  if (
    typeof endpoint !== "string" || !endpoint.startsWith("https://") || endpoint.length > 1000 ||
    typeof p256dh !== "string" || p256dh.length > 200 ||
    typeof auth !== "string" || auth.length > 100
  ) {
    throw new Error("Abonnement invalide");
  }
  await db
    .insert(adminPushSubscriptions)
    .values({ endpoint, p256dh, auth })
    .onConflictDoUpdate({ target: adminPushSubscriptions.endpoint, set: { p256dh, auth } });
}

export async function deleteSubscription(endpoint) {
  if (typeof endpoint !== "string") return;
  await db.delete(adminPushSubscriptions).where(eq(adminPushSubscriptions.endpoint, endpoint));
}

/** Envoie une notification à tous les navigateurs abonnés. Ne lève jamais. */
export async function sendPushToTeam({ title, body, url, tag }) {
  if (!ensureConfigured()) return;
  let subscriptions = [];
  try {
    subscriptions = await db.select().from(adminPushSubscriptions);
  } catch (error) {
    console.error("push: lecture des abonnements impossible", error);
    return;
  }
  const payload = JSON.stringify({ title, body, url, tag });
  await Promise.all(
    subscriptions.map(async (sub) => {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          payload,
          { TTL: 3600, urgency: "high" },
        );
      } catch (error) {
        // 404 / 410 : le navigateur a retiré l'abonnement.
        if (error?.statusCode === 404 || error?.statusCode === 410) {
          await deleteSubscription(sub.endpoint).catch(() => {});
        } else {
          console.error("push: envoi impossible", error?.statusCode || error);
        }
      }
    }),
  );
}
