// seminole-county this-weekend page (wk-cities/seminole-county-fl.js), plus the Florida pass 1 redirects. Run: node test/wk-city-seminole-county-fl.test.mjs
import { runOne } from "./lib/flfixture.mjs";
import { flRedirects } from "./lib/flredirects.mjs";
runOne("seminole-county");
await flRedirects();
