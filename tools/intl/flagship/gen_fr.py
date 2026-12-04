"""French Paris flagship sections (Dec 4, 2026)."""
import json, html, re, datetime, sys
sys.path.insert(0, '/home/claude/paris')
esc = lambda s: html.escape(s, quote=False)
SVG = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
EN = json.load(open('/home/claude/noel-avec-les-enfants-paris/cards.json'))
NEW = json.load(open('/home/claude/paris/fr_cards_new.json'))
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
TU, CE, ND, GP, BM = 'ev-paris-march-de-no-l-des', 'ev-paris-march-de-no-l-des-003', 'ev-paris-march-de-no-l-de', 'ev-paris-le-grand-palais-de-glace', 'ev-paris-village-de-no-l-du'
S = {}
S['lede'] = ('<p class="rtt-post__lede" data-own>À Paris, Noël se vit dans la rue plus que sur une seule grande place. Les grands magasins du boulevard Haussmann transforment leurs vitrines en théâtres de marionnettes, un sapin géant brille sous la Coupole des Galeries Lafayette, et en 2026 les Champs-Élysées retrouvent leur marché de Noël après presque dix ans d’absence. '
             f'Ajoutez la {evp(TU, "fête foraine des Tuileries")} et sa grande roue, le {evp(HDV, "carrousel gratuit de l’Hôtel de Ville")}, une patinoire sous la verrière du {evp(GP, "Grand Palais")} et des dizaines de petits spectacles de Noël pour les tout-petits : une famille peut remplir une semaine entière sans quitter la ville. '
             'Nous avons vérifié chaque date de cette page auprès des organisateurs, et gardé les sorties à la journée qui valent le déplacement : Disneyland Paris, Vaux-le-Vicomte, Provins et un train à vapeur du Père Noël en Seine-et-Marne.</p>')
S['how'] = ('<section class="rtt-how rtt-how--own" data-own aria-labelledby="rtt-how-h"><ul class="rtt-how__who">'
            f'<li><strong>Avec nos enfants :</strong> le {evp(VIL, "village de Noël de La Villette")}, sa piste de luge et sa patinoire, puis un spectacle au {evp("ev-paris-le-voyage-magique-du-pere-noel", "Guignol des Buttes-Chaumont")}.</li>'
            f'<li><strong>Avec les grands-parents et les cousins :</strong> les {evp(GL, "vitrines des Galeries Lafayette")} et le {evp(CE, "marché des Champs-Élysées")}, puis les illuminations à la tombée de la nuit.</li>'
            f'<li><strong>Rien que nous deux :</strong> le {evp(SG, "village de Saint-Germain-des-Prés")} et une soirée à la {evp(GP, "patinoire du Grand Palais")}.</li></ul>'
            '<h2 class="rtt-how__h" id="rtt-how-h">Comment nous organiserions un Noël à Paris avec ce guide</h2><ol class="rtt-how__steps">'
            '<li class="rtt-how__f"><strong><a href="#find">Commencez par les filtres</a></strong>. Gratuit fait remonter les marchés, les vitrines, les illuminations et les heures du conte en bibliothèque, Intérieur sauve un après-midi de pluie, et Ce week-end garde une liste courte.</li>'
            '<li><strong>Chaque fiche s’ouvre</strong> sur les horaires, le prix, l’âge conseillé et un plan, avec notre conseil de parents et un bouton pour l’ajouter à votre agenda.</li>'
            '<li><strong>Réservez les deux choses qui affichent complet.</strong> La patinoire du Grand Palais ne vend que des billets horodatés en ligne, et les petits théâtres pour les tout-petits remplissent vite leurs séances du week-end et des vacances. Presque tout le reste, des marchés aux vitrines, se fait sans billet.</li></ol>'
            '<p class="rtt-how__more">Rédigé par Matt et Kelsey Cecil, le couple derrière Rally Takes the Train.</p></section>')
