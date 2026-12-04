"""English Paris flagship sections (Dec 4, 2026)."""
import json, html, re, datetime, sys
sys.path.insert(0, '/home/claude/paris')
esc = lambda s: html.escape(s, quote=False)
SVG = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
EN = json.load(open('/home/claude/christmas-in-paris-with-kids/cards.json'))
NEW = json.load(open('/home/claude/paris/en_cards_new.json'))
BY = {c['id']: c['slug'] for c in EN}
BY.update({o['cid']: o['slug'] for o in NEW})
K = {o.get('key'): o['cid'] for o in NEW if o.get('key')}
def card(cid, text):
    assert cid in BY, cid
    return f'<a href="#{cid}" data-card="">{esc(text)}</a>'
def evp(cid, text):
    assert cid in BY, cid
    return f'<a href="/christmas-events/{BY[cid]}">{esc(text)}</a>'
def stop(t, title_html, p): return f'<li><span class="rtt-pl__t">{t}</span><div><b>{title_html}</b><p>{esc(p)}</p></div></li>'
def tli(t, href, title, where, p):
    ext = ' target="_blank" rel="noopener"' if href.startswith('http') else ''
    return f'<li><span class="rtt-pl__t">{t}</span><div><b><a href="{href}"{ext}>{esc(title)}</a></b><span class="rtt-tr__w">{esc(where)}</span><p>{esc(p)}</p></div></li>'
def gli(cid, label, span): return f'<li>{card(cid, label)} <span>{esc(span)}</span></li>'
def pli(label, span): return f'<li><b>{esc(label)}</b> <span>{esc(span)}</span></li>'
HDV, VIL, GL, SAM, SG, BH, VIN, GDE, GA = (K[k] for k in ['hotel-de-ville', 'villette', 'galeries-lafayette', 'samaritaine', 'saint-germain', 'bel-hiver', 'vincennes', 'gare-de-lest', 'grande-armee'])
S = {}
S['lede'] = ('<p class="rtt-post__lede" data-own>Paris does Christmas in its streets more than in one big square. The department stores on Boulevard Haussmann turn their windows into puppet theaters, a giant tree glows under the Galeries Lafayette dome, and in 2026 the Champs-Élysées has its Christmas market back after almost ten years away. '
             f'Add the {evp("ev-paris-tuileries-christmas-market", "Tuileries fair")} with its Ferris wheel, the {evp(HDV, "free carousel at the Hôtel de Ville")}, an ice rink under the glass roof of the {evp("ev-paris-grand-palais-ice-rink", "Grand Palais")} and dozens of small Christmas shows for toddlers, and a family can fill a whole week without leaving the city. '
             'We checked every date on this page with the people who run each event, and we kept the day trips that are worth it: Disneyland Paris, Vaux-le-Vicomte, Provins and a steam Santa train in Seine-et-Marne.</p>')
S['how'] = ('<section class="rtt-how rtt-how--own" data-own aria-labelledby="rtt-how-h"><ul class="rtt-how__who">'
            f'<li><strong>With our kids:</strong> the {evp(VIL, "La Villette Christmas village")}, with its sled run and ice rink, and a puppet show at the {evp("ev-paris-santas-big-journey-guignol-puppet-show-a", "Buttes-Chaumont Guignol")}.</li>'
            f'<li><strong>With the grandparents and cousins:</strong> the {evp(GL, "Galeries Lafayette windows")} and the {evp("ev-paris-champs-lys-es-christmas-market", "Champs-Élysées market")}, then the lights at dusk.</li>'
            f'<li><strong>Just the two of us:</strong> the {evp(SG, "Saint-Germain-des-Prés village")} and an evening session at the {evp("ev-paris-grand-palais-ice-rink", "Grand Palais ice rink")}.</li></ul>'
            '<h2 class="rtt-how__h" id="rtt-how-h">How we’d plan a Paris Christmas with this guide</h2><ol class="rtt-how__steps">'
            '<li class="rtt-how__f"><strong><a href="#find">Filter first</a></strong>. Free brings up the markets, windows, lights and library story times, Indoor saves a rainy afternoon, and This weekend keeps the list short.</li>'
            '<li><strong>Every listing opens</strong> to its hours, cost, best ages and a map, with our own parent advice and a button that sends it to your calendar.</li>'
            '<li><strong>Book the two things that sell out.</strong> The Grand Palais ice rink sells timed tickets online only, and the small theaters for toddlers fill their weekend and school break shows early. Almost everything else, from the markets to the windows, needs no ticket at all.</li></ol>'
            '<p class="rtt-how__more">Most shows are in French. Windows, lights, markets and rinks need no French at all, and we mark the few shows that are partly in English. Written by Matt and Kelsey Cecil, the husband and wife behind Rally Takes the Train.</p></section>')
