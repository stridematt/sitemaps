/* Dec 24 2026 (Matt: "we can take them straight to the church. when they click out switch the page to our youtube live
   stream to drive viewers"): on every Christmas Eve page, a tap on a church's site or its directions opens in a new tab,
   and our own tab turns into Rally's live stream.

   - The tab stays on our site: a full-window view with the stream in the page and a Watch on YouTube button. It does not send
     the tab to youtube.com by itself. Moving a tab to another site behind the visitor is what browsers and Google call a
     tab-under, and this section already waits on a Google review.
   - The stream loads when the visitor is looking at our tab, so a hidden tab never plays a video nobody sees. It starts
     without sound (browsers require it), with a Turn on sound button.
   - The page's own language where there is a stream for it (Spanish, French, German, Portuguese, Japanese), otherwise the English
     stream. The words are in the page's language.
   - "Back to the service times" (or the X, or Escape) puts the page back exactly where it was, and it does not come up again that
     visit, so someone comparing churches is interrupted once. The site's pop-up does not open in the same visit either.
   - Not shown to someone already watching in the live card at the top of the page.
   - Left alone: calendar, YouTube, Amazon and share links, and clicks with a modifier key or the middle button.
   Ends with Rally's trip (RALLY_OUT_END). Off switch: RALLY_OUT_ON. test/rallyout.test.mjs
   GA4: rally_out_view, rally_out_play, rally_out_sound, rally_out_yt, rally_out_close {language, link_type} */
