/* Dec 14 2026 (build CPU): fixed wording swapped on a whole page in one pass.

   swapEach(html, pairs) is the same as
     for (const [a] of pairs) if (html.split(a).length !== 2) return html;   // each old text is on the page exactly once
     for (const [a, b] of pairs) html = html.replace(a, () => b);
   but finds each old text with indexOf (stopping at the first one that is missing or doubled) and builds the new page
   once, instead of one split and one copy of the 2 to 3 MB page per pair. It falls back to the loop above whenever the
   two could differ: old texts that overlap on the page, or a new text that holds a later pair's old text. */
const SAFE = new WeakMap();
function safePairs(pairs) {
  let s = SAFE.get(pairs);
  if (s === undefined) { s = pairs.every(([, b], j) => pairs.every(([a], k) => k <= j || !String(b).includes(a))); SAFE.set(pairs, s); }
  return s;
}
export function swapEach(html, pairs) {
  const at = [];
  for (let i = 0; i < pairs.length; i++) {
    const a = pairs[i][0], p = html.indexOf(a);
    if (p < 0 || html.indexOf(a, p + a.length) >= 0) return html;
    at.push([p, i]);
  }
  at.sort((x, y) => x[0] - y[0]);
  let ok = safePairs(pairs);
  for (let k = 1; ok && k < at.length; k++) if (at[k][0] < at[k - 1][0] + pairs[at[k - 1][1]][0].length) ok = false;
  if (!ok) { let out = html; for (const [a, b] of pairs) out = out.replace(a, () => b); return out; }
  let out = "", last = 0;
  for (const [p, i] of at) { out += html.slice(last, p) + pairs[i][1]; last = p + pairs[i][0].length; }
  return out + html.slice(last);
}

/* anyOf(list): one pattern that matches wherever any of the list's patterns or plain texts would. A page it does not
   match holds none of them, so a chain of replaces over that list would leave the page as it is: the chain is skipped
   after one pass over the page instead of one pass per entry. Where it matches, the chain runs exactly as before. */
const ANY = new WeakMap();
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function anyOf(list) {
  let re = ANY.get(list);
  if (!re) {
    // only patterns that mean the same inside a bigger pattern: flags g and i at most, the same i on every pattern
    // (plain texts may be checked ignoring case: that only finds more), and no back references or named groups
    const res = list.filter((x) => x instanceof RegExp), ci = res.length > 0 && res[0].flags.includes("i");
    for (const x of res) if (/[^gi]/.test(x.flags) || x.flags.includes("i") !== ci || /\\[1-9]|\\k<|\(\?</.test(x.source.replace(/\(\?<[=!]/g, ""))) throw new Error("anyOf: unsupported pattern " + x);
    re = new RegExp(list.map((x) => "(?:" + (x instanceof RegExp ? x.source : escRe(String(x))) + ")").join("|"), ci ? "i" : "");
    ANY.set(list, re);
  }
  return re;
}
