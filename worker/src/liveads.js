/* An ad between videos in the Christmas Live player (Dec 16 2026; a Mediavine ad since Dec 18 2026).

   Dec 18 2026, Mediavine launch day. AdSense came off the site that morning, and this card only showed when AdSense's
   script was there, so no ad was showing between videos. Matt: "make sure it is a mediavine ad between videos".
   The card is the same card with the same ways to continue; what is inside it changed:
   - the ad is one of the site's Mediavine slots (aside.rtt-ad.rtt-ad--mv.mv-ad-slot), the kind Mediavine's launch team
     reviewed. Mediavine's own script fills it (tried on the live page: a 300x250 arrived within a few seconds) and
     refreshes it. Nothing here asks any ad network for anything, and this file never loads an ad script.
   - there is one slot for the whole visit to the player. It stays in the card between videos, so from the second card
     on the ad is already there and the card never waits. (The AdSense card made and threw away a unit each time.)
   - the card shows only when Mediavine's script is on the page. If the slot is still empty after a few seconds the card
     goes away by itself, and after two empty tries in a row no more cards are shown on that page view.
   - the ad is never cropped: on a screen too short for the card (under 560px of player) no card is shown.
   The rest of this note is the Dec 16 design, which still holds, with "Google" read as "the ad".

   Matt: "on christmas live can we add an ad between every swipe like how we are already showing the one that go to
   gift guides? dont break it", with an AdSense in-feed unit (client ca-pub-9969492367151468, slot 8923300643, layout
   key -hh+z+68-1u-8p).

   The player (the full screen videos you swipe through) belongs to the rally-social Worker's embed.js, which is not in
   this repo. This file does not change it and does not call into it. It watches it from outside:
   - the player sets a new aria-label on its window (.rgm) each time it shows a video. That is the signal for "the
     visitor moved to another video".
   - on that signal an ad card covers the stage: the word "Advertisement", Google's in-feed unit, and one button,
     "Next video". The video underneath is paused once it has started (pausing only after "playing" keeps the player's
     own stall watchdogs quiet; the player already expects pauses, a tap on the video does the same) and muted until
     then. "Next video", a swipe up on the card, or the down/right arrow puts the card away and plays the video from
     the start with its sound as it was.
   - the first video of a visit to the player has no ad in front of it. After that the card follows LA_GAPS
     (__rttLaGaps is only for the tests).
   - the ad is never on top of a playing video: Google does not allow its ads to overlap video content.
   - no fill within a few seconds, an ad blocker, or Google's script missing: the card goes away by itself and the
     video plays. The card can never be the thing that stops the videos.
   - never for pass holders or the kids view (rttAdGate and their page classes).
   If the player's markup changes (no .rgm, no .stage, no video.mv), nothing here runs.
   GA4: live_ad_view {ad_number}, live_ad_continue {method: button|swipe|key|no_fill, seconds}.
   Off switch: LA_ON. When Mediavine launches and AdSense comes off the site, set LA_ON to false. */
import { PROMO } from "./pass-promo.js";

export const LA_ON = true;
/* How many videos go by between ad cards (Dec 18 2026, Matt: "change it so they scroll 2 videos before seeing an add.
   i want the add cadance to go 2 swipes ad 3 swipes, ad 2 swipes ad, 3 swipes"), then it repeats: two videos, ad,
   three videos, ad, two, ad, three, ad. Phones and computers alike. The count carries on if the player is closed and
   opened again, and a card that could not be shown (no room, Mediavine not ready) is tried again on the next video. */
export const LA_GAPS = [2, 3];
export const LA_WARM = true;        // load the first ad while the first video plays (see warm() below)
export const LA_WARM_MS = 8000;     // give up warming after this long
export const LA_WARM_WAIT_MS = 5000; // start loading the first ad this long after the player opens if no video has started playing
export const LA_MV_SLOT = '<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>';   // the site's Mediavine slot (src/mediavine.js)
export const LA_MIN_STAGE = 560;    // px of player needed for the card with a 300x250 in Mediavine's 350px frame
export const LA_NOFILL_MS = 5000;
/* Dec 18 2026 (Matt: "on the ad screen when it stops. if they do not do anything auto scroll to the next video after 2
   seconds"). The card carries on by itself LA_AUTO_MS after its ad is on screen, unless the visitor does something
   first: a touch, a click, a key, the wheel, the mouse over the ad, or a click into the ad (the window loses focus).
   After any of those the card waits for them, as before. The count starts when the ad is really there (not while the
   slot is still empty) and stops while the tab is in the background. Next video shows the two seconds running out. */
