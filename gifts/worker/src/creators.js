// Amazon Creators API (the Product Advertising API's replacement since May 15 2026).
// Request and response shapes follow Amazon's docs, checked Dec 14 2026:
//   token:  https://affiliate-program.amazon.com/creatorsapi/docs/en-us/get-started/using-curl  (v3.x LwA credentials)
//   items:  POST https://creatorsapi.amazon/catalog/v1/getItems     -> itemsResult.items[]
//   search: POST https://creatorsapi.amazon/catalog/v1/searchItems  -> searchResult.items[]
//   offers: offersV2.listings[].price.money.displayAmount, .price.savings.percentage, .availability.type
// Not in the Creators API: Prime eligibility (dropped from OffersV2), so the site never shows a Prime badge.
// customerReviews.* is requested but Amazon only returns it for some accounts; every reader treats it as optional.

let tokenCache = { value: null, exp: 0 };
let lastCall = 0;

async function token(env, fetchImpl = fetch) {
  if (tokenCache.value && Date.now() < tokenCache.exp) return tokenCache.value;
  const r = await fetchImpl(env.CREATORS_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: env.CREATORS_CLIENT_ID,
      client_secret: env.CREATORS_CLIENT_SECRET,
      scope: "creatorsapi::default",
    }),
  });
  if (!r.ok) throw new Error("token " + r.status);
  const j = await r.json();
  // Tokens last an hour. Re-fetching one per request is rate limited, so keep it until 2 minutes before expiry.
  tokenCache = { value: j.access_token, exp: Date.now() + ((j.expires_in || 3600) - 120) * 1000 };
  return tokenCache.value;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Amazon allows 1 request a second to start. Space calls made from the same isolate.
async function call(env, path, body, fetchImpl = fetch) {
  const gap = env.CREATORS_GAP_MS != null ? +env.CREATORS_GAP_MS : 1100;
  const wait = lastCall + gap - Date.now();
  if (wait > 0) await sleep(wait);
  lastCall = Date.now();
  const t = await token(env, fetchImpl);
  const r = await fetchImpl(env.CREATORS_BASE + path, {
    method: "POST",
    headers: { Authorization: "Bearer " + t, "Content-Type": "application/json", "x-marketplace": env.MARKETPLACE },
    body: JSON.stringify({ ...body, marketplace: env.MARKETPLACE, partnerTag: env.PARTNER_TAG }),
  });
  if (r.status === 401) tokenCache = { value: null, exp: 0 };
  if (!r.ok) throw new Error(path + " " + r.status);
  return r.json();
}

export const RES = [
  "images.primary.large",
  "images.primary.medium",
  "itemInfo.title",
  "itemInfo.byLineInfo",
  "offersV2.listings.price",
  "offersV2.listings.availability",
  "customerReviews.count",
  "customerReviews.starRating",
];

// One listing to show: the Buy Box winner when Amazon marks one, else the first.
function listing(it) {
  const ls = it.offersV2?.listings || [];
  return ls.find((l) => l.isBuyBoxWinner) || ls[0] || null;
}

// Reduce an Amazon item to the fields the site shows. Nothing else is kept.
export function shape(it, now = Date.now()) {
  const l = listing(it);
  const money = l?.price?.money;
  const basis = l?.price?.savingBasis?.money;
  const pct = l?.price?.savings?.percentage;
  const avail = l?.availability?.type || null;
  const stars = it.customerReviews?.starRating?.value ?? it.customerReviews?.starRating ?? null;
  const count = it.customerReviews?.count ?? null;
  return {
    asin: it.asin,
    title: it.itemInfo?.title?.displayValue || null,
    brand: it.itemInfo?.byLineInfo?.brand?.displayValue || it.itemInfo?.byLineInfo?.manufacturer?.displayValue || null,
    image: it.images?.primary?.large?.url || it.images?.primary?.medium?.url || null,
    thumb: it.images?.primary?.medium?.url || it.images?.primary?.large?.url || null,
    price: money?.displayAmount || null,
    amount: typeof money?.amount === "number" ? money.amount : null,
    was: basis && typeof pct === "number" && pct >= 5 ? basis.displayAmount || null : null,
    savePct: typeof pct === "number" && pct >= 5 ? Math.round(pct) : null,
    inStock: avail ? /IN_STOCK/.test(avail) : money ? true : false,
    stars: typeof stars === "number" && stars > 0 ? Math.round(stars * 10) / 10 : null,
    reviews: typeof count === "number" && count > 0 ? count : null,
    asOf: new Date(now).toISOString(),
  };
}

// Live details for ASINs (10 per call, Amazon's limit).
export async function getItems(env, asins, fetchImpl) {
  const out = [];
  for (let i = 0; i < asins.length; i += 10) {
    const j = await call(env, "/catalog/v1/getItems", { itemIds: asins.slice(i, i + 10), itemIdType: "ASIN", resources: RES }, fetchImpl);
    out.push(...(j.itemsResult?.items || []).map((it) => shape(it)));
  }
  return out;
}

// Keyword search. Prices are whole cents (3000 is $30.00). Up to 10 items a call.
export async function searchItems(env, keywords, { minPrice, maxPrice, searchIndex = "ToysAndGames" } = {}, fetchImpl) {
  const body = { keywords, itemCount: 10, searchIndex, resources: RES };
  if (minPrice) body.minPrice = Math.round(minPrice);
  if (maxPrice) body.maxPrice = Math.round(maxPrice);
  const j = await call(env, "/catalog/v1/searchItems", body, fetchImpl);
  return (j.searchResult?.items || []).map((it) => shape(it));
}

// Research search (Dec 14 2026, decoration guides): Amazon's own rating filter and sort, plus the sales rank when
// Amazon returns it. minReviewsRating keeps items rated above that value; sortBy is one of Amazon's strings
// (AvgCustomerReviews, Featured, Relevance, ...). If Amazon refuses the sales rank resource, the search runs without it.
export async function researchItems(env, { keywords, searchIndex = "All", minReviewsRating = 4, sortBy = "Relevance", itemPage = 1, minPrice, maxPrice } = {}, fetchImpl) {
  const base = { keywords, itemCount: 10, searchIndex, itemPage, sortBy };
  if (minReviewsRating) base.minReviewsRating = minReviewsRating;
  if (minPrice) base.minPrice = Math.round(minPrice);
  if (maxPrice) base.maxPrice = Math.round(maxPrice);
  let j;
  try { j = await call(env, "/catalog/v1/searchItems", { ...base, resources: [...RES, "browseNodeInfo.websiteSalesRank"] }, fetchImpl); }
  catch (e) { if (!/ 400$/.test(String(e.message))) throw e; j = await call(env, "/catalog/v1/searchItems", { ...base, resources: RES }, fetchImpl); }
  return (j.searchResult?.items || []).map((it) => ({ ...shape(it), salesRank: it.browseNodeInfo?.websiteSalesRank?.salesRank ?? null }));
}

export function _resetForTests() { tokenCache = { value: null, exp: 0 }; lastCall = 0; }
