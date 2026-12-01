# International countries: status and how we handle them

Last updated **Dec 1 2026**. This file is the hand-off for anyone (person or agent) picking up the international
work. Sections 1-2 say where the project stands; the rest is how everything works and how to add the next country.

Related: [city-pages.md](city-pages.md) (the city page format, with a France section),
[today-pages.md](today-pages.md) (the `/this-weekend` pages), [../tools/intl/README.md](../tools/intl/README.md)
(the tools used for every country batch).

## 1. Where it stands (Dec 1 2026)

The goal set by the owner: every country we have pages for gets the "full format" (the New York model: intro, found
box, filters, agenda, calendar, FAQs, weekly email, a `/this-weekend` page with weather), written so that a local
parent trusts it, in one PR per country.

### Done and live (all merged on Dec 1 2026)

| Country | Pages (full format / with today page) | Language | URL prefix | PR |
| --- | --- | --- | --- | --- |
| France | all French city pages | `fr-FR` | `noel-avec-les-enfants-` | earlier PRs (France was the model) |
| Germany | 165 / 165 | `de-DE` | `weihnachten-mit-kindern-` | #139 |
| Austria | 5 / 5 | `de-AT` (Jänner, Christkind) | same | #140 |
| Switzerland (German) | 5 / 5 | `de-CH` (no ß) | same | #141 |
| Netherlands | 40 / 40 | `nl-NL` | `kerst-met-kinderen-` | #142 |
| Paris arrondissements | 20 / 19 | `fr-FR` | `noel-avec-les-enfants-paris-<n>e` | #143 |
| Belgium | 4 Dutch + 4 French | `nl-BE` (uitstap), `fr-BE` | both prefixes | #144 |
| Luxembourg (French) | 61 / 24 | `fr-LU` | `noel-avec-les-enfants-` | #145 |
| Italy | 42 / 17 | `it-IT` | `natale-con-i-bambini-` | #146 |
| Spain | 87 / 57 (incl. Barcelona and Madrid districts) | `es-ES` | `navidad-con-ninos-` | #147, #150 |
| Portugal | 39 / 25 | `pt-PT` | `natal-com-criancas-` | #148 |
| Ireland + Luxembourg (English pages) | 62 / 16 | English, °C | `<city>-ie`, `<city>-lu` | #149 |

Live check after the merges (Dec 1, 833 pages + 20 IE/LU samples, `tools/intl/live_sweep.js`): every page 200, full
format, right `lang`, valid JSON-LD, hreflang present, weather on every today page. The fixes it found (old
"dates follow end of November" boxes on 115+ pages, Paris arrondissement weather, "this city" on Halle and the
Barcelona/Madrid districts, 5 Spain cities with `-espana` slugs) are in #150. U.S. and France weekend pages: 1,240 of
1,240 have weather.

### Not done yet (next work, in order)

1. **15 countries whose pages are written in the local language but are still served as English** (they are not in
   the full format and get no weather). Page list with event counts: `tools/intl/eu_pages_remaining.json`
   (`c` = country, `n` = events, `f` = free). The Ireland (`IE`) and English Luxembourg (`LU`) rows in it are done.

   | Country | Pages | With events | 4+ events | Language on the page | Slug form |
   | --- | --- | --- | --- | --- | --- |
   | Sweden | 56 | 55 | 29 | Swedish | `<city>-se` |
   | Latvia | 54 | 50 | 4 | Latvian (23 are English) | `<city>-lv` |
   | Hungary | 43 | 38 | 31 | Hungarian (`hu-HU` in JSON-LD) | `<city>-hu` |
   | Finland | 34 | 33 | 31 | Finnish | `<city>-fi` |
   | Poland | 67 | 27 | 10 | Polish | `<city>-pl` |
   | Greece | 27 | 21 | 7 | Greek | `<city>-gr` |
   | Czechia | 19 | 19 | 16 | Czech | `<city>-cz` |
   | Denmark | 17 | 17 | 17 | Danish | `<city>-dk` |
   | Slovakia | 13 | 13 | 4 | Slovak (5 English) | `<city>-sk` |
   | Croatia | 8 | 8 | 6 | Croatian | `<city>-hr` |
   | Cyprus | 6 | 6 | 1 | Greek (`el-CY`) | `<city>-cy` |
   | Lithuania | 6 | 5 | 4 | Lithuanian | `<city>-lt` |
   | Slovenia | 4 | 4 | 4 | Slovenian | `<city>-si` |
   | Estonia | 4 | 4 | 3 | Estonian | `<city>-ee` |
   | Romania | 41 | 2 | 1 | Romanian | `<city>-ro` |

   These pages carry `<html lang="en-US">` even though the text is local. Their H1s use inflected city names
   ("Jul i Aalborg", "Lasten joulutapahtumat Espoossa", "Święta z dziećmi w Krakowie"), so the locative phrase must be
   read from the H1 per page rather than built from the city name. Watch the slug codes: `-de`, `-mt`, `-nl` are U.S.
   states / Canada, not countries.