S['days'] = ('<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h"><p class="rtt-plan__k">Plan your day</p><h2 id="rtt-days-h">Our perfect Christmas day in Paris, three ways</h2>'
             '<p class="rtt-plan__lede">Two Saturdays and a Sunday: City Hall, the windows and the Tuileries with our kids, the Grand Palais and the Champs-Élysées with the grandparents and cousins, and the Left Bank for the two of us. The linked stops open their cards.</p>'
             '<details class="rtt-pl__d" data-plan="kids" open><summary><span class="rtt-pl__who">With the kids</span><span class="rtt-pl__ti">A free carousel, store windows and a Ferris wheel after dark</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Saturday, December 19, from City Hall to the Tuileries.</p><ol class="rtt-pl__l">'
             + stop('11 am', card(HDV, 'Christmas Village at the Hôtel de Ville'), 'Free wooden horse carousel for kids, and a toy collection for the Secours populaire from 3 pm.')
             + stop('12:30 pm', card('ev-paris-notre-dame-christmas-market', 'Notre-Dame Christmas Market'), 'Ten minutes on foot across the river, in Square René-Viviani, for lunch at the chalets.')
             + stop('2:30 pm', card(GL, 'Galeries Lafayette windows and tree'), 'Metro to Chaussée d’Antin. The Printemps windows are next door.')
             + stop('5 pm', card('ev-paris-tuileries-christmas-market', 'Tuileries Christmas fair'), 'Rides and the Ferris wheel once the lights are on, open until 11:45 pm.')
             + '</ol><p class="rtt-pl__x">With toddlers, swap the Tuileries for a 30 minute morning show such as ' + card('ev-paris-the-fairies-christmas', 'The Fairies’ Christmas') + ' at 10:30 am.</p></div></details>'
             '<details class="rtt-pl__d" data-plan="family"><summary><span class="rtt-pl__who">With the whole family</span><span class="rtt-pl__ti">Skating under glass and a walk under the lights</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Sunday, December 20, along the Champs-Élysées.</p><ol class="rtt-pl__l">'
             + stop('10 am', card('ev-paris-grand-palais-ice-rink', 'Grand Palais Ice Rink'), 'The morning session is the calmest and the cheapest, with skates included. Book ahead.')
             + stop('1:30 pm', card('ev-paris-champs-lys-es-christmas-market', 'Champs-Élysées Christmas Market'), 'Across the street, between Concorde and the Rond-Point, with about 200 chalets.')
             + stop('4 pm', card('ev-paris-danish-christmas-at-the-maison-du-danema', 'Danish Christmas at the Maison du Danemark'), 'A warm stop near the top of the avenue.')
             + stop('5 pm', card(GA, 'Place de l’Étoile Christmas Market'), 'The lights are on by now. Walk back down the avenue or take metro line 1.')
             + '</ol></div></details>'
             '<details class="rtt-pl__d" data-plan="date"><summary><span class="rtt-pl__who">Just the two of us</span><span class="rtt-pl__ti">The Left Bank, then skating late</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Saturday, December 12, the Grand Palais rink’s opening night.</p><ol class="rtt-pl__l">'
             + stop('4 pm', card('ev-paris-christmas-village-at-le-bon', 'Bon Marché Christmas Village'), 'The snowy village inside the store and its windows on Rue de Sèvres.')
             + stop('5:30 pm', card(SG, 'Saint-Germain-des-Prés Christmas Village'), 'Chalets by the old abbey church, then dinner in the neighborhood.')
             + stop('8 pm', card('ev-paris-grand-palais-ice-rink', 'Grand Palais Ice Rink, evening session'), 'Music and lights under the glass roof until 2 am. Book the evening slot.')
             + '</ol></div></details></section>')
