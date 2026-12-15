// Dec 14 2026 (Matt: "fix the black friday pages and if they exist 301 redirect to the correct decoration page"):
// the 26 Black Friday and Cyber Week guides under /gift-guides/ (live and in the sitemap, built for Nov 28) go to the
// Christmas page that covers the same thing. Ages go to their Christmas age guide, toddler deals to the 2 year old
// guide, the decoration deals to the decorations hub, the rest (brands and toy kinds with no age) to the kids gift hub.
const AGES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const HUB = "/best-christmas-gifts-for-kids";
export const BF_REDIRECTS = {
  "/gift-guides/best-cyber-week-christmas-decoration-deals": "/gift-guides/best-christmas-decorations",
  "/gift-guides/best-black-friday-gifts-for-kids": HUB,
  "/gift-guides/best-black-friday-toddler-toy-deals": "/gift-guides/best-christmas-gifts-for-2-year-olds",
};
for (const a of AGES) BF_REDIRECTS[`/gift-guides/best-black-friday-gifts-for-${a}-year-olds`] = `/gift-guides/best-christmas-gifts-for-${a}-year-olds`;
for (const s of ["educational-toy-deals", "bluey-and-paw-patrol-toy-deals", "marvel-and-star-wars-toy-deals", "melissa-and-doug-deals",
  "stocking-stuffer-deals-for-kids", "furby-and-plush-deals", "arts-and-crafts-deals-for-kids", "stem-toy-deals", "disney-toy-deals",
  "barbie-and-doll-deals", "magnetic-tile-deals", "board-game-deals-for-kids", "lego-deals-for-kids"]) BF_REDIRECTS[`/gift-guides/best-black-friday-${s}`] = HUB;