2. **Independent "local parent" review** of the merged countries: no native speaker has read any page. Planned: a
   separate agent reviews a sample per language and flags unnatural or untrustworthy wording; a person reviews the
   biggest city per country.
3. **IndexNow for France** (and then each country) after its live check: `tools/indexnow/recent.py`.
4. Known gaps that were left on purpose: ~600 accurate past-tense history sentences on German pages; the picture-book
   widget and site footer are English on every non-English page; "Bruxelles et alentours"; Michelstadt (DE) has 0
   events; many Italian pages have only 1-3 events; the Matadero venue pages (Madrid) keep their own titles; a few
   "end of November" phrases remain where they state a fact (a market that opens then).

## 2. How a country batch was done (the routine)

One branch and one PR per country, stacked on the previous one when needed (merge in PR order). For each country:

1. **Find the pages.** From `tools/truth/live.json` (`pages`: path → `[events, free]`), keep the country's prefix or
   slug code. Fetch the raw Squarespace copies (bypassing the Worker) with `tools/intl/fetch_raw.sh`.
2. **Language layer** (new language only): see section 4.
3. **Page list.** `var MD_PAGES_<CC> = [...]` (pages with events), added to `MD_PAGES`; pages with fewer than 4 events
   go in `MD_NO_WK` (no today page). Empty pages get the language's "coming soon" fix (`md<Lang>Soon`).
4. **Weather.** `mdPlaceId` must map each page to a `places` row in D1 (`rally-events`, table `places`) with
   `lat`/`lng`. Query the ids and insert missing rows (see section 6).
5. **Render audit** on the raw copies: `tools/intl/render_audit.mjs` (title ≤ 65, description ≤ 160, one H1, right
   `lang`, valid JSON-LD, no "this city"/"undefined", leftover English/foreign words). Fix until `bad 0`.
6. **Tests:** `cd worker && npm run bundle && FIXTURES=<audit fixtures> RTT_DYN=<dyn fixtures> npm test` (28 tests),
   then `git checkout deploy/rtt-hreflang.min.js` (CI rebuilds it on main).
7. **PR** with the commit trailer and PR footer, wait for CI green, send the link to the owner. The owner merges;
   agents do not merge or delete branches.
8. **After merge:** deploy runs automatically (Workers Builds). Run the live sweep (section 7), fix anything it
   finds in a follow-up PR.

## 3. URLs, languages and hreflang

| Page | URL | Language |
| --- | --- | --- |
| Local-language city page | `/christmas-events/<local prefix><city>` (e.g. `noel-avec-les-enfants-tours`) | e.g. `fr-FR` |
| English city page (big cities only) | `/christmas-events/christmas-in-<city>-with-kids`, or `<city>-<cc>` | `en-<CC>` |
| Today/weekend page | `<city page>/this-weekend` | same as its city page |
| Plain-text copy | `<city page>.md` | same as its city page |

- **Hreflang source of truth:** `tools/clusters.json` → `hreflang-sitemap.xml` (`tools/build_hreflang.py` refuses bad
  codes, duplicates, missing x-default). `tools/auto_pair.py` (every 3 h) pairs pages only when the site declares
  them: the switcher link in the `rtt-post__meta` line ("Lire en français" / "Read in English"). Doubtful cases go to
  the "hreflang: pages to review" issue. The parser is attribute-order agnostic.
- `mdWkHreflang` gives `/this-weekend` pages the same pairs as their city pages, only where both have a today page.
- Pages with no other-language version get no alternates.
- `noVignette` marks language links `data-google-interstitial="false"` (markup only; `tag()` never touches body links;
  a test enforces it).

## 4. The language layer in the Worker (`worker/src/index.js`)

