/* Dec 23 2026, 11:35 PM (Matt: "remove the live on Christmas Eve and embed Rally is Live helping Santa deliver presents to
   the children of the world", with a button for each language's stream; "very easy to navigate and user friendly"):
   the Merry Christmas languages hub and every /merry-christmas/<language>.

   - The "Live on Christmas Eve" row the hero's script adds is gone (and the room the hub kept for it).
   - Right under the hero: the live video, with a button for each of the six streams. A tap plays that stream in the page.
     Computers show the buttons beside the video, phones two a row under it. The top ad follows it.
   - Spanish, French, German, Portuguese and Japanese pages start on their own language, everything else on English.
   - The hub's hero gets a Watch Rally live button that goes to the video and plays it.
   - The player is a picture until it is tapped (as in passpop.js), so the page is as fast as before. Every button is a
     real YouTube link, so they work without script too.
   - The box leaves by itself at LIVE_END, when Christmas Day is over in Hawaii. The row stays gone.
   A stream restarted on YouTube gets a new address: change its id in STREAMS (and PASSPOP_VIDEO for the English one).
   Off switch: LIVE_ON. test/langlive.test.mjs    GA4: mc_live {language, place, page} */
export const LIVE_ON = true;
export const LIVE_END = Date.UTC(2026, 11, 26, 10);
export const STREAMS = [["english", "English", "vcYo67UEvMc"], ["spanish", "Spanish", "xjeJCwVCr3A"], ["french", "French", "b63o9AQzu-A"], ["german", "German", "sArJD6OyT5I"], ["portuguese", "Portuguese", "RK1wi1iG-TA"], ["japanese", "Japanese", "6T8seU8dXK0"]];
const HUB = "/merry-christmas-in-different-languages";
const PAGE = /^\/merry-christmas\/([a-z0-9-]+)$/;
const watch = (id) => "https://www.youtube.com/watch?v=" + id;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600L19 12z" fill="currentColor"/></svg>';

// the row, for both pages: never drawn, and no room kept for it
export const ROW_CSS = '<style id="rtt-lv-row">section.mc-hero .xn-live{display:none!important}#rtt-mc-hub.rtt-post .mc-hero.mc-hero::after{content:none!important;display:none!important}</style>';
const L = "#rtt-lv#rtt-lv";
export const LIVE_CSS = `<style id="rtt-lv-css">
${L}{box-sizing:border-box;margin:0 0 26px;padding:20px;border-radius:26px;background:#13224a;color:#fff;container-type:inline-size;scroll-margin-top:90px}
${L} *{box-sizing:border-box}
${L} h2{display:block;margin:0 0 14px!important;padding:0!important;border:0!important;font-size:clamp(22px,3.200vw,31px)!important;line-height:1.2!important;color:#fff!important;text-wrap:balance}
${L} h2 span{display:inline-flex;align-items:center;gap:7px;margin-right:10px;padding:5px 11px;border-radius:8px;background:#c8102e;color:#fff;font:800 14px/1 Nunito,system-ui,sans-serif;letter-spacing:.08em;vertical-align:.28em}
${L} h2 span::before{content:"";width:8px;height:8px;border-radius:50%;background:#fff}
${L} .lv-v{position:relative;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#0a122c}
${L} .lv-v :is(img,iframe){position:absolute;inset:0;display:block;width:100%!important;height:100%!important;max-width:none;margin:0!important;border:0;object-fit:cover}
${L} .lv-p{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:flex-end;padding:14px;text-decoration:none!important}
${L} .lv-p b{position:relative;display:flex;align-items:center;gap:6px;min-height:60px;padding:0 26px 0 18px;border-radius:999px;background:#ffc857;color:#13224a;font:800 20px/1.1 Nunito,system-ui,sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.5)}
${L} .lv-p svg{width:32px;height:32px}
${L} .lv-p:hover b{background:#ffd98a}
${L} .lv-b{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
${L} .lv-b a{display:flex;align-items:center;gap:8px;min-height:58px;padding:6px 12px 6px 9px;border-radius:16px;border:2px solid rgba(255,255,255,.35);color:#fff!important;font-weight:800;font-size:18px;line-height:1.15;text-decoration:none!important}
${L} .lv-b a svg{flex:none;width:26px;height:26px;color:#ffc857}
${L} .lv-b a small{display:block;margin:0;font-size:14px;line-height:1.2;font-weight:700;color:#dfe6fb}
${L} .lv-b a:hover{border-color:#ffc857}
${L} .lv-b a[aria-current]{background:#ffc857;border-color:#ffc857;color:#13224a!important}
${L} .lv-b a[aria-current] :is(small,svg){color:#13224a}
${L} .lv-o{display:flex;flex-wrap:wrap;align-items:center;gap:0 18px;margin:8px 0 0!important;font-size:16px!important;line-height:1.4!important;color:#dfe6fb!important}
${L} .lv-o a{display:inline-flex;align-items:center;min-height:44px;color:#ffd88a!important;font-weight:800;text-decoration:underline!important;text-underline-offset:3px}
${L} a:focus-visible{outline:3px solid #ee7b6c;outline-offset:2px}
@container (max-width:519px){${L} .lv-b{gap:8px}${L} .lv-b a{justify-content:center;padding:6px 2px;text-align:center;font-size:clamp(15px,4.900cqw,17px)}${L} .lv-b a svg{display:none}${L} .lv-b a small{font-size:13px}${L} .lv-p{padding:9px}${L} .lv-p b{min-height:50px;padding:0 18px 0 11px;font-size:18px;gap:4px}${L} .lv-p svg{width:28px;height:28px}${L} .lv-o{justify-content:space-between;gap:0 10px;margin-top:4px!important}}
@container (min-width:860px){${L} .lv-g{display:grid;grid-template-columns:minmax(0,1fr) 216px;gap:16px}${L} .lv-b{grid-template-columns:minmax(0,1fr);grid-auto-rows:1fr;margin:0}}
@media (max-width:767px){${L}{padding:16px 14px 8px;margin:0 0 22px;border-radius:22px}}
#rtt-mc-hub .mc-hero .lv-w2{display:none}
@media (max-width:767px){#rtt-mc-hub .mc-hero .lv-w1{display:none}#rtt-mc-hub .mc-hero .lv-w2{display:inline}#rtt-mc-hub.rtt-post .mc-hero .mc-btns:has(.lv-go){display:flex!important;flex-wrap:nowrap!important;gap:8px!important}#rtt-mc-hub.rtt-post .mc-hero .mc-btns .mc-btn:is(.lv-go,.lv-t){display:inline-flex!important;flex:1 1 0;min-width:0;min-height:52px!important;box-sizing:border-box;align-items:center;justify-content:center;padding:0 6px!important;font-size:16px!important;white-space:nowrap}}
</style>`;

