// Dec 9 2026: Matt asked for the Kirkus Reviews line on the home page only, and the review's URL in the schema.
// The quote sits right under the "Reviews and recognition" strip (rh-praise), and a Review node for it joins the
// Book (#book) graph. Quoted word for word; attribution on its own line (no dash, per the voice rules).
export const KIRKUS_URL = "https://www.kirkusreviews.com/book-reviews/kelsey-lizee-cecil/rally-takes-the-train/";
export const KIRKUS_QUOTE = "The view from the train as it approaches the tunnel\u2019s end, emerging from darkness, is an artistic triumph.";
const SITE = "https://www.rallytakesthetrain.com";
const ID = `${SITE}/#review-kirkus`;

const CSS = `<style id="rh-kirkus-css">.rh-kirkus{max-width:780px;margin:clamp(28px,3.4vw,44px) auto 0;padding:0 4px;text-align:center}.rh-kirkus blockquote{margin:0;padding:0;border:0;font-family:"Fraunces",Georgia,serif;font-style:italic;font-weight:400;font-size:clamp(21px,2.5vw,30px);line-height:1.32;letter-spacing:-.005em;color:var(--ink,#2b2622);text-wrap:balance}.rh-kirkus figcaption{margin:14px 0 0;font-size:14.5px;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;font-weight:800}.rh-kirkus figcaption a{color:var(--ink,#2b2622)!important;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}.rh-kirkus cite{font-style:normal}@media (max-width:860px){.rh-kirkus{text-align:left;padding:0}}</style>`;

const FIGURE = `<figure class="rh-kirkus" id="review-kirkus"><blockquote>&ldquo;${KIRKUS_QUOTE.replace("\u2019", "&rsquo;")}&rdquo;</blockquote><figcaption><a href="${KIRKUS_URL}" target="_blank" rel="noopener"><cite>Kirkus Reviews</cite><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"> (opens in a new tab)</span></a></figcaption></figure>`;

const LD = {
  "@context": "https://schema.org",
  "@type": "Review",
  "@id": ID,
  itemReviewed: { "@id": `${SITE}/#book` },
  reviewBody: KIRKUS_QUOTE,
  author: { "@type": "Organization", "@id": "https://www.kirkusreviews.com/#organization", name: "Kirkus Reviews", url: "https://www.kirkusreviews.com/" },
  publisher: { "@id": "https://www.kirkusreviews.com/#organization" },
  url: KIRKUS_URL,
  sameAs: KIRKUS_URL,
  inLanguage: "en",
  isPartOf: { "@id": `${SITE}/#webpage` },
};

export function isKirkusPath(path) { return path === "/" || path === "/home"; }

// Returns the page with the quote and its schema, or null when the page already has it or the strip is missing.
export function addKirkus(html) {
  if (!html || html.includes('id="review-kirkus"')) return null;
  const at = html.indexOf('<ul class="rh-praise"');
  if (at < 0) return null;
  const end = html.indexOf("</ul>", at);
  if (end < 0) return null;
  const cut = end + 5;
  const ld = `<script type="application/ld+json">${JSON.stringify(LD).replace(/</g, "\\u003c")}</script>`;
  let out = html.slice(0, cut) + CSS + FIGURE + ld + html.slice(cut);
  // list it first among the Book's reviews so the graph links both ways
  out = out.replace('"review":[{"@id":"https://www.rallytakesthetrain.com/#review-1"}', `"review":[{"@id":"${ID}"},{"@id":"https://www.rallytakesthetrain.com/#review-1"}`);
  return out;
}