Everything is one file. A language is a set of switches and strings, not a fork.

- **Detection:** `mdIsFr / mdIsDe / mdIsNl / mdIsIt / mdIsEs / mdIsPt` (by URL prefix or JSON-LD `inLanguage`;
  Spain and Portugal use the explicit sets `MD_ES_SPAIN` / `MD_PT_PORTUGAL` because Latin American / Brazilian pages
  share the prefix). `mdLangOf` returns the locale (`de-AT`, `nl-BE`, `fr-LU`, `es-ES`, `pt-PT`...); country helpers
  `deCountry`, `nlCountry`, `frCountry` (+ `FR_C`/`frC()` for hub, time zone, Christmas Eve name).
- **Render switch:** `mdWithLang(lang, fn)` sets `MD_FR, MD_DE, MD_NL, MD_IT, MD_ES, MD_PT, MD_LOC` for one render
  and post-processes (de-CH: ß → ss; nl-BE: `nlBe()` word swaps).
- **Strings:** `F(en, fr, de, nl, it, es, pt)` returns the active language's text (falls back to English when an
  argument is missing). Bigger pieces have per-language functions: `mdSumText<Lang>` (summary, also runs in the
  browser), `mdDays<Lang>`, `mdWear<Lang>` + `MD_WX_<LANG>` (what to wear, weather words), `mdFoundBox<Lang>`,
  `mdIntro<Lang>`, `mdAudience<Lang>` (title, description, H1, `lang`, `og:locale`, JSON-LD `inLanguage`),
  `mdCouplesFaq<Lang>`, `MD_CTA_HEAD_<LANG>` / `MD_CTA_TAG_<LANG>` (card buttons), weekly email (`MD_EMAIL_T_<LANG>`).
- **Dates:** `<LANG>_MO`, `_MOL`, `_WD`, `_WDL`; `mdShort`, `mdLong`, `mdLongNoYear` branch per language.
- **Prepositions:** `frA(city)` / `frDe(city)` return "in X" / "of X" for the active language (`itA`: "a/ad/alla";
  `ptA`/`ptDe`: "em/no/na/nas" from a fixed list, because Portuguese uses the article with some city names). `ptA`
  and `itA` are also injected into the page script because the browser-side summary calls them.
- **City name:** `mdCityIn(html)` reads the city from the H1/title per language (handles "Halle (Saale)",
  "Gràcia (Barcelona)", Paris arrondissements, "Nord du Luxembourg", Matadero). If it returns "this city" the page is
  broken: the live sweep looks for that string.
- **Page scripts:** `worker/src/<lang>-client.js` holds the translated browser scripts (agenda, rail, weekend
  script), built by phrase swaps from the English script; a swap that no longer matches fails at load and in tests.
- **Trust steps** (run in the MD pipeline after rendering): `md<Lang>Trust` drop research notes and last-season
  specifics from visible text and JSON-LD (`<LANG>_NOTE`, `<LANG>_DETAIL`, with `DE_STALE` for old years), remove
  FAQ questions left empty (page and JSON-LD together), translate pagination, hide tag lists.
- **Empty pages:** `md<Lang>Soon` (FR, IT, ES, PT) rewrite stale "dates coming end of November" promises on pages
  not in `MD_PAGES`. `mdSoonBoxFix` (all languages) removes the "coming soon" box on pages that have events and fixes
  the German/Dutch headings on empty ones.
- **English EU pages:** Ireland/Luxembourg English pages use the English format; `MD_EU_EN` turns "Dublin, IE" into
  "Dublin, Ireland"; units are °C because only U.S. state suffixes (`MD_US`) get °F.

### Adding a new language (what was done for Spanish and Portuguese)

Portuguese was generated from the Spanish layer with the scripts in `tools/intl/newlang/` (details in
[../tools/intl/README.md](../tools/intl/README.md)):

1. `ins.py` diffs `index.js` before/after the previous language's PR and lists every inserted piece of code.
2. `ids.py` renames identifiers (`MD_ES` → `MD_PT`, `ES_MO` → `PT_MO`, `mdIntroEs` → `mdIntroPt`, locale codes,
   URL prefix, hub). `tr.py` is the phrase dictionary (Spanish → Portuguese, ~240 entries, longest first).
