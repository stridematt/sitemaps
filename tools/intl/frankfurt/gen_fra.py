"""Frankfurt flagship sections in English and German (Dec 4, 2026).
usage: gen_fra.py   -> sections_en.json, sections_de.json"""
import json, html, re, datetime
esc = lambda s: html.escape(s, quote=False)
SVG = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
K = json.load(open('/home/claude/fra/keys.json'))
A = {  # short names -> event key
 'sky': 'ev-frankfurt-skyline-winterzauber', 'hg': 'ev-frankfurt-h-nsel-und-gretel', 'sach': 'ev-frankfurt-am-main-sachsenhaeuser-weihnachtsmarkt-am-goetheturm',
 'ice': 'ev-frankfurt-am-main-eislaufen-in-der-eissporthalle-frankfurt', 'hexe': 'ev-frankfurt-die-kleine-hexe', 'kids': 'ev-frankfurt-frankfurter-kinder-weihnachtsmarkt',
 'wm': 'ev-frankfurt-frankfurter-weihnachtsmarkt', 'wl': 'ev-frankfurt-winterlichter-2026-27', 'nik': 'ev-frankfurt-am-main-nikolaus-express-2026',
 'gcc': 'ev-frankfurt-am-main-great-christmas-circus-frankfurt', 'krip': 'ev-frankfurt-familienworkshop-krippenspiel', 'nikb': 'ev-frankfurt-nikolausbesuch-auf-der-b-hne',
 'lila': 'ev-frankfurt-weihnachtsm-rchen-2026-der-tag', 'wme': 'ev-frankfurt-am-main-weihnachtsmarkt-express-2026', 'zoo': 'ev-frankfurt-am-main-adventsbasteln-im-zoo-frankfurt',
 'berti': 'ev-frankfurt-weihnachtsmann-vergiss-mich-nicht', 'fwk': 'ev-frankfurt-am-main-familienweihnachtskonzert-2026', 'snow': 'ev-frankfurt-die-schneek-nigin-gastspiel-in',
 'fwc': 'ev-frankfurt-am-main-frankfurter-weihnachtscircus', 'adv': 'hm-advent', 'boat': 'boat', 'hafen': 'hafenbahn', 'carol': 'carol'}
PAGES = {'en': 'https://www.rallytakesthetrain.com/germany-events/frankfurt/best-christmas-activities', 'de': 'https://www.rallytakesthetrain.com/weihnachten-mit-kindern/frankfurt'}

