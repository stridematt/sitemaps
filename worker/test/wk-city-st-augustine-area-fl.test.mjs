// st-augustine-area this-weekend page (wk-cities/st-augustine-area-fl.js, Florida pass 2, Dec 10 2026). Run: node test/wk-city-st-augustine-area-fl.test.mjs
import { runOne } from "./lib/flfixture.mjs";
const C = runOne("st-augustine-area");
if (C.placeWord !== "region") throw new Error("placeWord");