S['days'] = ('<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h"><p class="rtt-plan__k">Organiser sa journée</p><h2 id="rtt-days-h">Notre journée de Noël idéale à Paris, de trois façons</h2>'
             '<p class="rtt-plan__lede">Deux samedis et un dimanche : l’Hôtel de Ville, les vitrines et les Tuileries avec nos enfants, le Grand Palais et les Champs-Élysées avec les grands-parents et les cousins, et la rive gauche à deux. Les étapes en lien ouvrent leur fiche.</p>'
             '<details class="rtt-pl__d" data-plan="kids" open><summary><span class="rtt-pl__who">Avec les enfants</span><span class="rtt-pl__ti">Un carrousel gratuit, les vitrines et la grande roue à la nuit tombée</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Samedi 19 décembre, de l’Hôtel de Ville aux Tuileries.</p><ol class="rtt-pl__l">'
             + stop('11 h', card(HDV, 'Village de Noël de l’Hôtel de Ville'), 'Carrousel de chevaux de bois gratuit pour les enfants, et collecte de jouets avec le Secours populaire à partir de 15 h.')
             + stop('12 h 30', card(ND, 'Marché de Noël de Notre-Dame'), 'Dix minutes à pied de l’autre côté de la Seine, square René-Viviani, pour déjeuner entre les chalets.')
             + stop('14 h 30', card(GL, 'Vitrines et sapin des Galeries Lafayette'), 'Métro jusqu’à Chaussée d’Antin. Les vitrines du Printemps sont juste à côté.')
             + stop('17 h', card(TU, 'Marché de Noël des Tuileries'), 'Manèges et grande roue une fois les lumières allumées, ouvert jusqu’à 23 h 45.')
             + '</ol><p class="rtt-pl__x">Avec des tout-petits, remplacez les Tuileries par un spectacle de 30 minutes le matin, comme ' + card('ev-paris-le-noel-des-fees', 'Le Noël des fées') + ' à 10 h 30.</p></div></details>'
             '<details class="rtt-pl__d" data-plan="family"><summary><span class="rtt-pl__who">En famille</span><span class="rtt-pl__ti">Patiner sous la verrière et marcher sous les illuminations</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Dimanche 20 décembre, le long des Champs-Élysées.</p><ol class="rtt-pl__l">'
             + stop('10 h', card(GP, 'Le Grand Palais de Glace'), 'La session du matin est la plus calme et la moins chère, patins compris. Réservez à l’avance.')
             + stop('13 h 30', card(CE, 'Marché de Noël des Champs-Élysées'), 'Juste en face, entre la Concorde et le Rond-Point, avec environ 200 chalets.')
             + stop('16 h', card('ev-paris-noel-a-la-maison-du-danemark', 'Noël à la Maison du Danemark'), 'Une halte au chaud en haut de l’avenue.')
             + stop('17 h', card(GA, 'Marché de Noël de la place de l’Étoile'), 'Les illuminations sont allumées. Redescendez l’avenue à pied ou prenez la ligne 1.')
             + '</ol></div></details>'
             '<details class="rtt-pl__d" data-plan="date"><summary><span class="rtt-pl__who">Rien que nous deux</span><span class="rtt-pl__ti">La rive gauche, puis patiner tard</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Samedi 12 décembre, soir d’ouverture de la patinoire du Grand Palais.</p><ol class="rtt-pl__l">'
             + stop('16 h', card(BM, 'Village de Noël du Bon Marché'), 'Le village enneigé dans le magasin et ses vitrines rue de Sèvres.')
             + stop('17 h 30', card(SG, 'Village de Noël de Saint-Germain-des-Prés'), 'Des chalets près de l’église abbatiale, puis un dîner dans le quartier.')
             + stop('20 h', card(GP, 'Le Grand Palais de Glace en nocturne'), 'Musique et lumières sous la verrière jusqu’à 2 h. Réservez le créneau du soir.')
             + '</ol></div></details></section>')
