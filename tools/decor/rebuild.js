/* Decoration guide rebuild (Dec 14 2026, Matt: "find more highly rated decorations, 4.5 stars and greater, make the
   guides more robust and make the pages 80% unique").

   Runs in a signed-in Squarespace admin tab (rally-takes-the-train-site.squarespace.com/config/pages), like
   tools/sqsp/rtt-sqsp-sync.js. It reads a guide's post, rewrites its one code block from a spec
   (tools/decor/specs/<slug>.json) by editing the page's own markup (cards are cloned from the page's first card, so
   classes and the affiliate link shape stay as they are), and writes both copies of the block (html and the editor's
   wysiwyg.source). Every write saves the previous post in IndexedDB first.

     const src = await fetch('https://cdn.jsdelivr.net/gh/stridematt/sitemaps@<sha>/tools/decor/rebuild.js').then(r => r.text());
     (0, eval)(src);
     const r = await RTTDecor.run('best-christmas-wreaths', spec, { apply: false });   // r.html is the new block
     await RTTDecor.run('best-christmas-wreaths', spec, { apply: true });
     await RTTDecor.restore('best-christmas-wreaths');                                 // undo the last write

   Prices are never typed into the page: the gift widget fills today's Amazon price on every card, quick pick and
   shop tile. The schema lists the picks without offers, so it never shows a stale price either. */
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // spec text may hold <a href="/...">, <b> and <i>; everything else is escaped
  const rich = (s) => esc(s).replace(/&lt;(\/?)(b|i|em|strong)&gt;/g, '<$1$2>')
    .replace(/&lt;a href=&quot;(\/[a-z0-9\/#-]*)&quot;&gt;/g, '<a href="$1">').replace(/&lt;\/a&gt;/g, '</a>');
  const plain = (s) => String(s).replace(/<[^>]+>/g, '');
  const SITE = 'https://www.rallytakesthetrain.com';

  function rebuild(html, spec, now = new Date()) {
    const d = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html');
    const q = (s, r = d) => r.querySelector(s);
    const main = q('.gg2-main');
    if (!main || !q('ol.gg2-list', main)) throw new Error('not a guide page');
    const hub = !!spec.sections;
    const first = q('ol.gg2-list > li.gg2-item', main);
    const btn = q('.gg2-btns a[data-asin]', first);
    const linkFor = (asin) => btn.getAttribute('href').replace(/\/dp\/[A-Z0-9]{10}/, '/dp/' + asin);

    // quick answer, intro, Kelsey's note
    q('.dx-qa', main).innerHTML = '<b>Quick answer:</b> ' + rich(spec.qa);
    const intro = q('.gg2-intro', main), chk = q('.dx-chk', intro);
    [...intro.querySelectorAll('p:not(.dx-chk)')].forEach((p) => p.remove());
    spec.intro.forEach((t) => { const p = d.createElement('p'); p.innerHTML = rich(t); intro.insertBefore(p, chk); });
    chk.textContent = 'Prices on this page are Amazon’s, updated every hour. They can change, and the price on Amazon when you buy is the one that applies. As an Amazon Associate we earn from qualifying purchases.';
    const kp = q('.gg2-kelsey p', main);
    if (kp) kp.innerHTML = '<b>Picked by Kelsey Lizee Cecil</b><br>' + rich(spec.kelsey);

    // hubs (Dec 14 2026): one section per decoration guide, each with its first choice as a card, the next picks as
    // shop tiles and a link to the full guide. Copy is the hub's own, so it does not repeat the guide it points to.
    const cards = [];
    if (hub) {
      const tpl = first.cloneNode(true);
      const shopA = q('.gg2-shop a[data-asin]', main) ? q('.gg2-shop a[data-asin]', main).cloneNode(true) : null;
      let num = 0;
      [...main.querySelectorAll('h3.dx-sub')].forEach((h3) => {
        const sec = spec.sections[h3.id]; if (!sec) return;
        let n = h3.nextElementSibling; const old = [];
        while (n && !/^H[23]$/.test(n.tagName)) { old.push(n); n = n.nextElementSibling; }
        old.forEach((x) => x.remove());
        const p = d.createElement('p'); p.innerHTML = rich(sec.p);
        const ol = d.createElement('ol'); ol.className = 'gg2-list'; ol.setAttribute('role', 'list');
        const c = sec.card, li = tpl.cloneNode(true);
        li.id = 'p-' + c.asin; q('.gg2-num', li).textContent = String(++num);
        q('.gg2-meta', li).textContent = sec.label + ' · First choice';
        q('h3', li).textContent = c.name;
        q('.gg2-fit', li).innerHTML = '<b>Best for:</b> ' + rich(c.bestFor);
        const desc = [...q('.gg2-item__b', li).children].find((x) => x.tagName === 'P' && !x.className); desc.innerHTML = rich(c.line);
        const tk = q('.gg2-take', li); if (tk) tk.remove(); const nt = q('.gg2-note', li); if (nt) nt.remove();
        const a = q('.gg2-btns a', li); a.setAttribute('href', linkFor(c.asin)); a.setAttribute('data-asin', c.asin); a.setAttribute('data-book', c.name);
        ol.appendChild(li); cards.push(c);
        const at = n || null, par = h3.parentNode;
        par.insertBefore(p, at); par.insertBefore(ol, at);
        if (shopA && sec.shop && sec.shop.length) {
          const row = d.createElement('div'); row.className = 'gg2-shop';
          sec.shop.forEach((x) => { const t = shopA.cloneNode(true); t.setAttribute('href', linkFor(x.asin)); t.setAttribute('data-asin', x.asin); t.setAttribute('data-book', x.short); t.innerHTML = '<b>' + esc(x.short) + '</b><span></span>'; row.appendChild(t); });
          par.insertBefore(row, at);
        }
        const more = d.createElement('p'); more.className = 'dx-more';
        more.innerHTML = '<a href="/gift-guides/' + sec.slug + '">See all ' + sec.count + ' ' + esc(sec.plural) + '</a>';
        par.insertBefore(more, at);
      });
      const lh = q('#gg-list', main);
      if (lh && spec.listH2) { lh.textContent = spec.listH2; if (lh.nextElementSibling && lh.nextElementSibling.tagName === 'P') lh.nextElementSibling.innerHTML = rich(spec.listP || ''); }
      (spec.groups || []).forEach((g) => { const h = d.getElementById(g.id); if (h) { h.textContent = g.h2; } });
    }

    // the cards
    if (!hub) {
    const ol = q('ol.gg2-list', main), tpl = first.cloneNode(true);
    ol.innerHTML = '';
    spec.items.forEach((it, i) => {
      const li = tpl.cloneNode(true);
      li.id = 'p-' + it.asin;
      q('.gg2-num', li).textContent = String(i + 1);
      q('.gg2-meta', li).textContent = it.meta;
      q('h3', li).textContent = it.name;
      q('.gg2-fit', li).innerHTML = '<b>Best for:</b> ' + rich(it.bestFor);
      const desc = [...q('.gg2-item__b', li).children].find((n) => n.tagName === 'P' && !n.className);
      desc.innerHTML = rich(it.desc);
      const take = q('.gg2-take', li);
      if (it.take) q('blockquote p', take).innerHTML = rich(it.take); else take.remove();
      const note = q('.gg2-note', li);
      if (it.worth) note.innerHTML = '<b>Worth knowing:</b> ' + rich(it.worth); else note.remove();
      const a = q('.gg2-btns a', li);
      a.setAttribute('href', linkFor(it.asin));
      a.setAttribute('data-asin', it.asin);
      a.setAttribute('data-book', it.name);
      ol.appendChild(li);
    });
    const lh = q('#gg-list', main);
    lh.textContent = spec.listH2;
    lh.nextElementSibling.innerHTML = rich(spec.listP);
    }

    // quick picks: label and name; the widget adds today's price and a photo
    const qol = q('.gg2-quick ol', main), qtpl = q('li', qol).cloneNode(true);
    qol.innerHTML = '';
    spec.quick.forEach((x) => {
      const it = (spec.items || cards).find((y) => y.asin === x.asin) || {};
      const li = qtpl.cloneNode(true);
      q('a', li).setAttribute('href', '#p-' + x.asin);
      q('.gg2-q__l', li).textContent = x.label;
      q('.gg2-q__n', li).textContent = x.short || it.name;
      const p = q('.gg2-q__p', li); if (p) p.textContent = '';
      qol.appendChild(li);
    });

    // sections between the list and the tips: the old shop rows, price table and deals go; a budget table comes back
    const cut = (id) => { const h = q('#' + id, main); if (!h) return; let n = h.nextElementSibling; h.remove(); while (n && n.tagName !== 'H2') { const x = n.nextElementSibling; n.remove(); n = x; } };
    const tblTpl = q('.gg2-tblwrap', main) ? q('.gg2-tblwrap', main).cloneNode(true) : null;
    ['gg-shop', 'gg-price', 'gg-cyber', 'cyber-monday'].forEach(cut);
    const tips = q('#gg-tips', main);
    if (tblTpl && spec.table && spec.table.length) {
      const h = d.createElement('h2'); h.id = 'gg-price'; h.textContent = spec.tableH2 || 'By budget';
      const tb = q('table', tblTpl); const rows = tb.querySelectorAll('tr');
      const head = rows[0].cloneNode(true), rowT = rows[1].cloneNode(true);
      tb.querySelectorAll('thead, tbody, tr').forEach((n) => n.remove());
      const thead = d.createElement('thead'), tbody = d.createElement('tbody');
      const ths = head.querySelectorAll('th'); ths[0].textContent = 'Budget'; ths[1].textContent = 'Picks'; if (ths[2]) ths[2].textContent = 'Good for';
      thead.appendChild(head); tb.appendChild(thead);
      spec.table.forEach((r) => {
        const tr = rowT.cloneNode(true), td = tr.querySelectorAll('td');
        td[0].textContent = r.budget;
        td[1].innerHTML = r.asins.map((a) => '<a href="#p-' + a + '">' + esc((spec.items.find((y) => y.asin === a) || {}).short || (spec.items.find((y) => y.asin === a) || {}).name) + '</a>').join(', ');
        if (td[2]) td[2].textContent = r.good;
        tbody.appendChild(tr);
      });
      tb.appendChild(tbody);
      tips.parentNode.insertBefore(h, tips); tips.parentNode.insertBefore(tblTpl, tips);
    }

    // tips
    tips.textContent = spec.tipsH2;
    let n = tips.nextElementSibling; while (n && n.tagName !== 'H2') { const x = n.nextElementSibling; n.remove(); n = x; }
    spec.tips.forEach((t) => { const p = d.createElement('p'); p.innerHTML = rich(t); tips.parentNode.insertBefore(p, n); });
    if (spec.nextP) { const nh = q('#gg-next', main); if (nh && nh.nextElementSibling && nh.nextElementSibling.tagName === 'P') nh.nextElementSibling.innerHTML = rich(spec.nextP); }

    // "On this page": one link per section that is still there
    const toc = q('.gg2-toc');
    if (toc && hub) [...toc.querySelectorAll('a[href^="#"]')].forEach((a) => { if (!d.getElementById(a.getAttribute('href').slice(1))) a.closest('li').remove(); else if (a.getAttribute('href') === '#gg-tips') a.textContent = 'How to choose'; });
    else if (toc) {
      const lbl = { 'gg-list': spec.tocList || 'The picks', 'gg-price': 'By budget', 'gg-tips': 'How to choose', 'gg-faq': 'Questions parents ask', 'gg-decor': 'All decorating guides' };
      const li0 = q('li', toc).cloneNode(true); toc.innerHTML = '';
      Object.keys(lbl).filter((id) => d.getElementById(id)).forEach((id) => { const li = li0.cloneNode(true); const a = q('a', li); a.setAttribute('href', '#' + id); a.textContent = lbl[id]; toc.appendChild(li); });
    }
    // links to the retired Black Friday and Cyber pages (they 301 now): the list item, or the link and its separator
    [...d.querySelectorAll('a[href*="/gift-guides/best-black-friday"], a[href*="/gift-guides/best-cyber"]')].forEach((a) => {
      const li = a.closest('li'); if (li && li.querySelectorAll('a').length === 1) { li.remove(); return; }
      const prev = a.previousSibling; if (prev && prev.nodeType === 3 && /[·•]\s*$/.test(prev.textContent)) prev.textContent = prev.textContent.replace(/\s*[·•]\s*$/, ' ');
      else { const next = a.nextSibling; if (next && next.nodeType === 3 && /^\s*[·•]/.test(next.textContent)) next.textContent = next.textContent.replace(/^\s*[·•]\s*/, ''); }
      a.remove();
    });

    // FAQ, page and schema alike
    const faq = q('.gg2-faq');
    if (faq) {
      faq.innerHTML = '';
      spec.faq.forEach((f) => { const det = d.createElement('details'); det.innerHTML = '<summary>' + esc(f.q) + '</summary><p>' + rich(f.a) + '</p>'; faq.appendChild(det); });
    }
    const ld = [...d.querySelectorAll('script[type="application/ld+json"]')].find((s) => /CollectionPage|ItemList|FAQPage/.test(s.textContent));
    if (ld) {
      const j = JSON.parse(ld.textContent), g = j['@graph'] || [j];
      const page = SITE + '/gift-guides/' + spec.slug;
      g.forEach((x) => {
        if (x['@type'] === 'CollectionPage') { x.description = spec.seoDesc; x.dateModified = now.toISOString().slice(0, 10); delete x.temporalCoverage; if (Array.isArray(x.keywords)) x.keywords = x.keywords.filter((k) => !/black friday|cyber/i.test(k)); }
        if (x['@type'] === 'ItemList') { x.name = spec.listH2 || x.name; x.numberOfItems = (spec.items || cards).length; x.itemListElement = (spec.items || cards).map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: page + '#p-' + it.asin })); }
        if (x['@type'] === 'FAQPage') x.mainEntity = spec.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(rich(f.a)).replace(/&amp;/g, '&') } }));
      });
      ld.textContent = JSON.stringify(j);
    }
    return d.body.innerHTML;
  }

  // ---------------------------------------------------------------- Squarespace read and write
  const crumb = () => { const m = document.cookie.match(/(?:^|; )crumb=([^;]+)/); if (!m) throw new Error('not signed in'); return decodeURIComponent(m[1]); };
  async function load(slug) {
    const j = await fetch('/gift-guides/' + slug + '?format=json').then((r) => r.json());
    const url = '/api/content/blogs/' + j.item.collectionId + '/text-posts/' + j.item.id;
    return { url, post: await fetch(url).then((r) => r.json()) };
  }
  function block(post) {
    let found = null;
    const walk = (o) => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o.type === 1337 && o.value && /class="gg2 |id="rdx"/.test(o.value.html || '')) found = o.value; Object.values(o).forEach(walk); } };
    walk(post.body); if (!found) throw new Error('no guide code block'); return found;
  }
  const DB = 'rtt-decor-rebuild';
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('b', { keyPath: 'key' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  async function save(slug, post) { const db = await idb(); await new Promise((res, rej) => { const tx = db.transaction('b', 'readwrite'); tx.objectStore('b').put({ key: slug + '@' + post.updatedOn, slug, at: Date.now(), post }); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
  async function backups(slug) { const db = await idb(); return new Promise((res) => { const out = []; const c = db.transaction('b').objectStore('b').openCursor(); c.onsuccess = () => { const x = c.result; if (!x) return res(out.sort((a, b) => b.at - a.at)); if (!slug || x.value.slug === slug) out.push(x.value); x.continue(); }; }); }
  async function put(url, post) {
    const r = await fetch(url, { method: 'PUT', headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-Token': crumb() }, body: JSON.stringify(post) });
    if (!r.ok) throw new Error('PUT ' + r.status); return r.json().catch(() => ({}));
  }
  async function run(slug, spec, { apply = false } = {}) {
    const { url, post } = await load(slug);
    const b = block(post);
    const html = rebuild(b.html, spec);
    if (!apply) return { slug, html, before: b.html.length, after: html.length };
    await save(slug, post);
    b.html = html; if (b.wysiwyg) b.wysiwyg.source = html;
    // Posts made through the API have no author, and Squarespace refuses a save without one: the signed-in editor, as
    // when the post is saved from the editor
    if (!post.authorId) { const acct = window.Static && Static.SQUARESPACE_CONTEXT && Static.SQUARESPACE_CONTEXT.authenticatedAccount; if (acct && acct.id) post.authorId = acct.id; }
    if (spec.seoDesc) { post.seoData = post.seoData || {}; post.seoData.seoDescription = spec.seoDesc; }
    // the pick count in the SEO title (the edge builds the before Christmas title from it)
    if (post.seoData && post.seoData.seoTitle && (spec.items || spec.count)) post.seoData.seoTitle = post.seoData.seoTitle.replace(/\b\d+\+?(\s+(?:Top-Rated\s+)?Picks)/i, (spec.items ? spec.items.length : spec.count) + '$1');
    await put(url, post);
    return { slug, written: true, after: html.length };
  }
  // The decorations hub page (Dec 14 2026): its whole code block comes from tools/decor/build_hub_page.py. The font
  // <link> at the top of the old block stays. seo = { title, description }.
  async function runPage(slug, html, seo, { apply = false } = {}) {
    const { url, post } = await load(slug);
    const b = block(post);
    const link = (/^\s*<link\b[^>]*>/.exec(b.html) || [''])[0];
    const out = link + '\n' + html;
    if (!apply) return { slug, html: out, before: b.html.length, after: out.length };
    await save(slug, post);
    b.html = out; if (b.wysiwyg) b.wysiwyg.source = out;
    post.seoData = post.seoData || {};
    if (seo && seo.title) post.seoData.seoTitle = seo.title;
    if (seo && seo.description) post.seoData.seoDescription = seo.description;
    if (!post.authorId) { const acct = window.Static && Static.SQUARESPACE_CONTEXT && Static.SQUARESPACE_CONTEXT.authenticatedAccount; if (acct && acct.id) post.authorId = acct.id; }
    await put(url, post);
    return { slug, written: true, after: out.length };
  }
  async function restore(slug, which = 0) {
    const list = await backups(slug); if (!list[which]) throw new Error('no backup for ' + slug);
    const { url, post } = await load(slug);
    await put(url, { ...list[which].post, updatedOn: post.updatedOn });
    return 'restored ' + slug;
  }
  const api = { rebuild, run, runPage, restore, backups };
  if (typeof window !== 'undefined') window.RTTDecor = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