// straight after the box, so a copy of the page kept past LIVE_END drops the box before it is drawn
export const LIVE_JS = `<script data-cfasync="false" id="rtt-lv-js">(function(w,d){var R=d.getElementById("rtt-lv");if(!R)return;if(Date.now()>${LIVE_END}){var y=R.nextElementSibling;if(y&&/rtt-eve-top2/.test(y.className))y.remove();R.remove();var x=d.querySelector(".mc-hero .lv-go");if(x)x.remove();return}
var V=R.querySelector(".lv-v"),Y=R.querySelector(".lv-y"),N=R.querySelector(".lv-n"),B=[].slice.call(R.querySelectorAll(".lv-b a"));
function play(id,place){var b=B.filter(function(x){return x.dataset.id===id})[0],n=b.querySelector("b").textContent,f=d.createElement("iframe");
f.title=(R.querySelector("h2").lastChild.textContent||"Rally live").trim()+", "+n;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";f.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&playsinline=1&rel=0";
V.textContent="";V.appendChild(f);B.forEach(function(x){if(x===b)x.setAttribute("aria-current","true");else x.removeAttribute("aria-current")});Y.href=b.href;N.textContent=(R.dataset.play||"Playing in {n}").replace("{n}",n);w.__lvOn=1;
var r=V.getBoundingClientRect(),h=d.getElementById("header"),t=h?Math.max(0,h.getBoundingClientRect().bottom):0;if(r.top<t||r.bottom>w.innerHeight)w.scrollBy({top:r.top-t-12,behavior:w.matchMedia&&w.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
try{w.gtag&&w.gtag("event","mc_live",{language:b.dataset.k,place:place,page:location.pathname})}catch(e){}}
R.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-id]");if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();play(a.dataset.id,a.classList.contains("lv-p")?"video":"button")});
var G=d.querySelector(".mc-hero .lv-go");if(G)G.addEventListener("click",function(e){e.preventDefault();play((R.querySelector(".lv-b [aria-current]")||B[0]).dataset.id,"hero")});
})(window,document);</script>`;

/* Dec 24 2026 (Matt, with a screenshot of this box: "i want this card added under every h1 section ... with an ad above it and
   below it on the christmas eve services page ... have the option to choose the language but be written in the language of that
   page"). eve-ads.js puts it on every Christmas Eve page that has the banner. Words per language: badge, headline, button, the
   small line over a language, the six languages (STREAMS order), under the video, YouTube link, while playing. */
