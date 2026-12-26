/* Dec 26 2026 (Matt: "remove the free trial claim and send to the series page"). The Harry Potter article is a Squarespace post; this
   corrects it as it is served:
   - every HBO Max link opens the series' own page on Prime Video (PASSPOP_HBO in passpop.js) instead of HBO's general page
   - the article's click script knows the new address, so hbo_max_click (the Google Ads conversion) still fires
   - no free trial anywhere: under the buttons, in the steps, in the FAQ and in the FAQ structured data
   Changes nothing once the post itself is edited to match. Off switch: HP_POST_ON. test/hppost.test.mjs */
import { PASSPOP_HBO, PASSPOP_POST } from "./passpop.js";
export const HP_POST_ON = true;
const Q = "Is there a free trial of HBO Max on Prime Video\\?";
const SWAPS = [
  [/https:\/\/www\.amazon\.com\/gp\/video\/channel\/b828553f-5962-4bdb-a807-5e962b9c4cf4\?tag=rallytakesthe-20/g, PASSPOP_HBO],
  ["video\\/(channel|storefront)/", "video\\/(channel|storefront|detail)/"],
  [/Free trial for new subscribers right now; offers come and go\. /g, ""],
  [/Prime Video is offering a free HBO Max trial for new subscribers right now; offers come and go\. /g, ""],
  [/ Right now, Prime Video is also offering a free trial of HBO Max\. These trials come and go, so check the current offer on the page before you sign up\./g, ""],
  [/Open the HBO Max page on (<a [^>]*data-aff="steps"[^>]*>)Prime Video Channels<\/a>/, "Open the $1Harry Potter series page on Prime Video</a>"],
  [new RegExp("<details[^>]*>\\s*<summary[^>]*>" + Q + "</summary>(?:(?!</details>)[\\s\\S])*</details>", "g"), ""],
  [new RegExp('\\{"@type":"Question","name":"' + Q + '","acceptedAnswer":\\{"@type":"Answer","text":"[^"]*"\\}\\},?', "g"), ""],
];
export function hpPost(html, path) {
  if (!HP_POST_ON || !html || path !== PASSPOP_POST) return html;
  return SWAPS.reduce((h, [a, b]) => h.replace(a, b), html);
}
