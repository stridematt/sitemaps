// pensacola-area this-weekend page (wk-cities/pensacola-area-fl.js, Florida pass 2, Dec 10 2026). Run: node test/wk-city-pensacola-area-fl.test.mjs
import { runOne } from "./lib/flfixture.mjs";
const C = runOne("pensacola-area");
if (C.placeWord !== "region") throw new Error("placeWord");
