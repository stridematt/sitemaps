// Publish a museum guide's post body from a commit on GitHub, in the signed-in Squarespace admin tab.
// Run with the Chrome tool's javascript_tool (javascript_exec) in the existing admin tab; never navigate that tab.
// Fill the four constants, then paste the whole file as the script. It returns one short JSON line.
//
// What it does, in order, and why:
//  1. reads the post through the admin API (the public ?format=json gives the collection and post ids);
//  2. stops unless the stored body's SHA-256 equals PREV_SHA (the body you edited from). Another agent or session may
//     have published it since (the Virginia guide changed twice in an hour on Dec 9): then rebuild on their version;
//  3. fetches the new body from raw.githubusercontent.com by FULL commit sha (a branch URL is cached about 5 minutes
//     and serves the old file) and stops unless its SHA-256 equals NEW_SHA;
//  4. backs the stored body up to IndexedDB "rtt-backups" (first object store) under BACKUP_KEY;
//  5. sets value.html and value.wysiwyg.source, and publishOn to now (never a future moment: Squarespace would schedule
//     the post instead of publishing it), PUTs, reads back and compares.
// Output: only booleans, numbers and short text. The tool blocks output that holds URLs or long hex ids.
const SLUG = "REPLACE-slug";                       // /museums/<slug>; for other posts put the full path in PATH
const PATH = "/museums/" + SLUG;
const COMMIT = "REPLACE-full-40-char-commit-sha";
const FILE = "tools/museum-posts/" + SLUG + ".html";
const PREV_SHA = "REPLACE-sha256-of-the-stored-body-you-edited-from";  // sha256sum tools/museum-posts/<slug>.prev.html
const NEW_SHA = "REPLACE-sha256-of-the-new-file";                       // sha256sum tools/museum-posts/<slug>.html
const SET_PUBLISH_NOW = true;                      // the rollout sets publishOn (and the post's JSON-LD dates) to today
const BACKUP_KEY = SLUG + "-" + new Date().toISOString().slice(0, 10) + "-before-model";

const crumb = decodeURIComponent((document.cookie.match(/crumb=([^;]+)/) || [])[1] || "");
const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const it = (await fetch(PATH + "?format=json&cb=" + Date.now()).then((r) => r.json())).item;
const url = `/api/content/blogs/${it.collectionId}/text-posts/${it.id}`;
const post = await fetch(url, { headers: { "X-CSRF-Token": crumb } }).then((r) => r.json());
const blk = post.body.layout.rows[0].columns[0].blocks[0];
const cur = blk.value.html;
let res;
if ((await hex(cur)) !== PREV_SHA) res = { stop: "stored body is not the one you edited from", stored: (await hex(cur)).slice(0, 12) };
else {
  const nu = await fetch(`https://raw.githubusercontent.com/stridematt/sitemaps/${COMMIT}/${FILE}`, { cache: "no-store" }).then((r) => r.text());
  if ((await hex(nu)) !== NEW_SHA) res = { stop: "fetched file is not the one you committed", got: (await hex(nu)).slice(0, 12) };
  else {
    await new Promise((ok, no) => { const o = indexedDB.open("rtt-backups"); o.onerror = () => no(o.error);
      o.onsuccess = () => { const db = o.result, sn = db.objectStoreNames[0], tx = db.transaction(sn, "readwrite"), st = tx.objectStore(sn);
        const rec = { id: BACKUP_KEY, key: BACKUP_KEY, slug: SLUG, html: cur, at: Date.now() };
        if (st.keyPath) st.put(rec); else st.put(rec, BACKUP_KEY); tx.oncomplete = ok; tx.onerror = () => no(tx.error); }; });
    blk.value.html = nu; if (blk.value.wysiwyg) blk.value.wysiwyg.source = nu;
    if (SET_PUBLISH_NOW) post.publishOn = Date.now() - 60000;
    const put = await fetch(url, { method: "PUT", headers: { "X-CSRF-Token": crumb, "Content-Type": "application/json" }, body: JSON.stringify(post) });
    const back = await fetch(url, { headers: { "X-CSRF-Token": crumb } }).then((r) => r.json());
    res = { put: put.status, same: (await hex(back.body.layout.rows[0].columns[0].blocks[0].value.html)) === NEW_SHA, publishOn: new Date(back.publishOn).toISOString().slice(0, 16) };
  }
}
JSON.stringify(res);