S['trains'] = ('<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h"><p class="rtt-plan__k">Christmas trains</p><h2 id="rtt-trains-h">Christmas trains in and near Paris</h2>'
               '<p class="rtt-plan__lede">France has no Polar Express style trains around Paris, but a train family still has plenty to do: a steam Santa train in Seine-et-Marne, a free little train at a village market, two markets that live in railway stations and a miniature France full of model trains.</p>'
               '<details class="rtt-pl__d" data-tr="near" open><summary><span class="rtt-pl__who">In Paris</span><span class="rtt-pl__ti">Two stations and a little train</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Easy to fit into a city day.</p><ol class="rtt-pl__l rtt-tr__l">'
               + tli('Dec 2 to 18', '#' + GDE, 'Alsatian Christmas Market at Gare de l’Est', 'Paris 10th', 'Under a heated tent on the station forecourt, steps from the platforms of the trains to Strasbourg.')
               + tli('Dec 12 and 13', '#ev-paris-hasard-ludique-christmas-market-in-an-ol', 'Christmas Market at Le Hasard Ludique', 'Paris 18th', 'In the old Saint-Ouen station of the Petite Ceinture, the railway that once ran all the way around Paris. The old tracks are right beside it.')
               + '</ol></div></details>'
               '<details class="rtt-pl__d" data-tr="far"><summary><span class="rtt-pl__who">A day trip</span><span class="rtt-pl__ti">Steam, a market train and miniature trains</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">From 30 minutes to about 90 minutes out.</p><ol class="rtt-pl__l rtt-tr__l">'
               + tli('Dec 12 and 13', 'https://www.ajecta.fr/?page_id=6330', 'Santa Train at the AJECTA living railway museum', 'Longueville, Seine-et-Marne', 'A steam train pulled by locomotive 140 C 231, near Provins. Both 2026 days are sold out, so note it for 2027.')
               + tli('Dec 5 and 6', '#ev-le-mesnil-le-roi-le-mesnil', 'Le Mesnil-le-Roi Christmas Market', 'Le Mesnil-le-Roi, Yvelines', 'A village market with a free little train ride for children.')
               + tli('To Jan 3', '#ev-lancourt-la-nuit-des-g-ants', 'La Nuit des Géants at France Miniature', 'Élancourt, Yvelines', 'The miniature France park opens after dark for its Christmas light trail.')
               + '</ol></div></details></section>')
S['break'] = ('<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h"><p class="rtt-plan__k">Christmas break</p><h2 id="rtt-break-h">Things to do in Paris with kids December 26 to 30, 2026</h2>'
              '<p class="rtt-plan__lede">Paris keeps Christmas going all through the school break. Most markets and rinks run into January, and a few things only open after Christmas. Note that the Notre-Dame market and the La Villette village both close on December 27.</p><div class="rtt-plan__cols">'
              '<div class="rtt-plan__g rtt-plan__g--day"><h3>Saturday, December 26 and Sunday, December 27</h3><ul>'
              + gli('ev-paris-festival-du-merveilleux-2026', 'Festival du Merveilleux', 'the fairground museum at Bercy opens for its holiday festival, December 26 to January 3.')
              + gli(VIL, 'La Villette Christmas Village', 'its last weekend, with the ice rink and the sled run.')
              + gli('ev-paris-notre-dame-christmas-market', 'Notre-Dame Christmas Market', 'last day December 27.')
              + '</ul></div><div class="rtt-plan__g rtt-plan__g--day"><h3>Monday, December 28 to Wednesday, December 30</h3><ul>'
              + gli('ev-paris-grand-palais-ice-rink', 'Grand Palais Ice Rink', 'daily to January 6. Weekday mornings are the quietest.')
              + gli('ev-paris-tuileries-christmas-market', 'Tuileries Christmas fair', 'open daily to January 3.')
              + gli('ev-paris-the-luminous-odyssey-at-parc', 'The Luminous Odyssey at Parc Floral', 'light trail through the park to January 24.')
              + gli('ev-paris-casse-noisette-ballet-and-orchestra', 'The Nutcracker at the Palais des Congrès', 'ballet with orchestra, December 23 to January 10.')
              + '</ul></div></div></section>')
