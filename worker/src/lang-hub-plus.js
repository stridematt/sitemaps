/* Dec 23 2026 (Matt: "optimize this page to make it for engaging and useful"): the Merry Christmas languages hub.
   The page said "Tap any language to hear it" and played nothing, was 39,000px tall on a phone (one card a row, from
   Afrikaans), said "Print this list" with no way to print, and had nothing to do. Now, on the same content:

   - Hear, copy and star buttons on every card. Hear uses the device's own voices, as the language pages do (the voice
     tags in TTS are theirs), and shows only when the device has that voice.
   - Quick answer: eight greetings with how to say them, each with its Hear button.
   - Stars: "I can say it", kept in this browser only (localStorage rtt-mc-stars). The count is in the search bar, opens
     the starred ones, and can be shared.
   - Surprise me: jumps to a language not starred yet and says it.
   - Guess the language: five questions made from the cards on the page, with links to the ones missed. It sits after
     the eighth card and leaves while a search or a region is on.
   - The search bar stays on screen through the list. Phones show two cards a row and fold the city lists.
   - Print the list.
   - (same night, Matt: "make it better") The first screen is something to do: one greeting at a time with Hear it, Make a
     card and Next, changing by itself until touched. Make a card (also the envelope on every language) draws a picture
     card in the browser: greeting, how to say it, a name if wanted, and Rally's train from this page's own scene; share
     it, save it, or copy the words. Nothing typed leaves the device. The room for the "Live on Christmas Eve" row, which
     the hero's script adds late, is kept, so the page no longer jumps.
   - (Matt: "make it better", again) "It is Christmas Day in Japan now, 3:12 AM": from 36 hours before December 25 begins in
     a place until it ends there, the first screen follows Christmas around the world by the clock (ZONES; only places
     that keep December 25). On computers the hero shows the card for the greeting on screen. Cards and game scores are
     shared with a link back; #card-<language> opens the card maker. The empty space above the hero is gone. On phones the
     events list has ad slots a screen and a bit apart (it had none in 12,000px).
   GA4: mc_hear, mc_copy, mc_star, mc_stars_open, mc_share, mc_surprise, mc_game_start, mc_game_done, mc_print, mc_spot_next, mc_card_open, mc_card_share, mc_card_save, mc_game_share.
   Every card, link and event guide stays in the page. A piece that is not found is left as it was.
   Off switch: PLUS_ON. test/langhubplus.test.mjs */
export const PLUS_ON = true;
export const PLUS_PATH = "/merry-christmas-in-different-languages";
export const TTS = {"afrikaans":"af-ZA","amharic":"am-ET","arabic":"ar-SA","armenian":"hy-AM","bengali":"bn-IN","bosnian":"bs-BA","bulgarian":"bg-BG","burmese":"my-MM","cantonese":"zh-HK","catalan":"ca-ES","croatian":"hr-HR","czech":"cs-CZ","danish":"da-DK","dutch":"nl-NL","estonian":"et-EE","finnish":"fi-FI","french":"fr-FR","galician":"gl-ES","german":"de-DE","greek":"el-GR","gujarati":"gu-IN","hebrew":"he-IL","hindi":"hi-IN","hungarian":"hu-HU","icelandic":"is-IS","indonesian":"id-ID","italian":"it-IT","japanese":"ja-JP","javanese":"jv-ID","kannada":"kn-IN","khmer":"km-KH","korean":"ko-KR","latvian":"lv-LV","lithuanian":"lt-LT","malay":"ms-MY","malayalam":"ml-IN","chinese":"zh-CN","marathi":"mr-IN","nepali":"ne-NP","norwegian":"nb-NO","persian":"fa-IR","polish":"pl-PL","portuguese":"pt-BR","punjabi":"pa-IN","romanian":"ro-RO","russian":"ru-RU","serbian":"sr-RS","sinhala":"si-LK","slovak":"sk-SK","slovenian":"sl-SI","spanish":"es-ES","swahili":"sw-KE","swedish":"sv-SE","tagalog":"fil-PH","tamil":"ta-IN","telugu":"te-IN","thai":"th-TH","turkish":"tr-TR","ukrainian":"uk-UA","urdu":"ur-PK","vietnamese":"vi-VN","zulu":"zu-ZA"};
const QUICK = ["spanish", "french", "german", "italian", "portuguese", "japanese", "korean", "hawaiian"];
const GAME_AFTER = 8;
// east to west: language, place, time zone. Not here: places whose main church keeps January 6 or 7
export const ZONES = [["samoan", "Samoa", "Pacific/Apia"], ["tongan", "Tonga", "Pacific/Tongatapu"], ["maori", "New Zealand", "Pacific/Auckland"], ["fijian", "Fiji", "Pacific/Fiji"], ["tok-pisin", "Papua New Guinea", "Pacific/Port_Moresby"], ["japanese", "Japan", "Asia/Tokyo"], ["korean", "South Korea", "Asia/Seoul"], ["tagalog", "the Philippines", "Asia/Manila"], ["cantonese", "Hong Kong", "Asia/Hong_Kong"], ["indonesian", "Indonesia", "Asia/Jakarta"], ["vietnamese", "Vietnam", "Asia/Ho_Chi_Minh"], ["hindi", "India", "Asia/Kolkata"], ["swahili", "Kenya", "Africa/Nairobi"], ["finnish", "Finland", "Europe/Helsinki"], ["greek", "Greece", "Europe/Athens"], ["romanian", "Romania", "Europe/Bucharest"], ["zulu", "South Africa", "Africa/Johannesburg"], ["polish", "Poland", "Europe/Warsaw"], ["german", "Germany", "Europe/Berlin"], ["italian", "Italy", "Europe/Rome"], ["french", "France", "Europe/Paris"], ["swedish", "Sweden", "Europe/Stockholm"], ["dutch", "the Netherlands", "Europe/Amsterdam"], ["spanish", "Spain", "Europe/Madrid"], ["portuguese", "Portugal", "Europe/Lisbon"], ["irish", "Ireland", "Europe/Dublin"], ["icelandic", "Iceland", "Atlantic/Reykjavik"], ["haitian-creole", "Haiti", "America/Port-au-Prince"], ["hawaiian", "Hawaii", "Pacific/Honolulu"]];

export const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
export const ENV = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="3.500" y="5.500" width="17" height="13" rx="2.500"/><path d="M4.500 7.500l7.500 6 7.500-6"/></svg>';
export const STR = '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"><path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/></svg>';

