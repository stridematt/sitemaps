// Book ahead scan for one city (step 7b of docs/city-flagship-playbook.md).
// Paste into the browser console in TWO tabs, both signed in as hello@:
//   1. a partner.fareharbor.com/dashboard tab: lists every Marketplace listing in the box and flags Christmas ones
//   2. a fareharbor.com tab: open dates and price list for the flagged ones (the embed API only answers there)
// The same file runs in both; it checks location.host. Edit BOX and WORDS first.
// Write what you find to tools/offers/cities/<city>.json (see frankfurt.json), kept or not.
(async () => {
  const BOX = { ne_lat: 50.30, ne_lng: 9.10, sw_lat: 49.90, sw_lng: 8.30 };   // the city and its edge, not the region
  const FROM = new Date().toISOString().slice(0, 10), TO = "2027-01-06";
  // English plus the local language. "advent(?!ur)" keeps "adventure" out.
  const WORDS = /christmas|xmas|santa|festive|holiday lights|advent(?!ur)|weihnacht|nikolaus|christkind|glühwein|noël|navidad|natale|kerst/i;
  if (location.host === "partner.fareharbor.com") {
    let url = "https://partner-be.fareharbor.com/api/item/?page_size=100&" + new URLSearchParams(BOX), all = [];
    while (url) { const j = await (await fetch(url, { credentials: "include" })).json(); all = all.concat(j.results || []); url = j.next; }
    const hits = all.filter((x) => WORDS.test([x.name, x.summary, x.headline].join(" ")));
    window.__SCAN = { all: all.length, hits: hits.map((x) => ({ company: x.company.shortname, item: x.id, name: x.name, city: (x.location || {}).city,
      lat: ((x.location || {}).coordinates || {}).y, lng: ((x.location || {}).coordinates || {}).x, currency: x.company.currency,
      image: String(x.main_image_url || "").split("/").pop(), next30: x.availability_next_30days, summary: x.summary })) };
    console.log(`${all.length} listings, ${hits.length} with Christmas words`); console.table(window.__SCAN.hits);
    console.log("Copy for the fareharbor.com tab:", JSON.stringify(window.__SCAN.hits.map((h) => [h.company, h.item])));
  } else if (location.host === "fareharbor.com") {
    const PICKS = window.PICKS || [];   // set window.PICKS = [[company, item], ...] from the first tab, then re-run
    for (const [co, it] of PICKS) {
      const b = await (await fetch(`/api/embed/${co}/bookability/v1/?start_date=${FROM}&end_date=${TO}&item_pks=${it}&allow_unlisted_items=yes`, { headers: { accept: "application/json" } })).json();
      const days = (b.availabilities || []).filter((a) => a.status === "bookable").map((a) => a.date);
      let prices = "";
      if (days[0]) {
        const p = await (await fetch(`/api/embed/${co}/price-preview/per-item/v2/?item_pks=${it}&include_breakdown=yes&date=${days[0]}`, { headers: { accept: "application/json" } })).json();
        const i = (p.items || [])[0] || {};
        prices = ((i.price || {}).breakdown || {}).customer_types?.map((c) => `${c.singular} ${(c.price / 100).toFixed(2)}`).join(", ") + ` (${(p.details || {}).currency}, ${(i.availability || {}).start_at})`;
      }
      console.log(co, it, days.length ? `${days.length} open: ${days.slice(0, 8).join(" ")}` : "NO OPEN DATES", prices);
    }
  } else console.log("Run this in a partner.fareharbor.com or fareharbor.com tab.");
})();