export const LIVE_WORDS = {
  en: ["LIVE", "Rally is helping Santa deliver presents to the children of the world", "Watch live", "Watch live in", ["English", "Spanish", "French", "German", "Portuguese", "Japanese"], "Tap a language", "Open in YouTube", "Playing in {n}"],
  de: ["LIVE", "Rally hilft dem Weihnachtsmann, den Kindern der Welt Geschenke zu bringen", "Live ansehen", "Live ansehen auf", ["Englisch", "Spanisch", "Französisch", "Deutsch", "Portugiesisch", "Japanisch"], "Sprache wählen", "Auf YouTube öffnen", "Läuft auf {n}"],
  fr: ["EN DIRECT", "Rally aide le Père Noël à apporter des cadeaux aux enfants du monde entier", "Regarder en direct", "Regarder en direct en", ["anglais", "espagnol", "français", "allemand", "portugais", "japonais"], "Choisissez une langue", "Ouvrir dans YouTube", "Lecture en {n}"],
  es: ["EN VIVO", "Rally ayuda a Santa Claus a llevar regalos a los niños de todo el mundo", "Ver en vivo", "Ver en vivo en", ["inglés", "español", "francés", "alemán", "portugués", "japonés"], "Elige un idioma", "Abrir en YouTube", "Reproduciendo en {n}"],
  pt: ["AO VIVO", "Rally está ajudando o Papai Noel a levar presentes às crianças do mundo", "Assistir ao vivo", "Assistir ao vivo em", ["inglês", "espanhol", "francês", "alemão", "português", "japonês"], "Escolha um idioma", "Abrir no YouTube", "Reproduzindo em {n}"],
  it: ["IN DIRETTA", "Rally aiuta Babbo Natale a portare i regali ai bambini di tutto il mondo", "Guarda in diretta", "Guarda in diretta in", ["inglese", "spagnolo", "francese", "tedesco", "portoghese", "giapponese"], "Scegli una lingua", "Apri su YouTube", "In riproduzione in {n}"],
  nl: ["LIVE", "Rally helpt de Kerstman cadeautjes te brengen naar kinderen over de hele wereld", "Kijk live", "Kijk live in het", ["Engels", "Spaans", "Frans", "Duits", "Portugees", "Japans"], "Kies een taal", "Openen in YouTube", "Speelt in het {n}"],
  sv: ["LIVE", "Rally hjälper tomten att dela ut julklappar till världens barn", "Se live", "Se live på", ["engelska", "spanska", "franska", "tyska", "portugisiska", "japanska"], "Välj språk", "Öppna i YouTube", "Spelas på {n}"],
  nb: ["DIREKTE", "Rally hjelper julenissen med å levere gaver til barn over hele verden", "Se direkte", "Se direkte på", ["engelsk", "spansk", "fransk", "tysk", "portugisisk", "japansk"], "Velg språk", "Åpne i YouTube", "Spilles på {n}"],
  da: ["LIVE", "Rally hjælper julemanden med at bringe gaver ud til børn i hele verden", "Se live", "Se live på", ["engelsk", "spansk", "fransk", "tysk", "portugisisk", "japansk"], "Vælg sprog", "Åbn i YouTube", "Afspilles på {n}"],
  fi: ["SUORANA", "Rally auttaa joulupukkia viemään lahjoja maailman lapsille", "Katso suorana", "Katso suorana", ["englanniksi", "espanjaksi", "ranskaksi", "saksaksi", "portugaliksi", "japaniksi"], "Valitse kieli", "Avaa YouTubessa", "Toistetaan {n}"],
  pl: ["NA ŻYWO", "Rally pomaga Mikołajowi rozwozić prezenty dzieciom na całym świecie", "Oglądaj na żywo", "Oglądaj na żywo", ["po angielsku", "po hiszpańsku", "po francusku", "po niemiecku", "po portugalsku", "po japońsku"], "Wybierz język", "Otwórz w YouTube", "Odtwarzanie {n}"],
  cs: ["ŽIVĚ", "Rally pomáhá Santovi rozvážet dárky dětem po celém světě", "Sledovat živě", "Sledovat živě", ["anglicky", "španělsky", "francouzsky", "německy", "portugalsky", "japonsky"], "Vyberte jazyk", "Otevřít na YouTube", "Přehrává se {n}"],
  ro: ["ÎN DIRECT", "Rally îl ajută pe Moș Crăciun să ducă daruri copiilor din toată lumea", "Vezi în direct", "Vezi în direct în", ["engleză", "spaniolă", "franceză", "germană", "portugheză", "japoneză"], "Alege o limbă", "Deschide în YouTube", "Se redă în {n}"],
  ja: ["ライブ", "ラリーがサンタを手伝い、世界中の子どもたちにプレゼントを届けています", "ライブを見る", "ライブを見る", ["英語", "スペイン語", "フランス語", "ドイツ語", "ポルトガル語", "日本語"], "言語を選ぶ", "YouTubeで開く", "{n}で再生中"],
};
const OWN = { es: "spanish", fr: "french", de: "german", pt: "portuguese", ja: "japanese" };
export function liveBox(key, lang) {
  const on = STREAMS.find((x) => x[0] === (key || OWN[lang])) || STREAMS[0], W = LIVE_WORDS[lang] || LIVE_WORDS.en, name = (x) => W[4][STREAMS.indexOf(x)];
  const ext = 'target="_blank" rel="noopener"';
  return `<section id="rtt-lv"${lang ? ` lang="${lang}"` : ""} data-play="${W[7]}" aria-labelledby="lv-h"><h2 id="lv-h"><span>${W[0]}</span>${W[1]}</h2><div class="lv-g"><div class="lv-v"><a class="lv-p" data-id="${on[2]}" href="${watch(on[2])}" ${ext} aria-label="${W[3]} ${name(on)}"><img src="https://i.ytimg.com/vi/${on[2]}/hq720.jpg" alt="" width="1280" height="720" decoding="async"${lang ? ' loading="lazy" fetchpriority="low"' : ""}><b>${PLAY}${W[2]}</b></a></div>`
    + `<div class="lv-b">${STREAMS.map((x) => `<a data-id="${x[2]}" data-k="${x[0]}" href="${watch(x[2])}" ${ext}${x === on ? ' aria-current="true"' : ""}>${PLAY}<span><small>${W[3]}</small> <b>${name(x)}</b></span></a>`).join("")}</div></div>`
    + `<p class="lv-o"><span class="lv-n" aria-live="polite">${W[5]}</span><a class="lv-y" href="${watch(on[2])}" ${ext}>${W[6]}</a></p></section>`;
}

