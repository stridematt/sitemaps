/* Dec 19 2026 (Matt: "we should have coordinates for all"): a flagship guide's stored post gives its WebPage and
   BlogPosting nodes a contentLocation Place with the city's coordinates. Squarespace adds its own small Article node
   (name, url, image, description) that the post cannot reach, so it went out with no location. This copies the
   contentLocation the page already has onto any Article, BlogPosting, WebPage or CollectionPage node that lacks one.
   Nothing is invented: a page with no located node is returned as it is. */
const PAGE = /^(Article|BlogPosting|NewsArticle|WebPage|CollectionPage)$/;
const typeOf = (n) => [].concat(n && n["@type"] || []).join();
const located = (n) => n && n.contentLocation && typeof n.contentLocation === "object" && n.contentLocation.geo && n.contentLocation.geo.latitude != null;
function nodesOf(J) { return Array.isArray(J) ? J : J && Array.isArray(J["@graph"]) ? J["@graph"] : [J]; }
export function pageGeoShare(html) {
  if (!html || !html.includes("contentLocation")) return html;
  const RX = /(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g;
  let loc = null;
  for (const m of html.matchAll(RX)) {
    if (!m[2].includes("contentLocation")) continue;
    let J; try { J = JSON.parse(m[2]); } catch (e) { continue; }
    const n = nodesOf(J).find((x) => PAGE.test(typeOf(x)) && located(x));
    if (n) { loc = n.contentLocation; break; }
  }
  if (!loc) return html;
  return html.replace(RX, (all, o, js, c) => {
    if (!/"@type"\s*:\s*"(Article|BlogPosting|NewsArticle|WebPage|CollectionPage)"/.test(js)) return all;
    let J; try { J = JSON.parse(js); } catch (e) { return all; }
    let hit = false;
    for (const n of nodesOf(J)) if (n && PAGE.test(typeOf(n)) && !located(n)) { n.contentLocation = loc; hit = true; }
    return hit ? o + JSON.stringify(J).replace(/</g, "\\u003c") + c : all;
  });
}