S['trains'] = ('<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h"><p class="rtt-plan__k">Trains de Noël</p><h2 id="rtt-trains-h">Trains de Noël à Paris et autour</h2>'
               '<p class="rtt-plan__lede">Pas de Polar Express autour de Paris, mais une famille qui aime les trains a de quoi faire : un train à vapeur du Père Noël en Seine-et-Marne, un petit train gratuit sur un marché de village, deux marchés installés dans des gares et une France miniature pleine de trains.</p>'
               '<details class="rtt-pl__d" data-tr="near" open><summary><span class="rtt-pl__who">Dans Paris</span><span class="rtt-pl__ti">Deux gares</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Faciles à glisser dans une journée en ville.</p><ol class="rtt-pl__l rtt-tr__l">'
               + tli('2 au 18 déc.', '#' + GDE, 'Marché de Noël alsacien de la gare de l’Est', 'Paris 10e', 'Sous un chapiteau chauffé sur le parvis, à deux pas des quais d’où partent les trains pour Strasbourg.')
               + tli('12 et 13 déc.', '#ev-paris-grrrande-marche-de-noel-du-hasard-ludique', 'Marché de Noël du Hasard Ludique', 'Paris 18e', 'Dans l’ancienne gare Saint-Ouen de la Petite Ceinture, la ligne qui faisait le tour de Paris. Les vieux rails sont juste à côté.')
               + '</ol></div></details>'
               '<details class="rtt-pl__d" data-tr="far"><summary><span class="rtt-pl__who">À la journée</span><span class="rtt-pl__ti">Vapeur, petit train de marché et trains miniatures</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">De 30 minutes à environ 1 h 30 de Paris.</p><ol class="rtt-pl__l rtt-tr__l">'
               + tli('12 et 13 déc.', 'https://www.ajecta.fr/?page_id=6330', 'Train du Père Noël de l’AJECTA', 'Longueville, Seine-et-Marne', 'Un train à vapeur tiré par la locomotive 140 C 231, près de Provins. Les deux dates 2026 affichent complet : notez-le pour 2027.')
               + tli('5 et 6 déc.', '#ev-le-mesnil-le-roi-march-de', 'Marché de Noël du Mesnil-le-Roi', 'Le Mesnil-le-Roi, Yvelines', 'Un marché de village avec un petit train gratuit pour les enfants.')
               + tli('Jusqu’au 3 janv.', '#ev-lancourt-la-nuit-des-g-ants', 'La Nuit des Géants à France Miniature', 'Élancourt, Yvelines', 'Le parc de la France miniature ouvre à la nuit tombée pour son parcours lumineux de Noël.')
               + '</ol></div></details></section>')
S['break'] = ('<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h"><p class="rtt-plan__k">Vacances de Noël</p><h2 id="rtt-break-h">Que faire à Paris avec les enfants du 26 au 30 décembre 2026</h2>'
              '<p class="rtt-plan__lede">Paris garde son Noël pendant toutes les vacances. La plupart des marchés et des patinoires vont jusqu’en janvier, et certaines sorties n’ouvrent qu’après Noël. Attention, le marché de Notre-Dame et le village de La Villette ferment le 27 décembre.</p><div class="rtt-plan__cols">'
              '<div class="rtt-plan__g rtt-plan__g--day"><h3>Samedi 26 et dimanche 27 décembre</h3><ul>'
              + gli('ev-paris-festival-du-merveilleux-2026', 'Festival du Merveilleux', 'le musée des Arts forains de Bercy ouvre pour son festival, du 26 décembre au 3 janvier.')
              + gli(VIL, 'Village de Noël de La Villette', 'son dernier week-end, avec la patinoire et la piste de luge.')
              + gli(ND, 'Marché de Noël de Notre-Dame', 'dernier jour le 27 décembre.')
              + '</ul></div><div class="rtt-plan__g rtt-plan__g--day"><h3>Du lundi 28 au mercredi 30 décembre</h3><ul>'
              + gli(GP, 'Le Grand Palais de Glace', 'tous les jours jusqu’au 6 janvier, plus calme le matin en semaine.')
              + gli(TU, 'Marché de Noël des Tuileries', 'ouvert tous les jours jusqu’au 3 janvier.')
              + gli('ev-paris-l-odyss-e-lumineuse-au', 'L’Odyssée Lumineuse au Parc floral', 'parcours lumineux jusqu’au 24 janvier.')
              + gli('ev-paris-casse-noisette-ballet-et-orchestre', 'Casse-Noisette au Palais des Congrès', 'ballet et orchestre, du 23 décembre au 10 janvier.')
              + '</ul></div></div></section>')