// shared with the language pages (src/lang-page-plus.js)
export const CARD_CSS = `#lx-card{box-sizing:border-box;width:min(860px,calc(100vw - 20px));max-width:none;max-height:calc(100dvh - 20px);overflow:auto;overscroll-behavior:contain;padding:0;border:0;border-radius:26px;background:#fffdf8;color:#2b2622;font-family:Nunito,system-ui,sans-serif;font-size:16px}
#lx-card::backdrop{background:rgba(9,14,32,.72)}
#lx-card *{box-sizing:border-box}
#lx-card .lx-cw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;padding:24px;align-items:start}
#lx-card canvas{display:block;width:100%;height:auto;border-radius:18px;box-shadow:0 10px 30px rgba(19,34,74,.25)}
#lx-card h2{margin:0 44px 14px 0;font-family:Fraunces,Georgia,serif;font-size:27px;line-height:1.15;color:#13224a}
#lx-card label{display:block;margin:0 0 5px;font-weight:800}
#lx-card select,#lx-card input{display:block;width:100%;height:50px;margin:0 0 14px;padding:0 14px;border:2px solid #e0d8ce;border-radius:14px;background:#fff;color:inherit;font:inherit;font-size:16px}
#lx-card fieldset{margin:0 0 16px;padding:0;border:0}
#lx-card legend{margin:0 0 6px;padding:0;font-weight:800}
#lx-card .lx-th{display:flex;gap:10px}
#lx-card .lx-th button{all:unset;cursor:pointer;width:64px;height:48px;border-radius:14px;border:3px solid #fff;box-shadow:0 0 0 2px #d8d0c6}
#lx-card .lx-th button[aria-pressed=true]{box-shadow:0 0 0 3px #13224a}
#lx-card .lx-cb{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin:0 0 10px;border-radius:999px;border:2px solid #13224a;color:#13224a;font-weight:800;font-size:17px;text-align:center}
#lx-card .lx-cb[hidden]{display:none}
#lx-card .lx-cb.go{background:#13224a;color:#fff}
#lx-card .lx-cx{all:unset;cursor:pointer;position:absolute;top:14px;right:14px;z-index:2;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:999px;background:#efe8de;color:#13224a;font-size:26px;line-height:1}
#lx-card :is(button,select,input):focus-visible{outline:3px solid #ee7b6c;outline-offset:2px}
#lx-card small{display:block;font-size:14px;line-height:1.45;color:#5f5650}
@media (max-width:767px){
#lx-card .lx-cw{grid-template-columns:minmax(0,1fr);gap:16px;padding:16px}
#lx-card canvas{width:min(100%,27dvh);margin:0 auto}
#lx-card h2{font-size:23px;margin-bottom:0}
}`;
// calm, ga, voice, send, copy, esc. Needs w, d
export const UTIL_JS = `function calm(){return !!(w.matchMedia&&w.matchMedia("(prefers-reduced-motion:reduce)").matches)}
function ga(n,p){try{w.gtag&&w.gtag("event",n,p||{})}catch(e){}}
function voice(tag){var v=[];try{v=w.speechSynthesis.getVoices()}catch(e){}if(!tag||!v.length)return null;var t=tag.toLowerCase(),b=t.split("-")[0],z=function(x){return x.lang.replace("_","-").toLowerCase()};
return v.find(function(x){return z(x)===t})||v.find(function(x){return z(x).split("-")[0]===b&&b!=="zh"})||null}
function send(t,u,b){if(navigator.share)navigator.share({text:t,url:u}).catch(function(){});else copy(t+" "+u,function(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1600)})}
function copy(t,done){function old(){var a=d.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";d.body.appendChild(a);a.select();try{d.execCommand("copy");done()}catch(e){}a.remove()}
try{navigator.clipboard.writeText(t).then(done,old)}catch(e){old()}}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}`;
// when December 25 begins in a place, and how to say it
export const WHEN_JS = `// how long until December 25 begins there (ms; negative once it has), by that place's own clock
function wait(z){try{var o={};new Intl.DateTimeFormat("en-US",{timeZone:z,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(new Date()).forEach(function(p){o[p.type]=+p.value});
return Date.UTC(o.year,11,25)-Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute)}catch(e){return null}}
function timely(m){return m!==null&&m<=1296e5&&m>-864e5}
function says(z,m){if(m<=0){var t="";try{t=", "+new Intl.DateTimeFormat("en-US",{timeZone:z[2],hour:"numeric",minute:"2-digit"}).format(new Date())}catch(e){}return "It is Christmas Day in "+z[1]+" now"+t}
var n=Math.round(m/6e4),h=Math.floor(n/60);return "Christmas starts in "+z[1]+" in "+(h?h+" h ":"")+(n%60)+" min"}`;
// the card maker. Needs w, d, UTIL_JS, by (k: t words, l lang, r dir, n language, p sounds, w meaning), OPT [[k, label]], OPTL, URL0, mini
export const CARD_JS = `// Make a card: drawn here, nothing is sent anywhere
var C=null,ck="",th="night",art=null,TH={night:["#0b1430","#27407c","#ffffff","#ffc857","#dfe6fb"],red:["#7d1219","#b5282c","#fff8ea","#ffd36b","#ffe6d2"],snow:["#cfe2f3","#f6fbff","#13224a","#b8443a","#3b4a70"]},CARS=["translate(689.7 87.9) rotate(-1.7) scale(1.45)", "translate(611.6 88.1) rotate(1.4) scale(1.45)", "translate(540.7 84.9) rotate(3.7) scale(1.45)"];
function dlg(){if(C)return;C=d.createElement("dialog");C.id="lx-card";C.setAttribute("aria-labelledby","lx-ct");
C.innerHTML='<button type="button" class="lx-cx" aria-label="Close">&times;</button><div class="lx-cw"><div><canvas width="1080" height="1350" role="img"></canvas></div><div><h2 id="lx-ct">Make a Christmas card</h2><label for="lx-cl">'+OPTL+'</label><select id="lx-cl">'+OPT.map(function(o){return '<option value="'+o[0]+'">'+esc(o[1])+'</option>'}).join("")+'</select><label for="lx-cf">From (if you like)</label><input id="lx-cf" type="text" maxlength="36" autocomplete="off" placeholder="The Garcia family"><fieldset><legend>Look</legend><div class="lx-th"><button type="button" data-th="night" aria-label="Night sky" style="background:linear-gradient(#0b1430,#27407c)"></button><button type="button" data-th="red" aria-label="Christmas red" style="background:linear-gradient(#7d1219,#b5282c)"></button><button type="button" data-th="snow" aria-label="Snowy day" style="background:linear-gradient(#cfe2f3,#f6fbff)"></button></div></fieldset><button type="button" class="lx-cb go" data-do="share">Send the card</button><button type="button" class="lx-cb" data-do="save">Save the picture</button><button type="button" class="lx-cb" data-do="copy">Copy the words</button><small>The card is made on your device. The name you type is not sent to us.</small></div></div>';
d.body.appendChild(C);
C.querySelector("#lx-cl").addEventListener("change",function(){ck=this.value;draw()});C.querySelector("#lx-cf").addEventListener("input",draw);
var can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:[new File(["a"],"a.png",{type:"image/png"})]}))}catch(e){}
C.querySelector("[data-do=share]").hidden=!can;if(!can)C.querySelector("[data-do=save]").classList.add("go");
C.addEventListener("click",function(e){if(e.target===C||e.target.closest(".lx-cx")){C.close();return}var b=e.target.closest("button");if(!b)return;if(b.dataset.th){th=b.dataset.th;draw();return}var x=by[ck],f=b.dataset.do;if(!f)return;
if(f==="copy"){copy(x.t,function(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1600)});ga("mc_copy",{language:x.k});return}
C.querySelector("canvas").toBlob(function(bl){if(!bl)return;var nm=((x.w||"Merry Christmas")+" in "+x.n).toLowerCase().replace(/[^a-z]+/g,"-").replace(/-$/,"")+".png";if(f==="share"){ga("mc_card_share",{language:x.k,look:th});navigator.share({files:[new File([bl],nm,{type:"image/png"})],text:x.t+". That is "+(x.w||"Merry Christmas").replace(/^A /,"a ")+" in "+x.n+". Make your own: "+URL0}).catch(function(){})}
else{ga("mc_card_save",{language:x.k,look:th});var a=d.createElement("a");a.href=URL.createObjectURL(bl);a.download=nm;d.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},9000)}},"image/png")})}
function openCard(k,from){ck=k;dlg();C.querySelector("select").value=k;C.showModal();C.scrollTop=0;draw();ga("mc_card_open",{language:k,place:from});
loadArt();
try{Promise.all([d.fonts.load("600 90px Fraunces"),d.fonts.load("800 40px Nunito")]).then(draw,draw)}catch(e){}}
function loadArt(){if(art)return;art=1;var v=(d.querySelector("#mc-events svg.mcx__scene")||d.querySelector("svg.xn-scene"));if(v){v=v.cloneNode(true);v.setAttribute("xmlns","http://www.w3.org/2000/svg");v.setAttribute("viewBox","395 0 400 190");v.setAttribute("preserveAspectRatio","xMidYMax meet");v.setAttribute("width","1080");v.setAttribute("height","513");v.removeAttribute("class");
[].forEach.call(v.querySelectorAll(".xn-car"),function(c,i){if(CARS[i])c.setAttribute("transform",CARS[i])});var im=new Image();im.onload=function(){art=im;draw();mini()};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(v))}}
function lines(c,t,W){var o=[],l="";t.split(" ").forEach(function(z){var n=l?l+" "+z:z;if(l&&c.measureText(n).width>W){o.push(l);l=z}else l=n});if(l)o.push(l);return o}
function draw(){if(!C)return;var x=by[ck],cv=C.querySelector("canvas"),fr=C.querySelector("#lx-cf").value.trim();paintCard(cv,x,th,fr);
cv.setAttribute("aria-label","Card preview: "+x.t+", "+(x.w||"Merry Christmas")+" in "+x.n+(fr?", from "+fr:""));[].forEach.call(C.querySelectorAll("[data-th]"),function(b){b.setAttribute("aria-pressed",b.dataset.th===th)})}
function paintCard(cv,x,th,fr){var c=cv.getContext("2d"),T=TH[th],W=1080,H=1350;c.setTransform(cv.width/W,0,0,cv.height/H,0,0);var g2=c.createLinearGradient(0,0,0,H),i,sz,ls;g2.addColorStop(0,T[0]);g2.addColorStop(1,T[1]);c.direction="ltr";c.globalAlpha=1;c.fillStyle=g2;c.fillRect(0,0,W,H);
var s=7;function rn(){s=(s*16807)%2147483647;return s/2147483647}c.fillStyle=th==="snow"?"#fff":th==="red"?"#ffe6d2":"#fff";for(i=0;i<210;i++){c.globalAlpha=.25+rn()*.65;var ax=rn()*W,ay=rn()*900,ar=1.500+rn()*(th==="night"?2.600:5);if(ay>170&&ay<820&&Math.abs(ax-540)<460)continue;c.beginPath();c.arc(ax,ay,ar,0,7);c.fill()}c.globalAlpha=1;
c.strokeStyle=th==="snow"?"#3b4a70":"rgba(0,0,0,.55)";c.lineWidth=4;c.beginPath();c.moveTo(-20,22);for(i=0;i<4;i++)c.quadraticCurveTo(i*280+120,120,i*280+260,22);c.stroke();var bl=["#f26b5e","#ffc857","#5fbf8f","#7db7e8","#f08fb0"];
for(i=0;i<16;i++){var u=((i%4)+.5)/4,q0=i<4?-20:(Math.floor(i/4)-1)*280+260,q1=Math.floor(i/4)*280+260,qx=Math.floor(i/4)*280+120,X=(1-u)*(1-u)*q0+2*(1-u)*u*qx+u*u*q1,Y=(1-u)*(1-u)*22+2*(1-u)*u*120+u*u*22;c.fillStyle=bl[i%5];c.beginPath();c.ellipse(X,Y+17,11,16,0,0,7);c.fill()}
if(art&&art!==1)c.drawImage(art,0,H-513,W,513);else{c.fillStyle="#fff";c.beginPath();c.moveTo(0,1180);c.quadraticCurveTo(400,1080,1080,1190);c.lineTo(1080,1350);c.lineTo(0,1350);c.fill()}
c.textAlign="center";c.textBaseline="alphabetic";c.fillStyle=T[3];c.font='800 32px Nunito,system-ui,sans-serif';try{c.letterSpacing="5px"}catch(e){}c.fillText(((x.w||"Merry Christmas")+" in "+x.n).toUpperCase(),W/2,212,980);try{c.letterSpacing="0px"}catch(e){}
for(sz=132;sz>44;sz-=4){c.font="600 "+sz+'px Fraunces,"Noto Serif",Georgia,serif';ls=lines(c,x.t,930);if(ls.length*sz*1.180<=330&&ls.every(function(l){return c.measureText(l).width<=930}))break}
var top0=270+(330-ls.length*sz*1.180)/2+sz*.860;c.fillStyle=T[2];c.direction=x.r==="rtl"?"rtl":"ltr";ls.forEach(function(l,i){c.fillText(l,W/2,top0+i*sz*1.180)});c.direction="ltr";
c.fillStyle=T[4];c.font="700 36px Nunito,system-ui,sans-serif";ls=lines(c,"Say it like this: "+x.p,900).slice(0,2);ls.forEach(function(l,i){c.fillText(l,W/2,658+i*46,960)});
if(fr){c.fillStyle=T[3];c.font="600 50px Fraunces,Georgia,serif";c.fillText("From "+fr,W/2,ls.length>1?790:760,960)}
c.fillStyle="#3b4a70";c.font="700 27px Nunito,system-ui,sans-serif";c.fillText("rallytakesthetrain.com",W/2,H-34)}`;

