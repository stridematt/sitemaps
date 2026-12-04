// Per-date Event copies keep the date facts and drop only what the main node already carries.
import assert from "node:assert/strict";
import { slimCopy } from "../src/index.js";
const n = { "@type": "Event", "@id": "p#event-x", name: "X", url: "u", startDate: "2026-12-01", location: { "@type": "Place", name: "V", address: { streetAddress: "1 A St" }, hasMap: "m" }, mainEntityOfPage: "u",
  offers: { "@type": "Offer", price: 5 }, description: "d", image: [{ "@type": "ImageObject", url: "https://i/1.jpg", width: 1 }, "https://i/2.jpg"],
  audience: { "@type": "PeopleAudience" }, sameAs: ["s"], subjectOf: { "@type": "WebPage" }, organizer: { "@type": "Organization", name: "O", url: "ou", logo: "big" } };
const e = slimCopy(n);
assert.equal(e.image, "https://i/1.jpg");
assert.deepEqual(e.location, { "@type": "Place", name: "V", address: { streetAddress: "1 A St" } }); assert.equal(e.mainEntityOfPage, undefined); assert.equal(n.location.hasMap, "m"); assert.deepEqual(e.offers, n.offers); assert.equal(e.description, undefined); assert.equal(n.description, "d");
assert.equal(e.audience, undefined); assert.equal(e.sameAs, undefined); assert.equal(e.subjectOf, undefined);
assert.deepEqual(e.organizer, { "@type": "Organization", name: "O", url: "ou" });
assert.ok(Array.isArray(n.image) && n.audience, "main node untouched");
console.log("ok slim per-date copies\n1 passed");