import { STREAMS } from "./lang-live.js";
// its own end since Dec 24 2026: the pop-up moved on to Harry Potter, the stream still ends at 4 AM Pacific on Christmas Day
export const RALLY_OUT_END = Date.UTC(2026, 11, 25, 12);
export const RALLY_OUT_ON = true;
const id = (k) => STREAMS.find((s) => s[0] === k)[2];
export const RALLY_OUT_IDS = { en: id("english"), es: id("spanish"), fr: id("french"), de: id("german"), pt: id("portuguese"), ja: id("japanese") };
// live now, headline, under it, sound, YouTube, back
export const RALLY_OUT_WORDS = {
  en: ["Live now", "Rally the corgi is helping Santa right now", "The church opened in another tab. Watch Rally deliver presents around the world.", "Turn on sound", "Watch on YouTube", "Back to the service times"],
  de: ["Jetzt live", "Corgi Rally hilft gerade dem Weihnachtsmann", "Die Kirche ist in einem anderen Tab offen. Schau zu, wie Rally auf der ganzen Welt Geschenke bringt.", "Ton einschalten", "Auf YouTube ansehen", "Zurück zu den Uhrzeiten"],
  fr: ["En direct", "Rally le corgi aide le Père Noël en ce moment", "L’église s’est ouverte dans un autre onglet. Regardez Rally livrer des cadeaux dans le monde entier.", "Activer le son", "Regarder sur YouTube", "Retour aux horaires"],
  es: ["En vivo", "Rally el corgi está ayudando a Santa ahora mismo", "La iglesia se abrió en otra pestaña. Mira cómo Rally reparte regalos por todo el mundo.", "Activar el sonido", "Ver en YouTube", "Volver a los horarios"],
  pt: ["Ao vivo", "Rally, o corgi, está ajudando o Papai Noel agora", "A igreja abriu em outra aba. Veja Rally entregar presentes pelo mundo.", "Ativar o som", "Assistir no YouTube", "Voltar aos horários"],
  it: ["In diretta", "Rally il corgi sta aiutando Babbo Natale", "La chiesa si è aperta in un’altra scheda. Guarda Rally consegnare regali in tutto il mondo.", "Attiva l’audio", "Guarda su YouTube", "Torna agli orari"],
  nl: ["Nu live", "Rally de corgi helpt nu de Kerstman", "De kerk staat open in een ander tabblad. Kijk hoe Rally over de hele wereld cadeautjes brengt.", "Geluid aanzetten", "Bekijk op YouTube", "Terug naar de tijden"],
  sv: ["Live nu", "Corgin Rally hjälper tomten just nu", "Kyrkan öppnades i en annan flik. Se Rally dela ut julklappar över hela världen.", "Slå på ljudet", "Titta på YouTube", "Tillbaka till tiderna"],
  nb: ["Direkte nå", "Corgien Rally hjelper julenissen akkurat nå", "Kirken åpnet i en annen fane. Se Rally levere gaver over hele verden.", "Slå på lyden", "Se på YouTube", "Tilbake til tidene"],
  da: ["Live nu", "Corgien Rally hjælper julemanden lige nu", "Kirken åbnede i en anden fane. Se Rally dele gaver ud i hele verden.", "Slå lyden til", "Se på YouTube", "Tilbage til tiderne"],
  fi: ["Nyt suorana", "Rally-corgi auttaa juuri nyt joulupukkia", "Kirkon sivu avautui toiseen välilehteen. Katso, kun Rally vie lahjoja ympäri maailmaa.", "Ääni päälle", "Katso YouTubessa", "Takaisin aikoihin"],
  pl: ["Na żywo", "Corgi Rally pomaga teraz Mikołajowi", "Strona kościoła otworzyła się w innej karcie. Zobacz, jak Rally rozwozi prezenty po całym świecie.", "Włącz dźwięk", "Oglądaj na YouTube", "Wróć do godzin"],
  cs: ["Živě", "Corgi Rally právě pomáhá Santovi", "Kostel se otevřel na jiné kartě. Podívejte se, jak Rally rozváží dárky po celém světě.", "Zapnout zvuk", "Sledovat na YouTube", "Zpět na časy"],
  ro: ["În direct", "Rally, câinele corgi, îl ajută acum pe Moș Crăciun", "Biserica s-a deschis în altă filă. Privește cum Rally împarte cadouri în toată lumea.", "Pornește sunetul", "Vezi pe YouTube", "Înapoi la ore"],
  ja: ["ライブ配信中", "コーギーのラリーがサンタのお手伝い中", "教会のページは別のタブで開きました。世界中にプレゼントを届けるラリーをご覧ください。", "音声をオンにする", "YouTubeで見る", "礼拝の時間に戻る"],
};
export const RALLY_OUT_CSS = `<style id="rtt-rout-css">`
  + `.rout{position:fixed;inset:0;z-index:2147483601;overflow:auto;overscroll-behavior:contain;display:flex;background:radial-gradient(2px 2px at 12% 14%,#fff 99%,transparent),radial-gradient(1.5px 1.5px at 31% 6%,#ffd76a 99%,transparent),radial-gradient(1.5px 1.5px at 58% 11%,#fff 99%,transparent),radial-gradient(2px 2px at 84% 7%,#fff 99%,transparent),radial-gradient(1.5px 1.5px at 93% 38%,#ffd76a 99%,transparent),radial-gradient(1.5px 1.5px at 5% 62%,#fff 99%,transparent),linear-gradient(#0b1230,#1b2c5e);color:#fff;font:600 17px/1.45 Nunito,system-ui,sans-serif;text-align:center;outline:0}`
  + `.rout *{box-sizing:border-box}.rout-c{width:min(100%,960px,calc((100dvh - 290px)*1.78));min-width:min(100%,420px);margin:auto;padding:62px 16px calc(20px + env(safe-area-inset-bottom))}`
  + `.rout-l{display:inline-flex;align-items:center;gap:7px;margin:0 0 8px!important;padding:6px 13px;border-radius:999px;background:#b3202a;color:#fff!important;font-weight:800;font-size:14px;line-height:1.2}.rout-l:before{content:"";width:8px;height:8px;border-radius:50%;background:#fff}`
  + `.rout h2{margin:0 0 6px!important;font:600 clamp(24px,5.6vw,36px)/1.15 Fraunces,Georgia,serif!important;color:#fff!important;text-wrap:balance}.rout p.rout-n{margin:0 auto 14px!important;max-width:620px;color:#dfe6fb!important;font-size:16.5px!important;line-height:1.45!important}`
  + `.rout-v{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#0a122c;box-shadow:0 0 0 2px #ffd76a,0 20px 40px -18px #000}.rout-v :is(img,iframe){position:absolute;inset:0;display:block;width:100%!important;height:100%!important;margin:0!important;border:0;object-fit:cover}`
  + `.rout-b{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:16px}.rout-b :is(a,button){flex:1 1 210px;max-width:330px;display:flex;align-items:center;justify-content:center;min-height:52px;padding:8px 18px;border:2px solid transparent;border-radius:999px;font:800 17px/1.2 Nunito,system-ui,sans-serif;text-decoration:none!important;cursor:pointer;touch-action:manipulation}`
  + `.rout-s{background:#ffc857;color:#13224a}.rout-b .rout-s[hidden]{display:none}.rout-y{background:#b3202a;color:#fff!important}.rout-k{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)!important}`
  + `.rout-x{position:absolute;top:8px;right:8px;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:transparent;color:#fff;font:400 30px/1 system-ui,sans-serif;cursor:pointer}.rout :is(a,button):focus-visible{outline:3px solid #ffd76a;outline-offset:2px}`
  + `html.rout-on,html.rout-on body{overflow:hidden!important}</style>`;