const EVE_LV = `<style id="rtt-lv-eve">${L}{clear:both;width:min(100%,1000px);max-width:none;margin:22px auto!important;text-align:left;font:600 17px/1.4 Nunito,system-ui,sans-serif}${L} h2{font-family:Fraunces,Georgia,serif!important;font-weight:600!important;letter-spacing:0!important;text-align:left!important;text-transform:none!important}${L} h2 span{white-space:nowrap}${L} .lv-b a b{overflow-wrap:break-word}${L} p.lv-o{max-width:none!important}@container (max-width:519px){${L} .lv-b{grid-template-columns:repeat(2,minmax(0,1fr))}${L} .lv-p b{font-size:16px;min-height:46px;padding:0 15px 0 9px}}</style>`;
// for a Christmas Eve page: the box in the page's own language ("de-CH" is de), "" once Christmas is over
export function eveLive(tongue, now = Date.now()) {
  if (!LIVE_ON || now >= LIVE_END) return "";
  let l = String(tongue || "en").toLowerCase().slice(0, 2); if (l === "no" || l === "nn") l = "nb";
  return LIVE_CSS + EVE_LV + liveBox("", LIVE_WORDS[l] ? l : "en") + LIVE_JS;
}

export function langLive(html, path, now = Date.now()) {
  const s = String(html || ""), p = String(path || ""), k = p === HUB ? "" : (p.match(PAGE) || [])[1];
  if (!LIVE_ON || k === undefined || s.includes('id="rtt-lv-row"')) return s;
  try {
    const h = s.indexOf("</head>"), hs = s.indexOf('<section class="mc-hero"', h), he = s.indexOf("</section>", hs), z = s.indexOf("</main>", he);
    if (h < 0 || hs < 0 || he < 0 || z < 0) return s;
    const live = now < LIVE_END, cut = he + 10;
    let top = s.slice(h, cut);
    if (live && !k) top = top.replace(/(<div class="mc-btns">)<a class="mc-btn"( href="\/christmas-eve-tracker"[^>]*>)(\s*(?:&#128642;|\u{1F682})?\s*)([^<]*)<\/a>/u, (m, a, b, i, t) => `${a}<a class="mc-btn lv-go" href="#rtt-lv" style="text-decoration:none!important">&#9654;&#65038; <span class="lv-w1">Watch Rally live</span><span class="lv-w2">Watch live</span></a><a class="mc-btn alt lv-t"${b}${i}<span class="lv-w1">${t}</span><span class="lv-w2">Follow Rally</span></a>`);
    const body = s.slice(cut).replace("p.appendChild(a); top.appendChild(p);", "p.appendChild(a);");   // the row
    return s.slice(0, h) + ROW_CSS + (live ? LIVE_CSS : "") + top + (live ? liveBox(k) + LIVE_JS : "") + body;
  } catch (e) { console.log("lang live", e && e.message); return s; }
}
