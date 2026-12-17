/*
 * Limiteur en mémoire (fenêtre glissante). Le site tourne sur un seul serveur
 * Node (Dokploy) : suffisant contre les abus simples ; remis à zéro à chaque déploiement.
 */
const buckets = new Map();

/**
 * @returns {boolean} true si l'action est autorisée (et comptée)
 */
export function rateLimit(key, { limit, windowMs }) {
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return false;
  }
  hits.push(now);
  buckets.set(key, hits);

  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (!v.length || now - v[v.length - 1] > 3_600_000) buckets.delete(k);
    }
  }
  return true;
}

/** IP du client derrière Cloudflare / le proxy de Dokploy. */
export function clientIp(headers) {
  return (
    headers.get("cf-connecting-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