export const PLUS_CSS = `<style id="rtt-lx-css">
#rtt-mc-hub .lx-q{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 34px}
#rtt-mc-hub .lx-q li{display:flex;align-items:center;gap:10px;min-height:50px;margin:0!important;padding:3px 0!important;border-top:1px solid rgba(43,38,34,.12);list-style:none!important}
#rtt-mc-hub .lx-q li::before{content:none!important}
#rtt-mc-hub .lx-q a{flex:0 0 92px;font-weight:700}
#rtt-mc-hub .lx-q span{flex:1;min-width:0;line-height:1.3}
#rtt-mc-hub .lx-q strong{display:block;font-size:18px}
#rtt-mc-hub .lx-q em{display:block;font-style:normal;font-size:14px;color:#5f5650}
#rtt-mc-hub .lx-b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:999px;color:#13224a;transition:background .15s,transform .15s}
#rtt-mc-hub .lx-b svg{width:22px;height:22px;display:block}
#rtt-mc-hub .lx-b:hover{background:#eef1f8}
#rtt-mc-hub .lx-b:active{transform:scale(.92)}
#rtt-mc-hub .lx-b[hidden]{display:none!important}
#rtt-mc-hub .lx-h{background:#ffc857;color:#13224a}
#rtt-mc-hub .lx-h:hover{background:#ffd477}
#rtt-mc-hub .lx-h.on{animation:lxp .7s ease-in-out infinite alternate}
@keyframes lxp{to{box-shadow:0 0 0 7px rgba(255,200,87,.35)}}
#rtt-mc-hub .lx-s svg{fill:none}
#rtt-mc-hub .lx-s[aria-pressed=true]{color:#c98a00}
#rtt-mc-hub .lx-s[aria-pressed=true] svg{fill:#ffc857}
#rtt-mc-hub :is(.lx-b,.lx-t,.lx-go,.lx-o):focus-visible{outline:3px solid #ee7b6c;outline-offset:2px}
#rtt-mc-hub .lx-a{display:flex;align-items:center;gap:4px;padding:0 10px 10px 12px;margin-top:auto}
#rtt-mc-hub .lx-a .lx-s{margin-left:auto}
#rtt-mc-hub .mc-hc :is(em,i){line-height:1.4!important}
#rtt-mc-hub .mc-hc i{margin-top:3px}
#rtt-mc-hub .mc-hc.is-star{border-color:#f0c35a;background:#fffbf0}
#rtt-mc-hub .mc-hc.lx-hit{box-shadow:0 0 0 4px rgba(255,200,87,.75);transition:box-shadow .3s}
#rtt-mc-hub .mc-hc,#rtt-mc-hub .mc-ev{scroll-margin-top:calc(var(--lx-top,62px) + 84px)}
#rtt-mc-hub .lx-bar{position:sticky;top:var(--lx-top,62px);z-index:20;display:flex;align-items:center;gap:8px;margin:0 -8px;padding:9px 8px;background:rgba(255,255,255,.96);border-radius:0 0 18px 18px}
#rtt-mc-hub .lx-bar input{flex:1 1 0;min-width:0;height:50px;box-sizing:border-box;font:inherit;font-size:16px;padding:0 18px;border-radius:999px;border:2px solid var(--line,#e6e0da);background:#fff}
#rtt-mc-hub .lx-t{all:unset;box-sizing:border-box;cursor:pointer;flex:none;display:inline-flex;align-items:center;gap:7px;height:50px;padding:0 17px;border-radius:999px;border:2px solid var(--line,#e6e0da);background:#fff;color:#13224a;font-weight:800;font-size:15px;white-space:nowrap}
#rtt-mc-hub .lx-t svg{width:20px;height:20px;fill:#ffc857;color:#c98a00}
#rtt-mc-hub .lx-t[aria-pressed=true]{background:#13224a;border-color:#13224a;color:#fff}
#rtt-mc-hub .lx-sur{gap:4px;background:#13224a;border-color:#13224a;color:#fff}
#rtt-mc-hub .lx-chips{margin:6px 0 16px!important}
#rtt-mc-hub .lx-say{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 16px;padding:11px 16px;border-radius:16px;background:#fff6dd;color:#4a3710;font-weight:700;font-size:16px;line-height:1.4}
#rtt-mc-hub .lx-say button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:#13224a;color:#fff;font-weight:800;font-size:15px}
#mc-grid.lx-mine>.mc-hc:not(.is-star),#mc-grid.lx-mine>aside,#mc-grid.lx-mine>.lx-game{display:none!important}
#rtt-mc-hub .lx-game{scroll-margin-top:calc(var(--lx-top,62px) + 84px);grid-column:1/-1;box-sizing:border-box;margin:6px 0;padding:26px 28px;border-radius:26px;color:#fff;background:radial-gradient(1.500px 1.500px at 12% 22%,#fff 50%,transparent 51%),radial-gradient(1.200px 1.200px at 78% 16%,#fff 50%,transparent 51%),radial-gradient(1.500px 1.500px at 90% 62%,#fff 50%,transparent 51%),radial-gradient(1.200px 1.200px at 46% 10%,#fff 50%,transparent 51%),radial-gradient(1.200px 1.200px at 30% 84%,#fff 50%,transparent 51%),linear-gradient(160deg,#0e1836,#1f3266)}
#rtt-mc-hub .lx-game h2{margin:0 0 6px!important;font-size:clamp(23px,4vw,31px)!important;line-height:1.15!important;color:#fff!important}
#rtt-mc-hub .lx-game p{margin:0 0 14px!important;color:#dfe6fb!important;font-size:17px!important;line-height:1.5!important}
#rtt-mc-hub .lx-game .lx-k{margin:0 0 6px!important;font-size:12.500px!important;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#ffc857!important}
#rtt-mc-hub .lx-go{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;border-radius:999px;background:#ffc857;color:#13224a;font-weight:800;font-size:17px;box-shadow:0 3px 0 #c9962b}
#rtt-mc-hub .lx-w{display:flex;align-items:center;gap:14px;margin:4px 0 16px}
#rtt-mc-hub .lx-w b{display:block;font-size:clamp(25px,5vw,38px);line-height:1.2;color:#fff;overflow-wrap:anywhere}
#rtt-mc-hub .lx-w i{font-style:normal;color:#ffd88a;font-size:16px}
#rtt-mc-hub .lx-w .lx-b{flex:none}
#rtt-mc-hub .lx-os{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#rtt-mc-hub .lx-o{all:unset;box-sizing:border-box;cursor:pointer;min-height:54px;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px 12px;border-radius:16px;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;font-weight:800;font-size:17px;line-height:1.25}
#rtt-mc-hub .lx-o:hover{border-color:#ffc857}
#rtt-mc-hub .lx-o.y{background:#2e8b5e;border-color:#7fe0b0}
#rtt-mc-hub .lx-o.n{background:#8f3329;border-color:#f3a398}
#rtt-mc-hub .lx-o[disabled]{cursor:default}
#rtt-mc-hub .lx-f{min-height:50px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:14px;font-weight:700}
#rtt-mc-hub .lx-f a,#rtt-mc-hub .lx-m a{color:#ffd88a!important;text-decoration:underline;text-underline-offset:3px;font-weight:800}
#rtt-mc-hub .lx-m{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 18px}
#rtt-mc-hub .mc-hero:not(:has(.xn-live))::after{content:"";display:block;height:122px}
#rtt-mc-hub .mc-hero .mc-g__s{max-width:46ch}
#rtt-mc-hub .lx-spot{position:relative;z-index:3;box-sizing:border-box;max-width:660px;margin:14px 0 16px;padding:18px 20px 20px;border-radius:22px;border:1px solid rgba(255,255,255,.22);background:rgba(10,18,44,.62)}
#rtt-mc-hub .lx-spot p{margin:0!important}
#page .content-wrapper:has(#rtt-mc-hub){padding-top:20px!important}
#rtt-mc-hub .lx-top{position:relative;z-index:3}
#rtt-mc-hub .lx-pv{display:none}
#rtt-mc-hub .lx-now{display:flex;align-items:center;gap:8px;min-height:24px;font-size:15px!important;line-height:1.35!important;font-weight:800;color:#ffd9d2!important}
#rtt-mc-hub .lx-now:not(:empty)::before{content:"";flex:none;width:9px;height:9px;border-radius:50%;background:#ff5a4d}
#rtt-mc-hub .lx-now.soon{color:#dfe6fb!important}
#rtt-mc-hub .lx-now.soon::before{background:#ffc857!important}
@media (min-width:1000px){
#rtt-mc-hub .lx-top{display:grid;grid-template-columns:minmax(0,1fr) 212px;gap:44px;align-items:start;padding-right:26px}
#rtt-mc-hub .lx-top .lx-spot{max-width:none;margin-right:0}
#rtt-mc-hub .lx-pv{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:212px;margin-top:8px;transform:rotate(3deg);transition:transform .2s}
#rtt-mc-hub .lx-pv:hover{transform:rotate(0) scale(1.03)}
#rtt-mc-hub .lx-pv:focus-visible{outline:3px solid #ee7b6c;outline-offset:4px}
#rtt-mc-hub .lx-pv canvas{display:block;width:212px;height:265px;border-radius:12px;border:3px solid #fff;box-shadow:0 12px 30px rgba(0,0,0,.45)}
}
#rtt-mc-hub .lx-spot__in{box-sizing:border-box;height:144px;overflow:hidden;transition:opacity .25s}
#rtt-mc-hub .lx-spot__in.sw{opacity:0}
#rtt-mc-hub .lx-spot__l a{color:#ffc857!important;font-size:15px;font-weight:800;text-decoration:underline;text-underline-offset:3px}
#rtt-mc-hub .lx-spot .lx-spot__g{font-size:clamp(29px,6vw,44px)!important;line-height:1.2!important;font-weight:800;color:#fff!important;overflow-wrap:anywhere}
#rtt-mc-hub .lx-spot .lx-spot__p{font-size:17px!important;line-height:1.4!important;color:#dfe6fb!important}
#rtt-mc-hub .lx-spot__b{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
#rtt-mc-hub .lx-sb{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 20px;border-radius:999px;font-weight:800;font-size:16px;color:#fff;border:2px solid rgba(255,255,255,.4)}
#rtt-mc-hub .lx-sb svg{width:22px;height:22px}
#rtt-mc-hub .lx-sb[hidden]{display:none!important}
#rtt-mc-hub .lx-w2{display:none}
#rtt-mc-hub .lx-sb.lx-h{background:#ffc857;border-color:#ffc857;color:#13224a}
#rtt-mc-hub .lx-sb:focus-visible{outline:3px solid #ee7b6c;outline-offset:2px}
${CARD_CSS}
#rtt-mc-hub .lx-pr{margin:0 0 12px}
#rtt-mc-hub .lx-pr .lx-go{background:#13224a;color:#fff;box-shadow:none}
#rtt-mc-hub .lx-more{display:none}
@media (max-width:767px){
#rtt-mc-hub .lx-q{grid-template-columns:minmax(0,1fr)}
#rtt-mc-hub .mc-hubgrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
#rtt-mc-hub .mc-hc__l{padding:13px 12px 8px!important}
#rtt-mc-hub .mc-hc b{font-size:18px!important;overflow-wrap:anywhere}
#rtt-mc-hub .mc-hc small{letter-spacing:.06em!important}
#rtt-mc-hub .mc-hc__e{padding:9px 12px 10px!important}
#rtt-mc-hub .lx-a{padding:0 6px 8px 8px;gap:2px}
#rtt-mc-hub .lx-bar input{padding:0 14px}
#rtt-mc-hub .lx-t{padding:0 12px;height:48px}
#rtt-mc-hub .lx-t span{display:none}
#rtt-mc-hub .lx-chips{flex-wrap:nowrap!important;overflow-x:auto;margin:4px -23px 14px!important;padding:2px 23px 6px;scrollbar-width:none}
#rtt-mc-hub .lx-chips::-webkit-scrollbar{display:none}
#rtt-mc-hub .lx-chips .mc-f{flex:none;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center}
#rtt-mc-hub .lx-game{padding:22px 18px}
#rtt-mc-hub .mc-hero:not(:has(.xn-live))::after{height:122px}
#rtt-mc-hub .lx-spot{padding:14px 16px 16px;margin:12px 0}
#rtt-mc-hub .lx-spot__in{height:164px}
#rtt-mc-hub .lx-spot__b{gap:8px;flex-wrap:nowrap}
#rtt-mc-hub .lx-spot .lx-sb{padding:0 6px;font-size:15.500px;flex:1 1 0;min-width:0;gap:6px}
#rtt-mc-hub .lx-spot .lx-w1{display:none}
#rtt-mc-hub .lx-spot .lx-w2{display:inline}
#rtt-mc-hub .mc-hero .mc-btns .mc-btn.alt{display:none!important}
html.lx #rtt-mc-hub .mc-ev:not(.is-open):not(:target) .mc-ev__ci{display:none!important}
html.lx #rtt-mc-hub .mc-ev:not(.is-open):not(:target) .lx-more{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;font-weight:800;font-size:15px;color:#b8443a;text-decoration:underline;text-underline-offset:3px}
}
@media (max-width:379px){#rtt-mc-hub .lx-spot__in{height:178px}}
@media (prefers-reduced-motion:reduce){#rtt-mc-hub .lx-h.on{animation:none}}
#rtt-mc-hub .mc-evgrid>aside.rtt-ad--mv{margin:0 0 14px;text-align:center;break-inside:avoid}
#mc-ev.lx-f>aside.rtt-ad--mv{display:none!important}
html.lx-stuck .rtl-ms{display:none!important}
#lx-print{display:none}
@media print{html.lx-pr>body>*:not(#lx-print){display:none!important}html.lx-pr>body>#lx-print{display:block!important;font:13px/1.35 system-ui,"Noto Sans",sans-serif;color:#000}#lx-print h1{font-size:21px;margin:0 0 3px}#lx-print p{margin:0 0 10px}#lx-print table{width:100%;border-collapse:collapse}#lx-print td,#lx-print th{border:1px solid #bbb;padding:4px 7px;text-align:left}#lx-print tr{break-inside:avoid}#lx-print a{color:#000;text-decoration:none}}
</style>`;

