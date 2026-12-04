// rally-push: browser notifications for Christmas Live (created 2026-11-30; v2 2026-12-04).
// Site routes  www.rallytakesthetrain.com/rtl-sw.js  (service worker) and  /rtl-manifest.webmanifest  (home-screen app, needed for iPhone push).
// workers.dev: GET /key, POST /sub, POST /unsub, POST /test, GET /stats, GET /rtl-badge.png. Cron (*/5 * * * *) sends one notification a day
// at 6 pm in each subscriber's own time, December 1 to 25. Pushes carry no payload; the service worker writes the text from cities with
// videos in the last 24 hours, leading with ones it did not name the day before.
// D1 binding DB = rally-events (tables push_subs, push_meta). The signing key pair is made here on first use and kept in push_meta.
// Docs: github.com/stridematt/sitemaps docs/browser-notifications.md
const SITE = "https://www.rallytakesthetrain.com";
const PUSH = "https://rally-push.billowing-wave-c5de.workers.dev";
const UTM = "utm_source=push&utm_medium=notification&utm_campaign=christmas-live";
const PAGE = SITE + "/christmas-live-around-the-world?" + UTM;
const EVENTS = SITE + "/christmas-events-for-kids?utm_source=push&utm_medium=notification&utm_campaign=christmas-events";
const CLD = "https://res.cloudinary.com/hxoymedx/image/upload/";
const ART = "v1791955306/Rally_Takes_The_Train_Christmas.png";
const ICON = CLD + "w_192,h_192,c_pad,b_rgb:0b1530,f_png/" + ART;
const IMAGE = CLD + "w_1024,h_512,c_pad,b_rgb:0b1530,f_png/" + ART;
const BADGE = PUSH + "/rtl-badge.png";
const BADGE_PNG = "iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHKklEQVR42u2dS4gcRRjHf9UzGxPNqll8BQ8xycGDD3xtJObgIz5QSDAhmoMeVIiI8aDgTcE9iQdJQCFEwZCD8bFeBL1EAyqoARMT0IAQBXMQiY8Yja+4u9N/D/MVKYZJdma2u6d7pj5oumemZ6b6+6r+37OqoOIkyREp0lCSpETS/Co/Q1JRxtfs8l7gKXuvHrtkwQKQ9K6kHyXVoy4oWOlKukTSCTVpRcvIiBCUI3kmPwCM2vUGO8dRkHFvrwdHzQ7/+pBO0WFJC4J7wvuibshBMLcY42fskKR7qvgsrsSO1RjwGLAQ+Bu4DlgEpMDlwKWAgq/+AHxrsHocOACcA/wFbAd+A3DOKXbhzuz7EUlrJR1T73TMfmNEUhI525swzpW0yxg6ZZCTtmF2ap9N2etdks6NHMzG4ULSRAuz2wnA00S734jUo04IHK+1kk6eQQAnJa31jK+Cc1Z6XPRK04RwFBgJlK9MKfvrEeCoF1gVFG5VFJNzzjWANdbmFGiYFZfYdWrXa+xeFz3h7Mj38pvsWuYR/woctms/Gm5q+U6kjGI/i1tM0jclLZe0UNJLLabn4pisyTAcYed1xuBvJN3d5r7Vkj63e9bFEHWGpqhZQlvsGA0+u0/S8y0O3BZJW0PrKVI2nvHiliDdhZJ+sh5/m92TBHAVPd+cRsOIXb9jzG9I+k7SOT4KGjmVn0Pm9cFmY/50EA3dEYyOqHzzgCE7X22ZsDAmNG3n+2P4IcdwhB0Hg1yAAhhqmE642O6POiAHU3RrS48PyQvkgzgK8qmAuKNNz28lL5gnoxCyMz+dmZxHDfMbZxBAGqQpr41CyA563umg97dC0YFAb0SraA7M33wG3J9NCFtjSCJ7k7NbIayOUNSbyTlyGpOzU2qY0L6TNBahqHvomegBek43CiYjFHVncq4OLJq5khfgwxGKOoOeMYON2UzOTsn/zl+Sloc6JlJ76JmcA+7PBkV7Yp7gzNDzcAa4PxsUPRf1QXuTc5nBRKMHk7NTKPKVc6XxkpMSJNydJVneoFlMS04lJc6OEWCnT2322zTttzKqWQ3PM8CNwEzObUrsP64GXrD/rkWTswkPeeD+bPpgQ7+hyPURehLgPOALYJkVViUFFno5moVdV9jZOefSYYEgDz3bgeVBWWGRz50CFwLbrIY0iSZn8eT/e3O/oMgVbXI651JJlwFfAfODAltXcHtSTtWZ/gNc45w74ts4cALwJifNOV+fAVe2u62ANp3uPw4Bq2jOKVNRpe31gmvMUxPE08B/xogaMAVcC7xooyHJudc/C+wF5tEsbRdwllfEQxe2ttj/p0EcPy9K7Tgi6QKGcZpqYIL63j8N7AFutd5YKwD7E+AgcDNw0kaAgHRoprG2qfWZ6oP1s3MoA3MB8zflEHrulKbCGZW+6HeY/ICVQbIk7ZMfMNUSkqgPix+wFNgPnN9nj9zj/e/Anc65/YPuBwAsAD4BbihI6XaqlL8HxmmuM1GYH5AUHP8RsM2YP1OSULAPUS8F3rLeP1glLMGslok+WDzdWkaDVU0XWDwPlSD41mnyflNRwTlXkNJdAXxk+F/mpcUUxIpWOef2SvKh82oJwJLtohlz/xq4qA9x/7kka34BrnLO/ZynZZQUsJzwu8b8RkWSHr7jXAS8J+nsPJP3SY4WTwq8AqwsibnZi2W0wjJmaWXaH3i6T5hC+9cUb3ikJVXCre38x95/Ii+l7HJgfgo8SjPfO0j0GPAqkGSplOs5KLAazeTGRFDpoCD8/CfwIHBVSZSyb9sx4GVrYxq875XyWfZZg4r7Besl/dHnIFw7+39a0rODtKZDuOrtfHv/8VkW3usn+fY8bm1d0Lpy7yDF/suohMP5CJsGIhwRxIBuLznzWyuoqy+EoOePS/o1WM+h7FSoEFxezHfOzUgaB3Zzas3nqpT/tYsJ1Z1zM6X3hC14VWXmhx1TwPuSxu2Z6qUWgI8cVpz5rbwZA3YHQqiVEoIC5i8Fvqw489ulLI8Ddznn9mUZonYZx/0XAR9QnnxvHkK43jn3fVZCSDJm/u4BZD7B8siLgElJi2y0J30VQBvmj5co2U4Omwc1rIPtNiGkcxVCkgPzB7nMr2bPOJ6VENxc5vbSnGDx8ZAwPyT/rPuAu4A/fPl97gKQ5II1/V8DHqFZYTxS0P5hnVLeYeNp64CTzrmNrbzJRQDBLJf5wA5gI5EA3g46YldVdfUeNlJIJa0HlgAfFgQ7dZq55XoXELHXzkXA0RJgvXPu9aAahEGqrJsX7B2QdhDTPyZpXhWerT7XRTYKiMmI5p6RrsvvjUo6HvxG7vPfChVAESXcXqlJ6uW/Uj/hrszTjuLKUVEAUQCRogCiACJVzQylPzH5dJb1JMJqtiiAjP2B0S5G7GhVtjKsV2EjT+AEcHuXoYgTcQftSNXbU76TzZ07HD2NKN5IkcpO/wOkPNpSUFFpXAAAAABJRU5ErkJggg==";
const OK_HOSTS = /(^|\.)(fcm\.googleapis\.com|push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;

const MANIFEST = JSON.stringify({
  id: "/christmas-live-around-the-world",
  name: "Christmas Live Around the World",
  short_name: "Christmas Live",
  description: "Watch Christmas happen live around the world with Rally the corgi.",
  start_url: "/christmas-live-around-the-world?utm_source=homescreen&utm_medium=app&utm_campaign=christmas-live",
  scope: "/",
  display: "standalone",
  orientation: "any",
  background_color: "#0b1530",
  theme_color: "#0b1530",
  icons: [
    { src: CLD + "w_192,h_192,c_pad,b_rgb:0b1530,f_png/" + ART, sizes: "192x192", type: "image/png", purpose: "any" },
    { src: CLD + "w_512,h_512,c_pad,b_rgb:0b1530,f_png/" + ART, sizes: "512x512", type: "image/png", purpose: "any" },
    { src: CLD + "w_512,h_512,c_pad,b_rgb:0b1530,f_png,bo_80px_solid_rgb:0b1530/" + ART, sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
});

// ---- the service worker served at /rtl-sw.js ----
const SW = `/* Rally Takes the Train: Christmas Live notifications (v2, 2026-12-04) */
var PAGE=${JSON.stringify(PAGE)},EVENTS=${JSON.stringify(EVENTS)},PUSH=${JSON.stringify(PUSH)};
var ICON=${JSON.stringify(ICON)},IMAGE=${JSON.stringify(IMAGE)},BADGE=${JSON.stringify(BADGE)};
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});

function sleeps(){var n=new Date(),x=new Date(n.getFullYear(),11,25);return Math.round((x-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)}
function names(a){return a.length>1?a.slice(0,-1).join(", ")+" and "+a[a.length-1]:a[0]}

async function build(){
  var title="Christmas Live: new videos today",body="New Christmas videos just arrived on Rally's globe. Hop on Rally's train.",url=PAGE,ch=null;
  try{
    var d=await (await fetch("https://rally-social.billowing-wave-c5de.workers.dev/api/globe",{cache:"no-store"})).json(),now=Date.now();
    var fresh=(d.cities||[]).filter(function(c){return c.city&&c.hub&&c.latest&&now-Date.parse(c.latest)<864e5})
      .sort(function(a,b){return Date.parse(b.latest)-Date.parse(a.latest)});
    var prev=[];try{ch=await caches.open("rtl-notify");var pr=await ch.match("/rtl-last");if(pr)prev=await pr.json()}catch(x){}
    var seen={},list=[];fresh.forEach(function(c){if(!seen[c.city]){seen[c.city]=1;list.push(c)}});
    var pick=list.filter(function(c){return prev.indexOf(c.city)<0}).slice(0,3);
    list.forEach(function(c){if(pick.length<3&&pick.indexOf(c)<0)pick.push(c)});
    if(pick.length){
      var n=pick.map(function(c){return c.city}),more=list.length-pick.length;
      title="New Christmas videos from "+names(n);
      body=(more>0?"Plus "+more+" more "+(more===1?"city":"cities")+" on Rally's globe today. ":"Fresh today on Rally's globe. ")+"Hop on Rally's train.";
      url+="&city="+encodeURIComponent(pick[0].hub);
      try{if(ch)await ch.put("/rtl-last",new Response(JSON.stringify(n)))}catch(x){}
    }
  }catch(x){}
  var s=sleeps();
  if(s===0)body="Merry Christmas! "+body;else if(s===1)body+=" Christmas is tomorrow.";else if(s>1&&s<=25)body+=" "+s+" sleeps until Christmas.";
  return {title:title,body:body,url:url};
}

self.addEventListener("push",function(e){e.waitUntil(build().then(function(m){
  return self.registration.showNotification(m.title,{
    body:m.body,icon:ICON,image:IMAGE,badge:BADGE,
    tag:"rtl-daily",renotify:true,requireInteraction:true,silent:false,
    vibrate:[90,60,90],timestamp:Date.now(),lang:"en",dir:"ltr",
    actions:[{action:"watch",title:"Watch now"},{action:"events",title:"Events near me"}],
    data:{url:m.url}
  });
}))});

self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var d=e.notification.data||{},url=e.action==="events"?EVENTS:(d.url||PAGE);
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){var c=list[i];
      if(c.url.indexOf(self.location.origin)===0&&"focus" in c){
        return c.focus().then(function(w){return w&&"navigate" in w?w.navigate(url).catch(function(){return self.clients.openWindow(url)}):self.clients.openWindow(url)});
      }}
    return self.clients.openWindow(url);
  }));
});

/* the browser can rotate a subscription; re-subscribe quietly so nobody is lost */
self.addEventListener("pushsubscriptionchange",function(e){
  var old=e.oldSubscription&&e.oldSubscription.endpoint;
  e.waitUntil(fetch(PUSH+"/key").then(function(r){return r.json()}).then(function(k){
    var b=atob((k.key+"===".slice((k.key.length+3)%4)).replace(/-/g,"+").replace(/_/g,"/")),a=new Uint8Array(b.length);
    for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
    return e.newSubscription||self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:a});
  }).then(function(sub){
    return fetch(PUSH+"/sub",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({endpoint:sub.endpoint,old:old,tzo:new Date().getTimezoneOffset(),lang:"en"})});
  }).catch(function(){}));
});
`;

const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const txt = (s) => new TextEncoder().encode(s);

async function keys(env) {
  const row = await env.DB.prepare("SELECT v FROM push_meta WHERE k='vapid'").first();
  if (row) { const j = JSON.parse(row.v); return { pub: j.pub, priv: await crypto.subtle.importKey("jwk", j.jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]) }; }
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const pub = b64u(await crypto.subtle.exportKey("raw", kp.publicKey)), jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
  await env.DB.prepare("INSERT OR IGNORE INTO push_meta (k, v) VALUES ('vapid', ?)").bind(JSON.stringify({ pub, jwk })).run();
  return keys(env);
}

async function send(env, k, endpoint) {
  const aud = new URL(endpoint).origin;
  const head = b64u(txt(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claim = b64u(txt(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "mailto:hello@rallytakesthetrain.com" })));
  const sig = b64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k.priv, txt(head + "." + claim)));
  // Urgency high: phones deliver it right away instead of holding it for battery saving.
  const r = await fetch(endpoint, { method: "POST", headers: { TTL: "43200", Urgency: "high", Topic: "rtl-daily", Authorization: "vapid t=" + head + "." + claim + "." + sig + ", k=" + k.pub } });
  if (r.status === 404 || r.status === 410) await env.DB.prepare("DELETE FROM push_subs WHERE endpoint=?").bind(endpoint).run();
  else if (!r.ok) await env.DB.prepare("UPDATE push_subs SET fails=fails+1 WHERE endpoint=?").bind(endpoint).run();
  return r.status;
}