S['calm'] = ('<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h"><p class="rtt-plan__k">Au calme</p><h2 id="rtt-calm-h">Sorties de Noël plus calmes à Paris, adaptées aux sensibilités sensorielles</h2>'
             '<p class="rtt-plan__lede">Nous n’avons pas trouvé cette année de Père Noël adapté aux sensibilités sensorielles à Paris. Paris propose en revanche beaucoup de spectacles courts, en petite salle, pensés pour les bébés et les tout-petits, des heures du conte gratuites en bibliothèque et des matinées tranquilles sur les grandes patinoires.</p><div class="rtt-plan__cols">'
             '<div class="rtt-plan__g"><h3>Courts et doux</h3><ul>'
             + gli('ev-paris-le-reve-d-un-doudou-pour-noel', 'Le Rêve d’un doudou pour Noël', '35 minutes, dès 1 an, dans une petite salle.')
             + gli('ev-paris-le-noel-des-fees', 'Le Noël des fées', '30 minutes à 10 h 30, dès 1 an.')
             + gli('ev-paris-1-noel-2-coccinelle-s', '1 Noël 2 Coccinelle(s)', 'pas de musique forte, et le père Noël n’apparaît jamais sur scène.')
             + '</ul></div><div class="rtt-plan__g"><h3>Calmes et gratuits</h3><ul>'
             + gli('ev-paris-le-calendrier-histoires', 'Le calendrier à histoires', 'des histoires en bibliothèque, du mardi au samedi jusqu’au 19 décembre.')
             + gli('ev-paris-racontages-de-no-l', 'Racontages de Noël', 'samedi 19 décembre à la bibliothèque Gutenberg.')
             + gli(GP, 'Le Grand Palais de Glace, session du matin', 'un espace réservé aux plus jeunes patineurs.')
             + '</ul></div></div></section>')
hist = ('<section class="h rtt-hist"><p class="rtt-hist__k">Un peu d’histoire</p><h2>L’histoire de Noël à Paris</h2>'
        '<p class="rtt-hist__lede">Le sapin est arrivé tard à Paris, et ce sont les grands magasins, plus que les églises, qui ont rendu la ville célèbre à Noël. Voici les dates derrière ce que votre famille va voir.</p>'
        '<details class="rtt-hist__d" data-open-ad><summary>' + ''.join(f'<span class="rtt-hist__y0">{y}</span>' for y in ['1837', '1890', '1909', '1962', '1976', '2026'])
        + f'<span class="rtt-hist__go"><span class="rtt-hist__more"></span>{SVG}</span></summary><div class="rtt-hist__body">'
        '<h3 data-y="1837">Un sapin aux Tuileries</h3><p>Un sapin a été dressé à Versailles en 1738, puis au palais des Tuileries en 1837, sans lancer la mode. Le sapin entre vraiment dans les foyers parisiens après 1871, quand de nombreux Alsaciens s’installent dans la capitale avec leur tradition.</p>'
        '<h3 data-y="1890">La bûche de Noël</h3><p>Le pâtissier Pierre Lacam publie une recette de bûche en 1890 et l’attribue à un pâtissier de la maison Quillet, rue de Buci. Les boulangers parisiens la diffusent, et elle termine encore la plupart des réveillons.</p>'
        '<h3 data-y="1909">Les premières vitrines de Noël</h3><p data-ad-after>Le Bon Marché décore ses vitrines spécialement pour Noël en 1909, une idée vite copiée par ses concurrents. En 1912, les Galeries Lafayette illuminent leur façade pour les fêtes.</p>'
        f'<ul class="rtt-hist__cards"><li>{evp(BM, "Village de Noël du Bon Marché")} : le magasin qui a lancé la tradition.</li><li>{evp(GL, "Vitrines et sapin des Galeries Lafayette")} : les vitrines 2026 de Jean-Charles de Castelbajac.</li></ul>'
        '<h3 data-y="1962">Les lettres au père Noël</h3><p>Une postière, Magdeleine Homo, commence à répondre aux lettres des enfants au père Noël dans les années 1950. En 1962, le ministère des Postes officialise le secrétariat du père Noël, et La Poste répond toujours gratuitement.</p>'
        '<h3 data-y="1976">Le sapin géant sous la Coupole</h3><p>En 1976, les Galeries Lafayette installent pour la première fois sous leur Coupole un sapin en aluminium de 23 mètres orné de 160 boules argentées. Un nouveau sapin s’y dresse chaque Noël depuis.</p>'
        '<h3 data-y="2026">Le retour du marché des Champs-Élysées</h3><p>Le 22 novembre 2026, Cate Blanchett a lancé les illuminations des Champs-Élysées, et le marché de Noël de l’avenue est revenu après presque dix ans d’absence, avec environ 200 chalets entre le Rond-Point et la place de la Concorde.</p>'
        '<h3 data-y="Aujourd’hui">Les traditions aujourd’hui</h3><ul class="rtt-hist__cards">'
        '<li><b>Les vitrines :</b> Galeries Lafayette, Printemps, Bon Marché et Samaritaine changent de thème chaque année.</li>'
        '<li><b>Le réveillon :</b> le grand repas du 24 décembre au soir, souvent huîtres, saumon ou foie gras, puis dinde aux marrons.</li>'
        '<li><b>La galette des rois :</b> le 6 janvier, une fève cachée désigne le roi ou la reine du jour.</li>'
        '<li><b>Une seconde vie pour le sapin :</b> du 26 décembre au 20 janvier, Paris collecte les sapins et les transforme en paillage pour ses jardins.</li></ul>'
        '<h3 data-y="Pour les enfants">Le saviez-vous ?</h3><p>Les sapins de Noël parisiens finissent dans les parcs. Depuis 2007, la Ville en a collecté plus de 1,2 million et les a broyés pour protéger les plantes de ses jardins.</p></div></details>')
