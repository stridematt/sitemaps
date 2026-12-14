# copy a worker/src tree and time each step of buildWeekend: python3 instr.py <src> <dst>
import sys, shutil, re, os
src, dst = sys.argv[1], sys.argv[2]
if os.path.exists(dst): shutil.rmtree(dst)
shutil.copytree(src, dst)
p = os.path.join(dst, "index.js"); s = open(p).read()
a = s.index("async function buildWeekend("); b = s.index('__name(buildWeekend, "buildWeekend");')
B = s[a:b]
reps = [
 ("await mdCityHtml(base, request, ctx, env)", 'await __w("base mdCityHtml", () => mdCityHtml(base, request, ctx, env))'),
 ("await wkPoolOthers(PC.pool, request, ctx, env)", 'await __w("pool wkPoolOthers", () => wkPoolOthers(PC.pool, request, ctx, env))'),
 ("await getServices(ctx)", 'await __w("getServices", () => getServices(ctx))'),
 ("await mdGeo(h.html, base, ctx, env)", 'await __w("mdGeo", () => mdGeo(h.html, base, ctx, env))'),
 ("await mdForecast(ll[0], ll[1], ctx)", 'await __w("mdForecast", () => mdForecast(ll[0], ll[1], ctx))'),
 ("await wkData(base, env, L ? L.day : refToday(), ctx)", 'await __w("wkData", () => wkData(base, env, L ? L.day : refToday(), ctx))'),
 ("mdWeekendPage(h.html, base, sv, wx, xd, poolAll)", '__s("mdWeekendPage", () => mdWeekendPage(h.html, base, sv, wx, xd, poolAll))'),
 ("crumbTidy(redirectLinks(page))", '__s("redirectLinks+crumbTidy", () => crumbTidy(redirectLinks(page)))'),
 ("await getIndex(ctx)", 'await __w("getIndex", () => getIndex(ctx))'),
 ("livePage(page, ob + \"/this-weekend\", await getGlobe(ctx), null)", '__s("livePage", () => livePage(page, ob + "/this-weekend", __g, null))'),
 ("await spriteIcons(page)", 'await __w("spriteIcons", () => spriteIcons(page))'),
 ("await externalize(page, env.RTT_ASSETS)", 'await __w("externalize", () => externalize(page, env.RTT_ASSETS))'),
]
reps += [
 ("await wkPoolOthers(PC.pool, request, ctx, env, { stale: true })", 'await __w("pool wkPoolOthers", () => wkPoolOthers(PC.pool, request, ctx, env, { stale: true }))'),
 ("const r = day === d0 ? await xd0 :", 'const r = day === d0 ? await __w("wkData (wait)", () => xd0) :'),
 ("const wx = await wxP;", 'const wx = await __w("forecast (wait)", () => wxP);'),
]
for x, y in reps:
  if x not in B: print("skip", x[:50]); continue
  B = B.replace(x, y, 1)
B = B.replace("try { const ob = MOVES.from.get(base) || base;", 'try { const ob = MOVES.from.get(base) || base; const __g = await __w("getGlobe", () => getGlobe(ctx));', 1)
B = B.replace("try { const C = WK_CITY[base]; if (C && C.footer", 'try { const __t0 = performance.now(); const C = WK_CITY[base]; if (C && C.footer', 1)
B = B.replace('} } catch (e) { console.log("weekend region links"', '} __rec("region links", performance.now() - __t0); } catch (e) { console.log("weekend region links"', 1)
pre = '''var __T = globalThis.__WKT || (globalThis.__WKT = []);
function __rec(n, ms) { __T.push([n, ms]); }
async function __w(n, f) { const t = performance.now(); try { return await f(); } finally { __rec(n, performance.now() - t); } }
function __s(n, f) { const t = performance.now(); try { return f(); } finally { __rec(n, performance.now() - t); } }
'''
s = s[:a] + pre + B + s[b:]
h0 = s.index("async function healed0(")
H = s[h0:h0+6000]
H2 = H.replace("let origin = await originFetch(request);", 'let origin = await __w("  heal originFetch " + path, () => originFetch(request));', 1)
H2 = H2.replace("out = runHealer(kind, html, live, path, today, cardDb);", 'out = __s("  heal runHealer " + path, () => runHealer(kind, html, live, path, today, cardDb));', 1)
H2 = H2.replace("if (!inSlot) return healSlot(() => healed0(request, path, kind, live, ctx, env, true));", 'if (!inSlot) { const __q = performance.now(); return healSlot(() => { __rec("  heal slot wait " + path, performance.now() - __q); return healed0(request, path, kind, live, ctx, env, true); }); }', 1)
assert H2.count("__") >= 6
s = s[:h0] + H2 + s[h0+6000:]
s += "\nexport { mdCityHtml, healed" + ("" if "export { serveWeekend, buildWeekend" in s else ", buildWeekend, serveWeekend") + " };\n"
open(p, "w").write(s)
print("ok", dst)
