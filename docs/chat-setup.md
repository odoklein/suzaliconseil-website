# Chat du site : mise en service

Assistant IA (OpenAI) sur toutes les pages publiques + messagerie de l'équipe dans `/admin/chat`.

## 1. Créer les tables (une fois)
Exécuter `docs/chat-tables.sql` dans la console Neon (SQL Editor). Tant que les tables
n'existent pas, la bulle ne s'affiche pas et `/admin/chat` affiche cette consigne.

## 2. Variables d'environnement (Dokploy)
| Variable | Rôle |
|---|---|
| `OPENAI_API_KEY` | déjà présente (images de l'admin) ; sans elle, les messages arrivent quand même à l'équipe |
| `OPENAI_CHAT_MODEL` | optionnel, défaut `gpt-4.1-mini` |
| `CHAT_NOTIFY_TO` | optionnel, adresse des alertes chat (défaut : `LEADS_TO`, puis `CONTACT_TO`) |
| `CHAT_DAILY_AI_LIMIT` | optionnel, plafond de réponses IA par jour (défaut 400) |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | notifications bureau même onglet fermé : `npx web-push generate-vapid-keys` |
| `VAPID_SUBJECT` | optionnel, défaut `mailto:contact@suzaliconseil.com` |

Les emails utilisent la configuration SMTP existante (`SMTP_*`).

## 3. Côté équipe
Ouvrir `/admin/chat` → « Activer les notifications bureau » sur chaque navigateur de l'équipe.

## Fonctionnement
- L'IA répond tant que l'équipe n'a pas répondu ; une réponse de l'équipe (ou « Prendre la main ») la met en pause, « Rendre la main à l'IA » la relance.
- Alertes email à l'équipe : nouvelle conversation, demande de conseiller, email laissé, puis au plus un email toutes les 10 min par conversation suivie par l'équipe. Notification bureau à chacun de ces événements.
- Si le visiteur a quitté le site (plus vu depuis 90 s) et laissé son email, la réponse de l'équipe lui est aussi envoyée par email.
- Limites : 15 messages / 5 min et 60 / h par IP, 40 réponses IA par conversation, plafond quotidien.
