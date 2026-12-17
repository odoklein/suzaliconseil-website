# SEO review — 22 Sep → 21 Nov 2026, and plan to 23 Dec

Sources: Search Console exports of 2026-11-23 (Performance « 3 derniers mois », web search; Pages/Coverage report), plus production checks with `curl` on 2026-11-23.

## 1. The numbers

| 30-day window | Clicks | Impressions | Impr./day | CTR | Avg. position |
|---|---|---|---|---|---|
| 22 Aug → 21 Sep (before the SEO work) | 19 | 662 | 21 | 2.9 % | 54.9 |
| 22 Sep → 21 Oct | 28 | 1,207 | 40 | 2.3 % | 43.3 |
| 22 Oct → 21 Nov (B2…T1 live) | **46** | **3,510** | **113** | 1.3 % | 57.9 |

- **Clicks ×2.4, impressions ×5.3** in two months. Best week ever: 14–20 Nov, 18 clicks (8 on 17 Nov).
- Average position got *worse* (43 → 58) **because** Google now shows the site on many more commercial queries, entering at positions 50–90. That is the normal first step; it is not a ranking loss.
- CTR fell for the same reason (impressions at position 60+ never get clicked).

### Brand vs. non-brand
- Brand queries (« suzali conseil », « suzali ») = 72 of 93 clicks (77 %). Non-brand = 4,558 impressions but almost no clicks.
- The homepage takes 86 of 93 clicks. No service page or article has more than 2 clicks.
- **France: 41 clicks (pos. 58). Algeria: 41 clicks (pos. 4.6, 130 impressions)** — almost certainly brand searches by people who know Suzali (team, partners). Real French prospect traffic is therefore ~40 clicks in 3 months.

### Indexing
| Date | Indexed | Not indexed |
|---|---|---|
| 28 Aug | 43 | 4,081 (WordPress-hack spam) |
| 22 Sep | 43 | 230 |
| 20 Oct | 38 | 215 |
| 24 Oct | 38 | 341 (new spam URLs discovered) |
| 16 Nov | **44** | 339 |

Not-indexed breakdown today: 236 × 404 (mostly spam, now answering 410 — Google still files 410 under « Introuvable »), 50 × redirect (expected: www, old slugs, T1 merges), **26 × « Explorée, actuellement non indexée »**, **10 × Google chose another canonical**, 6 × alternate with good canonical, 4 × duplicate without canonical, 3 × noindex, 3 × robots.txt, 1 × discovered not indexed.

Checked in production on 23 Nov: www → 301 non-www, http → 301 https, the T1/C4 merged articles → 308 to their target, sitemap = 43 URLs. OK.

## 2. Where each target query stands

| Query (impressions) | Position | Page Google picks | Reading |
|---|---|---|---|
| agence outbound (345) + outbound b2b (110) + agence outbound marketing (85) | **31–38** | `/services/outbound-marketing-b2b` (pos. 30.9) | Closest commercial target to page 1–2. Priority. |
| prospection externalisée (418) + prospection commerciale externalisée (301) + externalisation prospection commerciale (138) | 51–58 | `/services/prospection-commerciale-externalisee` (1,020 impr., pos. 54.7) | T1 merge done 12 Nov — wait for Google to consolidate, then push links. |
| agence (de) génération de leads b2b (330 + 218 + 124) + génération de leads b2b (300 + 112) | **64–81** | `/services/generation-leads-b2b` (1,261 impr., pos. 74.9), also `/agence-generation-de-leads-paris` (pos. 59.5) and 2 articles | Weakest, and still split over 4 URLs. Next cannibalisation decision. |
| marketing externalisé b2b (75) / marketing b2b externalisé (4) | 57 / **17.5** | `/services/marketing-b2b-externalise` (C2, new) | Young page, moving. |
| inbound vs outbound family (~80 total) | 19–88 | outbound-vs-inbound article (pos. 44.5) | Rewritten 6 Nov (B13); wait. |

The 4 content-plan articles (T3, live 5 Nov) already rank: comparatif pos. 42.6, vrai coût pos. 32.3, prix agence pos. 32.5, forfait vs RDV pos. 7 (few impressions yet).

Long « je suis directeur d'une entreprise de … en France, comment automatiser le suivi de contacts commerciaux ? » queries show Suzali at **positions 5–11** (AI-style queries, 15 impressions total). Small but a free signal for a practical article.

## 3. What is wrong / still open

