/* What is out and what is next in the Harry Potter series: used by the article (hp-post.js) and the pop-up (passpop.js). */
// Episode 3 is Sunday Jan 3 2027 at 8 PM Eastern, then one a week to episode 8 on Feb 7. Runs in the browser as well (toString): nothing
// from outside, plain old syntax, and no function inside it: Cloudflare's build wraps inner functions in a helper (__name) that a browser
// does not have, which stopped the whole script on Dec 26 2026 (no hbo_max_click from the hero).
export function hpWeek(now) {
  var first = Date.UTC(2027, 0, 4, 1), week = 6048e5, days = ["January 3", "January 10", "January 17", "January 24", "January 31", "February 7"], i = 0;
  while (i < 6 && now >= first + i * week) i++;
  // a month bought from Jan 8 on still runs on Feb 7
  var cost = now < Date.UTC(2027, 0, 8, 8) ? "Two months of Basic with Ads, $21.98 before taxes, takes you through the February 7 finale." : "One month of Basic with Ads, $10.99 before taxes, now covers all eight episodes.";
  if (i === 6) return { cost: cost, next: 9, line: "All 8 episodes are streaming now.", btn: "Watch All 8 Episodes Now", count: "\u2726 All 8 episodes now on HBO Max \u2726" };
  var out = i ? "1 to " + (i + 2) : "1 and 2", fin = i === 5, m = Math.max(1, Math.ceil((first + i * week - now) / 6e4)), D = Math.floor(m / 1440), H = Math.floor(m % 1440 / 60), M = m % 60;
  var hrs = H + (H === 1 ? " hour" : " hours");
  return { cost: cost, next: i + 3, line: "Episodes " + out + " are streaming now. Episode " + (i + 3) + (fin ? ", the finale," : "") + " arrives Sunday, " + days[i] + ".", btn: "Watch Episodes " + out + " Now",
    count: "\u2726 " + (fin ? "Finale" : "Episode " + (i + 3)) + " in " + (D ? D + (D === 1 ? " day, " : " days, ") + hrs : hrs + ", " + M + " min") + " \u2726" };
}
