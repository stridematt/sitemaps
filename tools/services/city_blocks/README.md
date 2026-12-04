# City page blocks (Christmas Eve services)

Builds the unique, data-driven blocks of a city page from one verified facts file per city.
`facts/<city>.json` is the only input: churches, services, pickers, areas, plans, compare, changes.

Every block is gated: it is emitted only when verified data supports it (`gate(f)` in `build_blocks.js`).
- timeline: at least 1 service. Sunset marker: needs church lat/lon. Chooser: at least 3 services and pickers.
- neighborhoods: at least 2 areas with churches. Comparison: at least 2 entries. Plans: dropped if the gap is under 60 min.
- Light labels: Daylight (more than 30 min before sunset), Dusk (within 30 min), After dark.
- Nothing is invented: no "quiet", "short" or "streamed" filters until a church publishes that data.
- Roll-up rule: a city with fewer than `rollupMinVerified` (3) churches with confirmed services returns `{rollup:true}`
  and `applyToHtml` throws, so it should become part of a regional page instead of a thin page.

`apply_page.js` applies the blocks to a page's stored HTML. Replacements are functions (no `$1` tokens),
every original `id` must survive, and the Dec 24 times table is regenerated from facts.
Churches with unreliable geocodes keep lat/lon null and get no distance claims.

## Church-page redesign (accordion ads, Events)

`church_redesign.js` converts an existing church page (one hand-built code block) and is safe to re-run: it refuses a page it already changed or one that still has stray `$1`/`$2` tokens.

- Removes the Rally book section and the old injected ad slots.
- Collapses the "more from the church", "address and contact" and "questions" sections into `<details>`. The first time a reader opens one, `assets/accordion_ads.js` loads a single AdSense fluid unit inside it, labeled "Advertisement", with the ad-free pass link. Unfilled slots hide. Ads never sit in the summary button.
- Rebuilds the JSON-LD so every verified service from the facts file is an `Event`, using the same `@id`s as the city page, and links the `Church` node to them.
- A church with no verified service gets no Event nodes. Set it to noindex in Squarespace (`seoData.seoHidden = true`) so only churches with services are indexed.

Assets are in `assets/` (`accordion_ads.css`, `accordion_ads.js`). The AdSense Auto ads anchor bar is controlled only in the AdSense console, not by this code.

Always pass replacement strings to `String.replace` as functions. Literal `$1`/`$2` tokens once leaked into live pages from string replacements.

Not in this PR yet: the city-page card/accordion and nearby-cities transforms. Those were applied to the live Chico page directly.

### Outbound-link email pop-up

`assets/church_link_gate.{css,js}` show Rally's "Next stop" pop-up when someone clicks an outside link on a church page (church site, Church Center, social, live stream). It reads "Get free Christmas train and event emails" and posts to the same Zapier hook and unlock key as the event-page gate, so a visitor who has already subscribed or tapped "No thanks" is not asked again. It is for Rally's own list only; nothing is shared with churches. Google Maps directions, tel: and mailto: links are never gated.

### Church page layout (near-me design)
`assets/church_layout.css` is appended as `<style id="c2v8">`. It puts church pages in the same shell as the near-me and NYC guides: a rounded 1080px night-scene hero card, a 602px reading column, white bordered section cards, and dark "Read it" pill disclosures. It overrides the earlier full-bleed rules, so it must come after `c2v7`.

## Watch online (church pages)

`church_watch.js` adds a "Watch {church} online" section after the service times, driven by `facts/watch.json`
(YouTube uploads playlist per church, whether it streams live, the church page we checked, and the checked date).
The player is a click-to-load facade (a youtube-nocookie iframe is created only on press), the copy never claims a
Christmas Eve stream, and the channel is added to the Church JSON-LD `sameAs`. Churches without an entry are untouched.
To add one: find the channel (`youtube-com` `videos/resolve_channel`), confirm on the church's own page whether it streams,
add an entry, and re-run `redesignChurch`.