QA = [
 ('Paris vaut-il le voyage à Noël avec des enfants ?', 'Oui. Les vitrines, le sapin géant sous la Coupole des Galeries Lafayette, les illuminations des Champs-Élysées et la plupart des marchés sont gratuits, et il y a des patinoires, des guignols et des sorties à la journée comme Disneyland Paris. Beaucoup des meilleurs moments sont des promenades du soir qui ne coûtent rien.'),
 ('Quand ouvrent les marchés de Noël de Paris en 2026 ?', 'Les Tuileries du 14 novembre au 3 janvier, les Champs-Élysées du 22 novembre au 4 janvier, Notre-Dame du 26 novembre au 27 décembre, La Villette du 28 novembre au 27 décembre, puis la tour Eiffel et l’Hôtel de Ville à partir des 4 et 5 décembre jusqu’au début de janvier.'),
 ('Quel marché de Noël parisien choisir avec de jeunes enfants ?', 'La Villette a une patinoire, une piste de luge, une grande roue et le Père Noël les 13, 20 et 23 décembre. Les Tuileries ont des manèges et une grande roue. Le village de l’Hôtel de Ville a un carrousel gratuit pour les enfants.'),
 ('Le marché de Noël des Champs-Élysées est-il de retour en 2026 ?', 'Oui. Après presque dix ans d’absence, il a rouvert le 22 novembre 2026 avec environ 200 chalets entre le Rond-Point des Champs-Élysées et la place de la Concorde, jusqu’au 4 janvier 2027.'),
 ('Quand les illuminations des Champs-Élysées sont-elles allumées en 2026 ?', 'Elles ont été lancées le soir du 22 novembre 2026 et restent allumées jusqu’au début de janvier. Le meilleur moment est vers 17 h, à la tombée de la nuit.'),
 ('Où voir les plus belles vitrines de Noël à Paris ?', 'Galeries Lafayette et Printemps, côte à côte boulevard Haussmann, puis le Bon Marché rue de Sèvres et la Samaritaine près du Pont-Neuf. Toutes se regardent gratuitement depuis le trottoir.'),
 ('Où est le sapin géant de Paris ?', 'Sous la Coupole des Galeries Lafayette Haussmann, 40 boulevard Haussmann. En 2026, c’est un immense sapin en feutre imaginé avec Jean-Charles de Castelbajac, installé depuis le 10 novembre.'),
 ('Quand ouvre la patinoire du Grand Palais en 2026 ?', 'Du 12 décembre 2026 au 6 janvier 2027, tous les jours en trois sessions : 10 h à 13 h, 14 h à 19 h et 20 h à 2 h. Billets uniquement en ligne, patins compris. Fermeture à 18 h les 24 et 31 décembre.'),
 ('Y a-t-il des patinoires gratuites à Paris à Noël ?', 'La petite patinoire sur le toit du Printemps Haussmann est gratuite sur réservation, et Montmorency propose une patinoire de glace naturelle gratuite jusqu’au 3 janvier. La plupart des autres, dont le Grand Palais, La Défense et les Galeries Lafayette, sont payantes.'),
 ('Où rencontrer le Père Noël à Paris ?', 'Au marché de Noël de La Défense, à Bercy Village les samedis après-midi de décembre, au village de La Villette les 13, 20 et 23 décembre, et à Disneyland Paris. Plusieurs petits théâtres terminent aussi leur spectacle de Noël par une visite du Père Noël.'),
 ('Que faire à Paris les 24 et 25 décembre avec des enfants ?', 'Certains théâtres jouent la veille et le jour de Noël, comme La Petite Fille et le Père Noël à la Comédie Saint-Michel. Les grandes patinoires et les marchés ouvrent avec des horaires réduits les 24 et 31 décembre : vérifiez chaque fiche.'),
 ('Les spectacles de Noël sont-ils trop longs pour les tout-petits ?', 'Non, beaucoup sont faits pour eux : 30 à 40 minutes, en petite salle, dès 1 an, comme Le Noël des fées ou Le Rêve d’un doudou pour Noël. Les séances du matin évitent la sieste.'),
 ('D’où vient la bûche de Noël ?', 'Une recette publiée en 1890 par le pâtissier Pierre Lacam l’attribue à une pâtisserie parisienne de la rue de Buci. Les boulangers de Paris l’ont ensuite diffusée dans toute la France.'),
 ('Comment écrire au père Noël depuis la France ?', 'Adressez l’enveloppe au Père Noël, notez au dos le nom et l’adresse de l’enfant et postez-la avant le 22 décembre environ. La Poste répond gratuitement depuis 1962.'),
]
SRC = [
 ('https://parisjetaime.com/article/les-marches-de-noel-paris-a018', 'Les marchés de Noël 2026 à Paris', 'Paris je t’aime, office du tourisme de Paris'),
 ('https://parisjetaime.com/eng/article/christmas-windows-displays-big-department-stores-paris-a939', 'Les vitrines de Noël des grands magasins', 'Paris je t’aime'),
 ('https://www.paris.fr/evenements/edition-2026-de-la-magie-de-noel-des-tuileries-127134', 'Édition 2026 de la Magie de Noël des Tuileries', 'paris.fr'),
 ('https://fr.euronews.com/2026/11/23/les-champs-elysees-silluminent-pour-les-fetes-et-retrouvent-leur-marche-de-noel', 'Les Champs-Élysées s’illuminent et retrouvent leur marché de Noël', 'Euronews'),
 ('https://www.ajecta.fr/?page_id=6330', 'Programme 2026, Trains du Père Noël', 'AJECTA'),
 ('https://www.paris.fr/pages/le-sapin-ce-heros-du-mois-de-decembre-16150', 'Petites et grandes histoires du sapin de Noël', 'paris.fr'),
 ('https://www.paris.fr/pages/ces-5-patisseries-ont-ete-inventees-a-paris-33339', 'Ces 5 pâtisseries ont été inventées à Paris', 'paris.fr'),
 ('https://www.sortiraparis.com/actualites/noel-et-fetes/articles/267798-histoire-traditions-francaises-vitrines-noel-paris-grand-magasin', 'Histoire des vitrines de Noël des grands magasins', 'Sortir à Paris'),
 ('https://www.connexionfrance.com/article/French-news/Letters-from-Santa-a-French-idea', 'Letters from Santa a French idea', 'The Connexion'),
 ('https://www.paris.fr/pages/recyclons-nos-sapins-3193', 'Où déposer son sapin après Noël ?', 'paris.fr'),
]
faqhtml = ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in QA)
S['hist'] = hist + (f'<h2 id="history-faq">Questions sur Noël à Paris</h2><details class="rtt-faqbox" data-open-ad><summary><span class="rtt-faqbox__q">Vous cherchez une réponse ?</span>'
                    f'<span class="rtt-faqbox__n">{len(QA)} questions</span><span class="rtt-faqbox__go">{SVG}</span></summary><div class="rtt-post__faq">{faqhtml}</div></details></section>')