export const PLUS_JS = `<script data-cfasync="false" id="rtt-lx-js">(function(w,d){
var R=d.documentElement,g=d.getElementById("mc-grid"),hub=d.getElementById("rtt-mc-hub"),q=d.getElementById("mc-q");if(!g||!hub)return;R.classList.add("lx");
var OPT=[],OPTL="Language",cards=[].slice.call(g.querySelectorAll(":scope>.mc-hc")),by={},K="rtt-mc-stars",S={},say=d.getElementById("lx-say"),num=d.getElementById("lx-n"),game=d.getElementById("lx-game");
${UTIL_JS}
cards.forEach(function(c){var b=c.querySelector("b"),m=c.querySelector("em"),a=c.querySelector(".mc-hc__l");by[c.dataset.k]={k:c.dataset.k,c:c,n:c.querySelector("small").textContent,t:b.textContent,l:b.lang,r:b.dir,m:m?m.textContent:"",p:c.querySelector("i").textContent,v:c.dataset.v||"",h:a.getAttribute("href")};OPT.push([c.dataset.k,by[c.dataset.k].n])});
function wire(){[].forEach.call(hub.querySelectorAll(".lx-h"),function(b){var x=by[b.dataset.k];b.hidden=!(x&&voice(x.v))})}
function speak(x,btn){var v=voice(x.v);if(!v)return false;try{w.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(x.t);u.voice=v;u.lang=v.lang;u.rate=.8;
if(btn){btn.classList.add("on");u.onend=u.onerror=function(){btn.classList.remove("on")}}w.speechSynthesis.speak(u)}catch(e){return false}return true}
try{w.speechSynthesis.onvoiceschanged=wire}catch(e){}
try{(JSON.parse(localStorage.getItem(K))||[]).forEach(function(k){if(by[k])S[k]=1})}catch(e){}
function count(){return Object.keys(S).length}
function paint(first){var n=count();num.textContent=n;num.parentNode.setAttribute("aria-label","Show the languages I can say: "+n+" of "+cards.length);
cards.forEach(function(c){var on=!!S[c.dataset.k],b=c.querySelector(".lx-s");c.classList.toggle("is-star",on);b.setAttribute("aria-pressed",on)});
var mine=g.classList.contains("lx-mine");say.hidden=!n&&!mine;if(say.hidden)return;var next=[5,10,25,50,103].find(function(x){return x>n});
say.firstChild.textContent=!n?"Tap the star on a card when you can say it. Your languages show up here.":n===cards.length?"You can say Merry Christmas in every language here.":"You can say Merry Christmas in "+n+(n===1?" language":" languages")+". Next goal: "+next+".";say.lastChild.hidden=!n}
function toggle(k){if(S[k])delete S[k];else{S[k]=1;ga("mc_star",{language:k,total:count()})}try{localStorage.setItem(K,JSON.stringify(Object.keys(S)))}catch(e){}paint()}
var URL0="https://www.rallytakesthetrain.com/merry-christmas-in-different-languages";
function mine(on){g.classList.toggle("lx-mine",on);num.parentNode.setAttribute("aria-pressed",on);paint()}
function clear(){mine(false);var all=d.querySelector('.mc-f[data-r=""]');if(q&&q.value){q.value="";q.dispatchEvent(new Event("input"))}if(all&&all.getAttribute("aria-pressed")!=="true")all.click()}
function up(){var t=d.getElementById("lx-list").getBoundingClientRect().top;if(t<0)w.scrollTo(0,w.scrollY+t-top()+1)}
function filt(){if(g.classList.contains("lx-mine"))mine(false);var some=cards.some(function(c){return c.hidden}),ev=d.getElementById("mc-ev");if(game)game.hidden=some;if(ev)ev.classList.toggle("lx-f",some);up()}
hub.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;var x=by[b.dataset.k];
if(b.classList.contains("lx-h")&&x){speak(x,b);if(b.closest(".lx-spot"))hold=1;ga("mc_hear",{language:x.k,place:b.closest(".lx-spot")?"spot":b.closest(".lx-q")?"quick":b.closest(".lx-game")?"game":"card"})}
else if(b.id==="lx-next-s"){hold=1;spot(1);ga("mc_spot_next",{language:cur})}
else if(b.id==="lx-card-s"||b.classList.contains("lx-pv")){hold=1;openCard(cur,"spot")}
else if(b.classList.contains("lx-c")&&x)openCard(x.k,"list")
else if(b.classList.contains("lx-s")&&x)toggle(x.k);
else if(b.id==="lx-mine"){var on=!g.classList.contains("lx-mine");if(on)clear();mine(on);up();if(on)ga("mc_stars_open",{total:count()})}
else if(b.id==="lx-sur"){clear();if(game)game.hidden=false;var p=cards.filter(function(c){return !S[c.dataset.k]});if(!p.length)p=cards;var vo=p.filter(function(c){return voice(c.dataset.v)});if(vo.length)p=vo;var c=p[Math.floor(Math.random()*p.length)],y=by[c.dataset.k];
c.scrollIntoView({block:"center",behavior:calm()?"auto":"smooth"});c.classList.add("lx-hit");setTimeout(function(){c.classList.remove("lx-hit")},3200);speak(y,c.querySelector(".lx-h"));c.querySelector("a").focus({preventScroll:true});ga("mc_surprise",{language:y.k})}
else if(b.id==="lx-share"){var n=count(),t="I can say Merry Christmas in "+n+(n===1?" language":" languages")+". How many can you say?",u=URL0;ga("mc_share",{total:n});send(t,u,b)}
else if(b.id==="lx-gs"){ga("mc_game_share",{score:G.ok});send("I got "+G.ok+" of 5 in Guess the language, Merry Christmas edition. Can you beat me?",URL0+"#lx-game",b)}
else if(b.id==="lx-print-b")prt();
else if(b.classList.contains("lx-more"))b.closest(".mc-ev").classList.add("is-open");
else if(b.classList.contains("lx-play"))play();
else if(b.classList.contains("lx-o"))answer(b);
else if(b.classList.contains("lx-next"))ask()});
// after the page's own filter, which runs on the same events
function soon(){setTimeout(filt,0)}if(q)q.addEventListener("input",soon);[].forEach.call(d.querySelectorAll(".mc-f"),function(b){b.addEventListener("click",soon)});
function top(){var h=d.getElementById("header");return h?Math.max(0,Math.round(h.getBoundingClientRect().bottom)):0}
function setTop(){var h=d.getElementById("header");if(h)R.style.setProperty("--lx-top",h.offsetHeight+"px")}
setTop();try{new ResizeObserver(setTop).observe(d.getElementById("header"))}catch(e){}
// the first screen: one greeting at a time
var sp=d.getElementById("lx-spot"),cur="spanish",hold=0,seq=${JSON.stringify(QUICK)}.filter(function(k){return by[k]}),si=0,ZN=${JSON.stringify(ZONES)},zo={},now=sp&&sp.querySelector(".lx-now"),pv=d.querySelector(".lx-pv"),big=!!(w.matchMedia&&w.matchMedia("(min-width:1000px)").matches);
${WHEN_JS}
ZN.forEach(function(z){zo[z[0]]=z});
(function(){var on=ZN.map(function(z){return [z[0],wait(z[2])]}).filter(function(a){return by[a[0]]&&timely(a[1])});if(!on.length)return;var a=on.filter(function(x){return x[1]<=0}).sort(function(p,q){return q[1]-p[1]}),b=on.filter(function(x){return x[1]>0}).sort(function(p,q){return p[1]-q[1]});
seq=a.slice(0,6).concat(b.slice(0,a.length?4:10),a.slice(6),b.slice(a.length?4:10)).map(function(x){return x[0]});cur=seq[0]})();
function when(k){var z=zo[k],m=z?wait(z[2]):null;if(!now)return;now.classList.toggle("soon",m>0);now.textContent=timely(m)?says(z,m):""}
// the box keeps one height, so nothing below it moves: a long greeting gets smaller type
function fitSpot(){var i=sp.querySelector(".lx-spot__in"),t=i.querySelector(".lx-spot__g"),p=i.querySelector(".lx-spot__p"),z;t.style.removeProperty("font-size");p.style.removeProperty("font-size");z=parseFloat(w.getComputedStyle(t).fontSize)||30;
while(i.scrollHeight>i.clientHeight+1&&z>17){z-=1.500;t.style.setProperty("font-size",z+"px","important");if(z<24)p.style.setProperty("font-size","15px","important")}}
function spot(step){if(!sp)return;si+=step;if(si>=seq.length)seq.push(mix(Object.keys(by).filter(function(k){return seq.indexOf(k)<0&&by[k].t.length<26}))[0]||seq[0]);cur=seq[si]||seq[0];var x=by[cur],i=sp.querySelector(".lx-spot__in"),h=sp.querySelector(".lx-h");
i.classList.add("sw");setTimeout(function(){var a=i.querySelector("a"),t=i.querySelector(".lx-spot__g");a.textContent=x.n;a.setAttribute("href",x.h);t.textContent=x.t;t.lang=x.l;t.dir="auto";t.style.textAlign="left";i.querySelector(".lx-spot__p").textContent=(x.m?x.m+". ":"")+x.p;h.dataset.k=x.k;h.hidden=!voice(x.v);when(cur);mini();fitSpot();i.classList.remove("sw")},step?230:0)}
if(sp&&!calm())setInterval(function(){if(hold||d.hidden||w.scrollY>500||sp.contains(d.activeElement)||sp.matches(":hover"))return;spot(1)},4200);
if(sp)spot(0);setInterval(function(){when(cur)},2e4);
function mini(){if(big&&pv)paintCard(pv.querySelector("canvas"),by[cur],"night","")}
${CARD_JS}
// phones: the Christmas Live strip under the header steps aside while the search bar is stuck there
var list=d.getElementById("lx-list"),tick=0;function stuck(){tick=0;var b=list.getBoundingClientRect(),t=top();R.classList.toggle("lx-stuck",b.top<=t+44&&b.bottom>t+120)}
w.addEventListener("scroll",function(){if(!tick){tick=1;w.requestAnimationFrame(stuck)}},{passive:true});
// the game: only greetings that belong to one language here
var seen={},pool,G;cards.forEach(function(c){var t=by[c.dataset.k].t.toLowerCase();seen[t]=(seen[t]||0)+1});pool=Object.keys(by).filter(function(k){return seen[by[k].t.toLowerCase()]===1});
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var box=game&&game.querySelector(".lx-in");
function play(){G={i:0,ok:0,miss:[],qs:mix(pool).slice(0,5)};ga("mc_game_start");ask()}
function ask(){if(G.i>=5)return end();var x=by[G.qs[G.i]],o=mix([x.k].concat(mix(pool.filter(function(k){return k!==x.k})).slice(0,3)));
box.innerHTML='<p class="lx-k">Question '+(G.i+1)+' of 5</p><h2 tabindex="-1">Which language is this?</h2><div class="lx-w">'+(voice(x.v)?'<button type="button" class="lx-b lx-h" data-k="'+x.k+'" aria-label="Hear it">'+${JSON.stringify(SPK)}+'</button>':'')+'<div><b lang="'+esc(x.l)+'"'+(x.r?' dir="'+esc(x.r)+'"':'')+'>'+esc(x.t)+'</b>'+(x.m?'<i>'+esc(x.m)+'</i>':'')+'</div></div><div class="lx-os">'+o.map(function(k){return '<button type="button" class="lx-o" data-o="'+k+'">'+esc(by[k].n)+'</button>'}).join("")+'</div><div class="lx-f" aria-live="polite"></div>';
box.querySelector("h2").focus({preventScroll:true})}
function answer(b){var x=by[G.qs[G.i]],ok=b.dataset.o===x.k;[].forEach.call(box.querySelectorAll(".lx-o"),function(o){o.disabled=true;if(o.dataset.o===x.k)o.classList.add("y")});if(ok)G.ok++;else{b.classList.add("n");G.miss.push(x.k)}
G.i++;box.querySelector(".lx-f").innerHTML='<span>'+(ok?"Yes, that is ":"That one is ")+esc(x.n)+'. Say it like this: '+esc(x.p)+'</span><button type="button" class="lx-go lx-next">'+(G.i<5?"Next question":"See my score")+'</button>';box.querySelector(".lx-next").focus({preventScroll:true})}
function end(){var n=G.ok;ga("mc_game_done",{score:n});box.innerHTML='<p class="lx-k">Guess the language</p><h2 tabindex="-1">You got '+n+' of 5</h2><p>'+(n===5?"Rally tips his Santa hat to you.":n>2?"Nicely done. Rally is wagging his tail.":"These are tricky. Every round is different, so try again.")+'</p>'+(G.miss.length?'<p>Learn the ones you missed:</p><div class="lx-m">'+G.miss.map(function(k){return '<a href="'+by[k].h+'">Merry Christmas in '+esc(by[k].n)+'</a>'}).join("")+'</div>':'')+'<button type="button" class="lx-go lx-play">Play again</button> <button type="button" class="lx-sb" id="lx-gs">Challenge a friend</button>';box.querySelector("h2").focus({preventScroll:true})}
function prt(){var t=d.querySelector("#rtt-mc-hub table.mc-t");if(!t)return;var o=d.getElementById("lx-print");if(o)o.remove();o=d.createElement("div");o.id="lx-print";o.innerHTML="<h1>Merry Christmas in "+cards.length+" languages</h1><p>rallytakesthetrain.com. The part in capital letters is the one to say louder.</p>";o.appendChild(t.cloneNode(true));d.body.appendChild(o);R.classList.add("lx-pr");ga("mc_print");
var off=function(){R.classList.remove("lx-pr");w.removeEventListener("afterprint",off)};w.addEventListener("afterprint",off);w.print()}
function late(){[].forEach.call(d.querySelectorAll("#mc-ev .mc-ev"),function(s){var n=s.querySelectorAll(".mc-ev__ci li").length;if(!n||s.querySelector(".lx-more"))return;var b=d.createElement("button");b.type="button";b.className="lx-more";b.textContent="Show "+n+(n===1?" city":" cities");s.appendChild(b)});
var ev=d.getElementById("mc-ev"),l=ev?[].slice.call(ev.querySelectorAll(":scope>.mc-ev")):[];
if(l.length>12&&w.innerWidth<768&&!w.rttNoAds&&!R.classList.contains("rtt-adfree")&&!R.classList.contains("rtt-kids-mode")){var gap=Math.max(900,Math.round((w.innerHeight||800)*1.1)),y0=l.map(function(e){return e.offsetTop}),last=y0[0],at=[],end=ev.offsetTop+ev.offsetHeight;
l.forEach(function(e,i){if(i&&y0[i]-last>=gap&&end-y0[i]>600){at.push(e);last=y0[i]}});at.forEach(function(e){var a=d.createElement("aside");a.className="rtt-ad rtt-ad--mv mv-ad-slot";a.setAttribute("aria-label","Advertisement");ev.insertBefore(a,e)})}
if(big&&pv){var go=function(){loadArt();mini()};try{d.fonts.load("600 90px Fraunces").then(go,go)}catch(e){go()}}
var m=/^#card(?:-([a-z-]+))?$/.exec(location.hash);if(m)openCard(by[m[1]]?m[1]:cur,"link")}
paint();wire();setTimeout(wire,800);if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",late);else late();
})(window,document);</script>`;