def build(L):
    cid = lambda a: K[A[a]][L]
    slug = lambda a: K[A[a]][L + 's']
    card = lambda a, t: f'<a href="#{cid(a)}" data-card="">{esc(t)}</a>'
    evp = lambda a, t: f'<a href="/christmas-events/{slug(a)}">{esc(t)}</a>'
    def stop(t, title_html, p): return f'<li><span class="rtt-pl__t">{t}</span><div><b>{title_html}</b><p>{esc(p)}</p></div></li>'
    def tli(t, a, title, where, p): return f'<li><span class="rtt-pl__t">{t}</span><div><b><a href="#{cid(a)}">{esc(title)}</a></b><span class="rtt-tr__w">{esc(where)}</span><p>{esc(p)}</p></div></li>'
    def gli(a, label, span): return f'<li>{card(a, label)} <span>{esc(span)}</span></li>'
    def det(key, who, ti, lede, items, extra='', open_=False):
        return (f'<details class="rtt-pl__d" data-plan="{key}"{" open" if open_ else ""}><summary><span class="rtt-pl__who">{who}</span><span class="rtt-pl__ti">{ti}</span><span class="rtt-pl__go" aria-hidden="true"></span></summary>'
                f'<div class="rtt-pl__b"><p class="rtt-pl__lede">{lede}</p><ol class="rtt-pl__l">{"".join(items)}</ol>{extra}</div></details>')
    S = {}
    if L == 'en':
        S['lede'] = ('<p class="rtt-post__lede" data-own>Frankfurt has held a Christmas market since at least 1393, and it still fills the old town: about 250 stalls from Roßmarkt and Hauptwache down to the Römerberg, where a 27 meter tree stands in front of the city hall, and on to the river. '
                     f'For kids the best part is by the water: a {evp("kids", "children’s Christmas market")} on the Mainkai with a carousel, a Ferris wheel and a {evp("boat", "Christmas boat")} where storytellers and puppeteers play every afternoon, and an {evp("adv", "Advent calendar")} projected on the Historisches Museum that opens a new door each evening. '
                     f'Add a steam train on the {evp("hafen", "harbor railway")} under the skyscrapers, {evp("hg", "Hänsel und Gretel")} at the opera, two Christmas circuses and the {evp("wl", "Winter Lights")} in the Palmengarten, and a family can fill a whole week in the city. We checked every date on this page on the organizer’s own site, and every event on it is in Frankfurt.</p>')
        S['how'] = ('<section class="rtt-how rtt-how--own" data-own aria-labelledby="rtt-how-h"><ul class="rtt-how__who">'
                    f'<li><strong>With our kids:</strong> the {evp("kids", "children’s market on the Mainkai")} and a story on the {evp("boat", "Christmas boat")}, then {evp("nikb", "St. Nicholas on the Römerberg stage")} on December 6.</li>'
                    f'<li><strong>With the grandparents and cousins:</strong> a ride on the {evp("hafen", "Christmas steam train")} and the {evp("fwk", "family Christmas concert at the Alte Oper")}.</li>'
                    f'<li><strong>Just the two of us:</strong> the tower brass over the Römerberg at 6 pm on a Saturday and the {evp("wl", "Winter Lights")} in the Palmengarten after dark.</li></ul>'
                    '<h2 class="rtt-how__h" id="rtt-how-h">How we’d plan a Frankfurt Christmas with this guide</h2><ol class="rtt-how__steps">'
                    '<li class="rtt-how__f"><strong><a href="#find">Filter first</a></strong>. Free brings up the markets, the Advent calendar and St. Nicholas, Indoor saves a rainy afternoon, and This weekend keeps the list short.</li>'
                    '<li><strong>Every listing opens</strong> to its hours, cost, best ages and a map, with our own parent advice and a button that sends it to your calendar.</li>'
                    '<li><strong>Mind the dates.</strong> The big market closes on December 22, before Christmas, and Hesse’s school break only starts on December 23. For the holidays, look at the circuses, the Winter Lights and the ice rink, which run into January.</li></ol>'
                    '<p class="rtt-how__more">Most shows are in German. Markets, lights, trains and the ice rink need no German at all, and A Christmas Carol plays in English. Written by Matt and Kelsey Cecil, the husband and wife behind Rally Takes the Train, who lived in Luxembourg from 2023.</p></section>')
        S['days'] = ('<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h"><p class="rtt-plan__k">Plan your day</p><h2 id="rtt-days-h">Our perfect Christmas day in Frankfurt, three ways</h2>'
                     '<p class="rtt-plan__lede">St. Nicholas Day with our kids, a Sunday of steam and carols with the grandparents and cousins, and a Saturday evening for the two of us. The linked stops open their cards.</p>'
                     + det('kids', 'With the kids', 'Crafts at the zoo, a story on the boat and St. Nicholas', 'Sunday, December 6, St. Nicholas Day.', [
                         stop('10 am', card('zoo', 'Advent Crafts at Zoo Frankfurt'), 'Kids make presents in the Grzimek House while you have a cookie. Regular zoo admission.'),
                         stop('1 pm', card('boat', 'Fairy tales on the Christmas boat'), 'Angela Behrs tells stories on the boat at the Eiserner Steg. About 60 kids fit, so come early.'),
                         stop('2 pm', card('kids', 'Children’s Christmas Market'), 'Carousel, Ferris wheel and the gingerbread hut. Pick up the free finder wristband first.'),
                         stop('5:10 pm', card('nikb', 'St. Nicholas on the Römerberg stage'), 'A school choir sings and St. Nicholas comes by, in front of the big tree.')], open_=True)
                     + det('family', 'With the whole family', 'Steam under the skyline and a sing-along concert', 'Sunday, December 13.', [
                         stop('11 am', card('hafen', 'Christmas steam train on the harbor railway'), 'From the Eiserner Steg along the Main. Book the seats ahead.'),
                         stop('12:30 pm', card('wm', 'Frankfurt Christmas Market'), 'Lunch at the stalls on the Römerberg, and a box of Bethmännchen for later.'),
                         stop('4 pm', card('fwk', 'Family Christmas Concert at the Alte Oper'), 'Stories and carols to sing along. The ticket is also your tram ticket.'),
                         stop('6:05 pm', card('adv', 'Advent calendar door'), 'Fifteen minutes on foot to the river for the next door on the Historisches Museum.')])
                     + det('date', 'Just the two of us', 'Tower brass at dusk, then the gardens lit up', 'Saturday, December 12.', [
                         stop('5 pm', card('wm', 'Frankfurt Christmas Market'), 'Mulled wine on the Römerberg before the crowd gets thick.'),
                         stop('6 pm', card('nikb', 'Tower brass over the Römerberg'), 'On Wednesdays and Saturdays the brass players play from the Alte Nikolaikirche balcony.'),
                         stop('7:15 pm', card('wl', 'Winter Lights at the Palmengarten'), 'U-Bahn to Westend. Book an entry slot; you can stay until 9 pm.')])
                     + '</section>')
        S['trains'] = ('<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h"><p class="rtt-plan__k">Christmas trains</p><h2 id="rtt-trains-h">Christmas trains in Frankfurt</h2>'
                       '<p class="rtt-plan__lede">Frankfurt has no Polar Express style train, but its volunteers run three kinds of Christmas rides on old rails: historic trams to St. Nicholas, decorated trams between the markets, and a steam train on the harbor line along the Main.</p>'
                       '<details class="rtt-pl__d" data-tr="near" open><summary><span class="rtt-pl__who">In the city</span><span class="rtt-pl__ti">Historic trams and a harbor steam train</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">All three leave from inside Frankfurt.</p><ol class="rtt-pl__l rtt-tr__l">'
                       + tli('Dec 5', 'nik', 'St. Nicholas Express', 'Historic trams to Niederrad', 'Eight rides on three lines to Haardtwaldplatz, where St. Nicholas waits. Book at nikoex.de.')
                       + tli('Dec 6 and 13', 'wme', 'Christmas Market Express', 'Historic trams and buses', 'Decorated old trams and buses between the city’s markets. Any RMV ticket works.')
                       + tli('Dec 12 and 13', 'hafen', 'Christmas steam train on the harbor railway', 'From the Eiserner Steg', 'Steam and diesel engines along the Main under the skyscrapers, from €10.')
                       + '</ol></div></details></section>')
        S['break'] = ('<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h"><p class="rtt-plan__k">Christmas break</p><h2 id="rtt-break-h">Things to do in Frankfurt with kids over the Christmas break</h2>'
                      '<p class="rtt-plan__lede">Hesse’s school break runs from Wednesday, December 23, 2026 to Tuesday, January 12, 2027, but the big Christmas market and the children’s market close on Tuesday, December 22. Go to the market in Advent, and save these for the holidays.</p><div class="rtt-plan__cols">'
                      '<div class="rtt-plan__g rtt-plan__g--day"><h3>December 23 to 27</h3><ul>'
                      + gli('gcc', 'Great Christmas Circus', 'a single 2 pm show on Christmas Eve, daily shows from December 25.')
                      + gli('fwc', 'Frankfurt Christmas Circus', 'from December 17 through the holidays.')
                      + gli('hg', 'Hänsel und Gretel at the opera', 'December 26 at 6 pm.')
                      + '</ul></div><div class="rtt-plan__g rtt-plan__g--day"><h3>December 28 to January 10</h3><ul>'
                      + gli('wl', 'Winter Lights at the Palmengarten', 'every evening to January 10, except December 31.')
                      + gli('ice', 'Public skating at the Eissporthalle', 'daily, from 2 pm on New Year’s Day, closed December 31.')
                      + gli('gcc', 'Great Christmas Circus', 'last show January 3.')
                      + '</ul></div></div></section>')
        S['calm'] = ('<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h"><p class="rtt-plan__k">Sensory-friendly</p><h2 id="rtt-calm-h">Sensory-friendly and calmer Christmas events in Frankfurt</h2>'
                     '<p class="rtt-plan__lede">We did not find a dedicated sensory-friendly Santa in Frankfurt this year. What the city does have is short plays for little ones, morning crafts and quieter corners away from the Römerberg crowd.</p><div class="rtt-plan__cols">'
                     '<div class="rtt-plan__g"><h3>Short and gentle</h3><ul>'
                     + gli('lila', 'The Day Christmas Was Forgotten', 'about 45 minutes, from age 3, kids sit up front together.')
                     + gli('berti', 'Don’t Forget Me, Santa', 'a bear story for ages 3 and up on December 13.')
                     + gli('snow', 'The Snow Queen, 2:30 pm shows', 'afternoon shows with an interval.')
                     + '</ul></div><div class="rtt-plan__g"><h3>Quieter places</h3><ul>'
                     + gli('zoo', 'Advent Crafts at the zoo', 'come at 10 am, before it fills up.')
                     + gli('sach', 'Sachsenhausen market at the Goethe Tower', 'a forest-edge market, calm on weekday evenings.')
                     + gli('wl', 'Winter Lights, first entry slot', 'paths are wide and you set your own pace.')
                     + '</ul></div></div></section>')
        hist = ('<section class="h rtt-hist"><p class="rtt-hist__k">A little Christmas history</p><h2>The story of Christmas in Frankfurt</h2>'
                '<p class="rtt-hist__lede">Frankfurt has one of the oldest Christmas markets in Germany and gave the world one of its most famous Christmas presents. Here are the dates behind what your family will see.</p>'
                '<details class="rtt-hist__d" data-open-ad><summary>' + ''.join(f'<span class="rtt-hist__y0">{y}</span>' for y in ['1393', '1774', '1838', '1844', '2026'])
                + f'<span class="rtt-hist__go"><span class="rtt-hist__more"></span>{SVG}</span></summary><div class="rtt-hist__body">'
                '<h3 data-y="1393">The first market</h3><p>The Frankfurt Christmas market is first recorded in 1393, which makes it one of the oldest in Germany. Families once bought their children’s presents here, made by Frankfurt craftsmen.</p>'
                '<h3 data-y="1774">Goethe’s Christmas tree</h3><p>Frankfurt’s most famous son, Johann Wolfgang von Goethe, was one of the first writers to describe a decorated Christmas tree, in The Sorrows of Young Werther in 1774. The lit tree only became a common German custom near the end of the 1800s.</p>'
                '<h3 data-y="1838">Bethmännchen</h3><p data-ad-after>The marzipan cookies with almond halves on the side are named for the Bethmann banking family. The legend says a Paris pastry chef made them for the house in 1838 with four almonds, one for each son, and that one almond was dropped when a son died. Historians doubt the date, but the cookie is Frankfurt’s Christmas treat.</p>'
                f'<ul class="rtt-hist__cards"><li>{evp("wm", "Frankfurt Christmas Market")}: where to buy Bethmännchen and Brenten.</li></ul>'
                '<h3 data-y="1844">Struwwelpeter, a Christmas present</h3><p>In December 1844 the Frankfurt doctor Heinrich Hoffmann could not find a picture book he liked for his three-year-old son Carl, so he drew and wrote one himself. Struwwelpeter became one of the best-known children’s books in the world, and the Struwwelpeter Museum in the new old town tells its story.</p>'
                '<h3 data-y="2026">A tree called Nikolaus</h3><p>This year’s tree on the Römerberg is a 27 meter spruce from the Pinzgau in Austria, named Nikolaus, and the market has about 250 stalls from Roßmarkt to the Main.</p>'
                '<h3 data-y="Today">Traditions today</h3><ul class="rtt-hist__cards">'
                '<li><b>St. Nicholas Day:</b> on the night of December 5, kids put a clean boot outside the door and find it filled with sweets on the morning of December 6.</li>'
                '<li><b>The Christkind:</b> in most of Hesse the presents come on the evening of December 24, often after church, not on Christmas morning.</li>'
                '<li><b>Quetschemännchen:</b> little figures made from dried plums and nuts, sold at the market as good luck charms.</li>'
                '<li><b>Hot apple wine:</b> Frankfurt’s own warm drink at the market, next to the mulled wine and the kids’ punch.</li></ul>'
                '<h3 data-y="For kids">A fact for kids</h3><p>Count the almonds on a Bethmännchen. Today there are three, and the story says there used to be four.</p></div></details>')
        QA = [
         ('Is Frankfurt worth visiting at Christmas with kids?', 'Yes. The Christmas market on the Römerberg is one of the oldest in Germany and free to walk, the children’s market on the river has a carousel, a Ferris wheel and stories on a boat, and there are Christmas trains, two circuses, an opera and lights in the Palmengarten.'),
         ('When is the Frankfurt Christmas market in 2026?', 'From Monday, November 23 to Tuesday, December 22, 2026, Monday to Saturday 10 am to 9 pm and Sunday 11 am to 9 pm, across Roßmarkt, Hauptwache, Paulsplatz, Friedrich-Stoltze-Platz, the Römerberg and the Mainkai.'),
         ('Is the Frankfurt Christmas market open on Christmas Eve?', 'No. It closes on December 22. Over Christmas, families go to the circuses, the Winter Lights in the Palmengarten and the ice rink instead.'),
         ('Where is the children’s Christmas market in Frankfurt?', 'On the Mainkai, east of the Eiserner Steg footbridge, a few minutes from the Römerberg. It has a carousel, a Ferris wheel, a craft room, a gingerbread hut and a Christmas boat with stories and shows.'),
         ('Where can kids meet St. Nicholas in Frankfurt?', 'On the Römerberg stage on Sunday, December 6 at 5:10 pm, and on the St. Nicholas Express historic trams on Saturday, December 5.'),
         ('Is there ice skating in Frankfurt at Christmas?', 'Yes. The Eissporthalle has public skating daily from 9 am to 10:30 pm, closed December 9, 24 and 31. The Skyline Plaza roof has ice stock lanes you can book by the hour.'),
         ('What are Bethmännchen?', 'Frankfurt’s marzipan Christmas cookies with three almond halves on the side, sold at the market and in bakeries in December.'),
         ('Are there Christmas shows in English in Frankfurt?', 'A Christmas Carol plays in English at the Kulturhaus Frankfurt until December 6. Most other shows are in German, while markets, trains and lights need no German.'),
         ('When are the Christmas school holidays in Hesse in 2026?', 'From Wednesday, December 23, 2026 to Tuesday, January 12, 2027.'),
         ('What can families do in Frankfurt between Christmas and New Year?', 'The Great Christmas Circus and the Frankfurt Christmas Circus run to January 3, the Winter Lights to January 10 except New Year’s Eve, and the Eissporthalle is open every day except December 31.'),
         ('How do you get around the Christmas market with a stroller?', 'Come on a weekday morning, start at the children’s market on the Mainkai and use the U-Bahn to Dom/Römer. Weekend evenings on the Römerberg are very crowded.'),
         ('Who was Struwwelpeter?', 'The wild-haired boy of the picture book a Frankfurt doctor, Heinrich Hoffmann, made for his son as a Christmas present in 1844. There is a museum about him in Frankfurt’s old town.'),
        ]
        SRC = [
         ('https://www.visitfrankfurt.travel/en/experience/festival-and-events/frankfurt-christmas-market', 'Frankfurt Christmas Market 2026', 'visitfrankfurt'),
         ('https://frankfurt.de/english/discover-and-experience/christmas-special/traditional-frankfurt-christmas-treats', 'Traditional Frankfurt Christmas Treats', 'frankfurt.de'),
         ('https://frankfurt.de/english/museums-and-theatres/museums/museums-at-a-glance/struwwelpeter-museum', 'Struwwelpeter Museum', 'frankfurt.de'),
         ('https://frankfurt.de/-/media/frankfurtde/service-und-rathaus/daten-informationen-wissen/pdf/pdf-fsa/2021/fsa_2021_18_weihnachten.ashx', 'Frankfurt und sein Weihnachtsbaum', 'Frankfurter Statistik aktuell'),
         ('https://www.hessenschau.de/freizeit/ferien-in-hessen-wann-sind-2026-herbstferien-und-weihnachtsferien--v16,schulferien-ferientermine-hessen-2026-100.html', 'Schulferien in Hessen 2026', 'hessenschau.de'),
         ('https://en.wikipedia.org/wiki/Bethm%C3%A4nnchen', 'Bethmännchen', 'Wikipedia'),
        ]
        faq_h = 'Questions about Christmas in Frankfurt'; looking = 'Looking for an answer?'; qn = 'questions'; src_h = 'Sources'
        names = {'kids': 'A Frankfurt Christmas day with kids', 'family': 'A Frankfurt Christmas day with the whole family', 'date': 'A Frankfurt Christmas evening for two',
                 'break': 'Things to do in Frankfurt with kids over the Christmas break', 'calm': 'Sensory-friendly and calmer Christmas events in Frankfurt', 'trains': 'Christmas trains in Frankfurt'}
        who = {'kids': 'Families with young children', 'family': 'Multigenerational families', 'date': 'Couples'}
    else:
        S['lede'] = ('<p class="rtt-post__lede" data-own>Frankfurt feiert seinen Weihnachtsmarkt seit mindestens 1393, und er füllt bis heute die Altstadt: rund 250 Stände vom Roßmarkt über die Hauptwache bis zum Römerberg, wo vor dem Rathaus ein 27 Meter hoher Baum steht, und weiter bis an den Main. '
                     f'Für Kinder ist der schönste Teil am Wasser: der {evp("kids", "Kinder-Weihnachtsmarkt")} am Mainkai mit Karussell, Riesenrad und dem {evp("boat", "Weihnachtsschiff")}, auf dem jeden Nachmittag erzählt und gespielt wird, dazu ein {evp("adv", "Adventskalender")} an der Fassade des Historischen Museums, der jeden Abend ein neues Türchen öffnet. '
                     f'Dazu eine Dampflok auf der {evp("hafen", "Hafenbahn")} unter den Hochhäusern, {evp("hg", "Hänsel und Gretel")} in der Oper, zwei Weihnachtszirkusse und die {evp("wl", "Winterlichter")} im Palmengarten: Damit füllt eine Familie die ganze Adventszeit in der Stadt. Wir haben jeden Termin auf der Seite des Veranstalters geprüft, und alles auf dieser Seite findet in Frankfurt statt.</p>')
        S['how'] = ('<section class="rtt-how rtt-how--own" data-own aria-labelledby="rtt-how-h"><ul class="rtt-how__who">'
                    f'<li><strong>Mit unseren Kindern:</strong> der {evp("kids", "Kinder-Weihnachtsmarkt am Mainkai")} und ein Märchen auf dem {evp("boat", "Weihnachtsschiff")}, am 6. Dezember dann der {evp("nikb", "Nikolaus auf der Römerberg-Bühne")}.</li>'
                    f'<li><strong>Mit Oma, Opa und den Cousins:</strong> eine Fahrt mit dem {evp("hafen", "Dampfzug auf der Hafenbahn")} und das {evp("fwk", "Familienweihnachtskonzert in der Alten Oper")}.</li>'
                    f'<li><strong>Zu zweit:</strong> samstags um 18 Uhr die Turmbläser über dem Römerberg und danach die {evp("wl", "Winterlichter")} im Palmengarten.</li></ul>'
                    '<h2 class="rtt-how__h" id="rtt-how-h">So planen wir Weihnachten in Frankfurt mit diesem Ratgeber</h2><ol class="rtt-how__steps">'
                    '<li class="rtt-how__f"><strong><a href="#find">Erst filtern</a></strong>. „Kostenlos“ zeigt die Märkte, den Adventskalender und den Nikolaus, „Drinnen“ rettet einen Regentag, und „Dieses Wochenende“ hält die Liste kurz.</li>'
                    '<li><strong>Jeder Eintrag öffnet sich</strong> mit Zeiten, Preis, passendem Alter und Karte, dazu unser Tipp für Eltern und ein Knopf für den Kalender.</li>'
                    '<li><strong>Auf die Daten achten.</strong> Der große Weihnachtsmarkt schließt am 22. Dezember, die hessischen Weihnachtsferien beginnen erst am 23. Dezember. Für die Ferien bleiben die Zirkusse, die Winterlichter und die Eissporthalle, die bis in den Januar laufen.</li></ol>'
                    '<p class="rtt-how__more">Geschrieben von Matt und Kelsey Cecil, dem Ehepaar hinter Rally Takes the Train, die ab 2023 in Luxemburg gelebt haben.</p></section>')
        S['days'] = ('<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h"><p class="rtt-plan__k">Euer Tag</p><h2 id="rtt-days-h">Unser perfekter Weihnachtstag in Frankfurt, dreimal anders</h2>'
                     '<p class="rtt-plan__lede">Der Nikolaustag mit unseren Kindern, ein Sonntag mit Dampflok und Weihnachtsliedern mit der ganzen Familie und ein Samstagabend zu zweit. Die verlinkten Stationen öffnen ihre Karte.</p>'
                     + det('kids', 'Mit Kindern', 'Basteln im Zoo, Märchen auf dem Schiff und der Nikolaus', 'Sonntag, 6. Dezember, Nikolaustag.', [
                         stop('10 Uhr', card('zoo', 'Adventsbasteln im Zoo Frankfurt'), 'Die Kinder basteln Geschenke im Grzimekhaus, die Eltern gönnen sich Plätzchen. Regulärer Zoo-Eintritt.'),
                         stop('13 Uhr', card('boat', 'Märchen auf dem Weihnachtsschiff'), 'Angela Behrs erzählt auf dem Schiff am Eisernen Steg. Es passen etwa 60 Kinder hinein, also früh kommen.'),
                         stop('14 Uhr', card('kids', 'Kinder-Weihnachtsmarkt'), 'Karussell, Riesenrad und Lebkuchenhütte. Zuerst das kostenlose Kinder-Finder-Armband holen.'),
                         stop('17:10 Uhr', card('nikb', 'Nikolaus auf der Römerberg-Bühne'), 'Ein Schulchor singt, und der Nikolaus kommt vorbei, vor dem großen Baum.')], open_=True)
                     + det('family', 'Mit der ganzen Familie', 'Dampf vor der Skyline und ein Konzert zum Mitsingen', 'Sonntag, 13. Dezember.', [
                         stop('11 Uhr', card('hafen', 'Weihnachten auf der Hafenbahn'), 'Ab dem Eisernen Steg am Main entlang. Plätze vorher buchen.'),
                         stop('12:30 Uhr', card('wm', 'Frankfurter Weihnachtsmarkt'), 'Mittagessen an den Buden auf dem Römerberg und eine Tüte Bethmännchen für später.'),
                         stop('16 Uhr', card('fwk', 'Familienweihnachtskonzert in der Alten Oper'), 'Geschichten und Lieder zum Mitsingen. Die Karte gilt auch als RMV-Fahrschein.'),
                         stop('18:05 Uhr', card('adv', 'Türchen im Adventskalender'), 'Eine Viertelstunde zu Fuß an den Main zum nächsten Türchen am Historischen Museum.')])
                     + det('date', 'Zu zweit', 'Turmbläser in der Dämmerung, dann der Garten im Licht', 'Samstag, 12. Dezember.', [
                         stop('17 Uhr', card('wm', 'Frankfurter Weihnachtsmarkt'), 'Ein Glühwein auf dem Römerberg, bevor es voll wird.'),
                         stop('18 Uhr', card('nikb', 'Turmbläser über dem Römerberg'), 'Mittwochs und samstags spielen die Turmbläser vom Altan der Alten Nikolaikirche.'),
                         stop('19:15 Uhr', card('wl', 'Winterlichter im Palmengarten'), 'Mit der U-Bahn ins Westend. Ein Zeitfenster buchen, bleiben könnt ihr bis 21 Uhr.')])
                     + '</section>')
        S['trains'] = ('<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h"><p class="rtt-plan__k">Weihnachtszüge</p><h2 id="rtt-trains-h">Weihnachtliche Bahnfahrten in Frankfurt</h2>'
                       '<p class="rtt-plan__lede">Ehrenamtliche fahren in Frankfurt dreimal weihnachtlich auf alten Schienen: mit historischen Straßenbahnen zum Nikolaus, mit geschmückten Bahnen zwischen den Märkten und mit der Dampflok auf der Hafenbahn am Main.</p>'
                       '<details class="rtt-pl__d" data-tr="near" open><summary><span class="rtt-pl__who">In der Stadt</span><span class="rtt-pl__ti">Historische Straßenbahnen und die Hafenbahn</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Alle drei fahren in Frankfurt ab.</p><ol class="rtt-pl__l rtt-tr__l">'
                       + tli('5. Dez.', 'nik', 'Nikolaus-Express', 'Historische Straßenbahnen nach Niederrad', 'Acht Fahrten auf drei Linien zum Haardtwaldplatz, wo der Nikolaus wartet. Buchung unter nikoex.de.')
                       + tli('6. und 13. Dez.', 'wme', 'Weihnachtsmarkt-Express', 'Historische Straßenbahnen und Omnibusse', 'Geschmückte alte Bahnen und Busse zwischen den Märkten. Ein RMV-Fahrschein reicht.')
                       + tli('12. und 13. Dez.', 'hafen', 'Weihnachten auf der Hafenbahn', 'Ab dem Eisernen Steg', 'Dampf- und Dieselloks am Main unter den Hochhäusern, ab 10 Euro.')
                       + '</ol></div></details></section>')
        S['break'] = ('<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h"><p class="rtt-plan__k">Weihnachtsferien</p><h2 id="rtt-break-h">Was tun in den Weihnachtsferien in Frankfurt mit Kindern?</h2>'
                      '<p class="rtt-plan__lede">Die hessischen Weihnachtsferien dauern von Mittwoch, 23. Dezember 2026, bis Dienstag, 12. Januar 2027. Der Weihnachtsmarkt und der Kinder-Weihnachtsmarkt schließen aber schon am Dienstag, 22. Dezember. Also: Markt im Advent, und das hier für die Ferien.</p><div class="rtt-plan__cols">'
                      '<div class="rtt-plan__g rtt-plan__g--day"><h3>23. bis 27. Dezember</h3><ul>'
                      + gli('gcc', 'Great Christmas Circus', 'an Heiligabend eine Vorstellung um 14 Uhr, ab dem 25. Dezember täglich.')
                      + gli('fwc', 'Frankfurter Weihnachtscircus', 'seit dem 17. Dezember, durch die Ferien.')
                      + gli('hg', 'Hänsel und Gretel in der Oper', 'am 26. Dezember um 18 Uhr.')
                      + '</ul></div><div class="rtt-plan__g rtt-plan__g--day"><h3>28. Dezember bis 10. Januar</h3><ul>'
                      + gli('wl', 'Winterlichter im Palmengarten', 'jeden Abend bis 10. Januar, außer an Silvester.')
                      + gli('ice', 'Eislaufen in der Eissporthalle', 'täglich, an Neujahr ab 14 Uhr, an Silvester geschlossen.')
                      + gli('gcc', 'Great Christmas Circus', 'letzte Vorstellung am 3. Januar.')
                      + '</ul></div></div></section>')
        S['calm'] = ('<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h"><p class="rtt-plan__k">Reizarm</p><h2 id="rtt-calm-h">Ruhige und reizarme Weihnachtsangebote in Frankfurt</h2>'
                     '<p class="rtt-plan__lede">Einen eigenen reizarmen Nikolaus haben wir in Frankfurt dieses Jahr nicht gefunden. Es gibt aber kurze Stücke für die Kleinsten, Basteln am Vormittag und ruhigere Ecken abseits des Römerbergs.</p><div class="rtt-plan__cols">'
                     '<div class="rtt-plan__g"><h3>Kurz und sanft</h3><ul>'
                     + gli('lila', 'Der Tag, an dem Weihnachten vergessen wurde', 'etwa 45 Minuten, ab 3 Jahren, die Kinder sitzen zusammen vorn.')
                     + gli('berti', 'Weihnachtsmann vergiss mich nicht', 'eine Bärengeschichte ab 3 Jahren am 13. Dezember.')
                     + gli('snow', 'Die Schneekönigin, um 14:30 Uhr', 'Nachmittagsvorstellungen mit Pause.')
                     + '</ul></div><div class="rtt-plan__g"><h3>Ruhigere Orte</h3><ul>'
                     + gli('zoo', 'Adventsbasteln im Zoo', 'um 10 Uhr kommen, bevor es voll wird.')
                     + gli('sach', 'Sachsenhäuser Weihnachtsmarkt am Goetheturm', 'am Waldrand, an Werktagabenden ruhig.')
                     + gli('wl', 'Winterlichter, erstes Zeitfenster', 'breite Wege, jeder geht im eigenen Tempo.')
                     + '</ul></div></div></section>')
        hist = ('<section class="h rtt-hist"><p class="rtt-hist__k">Ein bisschen Weihnachtsgeschichte</p><h2>Die Geschichte von Weihnachten in Frankfurt</h2>'
                '<p class="rtt-hist__lede">Frankfurt hat einen der ältesten Weihnachtsmärkte Deutschlands und hat der Welt eines ihrer berühmtesten Weihnachtsgeschenke gemacht. Hier sind die Daten hinter dem, was eure Familie sieht.</p>'
                '<details class="rtt-hist__d" data-open-ad><summary>' + ''.join(f'<span class="rtt-hist__y0">{y}</span>' for y in ['1393', '1774', '1838', '1844', '2026'])
                + f'<span class="rtt-hist__go"><span class="rtt-hist__more"></span>{SVG}</span></summary><div class="rtt-hist__body">'
                '<h3 data-y="1393">Der erste Markt</h3><p>Der Frankfurter Weihnachtsmarkt wird 1393 zum ersten Mal urkundlich erwähnt und gehört damit zu den ältesten in Deutschland. Früher kauften Familien hier die Geschenke für ihre Kinder, gemacht von Frankfurter Handwerkern.</p>'
                '<h3 data-y="1774">Goethes Weihnachtsbaum</h3><p>Frankfurts berühmtester Sohn, Johann Wolfgang von Goethe, beschrieb 1774 in „Die Leiden des jungen Werther“ als einer der ersten Dichter einen geschmückten Weihnachtsbaum. Zum festen deutschen Brauch wurde der Lichterbaum erst gegen Ende des 19. Jahrhunderts.</p>'
                '<h3 data-y="1838">Bethmännchen</h3><p data-ad-after>Das Marzipangebäck mit den Mandelhälften ist nach der Bankiersfamilie Bethmann benannt. Der Legende nach backte ein Pariser Konditor es 1838 für das Haus, mit vier Mandeln, eine für jeden Sohn, und eine fiel weg, als ein Sohn starb. Das Datum ist umstritten, das Gebäck aber gehört in Frankfurt zu Weihnachten.</p>'
                f'<ul class="rtt-hist__cards"><li>{evp("wm", "Frankfurter Weihnachtsmarkt")}: hier gibt es Bethmännchen und Brenten.</li></ul>'
                '<h3 data-y="1844">Der Struwwelpeter, ein Weihnachtsgeschenk</h3><p>Im Dezember 1844 fand der Frankfurter Arzt Heinrich Hoffmann kein passendes Bilderbuch für seinen dreijährigen Sohn Carl und zeichnete und schrieb selbst eines. Der Struwwelpeter wurde eines der bekanntesten Kinderbücher der Welt, das Struwwelpeter-Museum in der neuen Altstadt erzählt seine Geschichte.</p>'
                '<h3 data-y="2026">Ein Baum namens Nikolaus</h3><p>Der Baum auf dem Römerberg ist in diesem Jahr eine 27 Meter hohe Fichte aus dem österreichischen Pinzgau und heißt Nikolaus. Der Markt hat rund 250 Stände vom Roßmarkt bis an den Main.</p>'
                '<h3 data-y="Heute">Bräuche heute</h3><ul class="rtt-hist__cards">'
                '<li><b>Nikolaustag:</b> In der Nacht zum 6. Dezember stellen Kinder einen geputzten Stiefel vor die Tür, morgens ist er mit Süßem gefüllt.</li>'
                '<li><b>Das Christkind:</b> In den meisten Familien in Hessen kommen die Geschenke an Heiligabend, oft nach der Kirche.</li>'
                '<li><b>Quetschemännchen:</b> kleine Figuren aus Dörrpflaumen und Nüssen, die auf dem Markt als Glücksbringer verkauft werden.</li>'
                '<li><b>Heißer Äppler:</b> Frankfurts eigenes warmes Getränk auf dem Markt, neben Glühwein und Kinderpunsch.</li></ul>'
                '<h3 data-y="Für Kinder">Ein Fakt für Kinder</h3><p>Zählt die Mandeln auf einem Bethmännchen. Heute sind es drei, früher sollen es vier gewesen sein.</p></div></details>')
        QA = [
         ('Was kann man an Weihnachten in Frankfurt mit Kindern machen?', 'Den Weihnachtsmarkt auf dem Römerberg und den Kinder-Weihnachtsmarkt am Mainkai mit Karussell, Riesenrad und Märchen auf dem Weihnachtsschiff besuchen, mit der Dampflok auf der Hafenbahn oder der historischen Straßenbahn fahren, in den Zirkus oder die Oper gehen und die Winterlichter im Palmengarten anschauen.'),
         ('Wann ist der Frankfurter Weihnachtsmarkt 2026?', 'Von Montag, 23. November, bis Dienstag, 22. Dezember 2026, montags bis samstags von 10 bis 21 Uhr und sonntags von 11 bis 21 Uhr, auf Roßmarkt, Hauptwache, Paulsplatz, Friedrich-Stoltze-Platz, Römerberg und Mainkai.'),
         ('Hat der Frankfurter Weihnachtsmarkt an Heiligabend geöffnet?', 'Nein, er schließt am 22. Dezember. Über die Feiertage gehen Familien in die Zirkusse, zu den Winterlichtern im Palmengarten oder in die Eissporthalle.'),
         ('Wo ist der Kinder-Weihnachtsmarkt in Frankfurt?', 'Am Mainkai östlich des Eisernen Stegs, wenige Minuten vom Römerberg. Es gibt Karussell, Riesenrad, Bastelstube, Lebkuchenhütte und das Weihnachtsschiff mit Märchen und Theater.'),
         ('Wo kommt der Nikolaus in Frankfurt?', 'Auf der Bühne am Römerberg am Sonntag, 6. Dezember, um 17:10 Uhr und beim Nikolaus-Express der historischen Straßenbahn am Samstag, 5. Dezember.'),
         ('Wo kann man in Frankfurt an Weihnachten Eislaufen?', 'In der Eissporthalle täglich von 9 bis 22:30 Uhr, geschlossen am 9., 24. und 31. Dezember. Auf dem Dach des Skyline Plaza gibt es Eisstockbahnen zum Mieten.'),
         ('Was ist an diesem Wochenende in Frankfurt für Kinder los?', 'Oben auf dieser Seite filtert „Dieses Wochenende“ alle Termine für Samstag und Sonntag. Wir ergänzen jede Woche neue Termine.'),
         ('Wann sind die Weihnachtsferien in Hessen 2026?', 'Von Mittwoch, 23. Dezember 2026, bis Dienstag, 12. Januar 2027.'),
         ('Was kann man zwischen den Jahren in Frankfurt mit Kindern machen?', 'Der Great Christmas Circus und der Frankfurter Weihnachtscircus spielen bis 3. Januar, die Winterlichter leuchten bis 10. Januar außer an Silvester, und die Eissporthalle hat außer an Silvester täglich offen.'),
         ('Gibt es in Frankfurt Weihnachtsvorstellungen auf Englisch?', 'Ja, A Christmas Carol läuft bis 6. Dezember auf Englisch im Kulturhaus Frankfurt.'),
         ('Was sind Bethmännchen?', 'Frankfurter Weihnachtsgebäck aus Marzipan mit drei Mandelhälften, im Dezember auf dem Weihnachtsmarkt und in den Bäckereien.'),
         ('Wer hat den Struwwelpeter geschrieben?', 'Der Frankfurter Arzt Heinrich Hoffmann, 1844 als Weihnachtsgeschenk für seinen dreijährigen Sohn. In der Altstadt gibt es ein Museum über ihn.'),
        ]
        SRC = [
         ('https://www.visitfrankfurt.travel/erleben/feste-und-veranstaltungen/frankfurter-weihnachtsmarkt', 'Frankfurter Weihnachtsmarkt 2026', 'visitfrankfurt'),
         ('https://frankfurt.de/-/media/frankfurtde/service-und-rathaus/daten-informationen-wissen/pdf/pdf-fsa/2021/fsa_2021_18_weihnachten.ashx', 'Frankfurt und sein Weihnachtsbaum', 'Frankfurter Statistik aktuell'),
         ('https://frankfurt.de/english/discover-and-experience/christmas-special/traditional-frankfurt-christmas-treats', 'Traditional Frankfurt Christmas Treats', 'frankfurt.de'),
         ('https://www.zdfheute.de/panorama/struwwelpeter-kinder-handy-adhs-100.html', 'Struwwelpeter als Kinderbuch-Klassiker verblüffend aktuell', 'ZDFheute'),
         ('https://www.hessenschau.de/freizeit/ferien-in-hessen-wann-sind-2026-herbstferien-und-weihnachtsferien--v16,schulferien-ferientermine-hessen-2026-100.html', 'Schulferien in Hessen 2026', 'hessenschau.de'),
        ]
        faq_h = 'Fragen zu Weihnachten in Frankfurt'; looking = 'Ihr sucht eine Antwort?'; qn = 'Fragen'; src_h = 'Quellen'
        names = {'kids': 'Ein Weihnachtstag in Frankfurt mit Kindern', 'family': 'Ein Weihnachtstag in Frankfurt mit der ganzen Familie', 'date': 'Ein Weihnachtsabend in Frankfurt zu zweit',
                 'break': 'Weihnachtsferien in Frankfurt mit Kindern', 'calm': 'Ruhige und reizarme Weihnachtsangebote in Frankfurt', 'trains': 'Weihnachtliche Bahnfahrten in Frankfurt'}
        who = {'kids': 'Familien mit kleinen Kindern', 'family': 'Familien mit mehreren Generationen', 'date': 'Paare'}
    faqhtml = ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in QA)
    S['hist'] = hist + (f'<h2 id="history-faq">{faq_h}</h2><details class="rtt-faqbox" data-open-ad><summary><span class="rtt-faqbox__q">{looking}</span>'
                        f'<span class="rtt-faqbox__n">{len(QA)} {qn}</span><span class="rtt-faqbox__go">{SVG}</span></summary><div class="rtt-post__faq">{faqhtml}</div></details></section>')
    S['histfaq_ld'] = [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in QA]
    S['src'] = (f'<details class="rtt-src" style="margin:32px 0 12px;padding:10px 0 0;border-top:1px solid #ece6dc;color:#7a6f63"><summary style="cursor:pointer;font-size:13px;font-weight:600;color:#7a6f63;list-style-position:inside">{src_h}</summary><ol style="margin:8px 0 0 18px;padding:0;font-size:13px;line-height:1.55;color:#7a6f63">'
                + ''.join(f'<li><a href="{html.escape(u)}" target="_blank" rel="noopener" style="color:#7a6f63">{esc(t)}</a>, {esc(o)}</li>' for u, t, o in SRC) + '</ol></details>')
    PAGE = PAGES[L]
    eid = lambda a: PAGE + '#event-' + cid(a)[3:]
    def il(keys, name=None, lid=None):
        d = {"@type": "ItemList"}
        if lid: d["@id"] = PAGE + '#' + lid
        if name: d["name"] = name
        d["numberOfItems"] = len(keys); d["itemListElement"] = [{"@type": "ListItem", "position": i + 1, "item": {"@id": eid(a)}} for i, a in enumerate(keys)]
        return d
    trips = {'kids': ['zoo', 'boat', 'kids', 'nikb'], 'family': ['hafen', 'wm', 'fwk', 'adv'], 'date': ['wm', 'nikb', 'wl']}
    G = [{"@type": "TouristTrip", "@id": PAGE + '#trip-' + k, "name": names[k], "touristType": who[k], "itinerary": il(v)} for k, v in trips.items()]
    G += [il(['gcc', 'fwc', 'hg', 'wl', 'ice'], names['break'], 'break'), il(['lila', 'berti', 'snow', 'zoo', 'sach', 'wl'], names['calm'], 'calm'), il(['nik', 'wme', 'hafen'], names['trains'], 'trains')]
    S['planld'] = '<script type="application/ld+json" id="rtt-plan-ld">' + json.dumps({"@context": "https://schema.org", "inLanguage": L, "@graph": G}, ensure_ascii=False) + '</script>'
    text = html.unescape(re.sub(r'<[^>]+>', ' ', ''.join(v for k, v in S.items() if isinstance(v, str) and k not in ('planld', 'src'))))
    for w in ['magic', 'magisch', 'zauberhaft', 'unvergesslich', '!', '—', '–', ' - ', 'unforgettable', 'in the heart of', 'im Herzen']:
        assert not re.search(re.escape(w), text, re.I if w.isalpha() else 0), (L, w, text[max(0, text.lower().find(w.lower()) - 80): text.lower().find(w.lower()) + 80])
    for h_ in re.findall(r'href="#(ev-[^"]+)"', ''.join(v for v in S.values() if isinstance(v, str))): assert h_ in {K[x][L] for x in K}, h_
    json.dump(S, open(f'/home/claude/fra/sections_{L}.json', 'w'), ensure_ascii=False)
    print(L, 'ok', {k: len(v) for k, v in S.items()})
build('en'); build('de')
