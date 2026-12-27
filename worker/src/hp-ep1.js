/* Dec 26 2026. Episode 1 with a five-year-old, from Kelsey's own notes (Matt sent them): the minute marks, what Holden said and what they
   told him are hers. Checked against TVLine's and harrypotter.com's recaps: it is the zoo (her notes say aquarium), Hagrid's umbrella drives
   the boat, the Tube ride, no Hogwarts Express in episode 1. Left out: Halloween in Europe (the scene is trick-or-treating in England) and
   Hagrid giving the invisibility cloak (Dumbledore does). Used by hp-post.js. */
const S = [
  ["skip", "Start to 3:30", "Skip it", "Voldemort comes for Harry\u2019s parents on Halloween night. A dark hooded figure appears while kids are trick-or-treating, and each flash of light is one of Harry\u2019s parents dying. Way too scary for a five-year-old."],
  ["skip", "15:50 to 17:00", "Skip it", "Bullies corner Harry in the school bathroom and threaten to dunk his head in the toilet."],
  ["", "18:00", "Sit close", "Aunt Petunia threatens Harry and points scissors at him."],
  ["skip", "26:00", "Skip 10 seconds", "Uncle Vernon throws Harry into the cupboard under the stairs. It is violent, and it looks like a jail cell."],
  ["", "44:00", "Sit close", "Loud banging on the door. Tell them it is Hagrid, one of the good guys, coming to get Harry."],
  ["", "49:00", "Be ready", "Petunia calls Harry a freak. Holden asked what that means. We said it is a mean word, and we do not call people that."],
];
const QA = [
  ["What is a Muggle?", "A person who does not have magic. Around 30:00 you meet Hermione, whose parents are both Muggles, so it is a good time to talk about it."],
  ["Why is Hagrid crying?", "He loves baby Harry, and it is hard to say goodbye."],
  ["Why is Aunt Petunia so mean to Harry?", "Sometimes people are mean when someone is different, and they do not know the magic you have inside. In our family, we do not treat people badly because they are different."],
  ["Why does Harry sleep under the stairs?", "He was left with people who do not take good care of him. Soon the other wizards are going to come and get him."],
  ["Why is Harry crying?", "They were mean to him, and he misses his parents."],
  ["Why won\u2019t they let him have the letter?", "This one was Holden\u2019s. They do not want Harry to find out he is a wizard, because they are afraid he will become a powerful one. People are often mean when they are afraid."],
];
export const EP1_CSS = `.hp-skips{list-style:none!important;margin:16px 0 10px!important;padding:0!important}.rhp .hp-skips li{margin:0 0 10px;padding:13px 16px;border:1.5px solid #e2cf9e;border-left:6px solid #c9a24a;border-radius:12px;background:#fffaf0;font-size:17px;line-height:1.5}.rhp .hp-skips li.skip{border-left-color:#9b1b2a}.hp-skips li::before{content:none!important}.rhp .hp-skips b{font:700 17.5px/1.3 Poppins,sans-serif;color:#6e0f1c}.hp-skips i{display:inline-block;margin-left:10px;padding:3px 11px;border-radius:99px;background:#f3e3b8;color:#4a3608;font:600 13px/1.35 Poppins,sans-serif;vertical-align:2px}.hp-skips .skip i{background:#6e0f1c;color:#fff}.hp-skips span{display:block;margin-top:5px}.hp-asks{margin:14px 0 20px}`;
export const ep1 = (btn) => `<h2 id="episode-1">Harry Potter episode 1 with a five-year-old: what to skip</h2>
<p>We watched episode 1, \u201cThe Boy Who Lived,\u201d with Holden, who is five. <strong>Our take: it is OK for a five-year-old if you skip three parts, about five minutes in all.</strong> The opening is the big one. After that you get a very cute cat, a talking snake and a birthday cake. Want the easy way in? Start at 50:00 and go straight on to <a href="#episode-2">episode 2</a>.</p>
<p>It feels different from the movies, with so many details they never had time for. (Also, Voldemort could use a manicure. Those nails.) Spoilers for episode 1 ahead.</p>
<h3 id="episode-1-skips">Episode 1 scary parts, minute by minute</h3>
<ul class="hp-skips">${S.map(([c, t, d, x]) => `<li${c ? ` class="${c}"` : ""}><b>${t}</b><i>${d}</i><span>${x}</span></li>`).join("")}</ul>
<p>These are the times on our TV, so yours may be a few seconds off. While Dumbledore and Professor McGonagall talk on the dark street, they are talking about Harry\u2019s parents being killed, but a five-year-old is not likely to follow it.</p>
<h3>Questions your kids may ask, and what we say</h3>
<div class="rhp-faq hp-asks">${QA.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
<h3>The parts kids will love</h3>
<ul><li><strong>The cat.</strong> She is Professor McGonagall, and she is very cute.</li><li><strong>Dumbledore and the street lights.</strong> He uses magic to take the light right out of them.</li><li><strong>11:15, baby Harry.</strong> Hagrid brings him to Dumbledore and McGonagall. Oh, what a cute baby.</li><li><strong>19:30, Harry\u2019s hair grows back.</strong> A great moment to explain that Harry is magic.</li><li><strong>The zoo.</strong> Holden loved the penguins and the giraffes. Then came the snake: \u201cOh my gosh, the snake talks!\u201d And when it thanked Harry: \u201cHe is a nice snake!\u201d</li><li><strong>45:00, the birthday cake.</strong> Hagrid brings Harry one of his own.</li><li><strong>50:00, the boat.</strong> Hagrid uses his umbrella as the engine. Incredible for a child\u2019s imagination.</li><li><strong>55:45, everyone knows Harry\u2019s name.</strong> Harry walks into the pub with Hagrid and finds out he is an amazing wizard.</li></ul>
<h3>Is the Hogwarts Express in episode 1?</h3>
<p>No. It first appears in <a href="#episode-2-train">episode 2, at 20:19</a>. In episode 1, train kids do get a ride on the Tube in London with Harry and Hagrid, and we enjoyed that one.</p>
<h3>The lesson for a five-year-old</h3>
<p>The Dursleys show kids what not to do. The Weasleys, especially Ron\u2019s mom, show what good parents look like, and seeing both in one episode makes it easy to talk about. What we want Holden to remember: it is not OK to be mean to people, and if someone is ever mean to you, they may just be jealous of your magic.</p>
<p>Every child is different, and Common Sense Media says 8 and up, so watch it yourself first if you can.</p>
${btn}
`;