S['calm'] = ('<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h"><p class="rtt-plan__k">Sensory-friendly</p><h2 id="rtt-calm-h">Sensory-friendly and calmer Christmas events in Paris</h2>'
             '<p class="rtt-plan__lede">We did not find a dedicated sensory-friendly Santa in Paris this year. What Paris does have is a long list of short, small shows made for babies and toddlers, free library story times, and quiet morning hours at the big rinks.</p><div class="rtt-plan__cols">'
             '<div class="rtt-plan__g"><h3>Short and gentle</h3><ul>'
             + gli('ev-paris-a-teddys-christmas-dream', 'A Teddy’s Christmas Dream', '35 minutes, from age 1, in a small theater.')
             + gli('ev-paris-the-fairies-christmas', 'The Fairies’ Christmas', '30 minutes at 10:30 am, from age 1.')
             + gli('ev-paris-one-christmas-two-ladybugs', 'One Christmas, Two Ladybugs', 'no loud music, and Santa never comes on stage.')
             + '</ul></div><div class="rtt-plan__g"><h3>Quiet and free</h3><ul>'
             + gli('ev-paris-the-story-calendar', 'The Story Calendar', 'library stories, Tuesdays to Saturdays to December 19.')
             + gli('ev-paris-christmas-story-time', 'Christmas Story Time', 'Saturday, December 19, at the Gutenberg library.')
             + gli('ev-paris-grand-palais-ice-rink', 'Grand Palais Ice Rink, morning session', 'a space set aside for the youngest skaters.')
             + '</ul></div></div></section>')
hist = ('<section class="h rtt-hist"><p class="rtt-hist__k">A little Christmas history</p><h2>The story of Christmas in Paris</h2>'
        '<p class="rtt-hist__lede">The Christmas tree reached Paris late, and it was the department stores, not the churches, that made the city famous at Christmas. Here are the dates behind what your family will see.</p>'
        '<details class="rtt-hist__d" data-open-ad><summary>' + ''.join(f'<span class="rtt-hist__y0">{y}</span>' for y in ['1837', '1890', '1909', '1962', '1976', '2026'])
        + f'<span class="rtt-hist__go"><span class="rtt-hist__more"></span>{SVG}</span></summary><div class="rtt-hist__body">'
        '<h3 data-y="1837">A tree at the Tuileries</h3><p>A tree was set up at Versailles in 1738 and another at the Tuileries palace in 1837, but neither caught on. The tree really entered Paris homes after 1871, when many Alsatians moved to the city and brought the custom with them.</p>'
        '<h3 data-y="1890">The bûche de Noël</h3><p>The pastry chef Pierre Lacam published a yule log recipe in 1890 and credited a pastry chef at the Quillet house on Rue de Buci. Paris bakers spread it, and it still ends most French Christmas Eve dinners.</p>'
        '<h3 data-y="1909">The first Christmas windows</h3><p data-ad-after>Le Bon Marché dressed its windows especially for Christmas in 1909, an idea its rivals soon copied. In 1912 the Galeries Lafayette lit up its facade for the holidays.</p>'
        f'<ul class="rtt-hist__cards"><li>{evp("ev-paris-christmas-village-at-le-bon", "Bon Marché Christmas Village")}: the store that started it.</li><li>{evp(GL, "Galeries Lafayette windows and tree")}: the 2026 windows by Jean-Charles de Castelbajac.</li></ul>'
        '<h3 data-y="1962">Letters to Père Noël</h3><p>A post office worker, Magdeleine Homo, began answering children’s letters to Santa in the 1950s. In 1962 the postal ministry made it official as the Santa Claus Secretariat, and La Poste still answers for free.</p>'
        '<h3 data-y="1976">The giant tree under the dome</h3><p>In 1976 the Galeries Lafayette put a 23 meter aluminum tree with 160 silver balls under its dome for the first time. A new tree has stood there every Christmas since.</p>'
        '<h3 data-y="2026">The Champs-Élysées market returns</h3><p>On November 22, 2026, Cate Blanchett switched on the Champs-Élysées lights, and the avenue’s Christmas market came back after nearly ten years away, with about 200 chalets between the Rond-Point and Place de la Concorde.</p>'
        '<h3 data-y="Today">Traditions today</h3><ul class="rtt-hist__cards">'
        '<li><b>Store windows:</b> Galeries Lafayette, Printemps, Le Bon Marché and La Samaritaine change theme every year.</li>'
        '<li><b>Le réveillon:</b> the big family supper on the evening of December 24, often oysters, salmon or foie gras, then turkey with chestnuts.</li>'
        '<li><b>The galette des rois:</b> on January 6, a cake with a small charm hidden inside crowns the king or queen of the day.</li>'
        '<li><b>A second life for the tree:</b> from December 26 to January 20, Paris collects trees and turns them into mulch for its gardens.</li></ul>'
        '<h3 data-y="For kids">A fact for kids</h3><p>Paris Christmas trees end up in the parks. Since 2007, the city has collected more than 1.2 million trees and chipped them to protect the plants in its gardens.</p></div></details>')
