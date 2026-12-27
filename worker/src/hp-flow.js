/* Dec 26 2026. Matt: "make the flow of the blog perfect for reading, it seems a little clunky, specifically the other movies section". The
   order now: the quick answer, the menu, how to watch (steps, plans, schedule, the 8 movies), the family (their story, the parents' guide with
   the trailer, episode 1, episode 2, the book for kids who are not ready), the real train, gifts, watch party, FAQ. Every ad slot of the post
   stays. If the post's own parts are not where they were, nothing moves. Used by hp-post.js. */
const NAV = [["how-to-watch", "How to watch"], ["parents-guide", "OK for kids?"], ["hp-plans", "Plans and prices"], ["episode-schedule", "Schedule"], ["harry-potter-movies", "The 8 movies"], ["episode-1", "Episode 1 guide"], ["episode-2", "Episode 2 guide"], ["true-story", "The real train"], ["hogwarts-express-gifts", "Gifts"], ["faq", "FAQ"]];
const FILMS = [["Sorcerer\u2019s Stone", "2001", "PG"], ["Chamber of Secrets", "2002", "PG"], ["Prisoner of Azkaban", "2004", "PG"], ["Goblet of Fire", "2005", "PG-13"], ["Order of the Phoenix", "2007", "PG-13"], ["Half-Blood Prince", "2009", "PG"], ["Deathly Hallows Part 1", "2010", "PG-13"], ["Deathly Hallows Part 2", "2011", "PG-13"]];
export const FLOW_CSS = `.rhp nav.rhp-jump.hp-nav{margin:20px 0 6px}.hp-films{list-style:none!important;counter-reset:f;display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0!important;padding:0!important}.rhp ol.hp-films li{counter-increment:f;position:relative;margin:0!important;padding:12px 12px 12px 42px!important;border:1px solid #eadcb8;border-radius:12px;background:#fffaf0;font-size:16px!important;line-height:1.3!important;list-style:none!important}.hp-films li::before{content:counter(f)!important;position:absolute!important;left:12px;top:12px;width:22px;height:22px;border-radius:50%;background:#6e0f1c;color:#fbeed0;font:600 12.5px/22px Poppins,sans-serif;text-align:center}.hp-films em{display:block;font-style:normal;font-weight:700;color:#6e0f1c}.hp-films span{display:block;margin-top:2px;font-size:14px;color:#6b5a3a}
@media (max-width:767px){.hp-films{grid-template-columns:1fr 1fr;gap:8px}.rhp ol.hp-films li{padding:11px 8px 11px 38px!important;font-size:15.5px!important}.hp-films li::before{left:9px}}
@media (max-width:640px){.rhp nav.rhp-jump.hp-nav{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;justify-content:flex-start;margin:14px -4px 4px;padding:4px 4px 10px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.hp-nav::-webkit-scrollbar{display:none}.rhp nav.hp-nav>span{display:none!important}.rhp nav.hp-nav a{flex:none;white-space:nowrap;margin:0!important}}`;
export const nav = `<nav class="rhp-jump hp-nav" aria-label="On this page"><span>On this page</span>${NAV.map(([i, t]) => `<a href="#${i}">${t}</a>`).join("")}</nav>\n`;
export const movies = (link, btn) => `<h2 id="harry-potter-movies">Where to watch all 8 Harry Potter movies</h2>
<p><strong>The same place.</strong> One ${link}HBO Max subscription through Prime Video</a> covers the new series and every movie. Since December 1, 2026, HBO Max is the only service streaming all eight in the US, plus the three Fantastic Beasts films.</p>
<p>Waiting for the next episode? Start with the first movie. It tells the same story as this season.</p>
<ol class="hp-films">${FILMS.map(([t, y, r]) => `<li><em>${t}</em><span>${y} \u00b7 Rated ${r}</span></li>`).join("")}</ol>
<p>Train fans: the bridge from episode 2 is in <em>Chamber of Secrets</em> and <em>Prisoner of Azkaban</em> too. <a href="#glenfinnan-viaduct">See its story</a>.</p>
${btn}
`;
// parts: { plans, movies, kids, ep1, ep2 }, ready to print
export function arrange(h, parts) {
  if (h.includes('id="parents-guide"')) return h;
  const at = ['<div class="rhp-video">', '<nav class="rhp-jump"', '<h2 id="our-story"', '<h2 id="how-to-watch"', "<h3>Premiere time where you live</h3>", '<h3 id="watch-party"', '<h3 id="episode-schedule"', '<h2 id="harry-potter-movies"', '<h2 id="see-you"'].map((s) => h.indexOf(s));
  if (at.some((v, i) => v < 0 || (i && v <= at[i - 1]))) return h;
  const [video, menu, story, how, prem, party, sched, films, end] = at;
  let train = h.indexOf('<h2 id="true-story"', story); if (train < 0 || train > how) train = how;
  // the family story stops before the book; the book follows the episode guides
  const s = h.slice(story, train), duo = s.indexOf('<div class="rhp-duo">'), ad = duo < 0 ? -1 : s.lastIndexOf("<aside", duo), cut = duo < 0 ? s.length : ad >= 0 && !/<(p|h\d|ul|ol)\b/.test(s.slice(ad, duo)) ? ad : duo;
  const book = duo < 0 ? "" : s.slice(cut, duo) + '<h3 id="not-ready">Not ready to watch yet? Start with this book</h3>\n' + s.slice(duo);
  // an ad slot that stood in the movies part stays with it
  const ads = (h.slice(films, end).match(/<aside class="rtt-ad[\s\S]*?<\/aside>/g) || []).join("");
  return h.slice(0, video) + nav + h.slice(how, prem) + parts.plans + h.slice(sched, films) + parts.movies + ads + s.slice(0, cut) + parts.kids + h.slice(video, menu) + parts.ep1 + parts.ep2 + book + h.slice(train, how) + h.slice(party, sched) + h.slice(end);
}
