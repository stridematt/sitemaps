// FareHarbor Distribution Network (FHDN) referral links (Dec 4 2026). Source: tools/trains/fhdn.json, matched from the
// FareHarbor Marketplace for the affiliate account rallytakesthetrain-usd. Keep the two in sync (trains.test.mjs checks).
export const FHDN_AFF = "rallytakesthetrain-usd";
export const FHDN_RIDES = {
 "ar-springdale": [
  "arkansasandmissourirailroad",
  608379
 ],
 "ar-vanburen": [
  "arkansasandmissourirailroad",
  632542
 ],
 "ca-willits": [
  "skunktrain",
  133455
 ],
 "ca-ranchocordova": [
  "svlsrm",
  679535
 ],
 "co-leadville": [
  "leadvillerailroad",
  632884
 ],
 "ct-thomaston-santa": [
  "rmne",
  652339
 ],
 "ct-thomaston-lights": [
  "rmne",
  652299
 ],
 "de-santa": [
  "wwrr",
  707399
 ],
 "de-lights": [
  "wwrr",
  707402
 ],
 "fl-parrish": [
  "frrm",
  400247
 ],
 "fl-clewiston": [
  "sugarexpress",
  694159
 ],
 "fl-sebring-santa-express": [
  "sugarexpress",
  694143
 ],
 "ga-blueridge": [
  "brscenic",
  668055
 ],
 "in-noblesville": [
  "nickelplateexpress",
  389428
 ],
 "in-hesston": [
  "hesston",
  715919
 ],
 "ky-new-haven-day": [
  "kyrail",
  129258
 ],
 "ky-new-haven-evening": [
  "kyrail",
  129262
 ],
 "ky-new-haven-brunch-with-santa": [
  "kyrail",
  439788
 ],
 "ky-versailles": [
  "bluegrassrailroadmuseum",
  749781
 ],
 "md-walkersville": [
  "wsrr",
  667804
 ],
 "md-walkersville-christmas-lights-train": [
  "wsrr",
  751583
 ],
 "ma-adams": [
  "berkshiretrains",
  668665
 ],
 "mi-coldwater": [
  "littleriverrailroad",
  533515
 ],
 "ms-gulfport": [
  "traintasticmuseum",
  676033
 ],
 "ms-gulfport-holiday-lights": [
  "traintasticmuseum",
  674851
 ],
 "nh-lincoln-day": [
  "gsscenic",
  672306
 ],
 "nj-cape-may-county": [
  "capemayseashorelines",
  171112
 ],
 "nj-woodstown": [
  "woodstowncentral",
  581312
 ],
 "nm-chama": [
  "cumbrestoltec",
  580730
 ],
 "ny-corinth": [
  "corinthtrain",
  406203
 ],
 "ny-arcade": [
  "arcadeandatticarailroad",
  283227
 ],
 "ny-milford": [
  "cooperstownandcharlottevalleyrailroad",
  662648
 ],
 "ny-gowanda": [
  "nylerr",
  263027
 ],
 "oh-lebanon": [
  "lebanonrr",
  321002
 ],
 "oh-mount-perry-santa-train": [
  "zwsr",
  539852
 ],
 "or-portland": [
  "orhf",
  334096
 ],
 "or-garibaldi": [
  "oregoncoastscenic",
  199564
 ],
 "or-mcewen": [
  "sumptervalleyrailroad",
  460162
 ],
 "pa-westchester": [
  "wcrailroad",
  665235
 ],
 "pa-muddycreekforks": [
  "maandparailroad",
  670044
 ],
 "pa-newfreedom": [
  "northerncentralrailway",
  407206
 ],
 "pa-steamtown": [
  "ironhorsesociety",
  725236
 ],
 "pa-hollidaysburg": [
  "everettrailroad",
  329746
 ],
 "sc-winnsboro-day": [
  "scrm",
  665567
 ],
 "sc-winnsboro-twilight": [
  "scrm",
  665572
 ],
 "tn-chattanooga": [
  "tvrail",
  257268
 ],
 "tn-chattanooga-christmas-dinner-train": [
  "tvrail",
  257266
 ],
 "tn-chattanooga-holiday-lights-train": [
  "tvrail",
  331580
 ],
 "tn-delano-hiwassee-holiday": [
  "tvrail",
  262994
 ],
 "tn-knoxville": [
  "threeriversrambler",
  335543
 ],
 "wv-romney": [
  "potomaceagle",
  368992
 ],
 "wi-north-freedom": [
  "midcontinent",
  286509
 ],
 "ca-griffith-park-holiday-lights": [
  "griffithparktrainrides",
  501055
 ],
 "oh-nelsonville": [
  "hvsry",
  100563
 ],
 "ny-utica": [
  "adirondackrr",
  371547
 ],
 "ca-santacruz": [
  "roaringcamp",
  188951
 ],
 "in-north-judson": [
  "hoosiervalley",
  457853
 ],
 "nc-aberdeen": [
  "acwr",
  459939
 ],
 "pa-bellefonte": [
  "bellefontetrain",
  583740
 ],
 "ga-nashville-santa-train": [
  "azaleasprinter",
  667415
 ],
 "az-williams": [
  "thetrain",
  728844
 ],
 "pa-elizabethtown-santa-express": [
  "stonegablesestate",
  613692
 ],
 "pa-williamsport-santa-express": [
  "williamsportchamberofcommerce",
  415162
 ],
 "pa-sunbury-holiday-express": [
  "sunburyfortdiscovery",
  500971
 ],
 "pa-gettysburg-santa-express": [
  "gettysburgrailway",
  681096
 ],
 "az-cottonwood-holiday-hoedown": [
  "blazinm",
  767828
 ]
};
// the Marketplace's own "Copy Referral Link" format
export function fhdnLink(company, item) {
  return `https://fareharbor.com/embeds/book/${company}/items/${item}/?asn=fhdn&asn-ref=${FHDN_AFF}&ref=${FHDN_AFF}&bookable-only=yes&full-items=yes&marketplace=yes&flow=no`;
}