S['histfaq_ld'] = [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in QA]
S['src'] = ('<details class="rtt-src" style="margin:32px 0 12px;padding:10px 0 0;border-top:1px solid #ece6dc;color:#7a6f63"><summary style="cursor:pointer;font-size:13px;font-weight:600;color:#7a6f63;list-style-position:inside">Sources</summary><ol style="margin:8px 0 0 18px;padding:0;font-size:13px;line-height:1.55;color:#7a6f63">'
            + ''.join(f'<li><a href="{html.escape(u)}" target="_blank" rel="noopener" style="color:#7a6f63">{esc(t)}</a>, {esc(o)}</li>' for u, t, o in SRC) + '</ol></details>')
PAGE = 'https://www.rallytakesthetrain.com/noel-avec-les-enfants/paris'
def eid(c): return PAGE + '#event-' + c[3:]
def il(ids, name=None, lid=None):
    d = {"@type": "ItemList"}
    if lid: d["@id"] = PAGE + '#' + lid
    if name: d["name"] = name
    d["numberOfItems"] = len(ids); d["itemListElement"] = [{"@type": "ListItem", "position": i + 1, "item": {"@id": eid(c)}} for i, c in enumerate(ids)]
    return d
def trip(k, name, desc, who, ids): return {"@type": "TouristTrip", "@id": PAGE + '#trip-' + k, "name": name, "description": desc, "touristType": who, "itinerary": il(ids), "inLanguage": "fr-FR"}
TRIPS = [trip('kids', 'Une journée de Noël à Paris avec les enfants', 'Carrousel de l’Hôtel de Ville, marché de Notre-Dame, vitrines du boulevard Haussmann et Tuileries.', 'Familles avec jeunes enfants', [HDV, ND, GL, TU]),
         trip('family', 'Une journée de Noël à Paris en famille', 'Patinoire du Grand Palais, marché et illuminations des Champs-Élysées, place de l’Étoile.', 'Familles avec grands-parents', [GP, CE, 'ev-paris-noel-a-la-maison-du-danemark', GA]),
         trip('date', 'Une soirée de Noël à Paris à deux', 'Bon Marché, Saint-Germain-des-Prés et le Grand Palais en nocturne.', 'Couples', [BM, SG, GP])]
