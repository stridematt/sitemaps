// Miami's this-weekend page (wk-cities/miami-fl.js). Run: node test/wk-city-miami-fl.test.mjs
import assert from "node:assert/strict";
import { commonChecks, loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";

const BASE = "/christmas-events/miami-fl";
await loadAllMoves(); freezeClock();
// events from the live guide (Dec 7 2026), with weekend dates so every part of the page shows
const EV = [["mi-a", "nightgarden-at-fairchild-coral-gables-fl", "NightGarden at Fairchild", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33156", "Coral Gables", "FL"],
  ["mi-b", "santa-s-elf-express-at-gold-coast-railroad-museum-in-miami-miami-fl", "Santa's Elf Express at Gold Coast Railroad Museum in Miami", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33177", "Miami", "FL"],
  ["mi-c", "luminosa-holiday-lights-at-jungle-island-in-miami-miami-fl", "Luminosa Holiday Lights at Jungle Island in Miami", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33132", "Miami", "FL"],
  ["mi-d", "nights-of-lights-at-pinecrest-gardens-pinecrest-fl", "Nights of Lights at Pinecrest Gardens", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33156", "Pinecrest", "FL"],
  ["mi-e", "miami-beach-holiday-festival-of-lights-miami-beach-fl", "Miami Beach Holiday Festival of Lights", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33139", "Miami Beach", "FL"],
  ["mi-f", "vizcaya-late-miami-fl", "Vizcaya Late:", [["2026-12-13", "13:00", "16:00"]], false, "Sunday, December 13, 2026, 1:00 to 4:00 pm", "2026-12-13T13:00:00-05:00", "2026-12-13T16:00:00-05:00", "33129", "Miami", "FL"],
  ["mi-g", "george-balanchine-s-the-nutcracker-in-miami-miami-fl", "George Balanchine's The Nutcracker in Miami", [["2026-11-27", "17:30", "21:30", "2027-01-03"]], false, "Friday, November 27, 2026 to Sunday, January 3, 2027", "2026-11-27T17:30:00-05:00", "2027-01-03T21:30:00-05:00", "33132", "Miami", "FL"],
  ["mi-h", "santa-at-miami-children-s-museum-in-miami-miami-fl", "Santa at Miami Children's Museum in Miami", [["2026-12-12", "10:00", "14:00"]], false, "Saturday, December 12, 2026, 10:00 am to 2:00 pm", "2026-12-12T10:00:00-05:00", "2026-12-12T14:00:00-05:00", "33132", "Miami", "FL"]];
const p = commonChecks(assert, BASE, EV);
// Miami's own details
const C = (await import("../src/index.js")).wkCities().cities[BASE];
assert.equal(C.hood("33133", C.areas("33133", "Miami")), "Coral Gables and the Grove");
assert.ok(C.areas("99999", "Nowhere") === C.order[C.order.length - 1], "the fallback is the last area");
assert.ok(p.includes("miamidade.gov"), "the local transit note");
assert.ok(!/psta\.net|ridetherapid\.org|goraleigh\.org|leegov\.com|ridemcts\.com|dart\.org|ridegrtc\.com|palmtran\.org|cabq\.gov/.test(p.replace(/<script[\s\S]*?<\/script>/g, "")), "no other city's transit note on the page");
console.log("ok   Miami this-weekend page");
