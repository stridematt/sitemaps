// The moved this-weekend pages, one settings file per city (docs/weekend-page-playbook.md section 0).
// To add a city: create ./<city>-<state>.js (copy chicago-il.js), then add ONE import line and ONE list line below,
// each in alphabetical order. Agents working on different cities touch different lines, so their PRs merge cleanly; if
// two cities land next to each other, keep both lines.
import atlantaGa from "./atlanta-ga.js";
import austinTx from "./austin-tx.js";
import baltimoreMd from "./baltimore-md.js";
import bostonMa from "./boston-ma.js";
import charlotteNc from "./charlotte-nc.js";
import chicagoIl from "./chicago-il.js";
import columbusOh from "./columbus-oh.js";
import dallasTx from "./dallas-tx.js";
import denverCo from "./denver-co.js";
import detroitMi from "./detroit-mi.js";
import houstonTx from "./houston-tx.js";
import indianapolisIn from "./indianapolis-in.js";
import jacksonvilleFl from "./jacksonville-fl.js";
import kansasCityMo from "./kansas-city-mo.js";
import lasVegasNv from "./las-vegas-nv.js";
import losAngelesCa from "./los-angeles-ca.js";
import louisvilleKy from "./louisville-ky.js";
import nashvilleTn from "./nashville-tn.js";
import newYorkNy from "./new-york-ny.js";
import oklahomaCityOk from "./oklahoma-city-ok.js";
import orlandoFl from "./orlando-fl.js";
import philadelphiaPa from "./philadelphia-pa.js";
import phoenixAz from "./phoenix-az.js";
import saltLakeCityUt from "./salt-lake-city-ut.js";
import sanAntonioTx from "./san-antonio-tx.js";
import sanDiegoCa from "./san-diego-ca.js";
import sanFranciscoCa from "./san-francisco-ca.js";
import sanJoseCa from "./san-jose-ca.js";
import seattleWa from "./seattle-wa.js";
import wichitaKs from "./wichita-ks.js";

export const WK_CITIES = [
  atlantaGa,
  austinTx,
  baltimoreMd,
  bostonMa,
  charlotteNc,
  chicagoIl,
  columbusOh,
  dallasTx,
  denverCo,
  detroitMi,
  houstonTx,
  indianapolisIn,
  jacksonvilleFl,
  kansasCityMo,
  lasVegasNv,
  losAngelesCa,
  louisvilleKy,
  nashvilleTn,
  newYorkNy,
  oklahomaCityOk,
  orlandoFl,
  philadelphiaPa,
  phoenixAz,
  saltLakeCityUt,
  sanAntonioTx,
  sanDiegoCa,
  sanFranciscoCa,
  sanJoseCa,
  seattleWa,
  wichitaKs,
];