const GAME = '<section class="lx-game" id="lx-game" data-mv-skip aria-label="Guess the language"><div class="lx-in"><p class="lx-k">Guess the language</p><h2>Can you tell where it is from?</h2><p>Five greetings from around the world. Pick the language each one belongs to.</p><button type="button" class="lx-go lx-play">Play</button></div></section>';
const btn = (cls, k, label, icon, extra = "") => `<button type="button" class="lx-b ${cls}" data-k="${k}" aria-label="${label}" title="${label}"${extra}>${icon}</button>`;

export function langHubPlus(html, path) {
  const s = String(html || "");
  if (!PLUS_ON || path !== PLUS_PATH || s.includes('id="rtt-lx-js"')) return s;
  try {
    const h = s.indexOf("</head>"), a = s.indexOf('<div class="mc-hub-tools">'), gs = s.indexOf('<div class="mc-hubgrid" id="mc-grid">', a), ns = s.indexOf('<p id="mc-none"', gs);
    const ge = s.lastIndexOf("</div>", ns), ne = s.indexOf("</p>", ns) + 4, tools = s.slice(a, gs), input = (tools.match(/<input\b[^>]*id="mc-q"[^>]*>/) || [])[0];
    if (h < 0 || a < h || gs < 0 || ns < 0 || !input) return s;
    const open = '<div class="mc-hubgrid" id="mc-grid">', parts = s.slice(gs + open.length, ge).split(/(?=<(?:a|div) class="mc-hc")/).filter((x) => x.trim());
    const info = {}, cards = parts.map((c) => {
      const m = c.match(/href="((?:https:\/\/www\.rallytakesthetrain\.com)?\/merry-christmas\/([a-z0-9-]+))"/), k = m && m[2], name = (c.match(/<small>([^<]*)<\/small>/) || [])[1], b = c.match(/<b\b[^>]*>([^<]*)<\/b>/), p = (c.match(/<i>([^<]*)<\/i>/) || [])[1];
      if (!k || !name || !b) throw new Error("card not read: " + c.slice(0, 80));
      info[k] = { href: m[1], name, b: b[0], p };
      const act = '<div class="lx-a">' + btn("lx-h", k, `Hear Merry Christmas in ${name}`, SPK, " hidden") + btn("lx-c", k, `Make a card in ${name}`, ENV) + btn("lx-s", k, `I can say it in ${name}`, STR, ' aria-pressed="false"') + "</div>";
      const data = ` data-k="${k}"` + (TTS[k] ? ` data-v="${TTS[k]}"` : "");
      if (c.startsWith("<a ")) {   // a card that is one link: the same card as the others, so it can hold buttons
        const t = c.match(/^<a class="mc-hc" href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/); if (!t) throw new Error("card shape " + k);
        return `<div class="mc-hc"${t[2]}${data}><a class="mc-hc__l" href="${t[1]}">${t[3]}</a>${act}</div>`;
      }
      const i = c.indexOf("</a>") + 4;
      return c.slice(0, i).replace('<div class="mc-hc"', '<div class="mc-hc"' + data) + act + c.slice(i);
    });
    if (cards.length < 50) return s;
    cards.splice(GAME_AFTER, 0, GAME);
    const bar = '<div id="lx-list"><div class="lx-bar">' + input.replace(/placeholder="[^"]*"/, 'placeholder="Search languages"') + `<button type="button" class="lx-t" id="lx-mine" aria-pressed="false">${STR}<b id="lx-n">0</b><span>I can say</span></button><button type="button" class="lx-t lx-sur" id="lx-sur" aria-label="Surprise me">Surprise<span>me</span></button></div>`
      + tools.replace(input, "").replace('class="mc-hub-tools"', 'class="mc-hub-tools lx-chips"') + '<div class="lx-say" id="lx-say" hidden><span aria-live="polite"></span><button type="button" id="lx-share">Share</button></div>';
    let before = s.slice(h, a), after = s.slice(ne);
    const mid = s.slice(ge + 6, ne);   // the ad script, then "No language matches"
    if (QUICK.every((k) => info[k])) before = before.replace(/(<div class="rtt-post__tldr"><p class="rtt-post__tldr-k">Quick answer<\/p>)<ul>[\s\S]*?<\/ul>/, (m, a1) => a1 + '<ul class="lx-q">' + QUICK.map((k) => { const x = info[k]; return `<li><a href="${x.href}">${x.name}</a><span>${x.b.replace(/^<b\b/, "<strong").replace("</b>", "</strong>")}<em>${x.p}</em></span>${btn("lx-h", k, `Hear Merry Christmas in ${x.name}`, SPK, " hidden")}</li>`; }).join("") + "</ul>");
    before = before.replace("Tap any language to hear it, see how to say it, and learn how kids celebrate there.", "Hear it, learn to say it, and send it as a card.");
    // the top ad goes up to right under the hero, as on the language pages (the first screen is taller now)
    const ad = (before.match(/<aside class="rtt-ad rtt-ad--mv mv-ad-slot rtt-lh-top"[^>]*><\/aside>/) || [])[0], he = ad ? before.indexOf("</section>", before.indexOf('<section class="mc-hero"')) : -1;
    if (he > 0) { before = before.replace(ad, ""); before = before.slice(0, he + 10) + ad + before.slice(he + 10); }
    const sx = info.spanish;
    if (sx) before = before.replace(/(<section class="mc-hero"[\s\S]*?)(<div class="mc-btns">)/, (m, a1, b1) => a1 + `<div class="lx-top"><div class="lx-spot" id="lx-spot"><div class="lx-spot__in"><p class="lx-now"></p><p class="lx-spot__l"><a href="${sx.href}">${sx.name}</a></p><p class="lx-spot__g" lang="es">${sx.b.replace(/<[^>]+>/g, "")}</p><p class="lx-spot__p">${sx.p}</p></div><div class="lx-spot__b"><button type="button" class="lx-sb lx-h" data-k="spanish" hidden aria-label="Hear it">${SPK}<span class="lx-w1">Hear it</span><span class="lx-w2">Hear</span></button><button type="button" class="lx-sb" id="lx-card-s" aria-label="Make a card">${ENV}<span class="lx-w1">Make a card</span><span class="lx-w2">Card</span></button><button type="button" class="lx-sb" id="lx-next-s">Next</button></div></div><button type="button" class="lx-pv" aria-label="Make this card"><canvas width="636" height="795"></canvas></button></div>` + b1);
    after = after.replace('<details class="mc-tbl">', '<div class="lx-pr"><button type="button" class="lx-go" id="lx-print-b">Print the list</button></div><details class="mc-tbl">');
    return s.slice(0, h) + PLUS_CSS + before + bar + open + cards.join("") + "</div>" + mid + "</div>" + PLUS_JS + after;
  } catch (e) { console.log("lang hub plus", e && e.message); return s; }
}
