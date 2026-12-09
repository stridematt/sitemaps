/* Squarespace publishing helpers for region and state guides and their event pages (Dec 9 2026).
   Paste into the javascript tool of Matt's Squarespace admin tab
   (https://rally-takes-the-train-site.squarespace.com/config/pages) and call the functions with await.
   Output rules for the javascript tool: return counts, statuses and lengths only; never print cookies, the crumb or
   query strings (the tool blocks them). The HTML is read from GitHub at a commit SHA, never pasted.

   Examples:
     await RRP.republish('/virginia-events/hampton-roads/best-christmas-activities', 'tools/regions/va/pages/hampton-roads-guide.html', '<sha>')
     await RRP.createGuide({ templatePath: '/virginia-events/northern-virginia/best-christmas-activities', urlId: 'hampton-roads/best-christmas-activities',
       title: 'Christmas Events in Hampton Roads for Kids (2026)', seoTitle: '...', seoDescription: '...', excerpt: '<p>...</p>',
       file: 'tools/regions/va/pages/hampton-roads-guide.html', sha: '<sha>' })
     await RRP.createEvent({ slug: 'winter-wander-at-boars-head-resort-charlottesville-va', title: '...', seoTitle: '...', seoDescription: '...',
       file: 'tools/regions/va/pages/winter-wander-at-boars-head-resort-charlottesville-va.html', sha: '<sha>' })
*/
window.RRP = (() => {
  const RAW = 'https://raw.githubusercontent.com/stridematt/sitemaps/';
  const EVENT_TEMPLATE = '/christmas-events/grinch-movie-matinee-at-oakton-library-va';   // a listed-event post to clone
  const crumb = () => (document.cookie.match(/crumb=([^;]+)/) || [])[1];
  const raw = async (sha, file) => { const r = await fetch(RAW + sha + '/' + file); if (!r.ok) throw new Error('raw ' + r.status); return r.text(); };
  // the post object (and its collection id) behind a public path
  const getPost = async (path) => {
    const j = await (await fetch(path + '?format=json')).json();
    const u = '/api/content/blogs/' + j.collection.id + '/text-posts/' + j.item.id + '?crumb=' + crumb();
    return { cid: j.collection.id, url: u, post: await (await fetch(u)).json() };
  };
  // the code block that holds the page (authoritative) and its stale editor copy
  const setBody = (post, html) => { const b = post.body.layout.rows[0].columns[0].blocks[0]; b.value.html = html; if (b.value.wysiwyg) b.value.wysiwyg.source = html; };
  // Dec 9 2026: Squarespace answers HTTP 200 with {"crumbFail":true} on the first write after a page load and rotates the
  // crumb cookie; the retry then works. Every write goes through send(), which retries on crumbFail and reports any error.
  let cr = null;   // the crumb in use: the cookie at first, then the one Squarespace returns with a crumbFail
  const send = async (url, method, body) => {
    cr = cr || crumb();
    for (let i = 0; i < 4; i++) {
      const u = url.replace(/([?&])crumb=[^&]*/, '$1crumb=' + encodeURIComponent(cr));
      const r = await fetch(u, { method, headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': cr }, body: JSON.stringify(body) });
      const b = await r.json().catch(() => ({}));
      if (b.crumbFail) { cr = b.crumb || crumb(); continue; }
      return { status: r.status, ok: !b.error, error: b.error, urlId: b.urlId, id: b.id };
    }
    return { status: 0, ok: false, error: 'crumb' };
  };
  const put = async (url, post) => send(url, 'PUT', post);
  const clean = (t) => { for (const k of ['id', 'workflowState', 'fullUrl', 'addedOn', 'updatedOn', 'publishOn', 'pushedServices', 'pendingPushedServices', 'shareStates', 'commentCount', 'unsaved']) delete t[k]; return t; };
  // Dec 9 2026 (state-autopilot.md): draft: true creates the post unpublished (workflowState 2, not public) while the
  // state's PR is open; publishAll() flips the drafts live in one call after Matt merges and runs the SQL.
  const DRAFT = 2, PUBLISHED = 1;
  const post = async (cid, t, draft) => {
    if (draft) { t.workflowState = DRAFT; delete t.publishOn; }
    else { t.publishOn = Date.now() - 60000; t.workflowState = PUBLISHED; }   // published now
    const r = await send('/api/content/blogs/' + cid + '/text-posts?crumb=' + crumb(), 'POST', t);
    r.cid = cid;
    if (draft && r.ok) { const pub = await fetch((t.__coll || '') + '/' + t.urlId + '?format=json', { credentials: 'omit', cache: 'no-store' }).catch(() => null); r.publicStatus = pub ? pub.status : 0; }
    return r;
  };
  return {
    // replace a live post's page with the file at a commit (guides and event pages alike)
    async republish(path, file, sha) { const { url, post: t } = await getPost(path); const html = await raw(sha, file); setBody(t, html); return { path, status: await put(url, t), len: html.length }; },
    // a new guide post, cloned from a live guide in the same collection (never set excerpt.raw: Squarespace answers 400)
    async createGuide(o) {
      const coll = o.templatePath.split('/')[1];   // e.g. virginia-events
      if ((await fetch('/' + coll + '/' + o.urlId + '?format=json')).status === 200) return { urlId: o.urlId, exists: true };
      const { cid, post: t } = await getPost(o.templatePath); clean(t);
      t.title = o.title; t.urlId = o.urlId; t.seoData = { seoTitle: o.seoTitle, seoDescription: o.seoDescription, seoHidden: false }; t.excerpt = { html: o.excerpt };
      t.__coll = '/' + coll; setBody(t, await raw(o.sha, o.file)); const r = await post(cid, t, o.draft); delete t.__coll; return r;
    },
    // a new event post in /christmas-events, cloned from a listed-event post (skips a slug that already exists)
    async createEvent(o) {
      if ((await fetch('/christmas-events/' + o.slug + '?format=json')).status === 200) return { slug: o.slug, exists: true };
      const { cid, post: t } = await getPost(EVENT_TEMPLATE); clean(t);
      t.title = o.title; t.urlId = o.slug; t.tags = []; t.seoData = { seoTitle: o.seoTitle, seoDescription: o.seoDescription, seoHidden: false };
      t.excerpt = { html: '<p>' + o.seoDescription.replace(/&/g, '&amp;') + '</p>' };
      t.__coll = '/christmas-events'; setBody(t, await raw(o.sha, o.file)); const r = await post(cid, t, o.draft); delete t.__coll; return r;
    },
    // flip drafts live. items: the results of createGuide/createEvent with draft: true, each { cid, id, urlId } plus
    // coll ('massachusetts-events', or 'christmas-events' for event pages). The text-posts list endpoint answers 405,
    // so keep those results (the publish script saves them to tools/regions/<st>/drafts.json).
    async publishAll(items) {
      const out = [];
      for (const it of items) {
        const { cid, id } = it;
        if (!cid || !id) { out.push({ urlId: it.urlId, error: 'no draft id' }); continue; }
        const url = '/api/content/blogs/' + cid + '/text-posts/' + id + '?crumb=' + crumb();
        const t = await (await fetch(url)).json();
        t.workflowState = PUBLISHED; t.publishOn = Date.now() - 60000;
        const r = await send(url, 'PUT', t);
        const pub = await fetch('/' + it.coll + '/' + it.urlId + '?format=json', { credentials: 'omit', cache: 'no-store' }).catch(() => null);
        out.push({ urlId: it.urlId, ok: r.ok, error: r.error, publicStatus: pub ? pub.status : 0 });
      }
      return out;
    },
  };
})();
'RRP ready';
