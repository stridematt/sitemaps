/* Christmas Live: a city link opens on the globe, not at the top of the page (Dec 18 2026).

   Matt: "when someone goes to a share link like .../christmas-live-around-the-world?city=beverly-hills-ca i want them
   to be transproted right into the experience v.s the page scrolling down".

   What a city link did (timed on the live page at phone size): the page opened at the top on the intro, sat there for
   about four seconds while the globe loaded, then scrolled itself 308px down to the globe, and only then did the globe
   turn to the city, dive in and open its first video.

   Now, for a visit that arrives with ?city=<hub>, the intro above the globe and the ad slot under it are left out
   from the very first paint, so the globe is the first thing under the site header and the page has nowhere to scroll:
   it stayed at 0 for the whole arrival in the same test. The globe's own arrival (turning to the city, the dive, the
   first video) is unchanged and simply starts in view.

   - It is decided before anything is drawn: a one-line script as the first thing in <head> puts rtt-deep on <html>.
     Without script nothing changes.
   - Only the intro (#rlg-top), the search bar under it (#rlg-find) and the slot above the globe (#rtt-live-ad1) are left out, and only for that
     page view. Everything below the globe is as usual, and the same page without ?city= is untouched.
   - Search engines: a city link's canonical is the plain page, which keeps its intro and its h1.
   - Also applies to the "watch live from this city" links on city guides (src/livelink.js liveUrl), which use ?city=.
   The globe's own code (rally-social's embed.js) is not changed. */
export const LD_HEAD = '<script data-cfasync="false" id="rtt-ld-js">try{if(/[?&]city=[a-z0-9-]{2,60}(&|$)/i.test(location.search))document.documentElement.classList.add("rtt-deep")}catch(e){}</script>'
  + '<style id="rtt-ld-css">html.rtt-deep #rlg-top,html.rtt-deep #rlg-find,html.rtt-deep #rtt-live-ad1{display:none!important}</style>';

export function liveDeep(html) {
  const out = String(html);
  if (out.includes('id="rtt-ld-js"')) return out;
  const m = /<head\b[^>]*>/i.exec(out);
  return m ? out.slice(0, m.index + m[0].length) + LD_HEAD + out.slice(m.index + m[0].length) : out;
}
