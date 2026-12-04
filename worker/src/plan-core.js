// Create Your Christmas, the planner core (v2, Dec 3 2026). Served by this Worker at PLAN_PATH (src/plan.js), loaded on
// every page with events by the loader planInject() adds. Edit the script between the backticks directly: it is plain
// browser JavaScript (no backticks and no "${" inside, so String.raw keeps it byte for byte). Live v1 was
// rtt-plan-core-1i.js, a Squarespace file; v2 replaces it.
export const PLAN_CORE_JS = String.raw`/* Rally Takes the Train: Create Your Christmas (v2, Dec 2026)
v2: runs on every page with events (city guides old and new, event pages, Christmas trains, Christmas Eve services),
an Add button on every event card, no event added for the parent unasked, a plain explanation of how it works,
and the bar stays with the parent on every page once they have a plan. Served by the rtt-hreflang Worker
(worker/src/plan-core.js), loaded by the loader the Worker puts on every page.
One script for every city page and every event page. It finds the events on the page,
adds an "Add to my plan" button to each, and keeps the plan in the browser.
Config (optional, set before this script): window.RTT_PLAN_CONFIG = { hook: 'https://hooks.zapier.com/...' } */
(function () {
'use strict';
if (window.RallyPlan) return;
var CFG = window.RTT_PLAN_CONFIG || {};
var KEY = 'rtt-plan-v1';
/* Saving a plan subscribes the parent through the same Zapier hook as the site's email gate.
On a local test host nothing is sent unless CFG.sendOnLocal is true. CFG.hook = false turns sending off. */
var HOOK = CFG.hook === false ? '' : (CFG.hook || 'https://hooks.zapier.com/hooks/catch/29219243/49kh13v/');
var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || /\.(localhost|test)$/.test(location.hostname);
var TESTSEND = false; try { TESTSEND = localStorage.getItem('rtt-plan-send-local') === '1'; } catch (e) { }   // one-off real test from a local host
var LIVE = !!HOOK && (!LOCAL || CFG.sendOnLocal === true || TESTSEND);
var SITE = LOCAL ? 'https://www.rallytakesthetrain.com' : location.origin;   // links in the signup always point at the real site
/* cityAdd: 'page' (default) = city cards send parents to the event page, where they add.
'direct' = an Add button on every city card. */
var MODE = CFG.cityAdd === 'page' ? 'page' : 'direct';
var BASE = '/christmas-events/';
var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];   // only for reading English date text
var SELF = (document.currentScript && document.currentScript.src) || '';
/*EN-BEGIN*/var EN = {"title":"Create Your Christmas","bar_fresh":"Rally picked one for you","bar_progress":{"one":"{n} of {g}. Add {left} more to finish it","other":"{n} of {g}. Add {left} more to finish it"},"bar_next":"Next: {name}, {day}","go_create":"Create plan","go_see":"See my plan","save_my_plan":"Save my plan","lbl_my_plan":"My plan","lbl_save_plan":"Save plan","swipe_left":"Swipe left to not add","swipe_right":"Swipe right to add to your plan","swipe_desktop":"Swipe with two fingers or use the arrow keys. Right adds, left is next.","add_to_plan":"Add to plan","add_to_my_plan":"Add to my plan","on_my_plan":"On my plan","not_adding":"Not adding","next":"Next","next_event":"Next event","or_next_event":"Or see the next event","pick_next_event":"Pick my next event","x_of_y":"{a} of {b}","aria_open_plan":{"one":"See my Christmas plan, {n} event","other":"See my Christmas plan, {n} events"},"aria_next":"Next event: {name}","aria_remove":"Remove {name} from my plan","aria_on_plan":"{name} is on my plan. See my plan","card_read_then_add":"Read about it, then add it to your plan","card_on_plan":"On your plan. See the details again","rally_started":"Rally started your plan with this one.","which_day_going":"Which day are you going","which_day":"Which day","not_sure_yet":"Not sure yet","any_day":"Any day","tile_any":["Any","day"],"choose":"Choose","pick_day_to_add":"Pick a day to add it","free":"Free","free_comma":"Free, {day}","open_now":"open now","past":"Past","open_through":"Open through {day}","host_for_times":"Check the host for times","seen_all":"You have seen all {n} events.","see_all_events":"See all events","rallys_pick":"Rally's pick","see_more_info":"See more info","see_event":"See event","coming_up_next":"Coming up next","n_events":{"one":"{n} event","other":"{n} events"},"n_free":"{n} free","first_today":"first one is today","first_tomorrow":"first one is tomorrow","first_in_days":{"one":"first one in {n} day","other":"first one in {n} days"},"goal_line":{"one":"{n} of {g} events. Add {left} more to finish your plan.","other":"{n} of {g} events. Add {left} more to finish your plan."},"clash_overlap":{"one":"{n} event on {day}. The times overlap, so pick another day for one of them.","other":"{n} events on {day}. The times overlap, so pick another day for one of them."},"clash_gap":{"one":"{n} event on {day}. Leave time to get from one to the next.","other":"{n} events on {day}. Leave time to get from one to the next."},"nothing_yet":"Nothing here yet.","empty_h":"Start with one event","empty_p":"Open any event, tap “{add}” and it shows up here, in date order.","browse_events":"Browse events","send_to_someone":"Send to someone","add_to_my_calendar":"Add to my calendar","plan_saved":"Plan saved","no_tickets":"Rally does not sell tickets. Book each event with its host.","privacy":"Privacy policy","new_tab":"(opens in a new tab)","shared_h":"A Christmas plan for you","shared_p":{"one":"Someone shared {n} event with you.","other":"Someone shared {n} events with you."},"add_these":"Add these to my plan","keep_this_plan":"Keep this plan","change_after":"You can change or remove anything after.","ask_h":"Save your plan","ask_sub":"Come back to it any time.","ask_p":"Rally emails you a link that opens your plan on any phone or computer. You also get Rally’s weekly update with new Christmas events.","your_email":"Your email","free_unsub":"Free. Unsubscribe anytime.","unsub":"Unsubscribe anytime.","back_to_plan":"Back to my plan","check_email":"Check the email address","saved_h":"Your plan is saved","saved_toast":"Your plan is saved.","saved_sent":"Rally sent a link to {email}. Open it on any phone or computer to get your plan back.","plan_link":"Your plan link","copy_link":"Copy link","link_copied":"Link copied","link_copied_paste":"Link copied. Paste it in a text or email.","plan_changed":"Your plan changed since Rally emailed it.","email_new_plan":"Email me the new plan","sent_check_email":"Sent. Check your email.","cal_h":"Add to your calendar","cal_sub":"{done} of {n} added. Tap your calendar for each event.","apple_or_outlook":"Apple or Outlook","in_your_calendar":"In your calendar","cal_all_p":"On Apple Calendar or Outlook you can add every event in one go.","cal_all_btn":"Add all with one file","cal_fine":"Times come from each host. Check the host page before you go.","cal_more_to_go":{"one":"Added. {n} more to go.","other":"Added. {n} more to go."},"cal_all_done":"Every event is in your calendar.","cal_file_ready":"Calendar file ready. Open it to add every event.","cal_details":"Details, prices and directions: {url}","cal_check_host":"Check the host page before you go.","t_removed":"Removed from your plan","t_ready":"Your plan is ready.","t_added_more":{"one":"Added. {left} more to finish your plan.","other":"Added. {left} more to finish your plan."},"t_added_count":{"one":"Added. {n} event on your plan.","other":"Added. {n} events on your plan."},"t_saved_to_plan":"Saved to your plan","eve_kicker":"By the way","eve_h":"Are you free Christmas Eve?","eve_p":"Join Rally as he delivers presents to kids of the world.","eve_btn":"Ride along with Rally","share_title":"My Christmas plan","share_text":{"one":"Here is my Christmas plan with the kids: {n} event from Rally Takes the Train.","other":"Here is my Christmas plan with the kids: {n} events from Rally Takes the Train."},"range":"{a} to {b}","close":"Close","saved_local":"Your plan is saved on this device. Copy the link to open it on another phone or computer.","ask_opt_both":"Email me my plan, and Rally’s weekly email with new Christmas events.","email_me_plan":"Email it to me","eve_miss":"Don’t miss it.","eve_yt":"Subscribe on YouTube","eve_yt_sr":"to watch live (opens in a new tab)","sw_add_1":"Added to your plan! Tap {btn} to save it, or share it with a friend through a magic corgi link.","sw_add_2":"Boop! Added to your plan! Did you know I can help add your Christmas plans to your calendar?","sw_add_3":"Added to your plan! By the way, are you joining me on Christmas Eve on YouTube?","sw_add_4":"Added to your plan! By the way, have you read Rally Takes the Train yet?","sw_add_5":"Added! This is getting fun!","sw_add_6":"Added! Your Christmas is filling up nicely!","sw_add_7":"Added! My tail will not stop wagging!","sw_add_8":"Added! You are on a roll. Keep going!","sw_skip_1":"How about this event? Seems magical!","sw_skip_2":"Or this one? I have a good feeling about it!","sw_skip_3":"Picky. I like it! How about this one?","sw_skip_4":"Still looking? This could be the one!","sw_skip_5":"I could do this all day! What about this one?","sw_skip_6":"Plot twist: here is another one!","sw_book_btn":"See the book","warp_add_1":"All aboard!","warp_add_2":"Full steam ahead!","warp_skip_1":"Onward!","warp_skip_2":"Choo choo!","warp_next":"Next stop: {name}","stamp_add":"Yes! Add it","stamp_skip":"Show me another","share_h":"Share your Christmas plan","share_email":"Email","share_sms":"Text message","share_more":"More options","pic_btn":"Share as a picture","pic_title":"Our Christmas","pic_cta":"Plan yours free at rallytakesthetrain.com","pic_saved":"Picture saved. Post it anywhere you like.","go_btn":"We’re going too","go_on":"Going","go_tell":"Tell them you’re coming","go_msg":"We are coming too! Tap to see which of your Christmas events we picked.","go_friends":"Friends coming: {n}","go_toast":"Good news! A friend is coming with you. Look for the heart in your plan.","bd_h":"Season badges","bd_free":"Free fun","bd_train":"Train ride","bd_eve":"Christmas Eve","bd_hint_free":"Add a free event","bd_hint_train":"Find a Christmas train ride","bd_hint_eve":"Join Rally on Christmas Eve","bd_earned":"Badge earned: {name}!","bd_all":"All three badges! Rally is very impressed.","cd_today":"Today is the day: {name}!","cd_tomorrow":"Tomorrow: {name}!","cd_days":"{n} days until {name}!","cd_changed":"Heads up: {name} has new details. Take a look.","cd_gone":"Heads up: {name} is no longer on the list."};/*EN-END*/
var EN2 = {"bar_empty": "Tap “{add}” on any event", "go_how": "How it works", "how_sub": "Your family’s Christmas in one place. Free, no account.", "how_1h": "Add what you like", "how_1p": "Tap “{add}” on any Christmas event, train ride or Christmas Eve service.", "how_2h": "Pick your days", "how_2p": "Your plan sorts itself by date, flags clashes and lets you choose which day to go.", "how_3h": "Take it with you", "how_3p": "Put it all in your calendar in one tap, or send it to family.", "how_go": "Start adding events", "t_first": "Added! Your plan is in the bar at the bottom. Keep adding.", "pick_h": "Pick what you’re going to", "done": "Done"};
for (var k2 in EN2) EN[k2] = EN2[k2];
EN.empty_p = 'Tap “{add}” on any event and it shows up here, in date order.';
var I18N2 = {"de": {"bar_empty": "Tippe bei jedem Event auf „{add}“", "go_how": "So funktioniert’s", "how_sub": "Das Weihnachten deiner Familie an einem Ort. Kostenlos, ohne Konto.", "how_1h": "Wähle, was dir gefällt", "how_1p": "Tippe bei jedem Weihnachtsevent, jeder Zugfahrt oder jedem Heiligabend-Gottesdienst auf „{add}“.", "how_2h": "Wähle deine Tage", "how_2p": "Dein Plan sortiert sich nach Datum, zeigt Überschneidungen und hilft dir, den Tag zu wählen.", "how_3h": "Nimm ihn mit", "how_3p": "Trage alles mit einem Tipp in deinen Kalender ein oder schick ihn der Familie.", "how_go": "Events hinzufügen", "t_first": "Hinzugefügt! Dein Plan ist in der Leiste unten. Füge weitere hinzu.", "pick_h": "Wähle, wo ihr hingeht", "done": "Fertig"}, "es": {"bar_empty": "Toca «{add}» en cualquier evento", "go_how": "Cómo funciona", "how_sub": "La Navidad de tu familia en un solo lugar. Gratis, sin cuenta.", "how_1h": "Añade lo que te guste", "how_1p": "Toca «{add}» en cualquier evento navideño, paseo en tren o misa de Nochebuena.", "how_2h": "Elige tus días", "how_2p": "Tu plan se ordena por fecha, avisa si algo coincide y te ayuda a elegir el día.", "how_3h": "Llévalo contigo", "how_3p": "Añádelo todo a tu calendario con un toque o envíalo a la familia.", "how_go": "Empezar a añadir", "t_first": "¡Añadido! Tu plan está en la barra de abajo. Sigue añadiendo.", "pick_h": "Elige a qué vais", "done": "Listo"}, "fr": {"bar_empty": "Touchez « {add} » sur n’importe quel événement", "go_how": "Comment ça marche", "how_sub": "Le Noël de votre famille au même endroit. Gratuit, sans compte.", "how_1h": "Ajoutez ce qui vous plaît", "how_1p": "Touchez « {add} » sur un événement de Noël, un train ou une messe de Noël.", "how_2h": "Choisissez vos jours", "how_2p": "Votre plan se trie par date, signale les chevauchements et vous aide à choisir le jour.", "how_3h": "Emportez-le", "how_3p": "Ajoutez tout à votre agenda en un geste, ou envoyez-le à la famille.", "how_go": "Commencer", "t_first": "Ajouté ! Votre plan est dans la barre en bas. Continuez.", "pick_h": "Choisissez où vous allez", "done": "Terminé"}, "it": {"bar_empty": "Tocca «{add}» su qualsiasi evento", "go_how": "Come funziona", "how_sub": "Il Natale della tua famiglia in un solo posto. Gratis, senza account.", "how_1h": "Aggiungi ciò che ti piace", "how_1p": "Tocca «{add}» su qualsiasi evento natalizio, treno o messa della Vigilia.", "how_2h": "Scegli i giorni", "how_2p": "Il piano si ordina per data, segnala le sovrapposizioni e ti aiuta a scegliere il giorno.", "how_3h": "Portalo con te", "how_3p": "Aggiungi tutto al calendario con un tocco o invialo alla famiglia.", "how_go": "Inizia ad aggiungere", "t_first": "Aggiunto! Il tuo piano è nella barra in basso. Continua.", "pick_h": "Scegli dove andate", "done": "Fatto"}, "pt": {"bar_empty": "Toque em “{add}” em qualquer evento", "go_how": "Como funciona", "how_sub": "O Natal da sua família num só lugar. Grátis, sem conta.", "how_1h": "Adicione o que gostar", "how_1p": "Toque em “{add}” em qualquer evento de Natal, passeio de trem ou missa da véspera.", "how_2h": "Escolha os dias", "how_2p": "O plano se organiza por data, avisa sobre conflitos e ajuda a escolher o dia.", "how_3h": "Leve com você", "how_3p": "Coloque tudo na agenda com um toque ou envie para a família.", "how_go": "Começar a adicionar", "t_first": "Adicionado! Seu plano está na barra lá embaixo. Continue.", "pick_h": "Escolha aonde vão", "done": "Pronto"}, "nl": {"bar_empty": "Tik bij elk evenement op ‘{add}’", "go_how": "Zo werkt het", "how_sub": "De kerst van je gezin op één plek. Gratis, geen account.", "how_1h": "Voeg toe wat je leuk vindt", "how_1p": "Tik op ‘{add}’ bij een kerstevenement, treinrit of kerstavonddienst.", "how_2h": "Kies je dagen", "how_2p": "Je plan sorteert zichzelf op datum, meldt overlap en helpt je de dag te kiezen.", "how_3h": "Neem het mee", "how_3p": "Zet alles met één tik in je agenda of stuur het naar familie.", "how_go": "Begin met toevoegen", "t_first": "Toegevoegd! Je plan staat in de balk onderaan. Voeg meer toe.", "pick_h": "Kies waar jullie heen gaan", "done": "Klaar"}, "da": {"bar_empty": "Tryk på “{add}” ved ethvert arrangement", "go_how": "Sådan virker det", "how_sub": "Familiens jul samlet ét sted. Gratis, ingen konto.", "how_1h": "Tilføj det, du kan lide", "how_1p": "Tryk på “{add}” ved julearrangementer, togture og juleaftensgudstjenester.", "how_2h": "Vælg dine dage", "how_2p": "Planen sorterer sig selv efter dato, viser overlap og hjælper dig med at vælge dag.", "how_3h": "Tag den med", "how_3p": "Læg det hele i kalenderen med ét tryk, eller send den til familien.", "how_go": "Begynd at tilføje", "t_first": "Tilføjet! Din plan ligger i bjælken nederst. Bliv ved.", "pick_h": "Vælg, hvor I skal hen", "done": "Færdig"}, "sv": {"bar_empty": "Tryck på ”{add}” vid valfritt evenemang", "go_how": "Så funkar det", "how_sub": "Familjens jul på ett ställe. Gratis, inget konto.", "how_1h": "Lägg till det du gillar", "how_1p": "Tryck på ”{add}” vid julevenemang, tågresor och julaftonsgudstjänster.", "how_2h": "Välj dina dagar", "how_2p": "Planen sorterar sig efter datum, visar krockar och hjälper dig välja dag.", "how_3h": "Ta med den", "how_3p": "Lägg allt i kalendern med ett tryck eller skicka den till familjen.", "how_go": "Börja lägga till", "t_first": "Tillagt! Din plan finns i fältet längst ner. Fortsätt.", "pick_h": "Välj vart ni ska", "done": "Klar"}, "nb": {"bar_empty": "Trykk på «{add}» på et arrangement", "go_how": "Slik fungerer det", "how_sub": "Familiens jul på ett sted. Gratis, ingen konto.", "how_1h": "Legg til det du liker", "how_1p": "Trykk på «{add}» på juleaktiviteter, togturer og julaftensgudstjenester.", "how_2h": "Velg dagene", "how_2p": "Planen sorterer seg etter dato, viser kollisjoner og hjelper deg å velge dag.", "how_3h": "Ta den med deg", "how_3p": "Legg alt i kalenderen med ett trykk, eller send den til familien.", "how_go": "Begynn å legge til", "t_first": "Lagt til! Planen din ligger i feltet nederst. Fortsett.", "pick_h": "Velg hvor dere skal", "done": "Ferdig"}, "fi": {"bar_empty": "Napauta tapahtumassa ”{add}”", "go_how": "Näin se toimii", "how_sub": "Perheen joulu yhdessä paikassa. Ilmainen, ei tiliä.", "how_1h": "Lisää mieleisesi", "how_1p": "Napauta ”{add}” joulutapahtumassa, junamatkassa tai jouluaaton jumalanpalveluksessa.", "how_2h": "Valitse päivät", "how_2p": "Suunnitelma järjestyy päivämäärän mukaan, kertoo päällekkäisyyksistä ja auttaa valitsemaan päivän.", "how_3h": "Ota mukaan", "how_3p": "Lisää kaikki kalenteriin yhdellä napautuksella tai lähetä perheelle.", "how_go": "Aloita lisääminen", "t_first": "Lisätty! Suunnitelmasi on alapalkissa. Jatka lisäämistä.", "pick_h": "Valitse, minne menette", "done": "Valmis"}, "pl": {"bar_empty": "Dotknij „{add}” przy dowolnym wydarzeniu", "go_how": "Jak to działa", "how_sub": "Święta całej rodziny w jednym miejscu. Za darmo, bez konta.", "how_1h": "Dodaj, co lubisz", "how_1p": "Dotknij „{add}” przy wydarzeniu świątecznym, przejeździe pociągiem lub pasterce.", "how_2h": "Wybierz dni", "how_2p": "Plan sam układa się według dat, pokazuje kolizje i pomaga wybrać dzień.", "how_3h": "Miej go przy sobie", "how_3p": "Dodaj wszystko do kalendarza jednym dotknięciem albo wyślij rodzinie.", "how_go": "Zacznij dodawać", "t_first": "Dodano! Twój plan jest na pasku na dole. Dodawaj dalej.", "pick_h": "Wybierz, dokąd idziecie", "done": "Gotowe"}, "hu": {"bar_empty": "Bármelyik eseménynél koppints erre: „{add}”", "go_how": "Így működik", "how_sub": "A család karácsonya egy helyen. Ingyenes, fiók nélkül.", "how_1h": "Add hozzá, ami tetszik", "how_1p": "Koppints erre: „{add}” – karácsonyi programoknál, vonatutaknál és szentesti miséknél.", "how_2h": "Válaszd ki a napokat", "how_2p": "A terv dátum szerint rendeződik, jelzi az ütközéseket, és segít kiválasztani a napot.", "how_3h": "Vidd magaddal", "how_3p": "Egy koppintással a naptáradba teheted, vagy elküldheted a családnak.", "how_go": "Kezdj hozzáadni", "t_first": "Hozzáadva! A terved az alsó sávban van. Folytasd.", "pick_h": "Válaszd ki, hová mentek", "done": "Kész"}, "el": {"bar_empty": "Πάτα «{add}» σε όποια εκδήλωση θες", "go_how": "Πώς λειτουργεί", "how_sub": "Τα Χριστούγεννα της οικογένειας σε ένα σημείο. Δωρεάν, χωρίς λογαριασμό.", "how_1h": "Πρόσθεσε ό,τι σου αρέσει", "how_1p": "Πάτα «{add}» σε χριστουγεννιάτικες εκδηλώσεις, διαδρομές με τρένο ή λειτουργίες της παραμονής.", "how_2h": "Διάλεξε μέρες", "how_2p": "Το πλάνο ταξινομείται κατά ημερομηνία, δείχνει τις συμπτώσεις και σε βοηθά να διαλέξεις μέρα.", "how_3h": "Πάρ’ το μαζί σου", "how_3p": "Βάλ’ τα όλα στο ημερολόγιο με ένα πάτημα ή στείλ’ το στην οικογένεια.", "how_go": "Ξεκίνα να προσθέτεις", "t_first": "Προστέθηκε! Το πλάνο σου είναι στη μπάρα κάτω. Συνέχισε.", "pick_h": "Διάλεξε πού θα πάτε", "done": "Έτοιμο"}, "ja": {"bar_empty": "イベントの「{add}」をタップ", "go_how": "使い方", "how_sub": "家族のクリスマスをひとつの場所に。無料・登録不要。", "how_1h": "好きなものを追加", "how_1p": "クリスマスイベント、列車、イブの礼拝で「{add}」をタップ。", "how_2h": "日にちを選ぶ", "how_2p": "日付順に並び、重なりを知らせ、行く日を選べます。", "how_3h": "いつでも持ち歩く", "how_3p": "ワンタップでカレンダーに追加、家族にも送れます。", "how_go": "イベントを追加する", "t_first": "追加しました！プランは画面下のバーにあります。", "pick_h": "行くものを選ぶ", "done": "完了"}, "ko": {"bar_empty": "이벤트에서 “{add}”를 누르세요", "go_how": "이용 방법", "how_sub": "가족의 크리스마스를 한곳에. 무료, 가입 불필요.", "how_1h": "마음에 드는 것 추가", "how_1p": "크리스마스 행사, 기차 여행, 성탄 전야 예배에서 “{add}”를 누르세요.", "how_2h": "날짜 고르기", "how_2p": "날짜순으로 정리되고, 겹치는 일정을 알려 주며, 갈 날을 고를 수 있어요.", "how_3h": "어디서나 보기", "how_3p": "한 번에 캘린더에 추가하거나 가족에게 보내세요.", "how_go": "이벤트 추가하기", "t_first": "추가했어요! 플랜은 화면 아래 막대에 있어요.", "pick_h": "갈 곳을 고르세요", "done": "완료"}};
var LANG = 'en', CC = 'US', LOC = 'en-US', STR = EN, PLURAL = null, DFC = {};
function detectLang() {
var l = '', g = document.querySelector('.rvx-gated[data-ke-lang], .ke-gated[data-ke-lang], [data-ke-lang]');
[].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (sc) {   // the page's own event data is the most reliable signal
var tx = sc.textContent; if (l || tx.indexOf('"Event"') < 0) return;
var all = tx.match(/"inLanguage"\s*:\s*"[A-Za-z]{2,3}(?:[-_][A-Za-z]{2,4})?"/g) || [], cnt = {}, best = '';
all.forEach(function (x) { var v = x.replace(/^.*:\s*"/, '').replace(/"$/, ''); cnt[v] = (cnt[v] || 0) + 1; if (!best || cnt[v] > cnt[best]) best = v; });
if (best) l = best;
});
if (!l && g) l = g.getAttribute('data-ke-lang') || '';
if (!l) l = document.documentElement.lang || 'en';
if (CFG.lang) l = CFG.lang;
var p = l.replace('_', '-').split('-');
LANG = p[0].toLowerCase(); if (LANG === 'no') LANG = 'nb';
CC = (p[1] || (g && g.getAttribute('data-ke-country')) || (LANG === 'en' ? 'US' : '')).toUpperCase();
LOC = LANG + (CC ? '-' + CC : '');
try { new Intl.DateTimeFormat(LOC); } catch (e) { LOC = LANG; try { new Intl.DateTimeFormat(LOC); } catch (e2) { LOC = 'en-US'; } }
}
function useLang() {
var pack = (window.RTT_PLAN_I18N || {})[LANG], out = {}, k;
for (k in EN) out[k] = EN[k];
if (pack) { for (k in pack.s) out[k] = pack.s[k]; var v = pack.v && pack.v[LANG + '-' + CC]; if (v) for (k in v) out[k] = v[k]; }
var x2 = LANG !== 'en' && I18N2[LANG]; if (x2) for (k in x2) if (!(pack && pack.s && pack.s[k] != null)) out[k] = x2[k];
STR = out; DFC = {};
try { PLURAL = new Intl.PluralRules(LOC); } catch (e) { PLURAL = null; }
}
function loadLang(done) {
detectLang();
if (LANG === 'en' || (window.RTT_PLAN_I18N || {})[LANG]) { useLang(); return done(); }
var url = (CFG.i18n && CFG.i18n[LANG]) || CFG.i18nUrl || SELF.replace(/rally-plan[^\/]*\.js(\?.*)?$/, 'i18n/rally-plan-' + LANG + '.js');
if (!url || url === SELF) { useLang(); return done(); }
var sc = document.createElement('script'), fired = false;
function go() { if (fired) return; fired = true; useLang(); done(); }
sc.src = url; sc.async = true; sc.onload = go; sc.onerror = go; setTimeout(go, 4000);   // if the pack cannot load, carry on in English
document.head.appendChild(sc);
}
function tr(key, vars, cnt) {
var v = STR[key]; if (v == null) v = EN[key]; if (v == null) return key;
if (typeof v === 'object' && !Array.isArray(v)) {
var cat = 'other'; try { if (PLURAL && cnt != null) cat = PLURAL.select(cnt); } catch (e) { }
v = v[cat] != null ? v[cat] : v.other != null ? v.other : v.one;
}
if (vars && typeof v === 'string') for (var k in vars) {
var val = String(vars[k]);
if (/\.$/.test(val)) v = v.split('{' + k + '}.').join(val);   // a date like "28. Nov." already ends the sentence: no second full stop
v = v.split('{' + k + '}').join(val);
}
return v;
}
function T(key, vars, cnt) { return esc(tr(key, vars, cnt)); }
function df(o) { var k = JSON.stringify(o); if (!DFC[k]) { try { DFC[k] = new Intl.DateTimeFormat(LOC, o); } catch (e) { DFC[k] = new Intl.DateTimeFormat('en-US', o); } } return DFC[k]; }
function tile(d) { return '<i>' + esc(df({ month: 'short' }).format(d)) + '</i><b>' + d.getDate() + '</b><em>' + esc(df({ weekday: 'short' }).format(d)) + '</em>'; }
function tileAny() { var a = tr('tile_any'); return '<i>' + esc(a[0]) + '</i><b style="font-size:17px;padding:3px 0 2px">' + esc(a[1] || '') + '</b>'; }
var US_TIME = false;   // set once the language is known: am/pm the American way
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function iso(dt) { return dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate()); }
function toDate(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function today() { return iso(new Date()); }
function track(name, params) {
try {
if (!window.gtag) return;
var p = params || {};
if ('source' in p) { p.plan_source = p.source; delete p.source; }
p.plan_city = typeof curCity === 'string' ? curCity : ''; p.plan_page = typeof cur !== 'undefined' && cur ? 'event' : (p.plan_city ? 'city' : 'hub'); p.plan_lang = LANG;
window.gtag('event', name, p);
} catch (e) { }
}
function pathSlug() { var p = location.pathname.replace(/\/+$/, '').split('/'); return p[p.length - 1] || ''; }
function fmtTime(t) {
if (!t) return '';
var p = t.split(':'), h = +p[0], m = +p[1] || 0;
if (US_TIME) { var ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + (m ? ':' + pad(m) : '') + ' ' + ap; }
return df({ hour: 'numeric', minute: '2-digit' }).format(new Date(2026, 0, 1, h, m));
}
function fmtRange(st, en) {
if (!st) return tr('host_for_times');
if (!en) return fmtTime(st);
var a = fmtTime(st), b = fmtTime(en);
if (US_TIME && a.slice(-2) === b.slice(-2)) a = a.slice(0, -3);
return tr('range', { a: a, b: b });
}
function fmtDay(s) { return df({ weekday: 'short', month: 'short', day: 'numeric' }).format(toDate(s)); }
function parseTimes(txt) {
var t = String(txt || '').toLowerCase(), m;
function h24(h, mi, ap) { h = +h % 12; if (ap === 'pm') h += 12; return pad(h) + ':' + pad(+mi || 0); }
m = t.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(?:to|until)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)/);
if (m) {
var en = h24(m[4], m[5], m[6]), st = h24(m[1], m[2], m[3] || m[6]);
if (!m[3] && st > en) st = h24(m[1], m[2], 'am');
return [st, en];
}
m = t.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/);
return m ? [h24(m[1], m[2], m[3]), ''] : ['', ''];
}
function load() {
try { var p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.items) return p; } catch (e) { }
try {   // storage was cleared or blocked: rebuild from the cookie copy
var m = document.cookie.match(/(?:^|; )rtt-plan-c=([^;]*)/);
if (m) { var v = decodeURIComponent(m[1]), i = v.indexOf('~'), fl = v.slice(0, i); if (i >= 0 && v.length > i + 1) return { v: 1, items: {}, seeded: 1, opened: fl.indexOf('o') >= 0 ? 1 : 0, done: fl.indexOf('d') >= 0 ? 1 : 0, _restore: v.slice(i + 1) }; }
} catch (e) { }
return { v: 1, items: {} };
}
var plan = load();
var STRICT = /^(AT|BE|BG|HR|CY|CZ|DK|EE|FI|FR|DE|GR|HU|IE|IT|LV|LT|LU|MT|NL|PL|PT|RO|SK|SI|ES|SE|IS|LI|NO|CH|GB|UK)$/;
function needsAction() { return CFG.storeBeforeUse !== true; }
var pendingCity = null;
function touch() { if (!plan.touched) { plan.touched = 1; save(); track('plan_start', { plan_size: count() }); } if (pendingCity) { var pc = pendingCity; pendingCity = null; pc(); } }
function save() {
if (needsAction() && !plan.touched) return;
try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch (e) { } cookieSave();
}
function planCode() {
var by = {}, order = [];
sorted().forEach(function (x) { var c = x.it.c || 'x'; if (!by[c]) { by[c] = []; order.push(c); } by[c].push(encodeURIComponent(x.it.k) + (x.it.p ? '.' + x.it.p.slice(5).replace('-', '') : '')); });
return order.map(function (c) { return c + '|' + by[c].join(','); }).join(';');
}
function cookieSave() {
if (plan._restore) return;
try {
var v = (plan.opened ? 'o' : '') + (plan.done ? 'd' : '') + '~' + planCode();
if (v.length > 3000) v = v.slice(0, v.lastIndexOf(',', 3000));
document.cookie = 'rtt-plan-c=' + encodeURIComponent(v) + ';path=/;max-age=15552000;SameSite=Lax';   // about six months
} catch (e) { }
}
function keys() { return Object.keys(plan.items); }
function count() { return keys().length; }
var OPT = typeof WeakMap === 'function' ? new WeakMap() : null;
function options(it) {
if (OPT && it.d && OPT.has(it.d)) return OPT.get(it.d);
var seen = {}, out = [];
(it.d || []).forEach(function (r) {
if (!r || !r[0]) return;
var s = toDate(r[0]), e = r[3] ? toDate(r[3]) : s, n = 0;
for (var d = new Date(s); d <= e && n < 120; d.setDate(d.getDate() + 1), n++) {
var k = iso(d); if (!seen[k]) { seen[k] = 1; out.push({ date: k, st: r[1] || '', en: r[2] || '' }); }
}
});
out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
if (OPT && it.d) OPT.set(it.d, out);
return out;
}
function picked(it) {
var o = options(it); if (!o.length) return null;
var i, t = today();
if (it.p) for (i = 0; i < o.length; i++) if (o[i].date === it.p) return o[i];
for (i = 0; i < o.length; i++) if (o[i].date >= t) return o[i];
return o[o.length - 1];
}
function chosen(it) {
var o = options(it), t = today(), fut = o.filter(function (q) { return q.date >= t; });
if (!it.p && fut.length > 7) return { date: null, flex: 1, st: "", en: "", last: fut[fut.length - 1].date };
return picked(it);
}
function cityKeyOf(href) {   // /christmas-events/<city> -> <city>; any other guide or page -> its path
var p = String(href || '').replace(/^https?:\/\/[^\/]+/, '').replace(/[?#].*$/, '').replace(/\/+$/, '');
var m = p.match(/^\/christmas-events\/([^\/]+)$/); return m ? m[1] : (p || '/');
}
function cityUrl(c) { return c && c.charAt(0) === '/' ? c : BASE + c; }
function itemUrl(it) { var k = it.k; return k.charAt(0) === '/' ? k.split('#')[0] : k.charAt(0) === '~' ? cityUrl(it.c) + '#' + k.slice(1) : BASE + k; }
function sorted() {
return keys().map(function (k) { var it = plan.items[k]; return { it: it, pk: chosen(it) }; })
.sort(function (a, b) { var x = (a.pk && a.pk.date ? a.pk.date + (a.pk.st || '99') : 'z'), y = (b.pk && b.pk.date ? b.pk.date + (b.pk.st || '99') : 'z'); return x < y ? -1 : x > y ? 1 : 0; });
}
function cardData(sec, city) {
var cal; try { cal = JSON.parse(sec.getAttribute('data-cal')); } catch (e) { return null; }
if (!cal || !cal.n || !cal.d) return null;
var a = sec.querySelector('a[data-rtt-evp]');
return { k: a ? a.getAttribute('data-rtt-evp') : '~' + sec.id, n: cal.n, l: cal.l || '', m: cal.m || '', d: cal.d, c: city,
f: /\bfree\b/.test(sec.getAttribute('data-xf-fl') || '') ? 1 : 0, ty: sec.getAttribute('data-xf-ty') || '', fl: sec.getAttribute('data-xf-fl') || '' };
}
function eventPageData(root) {
var ev = null;
[].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (s) {
if (ev) return;
try { var g = JSON.parse(s.textContent); (g['@graph'] || [g]).forEach(function (n) { if (!ev && n['@type'] === 'Event') ev = n; }); } catch (e) { }
});
if (!ev) return null;
var loc = [].concat(ev.location || [])[0] || {}, ad = loc.address || {};
var l = [loc.name, ad.streetAddress, ad.addressLocality, [ad.addressRegion, ad.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
var d = [];
[].forEach.call(root.querySelectorAll('.rvx-dl li'), function (li) {
var b = li.querySelector('b'), sp = li.querySelector('span');
var m = b && b.textContent.match(/([A-Z][a-z]+) (\d{1,2}), (\d{4})/); if (!m) return;
var mi = MONTHS.indexOf(m[1]); if (mi < 0) return;
var day = m[3] + '-' + pad(mi + 1) + '-' + pad(+m[2]);
var t = parseTimes(((sp && sp.textContent) || '') + ' ' + b.textContent.slice(b.textContent.indexOf(m[3]) + 4));
if (!t[0] && ev.startDate && ev.startDate.length > 10 && ev.startDate.slice(0, 10) === day) t = [ev.startDate.slice(11, 16), ev.endDate && ev.endDate.length > 10 && ev.endDate.slice(0, 10) === day ? ev.endDate.slice(11, 16) : ''];
var m2 = b.textContent.match(/ to ([A-Z][a-z]+) (\d{1,2}), (\d{4})/), end = '';
if (m2 && MONTHS.indexOf(m2[1]) >= 0) end = m2[3] + '-' + pad(MONTHS.indexOf(m2[1]) + 1) + '-' + pad(+m2[2]);
if (end) t = parseTimes(sp && sp.textContent);
d.push([day, t[0], t[1], end]);
});
if (!d.length && ev.startDate) {
var sd = ev.startDate.slice(0, 10), ed = (ev.endDate || '').slice(0, 10);
d.push([sd, ev.startDate.length > 10 ? ev.startDate.slice(11, 16) : '', ev.endDate && ev.endDate.length > 10 ? ev.endDate.slice(11, 16) : '', ed && ed !== sd ? ed : '']);
}
if (!d.length) return null;
if (d.length === 1 && !d[0][3] && ev.endDate && ev.endDate.slice(0, 10) > d[0][0] && (ev.startDate || '').slice(0, 10) === d[0][0]) d[0][3] = ev.endDate.slice(0, 10);
var crumbs = root.querySelectorAll('.rvx-crumb a'), city = '';
if (crumbs.length) city = cityKeyOf(crumbs[crumbs.length - 1].getAttribute('href'));
return { k: pathSlug(), n: ev.name, l: l, m: loc.hasMap || '', d: d, c: city, f: ev.isAccessibleForFree ? 1 : 0, ty: '', fl: '' };
}
var LD_PATHS = CFG.ldPaths ? new RegExp(CFG.ldPaths) : /^\/(christmas-train-rides|santa-trains|christmas-eve-services)/;
function ldNodes(doc) {
var out = [];
function walk(n, dep) {
if (!n || typeof n !== 'object' || dep > 7) return;
if (Array.isArray(n)) { n.forEach(function (x) { walk(x, dep + 1); }); return; }
var ty = [].concat(n['@type'] || []).join(' ');
if (/(^|\s)[A-Za-z]*Event(\s|$)/.test(ty) && n.name && n.startDate) { out.push(n); return; }
['@graph', 'itemListElement', 'item', 'mainEntity', 'hasPart'].forEach(function (k) { if (n[k]) walk(n[k], dep + 1); });
}
[].forEach.call(doc.querySelectorAll('script[type="application/ld+json"]'), function (s) { try { walk(JSON.parse(s.textContent), 0); } catch (e) { } });
return out;
}
function hash36(s) { var h = 5381, i; for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function ldOne(ev, page, single) {
var loc = [].concat(ev.location || [])[0] || {}, ad = loc.address || {}; if (typeof ad === 'string') ad = { streetAddress: ad };
var l = [loc.name, ad.streetAddress, ad.addressLocality, [ad.addressRegion, ad.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
var d = [], seen = {}, subs = [].concat(ev.subEvent || []).filter(function (s) { return s && s.startDate; });
(subs.length ? subs : [ev]).forEach(function (s) {
var sd = String(s.startDate || ''), ed = String(s.endDate || ''), day = sd.slice(0, 10); if (!/^\d{4}-\d\d-\d\d$/.test(day) || seen[day]) return; seen[day] = 1;
var st = /T\d\d:\d\d/.test(sd) ? sd.slice(11, 16) : '', end = /^\d{4}-\d\d-\d\d/.test(ed) ? ed.slice(0, 10) : '', en = /T\d\d:\d\d/.test(ed) ? ed.slice(11, 16) : '';
if (st === '00:00' && !en) st = '';
d.push([day, st, en, end > day ? end : '']);
});
if (!d.length) return null;
var t = today(); if (!d.some(function (r) { return (r[3] || r[0]) >= t; })) return null;   // over: nothing to add
var free = ev.isAccessibleForFree === true || [].concat(ev.offers || []).some(function (o) { return o && (o.price === 0 || o.price === '0' || o.price === '0.00'); });
return { k: single ? page : page + '#' + hash36(ev.name + '|' + d[0][0] + d[0][1]), n: String(ev.name).slice(0, 140), l: l, m: loc.hasMap || '', d: d, c: page, f: free ? 1 : 0,
ty: /train|zuege|trains-de|treni/.test(page) ? 'trains' : /services|messe|misa|gottesdienst|pasterka|slujbe|missa|reihai/.test(page) ? 'services' : '', loc: loc.name || '' };
}
function ldList(doc, page) {
var nodes = ldNodes(doc), list = [], seen = {};
nodes.forEach(function (ev) { var x = ldOne(ev, page, nodes.length === 1); if (x && !seen[x.k]) { seen[x.k] = 1; list.push(x); } });
return { list: list };
}
function kindOf(d) { var k = d && d.k || ''; return k.charAt(0) === '/' ? (d.ty || 'page') : 'event'; }
var pickList = [], pickShow = [], ADDABLE = false, PAGE_TYPE = 'other', emptyReady = false, emptySent = 0, EMPTY_X = 'rtt-plan-empty-x';
function emptyHidden() { try { var x = +localStorage.getItem(EMPTY_X) || 0; return Date.now() - x < 3 * 864e5; } catch (e) { return false; } }
function openPick(list, src) { pickShow = list; track('plan_pick_open', { source: src, n: list.length, page_type: PAGE_TYPE }); openSheet('pick', src); }
function groupBtn(list, extra) {   // one button for several events: opens the chooser
var b = document.createElement('button'); b.type = 'button'; b.className = 'rpl-add rpl-grp' + (extra ? ' ' + extra : '');
b._rpl = list; b.addEventListener('click', function () { openPick(list, 'page'); });
paintGrp(b); return b;
}
function paintGrp(b) {
var on = (b._rpl || []).filter(function (d) { return plan.items[d.k]; }).length;
b.setAttribute('aria-pressed', on ? 'true' : 'false');
b.innerHTML = on ? ICON.check + '<span>' + T('on_my_plan') + (b._rpl.length > 1 ? ' (' + on + ')' : '') + '</span>' : ICON.plus + '<span>' + T('add_to_my_plan') + '</span>';
}
function ldInit(page) {
var r = ldList(document, page), list = r.list; if (!list.length) return 0;
list.forEach(function (d) { onPage[d.k] = d; }); pickList = list; cityList = list; curCity = page;
var cards = document.querySelectorAll('article.c2-card'), used = {};
if (cards.length) {   // Christmas Eve services: a button on each church's card, for that church's services
[].forEach.call(cards, function (card) {
var nm = card.querySelector('h4, h3, h2'), name = nm ? nm.textContent.replace(/\s+/g, ' ').trim() : ''; if (!name) return;
var mine = list.filter(function (d) { return d.loc === name || d.n.slice(-(name.length + 2)) === ', ' + name; }); if (!mine.length) return;
mine.forEach(function (d) { used[d.k] = 1; });
var b = mine.length === 1 ? addBtn(mine[0], 'rpl-add--svc') : groupBtn(mine, 'rpl-add--svc');
var at = card.querySelector('.c2k-chips'); if (at) at.insertAdjacentElement('afterend', b); else card.appendChild(b);
});
}
var h1 = document.querySelector('main h1, article h1, h1'), rest = list.filter(function (d) { return !used[d.k]; });
if (h1 && (!cards.length || rest.length === list.length)) {   // one button under the title: adds the event, or opens the chooser
var b2 = list.length === 1 ? addBtn(list[0], 'rpl-add--pg') : groupBtn(list, 'rpl-add--pg'), af = h1.nextElementSibling;
if (list.length === 1) cur = list[0];
(af && /tags|meta/.test(af.className || '') ? af : h1).insertAdjacentElement('afterend', b2);
}
addVisited(page, (h1 && h1.textContent.trim().slice(0, 80)) || crumbCity());
return list.length;
}
var cityList = [], cityHref = '', cityName = '';
var CK = 'rtt-plan-city-';
var MEM = {};   // city lists already read on this page
function slim(list) { return list.map(function (d) { return { k: d.k, n: d.n, l: d.l, d: d.d, c: d.c, f: d.f, ty: d.ty }; }); }
function putCity(c, list, name) {
var had = MEM[c]; MEM[c] = { t: Date.now(), l: list, n: name || '' };
if (needsAction() && !plan.touched) return;
try {
if (!had) { var o = JSON.parse(localStorage.getItem(CK + c) || 'null'); if (o && o.l && o.l.length === list.length && Date.now() - o.t < 36e5) return; }   // stored copy is fresh: no rewrite
localStorage.setItem(CK + c, JSON.stringify({ t: Date.now(), l: slim(list), n: name || '' }));
} catch (e) { }
}
function cachedCity(c, maxAge) {
var o = MEM[c];
if (!o) { try { o = JSON.parse(localStorage.getItem(CK + c) || 'null'); } catch (e) { o = null; } if (o && o.l && o.l.length) MEM[c] = o; }
return o && o.l && o.l.length && Date.now() - o.t < (maxAge || 216e5) ? o : null;
}
function tagAttr(tag, name) { var m = tag.match(new RegExp('\\s' + name + '=(?:"([^"]*)"|\'([^\']*)\')')); return m ? (m[1] != null ? m[1] : m[2]) : ''; }
function unesc(x) { return x.replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); }
function parseCity(t, c) {   // reads the event cards straight out of the page text
var l = [], re = /<section\b[^>]*\bclass="[^"]*\brtt-pe-ride\b[^"]*"[^>]*>/g, m;
while ((m = re.exec(t))) {
var tag = m[0], cal = tagAttr(tag, 'data-cal'); if (!cal) continue;
var j; try { j = JSON.parse(unesc(cal)); } catch (e) { continue; }
if (!j || !j.n || !j.d) continue;
var end = t.indexOf('</section>', m.index), ev = (end > 0 ? t.slice(m.index, end) : '').match(/data-rtt-evp="([^"]+)"/), fl = tagAttr(tag, 'data-xf-fl');
l.push({ k: ev ? ev[1] : '~' + tagAttr(tag, 'id'), n: j.n, l: j.l || '', d: j.d, c: c, f: /\bfree\b/.test(fl) ? 1 : 0, ty: tagAttr(tag, 'data-xf-ty') });
}
return l;
}
function crumbText(tx) {
var i = tx.indexOf('BreadcrumbList'); if (i < 0) return '';
var j = tx.indexOf('itemListElement', i), e = j < 0 ? -1 : tx.indexOf(']', j); if (e < 0) return '';
var m = tx.slice(j, e).match(/"name"\s*:\s*"((?:[^"\\]|\\.)*)"/g); if (!m || !m.length) return '';
try { return JSON.parse(m[m.length - 1].replace(/^"name"\s*:\s*/, '')); } catch (x) { return ''; }
}
var cityWait = {};   // one request per city, however many callers
function getCity(c, cb, tries) {
var o = cachedCity(c); if (o) return cb(o.l);
if (cityWait[c] && !tries) { cityWait[c].push(cb); return; }
if (!tries) cityWait[c] = [cb];
function done(l) { var w = cityWait[c] || []; delete cityWait[c]; w.forEach(function (fn) { fn(l); }); }
fetch(cityUrl(c)).then(function (r) { if (!r.ok) throw new Error('city ' + r.status); return r.text(); }).then(function (t) {
var l = parseCity(t, c);
if (!l.length && c.charAt(0) === '/') { try { l = ldList(new DOMParser().parseFromString(t, 'text/html'), c).list; } catch (e) { l = []; } }
if (l.length) { putCity(c, l, crumbText(t)); try { checkChanges(c, l); } catch (e) { } } done(l);
}).catch(function () {
tries = tries || 0;
if (tries < 3) setTimeout(function () { getCity(c, cb, tries + 1); }, 1200 * (tries + 1)); else done([]);
});
}
function canPrefetch() {
var cn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
if (cn && (cn.saveData || /(^|-)2g|3g/.test(cn.effectiveType || ''))) return false;
if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false;
return CFG.prefetch !== false;
}
function whenIdle(fn, wait, limit) { var go = function () { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(fn, { timeout: limit || 4000 }); }; setTimeout(go, wait || 0); }
var curCity = '', triedCity = {};
function addVisited(c, name) {
if (!c) return;
var v = (plan.vc || []).filter(function (x) { return x.c !== c; }); v.unshift({ c: c, n: name || '' }); plan.vc = v.slice(0, 8); save();
}
function otherCities() {
var out = [], seen = {}; seen[curCity] = 1;
(plan.vc || []).concat((plan.nb || []).map(function (c) { return { c: c, n: '' }; })).forEach(function (x) { if (!seen[x.c]) { seen[x.c] = 1; out.push(x); } });
return out;
}
function elsewhere(withCards, mayFetch) {
var out = [];
otherCities().forEach(function (x) {
var o = cachedCity(x.c, 864e5);
if (!o) {
if (mayFetch && !triedCity[x.c] && !(needsAction() && !plan.touched)) { triedCity[x.c] = 1; getCity(x.c, function (l) { if (l.length && bar) refresh(); }); }
return;
}
upcomingOf(o.l, withCards).forEach(function (u) { if (!plan.items[u.d.k] && !seenHas(u.d.k)) { u.city = o.n || x.n || ''; out.push(u); } });
});
return out.sort(function (a, b) { return (a.flex - b.flex) || (a.pk.date < b.pk.date ? -1 : a.pk.date > b.pk.date ? 1 : 0); });
}
var near = [];   // the "more events" links on an event page: the fallback for Next until the city list is in
function upcoming(withCards) { return upcomingOf(cityList, withCards); }
function upcomingOf(list, withCards) {
var t = today(), key = t + (withCards ? '1' : '0');
if (list.__u && list.__u[key]) return list.__u[key];
var res = list.filter(function (d) { return withCards || d.k.charAt(0) !== '~'; }).map(function (d) {
var fut = options(d).filter(function (q) { return q.date >= t; });
return fut.length ? { d: d, pk: fut[0], flex: fut.length > 7 ? 1 : 0 } : null;
}).filter(Boolean).sort(function (a, b) { return (a.flex - b.flex) || (a.pk.date < b.pk.date ? -1 : a.pk.date > b.pk.date ? 1 : a.d.n < b.d.n ? -1 : 1); });
(list.__u = list.__u || {})[key] = res;
return res;
}
function seenHas(k) { return !!(plan.seen && plan.seen.indexOf(k) >= 0); }
function markSeen(k) {
if (seenHas(k)) return;
plan.seen = (plan.seen || []).concat(k); if (plan.seen.length > 400) plan.seen = plan.seen.slice(-400);
save(); track('plan_event_seen', { event_slug: k, seen: plan.seen.length });
}
function progress() {   // how far through this city's upcoming events the parent is
var u = upcoming(), done = u.filter(function (x) { return seenHas(x.d.k) || plan.items[x.d.k]; }).length;
return { total: u.length, done: done };
}
function nextAfter(cur) {
var u = upcoming(), i, idx = -1;
for (i = 0; i < u.length; i++) if (u[i].d.k === cur) idx = i;
for (i = 1; i <= u.length; i++) { var x = u[(idx + i) % u.length]; if (x.d.k !== cur && !plan.items[x.d.k] && !seenHas(x.d.k)) return x; }
if (!u.length) for (i = 0; i < near.length; i++) if (near[i].k !== cur && !plan.items[near[i].k]) return { d: near[i], pk: null, near: 1 };
var el = elsewhere(false, true).filter(function (q) { return q.d.k !== cur; });
return el.length ? el[0] : null;
}
function seed() {
if (plan.seeded) return;
if (count()) { plan.seeded = 1; save(); return; }
var u = upcoming(); if (!u.length) u = upcoming(true);
var x = null, feat = 0, want = CFG.featured && CFG.featured[(cityList[0] || {}).c];
if (!want) { plan.seeded = 1; return; }   // v2: Rally never adds an event the parent did not pick
if (want) u.forEach(function (q) { if (q.d.k === want) { x = q; feat = 1; } });
var ck = cur ? cur.k : '';
if (!x) { plan.seeded = 1; return; }
var d = x.d;
plan.items[d.k] = { k: d.k, n: d.n, l: d.l, m: d.m, d: d.d, c: d.c, f: d.f, ty: d.ty, p: null, t: Date.now(), s: 1 };
plan.seeded = 1; save(); track('plan_seed', { event_slug: d.k, featured: feat });
}
var TOUCH = 'ontouchstart' in window, SWIPE = CFG.swipe === true;
var GOAL = CFG.goal || 3;   // events that make a finished plan
var cur = null;             // the event on this page, when this is an event page
var onPage = {};   // key -> data for every event found on this page
function add(data, src) {
if (!plan.touched) { plan.touched = 1; track('plan_start', { plan_size: count() }); }
plan.items[data.k] = { k: data.k, n: data.n, l: data.l, m: data.m, d: data.d, c: data.c, f: data.f, ty: data.ty, p: data.p || null, t: Date.now() };
save(); refresh(); track('plan_add', { event_slug: data.k, plan_size: count(), source: src || 'button', kind: kindOf(data), page_type: PAGE_TYPE });
var c = count(), left = GOAL - c;
function see() { openSheet('plan', 'notice'); }
if (c >= GOAL && !plan.done) { plan.done = 1; save(); celebrate(); track('plan_goal', { plan_size: c }); if (isSaved()) toast(tr('t_ready'), tr('go_see'), see); else toast(tr('t_ready'), tr('save_my_plan'), function () { openSave('notice'); }); }
else if (c === 1) toast(tr('t_first'), tr('go_see'), see);
else if (isSaved()) toast(tr('t_added_count', { n: c }, c), tr('go_see'), see);
else toast(tr('t_added_count', { n: c }, c), tr('save_my_plan'), function () { openSave('notice'); });
}
function remove(k, src) {
delete plan.items[k]; save(); refresh(); track('plan_remove', { event_slug: k, plan_size: count(), source: src || 'button' });
}
var CSS = [
'.rpl,.rpl *{box-sizing:border-box}',
'.rpl{font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#2b2622;line-height:1.4}',
'.rpl-add{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;margin:10px 0 0;padding:10px 18px;border-radius:999px;border:2px solid #24553f;background:#fffdf8;color:#24553f;font:800 16px/1.2 "Nunito",-apple-system,"Segoe UI",sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .2s,color .2s,transform .12s}',
'.rpl-add:hover{background:#eef5ef}.rpl-add:active{transform:scale(.98)}',
'.rpl-add:focus-visible{outline:3px solid #2b2622;outline-offset:3px}',
'.rpl-add[aria-pressed=true]{background:#24553f;color:#fff}',
'.rpl-add svg{width:20px;height:20px;flex:none}',
'.rpl-add--ev{margin:16px 0 6px;min-height:54px;font-size:18px;background:#24553f;color:#fff;box-shadow:0 3px 0 #173a2b}',
'.rpl-add--ev:hover{background:#1d4a35}',
'.rpl-add--ev[aria-pressed=true]{background:#fffdf8;color:#24553f;box-shadow:none}',
'.rpl-next-old{margin:4px 0 10px;padding:10px 14px;border-radius:14px;background:#dcefe2;color:#1d4a35;font:700 15px/1.4 "Nunito",-apple-system,"Segoe UI",sans-serif}',
'.rpl-next[hidden],.rpl-on[hidden]{display:none !important}',
'.rpl-next-old a{color:#1d4a35;font-weight:800;text-decoration:underline}',
'.rpl-on{display:inline-flex;align-items:center;gap:6px;margin:0 0 8px;padding:6px 14px 6px 10px;min-height:36px;border-radius:999px;border:0;background:#24553f;color:#fff;font:800 14px/1.2 "Nunito",-apple-system,"Segoe UI",sans-serif;cursor:pointer}',
'.rpl-on svg{width:16px;height:16px}',
'a.rpl-mini{display:inline-flex;align-items:center;text-decoration:none}',
'.rpl-bar{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147482000;display:flex;align-items:center;gap:12px;width:min(calc(100vw - 24px),460px);padding:8px 8px 8px 16px;border-radius:999px;background:#172235;color:#fff;box-shadow:0 10px 30px rgba(15,20,35,.35),0 0 0 2px rgba(242,193,78,.55);transform:translate(-50%,40px);opacity:0;visibility:hidden;transition:transform .45s cubic-bezier(.2,.9,.25,1.15),opacity .25s,visibility 0s .45s;border:0;cursor:pointer;text-align:left;font:inherit}',
'.rpl-bar.is-on{transform:translate(-50%,0);opacity:1;visibility:visible;transition:transform .45s cubic-bezier(.2,.9,.25,1.15),opacity .25s}',
'.rpl-bar.is-inst,.rpl-bar.is-inst.is-on{transition:none !important;animation:none !important}',
'.rpl-bar:focus-visible{outline:3px solid #f2c14e;outline-offset:3px}',
'.rpl-bar__n{display:grid;place-items:center;flex:none;min-width:34px;height:34px;padding:0 8px;border-radius:999px;background:#f2c14e;color:#172235;font-weight:800;font-size:17px}',
'.rpl-bar.is-bump .rpl-bar__n{animation:rplbump .5s ease}',
'@keyframes rplbump{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}',
'.rpl-bar__t{flex:1;min-width:0;font-weight:800;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.rpl-bar__t small{display:block;font-weight:600;font-size:13px;opacity:.8;overflow:hidden;text-overflow:ellipsis}',
'.rpl-bar__go{flex:none;padding:10px 16px;border-radius:999px;background:#ee7b6c;color:#2b1a16;font-weight:800;font-size:15px}',
'.rpl-ov{position:fixed;inset:0;z-index:2147482500;display:flex;align-items:flex-end;justify-content:center;background:rgba(15,20,35,.6);opacity:0;pointer-events:none;transition:opacity .25s}',
'.rpl-ov.is-on{opacity:1;pointer-events:auto}',
'.rpl-sheet{position:relative;width:min(100vw,560px);max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;background:#fbf5ea;border-radius:24px 24px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.3);transform:translateY(40px);transition:transform .3s cubic-bezier(.2,.8,.2,1);overflow:hidden}',
'.rpl-ov.is-on .rpl-sheet{transform:none}',
'@media(min-width:700px){.rpl-ov{align-items:center}.rpl-sheet{border-radius:24px;max-height:86vh}}',
'.rpl-head{position:relative;flex:none;padding:26px 56px 14px 22px;background:#172235;color:#fff}',
'.rpl-head h2{margin:0;font:600 26px/1.15 "Fraunces",Georgia,serif;color:#fff}',
'.rpl-head p{margin:4px 0 0;font-size:15px;font-weight:600;color:#d9dfed}',
'.rpl-x{position:absolute;right:12px;top:18px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:24px;line-height:1;cursor:pointer}',
'.rpl-x:focus-visible,.rpl-btn:focus-visible,.rpl-rm:focus-visible,.rpl-mini:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'.rpl-body{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:16px 18px 6px}',
'.rpl-list{list-style:none;margin:0;padding:0;position:relative}',
'.rpl-list:before{content:"";position:absolute;left:27px;top:10px;bottom:10px;border-left:3px dashed #d9c9a8}',
'.rpl-it{position:relative;display:flex;gap:12px;align-items:flex-start;margin:0 0 12px;padding:0}',
'.rpl-tile{position:relative;flex:none;width:56px;padding:6px 0 7px;border-radius:14px;background:#b8443a;color:#fff;text-align:center;box-shadow:0 2px 0 #8e3129}',
'.rpl-tile i{display:block;font-style:normal;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}',
'.rpl-tile b{display:block;font:600 22px/1 "Fraunces",Georgia,serif}',
'.rpl-tile em{display:block;font-style:normal;font-size:12px;font-weight:700;opacity:.9}',
'.rpl-card{flex:1;min-width:0;padding:10px 44px 10px 14px;border-radius:16px;background:#fffdf8;border:1px solid rgba(43,38,34,.1);position:relative}',
'.rpl-card a.rpl-nm{display:block;font:600 18px/1.25 "Fraunces",Georgia,serif;color:#2b2622;text-decoration:none}',
'.rpl-card a.rpl-nm:hover{text-decoration:underline}',
'.rpl-meta{margin:3px 0 0;font-size:14px;font-weight:600;color:#5f5650}',
'.rpl-meta a{color:#5f5650}',
'.rpl-free{display:inline-block;margin-right:6px;padding:1px 8px;border-radius:999px;background:#dcefe2;color:#1d4a35;font-size:12px;font-weight:800}',
'.rpl-day{margin:6px 0 0;font-size:14px;font-weight:700;color:#5f5650}',
'.rpl-day select{max-width:100%;min-height:36px;margin-left:4px;padding:4px 8px;border-radius:10px;border:1px solid rgba(43,38,34,.25);background:#fff;font:700 14px "Nunito",sans-serif;color:#2b2622}',
'.rpl-rm{position:absolute;right:4px;top:4px;width:40px;height:40px;border:0;background:none;color:#8a7f76;font-size:22px;line-height:1;cursor:pointer;border-radius:50%}',
'.rpl-rm:hover{color:#b8443a;background:#f6ecd9}',
'.rpl-bar{cursor:default;gap:8px}',
'.rpl-bar [hidden]{display:none !important}',
'.rpl-bar__open{display:flex;align-items:center;gap:12px;flex:1;min-width:0;min-height:44px;padding:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}',
'.rpl-bar__open:focus-visible,.rpl-bar__add:focus-visible,.rpl-bar__next:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'.rpl-bar__n small{font-size:12px;font-weight:800;margin-right:5px;text-transform:uppercase;letter-spacing:.04em}',
'.rpl-bar.is-ev{padding-left:8px}',
'.rpl-bar.is-ev .rpl-bar__open{flex:none}',
'.rpl-bar.is-ev .rpl-bar__t,.rpl-bar.is-ev .rpl-bar__go{display:none}',
'.rpl-bar.is-ev .rpl-bar__n{height:44px;padding:0 12px;font-size:16px}',
'.rpl-bar__add{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px 10px;border-radius:999px;border:0;background:#ee7b6c;color:#2b1a16;font:800 15px/1.2 "Nunito",-apple-system,"Segoe UI",sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .2s,color .2s}',
'.rpl-bar__add svg{width:18px;height:18px;flex:none}',
'.rpl-bar__add[aria-pressed=true]{background:rgba(255,255,255,.14);color:#fff}',
'.rpl-bar__next{flex:none;display:flex;align-items:center;gap:6px;min-height:44px;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.14);color:#fff !important;font:800 15px/1.2 "Nunito",-apple-system,"Segoe UI",sans-serif;text-decoration:none !important;white-space:nowrap;transition:background .2s,color .2s}',
'.rpl-bar.is-added .rpl-bar__next{background:#f2c14e;color:#172235 !important}',
'.rpl-track{position:relative;height:6px;margin:30px 30px 12px 6px;border-radius:3px;background:#34466b}',
'.rpl-track__fill{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:#f2c14e;transition:width .6s cubic-bezier(.2,.8,.2,1)}',
'.rpl-track i{position:absolute;top:-5px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#34466b;border:3px solid #172235}',
'.rpl-track i.is-on{background:#f2c14e}',
'.rpl-track__train{position:absolute;top:-25px;margin-left:-34px;line-height:0;transition:left .6s cubic-bezier(.2,.8,.2,1)}',
'.rpl-nx__day{margin:0 0 10px;font:700 15px/1.3 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#2b2622}',
'.rpl-nx__day select{max-width:100%;min-height:40px;margin-left:6px;padding:4px 10px;border-radius:10px;border:1px solid rgba(43,38,34,.25);background:#fff;font:700 15px "Nunito",sans-serif;color:#2b2622}',
'.rpl-bar .rpl-bar__n.has-face{position:relative;width:44px;min-width:44px;height:44px;padding:0;background:#fbf5ea;overflow:visible}',
'.rpl-bar__n.has-face svg{width:44px;height:44px;border-radius:50%;display:block}',
'.rpl-bar__n.has-face b{position:absolute;right:-5px;top:-5px;display:grid;place-items:center;min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:#f2c14e;color:#172235;font-size:13px;font-weight:800;border:2px solid #172235}',
'.rpl-track.has-train{margin-top:54px}',
'.rpl-track.has-train .rpl-track__train{top:-41px;margin-left:0;transform:translateX(-100%);animation:rplchug 1.1s ease-in-out infinite alternate}',
'@keyframes rplchug{from{margin-top:0}to{margin-top:-2px}}',
'.rpl-train{display:block;overflow:visible}',
'.rpl-run{position:fixed;left:0;z-index:2147482400;pointer-events:none;line-height:0;animation:rplrun 2.8s cubic-bezier(.4,.1,.5,.95) forwards;will-change:transform}',
'@keyframes rplrun{from{transform:translateX(-105%)}to{transform:translateX(100vw)}}',
'.rpl-ask{padding:6px 4px 10px;text-align:center}',
'.rpl-ask__art{display:flex;justify-content:center;margin:4px 0 12px}',
'.rpl-ask__p{margin:0 auto 14px;max-width:400px;font-size:17px;font-weight:600;line-height:1.5;color:#2b2622}',
'.rpl-ask form{display:flex;flex-direction:column;gap:10px;max-width:400px;margin:0 auto}',
'.rpl-ask input[type=email]{min-height:52px;padding:0 18px;border-radius:999px;border:2px solid rgba(43,38,34,.25);font:600 17px "Nunito",sans-serif;color:#2b2622;background:#fff;text-align:center}',
'.rpl-fine a{color:#5f5650;text-decoration:underline}',
'.rpl-crow{display:flex;gap:12px;align-items:flex-start;margin:0 0 12px}',
'.rpl-crow .rpl-card{padding:10px 14px}',
'.rpl-cbtns{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 2px}',
'.rpl-calb{display:inline-flex;align-items:center;gap:6px;min-height:42px;padding:6px 14px;border-radius:999px;border:2px solid #24553f;background:#fffdf8;color:#24553f !important;font:800 14px/1.2 "Nunito",sans-serif;text-decoration:none !important;cursor:pointer}',
'.rpl-calb.is-main{background:#24553f;color:#fff !important}',
'.rpl-calb:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'.rpl-cdone{display:inline-flex;align-items:center;gap:6px;margin:6px 0 0;padding:3px 10px 3px 6px;border-radius:999px;background:#dcefe2;color:#1d4a35;font-size:13px;font-weight:800}',
'.rpl-cdone svg{width:15px;height:15px}',
'.rpl-call{margin:6px 0 10px;padding:12px 14px;border-radius:16px;background:#f6ecd9;font-size:14px;font-weight:600;color:#5f5650}',
'.rpl-call .rpl-btn{width:100%;margin-top:8px}',
'.rpl-stamp{position:fixed;top:30%;left:50%;z-index:2147482300;transform:translateX(-50%) rotate(-8deg);padding:8px 24px;border:4px solid #24553f;border-radius:16px;background:rgba(255,253,248,.94);color:#24553f;font:800 30px/1.1 "Nunito",-apple-system,"Segoe UI",sans-serif;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;opacity:0;pointer-events:none}',
'.rpl-stamp.is-next{border-color:#172235;color:#172235;transform:translateX(-50%) rotate(8deg)}',
'html.rpl-swiping,html.rpl-swiping body{overflow-x:hidden !important;overflow-x:clip !important}',
'.rpl-in{animation:rplin .22s cubic-bezier(.2,.8,.2,1)}',
'@keyframes rplin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
'.rpl-pick{display:inline-block;margin:0 0 4px;padding:2px 10px;border-radius:999px;background:#f2c14e;color:#3a2a00;font-size:12px;font-weight:800;letter-spacing:.02em}',
'.rpl-more{display:inline-flex;align-items:center;gap:6px;margin:8px 0 2px;min-height:40px;padding:6px 16px;border-radius:999px;background:#ee7b6c;color:#2b1a16 !important;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none !important}',
'.rpl-more:hover{background:#e0665b}',
'.rpl-bar.is-new{animation:rplnew 1.6s ease-in-out 3}',
'@keyframes rplnew{0%,100%{box-shadow:0 10px 30px rgba(15,20,35,.35),0 0 0 2px rgba(242,193,78,.55)}50%{box-shadow:0 10px 30px rgba(15,20,35,.35),0 0 0 7px rgba(242,193,78,.9)}}',
'.rpl-nx{margin:6px 0 12px}',
'.rpl-nx__ok{margin:0 0 8px;font:800 15px/1.3 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#1d4a35}',
'a.rpl-nxb{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:#172235;color:#fff !important;text-decoration:none !important;font-family:"Nunito",-apple-system,"Segoe UI",sans-serif;box-shadow:0 3px 0 #0c1220}',
'a.rpl-nxb:hover{background:#22304a}',
'.rpl-nxb__t{flex:1;min-width:0}',
'.rpl-nxb__t small{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#f2c14e}',
'.rpl-nxb__t b{display:block;font:600 18px/1.25 "Fraunces",Georgia,serif;color:#fff}',
'.rpl-nxb__t span{display:block;font-size:14px;font-weight:600;color:#d9dfed}',
'.rpl-nxb__go{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#f2c14e;color:#172235;font-size:20px;font-weight:800}',
'a.rpl-nxall{display:inline-block;margin:10px 0 0;font:700 15px/1.3 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#5f5650;text-decoration:underline}',
'.rpl-clash{margin:-4px 0 12px 68px;padding:8px 12px;border-radius:12px;background:#fff1c9;color:#5a4300;font-size:14px;font-weight:700}',
'.rpl-sug{margin:8px 0 12px;padding:12px 14px;border-radius:16px;background:#f6ecd9}',
'.rpl-sug h3{margin:0 0 8px;font:800 15px/1.3 "Nunito",sans-serif;color:#2b2622}',
'.rpl-sug ul{list-style:none;margin:0;padding:0}',
'.rpl-sug li{display:flex;align-items:center;gap:10px;padding:6px 0;font-size:15px;font-weight:700}',
'.rpl-sug li span{flex:1;min-width:0}.rpl-sug li small{display:block;font-weight:600;color:#5f5650;font-size:13px}',
'.rpl-mini{flex:none;min-height:40px;padding:6px 14px;border-radius:999px;border:2px solid #24553f;background:#fffdf8;color:#24553f;font:800 14px "Nunito",sans-serif;cursor:pointer}',
'.rpl-foot{flex:none;padding:12px 18px calc(14px + env(safe-area-inset-bottom));background:#fffdf8;border-top:1px solid rgba(43,38,34,.1)}',
'.rpl-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
'.rpl-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:10px 14px;border-radius:999px;border:2px solid #2b2622;background:#fffdf8;color:#2b2622;font:800 15px/1.2 "Nunito",sans-serif;cursor:pointer;text-align:center}',
'.rpl-btn--main{grid-column:1/-1;background:#ee7b6c;border-color:#ee7b6c;color:#2b1a16;font-size:17px}',
'.rpl-btn--main:hover{background:#e0665b;border-color:#e0665b}',
'.rpl-btn svg{width:18px;height:18px;flex:none}',
'.rpl-fine{margin:10px 0 0;font-size:13px;color:#5f5650;text-align:center}',
'.rpl-link{display:flex;gap:8px;margin:10px 0 0}',
'.rpl-link input{flex:1;min-width:0;min-height:40px;padding:0 12px;border-radius:10px;border:1px solid rgba(43,38,34,.2);font:600 13px ui-monospace,Menlo,monospace;background:#fff;color:#5f5650}',
'.rpl-ok{margin:10px 0 0;font-size:14px;font-weight:800;color:#1d4a35}',
'.rpl-empty{padding:26px 8px 30px;text-align:center}',
'.rpl-empty h3{margin:0 0 6px;font:600 22px/1.2 "Fraunces",Georgia,serif}',
'.rpl-empty p{margin:0 auto 16px;max-width:340px;font-size:16px;color:#5f5650}',
'.rpl-toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147482600;transform:translate(-50%,20px);max-width:min(92vw,420px);padding:10px 18px;border-radius:999px;background:#24553f;color:#fff;font:800 15px/1.3 "Nunito",sans-serif;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}',
'.rpl-toast.is-on{opacity:1;transform:translate(-50%,0)}',
'.rpl-toast.is-say{width:max-content;max-width:min(92vw,400px);padding:12px 16px;border-radius:18px;text-align:left;font-size:15px;line-height:1.4}',
'.rpl-toast.is-say .rpl-toast__act{display:block;margin:4px 0 0;padding:4px 0}',
'.rpl-warp{position:fixed;left:0;right:0;top:0;bottom:0;z-index:2147481000;display:none;align-items:center;justify-content:center;text-align:center;padding:24px 24px 130px;color:#fff;background:radial-gradient(120% 80% at 50% 0%,#2f4470 0%,#172235 65%);opacity:0;pointer-events:none}',
'.rpl-warp:before{content:"";position:absolute;inset:0;opacity:.85;background-image:radial-gradient(1.4px 1.4px at 12% 18%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 28% 62%,#fff 50%,transparent 51%),radial-gradient(1.6px 1.6px at 61% 12%,#ffe9a8 50%,transparent 51%),radial-gradient(1.2px 1.2px at 78% 44%,#fff 50%,transparent 51%),radial-gradient(1.4px 1.4px at 90% 24%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 44% 30%,#fff 50%,transparent 51%),radial-gradient(1.4px 1.4px at 8% 78%,#ffe9a8 50%,transparent 51%)}',
'.rpl-warp.is-on{display:flex;animation:rplwarp .16s ease-out forwards}',
'@keyframes rplwarp{to{opacity:1}}',
'.rpl-warp__in{position:relative;max-width:340px}',
'.rpl-warp__t{display:flex;justify-content:center;line-height:0;margin:0 0 18px;animation:rplwarpt .6s cubic-bezier(.2,.8,.2,1) both}',
'@keyframes rplwarpt{from{transform:translateX(-70vw)}to{transform:none}}',
'.rpl-warp__h{margin:0 0 8px;font:600 32px/1.12 "Fraunces",Georgia,serif;color:#f2c14e}',
'.rpl-warp__n{margin:0;font:700 16px/1.4 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#d9dfed;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
'@media(prefers-reduced-motion:reduce){.rpl-warp.is-on{animation:none;opacity:1}.rpl-warp__t{animation:none}}',
'.rpl-toast.is-top{bottom:auto !important;top:calc(14px + env(safe-area-inset-top))}',
'.rpl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
'.rpl-bar{background:rgba(23,34,53,.88);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 14px 34px rgba(15,20,35,.28),inset 0 0 0 1px rgba(255,255,255,.1);overflow:visible}',
'.rpl-bar.is-new{animation:rplnew2 2s ease-out 1}',
'@keyframes rplnew2{0%{box-shadow:0 14px 34px rgba(15,20,35,.28),0 0 0 0 rgba(242,193,78,.6)}100%{box-shadow:0 14px 34px rgba(15,20,35,.28),0 0 0 16px rgba(242,193,78,0)}}',
'.rpl-bar.is-sheen:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(100deg,transparent 35%,rgba(255,236,170,.5) 50%,transparent 65%);background-size:260% 100%;animation:rplsheen 1.3s ease-out 1}',
'@keyframes rplsheen{from{background-position:130% 0}to{background-position:-130% 0}}',
'.rpl-bar.is-bump .rpl-bar__n{animation:rplbump2 .45s cubic-bezier(.2,.8,.2,1)}',
'@keyframes rplbump2{0%{transform:scale(1)}45%{transform:scale(1.12)}100%{transform:scale(1)}}',
'.rpl-bar__add,.rpl-bar__next,.rpl-bar__go{font-weight:700}',
'.rpl-bar__n.has-face b{border-color:#1c2740}',
'.rpl-sheet{background:#fdfaf3;border-radius:28px 28px 0 0;box-shadow:0 -16px 50px rgba(15,20,35,.28)}',
'@media(min-width:700px){.rpl-sheet{border-radius:28px}}',
'.rpl-head{padding-top:28px}',
'.rpl-head:before{content:"";position:absolute;left:50%;top:10px;width:38px;height:4px;margin-left:-19px;border-radius:2px;background:rgba(255,255,255,.26)}',
'.rpl-x{top:20px;background:rgba(255,255,255,.1);font-size:22px}',
'.rpl-track{height:4px;border-radius:2px;background:rgba(255,255,255,.16)}',
'.rpl-track i{top:-3px;width:10px;height:10px;margin-left:-5px;border:0;background:#46557a}',
'.rpl-track.has-train .rpl-track__train{animation:none;top:-42px}',
'.rpl-list:before{left:27.5px;border-left:1.5px solid rgba(43,38,34,.12)}',
'.rpl-tile{background:#fff;color:#2b2622;border-radius:14px;padding:7px 0 8px;box-shadow:0 1px 2px rgba(43,38,34,.08),inset 0 0 0 1px rgba(43,38,34,.08)}',
'.rpl-tile i{color:#b8443a}.rpl-tile em{color:#5f5650;opacity:1}',
'.rpl-card{border:0;border-radius:18px;box-shadow:0 1px 2px rgba(43,38,34,.05),0 8px 22px rgba(43,38,34,.07)}',
'.rpl-pick{background:#fbf0cf;color:#6b4e00;font-weight:700;letter-spacing:0}',
'.rpl-more{background:#2b2622;color:#fff !important;font-weight:700;min-height:38px;padding:6px 16px}',
'.rpl-more:hover{background:#000}',
'.rpl-btn{border:1.5px solid rgba(43,38,34,.2);font-weight:700}',
'.rpl-btn--main{border-color:#ee7b6c;box-shadow:0 8px 18px rgba(238,123,108,.32)}',
'.rpl-mini,.rpl-calb{border-width:1.5px;font-weight:700}',
'.rpl-sug{margin:16px 0 12px;padding:14px 2px 0;border-radius:0;background:none;border-top:1px solid rgba(43,38,34,.1)}',
'.rpl-sug h3{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#6b5d52}',
'.rpl-clash{background:#fbf0cf;color:#6b4e00;font-weight:600}',
'.rpl-foot{background:rgba(255,253,248,.92);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
'.rpl-toast{background:rgba(23,34,53,.94);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font-weight:700;border-radius:16px;box-shadow:0 10px 28px rgba(15,20,35,.28)}',
'.rpl-stamp,.rpl-stamp.is-next{top:auto;bottom:46%;transform:translateX(-50%);padding:11px 22px;border:0;border-radius:999px;background:rgba(36,85,63,.95);color:#fff;font-size:17px;font-weight:700;letter-spacing:0;text-transform:none;box-shadow:0 12px 30px rgba(0,0,0,.25)}',
'.rpl-stamp.is-next{background:rgba(23,34,53,.95)}',
'.rpl-add--ev{box-shadow:0 8px 18px rgba(36,85,63,.28);font-weight:700}',
'.rpl-add--ev[aria-pressed=true]{border-width:1.5px}',
'a.rpl-nxb{box-shadow:0 8px 22px rgba(15,20,35,.18);border-radius:18px}',
'.rpl-nx__ok{font-weight:700}',
'.rpl-on{font-weight:700}',
'.rpl-ask input[type=email]{border-width:1.5px}',
'.rpl-bar .rpl-bar__n.has-face{width:46px;min-width:46px;height:46px;background:none}',
'.rpl-bar__n.has-face img{display:block;width:46px;height:46px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #f2c14e}',
'.rpl-bar__n.has-face b{right:-7px;top:-7px;min-width:22px;height:22px;border:2px solid #1c2740;font-size:12.5px}',
'.rpl-bar.is-ev{padding-left:9px}',
'.rpl-bar .rpl-bar__n.has-face{width:50px;min-width:50px;height:50px;background:none}',
'.rpl-bar__n.has-face svg,.rpl-bar__n.has-face img{display:block;width:50px;height:50px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 28%,#3a5288 0%,#1c2a4a 70%);box-shadow:0 0 0 2px #f2c14e,0 4px 10px rgba(0,0,0,.3)}',
'.rpl-bar__n.has-face b{right:-6px;top:auto;bottom:-5px;min-width:22px;height:22px;border:2px solid #1c2740;font-size:12.5px}',
'.rpl-bar__n .rpl-rally{transform-box:fill-box;transform-origin:50% 100%;animation:rplbob 2.6s ease-in-out infinite}',
'@keyframes rplbob{0%,100%{transform:translateY(.3px) rotate(-2.5deg)}50%{transform:translateY(-.9px) rotate(2.5deg)}}',
'.rpl-bar.is-bump .rpl-bar__n .rpl-rally{animation:rplhop .55s cubic-bezier(.3,1.6,.5,1)}',
'@keyframes rplhop{0%{transform:translateY(0)}40%{transform:translateY(-4.5px) rotate(-6deg)}100%{transform:translateY(0)}}',
'.rpl-bar.is-ev .rpl-bar__n{height:50px;padding:0}',
'.rpl-bar.is-swipe{flex-wrap:wrap;border-radius:28px;padding-top:9px;row-gap:7px}',
'.rpl-bar__swipe{flex:0 0 100%;display:flex;justify-content:space-between;gap:8px;margin:0;padding:0 6px 0 4px;white-space:nowrap;font:700 11px/1.25 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#c9d2e6}',
'.rpl-bar__swipe span:last-child{color:#f2c14e;text-align:right}',
'.rpl-bar__swipe i{font-style:normal}',
'@media(max-width:359px){.rpl-bar__swipe{white-space:normal;font-size:10.5px}}',
'.rpl-bar__lbl{display:none;font:800 12px/1.15 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#fff;text-align:left;margin-left:-2px}',
'.rpl-bar__lbl.is-save{color:#f2c14e}',
'.rpl-bar.is-ev .rpl-bar__lbl{display:block}',
'.rpl-bar.is-ev .rpl-bar__open{gap:9px;padding-right:4px}',
'.rpl-bar__add[data-act=save]{background:#fff;color:#172235}',
'.rpl-bar__add[data-act=see]{background:rgba(255,255,255,.14);color:#fff}',
'.rpl-bar__add{padding:8px 8px;font-size:14.5px}',
'.rpl-bar__next{padding:8px 12px}',
'.rpl-toast.has-act.is-on{pointer-events:auto}',
'.rpl-toast__act{margin:0 0 0 4px;padding:6px 2px;min-height:32px;border:0;background:none;color:#f2c14e;font:inherit;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;cursor:pointer}',
'.rpl-bar__nt{display:block;line-height:1.15;text-align:center}',
'.rpl-bar__nt i{font-style:normal}',
'.rpl-bar__nt small{display:block;font-size:10.5px;font-weight:700;opacity:.75;letter-spacing:.02em}',
'.rpl-nx__end{margin:0 0 8px;font:700 15px/1.4 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#2b2622}',
'a.rpl-btn{text-decoration:none !important}',
'a.rpl-btn.rpl-btn--main{color:#2b1a16 !important}',
'a.rpl-btn:not(.rpl-btn--main){color:#2b2622 !important}',
'.rpl-eve{position:relative;display:flex;gap:12px;align-items:flex-start;margin:0 0 12px}',
'.rpl-eve--solo{display:block;max-width:400px;margin:18px auto 4px;text-align:left}',
'.rpl-tile--eve{background:#172235;color:#fff;box-shadow:none}',
'.rpl-tile--eve i{color:#f2c14e}.rpl-tile--eve em{color:#c9d2e6}',
'.rpl-eve__card{position:relative;flex:1;min-width:0;padding:14px 16px 16px;border-radius:18px;overflow:hidden;color:#fff;background:radial-gradient(120% 90% at 85% 0%,#2f4470 0%,#172235 60%);box-shadow:0 8px 22px rgba(15,20,35,.2)}',
'.rpl-eve__card:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.9;background-image:radial-gradient(1.2px 1.2px at 12% 22%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 31% 64%,#fff 50%,transparent 51%),radial-gradient(1.4px 1.4px at 58% 16%,#ffe9a8 50%,transparent 51%),radial-gradient(1px 1px at 74% 48%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 91% 30%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 44% 38%,#fff 50%,transparent 51%);animation:rpltw 3.6s ease-in-out infinite alternate}',
'@keyframes rpltw{from{opacity:.35}to{opacity:.95}}',
'.rpl-eve__k{position:relative;margin:0 0 2px;font:800 11px/1.3 "Nunito",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f2c14e}',
'.rpl-eve__card h3{position:relative;margin:0 0 4px;font:600 21px/1.2 "Fraunces",Georgia,serif;color:#fff}',
'.rpl-eve__card p{position:relative;margin:0 0 12px;max-width:260px;font-size:15px;font-weight:600;line-height:1.45;color:#d9dfed}',
'.rpl-eve__go{position:relative;z-index:1;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 16px;border-radius:999px;background:#f2c14e;color:#172235 !important;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none !important}',
'.rpl-eve__go:hover{background:#ffd874}',
'.rpl-eve__card p.rpl-eve__miss{margin:14px 0 8px;padding-top:12px;border-top:1px solid rgba(255,255,255,.16);max-width:none;font:800 15px/1.3 "Nunito",sans-serif;color:#fff}',
'.rpl-eve__yt{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:6px 16px 6px 12px;border-radius:999px;background:#fff;color:#172235 !important;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none !important}',
'.rpl-eve__yt:hover{background:#f1f3f8}',
'.rpl-eve__yt svg{flex:none}',
'#rpl .rtt-subnote{display:none !important}',
'.rpl-share{margin:0 0 12px}',
'.rpl-sh.rpl-sh--pic{grid-column:1/-1;flex-direction:row;gap:10px;min-height:52px;background:#172235;border-color:#172235;color:#fff !important;font-size:15px}',
'.rpl-sh.rpl-sh--pic:hover{background:#22314d}',
'.rpl-gobtn{display:inline-flex;align-items:center;gap:7px;min-height:44px;margin:8px 0 0;padding:8px 16px;border-radius:999px;border:1.5px solid #c8553d;background:#fff;color:#a23f2a;font:800 14px/1.2 "Nunito",-apple-system,"Segoe UI",sans-serif;cursor:pointer}',
'.rpl-gobtn svg{width:18px;height:18px;flex:none}',
'.rpl-gobtn.is-on{background:#c8553d;border-color:#c8553d;color:#fff}',
'.rpl-gobtn:focus-visible{outline:3px solid #1d4a35;outline-offset:2px}',
'.rpl-going{display:inline-flex;align-items:center;gap:6px;margin:6px 0 0;padding:3px 12px 3px 9px;border-radius:999px;background:#fbe6e0;color:#8f3622;font-size:13px;font-weight:800}',
'.rpl-going svg{width:15px;height:15px;flex:none}',
'.rpl-bd{margin:4px 0 14px;padding:12px 10px 10px;border-radius:16px;background:#fff;border:1px solid rgba(43,38,34,.1)}',
'.rpl-bd__h{margin:0 0 10px;font:800 12px/1.3 "Nunito",-apple-system,"Segoe UI",sans-serif;letter-spacing:.1em;text-transform:uppercase;text-align:center;color:#5f5650}',
'.rpl-bd ul{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0;padding:0;list-style:none}',
'.rpl-bdi{display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;font:700 12px/1.3 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#5f5650}',
'.rpl-bdi svg{width:46px;height:46px;opacity:.4;filter:grayscale(1)}',
'.rpl-bdi.is-on svg{opacity:1;filter:none}',
'.rpl-bdi b{font-size:13px;font-weight:800;color:#2b2622}',
'.rpl-bdi a{display:inline-block;padding:6px 2px;color:#1d4a35;font-weight:700;text-decoration:underline;text-underline-offset:2px}',
'.rpl-bdi small{font-size:12px;padding:6px 2px}',
'.rpl-bdi i{font-style:normal;color:#24553f;font-weight:800;padding:6px 2px}',
'.rpl-share[hidden]{display:none}',
'.rpl-share__h{margin:0 0 10px;font:800 14px/1.3 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#2b2622;text-align:center}',
'.rpl-share__g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
'.rpl-sh{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:68px;padding:8px 4px;border-radius:14px;border:1.5px solid rgba(43,38,34,.16);background:#fff;color:#2b2622 !important;font:700 12.5px/1.2 "Nunito",-apple-system,"Segoe UI",sans-serif;text-decoration:none !important;text-align:center;cursor:pointer}',
'.rpl-sh svg{width:26px;height:26px;flex:none}',
'.rpl-sh:hover{background:#f6f1e7}',
'.rpl-sh:focus-visible{outline:3px solid #1d4a35;outline-offset:2px}',
'.rpl-eve__art{position:absolute;right:12px;top:10px;line-height:0;pointer-events:none}',
'.rpl-eve__k{margin-bottom:12px;padding-top:4px}',
'.rpl-linkbtn{padding:0;border:0;background:none;font:inherit;font-weight:800;color:#1d4a35;text-decoration:underline;cursor:pointer}',
'.rpl-it.is-past .rpl-tile,.rpl-it.is-past .rpl-card{opacity:.6}',
'.rpl-bar__add span:not(.rpl-sr){min-width:0;overflow:hidden;text-overflow:ellipsis}',
'.rpl-bar.is-tight .rpl-bar__lbl{display:none}',
'.rpl-bar.is-tight .rpl-bar__add{font-size:13.5px;letter-spacing:-.01em;padding:8px 6px}',
'.rpl-bar.is-tight .rpl-bar__add svg{width:16px;height:16px}',
'.rpl-opt{display:flex;align-items:flex-start;gap:10px;margin:2px 4px 4px;text-align:left;font:600 15px/1.4 "Nunito",-apple-system,"Segoe UI",sans-serif;color:#2b2622;cursor:pointer}',
'.rpl-opt input{flex:none;width:22px;height:22px;margin:0;accent-color:#24553f}',
'.rpl-optf{display:block !important;max-width:400px;margin:16px auto 0;padding:14px;border-radius:16px;background:#f6ecd9;text-align:left}',
'.rpl-optf .rpl-opt{margin:0}',
'.rpl-optm{display:flex;flex-direction:column;gap:10px;margin-top:12px}',
'.rpl-optm[hidden]{display:none}',
'.rpl-optm .rpl-fine{text-align:left;margin:0}',
'.rpl-face{display:block;width:50px;height:50px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 28%,#3a5288 0%,#1c2a4a 70%);box-shadow:0 0 0 2px #f2c14e,0 4px 10px rgba(0,0,0,.3)}',
'.rpl-bar__n.has-face .rpl-face svg,.rpl-bar__n.has-face .rpl-face img{width:50px;height:50px;border-radius:0;background:none;box-shadow:none;transform-origin:50% 100%;animation:rplbob2 2.6s ease-in-out infinite;will-change:transform}',
'@keyframes rplbob2{0%,100%{transform:translateY(1px) rotate(-2.5deg)}50%{transform:translateY(-1.5px) rotate(2.5deg)}}',
'.rpl-bar.is-bump .rpl-face svg{animation:rplhop2 .55s cubic-bezier(.3,1.6,.5,1)}',
'@keyframes rplhop2{0%{transform:translateY(0)}40%{transform:translateY(-8px) rotate(-6deg)}100%{transform:translateY(0)}}',
'@media(hover:none){.rpl-bar,.rpl-toast,.rpl-foot{-webkit-backdrop-filter:none;backdrop-filter:none}.rpl-bar{background:rgba(23,34,53,.97)}.rpl-foot{background:#fffdf8}}',
'.rpl-ov{overscroll-behavior:contain;touch-action:none}',
'.rpl-sheet{touch-action:pan-y}',
'.rpl-body{overscroll-behavior:contain;touch-action:pan-y}',
'.rpl a:focus-visible,.rpl button:focus-visible,.rpl select:focus-visible,.rpl input:focus-visible,.rpl [tabindex]:focus-visible{outline:3px solid #172235;outline-offset:2px}',
'.rpl-bar a:focus-visible,.rpl-bar button:focus-visible,.rpl-head button:focus-visible,.rpl-eve__card a:focus-visible,.rpl-toast button:focus-visible{outline-color:#f2c14e}',
'.rpl-btn--main:focus-visible{outline-color:#172235}',
'.rpl-add:focus-visible,.rpl-on:focus-visible,.rpl-nx a:focus-visible,.rpl-nx select:focus-visible{outline:3px solid #172235;outline-offset:3px}',
'#rpl-h:focus{outline:none}',
'.rpl-rm{width:44px;height:44px;color:#5f5650}',
'.rpl-card{padding-right:48px}',
'.rpl-mini,.rpl-calb,.rpl-more,.rpl-eve__go{min-height:44px}',
'.rpl-on{min-height:44px}',
'.rpl-day select,.rpl-nx__day select{min-height:44px}',
'.rpl-link input{min-height:44px}',
'.rpl-opt{min-height:44px;align-items:center}',
'.rpl-linkbtn{padding:10px 2px}',
'.rpl-it.is-past .rpl-card{opacity:1}',
'.rpl-ask input[aria-invalid=true],.rpl-optm input[aria-invalid=true]{border-color:#a83d33}',
'html.rpl-has-bar{scroll-padding-bottom:130px}',
'@media(max-width:350px){.rpl-bar{width:calc(100vw - 12px);padding:6px;gap:6px}.rpl-bar .rpl-bar__n.has-face,.rpl-face,.rpl-bar__n.has-face .rpl-face svg,.rpl-bar__n.has-face .rpl-face img{width:42px;min-width:42px;height:42px}.rpl-bar.is-ev .rpl-bar__n{height:42px}.rpl-bar__lbl{display:none !important}.rpl-bar__add{font-size:13.5px;padding:8px 6px}.rpl-bar__next{padding:8px 9px;font-size:14px}.rpl-bar__go{padding:9px 11px;font-size:14px}.rpl-bar__t{font-size:14.5px}.rpl-bar__swipe{white-space:normal;font-size:10.5px}.rpl-body{padding:12px 12px 4px}.rpl-foot{padding-left:12px;padding-right:12px}.rpl-head{padding-left:16px}.rpl-head h2{font-size:23px}.rpl-btn{font-size:14px;padding:10px 8px}.rpl-tile{width:50px}.rpl-list:before{left:24.5px}}',
'@media(max-height:480px){.rpl-sheet{max-height:100vh;max-height:100dvh;border-radius:0}.rpl-head{padding:12px 56px 8px 18px}.rpl-head:before{display:none}.rpl-x{top:6px}.rpl-track{display:none}.rpl-head h2{font-size:20px}.rpl-foot{padding:8px 14px calc(8px + env(safe-area-inset-bottom))}.rpl-acts{display:flex;gap:8px}.rpl-acts .rpl-btn{flex:1;min-height:44px;font-size:14px}.rpl-foot .rpl-fine{display:none}}',
'.rpl-body>.rpl-fine{margin:14px 0 12px}',
'@media(max-height:680px){.rpl-head{padding-top:22px;padding-bottom:10px}.rpl-track.has-train{margin-top:46px;margin-bottom:8px}.rpl-foot{padding-top:10px;padding-bottom:calc(10px + env(safe-area-inset-bottom))}.rpl-btn--main{font-size:16px}}',
'.rpl-bar.is-wait{opacity:0 !important;visibility:hidden !important;pointer-events:none !important}',
'.rpl-bar.is-empty .rpl-bar__n b{display:none}',
'.rpl-bar__x{flex:none;display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font:700 20px/1 "Nunito",sans-serif;cursor:pointer}',
'.rpl-bar__x:hover{background:rgba(255,255,255,.22)}.rpl-bar__x:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'.rpl-bar.is-empty .rpl-bar__go{background:#f2c14e;color:#172235}',
'.rpl-add--pg{max-width:380px;margin:16px 0 8px}',
'.rpl-add--svc{margin:12px 0 4px;min-height:44px;font-size:15px}',
'.rpl-add.rpl-grp[aria-pressed=true]{background:#24553f;color:#fff}',
'.rpl-how{list-style:none !important;margin:4px 0 18px !important;padding:0 !important;display:grid;gap:16px}',
'.rpl-how li{display:flex;gap:14px;align-items:flex-start;margin:0 !important;padding:0 !important}',
'.rpl-how li::before,.rpl-pk li::before{content:none !important;display:none !important}',
'.rpl-how__n{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#24553f;color:#fff;font:800 16px/1 "Nunito",sans-serif}',
'.rpl-how h3{margin:4px 0 3px;font:600 19px/1.25 "Fraunces",Georgia,serif;color:#2b2622}',
'.rpl-how p{margin:0;font:400 15.5px/1.45 "Nunito",sans-serif;color:#4a423c}',
'.rpl-how__art{display:flex;justify-content:center;margin:8px 0 14px;min-height:20px}',
'.rpl-pk{list-style:none !important;margin:0 0 12px !important;padding:0 !important;display:grid;gap:10px}',
'.rpl-pk li{display:flex;align-items:center;gap:12px;margin:0 !important;padding:12px 12px 12px 16px;border-radius:16px;background:#fff;border:1px solid rgba(43,38,34,.12)}',
'.rpl-pk__t{flex:1;min-width:0}.rpl-pk__t b{display:block;font:700 16px/1.3 "Nunito",sans-serif;color:#2b2622}',
'.rpl-pk__t small{display:block;margin-top:2px;font:600 13.5px/1.35 "Nunito",sans-serif;color:#5a514a}',
'.rpl-pk .rpl-add{width:auto;flex:none;margin:0;min-height:42px;padding:8px 14px;font-size:14.5px}',
'.rtt-pe-ride.has-rplq{position:relative}',
'.rtt-pe-ride.has-rplq>.ex-row{padding-right:58px !important}',
'.rpl-q{position:absolute;right:12px;top:18px;z-index:2;display:grid;place-items:center;width:38px;height:38px;min-height:38px;gap:0;margin:0;padding:0;border-radius:50%;border:2px solid #24553f;background:#fffdf8;color:#24553f;cursor:pointer;box-shadow:0 2px 0 rgba(23,58,43,.18);transition:transform .12s ease,background .15s ease}',
'html body section.rtt-pe-ride.has-rplq.has-rplq>button.rpl-q.rpl-add{display:grid !important}',
// Dec 4 2026 (Matt: the + looked "messed up"): a site-wide 44px minimum height made the 38px-wide circle an oval; it is a true circle again
'html body section.rtt-pe-ride>button.rpl-q.rpl-add{width:40px !important;height:40px !important;min-width:40px !important;min-height:40px !important;max-height:40px !important;aspect-ratio:1;padding:0 !important;border-radius:50% !important;box-shadow:none}',
'@media (pointer:coarse){html body section.rtt-pe-ride>button.rpl-q.rpl-add{width:44px !important;height:44px !important;min-width:44px !important;min-height:44px !important;max-height:44px !important}}',
'.rpl-q:hover{background:#eef5ef;transform:scale(1.06)}.rpl-q:active{transform:scale(.94)}',
'.rpl-q svg{width:18px;height:18px}',
'.rpl-q[aria-pressed=true]{background:#24553f;color:#fff}',
'.rpl-q:focus-visible{outline:3px solid #2b2622;outline-offset:2px}',
'.rpl-build{padding:2px 0 6px}',
'.rpl-bq{margin:0 0 16px}.rpl-bq h3,.rpl-bres h3{margin:0 0 8px;font:800 14px/1.3 "Nunito",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#5a514a}',
'.rpl-chips{display:flex;flex-wrap:wrap;gap:8px}',
'.rpl-chip{min-height:40px;padding:8px 15px;border-radius:999px;border:1.5px solid rgba(43,38,34,.22);background:#fff;color:#2b2622;font:700 15px/1.2 "Nunito",sans-serif;cursor:pointer;transition:background .12s,border-color .12s,transform .1s}',
'.rpl-chip:hover{border-color:#24553f}.rpl-chip:active{transform:scale(.96)}',
'.rpl-chip.is-on{background:#24553f;border-color:#24553f;color:#fff}',
'.rpl-chip:focus-visible{outline:3px solid #2b2622;outline-offset:2px}',
'.rpl-bres{margin-top:6px;padding:16px 14px 6px;border-radius:18px;background:#f3ecdf}',
'.rpl-bres h3{color:#24553f}',
'.rpl-bres .rpl-pk li{gap:12px;padding:10px 10px 10px 10px}',
'.rpl-bres .rpl-tile{width:50px;padding:5px 0 6px}',
'.rpl-bskip{flex:none;display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:#f3ecdf;color:#5a514a;font:700 20px/1 "Nunito",sans-serif;cursor:pointer}',
'.rpl-bskip:hover{background:#e8dfcf;color:#2b2622}',
'.rpl-btn[disabled]{opacity:.45;cursor:default;box-shadow:none}',
'.rpl-morebtn{width:100%;margin:4px 0 16px;border-style:dashed !important}',
'.rpl-strip-w{margin:0 0 14px}.rpl-strip-l{margin:0 0 6px;font:800 12.5px/1.3 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#5a514a}',
'.rpl-strip{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}',
'.rpl-sd{flex:none;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;width:42px;padding:6px 0 4px;border-radius:12px;border:1px solid rgba(43,38,34,.1);background:#fff;color:#2b2622;font:inherit;cursor:pointer}',
'.rpl-sd i{font-style:normal;font:800 11px/1 "Nunito",sans-serif;color:#8a8079}',
'.rpl-sd b{font:600 18px/1.2 "Fraunces",Georgia,serif}',
'.rpl-sd u{display:block;min-width:18px;height:18px;margin-top:2px;border-radius:9px;text-decoration:none;font:800 11.5px/18px "Nunito",sans-serif}',
'.rpl-sd.has{background:#24553f;border-color:#24553f;color:#fff}.rpl-sd.has i{color:#cfe3d6}.rpl-sd.has u{background:#f2c14e;color:#172235}',
'.rpl-sd.is-x{border-color:#b8443a}.rpl-sd.is-x:not(.has) b{color:#b8443a}',
'.rpl-sd.is-t{box-shadow:inset 0 -3px 0 #ee7b6c}',
'.rpl-sd[disabled]{cursor:default;opacity:.7}',
'.rpl-sd:focus-visible{outline:3px solid #2b2622;outline-offset:2px}',
'.rpl-it.is-flash .rpl-card{animation:rplflash 1.2s ease}',
'@keyframes rplflash{0%,100%{box-shadow:none}30%{box-shadow:0 0 0 3px #f2c14e}}',
'.rpl-intro{display:flex;gap:18px;align-items:flex-start;margin:26px 0 30px;padding:22px 22px 20px;border-radius:22px;background:#172235;color:#fff;font-family:"Nunito",-apple-system,"Segoe UI",sans-serif;box-shadow:0 18px 40px -26px rgba(15,20,35,.7)}',
'.rpl-intro__art{flex:none;width:64px;height:64px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 28%,#3a5288 0%,#1c2a4a 70%);box-shadow:0 0 0 3px #f2c14e}',
'.rpl-intro__art svg,.rpl-intro__art img{display:block;width:64px;height:64px}',
'.rpl-intro__t{flex:1;min-width:0}',
'html body .rpl-intro.rpl-intro p.rpl-intro__k{margin:0 0 4px !important;font:800 12.5px/1.3 "Nunito",sans-serif !important;letter-spacing:.1em;text-transform:uppercase;color:#f2c14e !important}',
'html body .rpl-intro.rpl-intro p.rpl-intro__h{margin:0 0 8px !important;font:600 24px/1.2 "Fraunces",Georgia,serif !important;color:#fff !important}',
'html body .rpl-intro.rpl-intro p.rpl-intro__p{margin:0 0 14px !important;font:400 16px/1.5 "Nunito",sans-serif !important;color:#dfe5f1 !important}',
'.rpl-intro__b{display:flex;flex-wrap:wrap;gap:10px}',
'.rpl-intro__b .rpl-btn{min-height:46px;padding:10px 20px}',
'.rpl-intro__b .rpl-btn:not(.rpl-btn--main){background:transparent;border-color:rgba(255,255,255,.4);color:#fff}',
'html body .rpl-intro.rpl-intro p.rpl-intro__have{margin:12px 0 0 !important;font-size:15px !important}',
'html body .rpl-intro .rpl-linkbtn{color:#f2c14e !important;padding:4px 0}',
'@media(max-width:560px){.rpl-intro{padding:18px 16px;gap:12px}.rpl-intro__art{width:46px;height:46px}.rpl-intro__art svg,.rpl-intro__art img{width:46px;height:46px}html body .rpl-intro.rpl-intro p.rpl-intro__h{font-size:21px !important}.rpl-intro__b .rpl-btn{flex:1 1 auto}}',
'#rpl .rpl-bar{background:#fffdf8;color:#2b2622;-webkit-backdrop-filter:none;backdrop-filter:none;border:1px solid rgba(43,38,34,.12);box-shadow:0 10px 30px -12px rgba(43,38,34,.35);padding:6px 6px 6px 8px}',
'#rpl .rpl-bar__t{font-size:15px}#rpl .rpl-bar__t small{opacity:1;color:#6b625b;font-size:13px}',
'#rpl .rpl-bar__go,#rpl .rpl-bar.is-empty .rpl-bar__go{background:#24553f;color:#fff;font-weight:700;padding:9px 15px}',
'#rpl .rpl-bar__add{background:#24553f;color:#fff;font-weight:700}',
'#rpl .rpl-bar__next{background:#f3ecdf;color:#2b2622 !important}#rpl .rpl-bar.is-added .rpl-bar__next{background:#24553f;color:#fff !important}',
'#rpl .rpl-bar__x{background:transparent;color:#8a8079;width:30px;height:30px;font-size:18px}#rpl .rpl-bar__x:hover{background:#f3ecdf;color:#2b2622}',
'#rpl .rpl-bar__n.has-face b{border-color:#fffdf8}',
'#rpl .rpl-bar .rpl-bar__n.has-face,#rpl .rpl-bar__n.has-face svg,#rpl .rpl-bar__n.has-face img{width:42px;min-width:42px;height:42px}',
'#rpl .rpl-bar__n.has-face svg,#rpl .rpl-bar__n.has-face img{box-shadow:none}',
'#rpl .rpl-ov{background:rgba(43,38,34,.32)}',
'#rpl .rpl-sheet{background:#fdfaf3}',
'#rpl .rpl-head{background:#fdfaf3;color:#2b2622;padding:24px 56px 10px 20px;border-bottom:1px solid rgba(43,38,34,.08)}',
'#rpl .rpl-head:before{background:rgba(43,38,34,.18)}',
'#rpl .rpl-head h2{color:#2b2622;font-size:23px}',
'#rpl .rpl-head p{color:#6b625b;font-weight:600;font-size:14.5px}',
'#rpl .rpl-x{top:14px;width:38px;height:38px;background:#f3ecdf;color:#2b2622;font-size:20px}',
'#rpl .rpl-x:focus-visible{outline-color:#2b2622}',
'#rpl .rpl-track{display:none}',
'#rpl .rpl-body{padding:14px 18px 6px}',
'#rpl .rpl-card{box-shadow:none;border:1px solid rgba(43,38,34,.1)}',
'#rpl .rpl-more{background:none;color:#24553f !important;padding:4px 0;min-height:32px;text-decoration:underline !important;text-underline-offset:3px}',
'#rpl .rpl-more:hover{background:none;color:#1d4a35 !important}',
'#rpl .rpl-btn--main{box-shadow:none;background:#24553f;border-color:#24553f;color:#fff}#rpl .rpl-btn--main:hover{background:#1d4a35;border-color:#1d4a35}',
'#rpl .rpl-foot{background:#fdfaf3;padding-top:10px}',
'#rpl .rpl-toast{background:#2b2622}',
'#rpl .rpl-bq{margin:0 0 14px}',
'#rpl .rpl-bq h3,#rpl .rpl-bres h3{margin:0 0 8px;font:700 15px/1.3 "Nunito",sans-serif;letter-spacing:0;text-transform:none;color:#2b2622}',
'#rpl .rpl-chip{min-height:36px;padding:6px 13px;font-size:14.5px;border-width:1px}',
'#rpl .rpl-bmore{border-top:1px solid rgba(43,38,34,.1);padding-top:6px}',
'#rpl .rpl-bmore__t{display:flex;align-items:center;gap:8px;width:100%;min-height:42px;padding:4px 0;border:0;background:none;color:#2b2622;font:700 15px/1.3 "Nunito",sans-serif;cursor:pointer;text-align:left}',
'#rpl .rpl-bmore__c{margin-left:auto;font-size:20px;color:#6b625b}',
'#rpl .rpl-bmore__n{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#24553f;color:#fff;font-size:12px}',
'#rpl .rpl-bmore.is-open h3{margin-top:8px}',
'#rpl .rpl-bres{background:none;padding:4px 0 0;border-top:1px solid rgba(43,38,34,.1);border-radius:0}',
'#rpl .rpl-bres h3{margin-top:12px;color:#24553f}',
'#rpl .rpl-morebtn{border:1px dashed rgba(43,38,34,.3) !important;min-height:44px}',
'#rpl .rpl-strip-l{letter-spacing:0;text-transform:none;font-size:14px;color:#2b2622}',
'html body aside.rpl-intro{background:#fffdf8;color:#2b2622;border:1px solid rgba(43,38,34,.12);box-shadow:none;padding:18px 20px;gap:14px;align-items:center;margin:22px 0 26px}',
'html body aside.rpl-intro .rpl-intro__art{width:52px;height:52px;box-shadow:none}html body aside.rpl-intro .rpl-intro__art svg,html body aside.rpl-intro .rpl-intro__art img{width:52px;height:52px}',
'html body .rpl-intro.rpl-intro p.rpl-intro__k{color:#b8443a !important;font-size:12px !important}',
'html body .rpl-intro.rpl-intro p.rpl-intro__h{color:#2b2622 !important;font-size:21px !important;margin:0 0 4px !important}',
'html body .rpl-intro.rpl-intro p.rpl-intro__p{color:#5a514a !important;font-size:15.5px !important;margin:0 0 12px !important}',
'html body aside.rpl-intro .rpl-intro__b{align-items:center;gap:16px}',
'html body aside.rpl-intro .rpl-btn--main{min-height:42px;padding:8px 18px;font-size:15px;box-shadow:none;background:#24553f;border-color:#24553f;color:#fff}',
'html body aside.rpl-intro .rpl-linkbtn{color:#24553f !important;font-weight:700;padding:6px 0}',
'html body aside.rpl-intro p.rpl-intro__have{margin:10px 0 0 !important}',
'@media(max-width:560px){html body aside.rpl-intro{align-items:flex-start;padding:16px}html body aside.rpl-intro .rpl-intro__art{width:40px;height:40px}html body aside.rpl-intro .rpl-intro__art svg,html body aside.rpl-intro .rpl-intro__art img{width:40px;height:40px}html body aside.rpl-intro .rpl-btn--main{flex:0 1 auto}}',
'.rpl-add{min-height:44px;border-width:1.5px;font-weight:700}',
'.rpl-add--svc{min-height:40px;font-size:14.5px}',
'#rpl .rpl-chips{gap:6px}#rpl .rpl-chip{min-height:34px;padding:5px 12px;font-size:14px}',
'#rpl .rpl-build .rpl-bq h3{margin-bottom:6px;font-size:14.5px}',
'#rpl .rpl-pk{grid-template-columns:minmax(0,1fr)}#rpl .rpl-pk__t{overflow:hidden}',
'#rpl .rpl-card .rpl-meta+.rpl-meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#rpl .rpl-card .rpl-day{display:inline-flex;align-items:center;margin:6px 14px 0 0;vertical-align:middle}#rpl .rpl-card .rpl-day select{margin-left:6px;min-height:36px}',
'#rpl .rpl-card .rpl-more{display:inline-flex;margin:6px 0 0;vertical-align:middle}',
'#rpl .rpl-card .rpl-nm{font-size:18px}',
'#rpl .rpl-bres .rpl-pk{gap:8px}#rpl .rpl-bres .rpl-pk li{padding:8px 8px 8px 8px;gap:10px;border-radius:14px}',
'#rpl .rpl-bres .rpl-tile{width:42px;padding:4px 0 5px;border-radius:10px}#rpl .rpl-bres .rpl-tile b{font-size:18px}#rpl .rpl-bres .rpl-tile i,#rpl .rpl-bres .rpl-tile em{font-size:10.5px}',
'#rpl .rpl-bres .rpl-pk__t b{font-size:15px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
'#rpl .rpl-bres .rpl-pk__t small{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#rpl .rpl-bskip{width:30px;height:30px;font-size:18px}',
'#rpl .rpl-eve__card{background:#fffdf8;color:#2b2622;border:1px solid rgba(43,38,34,.12);box-shadow:none}',
'#rpl .rpl-eve__card:before{display:none}',
'#rpl .rpl-eve__k{color:#b8443a}#rpl .rpl-eve__card h3{color:#2b2622;font-size:19px}#rpl .rpl-eve__card p{color:#5a514a}',
'#rpl .rpl-eve__go{background:#24553f;color:#fff !important}#rpl .rpl-eve__go:hover{background:#1d4a35}',
'#rpl .rpl-gift{display:flex;gap:12px;align-items:flex-start;margin:14px 0 14px;padding:14px 16px 16px;border-radius:18px;background:#fffdf8;border:1px solid rgba(43,38,34,.12);text-align:left}',
'#rpl .rpl-gift__cv{flex:none;width:64px;height:64px;border-radius:12px;object-fit:cover;box-shadow:0 2px 8px rgba(43,38,34,.18)}',
'#rpl .rpl-gift__ic{flex:none;width:44px;height:44px;border-radius:50%;background:#fbe9e6;color:#b8443a;display:flex;align-items:center;justify-content:center}',
'#rpl .rpl-gift__b{flex:1;min-width:0}#rpl .rpl-gift__k{margin:0 0 2px;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#b8443a}',
'#rpl .rpl-gift h3{margin:0 0 4px;font-size:19px;line-height:1.25;color:#2b2622}#rpl .rpl-gift__b>p{margin:0;font-size:15px;line-height:1.45;color:#5a514a}',
'#rpl .rpl-gift__a{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}',
'#rpl .rpl-gift__go,#rpl .rpl-gift__cart{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px 18px;border-radius:999px;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none !important}',
'#rpl .rpl-gift__go{background:#24553f;color:#fff !important}#rpl .rpl-gift__go:hover{background:#1d4a35}',
'#rpl .rpl-gift__cart{background:#fff;color:#24553f !important;border:2px solid #24553f}',
'#rpl .rpl-gift__go:focus-visible,#rpl .rpl-gift__cart:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'#rpl .rpl-gift__b>p.rpl-gift__f{margin:10px 0 0;font-size:12px;color:#6b625a}',
'@media(max-width:480px){#rpl .rpl-gift__a>a{flex:1 1 100%}}',
'#rpl .rpl-gift__ages{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:12px 0 0}#rpl .rpl-gift__ages span{flex:1 1 100%;font:800 13px/1.3 "Nunito",sans-serif;color:#2b2622}',
'#rpl .rpl-gift__ages a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:44px;border-radius:12px;border:2px solid rgba(43,38,34,.18);background:#fff;color:#2b2622 !important;font:800 16px/1 "Nunito",sans-serif;text-decoration:none !important}',
'#rpl .rpl-gift__ages a:hover,#rpl .rpl-gift__ages a:focus-visible{border-color:#24553f;outline:0}',
'#rpl .rpl-gday{display:flex;align-items:center;gap:10px;margin:10px 0 0;padding:10px 12px;border-radius:14px;background:#fffdf8;border:1px solid rgba(43,38,34,.12);color:#2b2622 !important;text-decoration:none !important;text-align:left}',
'#rpl .rpl-gday__ic{flex:none;width:36px;height:36px;border-radius:50%;background:#fbe9e6;color:#b8443a;display:flex;align-items:center;justify-content:center}#rpl .rpl-gday__ic svg{width:18px;height:18px}',
'#rpl .rpl-gday__t{flex:1;min-width:0}#rpl .rpl-gday__t b{display:block;font:800 15px/1.3 "Nunito",sans-serif}#rpl .rpl-gday__t small{display:block;font-size:13px;line-height:1.4;color:#5a514a}',
'#rpl .rpl-gday__go{flex:none;font:800 14px/1.2 "Nunito",sans-serif;color:#24553f;white-space:nowrap}',
'#rpl .rpl-gday:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'#rpl .rpl-gshare{display:flex;align-items:center;gap:10px;min-height:44px;margin:0 0 10px;font:700 15px/1.35 "Nunito",sans-serif;color:#2b2622;text-align:left;cursor:pointer}#rpl .rpl-gshare input{flex:none;width:22px;height:22px;accent-color:#24553f}',
'#rpl .rpl-sd.is-g{border-color:#b8443a;box-shadow:inset 0 -3px 0 #b8443a}',
'@media(max-width:420px){#rpl .rpl-gday{flex-wrap:wrap}#rpl .rpl-gday__go{flex:1 1 100%;padding-left:46px}}',
'#rpl .rpl-eve__card p.rpl-eve__miss{color:#2b2622;border-top-color:rgba(43,38,34,.1)}',
'#rpl .rpl-eve__yt{background:#f3ecdf}',
'#rpl .rpl-tile--eve{background:#fff;color:#2b2622;box-shadow:0 1px 2px rgba(43,38,34,.08),inset 0 0 0 1px rgba(43,38,34,.08)}#rpl .rpl-tile--eve i{color:#b8443a}#rpl .rpl-tile--eve em{color:#5f5650}',
'#rpl .rpl-x:focus-visible,#rpl .rpl-btn:focus-visible,#rpl .rpl-rm:focus-visible,#rpl .rpl-mini:focus-visible,#rpl .rpl-bar__open:focus-visible,#rpl .rpl-bar__add:focus-visible,#rpl .rpl-bar__next:focus-visible,#rpl .rpl-bar__x:focus-visible,#rpl .rpl-chip:focus-visible,#rpl .rpl-sd:focus-visible,#rpl .rpl-bskip:focus-visible,#rpl .rpl-bmore__t:focus-visible,#rpl .rpl-linkbtn:focus-visible,#rpl .rpl-more:focus-visible,#rpl .rpl-nm:focus-visible,#rpl select:focus-visible,#rpl input:focus-visible,#rpl a:focus-visible,#rpl button:focus-visible,.rpl-add:focus-visible,.rpl-q:focus-visible,.rpl-intro .rpl-btn:focus-visible,.rpl-intro .rpl-linkbtn:focus-visible{outline:3px solid #172235 !important;outline-offset:2px !important}',
'#rpl .rpl-chip{border-color:#8a8079}#rpl .rpl-chip.is-on{border-color:#24553f}',
'#rpl .rpl-sd{border-color:#8a8079}#rpl .rpl-sd i{color:#5a514a;font-size:12px}#rpl .rpl-sd u{font-size:12px}',
'#rpl .rpl-bar__x{color:#5a514a}',
'#rpl .rpl-bres .rpl-tile i,#rpl .rpl-bres .rpl-tile em,#rpl .rpl-bar__nt small,#rpl .rpl-eve__k{font-size:12px}',
'#rpl select,#rpl input{font-size:16px}',
'@media (pointer:coarse){#rpl .rpl-chip{min-height:44px;padding:8px 14px}#rpl .rpl-bskip,#rpl .rpl-bar__x,#rpl .rpl-x{width:44px;height:44px}#rpl .rpl-sd{width:46px;min-height:60px}#rpl .rpl-more,#rpl .rpl-linkbtn,#rpl .rpl-bmore__t{min-height:44px}html body aside.rpl-intro .rpl-linkbtn{min-height:44px}.rpl-q.rpl-q{width:44px;height:44px;min-height:44px}.rtt-pe-ride.has-rplq>.ex-row{padding-right:64px !important}}',
'@media (prefers-reduced-motion:reduce){.rpl-q,.rpl-chip{transition:none !important}.rpl-q:hover,.rpl-q:active,.rpl-chip:active{transform:none !important}.rpl-it.is-flash .rpl-card{animation:none !important}#rpl .rpl-ov,#rpl .rpl-sheet,#rpl .rpl-bar,#rpl .rpl-toast{transition:none !important}}',
'@media (forced-colors:active){.rpl-chip.is-on,.rpl-sd.has,.rpl-q[aria-pressed=true],.rpl-add[aria-pressed=true]{outline:2px solid CanvasText}}',
'#rpl .rpl-bar__n .rpl-rally,#rpl .rpl-face svg,#rpl .rpl-bar__n.has-face .rpl-face svg,#rpl .rpl-bar__n.has-face .rpl-face img{animation-iteration-count:3 !important}',
'.rpl-intro__art *{animation:none !important}',
'#rpl .rpl-near{margin:4px 0 16px;padding:14px 14px 12px;border-radius:16px;background:#fff;border:1px solid rgba(43,38,34,.12)}',
'#rpl .rpl-near__top{display:flex;align-items:center;justify-content:space-between;gap:10px}',
'#rpl p.rpl-near__h{margin:0 0 4px;font:600 18px/1.25 "Fraunces",Georgia,serif;color:#2b2622}',
'#rpl p.rpl-near__p{margin:0 0 12px;font-size:15px;line-height:1.45;color:#5a514a}',
'#rpl .rpl-near__go{width:100%}',
'#rpl .rpl-near .rpl-pk{margin:8px 0 6px;gap:0}',
'#rpl .rpl-near .rpl-pk li{padding:10px 0;border:0;border-top:1px solid rgba(43,38,34,.08);border-radius:0;background:none}',
'#rpl .rpl-near .rpl-pk li:first-child{border-top:0}',
'#rpl a.rpl-near__a{display:block;font:700 15.5px/1.3 "Nunito",sans-serif;color:#2b2622;text-decoration:none}#rpl a.rpl-near__a:hover{text-decoration:underline}',
'#rpl .rpl-near .rpl-q{position:static;flex:none}',
'#rpl .rpl-links{list-style:none !important;margin:0 0 14px !important;padding:0 !important;border-radius:16px;background:#fff;border:1px solid rgba(43,38,34,.12)}',
'#rpl .rpl-links li{margin:0 !important;padding:0 !important;border-top:1px solid rgba(43,38,34,.08)}#rpl .rpl-links li:first-child{border-top:0}#rpl .rpl-links li::before{content:none !important}',
'#rpl a.rpl-lnk{display:flex;align-items:center;gap:12px;min-height:56px;padding:12px 16px;color:#2b2622 !important;text-decoration:none !important}',
'#rpl a.rpl-lnk b{display:block;font:700 15.5px/1.3 "Nunito",sans-serif}#rpl a.rpl-lnk small{display:block;margin-top:2px;font:400 14px/1.4 "Nunito",sans-serif;color:#5a514a}',
'#rpl a.rpl-lnk>span:first-child{flex:1;min-width:0}#rpl a.rpl-lnk>span:last-child{flex:none;color:#24553f;font-size:18px}',
'#rpl a.rpl-lnk:hover b{text-decoration:underline}',
'#rpl a.rpl-lnk--in{margin:6px -14px -12px;border-top:1px solid rgba(43,38,34,.08);border-radius:0 0 16px 16px}',
'#rpl .rpl-lnk__dot{flex:none;width:10px;height:10px;border-radius:50%;background:#d93a2e;box-shadow:0 0 0 3px rgba(217,58,46,.18)}',
'.rgm .rpl-livadd{display:inline-flex;align-items:center;gap:7px;padding:9px 14px;min-height:40px;border:0;border-radius:999px;background:#fff;color:#0b1530;font:inherit;font-weight:800;font-size:.85rem;line-height:1.2;cursor:pointer}',
'.rgm .rpl-livadd svg{width:16px;height:16px;flex:none}',
'.rgm .rpl-livadd[aria-pressed=true]{background:#24553f;color:#fff}',
'.rgm .rpl-livadd[hidden]{display:none}',
'.rgm .rpl-livadd:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'@media (pointer:coarse){.rgm .rpl-livadd{min-height:44px}}',
'.rgm .rpl-livemeta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;margin:10px 0 0;font:600 14px/1.35 "Nunito",system-ui,sans-serif;color:rgba(255,255,255,.88)}',
'.rgm .rpl-livemeta[hidden]{display:none}',
'.rgm .rpl-livemeta>span{display:inline-flex;align-items:center;gap:7px}',
'.rgm .rpl-livemeta svg{width:15px;height:15px;flex:none;color:#f2c14e}',
'.rgm .rpl-livesee{min-height:32px;padding:4px 0;border:0;background:none;color:#f2c14e;font:800 14px/1.2 "Nunito",system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}',
'.rgm .rpl-livesee:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'@media (pointer:coarse){.rgm .rpl-livesee{min-height:44px}}',
'.rgm .rpl-livepill{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 6px 0 11px;border:0;border-radius:999px;background:rgba(0,0,0,.45);color:#fff;font:inherit;font-size:.78rem;font-weight:800;cursor:pointer}',
'.rgm .rpl-livepill[hidden]{display:none}',
'.rgm .rpl-livepill svg{width:15px;height:15px;flex:none}',
'.rgm .rpl-livepill b{display:grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#f2c14e;color:#0b1530;font-size:12px}',
'.rgm .rpl-livepill:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}',
'@media (pointer:coarse){.rgm .rpl-livepill{height:44px}}',
'@media (max-width:380px){.rgm .rpl-livepill span{display:none}}',
'@media(prefers-reduced-motion:reduce){.rpl-bar.is-sheen:after,.rpl-bar.is-new,.rpl-in{animation:none !important}.rpl-face svg{animation:none !important}.rpl-eve__card:before{animation:none}.rpl-bar__n .rpl-rally{animation:none !important}.rpl-bar,.rpl-sheet,.rpl-ov,.rpl-add,.rpl-toast{transition:none}.rpl-spark,.rpl-bar.is-bump .rpl-bar__n{animation:none;display:none}.rpl-bar.is-bump .rpl-bar__n{display:grid}}'
].join('\n');
var ICON = {
plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>',
check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5M5 12v7.5h14V12"/></svg>',
save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>'
};
function lights() { return ''; }
var root, bar, ov, sheet, toastEl, lastFocus, mode = 'plan', shared = null, saveOpen = false, saveDone = '';
function build() {
var st = document.createElement('style'); st.id = 'rpl-css'; st.textContent = CSS; document.head.appendChild(st);
root = document.createElement('div'); root.className = 'rpl'; root.id = 'rpl';
try { new MutationObserver(function () { [].forEach.call(root.querySelectorAll('.rtt-subnote'), function (x) { if (x.style.getPropertyPriority('display') !== 'important') x.style.setProperty('display', 'none', 'important'); }); }).observe(root, { childList: true, subtree: true }); } catch (e) { }
window.addEventListener('pagehide', function () {
try {
if (plan.touched && document.getElementById('rtt-vt') && bar.classList.contains('is-on') && !bar.classList.contains('is-wait') && !ov.classList.contains('is-on')) {
var c = bar.cloneNode(true), lib = root.querySelector(':scope > svg'); c.classList.remove('is-new', 'is-bump', 'is-sheen', 'is-inst');
sessionStorage.setItem('rtt-vt-bar', (lib ? lib.outerHTML : '') + c.outerHTML);
if ((sessionStorage.getItem('rtt-vt-css') || '').length !== CSS.length) sessionStorage.setItem('rtt-vt-css', CSS);
} else sessionStorage.removeItem('rtt-vt-bar');
} catch (e) { }
});
root.innerHTML = '<div class="rpl-bar" role="region" aria-label="' + T('share_title') + '"><p class="rpl-bar__swipe" hidden><span><i aria-hidden="true">←</i> ' + T('swipe_left') + '</span><span>' + T('swipe_right') + ' <i aria-hidden="true">→</i></span></p><button type="button" class="rpl-bar__open" aria-haspopup="dialog"><span class="rpl-bar__n" aria-hidden="true">0</span><span class="rpl-bar__lbl" aria-hidden="true"></span><span class="rpl-bar__t"></span><span class="rpl-bar__go" aria-hidden="true"></span></button><button type="button" class="rpl-bar__add" hidden></button><a class="rpl-bar__next" hidden></a><button type="button" class="rpl-bar__x" hidden>×</button></div>' +
'<div class="rpl-ov"><div class="rpl-sheet" role="dialog" aria-modal="true" aria-labelledby="rpl-h" tabindex="-1"></div></div>' +
'<div class="rpl-toast" role="status" aria-live="polite"></div><div class="rpl-sr" id="rpl-live" role="status" aria-live="polite" aria-atomic="true"></div>';
document.body.appendChild(root);
bar = root.querySelector('.rpl-bar'); if (ARRIVED) { bar.classList.add('is-inst'); setTimeout(function () { bar.classList.remove('is-inst'); }, 700); } ov = root.querySelector('.rpl-ov'); sheet = root.querySelector('.rpl-sheet'); toastEl = root.querySelector('.rpl-toast');
bar.querySelector('.rpl-bar__open').addEventListener('click', function () { if (!count() && !cur) { if (canBuild()) return openBuild('bar'); track('plan_how_open', { source: 'bar', page_type: PAGE_TYPE }); return openSheet('how', 'bar'); } if (wantsSave() && plan.opened) openSave('bar'); else openSheet('plan', 'bar'); });
var bx = bar.querySelector('.rpl-bar__x'); bx.setAttribute('aria-label', tr('close'));
bx.addEventListener('click', function () { try { localStorage.setItem(EMPTY_X, String(Date.now())); } catch (e) { } emptyReady = false; track('plan_empty_dismiss', { page_type: PAGE_TYPE }); refresh(); });
bar.querySelector('.rpl-bar__add').addEventListener('click', function () {
if (!cur) return;
var act = this.getAttribute('data-act');
if (act === 'save') { track('plan_bar_save', { plan_size: count() }); return openSave('bar'); }
if (act === 'see') return openSheet('plan', 'bar');
add(cur, 'bar'); bump();
});
bar.querySelector('.rpl-bar__next').addEventListener('click', function () { track('plan_next_click', { event_slug: this.getAttribute('data-k'), from: cur ? cur.k : '', added: cur && plan.items[cur.k] ? 1 : 0, source: 'bar' }); });
ov.addEventListener('click', function (e) { if (e.target === ov) closeSheet(); });
ov.addEventListener('wheel', function (e) { var b = e.target.closest && e.target.closest('.rpl-body'); if (!b || b.scrollHeight <= b.clientHeight) e.preventDefault(); }, { passive: false });   // the page behind stays still
document.addEventListener('keydown', function (e) {
if (!ov.classList.contains('is-on')) return;
if (e.key === 'Escape') return closeSheet();
if (e.key !== 'Tab') return;
var fs = [].filter.call(sheet.querySelectorAll('a[href],button:not([disabled]),input,select,[tabindex]:not([tabindex="-1"])'), function (el) { return el.offsetParent !== null; });
if (!fs.length) return;
var first = fs[0], last = fs[fs.length - 1], a = document.activeElement;
if (e.shiftKey && (a === first || a === sheet || !sheet.contains(a))) { e.preventDefault(); last.focus(); }
else if (!e.shiftKey && (a === last || !sheet.contains(a))) { e.preventDefault(); first.focus(); }
});
sheet.addEventListener('click', onSheetClick);
sheet.addEventListener('change', function (e) {
var s = e.target.closest('select[data-k]'); if (!s) return;
var it = plan.items[s.getAttribute('data-k')]; if (it) { it.p = s.value || null; save(); refresh(); track('plan_change_day', { event_slug: it.k }); }
});
sheet.addEventListener('submit', onSaveSubmit);
sheet.addEventListener('scroll', function (e) { if (e.target.classList && e.target.classList.contains('rpl-body')) bodyTop = e.target.scrollTop; }, true);
sheet.addEventListener('change', function (e) { if (e.target.id !== 'rpl-nl') return; var m = sheet.querySelector('.rpl-optm'); if (m) { m.hidden = !e.target.checked; if (e.target.checked) { var em = sheet.querySelector('#rpl-em'); em && em.focus(); } } });
}
var toastT;
var BOOK_URL = CFG.bookUrl || 'https://www.rallytakesthetrain.com/';
function say(code) {
var isAdd = code.charAt(0) === 'a', c = +code.slice(1) || 1, i = isAdd ? (c <= 8 ? c : 5 + (c - 5) % 4) : (c <= 6 ? c : 2 + (c - 2) % 5);
var key = (isAdd ? 'sw_add_' : 'sw_skip_') + i, label = '', fn = null;
if (isAdd && i === 1) { label = tr('go_see'); fn = function () { openSheet('plan', 'tip'); }; }
else if (isAdd && i === 2) { if (!isSaved()) { label = tr('save_my_plan'); fn = function () { openSave('tip'); }; } else { label = tr('go_see'); fn = function () { openSheet('plan', 'tip'); }; } }
else if (isAdd && i === 3 && YT_URL) { label = tr('eve_yt'); fn = function () { window.open(YT_URL, '_blank', 'noopener'); }; }
else if (isAdd && i === 4) { label = tr('sw_book_btn'); fn = function () { location.href = BOOK_URL; }; }
track('plan_tip', { tip: key });
toast(tr(key, { btn: tr('lbl_my_plan') }), label, fn ? function () { track('plan_tip_click', { tip: key }); fn(); } : null, true);
}
var sayUntil = 0;
function toast(msg, label, fn, isSay) {
if (isSay) {                                                      // Rally's lines never talk over each other
var wait = sayUntil - Date.now();
if (wait > 0 && toastEl.classList.contains('is-on')) { setTimeout(function () { toast(msg, label, fn, isSay); }, wait + 350); return; }
sayUntil = Date.now() + 7500;
}
toastEl.classList.toggle('is-say', !!isSay);
toastEl.innerHTML = '<span>' + esc(msg) + '</span>' + (label ? ' <button type="button" class="rpl-toast__act">' + esc(label) + '</button>' : '');
toastEl.classList.toggle('has-act', !!label);
var tb = toastEl.querySelector('button'); if (tb) tb.onclick = function () { toastEl.classList.remove('is-on'); fn(); };
toastEl.classList.toggle('is-top', ov.classList.contains('is-on')); toastEl.classList.add('is-on'); clearTimeout(toastT);
toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, isSay ? 7500 : label ? 6000 : msg.length > 40 ? 4200 : 2600);
}
function localSave() { return optIn() || CFG.email === false; }
function isSaved() { return !!plan.email || (localSave() && !!plan.saved); }
function wantsSave() { return !isSaved() && count() >= GOAL; }
function saveMode() {
if (localSave() && !plan.saved && !plan.email) { plan.saved = 1; plan.sig = planSig(); save(); track('plan_save', { plan_size: count(), weekly: 0, local: 1 }); }
return isSaved() ? 'saved' : 'ask';
}
function openSave(src) { openSheet(saveMode(), src); var em = sheet.querySelector('#rpl-em'); if (em) setTimeout(function () { em.focus(); }, 80); }
function addBtn(data, extra) {
var b = document.createElement('button'); b.type = 'button'; b.className = 'rpl-add' + (extra ? ' ' + extra : ''); b.setAttribute('data-rpl-k', data.k);
b.addEventListener('click', function () {
if (plan.items[data.k]) { remove(data.k); toast(tr('t_removed')); }
else { add(data); bump(); }
});
paintBtn(b); return b;
}
var quick = [];
function placeQuick() { quick.forEach(function (x) { var r = x[1]; if (r.offsetHeight) x[0].style.top = Math.round(r.offsetTop + (r.offsetHeight - (x[0].offsetHeight || 38)) / 2) + 'px'; }); }
function paintBtn(b) {
var k = b.getAttribute('data-rpl-k'), on = !!plan.items[k], d = onPage[k] || plan.items[k] || {};
b.setAttribute('aria-pressed', on ? 'true' : 'false');
if (b.classList.contains('rpl-q')) { b.innerHTML = (on ? ICON.check : ICON.plus) + '<span class="rpl-sr">' + T(on ? 'on_my_plan' : 'add_to_my_plan') + ': ' + esc(d.n || '') + '</span>'; b.title = tr(on ? 'on_my_plan' : 'add_to_my_plan'); return; }
b.innerHTML = (on ? ICON.check + '<span>' + T('on_my_plan') + '</span>' : ICON.plus + '<span>' + T('add_to_my_plan') + '</span>') + '<span class="rpl-sr"> ' + esc(d.n || '') + '</span>';
}
function paintCard(sec) {
var on = !!plan.items[sec.getAttribute('data-rpl-card')], tag = sec.querySelector('.rpl-on'), sm = sec.querySelector('.rtt-pe-ride__book small');
if (tag) tag.hidden = !on;
var want = on ? tr('card_on_plan') : tr('card_read_then_add');
if (sm && sm.textContent !== want) sm.textContent = want;
}
function dayLine(x) { return dayLine0(x) + (x.city ? ' \u00b7 ' + esc(x.city) : ''); }
function dayLine0(x) { return x.flex ? (x.d.f ? T('free') + ' \u00b7 ' : '') + T('open_now') : x.d.f ? T('free_comma', { day: fmtDay(x.pk.date) }) : esc(fmtDay(x.pk.date)); }
function paintNext(el) {
var k = el.getAttribute('data-k'), on = !!plan.items[k], x = nextAfter(k), h = '';
if (on && plan.items[k].s) h += '<p class="rpl-nx__ok">' + T('rally_started') + '</p>';
if (on) {
var it = plan.items[k], t = today(), o = options(it).filter(function (q) { return q.date >= t; }), pk = chosen(it);
if (o.length > 1) {
h += '<p class="rpl-nx__day"><label>' + T('which_day_going') + '<select data-k="' + esc(k) + '">' + (pk && pk.flex ? '<option value="" selected>' + T('not_sure_yet') + '</option>' : '');
o.forEach(function (q) { h += '<option value="' + q.date + '"' + (pk && q.date === pk.date ? ' selected' : '') + '>' + esc(fmtDay(q.date)) + '</option>'; });
h += '</select></label></p>';
}
}
if (x) h += '<a class="rpl-nxb" href="' + esc(itemUrl(x.d)) + '" data-rpl-nextev="' + esc(x.d.k) + '"><span class="rpl-nxb__t"><small>' + (on ? T('next_event') : T('or_next_event')) + '</small><b>' + esc(x.d.n) + '</b><span>' + (x.near ? esc(x.d.w || '') : dayLine(x)) + '</span></span><span class="rpl-nxb__go" aria-hidden="true">→</span></a>';
if (!x && cityList.length) { var pr = progress(); h += '<p class="rpl-nx__end">' + T('seen_all', { n: pr.total }) + '</p>'; }
if (cityHref) h += '<a class="rpl-nxall" href="' + esc(cityHref) + '#find" data-rpl-back>' + T('see_all_events') + '</a>';
el.innerHTML = h;
}
var placeQ = 0;
var viewSent = 0;
function place() {
var off = 14, vh = window.innerHeight;
var cb = document.querySelector('.gdpr-cookie-banner'), cr = cb && cb.getBoundingClientRect(), cs0 = cb && getComputedStyle(cb);
bar.classList.toggle('is-wait', !!(cb && cr.height > 4 && cr.top < vh && cr.bottom > 0 && cs0.display !== 'none' && cs0.visibility !== 'hidden' && +cs0.opacity > 0.1));
if (bar.classList.contains('is-on') && !bar.classList.contains('is-wait')) { var ph = document.getElementById('rtt-vt-barph'); if (ph && ph.parentNode) ph.parentNode.removeChild(ph); }
if (!viewSent && bar.classList.contains('is-on') && !bar.classList.contains('is-wait')) { viewSent = 1; track('plan_view', { plan_size: count() }); }
[].forEach.call(document.querySelectorAll('.rtt-sticky,.rtt-xf__pill,.rtt-cf'), function (el) {
var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
if (r.height < 4 || r.top >= vh || r.bottom < vh - 220 || cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < 0.1) return;
off = Math.max(off, vh - r.top + 10);
});
bar.style.bottom = 'calc(' + off + 'px + env(safe-area-inset-bottom))';
toastEl.style.bottom = 'calc(' + (off + Math.max(58, bar.offsetHeight) + 10 + (Date.now() < runUntil ? 56 : 0)) + 'px + env(safe-area-inset-bottom))';
}
function placeSoon() { if (placeQ) return; placeQ = setTimeout(function () { placeQ = 0; place(); }, 120); }
var ART = null;
function art() {
if (ART) return ART;
ART = { engine: '', cars: [], face: '' };
var tr0 = document.querySelector('.xn-train'), cars = tr0 ? tr0.querySelectorAll('.xn-car') : [], i;
if (!cars.length) return ART;
var e = cars[0].cloneNode(true); e.removeAttribute('transform'); e.setAttribute('class', 'rpl-car');
[].forEach.call(e.querySelectorAll('[fill^="url(#xn-halo"],[fill^="url(#xn-beam"]'), function (x) { x.remove(); });
var r = e.querySelector('.xn-rally'); if (r) { r.setAttribute('class', 'rpl-rally'); ART.face = r.outerHTML; }
ART.engine = e.outerHTML;
for (i = 1; i < cars.length; i++) { if (cars[i].querySelector('.xn-rally')) continue; var c = cars[i].cloneNode(true); c.removeAttribute('transform'); c.setAttribute('class', 'rpl-car'); ART.cars.push(c.outerHTML); }
var lib = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
lib.setAttribute('width', '0'); lib.setAttribute('height', '0'); lib.setAttribute('aria-hidden', 'true'); lib.style.position = 'absolute';
lib.innerHTML = '<defs><g id="rpl-a-eng">' + ART.engine + '</g>' + ART.cars.map(function (h, j) { return '<g id="rpl-a-c' + j + '">' + h + '</g>'; }).join('') + (ART.face ? '<g id="rpl-a-face">' + ART.face + '</g>' : '') + '</defs>';
root.appendChild(lib);
return ART;
}
function trainSvg(nc, ht) {
var a = art(); if (!a.engine) return '';
nc = a.cars.length ? Math.max(0, Math.min(nc, 5)) : 0;
var w = nc * 50 + 68, h = '<svg class="rpl-train" viewBox="' + (-(nc * 50) - 27) + ' -62 ' + w + ' 72" width="' + Math.round(w * ht / 72) + '" height="' + ht + '" aria-hidden="true" focusable="false">';
for (var i = nc; i >= 1; i--) h += '<use href="#rpl-a-c' + ((i - 1) % a.cars.length) + '" transform="translate(' + (-i * 50) + ' 0)"/>';
return h + '<use href="#rpl-a-eng"/></svg>';
}
var FACE = CFG.face || 'https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_fill,ar_1:1,g_face,w_160/v1791475839/Screenshot_2026-10-08_at_9.10.00_AM.png', faceOk = false;
(function () { var im = new Image(); im.onload = function () { faceOk = true; if (bar) refresh(); }; im.src = FACE; })();
function faceSvg() {
var a = art();
if (a.face) return '<svg viewBox="-24.5 -41.5 26 26" aria-hidden="true" focusable="false"><use href="#rpl-a-face"/></svg>';
return faceOk ? '<img src="' + esc(FACE) + '" alt="" width="50" height="50" decoding="async">' : '';
}
var runUntil = 0;
function trainRun(nc) {
if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
var t = trainSvg(nc, 58); if (!t) return;
var d = document.createElement('div'); d.className = 'rpl-run'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = t;
d.style.bottom = Math.max(60, window.innerHeight - bar.getBoundingClientRect().top - 6) + 'px';
root.appendChild(d); runUntil = Date.now() + 2900; place();
setTimeout(function () { d.remove(); place(); }, 2950);
}
function celebrate() {
bar.classList.add('is-sheen'); setTimeout(function () { bar.classList.remove('is-sheen'); }, 1500);
trainRun(count());
}
function trackHtml(sm) {
var c = sm.n, pct = Math.min(1, c / GOAL) * 100, dots = '', i;
for (i = 1; i <= GOAL; i++) dots += '<i class="' + (i <= c ? 'is-on' : '') + '" style="left:' + (i / GOAL * 100).toFixed(1) + '%"></i>';
var txt = sm.text;
var trn = trainSvg(Math.min(c, 4), 42);
return '<div class="rpl-track' + (trn ? ' has-train' : '') + '" aria-hidden="true"><span class="rpl-track__fill" style="width:' + pct.toFixed(1) + '%"></span>' + dots + (trn ? '<span class="rpl-track__train" style="left:' + pct.toFixed(1) + '%">' + trn + '</span>' : '') + '</div><p>' + esc(txt) + '</p>';
}
function bump() { bar.classList.remove('is-bump'); void bar.offsetWidth; bar.classList.add('is-bump'); }
function summary() {
var s = sorted(), n = s.length, free = s.filter(function (x) { return x.it.f; }).length, t = today();
var next = s.filter(function (x) { return x.pk && x.pk.date && x.pk.date >= t; })[0], bits = [tr('n_events', { n: n }, n)];
if (free) bits.push(tr('n_free', { n: free }, free));
if (next) { var dd = Math.round((toDate(next.pk.date) - toDate(t)) / 864e5); bits.push(dd === 0 ? tr('first_today') : dd === 1 ? tr('first_tomorrow') : tr('first_in_days', { n: dd }, dd)); }
return { n: n, text: bits.join(' · '), next: next };
}
function refresh() {
try { checkBadges(); } catch (e) { }
var n = count(), sm = summary(), fresh = n === 1 && !plan.opened && plan.items[keys()[0]].s;
var empty = !n && !cur, showEmpty = empty && ADDABLE && emptyReady && !emptyHidden();
var sub = fresh ? tr('bar_fresh') : !n ? tr('bar_empty', { add: tr('add_to_my_plan') }) : sm.next ? tr('bar_next', { name: sm.next.it.n, day: fmtDay(sm.next.pk.date) }) : tr('n_events', { n: n }, n);
bar.classList.toggle('is-on', (n > 0 || !!cur || showEmpty) && !ov.classList.contains('is-on'));
bar.classList.toggle('is-empty', empty); bar.querySelector('.rpl-bar__x').hidden = !empty;
if (showEmpty && !emptySent) { emptySent = 1; track('plan_empty_view', { page_type: PAGE_TYPE }); }
bar.classList.toggle('is-ev', !!cur);
document.documentElement.classList.toggle('rpl-has-bar', bar.classList.contains('is-on'));
bar.classList.toggle('is-new', !!fresh && !cur);
var chip = bar.querySelector('.rpl-bar__n'), face = faceSvg();
chip.classList.toggle('has-face', !!face);
var badge = chip.querySelector('b');
if (face && chip.querySelector('.rpl-face') && badge) { if (badge.textContent !== String(n)) badge.textContent = n; }   // Rally stays put; only the number changes
else chip.innerHTML = face ? '<span class="rpl-face">' + face + '</span><b>' + n + '</b>' : n;
bar.querySelector('.rpl-bar__t').innerHTML = (n ? T('share_title') : T('title')) + (sub ? '<small>' + esc(sub) + '</small>' : '');
bar.querySelector('.rpl-bar__go').textContent = !n ? tr(canBuild() ? 'build_btn' : 'go_how') : wantsSave() && plan.opened ? tr('save_my_plan') : tr('go_see');
var lbl = bar.querySelector('.rpl-bar__lbl'); lbl.innerHTML = esc(tr(wantsSave() ? 'lbl_save_plan' : 'lbl_my_plan')).replace(' ', '<br>'); lbl.classList.toggle('is-save', wantsSave());
bar.querySelector('.rpl-bar__open').setAttribute('aria-label', n ? tr('aria_open_plan', { n: n }, n) : tr('title') + ': ' + tr(canBuild() ? 'build_btn' : 'go_how'));
var sw = !!cur && TOUCH && SWIPE && !!nextAfter(cur.k);
bar.classList.toggle('is-swipe', sw); bar.querySelector('.rpl-bar__swipe').hidden = !sw;
if (cur) {
var on = !!plan.items[cur.k], nxt = cur.k.charAt(0) === '/' ? null : nextAfter(cur.k), ba = bar.querySelector('.rpl-bar__add'), bn = bar.querySelector('.rpl-bar__next');
var act = !on ? 'add' : isSaved() ? 'see' : 'save';
ba.hidden = false; ba.removeAttribute('aria-pressed'); ba.setAttribute('data-act', act); bar.classList.toggle('is-added', on);
bar.classList.toggle('is-tight', tr(act === 'add' ? 'add_to_plan' : act === 'save' ? 'save_my_plan' : 'go_see').length > 13);
ba.innerHTML = act === 'add' ? ICON.plus + '<span>' + T('add_to_plan') + '</span><span class="rpl-sr"> ' + esc(cur.n) + '</span>' : act === 'save' ? ICON.save + '<span>' + T('save_my_plan') + '</span>' : ICON.check + '<span>' + T('go_see') + '</span>';
if (nxt) { bn.hidden = false; bn.setAttribute('href', itemUrl(nxt.d)); bn.setAttribute('data-k', nxt.d.k); var pg = progress(); bn.setAttribute('aria-label', tr('aria_next', { name: nxt.d.n }) + (pg.total ? '. ' + tr('x_of_y', { a: pg.done, b: pg.total }) : '')); bn.innerHTML = '<span class="rpl-bar__nt">' + T('next') + ' <i aria-hidden="true">→</i>' + (pg.total ? '<small>' + T('x_of_y', { a: pg.done, b: pg.total }) + '</small>' : '') + '</span>'; }
else bn.hidden = true;
}
[].forEach.call(document.querySelectorAll('.rpl-add:not(.rpl-grp):not([data-pk]):not([data-nadd])'), paintBtn);
[].forEach.call(document.querySelectorAll('.rpl-grp'), paintGrp);
try { paintIntro(); } catch (e) { }
[].forEach.call(document.querySelectorAll('[data-rpl-card]'), paintCard);
[].forEach.call(document.querySelectorAll('.rpl-next'), paintNext);
if (ov.classList.contains('is-on')) renderSheet();
placeSoon();
}
function itemHtml(x, isShared) {
var it = x.it, pk = x.pk, flex = pk && pk.flex, d = pk && pk.date ? toDate(pk.date) : null, o = options(it), t = today();
var fut = o.filter(function (q) { return q.date >= t; }); if (fut.length) o = fut;
var past = pk && pk.date && pk.date < today();
var h = '<li class="rpl-it' + (past ? ' is-past' : '') + '" data-day="' + (pk && pk.date ? pk.date : '') + '"><div class="rpl-tile" aria-hidden="true">' + (d ? tile(d) : tileAny()) + '</div><div class="rpl-card">' +
(it.s && !isShared ? '<span class="rpl-pick">' + T('rallys_pick') + '</span>' : '') + '<a class="rpl-nm" href="' + esc(itemUrl(it)) + '" data-rpl-go="' + esc(it.k) + '">' + esc(it.n) + '</a>' +
'<p class="rpl-meta">' + (past ? '<span class="rpl-free" style="background:#ece6da;color:#5f5650">' + T('past') + '</span>' : it.f ? '<span class="rpl-free">' + T('free') + '</span>' : '') + (flex ? T('open_through', { day: fmtDay(pk.last) }) : pk ? esc(fmtDay(pk.date)) + ' · ' + esc(fmtRange(pk.st, pk.en)) : '') + '</p>' +
(it.l ? '<p class="rpl-meta">' + ((it.m = it.m || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(it.l)) ? '<a href="' + esc(it.m) + '" target="_blank" rel="noopener">' + esc(it.l.split(',').slice(0, 2).join(',')) + '<span class="rpl-sr"> ' + T('new_tab') + '</span></a>' : esc(it.l.split(',').slice(0, 2).join(','))) + '</p>' : '');
var gf = !isShared && plan.go && plan.go[it.k];
if (gf && gf.length) h += '<p class="rpl-going">' + HEART + T('go_friends', { n: gf.length }) + '</p>';
if (isShared) h += '<button type="button" class="rpl-gobtn' + (goSel[it.k] ? ' is-on' : '') + '" data-going="' + esc(it.k) + '" aria-pressed="' + (goSel[it.k] ? 'true' : 'false') + '">' + HEART + T(goSel[it.k] ? 'go_on' : 'go_btn') + '</button>';
if (!isShared && o.length > 1) {
h += '<p class="rpl-day"><label>' + T('which_day') + '<select data-k="' + esc(it.k) + '">' + (flex ? '<option value="" selected>' + T('any_day') + '</option>' : '');
o.forEach(function (q) { h += '<option value="' + q.date + '"' + (pk && q.date === pk.date ? ' selected' : '') + '>' + esc(fmtDay(q.date)) + '</option>'; });
h += '</select></label></p>';
}
if (!isShared) h += '<a class="rpl-more" href="' + esc(itemUrl(it)) + '" data-rpl-go="' + esc(it.k) + '">' + T('see_more_info') + '<span aria-hidden="true">→</span><span class="rpl-sr">: ' + esc(it.n) + '</span></a>';
if (!isShared) h += '<button type="button" class="rpl-rm" data-rm="' + esc(it.k) + '" aria-label="' + T('aria_remove', { name: it.n }) + '">×</button>';
return h + '</div></li>';
}
function listHtml(s, isShared) {
var h = '<ul class="rpl-list" role="list">', i;
for (i = 0; i < s.length; i++) {
h += itemHtml(s[i], isShared);
if (!isShared && s[i].pk && s[i].pk.date && s[i + 1] && s[i + 1].pk && s[i + 1].pk.date === s[i].pk.date && !(s[i - 1] && s[i - 1].pk && s[i - 1].pk.date === s[i].pk.date)) {
var same = s.filter(function (q) { return q.pk && q.pk.date === s[i].pk.date; });
var over = same.some(function (a, ai) { return same.some(function (b, bi) { return bi > ai && a.pk.st && b.pk.st && a.pk.st < (b.pk.en || '24') && b.pk.st < (a.pk.en || '24'); }); });
h += '</ul><p class="rpl-clash">' + T(over ? 'clash_overlap' : 'clash_gap', { n: same.length, day: fmtDay(s[i].pk.date) }, same.length) + '</p><ul class="rpl-list" role="list">';
}
}
return h + '</ul>';
}
function suggestion() {
var u = upcoming().filter(function (x) { return !plan.items[x.d.k] && !seenHas(x.d.k); });
if (!u.length) u = upcoming(true).filter(function (x) { return !plan.items[x.d.k] && !seenHas(x.d.k); });
var ot = elsewhere(true, false);
u = u.slice(0, ot.length ? 2 : 3).concat(ot.slice(0, u.length >= 2 ? 1 : 3 - u.length));
if (!u.length) return '';
var h = '<div class="rpl-sug"><h3>' + T('coming_up_next') + '</h3><ul role="list">';
u.forEach(function (q) {
h += '<li><span>' + esc(q.d.n) + '<small>' + dayLine(q) + '</small></span><a class="rpl-mini" href="' + esc(itemUrl(q.d)) + '" data-rpl-go="' + esc(q.d.k) + '" aria-label="' + T('see_event') + ': ' + esc(q.d.n) + '">' + T('see_event') + '</a></li>';
});
return h + '</ul></div>';
}
/* Gifts in the plan (Dec 2026). The gift finder keeps its saved list in localStorage (rgs_list_v1); the plan reads it
   and sends people to the gift hub. English only, like the gift guides. CFG.gifts = false turns it off. */
var GIFT_HUB = '/best-christmas-gifts-for-kids', GIFT_TAG = CFG.giftTag || 'rallytakesthe-20';
var GIFT_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.500" y="9" width="17" height="11" rx="1.500"/><path d="M2.500 6h19v3h-19zM12 6v14M12 6c-1.500-3-5-3.500-5-1.200C7 6 9.500 6 12 6zm0 0c1.500-3 5-3.500 5-1.200C17 6 14.500 6 12 6z"/></svg>';
function giftOn() { return LANG === 'en' && CFG.gifts !== false; }
function giftList() { try { var a = JSON.parse(localStorage.getItem('rgs_list_v1') || '[]'); return Array.isArray(a) ? a.filter(function (x) { return x && typeof x.t === 'string' && /^\/go\/(pick\/\d{1,6}|[A-Z0-9]{10})$/.test(x.p || ''); }).slice(0, 40) : []; } catch (e) { return []; } }
function giftDays() { var now = new Date(), x = new Date(now.getFullYear(), 11, 25), d = Math.ceil((x - now) / 864e5); return d > 0 && d <= 60 ? d : 0; }
function hasTrain() { return keys().some(function (k) { var it = plan.items[k]; return it.ty === 'trains' || /train/.test(k); }); }
/* Phase 2: the plan's share link carries the wish list (gl = the gift finder's own list encoding, gf = who it is for),
   the December strip shows a day to order gifts by, and Plan it for me's "who is coming" pre-fills the gift ages. */
var GIFT_BY = CFG.giftBy || '12-17';
var SHARED_GL = '', SHARED_GF = '';
(function () { try { var m = location.search.match(/[?&]gl=([A-Za-z0-9_-]{8,7000})(?:&|$)/), f = location.search.match(/[?&]gf=([^&#]{1,120})/); if (m) SHARED_GL = m[1]; if (f) SHARED_GF = giftName(decodeURIComponent(f[1])); } catch (e) { } })();
function giftName(v) { return String(v || '').replace(/[^A-Za-zÀ-ɏ' .&-]/g, '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').slice(0, 30); }
function giftFor() { try { return giftName(localStorage.getItem('rgs_for_v1') || ''); } catch (e) { return ''; } }
var GIFT_SHARE = true;
function giftTodo() { return giftOn() && GIFT_SHARE ? giftList().filter(function (x) { return !x.b; }).slice(0, 12) : []; }
function giftEnc(a) { try { var j = JSON.stringify(a.map(function (x) { var r = [x.t.slice(0, 90), x.p.replace('/go/', '')]; if (x.a) r.push(+x.a); return r; })); return btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) { return ''; } }
function giftDecN(s0) { try { var x = String(s0).replace(/-/g, '+').replace(/_/g, '/'); while (x.length % 4) x += '='; var a = JSON.parse(decodeURIComponent(escape(atob(x)))); return Array.isArray(a) ? Math.min(40, a.length) : 0; } catch (e) { return 0; } }
function giftShareQs() { var l = giftTodo(), e = l.length ? giftEnc(l) : '', f = giftFor(); return e ? '&gl=' + e + (f ? '&gf=' + encodeURIComponent(f) : '') : ''; }
function shareTxt(c) { var t = tr('share_text', { n: c }, c), n = giftTodo().length, f = giftFor(); return n ? t + ' Plus ' + n + (n === 1 ? ' gift idea' : ' gift ideas') + (f ? ' for ' + f : '') + '.' : t; }
function giftShareAll() { return giftOn() ? giftList().filter(function (x) { return !x.b; }).length : 0; }
function giftShareToggle() {
var n = Math.min(12, giftShareAll()), f = giftFor(); if (!n) return '';
return '<label class="rpl-gshare"><input type="checkbox" data-gshare' + (GIFT_SHARE ? ' checked' : '') + '><span>Include my gift list (' + n + (n === 1 ? ' gift idea' : ' gift ideas') + (f ? ' for ' + esc(f) : '') + ')</span></label>';
}
document.addEventListener('change', function (e) {
var t = e.target; if (!t || !t.getAttribute || t.getAttribute('data-gshare') == null) return;
GIFT_SHARE = !!t.checked; track('plan_gift_share_toggle', { on: GIFT_SHARE ? 1 : 0 });
var sp = document.getElementById('rpl-share'); if (!sp) return;
var tmp = document.createElement('div'); tmp.innerHTML = shareHtml(); var nw = tmp.firstChild; nw.hidden = false; sp.parentNode.replaceChild(nw, sp);
var cb = nw.querySelector('[data-gshare]'); if (cb) cb.focus();
});
function sharedGiftHtml() {
if (LANG !== 'en' || !SHARED_GL) return '';
var n = giftDecN(SHARED_GL); if (!n) return '';
return '<div class="rpl-gift" data-gift-card="shared"><div class="rpl-gift__ic">' + GIFT_SVG + '</div><div class="rpl-gift__b"><p class="rpl-gift__k">Wish list</p><h3>' + esc(SHARED_GF ? 'Gift ideas for ' + SHARED_GF : 'Gift ideas from this family') + '</h3><p>' + n + (n === 1 ? ' gift' : ' gifts') + ' picked out and not bought yet. See each one with today’s price.</p>' +
'<div class="rpl-gift__a"><a class="rpl-gift__go" href="' + GIFT_HUB + '?list=' + SHARED_GL + (SHARED_GF ? '&for=' + encodeURIComponent(SHARED_GF) : '') + '#my-list" data-gift="shared:wishlist">See the gift ideas <span aria-hidden="true">→</span></a></div></div></div>';
}
function giftByDate() { var y = new Date().getFullYear(); return y + '-' + GIFT_BY; }
function giftDeadlineHtml() {
if (!giftOn() || giftBookOnly()) return '';
var t = today(), by = giftByDate(), y = t.slice(0, 4), l = giftList(), todo = l.filter(function (x) { return !x.b; });
if (t > y + '-12-24' || t < y + '-11-01' || (l.length && !todo.length)) return '';
var left = Math.round((toDate(by) - toDate(t)) / 864e5), h, sub, st;
if (left > 0) { st = 'before'; h = 'Order gifts by ' + fmtDay(by); sub = left + (left === 1 ? ' day' : ' days') + ' left. Amazon shows an “Arrives by” date on every product.'; }
else if (left === 0) { st = 'today'; h = 'Order gifts today'; sub = 'Today is a good last day to order. Check the “Arrives by” date on Amazon.'; }
else { st = 'late'; h = 'Cutting it close on gifts?'; sub = 'Check the “Arrives by” date on Amazon before you buy.'; }
return '<a class="rpl-gday" href="' + GIFT_HUB + (todo.length ? '#my-list' : '#finder') + '" data-gift="strip:' + st + '"><span class="rpl-gday__ic" aria-hidden="true">' + GIFT_SVG + '</span><span class="rpl-gday__t"><b>' + esc(h) + '</b><small>' + esc(sub) + '</small></span><span class="rpl-gday__go">' + (todo.length ? 'My gift list' : 'Find gifts') + ' <span aria-hidden="true">→</span></span></a>';
}
function giftAges() {
var w = plan.who, a = w === 'little' ? [1, 2, 3, 4] : w === 'kids' ? [5, 6, 7, 8, 9, 10] : null; if (!a) return '';
return '<div class="rpl-gift__ages" role="group" aria-label="How old are they?"><span>How old are they?</span>' + a.map(function (n) { return '<a href="' + GIFT_HUB + '?q=gifts&amp;age=' + n + '" data-gift="ages:' + n + '" aria-label="Gifts for age ' + n + '">' + n + '</a>'; }).join('') + '</div>';
}
/* On the city guides (the explorer) the gift spot is simply the book (Matt, Dec 4 2026). */
var BOOK_URL = CFG.bookUrl || 'https://www.amazon.com/dp/B0BLJG8VKL', BOOK_IMG = CFG.bookImg || 'https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_160/v1791348614/Rally_Takes_The_Train.jpg';
function giftBookOnly() { return /^(guide|city)$/.test(PAGE_TYPE); }
function bookHtml(where) {
return '<div class="rpl-gift rpl-gift--book" data-gift-card="book"><img class="rpl-gift__cv" src="' + esc(BOOK_IMG) + '" alt="Rally Takes the Train, the picture book" width="64" height="64" loading="lazy" decoding="async"><div class="rpl-gift__b"><p class="rpl-gift__k">A gift from Rally</p><h3>Rally Takes the Train</h3><p>The picture book behind this guide. Rally the corgi rides his first train and finds his courage in a dark tunnel. Hand-painted in watercolor, for ages 0 to 8.</p>' +
'<div class="rpl-gift__a"><a class="rpl-gift__go" href="' + esc(BOOK_URL) + '" target="_blank" rel="noopener" data-gift="' + where + ':book">Get the book <span aria-hidden="true">→</span><span class="rpl-sr"> (opens in a new tab)</span></a></div></div></div>';
}
function giftHtml(where) {
if (!giftOn()) return '';
if (giftBookOnly()) return bookHtml(where);
var l = giftList(), n = l.length, todo = l.filter(function (x) { return !x.b; }), nb = n - todo.length, as = [], dl = giftDays(), st, h3, p, btn, href, cart = '';
todo.forEach(function (x) { var m = /^\/go\/([A-Z0-9]{10})$/.exec(x.p); if (m && as.indexOf(m[1]) < 0) as.push(m[1]); });
if (n && todo.length) {
st = 'list'; h3 = n + (n === 1 ? ' gift' : ' gifts') + ' on your list' + (nb ? ', ' + nb + ' bought' : '');
p = 'Buy the ' + (todo.length === 1 ? 'one' : todo.length) + ' left in one go on Amazon, or text the list to family.';
btn = 'Open my gift list'; href = GIFT_HUB + '#my-list';
if (as.length) cart = '<a class="rpl-gift__cart" rel="sponsored nofollow noopener" target="_blank" data-gift="' + where + ':cart" href="https://www.amazon.com/gp/aws/cart/add.html?AssociateTag=' + GIFT_TAG + as.map(function (a, i) { return '&ASIN.' + (i + 1) + '=' + a + '&Quantity.' + (i + 1) + '=1'; }).join('') + '">Add ' + (as.length === 1 ? 'it' : 'all ' + as.length) + ' to my Amazon cart</a>';
} else if (n) {
st = 'done'; h3 = 'All ' + n + (n === 1 ? ' gift' : ' gifts') + ' bought'; p = 'Nice work. Still shopping for someone else?'; btn = 'Find another gift'; href = GIFT_HUB + '#finder';
} else if (hasTrain()) {
st = 'train'; h3 = 'A train gift to open on the ride home'; p = 'Kelsey’s train picks by age, from wooden railways to LEGO trains. Save the ones you like to a gift list.'; btn = 'See train gifts'; href = GIFT_HUB + '?q=train%20gifts';
} else {
st = 'start'; h3 = 'Outings planned. Gifts next?'; p = 'Pick an age, a budget and what they love. Kelsey’s picks come up in 3 taps, and you can save them to a list to buy or share.'; btn = 'Find a gift in 3 taps'; href = GIFT_HUB + '#finder';
}
return '<div class="rpl-gift" data-gift-card="' + st + '"><div class="rpl-gift__ic">' + GIFT_SVG + '</div><div class="rpl-gift__b"><p class="rpl-gift__k">Gifts' + (dl ? ' · ' + dl + (dl === 1 ? ' day' : ' days') + ' to go' : '') + '</p><h3>' + esc(h3) + '</h3><p>' + esc(p) + '</p>' +
((st === 'start' || st === 'train') ? giftAges() : '') + '<div class="rpl-gift__a"><a class="rpl-gift__go" href="' + esc(href) + '" data-gift="' + where + ':' + st + '">' + esc(btn) + ' <span aria-hidden="true">→</span></a>' + cart + '</div>' +
(cart ? '<p class="rpl-gift__f">As an Amazon Associate we earn from qualifying purchases.</p>' : '') + '</div></div>';
}
function planSig() { return sorted().map(function (x) { return x.it.k + (x.pk && x.pk.date ? x.pk.date : ''); }).join('|'); }
var EVE_URL = CFG.eveUrl || 'https://www.rallytakesthetrain.com/christmas-eve-tracker';
var YT_URL = CFG.youtubeUrl === false ? '' : (CFG.youtubeUrl || 'https://www.youtube.com/@rallytakesthetrain?sub_confirmation=1');
function eveDate() { var now = new Date(), y = now.getFullYear(), d = new Date(y, 11, 24); return now <= new Date(y, 11, 25) ? d : null; }
function eveHtml(where) {
var d = eveDate(); if (!d || CFG.eve === false) return '';
var card = '<div class="rpl-eve__card"><p class="rpl-eve__k">' + T('eve_kicker') + '</p><h3>' + T('eve_h') + '</h3>' +
'<p>' + T('eve_p') + '</p>' +
'<a class="rpl-eve__go" href="' + esc(EVE_URL) + '" data-eve="' + where + '">' + T('eve_btn') + ' <span aria-hidden="true">→</span></a>' +
(YT_URL ? '<p class="rpl-eve__miss">' + T('eve_miss') + '</p><a class="rpl-eve__yt" href="' + esc(YT_URL) + '" target="_blank" rel="noopener" data-yt="' + where + '"><svg viewBox="0 0 28 20" width="24" height="17" aria-hidden="true" focusable="false"><rect width="28" height="20" rx="5" fill="#f00"/><path d="M11 5.5v9l8-4.500z" fill="#fff"/></svg><span>' + T('eve_yt') + '<span class="rpl-sr"> ' + T('eve_yt_sr') + '</span></span></a>' : '') +
'<div class="rpl-eve__art">' + trainSvg(1, 34) + '</div></div>';
if (where === 'saved') return '<div class="rpl-eve rpl-eve--solo">' + card + '</div>';
return '<div class="rpl-eve"><div class="rpl-tile rpl-tile--eve" aria-hidden="true">' + tile(d) + '</div>' + card + '</div>';
}
function howHtml() {
var add = tr('add_to_my_plan'), has = count() > 0, steps = [['1', 'how_1h', 'how_1p'], ['2', 'how_2h', 'how_2p'], ['3', 'how_3h', 'how_3p']];
return head(T('title'), '<p>' + T('how_sub') + '</p>') +
'<div class="rpl-body"><div class="rpl-how__art">' + trainSvg(Math.min(Math.max(count(), 1), 3), 60) + '</div><ol class="rpl-how">' +
steps.map(function (s) { return '<li><b class="rpl-how__n" aria-hidden="true">' + s[0] + '</b><div><h3>' + T(s[1]) + '</h3><p>' + T(s[2], { add: add }) + '</p></div></li>'; }).join('') +
'</ol>' + (has ? '' : nearOn() && !cityList.length ? nearHtml() + moreHtml('how') : suggestion()) + '<p class="rpl-fine">' + T('no_tickets') + ' ' + priv() + '</p></div>' +
'<div class="rpl-foot"><div class="rpl-acts">' + (has ? '<button type="button" class="rpl-btn rpl-btn--main" data-back style="grid-column:1/-1">' + T('back_to_plan') + '</button>'
: canBuild() ? '<button type="button" class="rpl-btn rpl-btn--main" data-build style="grid-column:1/-1">' + ICON.plus + T('build_btn') + '</button>'
: pickList.length > 1 ? '<button type="button" class="rpl-btn rpl-btn--main" data-pick style="grid-column:1/-1">' + ICON.plus + T('pick_h') + '</button>'
: '<button type="button" class="rpl-btn rpl-btn--main" data-close style="grid-column:1/-1">' + T('how_go') + '</button>') + '</div></div>';
}
function pickHtml() {
var t = today(), loc = pickShow.length > 1 && pickShow.every(function (d) { return d.loc && d.loc === pickShow[0].loc; }) ? pickShow[0].loc : '';
var h = head(T('pick_h'), '<p>' + (loc ? esc(loc) + ' · ' : '') + T('n_events', { n: pickShow.length }, pickShow.length) + '</p>') + '<div class="rpl-body"><ul class="rpl-pk" role="list">';
pickShow.forEach(function (d) {
var it = { k: d.k, d: d.d }, o = options(it).filter(function (q) { return q.date >= t; }), on = !!plan.items[d.k], q = o[0];
var nm = loc && d.n.slice(-(loc.length + 2)) === ', ' + loc ? d.n.slice(0, -(loc.length + 2)) : d.n;
h += '<li><span class="rpl-pk__t"><b>' + esc(nm) + '</b><small>' + (q ? (d.f ? T('free') + ' · ' : '') + esc(fmtDay(q.date)) + (q.st ? ' · ' + esc(fmtRange(q.st, q.en)) : '') + (o.length > 1 ? ' +' + (o.length - 1) : '') : '') + '</small></span>' +
'<button type="button" class="rpl-add" data-pk="' + esc(d.k) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + (on ? ICON.check + '<span>' + T('on_my_plan') + '</span>' : ICON.plus + '<span>' + T('add_to_plan') + '</span>') + '<span class="rpl-sr"> ' + esc(d.n) + '</span></button></li>';
});
return h + '</ul></div><div class="rpl-foot"><div class="rpl-acts"><button type="button" class="rpl-btn rpl-btn--main" data-close>' + T('done') + '</button><button type="button" class="rpl-btn" data-back>' + T('go_see') + '</button></div></div>';
}
/* ---------- v2.1: Plan it for me, the guide intro card, the December strip ---------- */
var EN3 = {
'build_btn': 'Plan it for me', 'build_h': 'Plan it for me', 'build_sub': 'Pick a few things. Rally does the rest.',
'b_who': 'Who’s coming?', 'who_little': 'Little kids', 'who_kids': 'Kids', 'who_family': 'Whole family', 'who_date': 'Date night',
'b_love': 'What do you love?', 'b_when': 'When are you free?', 'when_wk': 'This weekend', 'when_nwk': 'Next weekend', 'when_eve': 'Weeknights', 'when_xmas': 'Christmas week', 'when_any': 'Any day',
'b_extra': 'Anything else?', 'b_free': 'Free only', 'b_indoor': 'Indoors only',
'b_found': { one: 'Rally’s plan: {n} event', other: 'Rally’s plan: {n} events' }, 'b_none': 'Nothing matches yet. Try another day or fewer choices.',
'b_skip': 'Not this one', 'b_add': { one: 'Add it to my plan', other: 'Add all {n} to my plan' }, 'b_added': 'Done! Your plan is ready. Change anything you like.',
'b_day': 'For {day}', 'b_more_days': 'Find something for {day}',
'ty_santa': 'Santa', 'ty_lights': 'Lights', 'ty_show': 'Shows', 'ty_trains': 'Trains', 'ty_market': 'Markets', 'ty_crafts': 'Crafts', 'ty_parade': 'Parades', 'ty_story': 'Story time', 'ty_food': 'Treats', 'ty_outing': 'Outings',
'intro_k': 'Create Your Christmas', 'intro_h': 'Plan your family’s Christmas',
'intro_p': 'Tap + on any event to save it, or let Rally pick events for your free days.',
'b_more': 'More options',
'intro_have': { one: 'You have {n} event on your plan', other: 'You have {n} events on your plan' }, 'strip_l': 'Your December'
};
for (var k3 in EN3) EN[k3] = EN3[k3];
var BUILD = { more: false, who: 'kids', love: {}, when: { wk: 1, nwk: 1 }, day: '', free: 0, indoor: 0, skip: {}, res: [] };
function canBuild() { return LANG === 'en' && cityList.length >= 4 && /^(guide|city|event)$/.test(PAGE_TYPE); }
function sameWeekend(off) {   // the Saturday and Sunday of this weekend (off 0) or the next one (off 1)
var d = toDate(today()), dow = d.getDay(), sat = new Date(d);
sat.setDate(d.getDate() + (dow === 0 ? -1 : 6 - dow) + off * 7);
var sun = new Date(sat); sun.setDate(sat.getDate() + 1); return [iso(sat), iso(sun)];
}
function allowedDays() {
var t = today(), out = {}, w = BUILD.when, d, i, y = +t.slice(0, 4);
if (BUILD.day) return BUILD.day >= t ? [BUILD.day] : [];
var any = w.any || !(w.wk || w.nwk || w.eve || w.xmas);
var start = toDate(t);
for (i = 0; i < 31; i++) {
d = new Date(start); d.setDate(start.getDate() + i); var k = iso(d), dow = d.getDay();
if (any) out[k] = 1;
else if (w.eve && i < 15 && dow > 0 && dow < 6) out[k] = 1;
else if (w.xmas && k >= y + '-12-20' && k <= y + '-12-24') out[k] = 1;
}
if (!any) { if (w.wk) sameWeekend(0).forEach(function (x) { out[x] = 1; }); if (w.nwk) sameWeekend(1).forEach(function (x) { out[x] = 1; }); }
return Object.keys(out).filter(function (x) { return x >= t; }).sort();
}
function typesOf(d) { return String(d.ty || '').split(/\s+/).filter(Boolean); }
function buildPlan() {
var days = allowedDays(), loveN = Object.keys(BUILD.love).filter(function (k) { return BUILD.love[k]; }).length, w = BUILD.who, cand = [];
cityList.forEach(function (d) {
if (plan.items[d.k] || BUILD.skip[d.k]) return;
var fl = ' ' + (d.fl || '') + ' ', types = typesOf(d), ty = ' ' + types.join(' ') + ' ', free = !!d.f || fl.indexOf(' free ') >= 0;
if (BUILD.free && !free) return;
if (BUILD.indoor && fl.indexOf(' indoor ') < 0) return;
var o = options(d), dates = o.map(function (q) { return q.date; }).filter(function (x) { return days.indexOf(x) >= 0; });
if (!dates.length) return;
var s = 0;
types.forEach(function (x) { if (BUILD.love[x]) s += 4; });
if (loveN && !types.some(function (x) { return BUILD.love[x]; })) s -= 3;
if (free) s += 1;
if (w === 'little') { if (fl.indexOf(' little ') >= 0) s += 3; if (/ (santa|story|crafts|trains|lights) /.test(ty)) s += 1; }
else if (w === 'kids') { if (/ (santa|crafts|story|trains|lights|show) /.test(ty)) s += 1; }
else if (w === 'family') { if (/ (lights|parade|market|trains|show|outing) /.test(ty)) s += 1; }
else if (w === 'date') { if (/ (lights|show|food|market) /.test(ty)) s += 2; if (/ (santa|story|crafts) /.test(ty)) s -= 3; }
if (o.length <= 3) s += 0.5;   // a one-off: easier to miss
cand.push({ d: d, s: s, dates: dates, types: types });
});
cand.sort(function (a, b) { return b.s - a.s || a.dates.length - b.dates.length; });
var used = {}, usedTy = {}, out = [], max = Math.max(1, Math.min(6, days.length)), pass, take = function (c) {
if (out.length >= max || c.taken) return;
if (pass === 0 && c.types.some(function (x) { return usedTy[x]; }) && cand.length > max) return;   // first pass: one of each kind
var day = c.dates.filter(function (x) { return !used[x]; })[0]; if (!day) return;
used[day] = 1; c.taken = 1; c.types.forEach(function (x) { usedTy[x] = 1; }); out.push({ d: c.d, date: day });
};
for (pass = 0; pass < 2; pass++) cand.forEach(take);
out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
return out;
}
function announce(msg) { var l = document.getElementById('rpl-live'); if (!l) return; l.textContent = ''; setTimeout(function () { l.textContent = msg; }, 80); }
function announceRes() { var n = (BUILD.res || []).length; announce(n ? tr('b_found', { n: n }, n) : tr('b_none')); }
function chip(id, on, label) { return '<button type="button" class="rpl-chip' + (on ? ' is-on' : '') + '" id="rpl-b-' + id.replace(':', '-') + '" data-b="' + id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(label) + '</button>'; }
function buildHtml() {
var res = BUILD.res = buildPlan(), cnt = {}, w = BUILD.when;
cityList.forEach(function (d) { typesOf(d).forEach(function (x) { if (EN['ty_' + x]) cnt[x] = (cnt[x] || 0) + 1; }); });
var tys = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 10);
var h = head(T('build_h'), '<p>' + T('build_sub') + '</p>') + '<div class="rpl-body"><div class="rpl-build">';
h += '<div class="rpl-bq"><h3 id="rpl-bq-who">' + T('b_who') + '</h3><div class="rpl-chips" role="group" aria-labelledby="rpl-bq-who">' + ['little', 'kids', 'family', 'date'].map(function (x) { return chip('who:' + x, BUILD.who === x, tr('who_' + x)); }).join('') + '</div></div>';
h += '<div class="rpl-bq"><h3 id="rpl-bq-when">' + T('b_when') + '</h3><div class="rpl-chips" role="group" aria-labelledby="rpl-bq-when">' + (BUILD.day ? chip('day:' + BUILD.day, true, tr('b_day', { day: fmtDay(BUILD.day) })) : '') +
['wk', 'nwk', 'eve', 'xmas', 'any'].map(function (x) { return chip('when:' + x, !BUILD.day && !!w[x], tr('when_' + x)); }).join('') + '</div></div>';
var nOpt = Object.keys(BUILD.love).filter(function (k) { return BUILD.love[k]; }).length + BUILD.free + BUILD.indoor;
h += '<div class="rpl-bq rpl-bmore' + (BUILD.more ? ' is-open' : '') + '"><button type="button" class="rpl-bmore__t" id="rpl-b-more" data-bmore aria-expanded="' + (BUILD.more ? 'true' : 'false') + '">' + T('b_more') + (nOpt ? ' <span class="rpl-bmore__n">' + nOpt + '</span>' : '') + '<span aria-hidden="true" class="rpl-bmore__c">' + (BUILD.more ? '−' : '+') + '</span></button>';
if (BUILD.more) h += (tys.length ? '<h3 id="rpl-bq-love">' + T('b_love') + '</h3><div class="rpl-chips" role="group" aria-labelledby="rpl-bq-love">' + tys.map(function (x) { return chip('love:' + x, !!BUILD.love[x], tr('ty_' + x)); }).join('') + '</div>' : '') + '<h3 id="rpl-bq-x">' + T('b_extra') + '</h3><div class="rpl-chips" role="group" aria-labelledby="rpl-bq-x">' + chip('x:free', !!BUILD.free, tr('b_free')) + chip('x:indoor', !!BUILD.indoor, tr('b_indoor')) + '</div>';
h += '</div>';
h += '<div class="rpl-bres"><h3 id="rpl-bres-h">' + (res.length ? T('b_found', { n: res.length }, res.length) : T('b_none')) + '</h3>';
if (res.length) {
h += '<ul class="rpl-pk" role="list" aria-labelledby="rpl-bres-h">';
res.forEach(function (r) {
var o = options(r.d).filter(function (q) { return q.date === r.date; })[0] || {}, d = toDate(r.date);
h += '<li><div class="rpl-tile" aria-hidden="true">' + tile(d) + '</div><span class="rpl-pk__t"><b>' + esc(r.d.n) + '</b><small>' + (r.d.f ? T('free') + ' · ' : '') + esc(fmtDay(r.date)) + (o.st ? ' · ' + esc(fmtRange(o.st, o.en)) : '') + (r.d.l ? ' · ' + esc(r.d.l.split(',')[0]) : '') + '</small></span>' +
'<button type="button" class="rpl-bskip" data-bskip="' + esc(r.d.k) + '" aria-label="' + T('b_skip') + ': ' + esc(r.d.n) + '" title="' + T('b_skip') + '">×</button></li>';
});
h += '</ul>';
}
h += '</div></div></div><div class="rpl-foot"><div class="rpl-acts"><button type="button" class="rpl-btn rpl-btn--main" data-badd style="grid-column:1/-1"' + (res.length ? '' : ' disabled') + '>' + ICON.plus + T('b_add', { n: res.length }, res.length) + '</button></div>' +
'</div>';
return h;
}
function openBuild(src, day) {
BUILD.skip = {}; BUILD.day = day || '';
track('plan_build_open', { source: src, page_type: PAGE_TYPE, plan_size: count() });
openSheet('build', src); bodyTop = 0;
}
function onBuildClick(t) {
var el;
if ((el = t.closest('[data-b]'))) {
var p = el.getAttribute('data-b').split(':'), g = p[0], v = p[1];
if (g === 'who') { BUILD.who = v; plan.who = v; save(); }
else if (g === 'love') BUILD.love[v] = !BUILD.love[v];
else if (g === 'day') BUILD.day = '';
else if (g === 'when') {
BUILD.day = '';
if (v === 'any') BUILD.when = { any: !BUILD.when.any };
else { BUILD.when.any = false; BUILD.when[v] = !BUILD.when[v]; }
}
else if (g === 'x') BUILD[v] = BUILD[v] ? 0 : 1;
track('plan_build_choice', { choice: g + ':' + v });
renderSheet(); announceRes(); return true;
}
if (t.closest('[data-bmore]')) { BUILD.more = !BUILD.more; renderSheet(); var bm = sheet.querySelector('#rpl-b-more'); if (bm) bm.focus(); return true; }
if ((el = t.closest('[data-bskip]'))) { BUILD.skip[el.getAttribute('data-bskip')] = 1; track('plan_build_skip', {}); renderSheet(); var nf = sheet.querySelector('[data-bskip]') || sheet.querySelector('[data-badd]:not([disabled])') || sheet.querySelector('#rpl-b-more'); if (nf) nf.focus(); announceRes(); return true; }
if (t.closest('[data-badd]')) {
var res = BUILD.res || []; if (!res.length) return true;
if (!plan.touched) { plan.touched = 1; track('plan_start', { plan_size: count() }); }
res.forEach(function (r) {
var d = r.d; plan.items[d.k] = { k: d.k, n: d.n, l: d.l, m: d.m, d: d.d, c: d.c, f: d.f, ty: d.ty, p: r.date, t: Date.now() };
track('plan_add', { event_slug: d.k, plan_size: count(), source: 'build', kind: kindOf(d), page_type: PAGE_TYPE });
});
plan.who = BUILD.who; track('plan_build_add', { n: res.length, who: BUILD.who, plan_size: count() });
save(); mode = 'plan'; bodyTop = 0; refresh();
if (count() >= GOAL && !plan.done) { plan.done = 1; save(); celebrate(); }
toast(tr('b_added'));
return true;
}
if (t.closest('[data-build]')) { openBuild('sheet'); return true; }
if ((el = t.closest('[data-sd]'))) {
var day = el.getAttribute('data-sd'), li = sheet.querySelector('.rpl-it[data-day="' + day + '"]');
if (li) { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); li.classList.remove('is-flash'); void li.offsetWidth; li.classList.add('is-flash'); }
else if (canBuild()) openBuild('strip', day);
return true;
}
return false;
}
function stripHtml(s) {
var t = today(), start = toDate(t), y = start.getFullYear(), end = new Date(y, 11, 31), by = {}, last = '';
s.forEach(function (x) { if (x.pk && x.pk.date) { by[x.pk.date] = (by[x.pk.date] || 0) + 1; if (x.pk.date > last) last = x.pk.date; } });
if (last && toDate(last) > end) end = toDate(last);
if ((end - start) / 864e5 > 45) end = new Date(start.getTime() + 45 * 864e5);
if (end < start) return '';
var h = '<div class="rpl-strip-w"><p class="rpl-strip-l" id="rpl-strip-l">' + T('strip_l') + '</p><div class="rpl-strip" role="group" aria-labelledby="rpl-strip-l">', d;
for (d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
var k = iso(d), n = by[k] || 0, md = k.slice(5), x = md === '12-24' || md === '12-25';
var lab = fmtDay(k) + (n ? ': ' + tr('n_events', { n: n }, n) : canBuild() ? '. ' + tr('b_more_days', { day: fmtDay(k) }) : '');
var gd = giftOn() && !giftBookOnly() && k === giftByDate(); if (gd) lab += '. Order gifts by today';
h += '<button type="button" class="rpl-sd' + (gd ? ' is-g' : '') + (n ? ' has' : '') + (x ? ' is-x' : '') + (k === t ? ' is-t' : '') + '" data-sd="' + k + '"' + (n || canBuild() ? '' : ' disabled') + ' aria-label="' + esc(lab) + '" title="' + esc(lab) + '"><i>' + esc(df({ weekday: 'narrow' }).format(d)) + '</i><b>' + d.getDate() + '</b><u>' + (n ? n : '') + '</u></button>';
}
return h + '</div>' + giftDeadlineHtml() + '</div>';
}
function introCard() {
if (LANG !== 'en' || !/^(guide|city)$/.test(PAGE_TYPE) || document.querySelector('.rpl-intro')) return;
var first = document.querySelector('section.rtt-pe-ride[data-cal]'); if (!first) return;
var posts = [], e0 = first; while ((e0 = e0.parentElement && e0.parentElement.closest('.rtt-post'))) posts.push(e0);
var box0 = posts[posts.length - 1] || first.closest('.rtt-post') || first.parentNode, at = box0.querySelector('h2') || first;
while (at.parentNode && at.parentNode !== box0 && box0.contains(at.parentNode)) at = at.parentNode;   // the guide's own block, never inside a fold
var box = document.createElement('aside'); box.className = 'rpl-intro'; box.setAttribute('aria-label', tr('intro_k'));
box.innerHTML = '<div class="rpl-intro__art" aria-hidden="true">' + (faceSvg() || '') + '</div><div class="rpl-intro__t"><p class="rpl-intro__k">' + T('intro_k') + '</p><p class="rpl-intro__h">' + T('intro_h') + '</p><p class="rpl-intro__p">' + T('intro_p') + '</p>' +
'<div class="rpl-intro__b">' + (canBuild() ? '<button type="button" class="rpl-btn rpl-btn--main" data-intro="build">' + T('build_btn') + '</button>' : '') + '<button type="button" class="rpl-linkbtn" data-intro="how">' + T('go_how') + '</button></div><p class="rpl-intro__have" hidden></p></div>';
at.parentNode.insertBefore(box, at);
box.addEventListener('click', function (e) {
var b = e.target.closest('[data-intro]'); if (!b) return; touch();
var a = b.getAttribute('data-intro'); track('plan_intro_click', { action: a, page_type: PAGE_TYPE });
if (a === 'build') openBuild('intro'); else if (a === 'plan') openSheet('plan', 'intro'); else { track('plan_how_open', { source: 'intro', page_type: PAGE_TYPE }); openSheet('how', 'intro'); }
});
try { new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { track('plan_intro_view', { page_type: PAGE_TYPE }); ob.disconnect(); } }).observe(box); } catch (e) { }
paintIntro();
}
function paintIntro() {
var p = document.querySelector('.rpl-intro__have'); if (!p) return;
var n = count(); p.hidden = !n;
if (n) p.innerHTML = '<button type="button" class="rpl-linkbtn" data-intro="plan">' + T('intro_have', { n: n }, n) + ' →</button>';
}
/* ---------- v2.2: events near you (the hub's near.json) and Watch Christmas live ---------- */
var EN4 = {
'near_h': 'Christmas near you', 'near_p': 'Share your location and Rally lists what’s on near you, closest first. It’s only used for this search.',
'near_btn': 'Show events near me', 'near_wait': 'Finding Christmas events near you…', 'near_err': 'That didn’t work.', 'near_city': 'Search by city instead',
'near_none': 'Nothing close by yet.', 'near_change': 'Change', 'near_mi': '{n} mi', 'mi_away': '{n} mi away', 'near_found': { one: '{n} event near you', other: '{n} events near you' },
'near_eve': 'Christmas Eve services in {city}', 'near_eve_n': { one: '{n} church', other: '{n} churches' },
'live_h': 'Watch Christmas live', 'live_p': 'Tree lightings, markets and Santa happening right now. Find ideas for your plan.',
'live_in': 'Watch Christmas happen live in {city}', 'live_in_p': { one: 'A video of a tree lighting, market or Santa in {city}. Find ideas for your plan.', other: '{n} videos of tree lightings, markets and Santa in {city}. Find ideas for your plan.' },
'live_near_p': { one: 'In {city}, {mi} mi away: a video filmed this season.', other: 'In {city}, {mi} mi away: {n} videos filmed this season.' },
'eve2_h': 'Christmas Eve with Rally', 'eve2_p': 'Watch Rally deliver presents to kids around the world.'
};
for (var k4 in EN4) EN[k4] = EN4[k4];
var NEAR = { st: '', data: null, list: [] }, LIVE_URL = CFG.liveUrl || '/christmas-live-around-the-world', HUB_URL = '/christmas-events-for-kids';
var PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>';
function nearOn() { return LANG === 'en'; }
function nearRender() { if (ov && ov.classList.contains('is-on') && (mode === 'plan' || mode === 'how')) renderSheet(); }
function nearLoad(lat, lng, src) {
NEAR.st = 'loading'; nearRender();
var u = HUB_URL + '/near.json' + (lat != null ? '?lat=' + lat.toFixed(2) + '&lng=' + lng.toFixed(2) : '');
fetch(u, { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (j) {
if (!j || !j.ok) throw new Error('near');
NEAR.data = j; NEAR.st = 'ok';
if (j.live && j.live.hub) { plan.live = { hub: j.live.hub, city: j.live.city, n: j.live.n, mi: j.live.mi || 0, near: !!j.live.near, t: Date.now() }; save(); }
try { sessionStorage.setItem('rpl-near', JSON.stringify({ t: Date.now(), j: j })); } catch (e) { }
var n = (j.ev && j.ev.n) || 0; track('plan_near_loaded', { source: src, n: n, page_type: PAGE_TYPE });
nearRender(); announce(n ? tr('near_found', { n: n }, n) : tr('near_none'));
}).catch(function () { NEAR.st = 'err'; nearRender(); announce(tr('near_err')); });
}
function nearAsk() {
track('plan_near_ask', { page_type: PAGE_TYPE });
if (!navigator.geolocation) return nearLoad(null, null, 'approx');
NEAR.st = 'loading'; nearRender();
navigator.geolocation.getCurrentPosition(function (p) {
var la = Math.round(p.coords.latitude * 100) / 100, ln = Math.round(p.coords.longitude * 100) / 100;   // about 1 km: enough for "near you"
plan.loc = { lat: la, lng: ln, t: Date.now() }; save(); track('plan_near_granted', {});
nearLoad(la, ln, 'gps');
}, function () { track('plan_near_denied', {}); nearLoad(null, null, 'approx'); }, { maximumAge: 36e5, timeout: 12000 });
}
function nearInit() {
if (!nearOn() || NEAR.data || NEAR.st === 'loading') return;
try { var c = JSON.parse(sessionStorage.getItem('rpl-near') || 'null'); if (c && c.j && Date.now() - c.t < 6e5) { NEAR.data = c.j; NEAR.st = 'ok'; return; } } catch (e) { }
if (plan.loc && Date.now() - plan.loc.t < 30 * 864e5) nearLoad(plan.loc.lat, plan.loc.lng, 'saved');
}
function nearItems() {
var j = NEAR.data || {}, out = [], t = today();
((j.ev && j.ev.list) || []).forEach(function (x) {
if (!x.u || !x.nx || plan.items[x.u]) return;
var nx = x.nx < t ? t : x.nx, end = !x.one && x.end && x.end > nx ? x.end : '';
out.push({ k: x.u, n: x.nm, l: [x.city, x.st].filter(Boolean).join(', '), m: '', d: [[nx, '', '', end]], c: x.u, f: x.free ? 1 : 0, ty: x.k || '', mi: x.mi, one: !!x.one });
});
var ev = out.slice(0, 5);
((j.tr && j.tr.list) || []).slice(0, 2).forEach(function (x) {
if (!x.u || !x.nx || plan.items[x.u] || ev.length >= 7) return;
ev.push({ k: x.u, n: x.nm, l: [x.town, x.st].filter(Boolean).join(', '), m: '', d: [[x.nx < t ? t : x.nx, '', '', '']], c: x.u, f: x.free ? 1 : 0, ty: 'trains', mi: x.mi, one: true });
});
return ev;
}
function nearHtml() {
if (!nearOn()) return '';
if (!NEAR.data) {
if (NEAR.st === 'loading') return '<div class="rpl-near" aria-busy="true"><p class="rpl-near__h">' + T('near_h') + '</p><p class="rpl-near__p">' + T('near_wait') + '</p></div>';
return '<div class="rpl-near"><p class="rpl-near__h">' + T('near_h') + '</p><p class="rpl-near__p">' + T('near_p') + '</p>' +
'<button type="button" class="rpl-btn rpl-btn--main rpl-near__go" data-near>' + PIN + T('near_btn') + '</button>' +
(NEAR.st === 'err' ? '<p class="rpl-near__p">' + T('near_err') + ' <a href="' + HUB_URL + '">' + T('near_city') + '</a></p>' : '') + '</div>';
}
var list = NEAR.list = nearItems(), sv = (NEAR.data.sv && NEAR.data.sv.list || [])[0];
var h = '<div class="rpl-near"><div class="rpl-near__top"><p class="rpl-near__h">' + T('near_h') + '</p><button type="button" class="rpl-linkbtn" data-near>' + T('near_change') + '</button></div>';
if (!list.length && !sv) return h + '<p class="rpl-near__p">' + T('near_none') + ' <a href="' + HUB_URL + '">' + T('near_city') + '</a></p></div>';
h += '<ul class="rpl-pk" role="list">';
list.forEach(function (d, i) {
var day = d.one || !d.d[0][3] ? fmtDay(d.d[0][0]) : tr('open_through', { day: fmtDay(d.d[0][3]) });
h += '<li><span class="rpl-pk__t"><a class="rpl-near__a" href="' + esc(d.k) + '">' + esc(d.n) + '</a><small>' + (d.f ? T('free') + ' · ' : '') + esc(day) + ' · ' + esc(d.l.split(',')[0]) + ' · ' + T('near_mi', { n: d.mi }) + '</small></span>' +
'<button type="button" class="rpl-add rpl-q rpl-near__add" data-nadd="' + i + '" aria-pressed="false" title="' + T('add_to_my_plan') + '">' + ICON.plus + '<span class="rpl-sr">' + T('add_to_my_plan') + ': ' + esc(d.n) + '</span></button></li>';
});
h += '</ul>';
if (sv) h += '<a class="rpl-lnk rpl-lnk--in" href="' + esc(sv.u) + '"><span><b>' + T('near_eve', { city: sv.city }) + '</b><small>' + T('near_eve_n', { n: sv.ch }, sv.ch) + ' · ' + T('near_mi', { n: sv.mi }) + '</small></span><span aria-hidden="true">→</span></a>';
return h + '</div>';
}
function liveTarget() {   // the visitor's city on Christmas Live: this page's own (the Worker's live card), near.json's, or the last one seen
var a = document.querySelector('a.rtt-golive[data-rtt-live-hub]');
if (a) { var m = (a.querySelector('b') || a).textContent.match(/live (?:in|near) (.+?)\s*$/), sm = (a.querySelector('small') || {}).textContent || '', mm = sm.match(/^In (.+?), (\d+) mi away/), nn = sm.match(/(\d+) videos/);
  var L = { hub: a.getAttribute('data-rtt-live-hub'), city: mm ? mm[1] : m ? m[1] : '', n: nn ? +nn[1] : 1, mi: mm ? +mm[2] : 0, near: !!mm, t: Date.now() };
  if (L.city && (!plan.live || plan.live.hub !== L.hub)) { plan.live = L; save(); } if (L.city) return L; }
if (NEAR.data && NEAR.data.live && NEAR.data.live.hub) return NEAR.data.live;
if (plan.live && plan.live.hub && Date.now() - (plan.live.t || 0) < 30 * 864e5) return plan.live;
return null;
}
function liveRow(where) {
var L = liveTarget();
if (!L) return ['live', LIVE_URL, T('live_h'), T('live_p'), ''];
var sub = L.near && L.mi ? T('live_near_p', { city: L.city, mi: L.mi, n: L.n || 1 }, L.n || 1) : T('live_in_p', { city: L.city, n: L.n || 1 }, L.n || 1);
return ['live', LIVE_URL + '?city=' + encodeURIComponent(L.hub), T('live_in', { city: L.city }), sub, L.hub];
}
function moreHtml(where) {
var rows = [liveRow(where)];
if (eveDate() && CFG.eve !== false) rows.push(['eve', EVE_URL, T('eve2_h'), T('eve2_p'), '']);
return '<ul class="rpl-links" role="list">' + rows.map(function (r) {
return '<li><a class="rpl-lnk" href="' + esc(r[1]) + '" data-' + r[0] + '="' + where + '"' + (r[4] ? ' data-hub="' + esc(r[4]) + '"' : '') + '>' + (r[0] === 'live' ? '<i class="rpl-lnk__dot" aria-hidden="true"></i>' : '') + '<span><b>' + r[2] + '</b><small>' + r[3] + '</small></span><span aria-hidden="true">→</span></a></li>';
}).join('') + '</ul>';
}
function onNearClick(t) {
var el;
if (t.closest('[data-near]')) { nearAsk(); return true; }
if ((el = t.closest('[data-nadd]'))) { var d = NEAR.list[+el.getAttribute('data-nadd')]; if (d) { add(d, 'near'); renderSheet(); var nf = sheet.querySelector('[data-nadd]') || sheet.querySelector('#rpl-h'); if (nf) nf.focus(); } return true; }
if ((el = t.closest('[data-live]'))) { var hub = el.getAttribute('data-hub') || ''; track('plan_live_click', { where: el.getAttribute('data-live'), city: hub, plan_size: count() }); track('live_promo_click', { cta: 'plan', city: hub, page_type: PAGE_TYPE, page_path: location.pathname }); return false; }
if (t.closest('.rpl-near__a')) { track('plan_near_click', {}); return false; }
return false;
}
/* ---------- v2.4: Christmas Live videos (rally-social's globe, Matt Dec 4 2026: "add to plan here ... change Plan a visit to See event") ----------
   The globe's video card has an action row (.rgm .acts) with Follow on Instagram and a link (.pl) to the event page,
   labelled "Plan a visit" (or, for a video with no event page, the city guide). For an event, the link becomes
   "See event" and an "Add to plan" button goes before it; adding reads the event page's own structured data. */
var LIVE_PAGE = /^\/christmas-live-around-the-world\/?$/.test(location.pathname);
var PLAN_LABELS = ['Plan a visit', 'Préparer une visite', 'Besuch planen', 'Planear una visita', 'Pianifica una visita', 'Bezoek plannen', 'Planejar uma visita'];
var PRE = {};   // event page -> promise of its plan item (null when it has nothing still to come)
function dataFromPage(url) {
if (PRE[url]) return PRE[url];
var sm = String(url).match(/^\/christmas-events\/([a-z0-9-]+)\/?$/);
if (sm) return (PRE[url] = fetch('/rtt/plan/ev.json?s=' + sm[1], { credentials: 'omit' }).then(function (r) {   // the events database: about 300 bytes
if (r.status === 404) throw new Error('not in db');
return r.json();
}).then(function (j) {
if (!j || !j.ok) throw new Error('db');
var t = today(), d = { k: j.k, n: j.n, l: j.l || '', m: '', d: j.d || [], c: j.c || '', f: j.f ? 1 : 0, ty: '', ll: j.ll || null };
if (!d.d.length) throw new Error('no dates');   // the page itself may know more
return d.d.some(function (q) { return (q[3] || q[0]) >= t; }) ? d : null;
}).catch(function () { return pageData(url); }).catch(function () { delete PRE[url]; throw new Error('page'); }));
return (PRE[url] = pageData(url).catch(function () { delete PRE[url]; throw new Error('page'); }));
}
function pageData(url) {
return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text().then(function (t) { return { t: t, u: r.url || url }; }); }).then(function (x) {
var path = new URL(x.u, location.href).pathname.replace(/\/+$/, ''), doc = new DOMParser().parseFromString(x.t, 'text/html');
var ev = ldNodes(doc)[0]; if (!ev) return null;
var d = ldOne(ev, path, true); if (!d) return null;
var m = path.match(/^\/christmas-events\/([a-z0-9-]+)$/);
if (m) {   // an event page: keyed by its slug like everywhere else, its city from the breadcrumb
d.k = m[1]; d.ty = '';
var cr = doc.querySelectorAll('.rvx-crumb a'); d.c = cr.length ? cityKeyOf(cr[cr.length - 1].getAttribute('href')) : '';
}
return d;
});
}
function addFromPage(url, src) {
return dataFromPage(url).then(function (d) { if (!d) throw new Error('over'); if (!plan.items[d.k]) add(d, src || 'page'); return d.k; });
}
function milesTo(ll) {   // from the visitor's saved location (Show events near me), when both are known
if (!ll || !plan.loc) return null;
var R = 3958.8, r = Math.PI / 180, a = plan.loc, dl = (ll[0] - a.lat) * r, dg = (ll[1] - a.lng) * r;
var x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a.lat * r) * Math.cos(ll[0] * r) * Math.sin(dg / 2) * Math.sin(dg / 2);
return 2 * R * Math.asin(Math.sqrt(x));
}
function whenLine(d) {   // "Tue, Dec 8 · 4:30 pm · 12 mi away" or "Open through Sun, Jan 3"
var t = today(), o = options(d).filter(function (q) { return q.date >= t; }); if (!o.length) return '';
var mi = milesTo(d.ll), far = mi != null && mi < 300 ? ' · ' + tr('mi_away', { n: mi < 10 ? Math.round(mi * 10) / 10 : Math.round(mi) }) : '';
if (o.length > 7) return (d.f ? tr('free') + ' · ' : '') + tr('open_through', { day: fmtDay(o[o.length - 1].date) }) + far;
return (d.f ? tr('free') + ' · ' : '') + fmtDay(o[0].date) + (o[0].st ? ' · ' + fmtRange(o[0].st, o[0].en) : '') + (o.length > 1 ? ' +' + (o.length - 1) : '') + far;
}
function liveHook() {
var q = 0, data = {}, CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M3 10h18M8 3v4M16 3v4"/><rect x="3" y="5" width="18" height="16" rx="3"/></svg>';
function keyFor(h) { var d = data[h]; return d ? d.k : (h.match(/^\/christmas-events\/([a-z0-9-]+)/) || [])[1]; }
function paint(b) {
var h = b.getAttribute('data-href'), k = keyFor(h), on = !!(k && plan.items[k]), d = data[h], info = b.closest('.info') || b.parentNode.parentNode;
var meta = info && info.querySelector('.rpl-livemeta');
if (d === null) { if (!b.hidden) b.hidden = true; if (meta && !meta.hidden) meta.hidden = true; return; }   // nothing still to come: See event only
if (!b.getAttribute('data-busy')) {
var st = on ? 'on' : 'off';
if (b.getAttribute('data-st') !== st) { b.setAttribute('data-st', st); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.innerHTML = on ? ICON.check + '<span>' + T('on_my_plan') + '</span>' : ICON.plus + '<span>' + T('add_to_plan') + '</span>'; }
}
if (!meta) return;
var n = count(), want = on ? 'on|' + n : d ? 'd|' + whenLine(d) : '';
if (meta.getAttribute('data-st') === want) return;
meta.setAttribute('data-st', want);
if (!want) { meta.hidden = true; meta.innerHTML = ''; return; }
meta.hidden = false;
meta.innerHTML = on ? '<span>' + ICON.check + T('t_added_count', { n: n }, n) + '</span><button type="button" class="rpl-livesee" data-livesee>' + T('go_see') + ' <span aria-hidden="true">→</span></button>'
: '<span>' + CAL + esc(whenLine(d)) + '</span>';
}
function pill() {   // "My plan · 4" in the video's top bar: the plan is one tap away while watching
[].forEach.call(document.querySelectorAll('.rgm .tb'), function (tb) {
var p = tb.querySelector('.rpl-livepill'), n = count();
if (!p) {
p = document.createElement('button'); p.type = 'button'; p.className = 'rpl-livepill'; p.hidden = true;
tb.insertBefore(p, tb.firstChild);
p.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); track('plan_open_from_live', { plan_size: count(), source: 'pill' });
var x = document.querySelector('.rgm .x'); if (x) x.click(); setTimeout(function () { openSheet('plan', 'live'); }, 420); });
}
var st = String(n); if (p.getAttribute('data-n') === st) return;
p.setAttribute('data-n', st); p.hidden = !n;
p.setAttribute('aria-label', tr('aria_open_plan', { n: n }, n));
p.innerHTML = ICON.cal + '<span>' + T('lbl_my_plan') + '</span><b>' + n + '</b>';
});
}
function load(h, b) {
if (h in data) return;
var cn = navigator.connection; if (cn && cn.saveData) return;
dataFromPage(h).then(function (d) { data[h] = d; if (b.getAttribute('data-href') === h) paint(b); }, function () { });
}
function fix() {
q = 0; pill();
[].forEach.call(document.querySelectorAll('.rgm a.pl'), function (pl) {
var href = (pl.getAttribute('href') || '').replace(/[?#].*$/, ''), m = href.match(/^\/christmas-events\/([a-z0-9-]+)\/?$/);
var txt = pl.textContent.trim(), isEv = !!m && !pl.hidden && (PLAN_LABELS.indexOf(txt) >= 0 || pl.getAttribute('data-rpl-ev') === href);
var acts = pl.parentNode, b = acts && acts.querySelector('.rpl-livadd'), info = acts && acts.parentNode, meta = info && info.querySelector('.rpl-livemeta');
if (!isEv) { if (b && !b.hidden) b.hidden = true; if (meta && !meta.hidden) meta.hidden = true; return; }
if (pl.getAttribute('data-rpl-ev') !== href) pl.setAttribute('data-rpl-ev', href);
var see = tr('see_event'); if (txt !== see) pl.textContent = see;
if (!b) {
b = document.createElement('button'); b.type = 'button'; b.className = 'rpl-livadd';
acts.insertBefore(b, pl);
b.addEventListener('click', function (e) {
e.preventDefault(); e.stopPropagation(); touch();
var h = b.getAttribute('data-href'), k = keyFor(h);
if (k && plan.items[k]) { remove(k, 'live'); paint(b); pill(); return; }
b.setAttribute('data-busy', '1'); b.removeAttribute('data-st'); b.innerHTML = '<span>…</span>';
addFromPage(h, 'live').then(function (key) { b.removeAttribute('data-busy'); paint(b); pill(); try { window.gtag && window.gtag('event', 'live_plan_add', { event_slug: key }); } catch (x) { } })
.catch(function () { b.removeAttribute('data-busy'); location.href = h; });
});
}
if (!meta && info) {
meta = document.createElement('p'); meta.className = 'rpl-livemeta'; meta.hidden = true; meta.setAttribute('aria-live', 'polite');
acts.insertAdjacentElement('afterend', meta);
meta.addEventListener('click', function (e) {
if (!e.target.closest('[data-livesee]')) return;
track('plan_open_from_live', { plan_size: count() });
var x = document.querySelector('.rgm .x'); if (x) x.click();
setTimeout(function () { openSheet('plan', 'live'); }, 420);
});
}
if (b.hidden && data[href] !== null) b.hidden = false;
if (b.getAttribute('data-href') !== href) { b.setAttribute('data-href', href); b.removeAttribute('data-busy'); b.removeAttribute('data-st'); if (meta) meta.removeAttribute('data-st'); }
paint(b); load(href, b);
});
}
try { new MutationObserver(function () { if (!q) { q = 1; (window.requestAnimationFrame || setTimeout)(fix); } }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['href', 'hidden'] }); } catch (e) { }
fix();
window.addEventListener('storage', function (e) { if (e.key === KEY) setTimeout(function () { [].forEach.call(document.querySelectorAll('.rpl-livadd'), paint); pill(); }, 0); });   // the core reloads the plan first
}

function head(title, sub) { return '<div class="rpl-head">' + lights() + '<h2 id="rpl-h" tabindex="-1">' + title + '</h2>' + (sub || '') + '<button type="button" class="rpl-x" data-close aria-label="' + T('close') + '">×</button></div>'; }
function priv() { return '<a href="' + esc(CFG.privacyUrl || '/privacy') + '" target="_blank" rel="noopener">' + T('privacy') + '<span class="rpl-sr"> ' + T('new_tab') + '</span></a>'; }
function optIn() { return CFG.optIn === true || (CFG.optIn !== false && STRICT.test(CC)); }   // true = show the checkbox
function askHtml() {
return head(T('ask_h'), '<p>' + T('ask_sub') + '</p>') +
'<div class="rpl-body"><div class="rpl-ask"><div class="rpl-ask__art">' + trainSvg(Math.min(count(), 3), 64) + '</div>' +
'<p class="rpl-ask__p">' + T('ask_p') + '</p>' +
'<form data-save novalidate><label class="rpl-sr" for="rpl-em">' + T('your_email') + '</label><input id="rpl-em" type="email" autocomplete="email" inputmode="email" placeholder="' + T('your_email') + '" required>' +
'<button type="submit" class="rpl-btn rpl-btn--main">' + T('save_my_plan') + '</button></form>' +
'<p class="rpl-fine">' + T('free_unsub') + ' ' + priv() + '</p></div></div>' +
'<div class="rpl-foot"><div class="rpl-acts"><button type="button" class="rpl-btn" data-back style="grid-column:1/-1">' + T('back_to_plan') + '</button></div></div>';
}
function savedHtml() {
var changed = !!plan.email && plan.sig && plan.sig !== planSig();
var msg = !plan.email ? tr('saved_local') : LIVE ? tr('saved_sent', { email: plan.email })
: 'Test mode on this computer: no email was sent. On the live site ' + plan.email + ' gets this link.';
var extra = plan.email ? '<p class="rpl-fine">' + T('unsub') + ' ' + priv() + '</p>'
: CFG.email === false ? ''
: '<form data-save novalidate class="rpl-optf"><label class="rpl-opt"><input type="checkbox" id="rpl-nl"><span>' + T('ask_opt_both') + '</span></label>' +
'<div class="rpl-optm" hidden><label class="rpl-sr" for="rpl-em">' + T('your_email') + '</label><input id="rpl-em" type="email" autocomplete="email" inputmode="email" placeholder="' + T('your_email') + '">' +
'<button type="submit" class="rpl-btn rpl-btn--main">' + T('email_me_plan') + '</button><p class="rpl-fine">' + T('free_unsub') + ' ' + priv() + '</p></div></form>';
return head(T('saved_h'), '<p>' + T('n_events', { n: count() }, count()) + '</p>') +
'<div class="rpl-body"><div class="rpl-ask"><div class="rpl-ask__art">' + trainSvg(Math.min(count(), 3), 64) + '</div><p class="rpl-ask__p">' + esc(msg) + '</p>' +
'<div class="rpl-link" style="max-width:400px;margin:0 auto"><label class="rpl-sr" for="rpl-lk">' + T('plan_link') + '</label><input id="rpl-lk" readonly value="' + esc(shareUrl('copy')) + '"><button type="button" class="rpl-mini" data-copy>' + T('copy_link') + '</button></div>' +
(changed ? '<p class="rpl-ask__p" style="margin-top:14px;font-size:15px">' + T('plan_changed') + '</p><button type="button" class="rpl-btn" data-resend style="margin:0 auto;max-width:400px;width:100%">' + T('email_new_plan') + '</button>' : '') +
extra + '</div>' + giftHtml('saved') + (nearOn() ? moreHtml('saved') : eveHtml('saved')) + '</div>' +
'<div class="rpl-foot"><div class="rpl-acts"><button type="button" class="rpl-btn rpl-btn--main" data-ics>' + ICON.cal + T('add_to_my_calendar') + '</button><button type="button" class="rpl-btn" data-back style="grid-column:1/-1">' + T('back_to_plan') + '</button></div></div>';
}
function calHtml() {
var s = sorted(), done = s.filter(function (x) { return x.it.cal; }).length, apple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent), t = today();
var h = head(T('cal_h'), '<p>' + T('cal_sub', { done: done, n: s.length }) + '</p>') + '<div class="rpl-body">';
s.forEach(function (x) {
var it = x.it, pk = x.pk, d = pk && pk.date ? toDate(pk.date) : null;
h += '<div class="rpl-crow"><div class="rpl-tile" aria-hidden="true">' + (d ? tile(d) : tileAny()) + '</div><div class="rpl-card">' +
'<span class="rpl-nm" style="display:block;font:600 18px/1.25 Fraunces,Georgia,serif">' + esc(it.n) + '</span>';
if (!d) {
h += '<p class="rpl-day"><label>' + T('pick_day_to_add') + '<select data-k="' + esc(it.k) + '"><option value="" selected>' + T('choose') + '</option>';
options(it).filter(function (q) { return q.date >= t; }).forEach(function (q) { h += '<option value="' + q.date + '">' + esc(fmtDay(q.date)) + '</option>'; });
h += '</select></label></p>';
} else {
var g = '<a class="rpl-calb' + (apple ? '' : ' is-main') + '" href="' + esc(gUrl(x)) + '" target="_blank" rel="noopener" data-cal="google" data-k="' + esc(it.k) + '">Google<span class="rpl-sr"> Calendar: ' + esc(it.n) + ' ' + T('new_tab') + '</span></a>';
var a = '<button type="button" class="rpl-calb' + (apple ? ' is-main' : '') + '" data-cal="ics" data-k="' + esc(it.k) + '">' + T('apple_or_outlook') + '<span class="rpl-sr">: ' + esc(it.n) + '</span></button>';
h += '<p class="rpl-meta">' + esc(fmtDay(pk.date)) + ' · ' + esc(fmtRange(pk.st, pk.en)) + '</p><div class="rpl-cbtns">' + (apple ? a + g : g + a) + '</div>' +
(it.cal ? '<span class="rpl-cdone">' + ICON.check + T('in_your_calendar') + '</span>' : '');
}
h += '</div></div>';
});
if (s.length > 1) h += '<div class="rpl-call">' + T('cal_all_p') + '<button type="button" class="rpl-btn" data-icsall>' + ICON.cal + T('cal_all_btn') + '</button></div>';
return h + '</div><div class="rpl-foot"><div class="rpl-acts"><button type="button" class="rpl-btn" data-back style="grid-column:1/-1">' + T('back_to_plan') + '</button></div><p class="rpl-fine">' + T('cal_fine') + '</p></div>';
}
function renderSheet() {
var h, sc, top = bodyTop;
if ((mode === 'ask' || mode === 'saved' || mode === 'cal') && !count()) mode = 'plan';
if (mode === 'shared' && shared) {
var n = shared.length;
h = head(T('shared_h'), '<p>' + T('shared_p', { n: n }, n) + '</p>') +
'<div class="rpl-body">' + listHtml(shared, true) + sharedGiftHtml() + '</div>' +
'<div class="rpl-foot"><div class="rpl-acts"><button type="button" class="rpl-btn rpl-btn--main" data-keep style="grid-column:1/-1">' + (count() ? T('add_these') : T('keep_this_plan')) + '</button>' + (Object.keys(goSel).some(function (k) { return goSel[k]; }) ? '<button type="button" class="rpl-btn" data-tell style="grid-column:1/-1">' + HEART.replace('<svg ', '<svg width="18" height="18" ') + T('go_tell') + '</button>' : '') + '</div><p class="rpl-fine">' + T('change_after') + '</p></div>';
} else if (mode === 'ask') h = askHtml();
else if (mode === 'saved') h = savedHtml();
else if (mode === 'cal') h = calHtml();
else if (mode === 'pick') h = pickHtml();
else if (mode === 'build') h = buildHtml();
else if (mode === 'how' || !count()) h = howHtml();
else if (false) {
h = head(T('title'), '<p>' + T('nothing_yet') + '</p>') +
'<div class="rpl-body"><div class="rpl-empty"><h3>' + T('empty_h') + '</h3><p>' + T('empty_p', { add: tr('add_to_my_plan') }) + '</p><button type="button" class="rpl-btn rpl-btn--main" data-close style="margin:0 auto;max-width:260px">' + T('browse_events') + '</button></div>' + suggestion() + '</div>';
} else {
var s = sorted(), sm = summary();
h = head(T('share_title'), trackHtml(sm)) +
'<div class="rpl-body">' + stripHtml(s) + listHtml(s, false) + (canBuild() ? '<button type="button" class="rpl-btn rpl-morebtn" data-build>' + ICON.plus + T('build_btn') + '</button>' : '') + giftHtml('plan') + (nearOn() ? nearHtml() + moreHtml('plan') : eveHtml('plan') + suggestion()) + '<p class="rpl-fine">' + (isSaved() ? '<button type="button" class="rpl-linkbtn" data-savebtn>' + T('plan_saved') + '</button> · ' : '') + '<button type="button" class="rpl-linkbtn" data-how>' + T('go_how') + '</button> · ' + T('no_tickets') + ' ' + priv() + '</p>' + '</div><div class="rpl-foot">' + shareHtml() +
'<div class="rpl-acts">' + (isSaved()
? (function () {
var nx = nextAfter(cur ? cur.k : '');
return '<button type="button" class="rpl-btn rpl-btn--main" data-ics>' + ICON.cal + T('add_to_my_calendar') + '</button>' +
'<button type="button" class="rpl-btn" data-share style="grid-column:1/-1">' + ICON.share + T('send_to_someone') + '</button>';
})()
: (function () {
var nx = nextAfter(cur ? cur.k : ''), saveB = function (main) { return '<button type="button" class="rpl-btn' + (main ? ' rpl-btn--main' : '') + '" data-savebtn>' + ICON.save + T('save_my_plan') + '</button>'; },
nextB = function (main) { return nx ? '<a class="rpl-btn' + (main ? ' rpl-btn--main' : '') + '" href="' + esc(itemUrl(nx.d)) + '" data-rpl-go="' + esc(nx.d.k) + '" data-next>' + (main ? T('pick_next_event') : T('next_event')) + ' <span aria-hidden="true">→</span></a>' : ''; },
shareB = '<button type="button" class="rpl-btn" data-share' + (nx ? '' : ' style="grid-column:1/-1"') + '>' + ICON.share + T('send_to_someone') + '</button>';
return saveB(true) + '<button type="button" class="rpl-btn" data-share style="grid-column:1/-1">' + ICON.share + T('send_to_someone') + '</button>';
})()) + '</div>' +
'</div>';
}
var act = document.activeElement, had = act && sheet.contains(act), fk = had && act.getAttribute ? (act.id ? '#' + act.id : act.getAttribute('data-k') ? act.tagName + '[data-k="' + act.getAttribute('data-k') + '"]' : '') : '';
sheet.innerHTML = h;
if (had) { var nf = null; try { nf = fk ? sheet.querySelector(fk) : null; } catch (x) { } (nf || sheet.querySelector('#rpl-h') || sheet).focus(); }
if (top > 0) { sc = sheet.querySelector('.rpl-body'); if (sc) sc.scrollTop = top; }
}
var bodyTop = 0;
function openSheet(m, src) {
bodyTop = 0;
try { nearInit(); } catch (e) { }
touch(); mode = m || 'plan'; lastFocus = document.activeElement; toastEl.classList.remove('is-on'); if (mode === 'plan' && !plan.opened) { plan.opened = 1; save(); } renderSheet();
ov.classList.add('is-on'); bar.classList.remove('is-on');
setTimeout(function () { sheet.focus(); }, 30);
track(mode === 'shared' ? 'plan_shared_open' : 'plan_open', { plan_size: mode === 'shared' ? shared.length : count(), source: src || '' });
}
function closeSheet() {
ov.classList.remove('is-on'); mode = 'plan'; saveOpen = false; saveDone = '';
refresh(); if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) { }
}
function onSheetClick(e) {
var t = e.target, el;
if (t.closest('[data-close]')) return closeSheet();
if (onBuildClick(t)) return;
if (onNearClick(t)) return;
if ((el = t.closest('[data-rm]'))) { remove(el.getAttribute('data-rm'), 'plan'); return; }
if (t.closest('[data-yt],[data-eve]') && !plan.be) { plan.be = 1; save(); }
if ((el = t.closest('[data-yt]'))) { track('plan_youtube_click', { where: el.getAttribute('data-yt'), plan_size: count() }); return; }
if ((el = t.closest('[data-gift]'))) { var gp = el.getAttribute('data-gift').split(':'); try { sessionStorage.setItem('rgs_from', 'plan'); } catch (x) { } track('plan_gift_click', { where: gp[0], state: gp[1], plan_size: count(), gifts: giftList().length }); if (gp[1] !== 'cart' && location.pathname === GIFT_HUB) closeSheet(); return; }
if ((el = t.closest('[data-eve]'))) { track('plan_eve_click', { where: el.getAttribute('data-eve'), plan_size: count() }); return; }
if ((el = t.closest('[data-rpl-go]'))) { track('plan_event_click', { event_slug: el.getAttribute('data-rpl-go') }); return; }
if ((el = t.closest('[data-going]'))) { var gk = el.getAttribute('data-going'); goSel[gk] = !goSel[gk]; track('plan_going_tap', { event_slug: gk }); renderSheet(); var gb = sheet.querySelector('[data-going="' + gk.replace(/["\\]/g, '') + '"]'); if (gb) gb.focus(); return; }
if (t.closest('[data-tell]')) { tellGoing(); return; }
if ((el = t.closest('[data-bd]'))) { if (el.getAttribute('data-bd') === 'train') plan.bt = 1; else plan.be = 1; save(); track('plan_badge_click', { badge: el.getAttribute('data-bd') }); return; }
if (t.closest('[data-keep]')) {
shared.forEach(function (x) { var c = {}; for (var k in x.it) c[k] = x.it[k]; c.p = x.pk && x.pk.date ? x.pk.date : null; plan.items[c.k] = c; });
save(); track('plan_keep', { plan_size: count() }); shared = null; mode = 'plan'; refresh(); toast(tr('t_saved_to_plan')); return;
}
if (t.closest('[data-back]')) { mode = 'plan'; renderSheet(); return; }
if (t.closest('[data-how]')) { track('plan_how_open', { source: 'sheet', page_type: PAGE_TYPE }); mode = 'how'; bodyTop = 0; renderSheet(); return; }
if ((el = t.closest('[data-pk]'))) { var pd = pickList.filter(function (q) { return q.k === el.getAttribute('data-pk'); })[0]; if (pd) { if (plan.items[pd.k]) remove(pd.k, 'pick'); else add(pd, 'pick'); renderSheet(); } return; }
if (t.closest('[data-ics]')) {
if (!isSaved()) { mode = saveMode(); renderSheet(); return; }   // the calendar opens only for a saved plan
track('plan_calendar_open', { plan_size: count() });
mode = 'cal'; renderSheet(); bodyTop = 0; sheet.querySelector('.rpl-body').scrollTop = 0; return;
}
if (t.closest('[data-resend]')) { postLead(plan.email, 'plan_update', plan.nl !== 0); plan.sig = planSig(); save(); track('plan_resend', { plan_size: count() }); renderSheet(); toast(LIVE ? tr('sent_check_email') : 'Test mode: nothing was sent.'); return; }
if ((el = t.closest('[data-cal]'))) {
var ck = el.getAttribute('data-k'), cx = sorted().filter(function (q) { return q.it.k === ck; })[0]; if (!cx) return;
if (el.getAttribute('data-cal') === 'ics') downloadIcs([cx], cx.it.k + '.ics');
cx.it.cal = el.getAttribute('data-cal'); save(); track('plan_calendar_add', { event_slug: ck, method: cx.it.cal });
var left2 = sorted().filter(function (q) { return !q.it.cal; }).length;
setTimeout(function () { renderSheet(); toast(left2 ? tr('cal_more_to_go', { n: left2 }, left2) : tr('cal_all_done')); }, 60);
return;
}
if (t.closest('[data-icsall]')) {
var all = sorted().filter(function (q) { return q.pk && q.pk.date; }); downloadIcs(all, 'my-christmas-plan.ics');
all.forEach(function (q) { q.it.cal = 'ics'; }); save(); track('plan_calendar_add', { method: 'ics_all', plan_size: all.length }); renderSheet(); toast(tr('cal_file_ready')); return;
}
if ((el = t.closest('[data-sh]'))) { shareVia(el.getAttribute('data-sh')); return; }
if (t.closest('[data-share]')) return sharePlan();
if (t.closest('[data-pick]')) { pickShow = pickList; mode = 'pick'; bodyTop = 0; renderSheet(); track('plan_pick_open', { source: 'how', n: pickShow.length }); return; }
if (t.closest('[data-savebtn]')) {
track('plan_save_open', { plan_size: count(), saved: isSaved() ? 1 : 0 });
mode = saveMode();
renderSheet(); bodyTop = 0; sheet.querySelector('.rpl-body').scrollTop = 0; var e2 = sheet.querySelector('#rpl-em'); e2 && e2.focus(); return;
}
if (t.closest('[data-copy]')) return copy(shareUrl('copy'), tr('link_copied'));
}
function icsEsc(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1'); }
function calTimes(x) {
var ds = x.pk.date.replace(/-/g, '');
if (x.pk.st) {
var en = x.pk.en; if (!en || en <= x.pk.st) { var hh = Math.min(23, +x.pk.st.slice(0, 2) + 1); en = pad(hh) + x.pk.st.slice(2); }
return [ds + 'T' + x.pk.st.replace(':', '') + '00', ds + 'T' + en.replace(':', '') + '00', 0];
}
var nx = toDate(x.pk.date); nx.setDate(nx.getDate() + 1);
return [ds, iso(nx).replace(/-/g, ''), 1];
}
function gUrl(x) {
var c = calTimes(x), it = x.it;
return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(it.n) + '&dates=' + c[0] + '%2F' + c[1] +
'&details=' + encodeURIComponent(tr('cal_details', { url: location.origin + itemUrl(it) }) + '\n' + tr('cal_check_host')) + '&location=' + encodeURIComponent(it.l || '');
}
function downloadIcs(list, name) {
var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rally Takes the Train//My Christmas plan//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
var now = new Date(), stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + 'T' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds()) + 'Z';
list.forEach(function (x) {
if (!x.pk || !x.pk.date) return;
var c = calTimes(x), it = x.it, url = location.origin + itemUrl(it);
L.push('BEGIN:VEVENT', 'UID:' + it.k.replace(/[^a-z0-9-]/gi, '') + '-' + x.pk.date.replace(/-/g, '') + '@rallytakesthetrain.com', 'DTSTAMP:' + stamp);
if (c[2]) L.push('DTSTART;VALUE=DATE:' + c[0], 'DTEND;VALUE=DATE:' + c[1]); else L.push('DTSTART:' + c[0], 'DTEND:' + c[1]);
L.push('SUMMARY:' + icsEsc(it.n), 'LOCATION:' + icsEsc(it.l), 'DESCRIPTION:' + icsEsc(tr('cal_details', { url: url }) + '\n' + tr('cal_check_host')), 'URL:' + url, 'END:VEVENT');
});
L.push('END:VCALENDAR');
var blob = new Blob([L.join('\r\n')], { type: 'text/calendar;charset=utf-8' }), a = document.createElement('a');
a.href = URL.createObjectURL(blob); a.download = name || 'my-christmas-plan.ics'; document.body.appendChild(a); a.click();
setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
function planParam() {
var m = location.hash.match(/^#plan=(.+)$/); if (m) return m[1];
m = location.search.match(/[?&]plan=([^&]+)/); if (m) { try { return decodeURIComponent(m[1]); } catch (e) { } }
return '';
}
function shareUrl(src) {
var by = {}, order = [];
sorted().forEach(function (x) {
var c = x.it.c || 'x'; if (!by[c]) { by[c] = []; order.push(c); }
by[c].push(encodeURIComponent(x.it.k) + (x.pk && x.pk.date ? '.' + x.pk.date.slice(5).replace('-', '') : ''));
});
order.sort(function (a, b) { return by[b].length - by[a].length; });
var main = order[0] && order[0] !== 'x' ? order[0] : cityKeyOf(location.pathname);
return location.origin + cityUrl(main) + '?plan=' + encodeURIComponent(order.map(function (c) { return c + '|' + by[c].join(','); }).join(';')) + '&utm_source=' + (src || 'plan_link') + '&utm_medium=share&utm_campaign=christmas_plan' + giftShareQs();
}
function copy(text, msg) {
function done() { toast(msg); }
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
function fallback() { var i = sheet.querySelector('#rpl-lk'); if (i) { i.select(); try { document.execCommand('copy'); done(); } catch (e) { } } else { window.prompt(tr('plan_link'), text); } }
}
var SHI = {
whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" fill="#1fa855"/><path d="M7.2 16.8l.8-2.9a4.9 4.9 0 1 1 2 1.9z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
line: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="1" y="1" width="22" height="22" rx="6" fill="#06c755"/><path d="M12 6.5c-3.3 0-6 2.100-6 4.700 0 2.300 2.100 4.200 5 4.600l-.3 1.700 2.500-1.800c2.700-.5 4.800-2.300 4.800-4.500 0-2.600-2.700-4.700-6-4.700z" fill="#fff"/></svg>',
facebook: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" fill="#1877f2"/><path d="M13.300 19v-5.600h1.900l.3-2.300h-2.200V9.700c0-.7.2-1.100 1.100-1.100h1.200V6.500a15 15 0 0 0-1.800-.1c-1.800 0-3 1.100-3 3.100v1.600H8.900v2.300h1.900V19z" fill="#fff"/></svg>',
x: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" fill="#111"/><path d="M7.500 7l9 10M16.500 7l-9 10" stroke="#fff" stroke-width="1.900" stroke-linecap="round"/></svg>',
email: '<svg viewBox="0 0 24 24" fill="none" stroke="#24553f" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M4 7.500l8 6 8-6"/></svg>',
sms: '<svg viewBox="0 0 24 24" fill="none" stroke="#24553f" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 5.500h16v10.500H10l-4.500 3.500V16H4z"/></svg>',
copy: '<svg viewBox="0 0 24 24" fill="none" stroke="#24553f" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1"/><path d="M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/></svg>',
more: '<svg viewBox="0 0 24 24" fill="#24553f" aria-hidden="true" focusable="false"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'
};
var HEART = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 20.500l-1.300-1.200C5.800 14.900 3 12.300 3 9.100 3 6.500 5 4.500 7.600 4.500c1.500 0 2.900.7 3.800 1.800l.6.700.6-.7c.9-1.100 2.300-1.800 3.800-1.800C19 4.500 21 6.500 21 9.100c0 3.200-2.800 5.800-7.700 10.200z"/></svg>';
var TRAIN_URL = CFG.trainUrl || 'https://www.rallytakesthetrain.com/christmas-train-rides';
var MEDAL = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="22" fill="#f2c14e"/><circle cx="24" cy="24" r="17" fill="#fff6dc"/>';
var BDI = {
free: MEDAL + '<rect x="15" y="23" width="18" height="11" rx="2" fill="#c8553d"/><rect x="13.500" y="18.500" width="21" height="5" rx="1.500" fill="#e07a5f"/><rect x="22.500" y="18.500" width="3" height="15.500" fill="#f2c14e"/></svg>',
train: MEDAL + '<rect x="13" y="22" width="15" height="9" rx="2" fill="#c8553d"/><rect x="26" y="16.500" width="9" height="14.500" rx="2" fill="#24553f"/><rect x="15.500" y="17" width="3.500" height="5" fill="#2b2622"/><circle cx="18" cy="33" r="3" fill="#2b2622"/><circle cx="30" cy="33" r="3" fill="#2b2622"/></svg>',
eve: MEDAL + '<path d="M24 12.500l3.300 6.700 7.400 1.100-5.400 5.200 1.300 7.300L24 29.300l-6.600 3.500 1.300-7.300-5.400-5.200 7.400-1.100z" fill="#24553f"/></svg>'
};
function badges() {
var its = keys().map(function (k) { return plan.items[k]; });
return {
free: its.some(function (i) { return !!i.f; }),
train: !!plan.bt || its.some(function (i) { return /(^|\s)trains?(\s|$)/.test(i.ty || ''); }),
eve: !!plan.be || its.some(function (i) { var p = chosen(i); return !!(p && p.date && p.date.slice(5) === '12-24'); })
};
}
function badgeHtml() {
var b = badges(), h = '<div class="rpl-bd"><p class="rpl-bd__h">' + T('bd_h') + '</p><ul role="list">';
[['free', 'bd_hint_free', ''], ['train', 'bd_hint_train', TRAIN_URL], ['eve', 'bd_hint_eve', EVE_URL]].forEach(function (q) {
h += '<li class="rpl-bdi' + (b[q[0]] ? ' is-on' : '') + '">' + BDI[q[0]] + '<b>' + T('bd_' + q[0]) + '</b>' +
(b[q[0]] ? '<i aria-hidden="true">✓</i><span class="rpl-sr">' + esc(tr('bd_earned', { name: tr('bd_' + q[0]) })) + '</span>'
: q[2] ? '<a href="' + esc(q[2]) + '" data-bd="' + q[0] + '">' + T(q[1]) + '</a>' : '<small>' + T(q[1]) + '</small>') + '</li>';
});
return h + '</ul></div>';
}
var bdT = 0;
function checkBadges() { if (CFG.badges !== true) return;
if (bdT || !plan.touched || !count()) return;
var b = badges(), had = plan.bd || {}, fresh = ['free', 'train', 'eve'].filter(function (k) { return b[k] && !had[k]; });
if (!fresh.length) return;
bdT = setTimeout(function () {
bdT = 0; var h2 = plan.bd || {}; fresh.forEach(function (k) { h2[k] = 1; track('plan_badge', { badge: k }); }); plan.bd = h2; save();
var all = h2.free && h2.train && h2.eve;
toast(all ? tr('bd_all') : tr('bd_earned', { name: tr('bd_' + fresh[0]) }), ov.classList.contains('is-on') ? '' : tr('go_see'), function () { openSheet('plan', 'badge'); }, true);
if (all) { try { celebrate(); } catch (e) { } }
}, ARRIVED ? 9000 : 3000);
}
var goSel = {};
function tellGoing() {
var ks = Object.keys(goSel).filter(function (k) { return goSel[k]; }); if (!ks.length || !shared) return;
touch(); if (!plan.rid) plan.rid = Math.random().toString(36).slice(2, 8);
var city = '';
shared.forEach(function (q) { if (!goSel[q.it.k]) return; var c = {}; for (var k in q.it) c[k] = q.it[k]; c.p = q.pk && q.pk.date ? q.pk.date : null; plan.items[c.k] = c; city = city || q.it.c; });
save(); refresh();
var url = location.origin + cityUrl(city || cityKeyOf(location.pathname)) + '?going=' + encodeURIComponent(ks.join(',')) + '&r=' + plan.rid + '&utm_source=reply&utm_medium=share&utm_campaign=christmas_plan';
track('plan_going_tell', { plan_size: ks.length });
if (navigator.share) navigator.share({ text: tr('go_msg'), url: url }).catch(function () { }); else copy(url, tr('link_copied_paste'));
}
function readGoing() {
var m = location.search.match(/[?&]going=([^&]+)/); if (!m) return;
var ks = []; try { ks = decodeURIComponent(m[1]).split(','); } catch (e) { }
var r = (location.search.match(/[?&]r=([a-z0-9]+)/) || [])[1] || 'x';
try { history.replaceState(null, '', location.pathname + location.search.replace(/([?&])going=[^&]*&?/, '$1').replace(/([?&])r=[^&]*&?/, '$1').replace(/[?&]$/, '')); } catch (e) { }
if (r === plan.rid) return;                                       // their own reply link
var hit = 0, g = plan.go || {};
ks.forEach(function (k) { if (!plan.items[k]) return; var a = g[k] || []; if (a.indexOf(r) < 0) { a.push(r); g[k] = a.slice(-20); } hit++; });
if (!hit) return;
plan.go = g; save(); track('plan_going_received', { plan_size: hit });
openSheet('plan', 'reply'); toast(tr('go_toast'), '', null, true);
}
function greet() {
if (ARRIVED || !plan.touched || !count() || ov.classList.contains('is-on')) return;
var t = today(); if (plan.cd === t) return;
var first = Math.min.apply(null, keys().map(function (k) { return plan.items[k].t || Date.now(); }));
if (iso(new Date(first)) === t) return;                           // the plan was started today: not a return visit
var nx = summary().next; if (!nx) return;
var dd = Math.round((toDate(nx.pk.date) - toDate(t)) / 864e5), nm = nx.it.n;
plan.cd = t; save(); track('plan_countdown', { days: dd });
toast(dd === 0 ? tr('cd_today', { name: nm }) : dd === 1 ? tr('cd_tomorrow', { name: nm }) : tr('cd_days', { n: dd, name: nm }), tr('go_see'), function () { openSheet('plan', 'countdown'); }, true);
}
function checkChanges(city, list) {
if (!plan.touched || !list || list.length < 5) return;
var by = {}, note = null, dirty = false; list.forEach(function (q) { by[q.k] = q; });
keys().forEach(function (k) {
var it = plan.items[k]; if (it.c !== city || k.charCodeAt(0) === 126) return;
var q = by[k], pk = chosen(it);
if (!q) { if (!it.gn && !(pk && pk.date && pk.date < today())) { it.gn = 1; dirty = true; note = note || ['cd_gone', it.n]; } return; }
if (it.gn) { delete it.gn; dirty = true; }
if (JSON.stringify(it.d) !== JSON.stringify(q.d)) {
it.d = q.d; if (it.p && !options(it).some(function (o) { return o.date === it.p; })) it.p = null; dirty = true;
if (it.cs) note = note || ['cd_changed', it.n];               // only once it has matched the guide before
}
if (!it.cs) { it.cs = 1; dirty = true; }
});
if (dirty) { save(); refresh(); }
if (!note) return;
track('plan_nudge', { kind: note[0] });
setTimeout(function () { toast(tr(note[0], { name: note[1] }), tr('go_see'), function () { openSheet('plan', 'nudge'); }, true); }, 9500);
}
function planPicture(cb) {
var W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var x = cv.getContext('2d');
var F = '"Fraunces",Georgia,serif', N = '"Nunito",-apple-system,"Segoe UI",sans-serif', trainImg = null;
function rr(px, py, w, h, r) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); }
function fit(text, maxW) { text = String(text); if (x.measureText(text).width <= maxW) return text; while (text.length > 1 && x.measureText(text + '…').width > maxW) text = text.slice(0, -1); return text.replace(/\s+$/, '') + '…'; }
function draw(withTrain) {
var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f4470'); g.addColorStop(.6, '#172235'); g.addColorStop(1, '#101a2b'); x.fillStyle = g; x.fillRect(0, 0, W, H);
var i, sd = 7; x.fillStyle = '#fff';
for (i = 0; i < 80; i++) { sd = (sd * 9301 + 49297) % 233280; var sx2 = sd / 233280 * W; sd = (sd * 9301 + 49297) % 233280; var sy2 = sd / 233280 * H * .45; sd = (sd * 9301 + 49297) % 233280; x.globalAlpha = .3 + (i % 5) * .14; x.beginPath(); x.arc(sx2, sy2, 1 + sd / 233280 * 2.200, 0, 6.300); x.fill(); }
x.globalAlpha = 1;
if (withTrain && trainImg) { var dw = Math.min(W - 240, trainImg.width), dh = dw * trainImg.height / trainImg.width; x.drawImage(trainImg, (W - dw) / 2, 232 - dh, dw, dh); }
var s = sorted(), sm = summary();
x.textAlign = 'center'; x.textBaseline = 'alphabetic';
x.fillStyle = '#f2c14e'; x.font = '600 100px ' + F; x.fillText(fit(tr('pic_title'), W - 120), W / 2, 356);
x.fillStyle = '#d9dfed'; x.font = '700 36px ' + N; x.fillText(fit(sm.text, W - 140), W / 2, 418);
var show = s.slice(0, 5), y = 470, rowH = 148;
show.forEach(function (q) {
x.fillStyle = 'rgba(255,255,255,.09)'; rr(70, y, W - 140, rowH - 20, 28); x.fill();
x.fillStyle = '#fffdf8'; rr(92, y + 16, 104, rowH - 52, 18); x.fill();
x.textAlign = 'center';
if (q.pk && q.pk.date) {
var d = toDate(q.pk.date);
x.fillStyle = '#c8553d'; x.font = '800 22px ' + N; x.fillText(df({ month: 'short' }).format(d).toUpperCase(), 144, y + 50);
x.fillStyle = '#172235'; x.font = '800 44px ' + N; x.fillText(String(d.getDate()), 144, y + 96);
} else { x.fillStyle = '#c8553d'; x.font = '800 44px ' + N; x.fillText('★', 144, y + 86); }
x.textAlign = 'left';
x.fillStyle = '#fff'; x.font = '600 40px ' + F; x.fillText(fit(q.it.n, W - 140 - 170 - 30), 222, y + 60);
var sub = (q.pk && q.pk.date ? fmtDay(q.pk.date) + (q.pk.st ? ' · ' + fmtRange(q.pk.st, q.pk.en) : '') : '') + (q.it.f ? (q.pk && q.pk.date ? ' · ' : '') + tr('free') : '');
x.fillStyle = '#c9d2e6'; x.font = '600 28px ' + N; x.fillText(fit(sub, W - 140 - 170 - 30), 222, y + 104);
y += rowH;
});
x.textAlign = 'center';
if (s.length > show.length) { x.fillStyle = '#c9d2e6'; x.font = '700 30px ' + N; x.fillText('+ ' + (s.length - show.length), W / 2, y + 26); }
x.fillStyle = '#f2c14e'; x.font = '800 34px ' + N; x.fillText(fit(tr('pic_cta'), W - 100), W / 2, H - 60);
}
function out(withTrain) {
draw(withTrain);
try { cv.toBlob(function (b) { if (b) cb(b); else if (withTrain) out(false); else cb(null); }, 'image/png'); }
catch (e) { if (withTrain) out(false); else cb(null); }
}
var started = false; function go() { if (started) return; started = true; out(true); }
var pending = 2; function one() { if (--pending <= 0) go(); }
setTimeout(go, 1800);
try {
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('600 100px Fraunces'), document.fonts.load('700 36px Nunito'), document.fonts.load('800 34px Nunito')]).then(one, one); else one();
} catch (e) { one(); }
try {
var a = art(), lib = root.querySelector(':scope > svg');
if (!a.engine || !lib) one();
else {
var defs = lib.innerHTML, seen = {}, extra = '';
(defs.match(/href="#[^"]+"/g) || []).forEach(function (m) { var id = m.slice(7, -1); if (seen[id] || /^rpl-a-/.test(id)) return; seen[id] = 1; var e2 = document.getElementById(id); if (e2) extra += e2.outerHTML; });
var nc = a.cars.length ? Math.max(1, Math.min(count(), 3)) : 0, w = nc * 50 + 68, uses = '';
for (var i = nc; i >= 1; i--) uses += '<use href="#rpl-a-c' + ((i - 1) % a.cars.length) + '" transform="translate(' + (-i * 50) + ' 0)"/>';
var svg = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="' + (-(nc * 50) - 27) + ' -62 ' + w + ' 72" width="' + (w * 3) + '" height="216">' + defs + (extra ? '<defs>' + extra + '</defs>' : '') + uses + '<use href="#rpl-a-eng"/></svg>';
var im = new Image(); im.onload = function () { trainImg = im; one(); }; im.onerror = function () { one(); };
im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
} catch (e) { one(); }
}
function sharePicture() {
var c = count(); track('plan_share', { plan_size: c, method: 'picture' });
planPicture(function (blob) {
if (!blob) return;
var file = null; try { file = new File([blob], 'our-christmas.png', { type: 'image/png' }); } catch (e) { }
if (file && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], text: shareTxt(c) + ' ' + shareUrl('picture') }).catch(function () { }); return; }
var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'our-christmas.png'; document.body.appendChild(a); a.click();
setTimeout(function () { try { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); } catch (e) { } }, 4000);
toast(tr('pic_saved'));
});
}
function shareHtml() {
var c = count(), txt = shareTxt(c), e = encodeURIComponent, items = [];
if (LANG === 'ja') items.push(['line', 'LINE', 'https://social-plugins.line.me/lineit/share?url=' + e(shareUrl('line'))]);
else items.push(['whatsapp', 'WhatsApp', 'https://wa.me/?text=' + e(txt + ' ' + shareUrl('whatsapp'))]);
items.push(['facebook', 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + e(shareUrl('facebook'))]);
items.push(['x', 'X', 'https://twitter.com/intent/tweet?text=' + e(txt) + '&url=' + e(shareUrl('x'))]);
items.push(['email', tr('share_email'), 'mailto:?subject=' + e(tr('share_title')) + '&body=' + e(txt + '\n\n' + shareUrl('email'))]);
if (TOUCH) items.push(['sms', tr('share_sms'), 'sms:?&body=' + e(txt + ' ' + shareUrl('sms'))]);
var h = '<div class="rpl-share" id="rpl-share" hidden><p class="rpl-share__h">' + T('share_h') + '</p>' + giftShareToggle() + '<div class="rpl-share__g">';
if (document.createElement('canvas').getContext) h += '<button type="button" class="rpl-sh rpl-sh--pic" data-sh="picture"><svg viewBox="0 0 24 24" fill="none" stroke="#f2c14e" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4.500" width="18" height="15" rx="3"/><circle cx="8.500" cy="10" r="1.800"/><path d="M4 17l5-4.500 4 3.500 3-2.500 4 3.500"/></svg><span>' + T('pic_btn') + '</span></button>';
items.forEach(function (it) { h += '<a class="rpl-sh" data-sh="' + it[0] + '" href="' + esc(it[2]) + '"' + (/^http/.test(it[2]) ? ' target="_blank" rel="noopener"' : '') + '>' + SHI[it[0]] + '<span>' + esc(it[1]) + '</span></a>'; });
h += '<button type="button" class="rpl-sh" data-sh="copy">' + SHI.copy + '<span>' + T('copy_link') + '</span></button>';
if (navigator.share) h += '<button type="button" class="rpl-sh" data-sh="native">' + SHI.more + '<span>' + T('share_more') + '</span></button>';
return h + '</div></div>';
}
function shareVia(m) {
if (m === 'picture') return sharePicture();
var c = count(); track('plan_share', { plan_size: c, method: m });
if (m === 'copy') copy(shareUrl('copy'), tr('link_copied_paste'));
else if (m === 'native') navigator.share({ title: tr('share_title'), text: shareTxt(c), url: shareUrl('share_sheet') }).catch(function () { });
}
function sharePlan() {
var p = sheet.querySelector('#rpl-share'), b = sheet.querySelector('[data-share]');
if (!p) return shareVia(navigator.share ? 'native' : 'copy');
p.hidden = !p.hidden; if (b) b.setAttribute('aria-expanded', p.hidden ? 'false' : 'true');
if (!p.hidden) { track('plan_share_open', { plan_size: count() }); var f1 = p.querySelector('a,button'); if (f1) f1.focus(); }
}
function postLead(email, source, weekly) {
var b = null, gd = document.querySelector('[data-ke-country]'), lang = (gd && gd.getAttribute('data-ke-lang')) || (document.documentElement.lang || 'en').slice(0, 2),
country = (gd && gd.getAttribute('data-ke-country')) || 'US', url = shareUrl('saved_plan').replace(location.origin, SITE);
try { b = window.__keGeo ? window.__keGeo.payload({ email: email, city: cityName || '', lang: lang, country: country, state: gd ? gd.getAttribute('data-ke-state') : '', source: 'christmas plan', list: 'christmas-events-for-kids-guide', event: url, friend: false }) : null; } catch (x) { b = null; }
if (!b || !b.set) {
b = new URLSearchParams(); b.set('email', email); b.set('city', cityName || ''); b.set('lang', lang); b.set('country', country);
b.set('page', location.pathname); b.set('page_url', location.href.split('#')[0]); b.set('subscribe', 'rally-blog'); b.set('source', 'christmas plan');
b.set('list', 'christmas-events-for-kids-guide'); b.set('event_link', url); b.set('submitted_at', new Date().toISOString());
}
b.set('gate_version', 'plan-1'); b.set('page_type', 'plan'); b.set('lead_source', source);
b.set('newsletter', 'yes'); b.set('consent', optIn() ? 'checkbox' : 'save_notice');
b.set('city_guide_url', SITE + (cityHref || location.pathname).replace(/\/+$/, ''));
if (LOCAL) { b.set('page_url', SITE + location.pathname.replace(/\/+$/, '')); b.set('event_link', url); b.set('page', location.pathname.replace(/\/+$/, '')); }
b.set('plan_url', url); b.set('plan_count', String(count()));
b.set('plan_events', sorted().map(function (x) { return x.it.n + (x.pk && x.pk.date ? ' (' + fmtDay(x.pk.date) + ')' : ''); }).join('; '));
window.RallyPlan.lastPayload = b.toString();
if (!LIVE) return;
try { fetch(HOOK, { method: 'POST', mode: 'no-cors', body: b, keepalive: true }); } catch (x) { }
}
function onSaveSubmit(e) {
if (!e.target.closest('form[data-save]')) return;
e.preventDefault();
var em = sheet.querySelector('#rpl-em'), v = (em.value || '').trim();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { em.setAttribute('aria-invalid', 'true'); em.focus(); toast(tr('check_email')); return; }
var box = sheet.querySelector('#rpl-nl'), weekly = true;
if (box && !box.checked) return;   // Europe: no tick, no email, nothing sent
postLead(v, 'plan_save', true); plan.nl = 1;
plan.email = v; plan.saved = 1; plan.sig = planSig(); save();
if (LIVE && weekly) { try { localStorage.setItem('ke-unlocked-v1', 'email'); document.cookie = 'ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax'; } catch (x) { } }   // same flag the site gate sets, so links open without a second ask
track('plan_save', { plan_size: count(), weekly: weekly ? 1 : 0 });
if (weekly) { track('plan_subscribe', { source: 'plan_save', plan_size: count() }); track('generate_lead', { lead_source: 'plan_save', value: 1, currency: 'USD' }); }
mode = 'saved'; renderSheet(); bodyTop = 0; sheet.querySelector('.rpl-body').scrollTop = 0;
toast(tr('saved_toast'));
}
function parseCode(str) {
var want = [];
str.split(';').forEach(function (g) {
var p = g.split('|'); if (p.length < 2) return;
p[1].split(',').forEach(function (e) { var q = e.split('.'); if (q[0]) { try { want.push({ c: p[0], k: decodeURIComponent(q[0]), md: q[1] || '' }); } catch (x) { } } });
});
return want;
}
function resolve(want, cb) {
var found = {}, need = {};
cityList.forEach(function (d) { found[d.k] = d; });
want.forEach(function (w) { if (onPage[w.k]) found[w.k] = onPage[w.k]; else if (plan.items[w.k]) found[w.k] = plan.items[w.k]; else if (!found[w.k] && w.c && w.c !== 'x') need[w.c] = 1; });
var jobs = Object.keys(need).map(function (c) { return new Promise(function (res) { getCity(c, function (l) { l.forEach(function (d) { if (!found[d.k]) found[d.k] = d; }); res(); }); }); });
Promise.all(jobs).then(function () {
var list = [];
want.forEach(function (w) {
var d = found[w.k]; if (!d) return;
var it = { k: d.k, n: d.n, l: d.l, m: d.m, d: d.d, c: d.c || w.c, f: d.f, ty: d.ty, p: null, t: Date.now() };
if (w.md) options(it).forEach(function (o) { if (o.date.slice(5).replace('-', '') === w.md) it.p = o.date; });
list.push({ it: it, pk: chosen(it) });
});
cb(list);
});
}
function readHash() {
var code = planParam(); if (!code) return;
var want = parseCode(code), from = (location.search.match(/[?&]utm_source=([a-z_]+)/) || [])[1] || 'link';
try { history.replaceState(null, '', location.pathname + location.search.replace(/([?&])plan=[^&]*&?/, '$1').replace(/[?&]$/, '')); } catch (e) { }
if (!want.length) return;
resolve(want, function (list) {
if (!list.length) return;
var same = list.length === count() && list.every(function (x) { return plan.items[x.it.k]; });
if (same) { openSheet('plan', 'own_link'); return; }
list.sort(function (a, b) { return (a.pk && a.pk.date ? a.pk.date : 'z') < (b.pk && b.pk.date ? b.pk.date : 'z') ? -1 : 1; });
shared = list; openSheet('shared', from);
});
}
function restore() {
if (!plan._restore) return;
var code = plan._restore; delete plan._restore;
resolve(parseCode(code), function (list) {
list.forEach(function (x) { if (!plan.items[x.it.k]) plan.items[x.it.k] = x.it; });
save(); refresh(); track('plan_restore', { plan_size: count() });
});
}
function swipeInit(rvx) {
var arrived = false;
try { var cameIn = sessionStorage.getItem('rpl-in'); if (cameIn) { arrived = true; sessionStorage.removeItem('rpl-in'); if (!VT) rvx.classList.add('rpl-in'); setTimeout(function () { rvx.classList.remove('rpl-in'); }, 320); if (cameIn === 'a') setTimeout(function () { try { bump(); } catch (x) { } }, 260); } } catch (e) { }
try { var sc = sessionStorage.getItem('rpl-say'); if (sc) { sessionStorage.removeItem('rpl-say'); setTimeout(function () { say(sc); }, 450); } } catch (e) { }
if (!SWIPE) return;
var isTouch = 'ontouchstart' in window;
var sx = 0, sy = 0, dx = 0, on = 0, live = 0, busy = 0, vx = 0, px = 0, pt = 0, stampKey = '', warmed = {};
var stamp = document.createElement('div'); stamp.className = 'rpl-stamp'; stamp.setAttribute('aria-hidden', 'true'); root.appendChild(stamp);
rvx.style.touchAction = 'pan-y';
var warp = document.createElement('div'); warp.className = 'rpl-warp'; warp.setAttribute('aria-hidden', 'true'); root.appendChild(warp);
function showWarp(adding, nxt) {
var hd = document.getElementById('header'), top = hd ? Math.max(0, Math.round(hd.getBoundingClientRect().bottom)) : 0;
var v = (((adding ? plan.sr : plan.sl) || 0) % 2) ? 1 : 2;
warp.style.top = top + 'px';
warp.innerHTML = '<div class="rpl-warp__in"><div class="rpl-warp__t">' + trainSvg(Math.max(1, Math.min(count(), 3)), 72) + '</div><p class="rpl-warp__h">' + esc(tr((adding ? 'warp_add_' : 'warp_skip_') + v)) + '</p><p class="rpl-warp__n">' + esc(tr('warp_next', { name: nxt.d.n })) + '</p></div>';
warp.classList.add('is-on');
}
function reset(anim) { warp.classList.remove('is-on'); setTimeout(function () { document.documentElement.classList.remove('rpl-swiping'); }, anim ? 220 : 0); rvx.style.transition = anim ? 'transform .2s cubic-bezier(.2,.8,.2,1), opacity .2s linear' : 'none'; rvx.style.transform = ''; rvx.style.opacity = ''; stamp.style.opacity = 0; setTimeout(function () { rvx.style.transition = ''; rvx.style.willChange = ''; }, 220); }
function warmNext() {
try {
var nx = nextAfter(cur.k); if (!nx) return;
var u = itemUrl(nx.d); if (!u || warmed[u]) return; warmed[u] = 1;
if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
var sp = document.createElement('script'); sp.type = 'speculationrules'; sp.textContent = JSON.stringify({ prefetch: [{ source: 'list', urls: [u] }] }); document.head.appendChild(sp);
} else { var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; l.setAttribute('as', 'document'); document.head.appendChild(l); }
} catch (e) { }
}
if (canPrefetch()) whenIdle(warmNext, 1500);
function draw() {
rvx.style.transform = 'translate3d(' + Math.round(dx) + 'px,0,0)';
rvx.style.opacity = (1 - Math.min(.3, Math.abs(dx) / 900)).toFixed(2);
var addIt = dx > 0 && !plan.items[cur.k], key = addIt ? 'a' : dx < 0 ? 'l' : 'n';
if (key !== stampKey) { stampKey = key; stamp.textContent = addIt ? tr('stamp_add') : dx < 0 ? tr('stamp_skip') : tr('next_event'); stamp.classList.toggle('is-next', !addIt); }
stamp.style.opacity = Math.min(1, Math.abs(dx) / 90);
}
function go(nxt, added) { try { sessionStorage.setItem('rpl-in', added ? 'a' : '1'); } catch (e) { } location.href = itemUrl(nxt.d); }
function commit(dir) {
touch();
var nxt = nextAfter(cur.k), adding = dir === 'r' && !plan.items[cur.k];
track('plan_swipe', { dir: dir === 'r' ? 'right' : 'left', event_slug: cur.k, added: adding ? 1 : 0 });
if (!nxt && !adding) return reset(1);
busy = 1; rvx.style.transition = 'transform .2s cubic-bezier(.3,.6,.4,1), opacity .2s linear'; rvx.style.transform = 'translate3d(' + (dir === 'r' ? 105 : -105) + 'vw,0,0)'; rvx.style.opacity = '0';
setTimeout(function () { stamp.style.opacity = 0; }, 200);
var sayCode = '';
if (adding) { add(cur, 'swipe'); bump(); plan.sr = (plan.sr || 0) + 1; sayCode = 'a' + plan.sr; save(); }
else if (dir === 'l' && nxt) { plan.sl = (plan.sl || 0) + 1; sayCode = 's' + plan.sl; save(); }
if (nxt) { stamp.style.opacity = 0; showWarp(adding, nxt); }
if (sayCode && nxt) { toastEl.classList.remove('is-on'); try { sessionStorage.setItem('rpl-say', sayCode); } catch (e) { } }
else if (sayCode) setTimeout(function () { say(sayCode); }, 500);
if (nxt) { track('plan_next_click', { event_slug: nxt.d.k, from: cur.k, added: adding ? 1 : 0, source: 'swipe' }); setTimeout(function () { go(nxt, adding); }, adding ? 140 : 70); }
else setTimeout(function () { busy = 0; reset(1); }, 900);
}
var pid = -1, raf = 0;
function paint() { raf = 0; if (live) draw(); }
function end() {
if (!on) return; on = 0; if (!live) return; live = 0;
var far = Math.abs(dx) > Math.min(96, window.innerWidth * 0.25), flick = Math.abs(vx) > 0.45 && Math.abs(dx) > 28 && (vx > 0) === (dx > 0) && Date.now() - pt < 90;
if (far || flick) commit(dx > 0 ? 'r' : 'l'); else reset(1);
}
if (window.PointerEvent) {
rvx.addEventListener('pointerdown', function (e) {
on = 0; if (e.pointerType !== 'touch' || !e.isPrimary || busy || ov.classList.contains('is-on')) return;
var el = e.target;
if (e.clientX < 24 || e.clientX > window.innerWidth - 24) return;              // leave the browser's own back gesture alone
if (el.closest && el.closest('input,select,textarea,table,iframe,video,.rtt-gal,.rtt-lb,.rvg,[data-noswipe]')) return;
for (var p = el; p && p !== rvx; p = p.parentNode) if (p.scrollWidth > p.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(p).overflowX)) return;
sx = e.clientX; sy = e.clientY; dx = 0; on = 1; live = 0; pid = e.pointerId;
});
rvx.addEventListener('pointermove', function (e) {
if (!on || e.pointerId !== pid) return;
var dy = e.clientY - sy, nowM = Date.now(); dx = e.clientX - sx;
if (!live) {
if (Math.abs(dy) > 14 && Math.abs(dy) >= Math.abs(dx)) { on = 0; return; }
if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.6) { live = 1; try { rvx.setPointerCapture(pid); } catch (x) { } document.documentElement.classList.add('rpl-swiping'); rvx.style.transition = 'none'; rvx.style.willChange = 'transform, opacity'; sx = e.clientX; dx = 0; vx = 0; px = sx; pt = nowM; stampKey = ''; warmNext(); } else return;
}
if (nowM > pt) { vx = vx * 0.4 + ((e.clientX - px) / (nowM - pt)) * 0.6; px = e.clientX; pt = nowM; }
if (!raf) raf = requestAnimationFrame(paint);
});
rvx.addEventListener('pointerup', function (e) { if (e.pointerId === pid) end(); });
rvx.addEventListener('pointercancel', function (e) { if (e.pointerId !== pid) return; if (on && live) reset(1); on = 0; live = 0; });   // the browser took over (a vertical scroll)
}
var wsum = 0, wt = 0, wlock = arrived ? Date.now() + 1600 : 0, wlast = 0;
var FINE = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;   // trackpads and mice only: phones never get this listener
if (FINE) rvx.addEventListener('wheel', function (e) {
if (busy || e.ctrlKey || ov.classList.contains('is-on')) return;
if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.5) return;
for (var p = e.target; p && p !== rvx; p = p.parentNode) if (p.scrollWidth > p.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(p).overflowX)) return;
e.preventDefault();                                   // also stops the browser's own back and forward swipe
var nowT = Date.now(), gap = nowT - wlast; wlast = nowT;
if (nowT < wlock) { if (gap < 120) wlock = Math.max(wlock, nowT + 250); return; }   // still coasting from the last swipe
if (!wsum) { document.documentElement.classList.add('rpl-swiping'); rvx.style.transition = 'none'; stampKey = ''; warmNext(); }
wsum -= e.deltaX; dx = Math.max(-260, Math.min(260, wsum)); draw();
clearTimeout(wt);
if (Math.abs(wsum) > 140) { var dir = wsum > 0 ? 'r' : 'l'; wsum = 0; wlock = Date.now() + 1200; commit(dir); return; }
wt = setTimeout(function () { wsum = 0; reset(1); }, 170);
}, { passive: false });
document.addEventListener('keydown', function (e) {
if (busy || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || ov.classList.contains('is-on')) return;
if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
var ae = document.activeElement; if (ae && ae !== document.body && ae !== document.documentElement) return;   // never while focus is on a link, button or field
e.preventDefault(); dx = e.key === 'ArrowRight' ? 150 : -150;
document.documentElement.classList.add('rpl-swiping'); rvx.style.transition = 'transform .1s ease-out, opacity .1s linear'; draw();
var dir = e.key === 'ArrowRight' ? 'r' : 'l'; setTimeout(function () { commit(dir); }, 90);
});
window.addEventListener('pageshow', function (e) { if (e.persisted) { busy = 0; reset(0); } });
try {
if (!localStorage.getItem('rtt-plan-hint') && !(needsAction() && !plan.touched)) setTimeout(function () { if (!ov.classList.contains('is-on')) { if (!isTouch) toast(tr('swipe_desktop')); localStorage.setItem('rtt-plan-hint', '1'); } }, 1600);
} catch (e) { }
}
function crumbCity() {
var name = '';
[].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (sc) { if (!name) name = crumbText(sc.textContent); });
return name;
}
function syncCur() {
if (!cur) return;
cityList.forEach(function (x) {
if (x.k !== cur.k) return;
cur.d = x.d; cur.ty = x.ty; cur.f = x.f; if (!cur.l) cur.l = x.l; if (!cur.m) cur.m = x.m;
var it = plan.items[cur.k]; if (it && JSON.stringify(it.d) !== JSON.stringify(x.d)) { it.d = x.d; if (it.p && !options(it).some(function (o) { return o.date === it.p; })) it.p = null; save(); }
});
}
function init() {
var cards = document.querySelectorAll('section.rtt-pe-ride[data-cal]'), rvx = document.getElementById('rvx'), wk = document.querySelector('[data-wk-plan]');
var here = cityKeyOf(location.pathname), ldOk = !cards.length && !rvx && !wk && LD_PATHS.test(location.pathname);
var ldHas = ldOk && ldNodes(document).length > 0;
if (!cards.length && !rvx && !wk && !ldHas && !LIVE_PAGE && !count() && !plan._restore && !planParam() && !/[?&]going=/.test(location.search)) return;   // nothing to do on this page
build();
PAGE_TYPE = cards.length ? (here.charAt(0) === '/' ? 'guide' : 'city') : rvx ? 'event' : wk ? 'today' : ldHas ? (/train|zuege|treni/.test(here) ? 'train' : 'services') : 'other';
ADDABLE = !!(cards.length || rvx || wk || ldHas);
if (ADDABLE) { var er = function () { if (emptyReady) return; emptyReady = true; refresh(); }; setTimeout(er, 6000); window.addEventListener('scroll', function () { if (window.scrollY > 500) er(); }, { passive: true }); }
if (cards.length) {
var city = here;
[].forEach.call(cards, function (sec) {
var d = cardData(sec, city); if (!d) return; onPage[d.k] = d;
var book = sec.querySelector('.rtt-pe-ride__book');
if (MODE === 'page' && book && d.k.charAt(0) !== '~') {
sec.setAttribute('data-rpl-card', d.k);
var tag = document.createElement('button'); tag.type = 'button'; tag.className = 'rpl-on'; tag.hidden = true;
tag.innerHTML = ICON.check + '<span>' + T('on_my_plan') + '</span>'; tag.setAttribute('aria-label', tr('aria_on_plan', { name: d.n }));
tag.addEventListener('click', function () { openSheet('plan', 'card'); });
book.insertAdjacentElement('beforebegin', tag);
} else {
var b = addBtn(d);
if (book) book.insertAdjacentElement('afterend', b); else sec.appendChild(b);
var row = sec.querySelector(':scope > .ex-row');
if (row) { var q = addBtn(d, 'rpl-q'); sec.classList.add('has-rplq'); row.insertAdjacentElement('afterend', q); quick.push([q, row]); }
}
});
cityHref = cityUrl(city); cityName = crumbCity(); curCity = city; addVisited(city, cityName);
var nb = (plan.nb || []).slice();
[].forEach.call(document.querySelectorAll('.rtt-metro-up a[href*="/christmas-events/"]'), function (a) { var k = a.getAttribute('href').replace(/[#?].*$/, '').replace(/\/+$/, '').split('/').pop(); if (k && nb.indexOf(k) < 0) nb.unshift(k); });
if (nb.length !== (plan.nb || []).length) { plan.nb = nb.slice(0, 6); save(); }
cityList = Object.keys(onPage).map(function (k) { return onPage[k]; }); putCity(city, cityList, cityName); restore(); seed(); try { checkChanges(city, cityList); } catch (e) { }
try { introCard(); } catch (e) { }
} else if (rvx) {
var d = eventPageData(rvx);
if (d) {
onPage[d.k] = d; cur = d; markSeen(d.k);
if (plan.items[d.k]) { d.ty = plan.items[d.k].ty || ''; }
var b = addBtn(d, 'rpl-add--ev'), facts = rvx.querySelector('.rvx-list > .rvx-facts'), calw = rvx.querySelector('.rvx-calw');
if (facts) facts.insertAdjacentElement('afterend', b); else if (calw) calw.parentNode.insertBefore(b, calw); else { var top = rvx.querySelector('.rvx-list'); top && top.appendChild(b); }
var cr = rvx.querySelectorAll('.rvx-crumb a'), last = cr.length ? cr[cr.length - 1] : null;
if (last) { cityHref = last.getAttribute('href'); cityName = last.textContent.trim(); }
curCity = d.c; addVisited(d.c, cityName);
var nx = document.createElement('div'); nx.className = 'rpl-next rpl-nx'; nx.setAttribute('data-k', d.k);
nx.addEventListener('click', function (e) {
var a = e.target.closest('a'); if (!a) return;
if (a.hasAttribute('data-rpl-nextev')) track('plan_next_click', { event_slug: a.getAttribute('data-rpl-nextev'), from: d.k, added: plan.items[d.k] ? 1 : 0 });
else track('plan_back_to_city', { event_slug: d.k });
});
b.insertAdjacentElement('afterend', nx);
nx.addEventListener('change', function (e) { var sl = e.target.closest('select[data-k]'), it = sl && plan.items[sl.getAttribute('data-k')]; if (it) { it.p = sl.value || null; save(); refresh(); track('plan_change_day', { event_slug: it.k, source: 'event_page' }); } });
var skipK = {}, seenK = {};
[].forEach.call(cr, function (a) { skipK[a.getAttribute('href').replace(/\/+$/, '').split('/').pop()] = 1; });
[].forEach.call(rvx.querySelectorAll('a[href*="/christmas-events/"]'), function (a) {
if (/rpl-/.test(a.className)) return;
var k = a.getAttribute('href').replace(/[#?].*$/, '').replace(/\/+$/, '').split('/').pop(), nb = a.querySelector('b');
if (!k || !nb || skipK[k] || seenK[k] || k === d.k) return; seenK[k] = 1;
var sp = nb.nextElementSibling;
near.push({ k: k, n: nb.textContent.trim(), w: sp ? sp.textContent.trim() : '', c: d.c, f: 0 });
});
var loadCity = function () { getCity(d.c, function (l) { cityList = l; syncCur(); restore(); seed(); refresh(); }); };
if (d.c) {
if (plan._restore || cachedCity(d.c)) loadCity();                                  // already on the device: free
else {
pendingCity = loadCity;                                                           // otherwise wait for the first tap or swipe
if (canPrefetch()) whenIdle(function () { if (pendingCity) { var pc = pendingCity; pendingCity = null; pc(); } }, 2500);
}
}
swipeInit(rvx);
}
}
else if (ldHas) { try { ldInit(here); } catch (e) { } }
if (LIVE_PAGE) { try { liveHook(); } catch (e) { } }
document.addEventListener('click', function (e) { var t = e.target; if (t && t.closest && t.closest('#rpl, .rpl-add, .rpl-nx, .rpl-on')) touch(); }, true);
refresh(); readHash(); readGoing(); place(); setTimeout(greet, 1800);
window.addEventListener('scroll', placeSoon, { passive: true });
window.addEventListener('resize', placeSoon);
if (quick.length) { placeQuick(); setTimeout(placeQuick, 600); setTimeout(placeQuick, 2500); var qT = 0; window.addEventListener('resize', function () { clearTimeout(qT); qT = setTimeout(placeQuick, 150); }); }
[800, 2500, 6000].forEach(function (ms) { setTimeout(place, ms); });
document.addEventListener('click', function () { placeSoon(); setTimeout(place, 900); }, true);
window.addEventListener('storage', function (e) { if (e.key === KEY) { plan = load(); refresh(); } });
window.addEventListener('pageshow', function (e) { if (e.persisted) { plan = load(); refresh(); } });
window.addEventListener('hashchange', readHash);
}
window.RallyPlan = { v: 2, get: function () { return plan; }, open: function () { openSheet(count() ? 'plan' : 'how', 'api'); }, how: function () { openSheet('how', 'api'); }, addPage: function (u) { return addFromPage(u, 'api'); }, has: function (k) { return !!plan.items[k]; }, clear: function () { plan = { v: 1, items: {} }; save(); refresh(); }, link: function () { return shareUrl(); } };
var ARRIVED = false; try { ARRIVED = !!sessionStorage.getItem('rpl-in') || !!document.getElementById('rtt-vt-barph'); } catch (e) { }
var VT = !!(window.CSSViewTransitionRule && document.getElementById('rtt-vt'));   // the browser carries the header across pages itself
function start() { var run = function () { loadLang(function () { US_TIME = LANG === 'en'; init(); }); }; if (ARRIVED) run(); else whenIdle(run, 0, 1500); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
`;
