// tallahassee-area this-weekend page (wk-cities/tallahassee-area-fl.js, Florida pass 2, Dec 10 2026). Run: node test/wk-city-tallahassee-area-fl.test.mjs
import { runOne } from "./lib/flfixture.mjs";
const C = runOne("tallahassee-area");
if (C.placeWord !== "region") throw new Error("placeWord");
