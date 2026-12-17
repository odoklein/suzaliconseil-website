# FR/EN site — design (approved 2026-12-16)

## Intent

Offer the public site in English as well as French. Owner's request: "make it multilanguage FR/ENG".
Working reading (not contradicted by the owner): the English pages are for foreign companies that
want to prospect the French market. They should be indexable and findable, without any risk to the
French rankings built so far.

## Goals

- Every main public page exists in English at `/en/…`, with English slugs.
- A "FR | EN" switch in the menu and footer opens the same page in the other language.
- Google sees each FR/EN pair: `hreflang` fr / en / x-default (= FR) on every page, both versions
  in the sitemap with their alternates, `<html lang>` right in the server HTML.
- English text written by Claude, every figure, price and name kept exactly as in French; reviewed
  by the owner (or someone fluent) before anything goes live.

## Non-goals (this round)

- Blog articles (`/actualites`) and the auto-writer: French only. English menu says "Insights (in French)".
- Legal notice: French only, linked from the English footer as "Legal notice (in French)".
- Admin and client portal: French only.
- Database changes (e.g. English project descriptions): none without the owner's OK.

## Anti-goals

- Any change to a French URL, title, description, canonical or visible French text.
- Automatic redirect by browser language or IP.
- Invented content in English (figures, clients, testimonials) — same rule as French.

## Behaviour

- French stays at the current URLs. English under `/en`, e.g. `/en/services/b2b-lead-generation`.
- Contact form and chat show English on English pages; emails to the team stay French with a line
  "Message envoyé depuis la version anglaise du site".
- Booking widget opens in English where the provider allows it.

## URL map (FR → EN)

| FR | EN |
|---|---|
| `/` | `/en` |
| `/services` | `/en/services` |
| `/services/commercial` | `/en/services/sales` |
| `/services/digital` | `/en/services/digital` |
| `/services/digital/branding-identite` | `/en/services/digital/branding` |
| `/services/digital/developpement-automatisation` | `/en/services/digital/development-automation` |
| `/services/digital/seo-acquisition` | `/en/services/digital/seo-acquisition` |
| `/services/digital/sites-web-ecommerce` | `/en/services/digital/websites-ecommerce` |
| `/services/digital/strategie-digitale` | `/en/services/digital/digital-strategy` |
| `/services/agence-generation-de-leads-paris` | `/en/services/lead-generation-agency-paris` |
| `/services/campagnes-email-sms-b2b` | `/en/services/b2b-email-sms-campaigns` |
| `/services/fichier-prospection-b2b` | `/en/services/b2b-prospect-database` |
| `/services/generation-leads-b2b` | `/en/services/b2b-lead-generation` |
| `/services/marketing-b2b-externalise` | `/en/services/outsourced-b2b-marketing` |
| `/services/outbound-marketing-b2b` | `/en/services/b2b-outbound-marketing` |
| `/services/prise-rendez-vous-b2b` | `/en/services/b2b-appointment-setting` |
| `/services/prospection-commerciale-externalisee` | `/en/services/outsourced-sales-prospecting` |
| `/services/qualification-leads-b2b` | `/en/services/b2b-lead-qualification` |
| `/services/teleprospection-b2b` | `/en/services/b2b-telemarketing` |
| `/services/vente-marque-blanche` | `/en/services/white-label-sales` |
| `/offres` | `/en/pricing` |
| `/contact` | `/en/contact` |
| `/equipe` | `/en/team` |
| `/etudes-de-cas` | `/en/case-studies` |
| `/carrieres` | `/en/careers` |
| `/suzalink-crm` | `/en/suzalink-crm` |

Pages without an English version (`/actualites/*`, `/mentions-legales`): the switch leads to `/en`, and
they carry no `hreflang`.

## How it is built (Claude's calls, owner handed over the how)

- **Two root layouts** via route groups: `src/app/(fr)/…` (today's pages, moved without URL change,
  `<html lang="fr">`) and `src/app/(en)/en/…` (`<html lang="en">`). Keeps service pages static; reading
  the path from request headers would have made every page dynamic. Unmatched URLs use
  `global-not-found.jsx` (Next 16, `experimental.globalNotFound`). Relative imports in moved files become `@/…`.
- **No new library.** A `LocaleProvider` (client context) set by each root layout; each component keeps
  its copy next to the code as `{ fr: {…}, en: {…} }` and picks by locale. French strings are moved, not
  reworded. Long content files get an English sibling (`content/services/x.en.js`).
- **One route map** (`src/lib/i18n/routes.js`) drives internal links, the switch, `hreflang` and the sitemap.
- `createPageMetadata` takes a `locale`, adds `alternates.languages` and the right `og:locale`.
- JSON-LD on English pages: `inLanguage: "en"`, English service names, same Organization `@id`.

## Risks and notes

- Moving every page file is a large diff on the French side. Check: the rendered FR HTML (title, meta,
  canonical, H1, JSON-LD, status) must be byte-identical apart from the added `hreflang` links —
  compared page by page before/after.
- `global-not-found` is experimental: the 404 status and page must be checked on the Cloudflare build too.
- Pages in task T1 (cannibalisation) are translated as they are; a later FR merge gets the same 301 in EN.
- Home "Projects" come from the database in French; shown as they are on `/en` until there are English fields.
- CLAUDE.md §8 ("all visible content is in French") to be updated once live.