QA = [
 ('Is Paris worth visiting at Christmas with kids?', 'Yes. The store windows, the giant tree under the Galeries Lafayette dome, the Champs-Élysées lights and most Christmas markets are free, and there are ice rinks, puppet shows and day trips such as Disneyland Paris. Many of the best moments are evening walks that cost nothing.'),
 ('When do the Paris Christmas markets open in 2026?', 'The Tuileries fair runs November 14 to January 3, the Champs-Élysées market November 22 to January 4, the Notre-Dame market November 26 to December 27, the La Villette village November 28 to December 27, and the Eiffel Tower market and the Hôtel de Ville village from December 4 and 5 into early January.'),
 ('Which Paris Christmas market is best for young kids?', 'La Villette has an ice rink, a sled run, a Ferris wheel and Santa on December 13, 20 and 23. The Tuileries has fair rides and a Ferris wheel. The Hôtel de Ville village has a free carousel for children.'),
 ('Is the Champs-Élysées Christmas market back in 2026?', 'Yes. After almost ten years away, it returned on November 22, 2026, with about 200 chalets between the Rond-Point des Champs-Élysées and Place de la Concorde, and runs to January 4, 2027.'),
 ('When are the Champs-Élysées lights on in 2026?', 'They were switched on the evening of November 22, 2026, and stay on into early January. They are best seen from about 5 pm, when it gets dark.'),
 ('Where are the best Christmas windows in Paris?', 'Galeries Lafayette and Printemps on Boulevard Haussmann, side by side, then Le Bon Marché on Rue de Sèvres and La Samaritaine by the Pont Neuf. All are free to look at from the sidewalk.'),
 ('Where is the giant Christmas tree in Paris?', 'Under the glass dome of Galeries Lafayette Haussmann, 40 Boulevard Haussmann. In 2026 it is a huge felt tree designed with Jean-Charles de Castelbajac, up from November 10.'),
 ('When is the Grand Palais ice rink open in 2026?', 'From December 12, 2026 to January 6, 2027, every day in three sessions: 10 am to 1 pm, 2 to 7 pm and 8 pm to 2 am. Tickets are online only and include skates. It closes at 6 pm on December 24 and 31.'),
 ('Are there free ice rinks in Paris at Christmas?', 'The small rink on the Printemps Haussmann roof is free with booking, and Montmorency has a free natural ice rink to January 3. Most other rinks, including the Grand Palais, La Défense and Galeries Lafayette, charge.'),
 ('Where can kids meet Santa in Paris?', 'At La Défense Christmas market, at Bercy Village on December Saturday afternoons, at the La Villette village on December 13, 20 and 23, and at Disneyland Paris. Several small theaters also end their Christmas shows with a visit from Santa.'),
 ('Are Paris Christmas shows in English?', 'Most are in French. The Jingle Belles show is bilingual, and markets, windows, lights and ice rinks need no French at all.'),
 ('What is open in Paris on December 24 and 25?', 'Some theaters play on Christmas Eve and Christmas Day, such as The Little Girl and Santa Claus at the Comédie Saint-Michel. The big rinks and markets open with shorter hours on December 24 and 31, so check each listing.'),
 ('What is the bûche de Noël?', 'A rolled sponge cake shaped like a log, the classic French Christmas dessert. A recipe published in 1890 by the pastry chef Pierre Lacam credits a Paris pastry shop on Rue de Buci.'),
 ('Can kids write to Santa from France?', 'Yes. Address an envelope to Père Noël, put the child’s name and address on the back and mail it before about December 22. La Poste has answered for free since 1962.'),
]
SRC = [
 ('https://parisjetaime.com/article/les-marches-de-noel-paris-a018', 'Les marchés de Noël 2026 à Paris', 'Paris je t’aime, Paris tourist office'),
 ('https://parisjetaime.com/eng/article/christmas-windows-displays-big-department-stores-paris-a939', 'Christmas window displays at the department stores', 'Paris je t’aime'),
 ('https://www.paris.fr/evenements/edition-2026-de-la-magie-de-noel-des-tuileries-127134', 'Édition 2026 de la Magie de Noël des Tuileries', 'paris.fr'),
 ('https://www.euronews.com/video/2026/11/23/champs-elysees-launch-christmas-lights-season-and-revive-paris-christmas-market', 'Champs-Élysées launch Christmas lights season and revive Paris Christmas market', 'Euronews'),
 ('https://www.ajecta.fr/?page_id=6330', 'Programme 2026, Trains du Père Noël', 'AJECTA'),
 ('https://www.paris.fr/pages/le-sapin-ce-heros-du-mois-de-decembre-16150', 'Petites et grandes histoires du sapin de Noël', 'paris.fr'),
 ('https://www.paris.fr/pages/ces-5-patisseries-ont-ete-inventees-a-paris-33339', 'Ces 5 pâtisseries ont été inventées à Paris', 'paris.fr'),
 ('https://www.sortiraparis.com/actualites/noel-et-fetes/articles/267798-histoire-traditions-francaises-vitrines-noel-paris-grand-magasin', 'Histoire des vitrines de Noël des grands magasins', 'Sortir à Paris'),
 ('https://sortiraparis.com/en/news/christmas-and-holidays/articles/263642-christmas-in-paris-discover-the-history-of-the-legendary-galeries-lafayette-haussmann-christmas-tree', 'The history of the Galeries Lafayette Haussmann Christmas tree', 'Sortir à Paris'),
 ('https://www.connexionfrance.com/article/French-news/Letters-from-Santa-a-French-idea', 'Letters from Santa a French idea', 'The Connexion'),
 ('https://www.paris.fr/pages/recyclons-nos-sapins-3193', 'Où déposer son sapin après Noël ?', 'paris.fr'),
]
faqhtml = ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in QA)
S['hist'] = hist + (f'<h2 id="history-faq">Questions about Christmas in Paris</h2><details class="rtt-faqbox" data-open-ad><summary><span class="rtt-faqbox__q">Looking for an answer?</span>'
                    f'<span class="rtt-faqbox__n">{len(QA)} questions</span><span class="rtt-faqbox__go">{SVG}</span></summary><div class="rtt-post__faq">{faqhtml}</div></details></section>')
