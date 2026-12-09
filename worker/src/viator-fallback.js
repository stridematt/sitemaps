// Dec 9 2026 (Matt): when a guide or a weekend page has no bookable offers (no FareHarbor or Viator Christmas items
// near the place), the booking slot shows Viator's dynamic search widget for the place instead of nothing.
// Widget W-ee67ff2c (the same one on the event pages), partner P00336553. The search term is the city's name with
// its state ("Roanoke, Virginia"), and the travel dates are the days the page is about.

export const VF_REF = "W-ee67ff2c-6488-4e1e-83bb-0b0d8e7f0a0b";
export const VF_PARTNER = "P00336553";
const VF_JS = "https://www.viator.com/orion/partner/widget.js";

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const STATES = { alabama: 1, alaska: 1, arizona: 1, arkansas: 1, california: 1, colorado: 1, connecticut: 1, delaware: 1, florida: 1, georgia: 1, hawaii: 1, idaho: 1, illinois: 1, indiana: 1, iowa: 1, kansas: 1, kentucky: 1, louisiana: 1, maine: 1, maryland: 1, massachusetts: 1, michigan: 1, minnesota: 1, mississippi: 1, missouri: 1, montana: 1, nebraska: 1, nevada: 1, "new-hampshire": 1, "new-jersey": 1, "new-mexico": 1, "new-york": 1, "north-carolina": 1, "north-dakota": 1, ohio: 1, oklahoma: 1, oregon: 1, pennsylvania: 1, "rhode-island": 1, "south-carolina": 1, "south-dakota": 1, tennessee: 1, texas: 1, utah: 1, vermont: 1, virginia: 1, washington: 1, "west-virginia": 1, wisconsin: 1, wyoming: 1 };
const title = (slug) => slug.split("-").map((w) => w ? w[0].toUpperCase() + w.slice(1) : w).join(" ");

// "/virginia-events/roanoke/best-christmas-activities" -> "Roanoke, Virginia" (US guides only; "" when unsure)
export function vfTermFromPath(path) {
  const m = /^\/([a-z-]+)-events\/([a-z0-9-]+)\/best-christmas-activities\/?$/.exec(String(path || ""));
  if (!m || !STATES[m[1]]) return "";
  return `${title(m[2])}, ${title(m[1])}`;
}

// the section: heading, one line, the widget, the commission note. `place` is what the family reads ("Roanoke"),
// `term` what Viator searches ("Roanoke, Virginia"). cls/hcls let each page use its own section and heading styles.
export function vfSection({ id = "book", place, term, from, to, cls = "rtt-vf", hcls = "", pcls = "", fcls = "" }) {
  if (!term) return "";
  const h = `${id}-vf-h`;
  const d = (from ? ` data-vi-travel-date-from="${esc(from)}"` : "") + (to ? ` data-vi-travel-date-to="${esc(to)}"` : "");
  return `<section class="${esc(cls)}" id="${esc(id)}" aria-labelledby="${h}" data-vf="1"><h2${hcls ? ` class="${esc(hcls)}"` : ""} id="${h}">Things to book with the family near ${esc(place || term)}</h2>`
    + `<p${pcls ? ` class="${esc(pcls)}"` : ""}>No Christmas tours near ${esc(place || term)} have open spots online right now, so here are tours and activities families can book nearby on Viator.</p>`
    + `<div data-vi-partner-id="${VF_PARTNER}" data-vi-widget-ref="${VF_REF}" data-vi-search-term="${esc(term)}" data-vi-currency="USD" data-vi-language="EN"${d} data-vi-travellers-adults="2"></div>`
    + `<script async src="${VF_JS}"></script>`
    + `<p${fcls ? ` class="${esc(fcls)}"` : ""} data-nosnippet>We earn a commission if you book through Viator, at no cost to you.</p></section>`;
}
