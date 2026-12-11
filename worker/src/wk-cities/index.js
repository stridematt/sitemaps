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
import buffaloNy from "./buffalo-ny.js";
import charlotteNc from "./charlotte-nc.js";
import chicagoIl from "./chicago-il.js";
import cincinnatiOh from "./cincinnati-oh.js";
import clevelandOh from "./cleveland-oh.js";
import columbusOh from "./columbus-oh.js";
import dallasTx from "./dallas-tx.js";
import dentonLewisvilleTx from "./denton-lewisville-tx.js";
import denverCo from "./denver-co.js";
import desMoinesIa from "./des-moines-ia.js";
import detroitMi from "./detroit-mi.js";
import durhamNc from "./durham-nc.js";
import fortMyersFl from "./fort-myers-fl.js";
import fortWorthTx from "./fort-worth-tx.js";
import fresnoCa from "./fresno-ca.js";
import friscoMckinneyTx from "./frisco-mckinney-tx.js";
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
import midCitiesTx from "./mid-cities-tx.js";
import milwaukeeWi from "./milwaukee-wi.js";
import minneapolisMn from "./minneapolis-mn.js";
import montgomeryAl from "./montgomery-al.js";
import napervilleIl from "./naperville-il.js";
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
import portOrangeFl from "./port-orange-fl.js";
import portSaintLucieFl from "./port-saint-lucie-fl.js";
import portlandOr from "./portland-or.js";
import raleighNc from "./raleigh-nc.js";
import renoNv from "./reno-nv.js";
import richmondVa from "./richmond-va.js";
import roanokeBlueRidgeVa from "./roanoke-blue-ridge-va.js";
import northernVirginiaVa from "./northern-virginia-va.js";
import hamptonRoadsVa from "./hampton-roads-va.js";
import rockwallGarlandTx from "./rockwall-garland-tx.js";
import virginiaVa from "./virginia-va.js";
import northAlabamaAl from "./north-alabama-al.js";
import gulfCoastAl from "./gulf-coast-al.js";
import alabamaAl from "./alabama-al.js";
import northShoreMa from "./north-shore-ma.js";
import merrimackValleyMa from "./merrimack-valley-ma.js";
import metrowestMa from "./metrowest-ma.js";
import southShoreMa from "./south-shore-ma.js";
import southeasternMassachusettsMa from "./southeastern-massachusetts-ma.js";
import massachusettsMa from "./massachusetts-ma.js";
import wakeCountyNc from "./wake-county-nc.js";
import concordLakeNormanNc from "./concord-lake-norman-nc.js";
import northCarolinaNc from "./north-carolina-nc.js";
// Dec 9 2026: Washington guides (state autopilot)
import eastsideWa from "./eastside-wa.js";
import northSoundWa from "./north-sound-wa.js";
import southKingCountyWa from "./south-king-county-wa.js";
import centralWashingtonWa from "./central-washington-wa.js";
import washingtonWa from "./washington-wa.js";
import riversideCa from "./riverside-ca.js";
import sacramentoCa from "./sacramento-ca.js";
import saintPaulMn from "./saint-paul-mn.js";
import saltLakeCityUt from "./salt-lake-city-ut.js";
import sanAntonioTx from "./san-antonio-tx.js";
import sanDiegoCa from "./san-diego-ca.js";
import sanFranciscoCa from "./san-francisco-ca.js";
import sanJoseCa from "./san-jose-ca.js";
import santaRosaCa from "./santa-rosa-ca.js";
import sarasotaFl from "./sarasota-fl.js";
import savannahGa from "./savannah-ga.js";
import scottsdaleAz from "./scottsdale-az.js";
import seattleWa from "./seattle-wa.js";
import shreveportLa from "./shreveport-la.js";
import southBendIn from "./south-bend-in.js";
import springfieldMo from "./springfield-mo.js";
import stLouisMo from "./st-louis-mo.js";
import stPetersburgFl from "./st-petersburg-fl.js";
import stocktonCa from "./stockton-ca.js";
import syracuseNy from "./syracuse-ny.js";
import tampaFl from "./tampa-fl.js";
import topekaKs from "./topeka-ks.js";
import tucsonAz from "./tucson-az.js";
import virginiaBeachVa from "./virginia-beach-va.js";
import waukeganIl from "./waukegan-il.js";
import waxahachieCedarHillTx from "./waxahachie-cedar-hill-tx.js";
// Dec 10 2026: the Texas finish (docs/texas-regions.md): five region guides and the state guide
import woodlandsKatyTx from "./woodlands-katy-tx.js";
import galvestonPearlandTx from "./galveston-pearland-tx.js";
import roundRockGeorgetownTx from "./round-rock-georgetown-tx.js";
import newBraunfelsSanMarcosTx from "./new-braunfels-san-marcos-tx.js";
import wacoKilleenTx from "./waco-killeen-tx.js";
import texasTx from "./texas-tx.js";
import westPalmBeachFl from "./west-palm-beach-fl.js";
import seminoleCountyFl from "./seminole-county-fl.js";
import lakeCountyFl from "./lake-county-fl.js";
import spaceCoastFl from "./space-coast-fl.js";
import wichitaKs from "./wichita-ks.js";
import winstonSalemNc from "./winston-salem-nc.js";
import orangeCountyCa from "./orange-county-ca.js";
import longBeachCa from "./long-beach-ca.js";
import sanGabrielValleyCa from "./san-gabriel-valley-ca.js";
import inlandEmpireCa from "./inland-empire-ca.js";
import northCountySanDiegoCa from "./north-county-san-diego-ca.js";
import chulaVistaCa from "./chula-vista-ca.js";
import venturaCountyCa from "./ventura-county-ca.js";
import eastBayCa from "./east-bay-ca.js";
import triValleyCa from "./tri-valley-ca.js";
import montereyBayCa from "./monterey-bay-ca.js";
import californiaCa from "./california-ca.js";
import beavertonHillsboroOr from "./beaverton-hillsboro-or.js";
import salemMidValleyOr from "./salem-mid-valley-or.js";
import eugeneSpringfieldOr from "./eugene-springfield-or.js";
import oregonOr from "./oregon-or.js";
import northJerseyNj from "./north-jersey-nj.js";
import jerseyShoreNj from "./jersey-shore-nj.js";
import southJerseyNj from "./south-jersey-nj.js";
import newJerseyNj from "./new-jersey-nj.js";
import dcSuburbsMd from "./dc-suburbs-md.js";
import annapolisColumbiaMd from "./annapolis-columbia-md.js";
import marylandMd from "./maryland-md.js";
import nycBoroughsNy from "./nyc-boroughs-ny.js";
import longIslandNy from "./long-island-ny.js";
import westchesterHudsonValleyNy from "./westchester-hudson-valley-ny.js";
import newYorkStateNy from "./new-york-state-ny.js";
import capitalRegionNy from "./capital-region-ny.js";
import philadelphiaSuburbsPa from "./philadelphia-suburbs-pa.js";
import lehighValleyPa from "./lehigh-valley-pa.js";
import northShoreIl from "./north-shore-il.js";
import northwestSuburbsIl from "./northwest-suburbs-il.js";
import dupageCountyIl from "./dupage-county-il.js";
import foxValleyIl from "./fox-valley-il.js";
import jolietSouthwestSuburbsIl from "./joliet-southwest-suburbs-il.js";
import madisonWi from "./madison-wi.js";
import greenBayWi from "./green-bay-wi.js";
import janesvilleWi from "./janesville-wi.js";
import kansasCitySuburbsMo from "./kansas-city-suburbs-mo.js";
import missouriMo from "./missouri-mo.js";
// Dec 9 2026: the Tennessee state guide (state autopilot)
import tennesseeTn from "./tennessee-tn.js";
import clarksvilleAreaTn from "./clarksville-area-tn.js";
// Dec 10 2026: the Ohio state guide (state autopilot)
import ohioOh from "./ohio-oh.js";
import michiganMi from "./michigan-mi.js";
import daytonAreaOh from "./dayton-area-oh.js";
import toledoAreaOh from "./toledo-area-oh.js";
import wisconsinWi from "./wisconsin-wi.js";
import harrisburgHersheyPa from "./harrisburg-hershey-pa.js";
import pennsylvaniaPa from "./pennsylvania-pa.js";
import browardFl from "./broward-fl.js";
import polkCountyFl from "./polk-county-fl.js";
import natureCoastFl from "./nature-coast-fl.js";
import floridaFl from "./florida-fl.js";
import tallahasseeAreaFl from "./tallahassee-area-fl.js";
import pensacolaAreaFl from "./pensacola-area-fl.js";
import stAugustineAreaFl from "./st-augustine-area-fl.js";
import illinoisIl from "./illinois-il.js";
import oaklandMacombMi from "./oakland-macomb-mi.js";
import wayneCountyMi from "./wayne-county-mi.js";
// Dec 9 2026: Colorado guides (state autopilot)
import boulderCountyCo from "./boulder-county-co.js";
import northernColoradoCo from "./northern-colorado-co.js";
import southMetroCo from "./south-metro-co.js";
import westMetroCo from "./west-metro-co.js";
import pikesPeakCo from "./pikes-peak-co.js";
import coloradoCo from "./colorado-co.js";
import eastValleyAz from "./east-valley-az.js";
import westValleyAz from "./west-valley-az.js";
import arizonaAz from "./arizona-az.js";
import utahUt from "./utah-ut.js";
import nevadaNv from "./nevada-nv.js";
import idahoId from "./idaho-id.js";
import treasureValleyId from "./treasure-valley-id.js";
// Dec 10 2026: Minnesota region guides and the state guide (state autopilot)
import westMetroMn from "./west-metro-mn.js";
import southMetroMn from "./south-metro-mn.js";
import minnesotaMn from "./minnesota-mn.js";
import lowcountrySc from "./lowcountry-sc.js";
import grandStrandSc from "./grand-strand-sc.js";
import midlandsSc from "./midlands-sc.js";
import southCarolinaSc from "./south-carolina-sc.js";
import northMetroGa from "./north-metro-ga.js";
import northwestMetroGa from "./northwest-metro-ga.js";
import middleGeorgiaGa from "./middle-georgia-ga.js";
import georgiaGa from "./georgia-ga.js";
import johnsonCountyKs from "./johnson-county-ks.js";
import kansasKs from "./kansas-ks.js";
import northshoreLa from "./northshore-la.js";
import acadianaLa from "./acadiana-la.js";
import louisianaLa from "./louisiana-la.js";
import fairfieldCountyCt from "./fairfield-county-ct.js";
import newHavenShorelineCt from "./new-haven-shoreline-ct.js";
import connecticutCt from "./connecticut-ct.js";
import northwestArkansasAr from "./northwest-arkansas-ar.js";
import arkansasAr from "./arkansas-ar.js";
import fortSmithAreaAr from "./fort-smith-area-ar.js";