LISTS = [(['ev-paris-festival-du-merveilleux-2026', VIL, ND, GP, TU, 'ev-paris-l-odyss-e-lumineuse-au', 'ev-paris-casse-noisette-ballet-et-orchestre'], 'Que faire à Paris avec les enfants du 26 au 30 décembre 2026', 'break'),
         (['ev-paris-le-reve-d-un-doudou-pour-noel', 'ev-paris-le-noel-des-fees', 'ev-paris-1-noel-2-coccinelle-s', 'ev-paris-le-calendrier-histoires', 'ev-paris-racontages-de-no-l', GP], 'Sorties de Noël plus calmes à Paris', 'calm'),
         ([GDE, 'ev-paris-grrrande-marche-de-noel-du-hasard-ludique', 'ev-le-mesnil-le-roi-march-de', 'ev-lancourt-la-nuit-des-g-ants'], 'Trains de Noël à Paris et autour', 'trains')]
G = TRIPS + [il(ids, n, lid) for ids, n, lid in LISTS]
S['planld'] = '<script type="application/ld+json" id="rtt-plan-ld">' + json.dumps({"@context": "https://schema.org", "@graph": G}, ensure_ascii=False) + '</script>'
text = html.unescape(re.sub(r'<[^>]+>', ' ', ''.join(v for k, v in S.items() if isinstance(v, str) and k not in ('planld', 'src'))))
for w in ['magique', 'féerique', 'féérique', 'inoubliable', 'incontournable', 'au cœur de', 'petits et grands', '!', '—', '–', ' - ']:
    assert w not in text.lower(), (w, text[max(0, text.lower().find(w) - 80): text.lower().find(w) + 80])
FR_D = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
for dn, day in re.findall(r'\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (\d{1,2}) décembre', text.lower()):
    assert FR_D[datetime.date(2026, 12, int(day)).weekday()] == dn, (dn, day)
for h in re.findall(r'href="#(ev-[^"]+)"', ''.join(v for v in S.values() if isinstance(v, str))): assert h in BY, h
json.dump(S, open('/home/claude/paris/sections_fr.json', 'w'), ensure_ascii=False)
print('ok', {k: len(v) for k, v in S.items()})
