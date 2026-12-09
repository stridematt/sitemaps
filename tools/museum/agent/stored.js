// What is stored in Squarespace right now, for a list of museum guides. Paste into javascript_tool in the admin tab.
// Use it (1) before you start a page, to save the stored body's hash as your PREV_SHA, and (2) when an agent stopped
// mid-task, to see whether its post was published: compare each "sha" with
//   sha256sum tools/museum-posts/<slug>.html tools/museum-posts/<slug>.prev.html | cut -c1-16
// equal to .html: published; equal to .prev.html (or updated before the claim): untouched; anything else: look closer
// and restore from IndexedDB "rtt-backups" if needed.
// "amx" says whether the post already has the A&M design (amx-page), which the upgrade needs.
const SLUGS = ["REPLACE-slug-1", "REPLACE-slug-2"];
const crumb = decodeURIComponent((document.cookie.match(/crumb=([^;]+)/) || [])[1] || "");
const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const out = [];
for (const s of SLUGS) {
  try {
    const it = (await fetch("/museums/" + s + "?format=json&cb=" + Date.now()).then((r) => r.json())).item;
    const p = await fetch(`/api/content/blogs/${it.collectionId}/text-posts/${it.id}`, { headers: { "X-CSRF-Token": crumb } }).then((r) => r.json());
    const h = p.body.layout.rows[0].columns[0].blocks[0].value.html;
    out.push({ slug: s.slice(0, 30), sha: (await hex(h)).slice(0, 16), updated: new Date(p.updatedOn).toISOString().slice(0, 16),
      publishOn: new Date(p.publishOn).toISOString().slice(0, 16), amx: h.includes("amx-page"), bytes: h.length });
  } catch (e) { out.push({ slug: s.slice(0, 30), err: String(e.message || e).slice(0, 60) }); }
}
JSON.stringify(out);
