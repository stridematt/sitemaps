// The moved this-weekend pages, one settings file per city (docs/weekend-page-playbook.md section 0).
// To add a city: create ./<city>-<state>.js (copy chicago-il.js), then add ONE import line and ONE list line below,
// each in alphabetical order. Agents working on different cities touch different lines, so their PRs merge cleanly; if
// two cities land next to each other, keep both lines.
import atlantaGa from "./atlanta-ga.js";
import austinTx from "./austin-tx.js";
import chicagoIl from "./chicago-il.js";
import dallasTx from "./dallas-tx.js";
import denverCo from "./denver-co.js";
import houstonTx from "./houston-tx.js";
import losAngelesCa from "./los-angeles-ca.js";
import newYorkNy from "./new-york-ny.js";
import saltLakeCityUt from "./salt-lake-city-ut.js";
import sanAntonioTx from "./san-antonio-tx.js";
import seattleWa from "./seattle-wa.js";

export const WK_CITIES = [
  atlantaGa,
  austinTx,
  chicagoIl,
  dallasTx,
  denverCo,
  houstonTx,
  losAngelesCa,
  newYorkNy,
  saltLakeCityUt,
  sanAntonioTx,
  seattleWa,
];