3. `apply.py` inserts each translated piece right after its Spanish original, giving every `F()` a 7th argument and
   every `if (MD_ES)` a twin. Language-specific pieces (city regex, page list) are written by hand.
4. `client.py` builds `<lang>-client.js` from `es-client.js` with a phrase table. `fixF.py` fixes `F()` arguments
   the dictionary missed.
5. Check with a Spanish-word scan of the inserted code, `node --check`, the render audit, and run the browser
   summary in a VM to make sure it doesn't throw.

For a language with grammatical cases (Finnish, Polish, Hungarian, Czech...), take the locative phrase from each
page's H1 instead of building "in + city".

## 5. Trust rules (what a local parent must never see)

Enforced in the Worker for every page:

- **Counts match the database:** every number is counted from the cards on the page; page counts are saved to D1
  (`rtt_page_counts`, `savePageCounts`); free/paid comes from `page_detail.is_free` (`applyCardDb` + `flipCards`).
- **Local words:** local "free" tag and price, "time to be confirmed" instead of "all day", local time format and
  time zone, local date order, Saint Nicholas is not Santa (`mdNicolas`), Austria says Christkind/Jänner.
- **Grammar:** articles and prepositions per town; openings written in the language, not translated word for word.
- **Honest geography:** "et alentours / und Umgebung / y alrededores / e arredores" when fewer than half the events
  are in the town (`mdFrAround`).
- **Opening days respected** (`mdWeekdays`), finished events moved to the past section, past-dated sentences cleaned.
- **Nothing stale:** no "dates coming end of November" after November (`md<Lang>Soon`, `mdSoonBoxFix`).
- **No internal notes:** research notes, tool names, HTML comments never reach the page.

## 6. Weather on every today/weekend page

- Forecast: MET Norway (`mdForecast`), cached 1 h; retries once and falls back to the last good forecast (cache
  `wx-last`, 2 days); weekend pages without weather are cached only 60 s. Header `x-rtt-wx: 1/0`.
- Coordinates (`mdGeo`): the page's `og:latitude/longitude` (not the New York default), then D1 `places` by
  `mdPlaceId` (`weihnachten-mit-kindern-wien` → `AT/wien`, `noel-avec-les-enfants-paris-11e` → `FR/paris`,
  `navidad-con-ninos-leon-espana` → `ES/leon`, `cork-ie` → `IE/cork`, `denver-co` → `US-CO/denver`), then the median of
  the page's event coordinates. Cached 30 days.
- **New country = add `places` rows** (`place_id, slug, name, kind='city', country_iso2, lat, lng`) for every id.
  Coverage query pattern:
  `WITH w(id) AS (VALUES ('PT/lisboa'),...) SELECT id FROM w WHERE id NOT IN (SELECT place_id FROM places WHERE lat IS NOT NULL)`.
  A row can exist with `lat` NULL (Lisboa did): update it rather than insert.

## 7. After the pages are live

1. Live sweep: `python3 tools/intl/live_list.py` → paste into a browser tab on www.rallytakesthetrain.com as
   `window.LIST = ...`, then run `tools/intl/live_sweep.js`. Every page 200, full format, right `lang`, valid JSON-LD,
   weather on every `/this-weekend`. A `/this-weekend` 404 is correct for pages with fewer than 4 events. A flagged
   "end of November" phrase may be a true fact: read the context.
2. Counts against `rtt_page_counts`.
3. IndexNow for the country's URLs (`tools/indexnow/recent.py`), only after 1-2 pass.
4. Search Console: request indexing for the biggest cities; compare queries a week later.

## 8. Squarespace content

What the Worker cannot fix (wrong facts in a post body) is edited through the Squarespace admin API
(`PUT /api/content/blogs/<blog>/text-posts/<id>`, both `value.html` and `wysiwyg.source`, backup first; see
`tools/sqsp/README.md`). Keep a CSV of every content change.

## 9. Rules for agents working here

- Never paste the GitHub token in chat; it only lives in Cloudflare as the `GH_DISPATCH_TOKEN` secret.
- Agents open PRs; the owner merges. Agents do not merge, force-push or delete branches (`fr-cards-tmp` and
  `fr-cards-tmp2` are stale and can be deleted by the owner).
- Commit messages end with the `Co-Authored-By` and session trailers; PR bodies end with the Claude Code footer.
- Don't edit the Worker in the Cloudflare dashboard: the next merge replaces it.
- Never merge red CI.