export const RALLY_OUT_JS = `<script id="rtt-rout" data-cfasync="false">(function(W,D){if(W.__rout||W.top!==W||Date.now()>=${RALLY_OUT_END})return;W.__rout=1;
var ID=${JSON.stringify(RALLY_OUT_IDS)},TX=${JSON.stringify(RALLY_OUT_WORDS)},E=D.documentElement,R=null,hid=[],last=null,kind="",lang="en",played=0;
function SS(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function ev(n){try{if(W.gtag)W.gtag("event",n,{language:lang,link_type:kind})}catch(e){}}
function tongue(){var x=D.querySelector("main .cev2[lang],main .cev[lang],main .cp[lang],main [data-ke-lang]")||D.querySelector("main div[lang],main section[lang],main article[lang]"),l=((x&&(x.getAttribute("lang")||x.getAttribute("data-ke-lang")))||"en").toLowerCase().slice(0,2);if(l==="no"||l==="nn")l="nb";return TX[l]?l:"en"}
function type(a){var u;try{u=new URL(a.href,location.href)}catch(e){return ""}
var h=u.hostname.replace(/^www\\./,"");if(!/^https?:$/.test(u.protocol)||h===location.hostname.replace(/^www\\./,""))return "";
if(/^maps\\.|^goo\\.gl$|openstreetmap\\.org$/.test(h)||/^google\\.[a-z.]+$/.test(h)&&/^\\/maps/.test(u.pathname))return "directions";
if(/(^|\\.)(youtube(-nocookie)?\\.com|youtu\\.be|google\\.[a-z.]+|googleusercontent\\.com|amazon\\.[a-z.]+|amzn\\.to|a\\.co|outlook\\.\\w+|yahoo\\.com|wa\\.me|whatsapp\\.com|x\\.com|twitter\\.com|pinterest\\.[a-z.]+|instagram\\.com|tiktok\\.com|bsky\\.app|threads\\.net|mediavine\\.com|barnesandnoble\\.com|apple\\.com|squarespace\\.com|bookshop\\.org|wikipedia\\.org|wikimedia\\.org)$/.test(h))return "";
if(/sharer|\\/share(\\b|\\/)/.test(u.pathname)||/sponsored/.test(a.rel))return "";return "church_site"}
function play(sound){if(!R)return;var v=R.querySelector(".rout-v"),f=D.createElement("iframe");f.title=TX[lang][1];f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";f.src="https://www.youtube-nocookie.com/embed/"+(ID[lang]||ID.en)+"?autoplay=1&playsinline=1&rel=0"+(sound?"":"&mute=1");v.textContent="";v.appendChild(f);R.querySelector(".rout-s").hidden=!!sound;played=1;ev(sound?"rally_out_sound":"rally_out_play")}
function seen(){if(D.hidden||played)return;D.removeEventListener("visibilitychange",seen);if(R)play(0)}
function close(){if(!R)return;R.remove();R=null;D.removeEventListener("visibilitychange",seen);D.removeEventListener("keydown",key,true);hid.forEach(function(x){x.removeAttribute("inert")});hid=[];E.classList.remove("rout-on");SS("rtt-rout-off","1");ev("rally_out_close");try{if(last)last.focus({preventScroll:true})}catch(e){}}
function key(e){if(e.key==="Escape"){e.preventDefault();close()}}
function open(a){if(R||W.__lvOn||SS("rtt-rout-off"))return;lang=tongue();last=a;played=0;var t=TX[lang],v=ID[lang]||ID.en;SS("rpp-hp-shown","1");
R=D.createElement("div");R.className="rout";R.tabIndex=-1;R.setAttribute("role","dialog");R.setAttribute("aria-modal","true");R.setAttribute("aria-labelledby","rout-h");R.lang=lang;
R.innerHTML='<div class="rout-c"><button type="button" class="rout-x">\\u00d7</button><p class="rout-l"></p><h2 id="rout-h"></h2><p class="rout-n"></p><div class="rout-v"><img alt="" src="https://i.ytimg.com/vi/'+v+'/hq720.jpg"></div><div class="rout-b"><button type="button" class="rout-s"></button><a class="rout-y" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+v+'"></a><button type="button" class="rout-k"></button></div></div>';
[".rout-l","h2",".rout-n",".rout-s",".rout-y",".rout-k"].forEach(function(s,i){R.querySelector(s).textContent=t[i]});if(kind==="directions")R.querySelector(".rout-n").textContent=t[2].replace(/^[^.\u3002]*[.\u3002]\s*/,"");R.querySelector(".rout-x").setAttribute("aria-label",t[5]);
R.addEventListener("click",function(e){var b=e.target.closest("button,a");if(!b)return;if(b.className==="rout-s")play(1);else if(b.className==="rout-y"){ev("rally_out_yt");var f=R.querySelector("iframe");if(f){f.remove();played=0;R.querySelector(".rout-s").hidden=true}}else close()});
D.body.appendChild(R);[].forEach.call(D.body.children,function(x){if(x===R||/^(SCRIPT|STYLE)$/.test(x.tagName)||x.id==="cmpwrapper"||x.hasAttribute("inert"))return;x.setAttribute("inert","");hid.push(x)});E.classList.add("rout-on");D.addEventListener("keydown",key,true);
try{R.focus({preventScroll:true})}catch(e){}ev("rally_out_view");
D.addEventListener("visibilitychange",seen);setTimeout(seen,1200)}
// before the browser follows the link: links that would leave in this tab open in a new one
D.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("main a[href]");if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
kind=type(a);if(!kind||SS("rtt-rout-off")||Date.now()>=${RALLY_OUT_END})return;if(a.target!=="_blank"){a.target="_blank";a.relList.add("noopener")}setTimeout(function(){open(a)},0)});
})(window,document);</script>`;
export function rallyOut(html) {
  if (!RALLY_OUT_ON || !html || html.includes('id="rtt-rout"')) return html;
  const h = html.indexOf("</head>");
  return h < 0 ? html : html.slice(0, h) + RALLY_OUT_CSS + RALLY_OUT_JS + html.slice(h);
}