S['histfaq_ld'] = [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in QA]
S['src'] = ('<details class="rtt-src" style="margin:32px 0 12px;padding:10px 0 0;border-top:1px solid #ece6dc;color:#7a6f63"><summary style="cursor:pointer;font-size:13px;font-weight:600;color:#7a6f63;list-style-position:inside">Sources</summary><ol style="margin:8px 0 0 18px;padding:0;font-size:13px;line-height:1.55;color:#7a6f63">'
            + ''.join(f'<li><a href="{html.escape(u)}" target="_blank" rel="noopener" style="color:#7a6f63">{esc(t)}</a>, {esc(o)}</li>' for u, t, o in SRC) + '</ol></details>')
PAGE = 'https://www.rallytakesthetrain.com/france-events/paris/best-christmas-activities'
def eid(c): return PAGE + '#event-' + c[3:]
def il(ids, name=None, lid=None):
    d = {"@type": "ItemList"}
    if lid: d["@id"] = PAGE + '#' + lid
    if name: d["name"] = name
    d["numberOfItems"] = len(ids); d["itemListElement"] = [{"@type": "ListItem", "position": i + 1, "item": {"@id": eid(c)}} for i, c in enumerate(ids)]
    return d
def trip(k, name, desc, who, ids): return {"@type": "TouristTrip", "@id": PAGE + '#trip-' + k, "name": name, "description": desc, "touristType": who, "itinerary": il(ids)}
TRIPS = [trip('kids', 'A Paris Christmas day with kids', 'City Hall carousel, Notre-Dame market, the Haussmann windows and the Tuileries fair.', 'Families with young children', [HDV, 'ev-paris-notre-dame-christmas-market', GL, 'ev-paris-tuileries-christmas-market']),
         trip('family', 'A Paris Christmas day with the whole family', 'Grand Palais ice rink, Champs-Élysées market and lights, Place de l’Étoile.', 'Multigenerational families', ['ev-paris-grand-palais-ice-rink', 'ev-paris-champs-lys-es-christmas-market', 'ev-paris-danish-christmas-at-the-maison-du-danema', GA]),
         trip('date', 'A Paris Christmas evening for two', 'Bon Marché, Saint-Germain-des-Prés and the Grand Palais at night.', 'Couples', ['ev-paris-christmas-village-at-le-bon', SG, 'ev-paris-grand-palais-ice-rink'])]