export const LA_AUTO_MS = 2000;
export const LA_PASS_IMG = "https://www.rallytakesthetrain.com/img/book/image/upload/c_fill,w_208,h_208/f_auto,q_auto/v1791955306/Rally_Takes_The_Train_Christmas.png";   // the same file the side banners use, so it is already downloaded
export const LA_PASS_PRICE = PROMO.code ? PROMO.now : PROMO.was;

export const LA_CSS = '<style id="rtt-la-css">' + [
  ".rgm .rla{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:12px;box-sizing:border-box;padding:74px 14px 22px;background:radial-gradient(circle at 50% 30%,#16305f,#070e22 75%);color:#fff;touch-action:none}",
  ".rgm .rla[hidden]{display:none}",
  ".rgm .rla__k{margin:0;font:800 12px/1.2 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-align:center;color:#d5dcf0}",
  ".rgm .rla__box{box-sizing:border-box;min-height:110px;max-height:calc(100% - 222px);overflow:hidden;border-radius:14px;background:#fff}",
  ".rgm .rla__go{display:block;box-sizing:border-box;width:100%;min-height:52px;margin:6px 0 0;padding:12px 16px;border:0;border-radius:999px;background:#f2c14e;color:#1b1612;font:800 17px/1.2 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}",
  ".rgm .rla__go:focus-visible,.rgm .rla__pass:focus-visible{outline:3px solid #fff;outline-offset:3px}",
  ".rgm .rla__pass{position:relative;display:flex;align-items:center;gap:10px;box-sizing:border-box;width:100%;min-height:56px;margin:0;padding:8px 14px 8px 8px;border-radius:999px;overflow:hidden;background:linear-gradient(180deg,#1b5236,#123a26);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.28),0 12px 22px -14px rgba(0,0,0,.9);color:#fff!important;text-align:left;text-decoration:none!important;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .15s,filter .15s}",
  ".rgm .rla__pass:hover{filter:brightness(1.12)}.rgm .rla__pass:active{transform:translateY(1px)}",
  ".rgm .rla__pass img{flex:0 0 40px;width:40px;height:40px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #b3202a}",
  ".rgm .rla__pt{flex:1 1 auto;min-width:0;display:block}.rgm .rla__pt b{display:block;font:800 15.5px/1.15 Nunito,system-ui,sans-serif;color:#fff}.rgm .rla__pt small{display:block;margin-top:2px;font:700 12.5px/1.2 Nunito,system-ui,sans-serif;color:#f2e6c4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".rgm .rla__pass i{flex:0 0 auto;font:800 22px/1 system-ui,sans-serif;font-style:normal;color:#f2c14e}",
  ".rgm .rla__h{margin:0;font:700 13px/1.3 Nunito,system-ui,sans-serif;text-align:center;color:#d5dcf0}.rgm .rla__h2{display:none}.rgm .rla__h2 i{display:inline-block;font-style:normal;font-size:16px;line-height:1;vertical-align:-1px}",
  // phones (Matt: "mobile optimize it"): the player fills the screen there. The ad sits in the middle with room to be
  // as tall as Google makes it, the button is the last thing on the card, full width at thumb height and clear of the
  // home bar, a swipe up anywhere outside the ad continues (and the card says so), and nothing can scroll or zoom.
  "@media (max-width:640px),(pointer:coarse){",
  ".rgm .rla{justify-content:flex-start;gap:10px;padding:70px 12px calc(16px + env(safe-area-inset-bottom));overscroll-behavior:contain}",
  ".rgm .rla__k{margin-top:auto}",
  ".rgm .rla__box{min-height:120px;max-height:calc(100% - 210px);border-radius:16px}",
  ".rgm .rla__h{margin-top:auto;font-size:14px}.rgm .rla__h1{display:none}.rgm .rla__h2{display:inline}",
  ".rgm .rla__go{min-height:58px;margin:0;font-size:18.5px;box-shadow:0 14px 26px -14px rgba(0,0,0,.9),inset 0 -3px 0 rgba(0,0,0,.14);-webkit-tap-highlight-color:transparent}",
  ".rgm .rla__go:active{transform:translateY(1px)}",
  ".rgm .rla__pass{min-height:60px}.rgm .rla__pt b{font-size:16.5px}.rgm .rla__pt small{font-size:12.5px;letter-spacing:-.15px}.rgm .rla__box{max-height:calc(100% - 280px)}",
  "}",
  "@media (max-height:520px){.rgm .rla{padding-top:58px;gap:6px}.rgm .rla__k{display:none}.rgm .rla__box{min-height:90px;max-height:calc(100% - 176px)}.rgm .rla__go{min-height:46px}.rgm .rla__pass{min-height:46px;padding:4px 12px 4px 4px}.rgm .rla__pass img{flex-basis:36px;width:36px;height:36px}.rgm .rla__h{display:none}}",
  "@media (prefers-reduced-motion:reduce){.rgm .rla__go:active,.rgm .rla__pass:active{transform:none}.rgm .rla__pass{transition:none}}",
  "@media (forced-colors:active){.rgm .rla__pass{border:2px solid ButtonText}}",
  // while the card is up, the video's caption, its arrows and the swipe hint step back; the top bar (close, sound) stays
  // (Dec 16, 11:10 PM, Matt on a computer: "the arrows removed and i cant swipe past the first ad fix it": the arrows
  // stay now, and they, the wheel and a trackpad swipe all continue past the card.)
  ".rgm.rla-on .info,.rgm.rla-on .swp,.rgm.rla-on .tapsnd,.rgm.rla-on .bars{visibility:hidden}",
  // Dec 18 2026, the Mediavine slot: it is as tall as Mediavine makes it (350px around a 300x250 today) and is never
  // cropped, so the box no longer clips or caps it; on shorter screens the hint line and spare padding go first.
  ".rgm .rla .rla__box{display:flex;align-items:center;justify-content:center;min-height:250px;max-height:none;overflow:visible;background:transparent;border-radius:0}",
  ".rgm .rla .rla__box>aside.rtt-ad--mv{display:block;width:100%;margin:0;padding:0;text-align:center}",
  "@media (max-height:780px){.rgm .rla{gap:8px;padding-top:62px;padding-bottom:calc(12px + env(safe-area-inset-bottom))}.rgm .rla .rla__h{display:none}.rgm .rla .rla__k{margin-top:0}.rgm .rla .rla__go{min-height:50px;margin:0}.rgm .rla .rla__pass{min-height:48px;padding:4px 12px 4px 4px}}",
  // Phones, second pass (Dec 18 2026, Matt: "make it better"). Mediavine's frame is 350px tall around a 250px ad, so
  // 50px above and below the ad is empty. On a phone the card pulls its neighbours 24px into that empty space (the ad
  // and the frame are not resized or cropped), which makes room to keep the "Swipe up to keep watching" line and to
  // move the Advertisement label clear of the Sound and Share buttons. The gold button and the close button are
  // focused by the script for screen readers and keyboards; after a touch that focus drew a ring nobody asked for, so
  // the ring is skipped for a focus the script made on a touch screen (.rla-auto) and is back the moment a key is used.
  "@media (max-width:640px) and (min-height:650px) and (max-height:780px),(pointer:coarse) and (min-height:650px) and (max-height:780px){.rgm .rla{padding-top:68px}.rgm .rla .rla__box{margin:-24px 0}.rgm .rla .rla__k,.rgm .rla .rla__h{position:relative;z-index:1}.rgm .rla .rla__h{display:block;margin:0;font-size:13.5px}}",
  "@media (pointer:coarse){.rgm .rla-auto:focus-visible,.rgm .rla .rla-auto:focus-visible{outline:none}}",
  // (Mediavine leaves a slot at opacity:0 empty; at .01 it fills, and nothing can be seen of it)
  // the third button: a white search bar under the pass
  ".rgm .rla__find{display:flex;align-items:center;gap:10px;box-sizing:border-box;width:100%;min-height:52px;margin:0;padding:0 14px 0 16px;border:0;border-radius:999px;background:#fff;color:#14213d;font:800 16px/1.2 Nunito,system-ui,sans-serif;text-align:left;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:0 12px 22px -14px rgba(0,0,0,.9)}",
  ".rgm .rla__find svg{flex:none;width:20px;height:20px;color:#55607a}.rgm .rla__find span{flex:1 1 auto;min-width:0}.rgm .rla__find i{flex:none;font:800 22px/1 system-ui,sans-serif;font-style:normal;color:#b3202a}",
  ".rgm .rla__find:hover{background:#f6f8fb}.rgm .rla__find:active{transform:translateY(1px)}.rgm .rla__find:focus-visible{outline:3px solid #f2c14e;outline-offset:3px}",
  "@media (prefers-reduced-motion:reduce){.rgm .rla__find:active{transform:none}}@media (forced-colors:active){.rgm .rla__find{border:2px solid ButtonText}}",
  // Room for it on any screen up to 900px tall (every phone, most laptops): the card's neighbours sit 36px into the
  // empty part of Mediavine's 350px frame (50px above and below a 250px ad; the ad and frame are not resized or
  // cropped), the buttons are a little shorter, and the "keep watching" line gives up its place to the search bar.
  // That adds up to 561px, and the card only shows when the stage is at least LA_MIN_STAGE (560) tall.
  "@media (max-height:900px){.rgm .rla{gap:8px;padding-top:68px;padding-bottom:calc(8px + env(safe-area-inset-bottom))}.rgm .rla .rla__box{margin:-36px 0}.rgm .rla .rla__k{position:relative;z-index:1;margin-top:0}.rgm .rla .rla__h{display:none}.rgm .rla .rla__go{min-height:48px;margin:0;position:relative;z-index:1}.rgm .rla .rla__pass{min-height:48px;padding:4px 12px 4px 4px}.rgm .rla .rla__find{min-height:44px}}",
  // the two seconds running out along the bottom of Next video
  ".rgm .rla .rla__go{position:relative;overflow:hidden}.rgm .rla--auto .rla__go::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(27,22,18,.5);transform-origin:left center;transform:scaleX(0);animation:rla-auto " + LA_AUTO_MS + "ms linear forwards}@keyframes rla-auto{to{transform:scaleX(1)}}@media (prefers-reduced-motion:reduce){.rgm .rla--auto .rla__go::after{animation:none}}",
  ".rgm .rla.rla--warm{opacity:.01;pointer-events:none;z-index:0}",
  "html.rtt-adfree .rgm .rla,html.rtt-kids-mode .rgm .rla{display:none!important}",
].join("") + "</style>";

/* The browser side. Plain ES5. */
export const LA_JS = [
  "(function(w,d){",
  "if(w.__rttLa)return;w.__rttLa=1;",
  'var H=d.documentElement,WARM=' + (LA_WARM ? 1 : 0) + ',GAPS=w.__rttLaGaps||' + JSON.stringify(LA_GAPS) + ',since=0,gi=0,AUTO=' + LA_AUTO_MS + ',NOFILL=' + LA_NOFILL_MS + ',armed=0,moves=0,shown=0,misses=0,dead=0;',
  'function noAds(){try{if(w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}',
  'function ga(n,p){try{if(typeof w.gtag==="function")w.gtag("event",n,p)}catch(e){}}',
  // Mediavine's script must already be on the page (the site loads it for visitors who get ads); this file never loads it
  'function ready(){return armed&&!dead&&!noAds()&&!!(w.$mediavine||d.querySelector(\'script[src*="scripts.mediavine.com"]\'))}',
  "function cur(m){var vs=m.querySelectorAll(\"video.mv\");for(var i=0;i<vs.length;i++){var t=vs[i].style.transform||\"\";if(t.indexOf(\"calc(\")<0)return vs[i]}return null}",
  // focus set by the script: marked so a touch screen does not draw a ring for it; any key press shows rings again
  'function foc(el){if(!el)return;try{el.classList.add("rla-auto");el.focus({preventScroll:true});if(!el.__rlaB){el.__rlaB=1;el.addEventListener("blur",function(){el.classList.remove("rla-auto")})}}catch(e){}}',
  'd.addEventListener("keydown",function(){var a=d.querySelectorAll(".rla-auto");for(var i=0;i<a.length;i++)a[i].classList.remove("rla-auto")},true);',
  "function watch(m){",
  'if(m.__rla)return;m.__rla=1;var stage=m.querySelector(".stage");if(!stage||!m.querySelector("video.mv"))return;',
  "var first=1,card=null,box=null,v=null,wasMuted=false,t0=0,poll=0,nf=0,open=0;",
  "var au=0;function stay(){if(!au)return;clearInterval(au);au=0;if(card)card.classList.remove(\"rla--auto\")}",
  "function auto(){stay();var seen=0;au=setInterval(function(){if(!open){stay();return}if(d.hidden){seen=0;if(card)card.classList.remove(\"rla--auto\");return}var f=box&&box.querySelector(\"iframe\");if(!(f&&f.offsetHeight>40))return;if(!seen){seen=Date.now();card.classList.add(\"rla--auto\");return}if(Date.now()-seen>=AUTO){stay();shut(\"auto\")}},100)}",
  "[\"pointerdown\",\"touchstart\",\"keydown\",\"wheel\",\"blur\"].forEach(function(n){w.addEventListener(n,function(e){if(open&&(n!==\"blur\"||e.target===w))stay()},{capture:true,passive:true})});",
  "function shut(how){",
  "if(!open)return;open=0;stay();clearInterval(poll);clearTimeout(nf);m.classList.remove(\"rla-on\");if(card){card.hidden=true}",
  'ga("live_ad_continue",{method:how,seconds:Math.round((Date.now()-t0)/1000)});',
  "var x=v;v=null;if(x&&m.isConnected&&x===cur(m)){try{x.muted=wasMuted;if(x.currentTime>0)x.currentTime=0;var pr=x.play();if(pr&&pr.catch)pr.catch(function(){})}catch(e){}}",
  'foc(m.querySelector(".x"));',
  "}",
  "function build(){",
  "if(!card){card=d.createElement(\"div\");card.className=\"rla\";card.setAttribute(\"role\",\"group\");card.setAttribute(\"aria-label\",\"Advertisement\");",
  'card.innerHTML=\'<p class="rla__k">Advertisement</p><div class="rla__box"></div><p class="rla__h"><span class="rla__h1">Scroll, press an arrow or click Next video to keep watching</span><span class="rla__h2"><i aria-hidden="true">\u2303</i> Swipe up to keep watching</span></p><button type="button" class="rla__go">Next video <span aria-hidden="true">\u203a</span></button><a class="rla__pass" href="/ad-free?from=live" data-google-vignette="false"><img src="' + LA_PASS_IMG + '" width="40" height="40" alt="" decoding="async"><span class="rla__pt"><b>Remove ads for life</b><small>Christmas Event Lifetime Pass \u00b7 ' + LA_PASS_PRICE + '</small></span><i aria-hidden="true">\u203a</i></a><button type="button" class="rla__find"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg><span>Search Christmas Events</span><i aria-hidden="true">\u203a</i></button>\';',
  "stage.appendChild(card);",
  'card.querySelector(".rla__go").addEventListener("click",function(e){e.stopPropagation();shut("button")});',
  // Matt: "add remove ads with christmas lifetime pass button to it ... below next video", then "make the remove ads
  // button better when they click it make it faster to get to that page. make it more mobile optimized": the wreath,
  // two short lines and the price; it opens in the same tab (a new tab is slower to appear on a phone), and the pass
  // page itself now draws as its HTML arrives (pass-one.js).
  // Dec 18 2026 (Matt: "can we integrate the site wide search bar in the ad spot on christmas live so we can driev
  // people to search. add a thrid button that says Search Christmas Events"): the third button, shaped like the
  // site's search bar. It closes the player (the search sheet sits under it) and opens the site-wide search.
  'card.querySelector(".rla__find").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();ga("live_ad_search_click",{ad_number:shown});var x=m.querySelector(".x");try{if(x)x.click()}catch(_){}setTimeout(function(){var a=d.getElementById("rls-open");if(a)a.click();else location.href="/christmas-events-for-kids"},80)});',
  'card.querySelector(".rla__box").addEventListener("mouseenter",function(){stay()});',
  'card.querySelector(".rla__pass").addEventListener("click",function(e){e.stopPropagation();ga("live_ad_pass_click",{ad_number:shown,link_url:"/ad-free"})});',
  // the player listens for swipes and the wheel on its window: keep them on the card, and let a swipe up continue
  // (a swipe that starts on the ad itself never counts; the empty frame Mediavine leaves around it does, since on a
  // phone that frame is most of the card)
  "var ty=null,tt=0;",
  'card.addEventListener("touchstart",function(e){e.stopPropagation();ty=e.touches.length===1?e.touches[0].clientY:null;tt=Date.now()},{passive:true});',
  'card.addEventListener("touchmove",function(e){e.stopPropagation()},{passive:true});',
  'card.addEventListener("touchend",function(e){e.stopPropagation();var dy=ty!==null&&e.changedTouches[0]?e.changedTouches[0].clientY-ty:0;if((dy<-60||dy<-28&&Date.now()-tt<320)&&!(e.target.closest&&e.target.closest(".adunit,iframe")))shut("swipe");ty=null});',
  'card.addEventListener("touchcancel",function(e){e.stopPropagation();ty=null});',
  'card.addEventListener("click",function(e){e.stopPropagation()});',
  "}",
  // one Mediavine slot for the whole visit: made the first time, then left in the card for Mediavine to fill and refresh
  'box=card.querySelector(".rla__box");if(!box.querySelector(".mv-ad-slot"))box.innerHTML=\'' + LA_MV_SLOT + '\';',
  "}",
  // Matt, Dec 18 2026: "can we make it faster so ads load faster?" then "run it on page load while video 1 is
  // playing". The first card of a visit waited about 2.2 seconds for Mediavine's auction (later cards were instant,
  // the slot is kept). So the card is built as soon as the player opens, while the first video plays: it is in the
  // stage at its real size but see-through, untouchable and hidden from screen readers, which is enough for Mediavine
  // to fill the slot. The moment the ad is in (or after LA_WARM_MS) the card is put away again, so only one ad is
  // loaded ahead and Mediavine does not keep refreshing a card nobody can see. Matt chose this knowing an ad loaded
  // before it is seen can be counted before it is seen; LA_WARM = false turns it off.
  "var warmT=0;",
  "function unwarm(hide){clearInterval(warmT);warmT=0;if(!card||!card.classList.contains(\"rla--warm\"))return;card.classList.remove(\"rla--warm\");card.removeAttribute(\"aria-hidden\");try{card.inert=false}catch(e){}if(hide)card.hidden=true}",
  "function warm(){",
  "if(!WARM||card||open||!ready())return;if(stage.clientHeight&&stage.clientHeight<" + LA_MIN_STAGE + ")return;build();",
  "card.classList.add(\"rla--warm\");card.setAttribute(\"aria-hidden\",\"true\");try{card.inert=true}catch(e){}card.hidden=false;var w0=Date.now();",
  "warmT=setInterval(function(){if(!m.isConnected){clearInterval(warmT);return}var f=box.querySelector(\"iframe\");if((f&&f.offsetHeight>40)||Date.now()-w0>" + LA_WARM_MS + "){if(f)ga(\"live_ad_warm\",{ms:Date.now()-w0});unwarm(true)}},150);",
  "}",
  "function show(){",
  "if(open||!ready())return 0;if(stage.clientHeight&&stage.clientHeight<" + LA_MIN_STAGE + ")return 0;v=cur(m);if(!v)return 0;open=1;shown++;t0=Date.now();wasMuted=v.muted;try{v.muted=true}catch(e){}",
  "build();unwarm(false);",
  "card.hidden=false;m.classList.add(\"rla-on\");",
  'ga("live_ad_view",{ad_number:shown});',
  // pause the video underneath once it is really playing (not before: the player treats a video that never starts as broken)
  "var mine=v;clearInterval(poll);poll=setInterval(function(){if(!open||!m.isConnected||mine!==cur(m)){clearInterval(poll);return}try{if(!mine.paused&&mine.currentTime>0.08){mine.pause();clearInterval(poll)}}catch(e){clearInterval(poll)}},80);",
  // nothing from Mediavine in time: get out of the way; twice in a row, stop showing cards on this page view
  'clearTimeout(nf);if(box.querySelector("iframe")){misses=0}else{nf=setTimeout(function(){if(!open)return;if(box.querySelector("iframe")){misses=0;return}misses++;if(misses>=2)dead=1;shut("no_fill")},NOFILL)}',
  'foc(card.querySelector(".rla__go"));auto();return 1;',
  "}",
  // the player names its window after the video it is showing: a new name is a new video
  "new MutationObserver(function(){",
  "if(first){first=0;return}",
  "if(open){shut(\"swipe\");}",   // the player moved on by itself (it should not while the card is up): never stack cards
  "moves++;since++;if(since>=GAPS[gi%GAPS.length]&&show()){since=0;gi++}",
  '}).observe(m,{attributes:true,attributeFilter:["aria-label"]});',
  'if(!m.getAttribute("aria-label"))first=1;else first=0;',
  // Dec 18 2026 (Matt: "make speed improvements to video player"): the video comes first. The card used to be built
  // 400 ms after the player opened, which set Mediavine's auction running at the very moment the first video was
  // trying to start. Now it waits until a video in the player is actually playing (a little after, so the first
  // frames are not shared with it), or LA_WARM_WAIT_MS at the latest. It is needed two swipes later at the earliest.
  "var wd=0;function w1(){if(wd)return;wd=1;setTimeout(warm,300);setTimeout(warm,2500)}",
  "m.addEventListener(\"playing\",w1,true);setTimeout(w1," + LA_WARM_WAIT_MS + ");",
  "var v0=cur(m);if(v0&&!v0.paused&&v0.readyState>2)w1();",
  // On a computer people move on with the side arrows, the wheel or a two finger swipe on the trackpad. While the card
  // is up each of those continues (puts the card away and plays the video) instead of skipping the video underneath.
  'm.addEventListener("click",function(e){if(!open)return;var a=e.target.closest&&e.target.closest(".nav");if(!a)return;e.preventDefault();e.stopImmediatePropagation();shut("arrow")},true);',
  // A trackpad keeps sending wheel events for a second after the fingers lift. The swipe that brought this video (and
  // this card) must not also dismiss the card, and the swipe that dismisses the card must not also skip the video. So
  // only a new gesture counts (a pause of 200ms since the last wheel event, and the card up for half a second), and
  // after it the rest of that gesture is swallowed.
  "var lastW=0,quiet=0;",
  'm.addEventListener("wheel",function(e){var now=Date.now(),fresh=now-lastW>200;lastW=now;',
  "if(open){e.preventDefault();e.stopImmediatePropagation();if(fresh&&now-t0>500&&Math.abs(e.deltaY)>=8&&!(e.target.closest&&e.target.closest(\".rla__box\"))){shut(\"wheel\");quiet=now+1200}return}",
  "if(now<quiet){if(fresh){quiet=0;return}e.preventDefault();e.stopImmediatePropagation()}",
  "},{capture:true,passive:false});",
  // arrow keys go to the player through the document: while the card is up they continue instead
  'var key=function(e){if(!m.isConnected){d.removeEventListener("keydown",key,true);return}if(!open)return;if(e.key==="ArrowDown"||e.key==="ArrowRight"||e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();e.stopImmediatePropagation();shut("key")}};',
  'd.addEventListener("keydown",key,true);',
  "}",
  // the player is added to <body> when a video is opened
  'function scan(){var m=d.querySelector(".rgm");if(m)watch(m)}',
  'new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){var n=ms[i].addedNodes[j];if(n.nodeType===1&&n.classList&&n.classList.contains("rgm"))watch(n)}}).observe(d.body,{childList:true});scan();',
  "(w.rttAdGate||function(f){f()})(function(){armed=1});",
  "})(window,document);",
].join("\n");

/* Added once, just before </body>, on the Christmas Live page only (livelink.js calls this). */
export function liveAds(html) {
  const out = String(html);
  if (!LA_ON || out.includes('id="rtt-la-js"') || !out.includes('class="rally-globe"')) return out;
  const b = out.lastIndexOf("</body>");
  if (b < 0) return out;
  return out.slice(0, b) + LA_CSS + `<script data-cfasync="false" id="rtt-la-js">${LA_JS}</script>` + out.slice(b);
}
