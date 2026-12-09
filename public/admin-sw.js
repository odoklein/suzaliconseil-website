/*
 * Service worker de la messagerie admin (portée /admin/ uniquement) :
 * affiche les notifications bureau envoyées par le serveur quand un visiteur
 * écrit sur le chat, même si l'onglet de l'admin est fermé.
 * Il n'intercepte aucune requête (pas de cache).
 */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : "" };
  }
  const title = data.title || "Nouveau message sur le chat";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || "",
      tag: data.tag || "suzali-chat",
      renotify: true,
      icon: "/icon.svg",
      badge: "/icon.svg",
      data: { url: data.url || "/admin/chat" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/admin/chat", self.location.origin);
  if (target.origin !== self.location.origin) return;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      const existing = clients.find((c) => new URL(c.url).pathname.startsWith("/admin/chat"));
      if (existing) {
        existing.navigate(target.href).catch(() => {});
        return existing.focus();
      }
      return self.clients.openWindow(target.href);
    }),
  );
});
