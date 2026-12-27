/* Dec 26 2026. Episode 2 with a five-year-old, from Kelsey's notes and Matt's answers: the times, Holden's words, the kindergarten link and
   "start episode 1 at 50:00" are theirs. Checked against harrypotter.com's and TVLine's recaps. The bridge at 26:30 is the Glenfinnan Viaduct (Matt). What they told Holden about Snape is kept to "not what he looks like", so it does not give away the later books.
   Waterloo is Time Out's (Dec 2026); other reports had crews at King's Cross. Used by hp-post.js; styles are hp-ep1.js's. */
const T = [
  ["20:19", "The train", "\u201cA train! A train!\u201d Holden said. There is steam all around Harry as he boards the luggage car, right before he meets the Weasley brothers."],
  ["", "The seats", "In the movies the kids sit in closed compartments. Here part of the train is open, with blue velvet seats and tables in between. The cloth is absolutely beautiful. Once the train is going, they seem to have their own closed areas too."],
  ["", "The windows", "Kids talk out of the windows, gossiping about Harry Potter, while Harry stands quietly outside, not sure what happens next."],
  ["", "The snacks", "Harry and Ron share a huge pile of sweets. Holden wanted to try all of them too. When we told him about the chocolate frogs, he was very interested in getting some. You can get <a href=\"https://www.amazon.com/dp/B00600N5UQ?tag=rallytakesthe-20\" target=\"_blank\" rel=\"sponsored noopener\" data-ke-skip data-no-rbo data-aff=\"gift_chocolate_frog\">a real chocolate frog with a wizard card</a> (affiliate link)."],
  ["26:30", "The bridge", "The train crosses the Glenfinnan Viaduct in the Scottish Highlands, the same famous bridge as in the movies. It is real, and there is a secret hidden on that railway line. <a href=\"#glenfinnan-viaduct\">Read the story of the bridge</a>."],
  ["42:20", "Hogwarts", "The Hogwarts Express arrives."],
];
const QA = [
  ["Why is steam coming out from under the train?", "This one was Holden\u2019s. It is a steam engine. Hot steam pushes the parts that turn the wheels, and some of it is let out down low, so you see it by the wheels."],
  ["Did Harry get the mean teacher?", "Also Holden\u2019s. Harry has Professor Snape for Potions, and Snape does give him quite a stare. It made Holden curious, not scared. We told him that Snape is not what he looks like. The head of Harry\u2019s house is Professor McGonagall, the cute cat from episode 1."],
  ["Why does Harry keep missing with the wands?", "The wand chooses the wizard. He has to keep trying until one picks him."],
  ["What do they ride at the wizard bank?", "A little cart on rails, like a mine cart. On the way down you can spot a real London Underground train whizzing past."],
  ["What station does Harry leave from?", "King\u2019s Cross in London, in the story. Time Out reports that the outside of it was filmed at Waterloo, another London station."],
];
export const EP2_CSS = `.hp-start{margin:16px 0;padding:15px 18px;border:2px solid #c9a24a;border-radius:14px;background:#fbf0d8}.rhp .hp-start p{margin:0;font-size:17.5px;line-height:1.5}.hp-start b{display:block;margin:0 0 3px;font:700 18px/1.3 Poppins,sans-serif;color:#6e0f1c}.rhp .hp-skips.hp-train b{margin-right:8px}.rhp .hp-skips.hp-train i{margin-left:0}`;
export const start = `<div class="hp-start"><p><b>Where we would start with a five-year-old</b>Play episode 1 from <strong>50:00</strong>, when Hagrid turns his umbrella into a boat engine. Then watch all of episode 2. You miss the scary parts, and it is the perfect introduction to the magic.</p></div>`;
export const ep2 = (btn) => `<h2 id="episode-2">Harry Potter episode 2 with a five-year-old: no skips needed</h2>
<p><strong>Episode 2, \u201cThe Sorting Hat,\u201d is totally fine for a five-year-old.</strong> Nothing in it scared Holden. In fact, it is the perfect introduction to the magic of the world of Harry Potter. If we did it over, we would play the end of episode 1 from 50:00 and then all of episode 2.</p>
<p>If your child scares easily, there is a burst of dragon fire under the bank, a hooded figure at the bank after dark, and some spooky visions while Harry wears the Sorting Hat. Spoilers for episode 2 ahead.</p>
<h3>It is a lot like starting kindergarten</h3>
<p>Holden just started kindergarten, and you could hear it in his questions. What class did Harry get into? What house is he going to get? Did he get the mean teacher? Harry was doing what Holden had just done: walking into a big new school and waiting to find out where he belongs. If your child just started school, this is a great one to watch together.</p>
<h3>\u201cI am a Hufflepuff\u201d</h3>
<p>Holden was most interested in the Sorting Hat. He kept asking which house we thought Harry would get, and the suspense was just as big in our living room. Then the hat said Gryffindor. \u201cWhy not Hufflepuff?\u201d Holden said. He got sorted into Hufflepuff himself. \u201cI am a Hufflepuff.\u201d</p>
<h3 id="episode-2-train">When does the Hogwarts Express appear?</h3>
<p>At 20:19 in episode 2. Here is what train kids should watch for.</p>
<ul class="hp-skips hp-train">${T.map(([t, n, x]) => `<li>${t ? `<b>${t}</b>` : ""}<i>${n}</i><span>${x}</span></li>`).join("")}</ul>
<p>The engine is real too. <a href="#wightwick-hall">Read how it was saved from a scrapyard</a>.</p>
<h3>Questions your kids may ask in episode 2</h3>
<div class="rhp-faq hp-asks">${QA.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
<h3>More parts kids will love</h3>
<ul><li><strong>Baby Hedwig.</strong> \u201cOh my gosh, a baby Hedwig!\u201d Holden said, holding his own Hedwig stuffie. He also thought it was very cool when she learned to fly around the house.</li><li><strong>2:10, the key.</strong> Holden got <a href="https://www.amazon.com/dp/B0DJ93KDQ6?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="gift_magic_kit">this Klever Kits magic set</a> (affiliate link) for Christmas, and it came with a key just like this one. If your kid loves magic, it is a great way to connect with the show. The maker says ages 6 and up, so plan to help a five-year-old.</li><li><strong>The moving staircases.</strong> Holden was entranced by them.</li></ul>
${btn}
`;
