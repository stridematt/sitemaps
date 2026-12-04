// All Creators API calls live here so the contract is easy to verify against Amazon's API reference
// once credentials exist. Paths marked VERIFY come from docs I could only partly read.
let tokenCache = { value: null, exp: 0 };

async function token(env) {
  if (tokenCache.value && Date.now() < tokenCache.exp) return tokenCache.value;
  const r = await fetch(env.CREATORS_TOKEN_URL, {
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
  tokenCache = { value: j.access_token, exp: Date.now() + (j.expires_in - 120) * 1000 };
  return tokenCache.value;
}

async function call(env, path, body) {
  const t = await token(env);
  const r = await fetch(env.CREATORS_BASE + path, {
    method: "POST",
    headers: { Authorization: "Bearer " + t, "Content-Type": "application/json", "x-marketplace": env.MARKETPLACE },
    body: JSON.stringify({ ...body, marketplace: env.MARKETPLACE, partnerTag: env.PARTNER_TAG }),
  });
  if (!r.ok) throw new Error(path + " " + r.status);
  return r.json();
}

const RES = ["images.primary.medium", "itemInfo.title", "itemInfo.byLineInfo", "offersV2.listings.price"];

function shape(it) {
  return {
    asin: it.asin,
    title: it.itemInfo?.title?.displayValue,
    brand: it.itemInfo?.byLineInfo?.brand?.displayValue,
    image: it.images?.primary?.medium?.url || it.images?.primary?.small?.url,
    price: it.offersV2?.listings?.[0]?.price?.money?.displayAmount, // VERIFY path
  };
}

// Fresh image/price for ASINs we already curate (max 10 per call).
export async function getItems(env, asins) {
  const out = [];
  for (let i = 0; i < asins.length; i += 10) {
    const j = await call(env, "/catalog/v1/getItems", { itemIds: asins.slice(i, i + 10), itemIdType: "ASIN", resources: RES });
    out.push(...(j.itemsResult?.items || []).map(shape));
  }
  return out;
}

// Discovery fallback when we have few curated matches.
export async function searchItems(env, keywords, { minPrice, maxPrice } = {}) {
  const body = { keywords, itemCount: 10, resources: RES };
  if (minPrice) body.minPrice = minPrice; // VERIFY param names/units in the searchItems reference
  if (maxPrice) body.maxPrice = maxPrice;
  const j = await call(env, "/catalog/v1/searchItems", body);
  return (j.searchResult?.items || []).map(shape); // VERIFY response root
}
