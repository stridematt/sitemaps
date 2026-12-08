// The moved this-weekend pages, one settings file per city (docs/weekend-page-playbook.md section 0).
// To add a city: create ./<city>-<state>.js (copy chicago-il.js), then add ONE import line and ONE list line below,
// each in alphabetical order. Agents working on different cities touch different lines, so their PRs merge cleanly; if
// two cities land next to each other, keep both lines.
import akronOh from "./akron-oh.js";
import albuquerqueNm from "./albuquerque-nm.js";
import athensGa from "./athens-ga.js";
import atlantaGa from "./atlanta-ga.js";
import auroraCo from "./aurora-co.js";
import austinTx from "./austin-tx.js";
import baltimoreMd from "./baltimore-md.js";
import batonRougeLa from "./baton-rouge-la.js";
import birminghamAl from "./birmingham-al.js";
import bostonMa from "./boston-ma.js";
import charlotteNc from "./charlotte-nc.js";
import chicagoIl from "./chicago-il.js";
import cincinnatiOh from "./cincinnati-oh.js";
import columbusOh from "./columbus-oh.js";
import dallasTx from "./dallas-tx.js";
import denverCo from "./denver-co.js";
import desMoinesIa from "./des-moines-ia.js";
import detroitMi from "./detroit-mi.js";
import durhamNc from "./durham-nc.js";
import fortMyersFl from "./fort-myers-fl.js";
import fortWorthTx from "./fort-worth-tx.js";
import gainesvilleFl from "./gainesville-fl.js";
import grandRapidsMi from "./grand-rapids-mi.js";
import hartfordCt from "./hartford-ct.js";
import houstonTx from "./houston-tx.js";
import indianapolisIn from "./indianapolis-in.js";
import jacksonvilleFl from "./jacksonville-fl.js";
import kansasCityMo from "./kansas-city-mo.js";
import lancasterPa from "./lancaster-pa.js";
import lansingMi from "./lansing-mi.js";
import lasVegasNv from "./las-vegas-nv.js";
import littleRockAr from "./little-rock-ar.js";
import losAngelesCa from "./los-angeles-ca.js";
import louisvilleKy from "./louisville-ky.js";
import memphisTn from "./memphis-tn.js";
import mesaAz from "./mesa-az.js";
import miamiFl from "./miami-fl.js";
import milwaukeeWi from "./milwaukee-wi.js";
import minneapolisMn from "./minneapolis-mn.js";
import montgomeryAl from "./montgomery-al.js";
import nashvilleTn from "./nashville-tn.js";
import newOrleansLa from "./new-orleans-la.js";
import newYorkNy from "./new-york-ny.js";
import norfolkVa from "./norfolk-va.js";
import oklahomaCityOk from "./oklahoma-city-ok.js";
import omahaNe from "./omaha-ne.js";
import orlandoFl from "./orlando-fl.js";
import philadelphiaPa from "./philadelphia-pa.js";
import phoenixAz from "./phoenix-az.js";
import pittsburghPa from "./pittsburgh-pa.js";
import planoTx from "./plano-tx.js";
import portlandOr from "./portland-or.js";
import raleighNc from "./raleigh-nc.js";
import renoNv from "./reno-nv.js";
import richmondVa from "./richmond-va.js";
import riversideCa from "./riverside-ca.js";
import sacramentoCa from "./sacramento-ca.js";
import saintPaulMn from "./saint-paul-mn.js";
import saltLakeCityUt from "./salt-lake-city-ut.js";
import sanAntonioTx from "./san-antonio-tx.js";
import sanDiegoCa from "./san-diego-ca.js";
import sanFranciscoCa from "./san-francisco-ca.js";
import sanJoseCa from "./san-jose-ca.js";
import sarasotaFl from "./sarasota-fl.js";
import savannahGa from "./savannah-ga.js";
import scottsdaleAz from "./scottsdale-az.js";
import seattleWa from "./seattle-wa.js";
import shreveportLa from "./shreveport-la.js";
import springfieldMo from "./springfield-mo.js";
import stLouisMo from "./st-louis-mo.js";
import stPetersburgFl from "./st-petersburg-fl.js";
import syracuseNy from "./syracuse-ny.js";
import tampaFl from "./tampa-fl.js";
import tucsonAz from "./tucson-az.js";
import virginiaBeachVa from "./virginia-beach-va.js";
import waukeganIl from "./waukegan-il.js";
import westPalmBeachFl from "./west-palm-beach-fl.js";
import wichitaKs from "./wichita-ks.js";
import winstonSalemNc from "./winston-salem-nc.js";

export const WK_CITIES = [
  akronOh,
  albuquerqueNm,
  athensGa,
  atlantaGa,
  auroraCo,
  austinTx,
  baltimoreMd,
  batonRougeLa,
  birminghamAl,
  bostonMa,
  charlotteNc,
  chicagoIl,
  cincinnatiOh,
  columbusOh,
  dallasTx,
  denverCo,
  desMoinesIa,
  detroitMi,
  durhamNc,
  fortMyersFl,
  fortWorthTx,
  gainesvilleFl,
  grandRapidsMi,
  hartfordCt,
  houstonTx,
  indianapolisIn,
  jacksonvilleFl,
  kansasCityMo,
  lancasterPa,
  lansingMi,
  lasVegasNv,
  littleRockAr,
  losAngelesCa,
  louisvilleKy,
  memphisTn,
  mesaAz,
  miamiFl,
  milwaukeeWi,
  minneapolisMn,
  montgomeryAl,
  nashvilleTn,
  newOrleansLa,
  newYorkNy,
  norfolkVa,
  oklahomaCityOk,
  omahaNe,
  orlandoFl,
  philadelphiaPa,
  phoenixAz,
  pittsburghPa,
  planoTx,
  portlandOr,
  raleighNc,
  renoNv,
  richmondVa,
  riversideCa,
  sacramentoCa,
  saintPaulMn,
  saltLakeCityUt,
  sanAntonioTx,
  sanDiegoCa,
  sanFranciscoCa,
  sanJoseCa,
  sarasotaFl,
  savannahGa,
  scottsdaleAz,
  seattleWa,
  shreveportLa,
  springfieldMo,
  stLouisMo,
  stPetersburgFl,
  syracuseNy,
  tampaFl,
  tucsonAz,
  virginiaBeachVa,
  waukeganIl,
  westPalmBeachFl,
  wichitaKs,
  winstonSalemNc,
];