LISTS = [(['ev-paris-festival-du-merveilleux-2026', VIL, 'ev-paris-notre-dame-christmas-market', 'ev-paris-grand-palais-ice-rink', 'ev-paris-tuileries-christmas-market', 'ev-paris-the-luminous-odyssey-at-parc', 'ev-paris-casse-noisette-ballet-and-orchestra'], 'Things to do in Paris with kids December 26 to 30, 2026', 'break'),
         (['ev-paris-a-teddys-christmas-dream', 'ev-paris-the-fairies-christmas', 'ev-paris-one-christmas-two-ladybugs', 'ev-paris-the-story-calendar', 'ev-paris-christmas-story-time', 'ev-paris-grand-palais-ice-rink'], 'Sensory-friendly and calmer Christmas events in Paris', 'calm'),
         ([GDE, 'ev-paris-hasard-ludique-christmas-market-in-an-ol', 'ev-le-mesnil-le-roi-le-mesnil', 'ev-lancourt-la-nuit-des-g-ants'], 'Christmas trains in and near Paris', 'trains')]
G = TRIPS + [il(ids, n, lid) for ids, n, lid in LISTS]
S['planld'] = '<script type="application/ld+json" id="rtt-plan-ld">' + json.dumps({"@context": "https://schema.org", "@graph": G}, ensure_ascii=False) + '</script>'
# checks
text = html.unescape(re.sub(r'<[^>]+>', ' ', ''.join(v for k, v in S.items() if isinstance(v, str) and k not in ('planld', 'src'))))
for w in ['magical', 'magic', '!', '—', '–', ' - ', 'unforgettable', 'in the heart of', 'nestled', 'must-see']:
    hit = re.search(r'\bmagic', text.lower()) if w in ('magic', 'magical') else (w in text)
    assert not hit, (w, text[max(0, text.find(w) - 80): text.find(w) + 80])
MN = {m: i + 1 for i, m in enumerate(['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'])}
DN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
for dn, mon, day in re.findall(r'\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),? (January|November|December) (\d{1,2})\b', text):
    y = 2027 if mon == 'January' else 2026
    assert DN[datetime.date(y, MN[mon], int(day)).weekday()] == dn, (dn, mon, day)
for h in re.findall(r'href="#(ev-[^"]+)"', ''.join(S.values()) if all(isinstance(v, str) for v in S.values()) else ''): assert h in BY, h
json.dump(S, open('/home/claude/paris/sections_en.json', 'w'), ensure_ascii=False)
print('ok', {k: len(v) for k, v in S.items()})