function cors(req) {
  const o = req.headers.get("Origin") || "";
  return { "Access-Control-Allow-Origin": /^https:\/\/(www\.)?rallytakesthetrain\.com$/.test(o) ? o : SITE, "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" };
}
const json = (req, o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: Object.assign({ "Content-Type": "application/json" }, cors(req)) });
const okEndpoint = (e) => { try { const u = new URL(e); return u.protocol === "https:" && OK_HOSTS.test(u.hostname) && e.length < 1000; } catch (x) { return false; } };

export default {
  async fetch(req, env) {
    const url = new URL(req.url), p = url.pathname;
    if (p === "/rtl-sw.js") return new Response(SW, { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "max-age=300", "Service-Worker-Allowed": "/" } });
    if (p === "/rtl-manifest.webmanifest") return new Response(MANIFEST, { headers: { "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "max-age=3600", "Access-Control-Allow-Origin": "*" } });
    if (p === "/rtl-badge.png") return new Response(Uint8Array.from(atob(BADGE_PNG), (c) => c.charCodeAt(0)), { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable", "Access-Control-Allow-Origin": "*" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
    try {
      if (p === "/key") return json(req, { key: (await keys(env)).pub });
      if (p === "/stats") return json(req, await env.DB.prepare("SELECT COUNT(*) subscribers, COALESCE(SUM(sent),0) sent, SUM(CASE WHEN fails>=5 THEN 1 ELSE 0 END) failing, MAX(last_day) last_day FROM push_subs").first());
      if (req.method === "POST" && (p === "/sub" || p === "/unsub" || p === "/test")) {
        const b = await req.json(), e = String(b.endpoint || "");
        if (!okEndpoint(e)) return json(req, { error: "bad endpoint" }, 400);
        if (p === "/unsub") { await env.DB.prepare("DELETE FROM push_subs WHERE endpoint=?").bind(e).run(); return json(req, { ok: true }); }
        if (p === "/sub") {
          const tzo = Math.max(-840, Math.min(840, parseInt(b.tzo, 10) || 0));
          // a rotated subscription (pushsubscriptionchange) replaces the old row
          if (b.old && b.old !== e && okEndpoint(String(b.old))) await env.DB.prepare("DELETE FROM push_subs WHERE endpoint=?").bind(String(b.old)).run();
          await env.DB.prepare("INSERT INTO push_subs (endpoint, tzo, lang, created) VALUES (?, ?, ?, ?) ON CONFLICT(endpoint) DO UPDATE SET tzo=excluded.tzo, fails=0").bind(e, tzo, String(b.lang || "").slice(0, 5), new Date().toISOString()).run();
          return json(req, { ok: true });
        }
        const has = await env.DB.prepare("SELECT 1 x FROM push_subs WHERE endpoint=?").bind(e).first();
        if (!has) return json(req, { error: "not subscribed" }, 404);
        return json(req, { status: await send(env, await keys(env), e) });
      }
    } catch (err) { return json(req, { error: String(err && err.message || err) }, 500); }
    return new Response("rally-push", { status: 404 });
  },
  async scheduled(ev, env, ctx) {
    // tzo is JavaScript's getTimezoneOffset (minutes behind UTC). Local time = UTC - tzo.
    const now = Date.now();
    const rows = await env.DB.prepare("SELECT endpoint, tzo FROM push_subs WHERE fails < 5 ORDER BY last_day IS NOT NULL, last_day LIMIT 400").all();
    const due = [];
    for (const r of rows.results || []) {
      const loc = new Date(now - r.tzo * 60000), day = loc.toISOString().slice(0, 10);
      if (loc.getUTCHours() === 18 && day >= "2026-12-01" && day <= "2026-12-25") due.push({ e: r.endpoint, day });
    }
    if (!due.length) return;
    const k = await keys(env);
    let n = 0;
    for (const d of due) {
      if (n >= 40) break;   // stay inside the per-run request limit; the next run picks up the rest
      const row = await env.DB.prepare("UPDATE push_subs SET last_day=?, sent=sent+1 WHERE endpoint=? AND (last_day IS NULL OR last_day<>?) RETURNING endpoint").bind(d.day, d.e, d.day).first();
      if (!row) continue;
      n++;
      try { await send(env, k, d.e); } catch (x) {}
    }
  },
};