import hamiltonCountyIn from "./hamilton-county-in.js";
import fortWayneAreaIn from "./fort-wayne-area-in.js";
import evansvilleAreaIn from "./evansville-area-in.js";
import southernIndianaIn from "./southern-indiana-in.js";
import indianaIn from "./indiana-in.js";

import lexingtonAreaKy from "./lexington-area-ky.js";
import kentuckyKy from "./kentucky-ky.js";
import bowlingGreenAreaKy from "./bowling-green-area-ky.js";
import tulsaOk from "./tulsa-ok.js";
import oklahomaOk from "./oklahoma-ok.js";
import wyomingWy from "./wyoming-wy.js";
import westVirginiaWv from "./west-virginia-wv.js";
import maineMe from "./maine-me.js";
import vermontVt from "./vermont-vt.js";
import mississippiMs from "./mississippi-ms.js";
import newMexicoNm from "./new-mexico-nm.js";
import lincolnNe from "./lincoln-ne.js";
import nebraskaNe from "./nebraska-ne.js";
import southDakotaSd from "./south-dakota-sd.js";
import northDakotaNd from "./north-dakota-nd.js";
import montanaMt from "./montana-mt.js";
import hawaiiHi from "./hawaii-hi.js";

import alaskaAk from "./alaska-ak.js";
import anchorageAreaAk from "./anchorage-area-ak.js";
import newHampshireNh from "./new-hampshire-nh.js";
import delawareDe from "./delaware-de.js";
import newCastleCountyDe from "./new-castle-county-de.js";
import rhodeIslandRi from "./rhode-island-ri.js";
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
  buffaloNy,
  charlotteNc,
  chicagoIl,
  cincinnatiOh,
  clevelandOh,
  columbusOh,
  dallasTx,
  denverCo,
  desMoinesIa,
  detroitMi,
  durhamNc,
  fortMyersFl,
  fortWorthTx,
  fresnoCa,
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
  napervilleIl,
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
  portOrangeFl,
  portSaintLucieFl,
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
  santaRosaCa,
  sarasotaFl,
  savannahGa,
  scottsdaleAz,
  seattleWa,
  shreveportLa,
  southBendIn,
  springfieldMo,
  stLouisMo,
  stPetersburgFl,
  stocktonCa,
  syracuseNy,
  tampaFl,
  topekaKs,
  tucsonAz,
  virginiaBeachVa,
  waukeganIl,
  westPalmBeachFl,
  wichitaKs,
  winstonSalemNc,
  // Dec 8 2026: region guides go last, so adding one never shifts the other cities' wording
  roanokeBlueRidgeVa,
  northernVirginiaVa,
  hamptonRoadsVa,
  virginiaVa,
  northAlabamaAl,
  gulfCoastAl,
  alabamaAl,
  northShoreMa,
  merrimackValleyMa,
  metrowestMa,
  southShoreMa,
  seminoleCountyFl,
  lakeCountyFl,
  spaceCoastFl,
  southeasternMassachusettsMa,
  massachusettsMa,
  orangeCountyCa,
  longBeachCa,
  sanGabrielValleyCa,
  inlandEmpireCa,
  northCountySanDiegoCa,
  chulaVistaCa,
  venturaCountyCa,
  beavertonHillsboroOr,
  salemMidValleyOr,
  eugeneSpringfieldOr,
  oregonOr,
  wakeCountyNc,
  concordLakeNormanNc,
  northCarolinaNc,
  eastsideWa,
  northSoundWa,
  southKingCountyWa,
  centralWashingtonWa,
  washingtonWa,
];
// Dec 9 2026: Texas pass 1 region guides (docs/texas-regions.md), registered after every other city (a guide added mid-list
// shifts other cities' wording). Pushed here, apart from the list, so other states' branches that add to the list merge cleanly.
WK_CITIES.push(midCitiesTx, friscoMckinneyTx, dentonLewisvilleTx, rockwallGarlandTx, waxahachieCedarHillTx);
// Dec 9 2026: California pass 2 region guides (docs/california-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(eastBayCa, triValleyCa, montereyBayCa);
// Dec 9 2026: the California state guide (pass 3), after every other California guide.
WK_CITIES.push(californiaCa);
// Dec 9 2026: Pennsylvania pass 1 region guides (docs/pennsylvania-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(philadelphiaSuburbsPa, lehighValleyPa);
// Dec 9 2026: Illinois pass 1 (Chicagoland) region guides (docs/illinois-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(northShoreIl, northwestSuburbsIl, dupageCountyIl, foxValleyIl, jolietSouthwestSuburbsIl);
// Dec 9 2026: Wisconsin pass 1 region guides (docs/wisconsin-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(madisonWi, greenBayWi, janesvilleWi);
// Dec 9 2026: Missouri guides (docs/missouri-regions.md): the Kansas City suburbs region and the state guide, pushed after every other city for the same reason.
WK_CITIES.push(kansasCitySuburbsMo, missouriMo);
// Dec 9 2026: the Tennessee state guide (docs/tennessee-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(tennesseeTn);
// Dec 9 2026: Michigan pass 1 (metro Detroit) region guides (docs/michigan-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(oaklandMacombMi, wayneCountyMi);
// Dec 9 2026: Colorado region guides and the state guide (docs/colorado-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(boulderCountyCo, northernColoradoCo, southMetroCo, westMetroCo, pikesPeakCo, coloradoCo);
// Dec 9 2026: New Jersey region guides and state guide (docs/new-jersey-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(northJerseyNj, jerseyShoreNj, southJerseyNj, newJerseyNj);
// Dec 10 2026: Maryland region guides and the state guide (docs/maryland-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(dcSuburbsMd, annapolisColumbiaMd, marylandMd);
// Dec 10 2026: the Ohio state guide (docs/ohio-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(ohioOh);
// Dec 10 2026: Arizona region guides and the state guide (docs/arizona-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(eastValleyAz, westValleyAz, arizonaAz);
// Dec 10 2026: New York pass 1 region guides (docs/new-york-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(nycBoroughsNy, longIslandNy, westchesterHudsonValleyNy);
// Dec 10 2026: Ohio pass 2 region guides, Dayton and Toledo (docs/ohio-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(daytonAreaOh, toledoAreaOh);
// Dec 10 2026: Minnesota region guides and the state guide (docs/minnesota-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(westMetroMn, southMetroMn, minnesotaMn);
// Dec 10 2026: Indiana region guides and the state guide (docs/indiana-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(hamiltonCountyIn, fortWayneAreaIn, southernIndianaIn, indianaIn);
// Dec 10 2026: the Wisconsin state guide (Wisconsin pass 2, docs/wisconsin-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(wisconsinWi);
// Dec 10 2026: the Texas finish, five region guides and the state guide (docs/texas-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(woodlandsKatyTx, galvestonPearlandTx, roundRockGeorgetownTx, newBraunfelsSanMarcosTx, wacoKilleenTx, texasTx);
// Dec 10 2026: the New York state guide (New York pass 2, docs/new-york-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(newYorkStateNy);
// Dec 10 2026: South Carolina (state autopilot): three region guides and the state guide (docs/south-carolina-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(lowcountrySc, grandStrandSc, midlandsSc, southCarolinaSc);
// Dec 10 2026: Georgia region guides and the state guide (docs/georgia-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(northMetroGa, northwestMetroGa, middleGeorgiaGa, georgiaGa);
// Dec 10 2026: Pennsylvania pass 2, the Harrisburg, Hershey and York region guide and the state guide (docs/pennsylvania-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(harrisburgHersheyPa, pennsylvaniaPa);
// Dec 10 2026: the Michigan state guide, pass 2 (docs/michigan-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(michiganMi);
// Dec 10 2026: Florida finish region guides and the Florida state guide (docs/florida-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(browardFl, polkCountyFl, natureCoastFl, floridaFl);
// Dec 10 2026: the Illinois state guide (Illinois pass 2, docs/illinois-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(illinoisIl);
// Dec 10 2026: Kentucky (state autopilot): the Lexington region guide and the state guide (docs/kentucky-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(lexingtonAreaKy, kentuckyKy);
// Dec 10 2026: Oklahoma, the Tulsa region guide and the state guide (docs/oklahoma-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(tulsaOk, oklahomaOk);
// Dec 10 2026: Kansas (state autopilot): the Overland Park and Johnson County guide and the state guide (docs/kansas-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(johnsonCountyKs, kansasKs);
// Dec 10 2026: Louisiana (state autopilot): two region guides and the state guide (docs/louisiana-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(northshoreLa, acadianaLa, louisianaLa);
// Dec 10 2026: Connecticut (state autopilot): two region guides and the state guide (docs/connecticut-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(fairfieldCountyCt, newHavenShorelineCt, connecticutCt);
// Dec 10 2026: Iowa, the Quad Cities and Cedar Rapids and Iowa City region guides and the state guide (docs/iowa-regions.md), pushed after every other city for the same reason.
import quadCitiesIa from "./quad-cities-ia.js";
import cedarRapidsIowaCityIa from "./cedar-rapids-iowa-city-ia.js";
import iowaIa from "./iowa-ia.js";
WK_CITIES.push(quadCitiesIa, cedarRapidsIowaCityIa, iowaIa);
// Dec 10 2026: the Utah state guide (docs/utah-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(utahUt);
// Dec 10 2026: the Nevada state guide (docs/nevada-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(nevadaNv);
// Dec 10 2026: the Mississippi state guide (docs/mississippi-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(mississippiMs);
// Dec 10 2026: the New Mexico state guide (docs/new-mexico-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(newMexicoNm);
// Dec 10 2026: Nebraska, the Lincoln guide and the state guide (docs/nebraska-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(lincolnNe, nebraskaNe);
// Dec 10 2026: South Dakota, the state guide (docs/south-dakota-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(southDakotaSd);
// Dec 10 2026: North Dakota, the state guide (docs/north-dakota-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(northDakotaNd);
// Dec 10 2026: Montana, the state guide (docs/montana-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(montanaMt);
// Dec 10 2026: Arkansas (state autopilot): the Fayetteville and Northwest Arkansas guide and the state guide (docs/arkansas-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(northwestArkansasAr, arkansasAr);
// Dec 10 2026: the Idaho state guide (docs/idaho-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(idahoId);
// Dec 10 2026: Wyoming, the state guide (docs/wyoming-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(wyomingWy);
// Dec 10 2026: the Hawaii state guide (docs/hawaii-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(hawaiiHi);
// Dec 10 2026: the Alaska state guide (docs/alaska-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(alaskaAk);
// Dec 10 2026: the New Hampshire state guide (docs/new-hampshire-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(newHampshireNh);
// Dec 10 2026: the Delaware state guide (docs/delaware-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(delawareDe);
// Dec 10 2026: the Rhode Island state guide (docs/rhode-island-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(rhodeIslandRi);
// Dec 10 2026: the West Virginia state guide (docs/west-virginia-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(westVirginiaWv);
// Dec 10 2026: the Maine state guide (docs/maine-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(maineMe);
// Dec 10 2026: the Vermont state guide (docs/vermont-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(vermontVt);
// Dec 10 2026: Alaska pass 2, the Anchorage, Eagle River and Girdwood region guide (docs/alaska-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(anchorageAreaAk);
// Dec 10 2026: Idaho pass 2, the Boise and Treasure Valley region guide (docs/idaho-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(treasureValleyId);
// Dec 10 2026: Arkansas pass 2, the Fort Smith and Van Buren region guide (docs/arkansas-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(fortSmithAreaAr);
// Dec 10 2026: Delaware pass 2, the Wilmington and New Castle County region guide (docs/delaware-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(newCastleCountyDe);
// Dec 10 2026: New York pass 3, the Albany and Capital Region guide (docs/new-york-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(capitalRegionNy);
// Dec 10 2026: Florida pass 2 region guides, Tallahassee, Pensacola and St. Augustine (docs/florida-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(tallahasseeAreaFl, pensacolaAreaFl, stAugustineAreaFl);
// Dec 10 2026: Indiana pass 3, the Evansville guide (docs/indiana-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(evansvilleAreaIn);
// Dec 10 2026: Kentucky pass 3, the Bowling Green guide (docs/kentucky-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(bowlingGreenAreaKy);
// Dec 10 2026: Tennessee pass 3, the Clarksville guide (docs/tennessee-regions.md), pushed after every other city for the same reason.
WK_CITIES.push(clarksvilleAreaTn);