1. **Authority, not technique, is now the bottleneck.** Technical SEO (B1–B16) is done; commercial queries stay at 50–80 because the domain has almost no backlinks. Nothing in the code can fix that alone.
2. **« génération de leads b2b » is still cannibalised** (4 URLs).
3. **26 pages crawled but not indexed + 10 canonical mismatches** — the export only gives counts; the URL lists must be exported from Search Console.
4. `https://app.suzaliconseil.com/` appeared in search (16 impressions, pos. 7.6) and answers **503** today. It is outside this repo: owner decision (fix, or noindex/block).
5. The old `https://www.suzaliconseil.com/sitemap.xml` is still registered in Search Console.
6. B11 (images and performance, Lighthouse mobile) is the only open B task.
7. T4 (internal links listed by the team) still waiting for the team's list.
8. Automatic articles (T2) still paused: `article_generation_attempts` table not created.

## 4. Timeline, 24 Nov → 23 Dec 2026 (10 points)

| # | When | Task | Who | Done when |
|---|---|---|---|---|
| 1 | Mon 24 – Tue 25 Nov | **Search Console housekeeping**: remove the old www sitemap; « Valider la correction » on the 404 and redirect groups; export the URL lists of « Explorée non indexée », « Google a choisi une autre canonique » and « En double sans canonique ». Decide what to do with `app.suzaliconseil.com` (503, visible in Google). | Owner (GSC) | 3 URL lists sent to Odo; app subdomain decision taken |
| 2 | Wed 26 – Fri 28 Nov | **Fix the 40 problem URLs** from point 1: for each, 301 to the right page, improve, or accept. Report + table before going live. | Odo / Claude | Branch ready, report, « OK en ligne » |
| 3 | Wed 26 Nov – Tue 2 Dec | **T1 part 2 — « génération de leads b2b »**: one page per query among `/services/generation-leads-b2b`, `/services/agence-generation-de-leads-paris`, the « comment bien choisir » and « industrie » articles. Proposal first, owner decides, then merge + 301 + links. | Claude proposes → owner decides | 1 URL per query; old URLs in 301 |
| 4 | Mon 1 – Fri 5 Dec | **Push « agence outbound » (pos. 35 → target < 20)**: strengthen `/services/outbound-marketing-b2b` (H1/title on the exact query, FAQ, proof once real data exists) and point every outbound-related article to it with a descriptive anchor. | Claude (draft → review) | Live; indexing requested |
| 5 | Mon 1 – Fri 5 Dec | **Quick wins at positions 10–20**: « marketing b2b externalisé » (17.5), « génération leads industrie » (14.6), « vente marque blanche » page (16.3), « outbound versus inbound » (19): title/meta/H2/FAQ on the matching page. | Claude (draft → review) | Live; indexing requested |
| 6 | Mon 8 – Wed 10 Dec | **T4 internal links**: team sends « ancien article → nouvel article → phrase »; add links from old articles to the 4 T3 articles and the MQL/SQL article. | Team list → Claude | Every T3 article gets ≥ 3 internal links |
| 7 | Mon 1 – Fri 19 Dec (continuous) | **Backlinks / authority** (biggest lever now): Google Business Profile complete, professional directories, partners, clients who agree to cite Suzali, LinkedIn articles linking to service pages, 1 guest article. Real mentions only, no link buying. | Team | ≥ 5 new real referring domains |
| 8 | Wed 10 – Fri 12 Dec | **B11 performance**: Lighthouse mobile before/after on `/` and 2 service pages; images WebP/AVIF, `width/height`, lazy-load, LCP `fetchpriority`. | Claude | Report with before/after scores |
| 9 | Mon 15 – Fri 19 Dec | **New practical content (1/week)**: « Comment automatiser le suivi de ses contacts commerciaux » (Suzali already pos. 5–11 on these questions) and one more « comment / modèle de » article. Either manual via the admin, or T2 once the table is created (dryRun first). | Team writes / Claude formats | 2 articles live with FAQ |
| 10 | Mon 22 – Tue 23 Dec | **Monthly review**: new Search Console export, compare with this file. | Claude | Next review file |

### Targets for 23 Dec (realistic, based on the current trend)
- Indexed pages: 44 → **≥ 50**; « Explorée non indexée »: 26 → **< 10**.
- Impressions: ~120/day → **≥ 160/day**.
- Non-brand clicks (France): **≥ 20** over the month (vs. a handful today).
- « agence outbound »: pos. 35 → **< 20**. « prospection externalisée »: pos. 52 → **< 35**.

All code changes follow CLAUDE.md §2: branch `seo/<id>`, local check, report, nothing live without « OK en ligne ».
