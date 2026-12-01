# International countries: how we handle them

This is the playbook for every country outside the U.S., written from the France rollout (Nov 30 to Dec 1 2026). France
is the model: do the same for the next country, swapping the language and the local habits.

The short version: **a page in a country's language must read as if a local parent wrote it, every number on it must
match the database, it must pair cleanly with its English version, and its today/weekend page must have the weather.**

Related playbooks: [city-pages.md](city-pages.md) (the city page format, with a France section) and
[today-pages.md](today-pages.md) (the `/this-weekend` pages).

## 1. URLs and languages

| Page | URL | Language |
| --- | --- | --- |
| Local-language city page | `/christmas-events/noel-avec-les-enfants-<ville>` | `fr-FR` |
| English city page (big cities only) | `/christmas-events/christmas-in-<city>-with-kids` | `en-FR` |
| Today/weekend page | `<city page>/this-weekend` | same as its city page |
| Plain-text copy | `<city page>.md` | same as its city page |

- The local-language page is the main page for that country. The English version exists only where English searches
  are worth it (12 French cities); it is not the default.
- The worker decides the language from the URL (`mdIsFr`: the `noel-avec-les-enfants-` prefix, or the page's
  `inLanguage`). One switch, `MD_FR`, is set for one render through `mdWithLang`. Every piece of text asks
  `F(english, french)`, so a new country is a new prefix, a new switch and a new set of strings, not a fork of the code.
- `<html lang="fr-FR">`, `og:locale fr_FR`, and the page scripts in French (`worker/src/fr-client.js`). A phrase swap that
  no longer matches fails at load and in the tests, so English never leaks silently.

## 2. Hreflang: pairs that cannot drift

- **Source of truth:** `tools/clusters.json`, built into `hreflang-sitemap.xml` by `tools/build_hreflang.py`, which refuses
  bad codes, a page in two clusters, a code used twice, or a missing x-default.
- **Automatic pairing:** `tools/auto_pair.py` runs every 3 hours. It pairs pages only when the site itself declares them:
  the language switcher in the page's `rtt-post__meta` line ("Lire en français" / "Read in English", with `href`,
  `hreflang` and `lang`). Both pages must be live, canonical to themselves, indexable and in the declared language.
  Doubtful cases go to the "hreflang: pages to review" issue.
- **Today pages pair too:** `mdWkHreflang` gives the English and French `/this-weekend` pages the same pairing as their
  city pages.
- **Pages with no other-language version get no alternates.** Never point a French-only page at an English page that
  is not its translation.
- **The switcher link must work.** Google's full-screen "vignette" ad grabs clicks on internal links. When the ad is slow
  or blocked, the click seems to do nothing. `noVignette` gives language links `data-google-interstitial="false"`,
  touching page markup only (never scripts, styles or comments). The hreflang tagging step (`tag()`) leaves body links
  exactly as they are; a test enforces this.
- **Checks before merge:** CI runs the full worker suite (28 tests, including the hreflang ones) on real page snapshots.
  A red check means stop, read the log, fix; never merge red.
- **Live check after merge:** every page in the country returns 200, has the right `lang`, a self canonical, no
  noindex, and reciprocal alternates for every pair.

## 3. Trust: what a local parent must never see

These rules come from the French audit. Each is enforced in the worker, so they hold for every page, not only the
ones someone checked.

- **Counts match the database.** Every number (title, H1, intro, headings, "N gratuites") is counted from the cards
  actually on the page, and the page's counts are saved to D1 (`rtt_page_counts`, `savePageCounts`). `mdFrTrust`
  rewrites any count that disagrees. Free/paid comes from the database (`page_detail.is_free`, `applyCardDb` +
  `flipCards`), not from the card text.
- **Local words for local things.** "Gratuit" tag and "Entrée libre" price for free events; "Horaire à confirmer" instead
  of "all day"; times as "14 h 30" with "heure de Paris"; dates as "sam. 5 déc."; French order for date tiles.
  Saint Nicolas is not Santa (`mdNicolas`). Markets and light shows say "Jusqu'au …".
- **Grammar a native speaker expects.** Articles before event names, the right preposition for each town ("au Havre",
  "du Mans", "d'Angers": `frA`/`frDe`), no word-for-word translation of the English openings (`mdIntroFr`, `mdFrHook`,
  `mdFoundBoxFr`, `mdCouplesFaqFr`).
- **Honest geography.** When fewer than half the events are in the town itself, the title says "et alentours"
  (`mdFrAround`). The town's own events come first; far-away "nearby" links are a known gap to keep fixing.
- **Opening days are respected.** `mdWeekdays` reads the card's "Quand" line ("du mercredi au dimanche", ignoring hour
  exceptions in parentheses) so the today page never lists a market on a day it is closed.
- **Nothing stale.** Finished events move to the past section, ended links are removed, and past-dated sentences are
  cleaned (`mdFrStale`, only in sentences that say something is not happening, so forward-looking text survives).
  The summary says "Demain …" instead of "programme du jour terminé" once today's events are over.
- **No internal notes.** Research notes, tooling names and HTML comments never reach the page.
- **Pages with no events yet** use the coming-soon format (`mdFrSoon`): "les premières sont confirmées, les autres
  arrivent", never an empty list.

## 4. Today/weekend pages and the weather

The weather is part of the agreed format (it started with New York). **Every today/weekend page shows the weekend
forecast**, in the page's language (°C and "Que porter" in French).

- The forecast comes from MET Norway (`mdForecast`), cached one hour.
- Coordinates come from `mdGeo`, in this order:
  1. the page's `og:latitude`/`og:longitude` (ignored when it is the site-wide New York default on another city);
  2. the D1 `places` table by place id (`mdPlaceId`: `noel-avec-les-enfants-tours` → `FR/tours`,
     `denver-co` → `US-CO/denver`), then by slug or name in the same country or state;
  3. the median of the page's own event coordinates.
  The result is cached 30 days.
- **Adding a country or city means adding its places rows with `lat`/`lng`.** On Dec 1 2026 all 1,228 places behind
  the U.S. and France weekend pages had coordinates (22 were added that day). Before launch, run a coverage query:
  every weekend page's place id must have a `places` row with `lat IS NOT NULL`.
- After launch, sweep the live `/this-weekend` pages for `<section class="rtt-wx"`. Any page without it is a bug.

## 5. Squarespace content

The worker fixes everything it can at serve time. What it cannot (wrong facts in the post body) is edited in
Squarespace through the admin API (`PUT /api/content/blogs/<blog>/text-posts/<id>`, editing both `value.html` and
`wysiwyg.source`, with a backup of each post first). Keep a CSV of every content change (what, where, why).

## 6. After the pages are live

1. Live hreflang check (section 2).
2. Weather sweep (section 4).
3. Counts against `rtt_page_counts`.
4. IndexNow for the country's URLs, only after steps 1 to 3 pass. Key and endpoints: `tools/indexnow/recent.py`.
5. Search Console: request indexing for the biggest cities, then compare queries a week later.

## 7. Launching a new country (checklist)

1. Pick the URL prefix in the local language and add the language switch (like `mdIsFr`) and the `F()` strings.
2. Write the openings, FAQs and found box in the language. Have a native speaker read three pages.
3. Localize the page scripts (like `fr-client.js`) and dates, times, currency and units.
4. Add `places` rows with coordinates for every city.
5. Pair the English versions through the page switcher; let `auto_pair.py` add the clusters.
6. Run the full worker tests; open a PR; merge only when green.
7. Run section 6.
