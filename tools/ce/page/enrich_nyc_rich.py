#!/usr/bin/env python3
"""NYC church pages up to the Trinity Wall Street level (Dec 7 2026).
Sets, per church: stream (which services stream, and where), watch, svc_links, svc_notes, langs, also, families (where missing),
church_page, area, nearby_events, train_tip, rally_says, website_label, ready. Facts come from each church's own pages and its own
YouTube channel, read Dec 7 2026; every source URL is in the data itself (svc_links, also[].url, stream.basis, families.links).
area / nearby_events / train_tip / rally_says / website_label are ours. Writes the Saint Augustine and Saint Francis Xavier profile too.
Re-run is safe: it replaces only the keys it sets. Then: python3 tools/ce/profiles_sql.py and load tools/ce/out/profiles.sql."""
import json, os, math, re
here = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(here, 'profiles')
city = json.load(open(os.path.join(here, 'city_profiles', 'new-york-ny.json')))
L = lambda label, url: {'label': label, 'url': url}
A = lambda when, what, where, url=None, note='': dict(when=when, what=what, where=where, note=note, **({'url': url} if url else {}))

# church coordinates (same as ce_churches) for the nearby events
GEO = {
    'cathedral-of-st-john-the-divine-new-york-ny': (40.80306, -73.96371), 'christ-church-nyc-united-methodist-new-york-ny': (40.7638795, -73.9696528),
    'church-of-the-heavenly-rest-new-york-ny': (40.783806, -73.9585431), 'hope-church-nyc-new-york-ny': (40.7287756, -73.9831231),
    'marble-collegiate-church-new-york-ny': (40.74538, -73.98688), 'plymouth-church-brooklyn-ny': (40.69976, -73.99363),
    'saint-peters-church-new-york-ny': (40.7586362, -73.9706764), 'saint-thomas-church-fifth-avenue-new-york-ny': (40.7605, -73.97586),
    'st-bartholomews-church-new-york-ny': (40.75724, -73.97385), 'the-brick-presbyterian-church-new-york-ny': (40.78351, -73.95486),
    'the-church-of-the-holy-trinity-new-york-ny': (40.77895, -73.9504), 'the-first-baptist-church-in-the-city-of-new-york-ny': (40.7842704, -73.9802365),
    'the-riverside-church-new-york-ny': (40.81189, -73.96352), 'saint-augustine-saint-francis-xavier-brooklyn-ny': (40.67868, -73.97585),
}


def miles(a, b):
    r = 3958.8; p1, p2 = math.radians(a[0]), math.radians(b[0]); dp = p2 - p1; dl = math.radians(b[1] - a[1])
    return 2 * r * math.asin(math.sqrt(math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2))


def nearby(cid, n=3):
    me = GEO[cid]; ev = sorted(city['events'], key=lambda e: miles(me, (e['lat'], e['lng'])))[:n]
    out = []
    for e in ev:
        m = miles(me, (e['lat'], e['lng']))
        dist = 'a few minutes on foot' if m < 0.35 else 'about %s miles away' % ('%.1f' % m).rstrip('0').rstrip('.') if m >= 1.05 else 'about %.1f miles away' % m
        out.append({k: e[k] for k in ('title', 'url', 'when', 'where', 'tag')} | {'note': e['note'] + ', ' + dist})
    return out


D = {}

D['cathedral-of-st-john-the-divine-new-york-ny'] = dict(
    church_page='https://stjohndivine.org/spiritual-life/advent-christmas-service-schedule-2026/', website_label='stjohndivine.org',
    svc_links={'16:00': 'https://www.stjohndivine.org/uploads/uploads/Cathedral-Holiday-Programming-Press-Release-1792600627.pdf',
               '22:30': 'https://stjohndivine.org/calendar/58070/christmas-eve-festal-eucharist'},
    svc_notes={'16:00': "Lessons and Carols with giant pageant puppets, back at the cathedral for the first time since 2018, retelling Mary and Joseph's journey to Bethlehem. The cathedral calls it a spectacle for all ages.",
               '22:30': "Prelude music from 10 PM, then the Festal Eucharist at 10:30. The Bishop of New York, the Rt. Rev. Matthew F. Heyd, preaches, and the Cathedral Choirs and Orchestra sing anthems and carols. No passes are needed."},
    langs={},
    stream={'channel_id': 'UCMkEmTeCUErK3y2cwftQCDg', 'channel_url': 'https://www.youtube.com/@CathedralSaintJohn', 'videos_url': 'https://stjohndivine.org/watch-listen',
            'videos_label': 'Watch and listen on the cathedral site', 'services': ['16:00', '22:30'],
            'basis': "The cathedral says all of its Christmas services are offered in person and by livestream, and both Christmas Eve services are scheduled on its YouTube channel.",
            'regular': "Past services stay on the cathedral's YouTube channel and its Watch and Listen page."},
    watch={'url': 'https://stjohndivine.org/watch-listen', 'label': "The cathedral's Watch and Listen page", 'note': ''},
    also=[A('Fri, Dec 11 · 7:00 PM', 'The Joy of Christmas: Gloria in Excelsis', 'The Cathedral', None, 'Cathedral Choirs and Orchestra, carols for all to sing. Tickets $55 to $125'),
          A('Sat, Dec 12 · 4:00 PM', 'The Joy of Christmas: Gloria in Excelsis', 'The Cathedral', None, 'The afternoon performance, for the Cathedral Choristers\' 125th anniversary'),
          A('Dec 17 to Feb 7', 'Consejos de las Estrellas by Guadalupe Maravilla', 'Synod Hall', None, 'Nearly 100 new sculptures and woven pieces, with free sound baths and toy drives'),
          A('Fri, Dec 25 · 10:30 AM', 'Christmas Day Holy Eucharist', 'The Cathedral', None, 'In person and livestreamed'),
          A('Thu, Dec 31 · 7:00 PM', 'New Year\'s Eve Concert for Peace', 'The Cathedral', None, 'Tickets $50 to $155, followed by the Watchnight service at 11 PM')],
    families={'title': 'For families with children', 'paras': [
        "Choose the 4 PM Lessons and Carols. The cathedral says giant pageant puppets return for it, made by puppeteer James W. Wojtal Jr. and directed by Ed Valentine, a Sesame Street writer with four Daytime Emmy Awards, to tell the story of the journey to Bethlehem.",
        "No passes or reservations are needed for any Christmas service, and the 4 PM service streams live too, so a little one who naps late can still watch from home."],
        'links': [L('Cathedral holiday programming (PDF)', 'https://www.stjohndivine.org/uploads/uploads/Cathedral-Holiday-Programming-Press-Release-1792600627.pdf')]},
    train_tip="Take the 1 train uptown to Cathedral Parkway (110th Street), the way Rally would, then walk two blocks north on Amsterdam Avenue to the cathedral steps.",
    rally_says="Rally likes a church big enough to echo. Sit a little back from the front at the 4 PM service so small people can see the puppets come down the aisle.",
)

D['christ-church-nyc-united-methodist-new-york-ny'] = dict(
    website_label='christchurchnyc.online',
    svc_links={'16:00': 'https://www.christchurchnyc.online/events/christ-church-christmas-pageant-6l5zn-lmgle',
               '18:30': 'https://www.christchurchnyc.online/events/christmas-eve-service'},
    svc_notes={'16:00': "A service geared to families, with traditional carols and a short story time.",
               '18:30': "Music and scripture on the way to the manger, with a short message from the Rev. Dr. Eric Park. The church says a livestream will be available."},
    langs={},
    stream={'channel_id': 'UCaIEsxqUTD1GKGRdPiao9VQ', 'channel_url': 'https://www.youtube.com/@christchurchnyc', 'videos_url': 'https://www.youtube.com/@christchurchnyc',
            'services': ['18:30'], 'basis': "Christ Church's event page for the 6:30 PM service says a livestream will be available.",
            'regular': "Last year both its family service and its evening service went out live on its YouTube channel."},
    watch={'url': 'https://www.youtube.com/@christchurchnyc', 'label': 'Christ Church NYC on YouTube', 'note': ''},
    train_tip="Take the 4, 5, 6, N, R or W to Lexington Avenue and 59th Street, the way Rally would, and walk one block west to Park Avenue.",
    rally_says="Rally's tip for the 4 PM family service: let the kids pick a seat on the aisle. Story time goes better when nobody has to climb over a grown up.",
)

D['church-of-the-heavenly-rest-new-york-ny'] = dict(
    church_page='https://www.heavenlyrest.org/calendar/christmas-eve-holy-eucharist', website_label='heavenlyrest.org',
    svc_links={'20:30': 'https://www.heavenlyrest.org/calendar/christmas-eve-holy-eucharist'},
    svc_notes={'20:30': "Holy Eucharist with a choral prelude, starting at 8:30 PM and running until about 9:45. The church says all are welcome."},
    langs={},
    stream={'channel_id': 'UCQzcFdTPvcwQo9GFtROK5AA', 'channel_url': 'https://www.youtube.com/@churchoftheheavenlyrest', 'videos_url': 'https://www.heavenlyrest.org/sunday-service-livestream',
            'videos_label': 'Sunday service livestream', 'services': [],
            'basis': "Heavenly Rest has not said on its Christmas Eve page whether this year's service will stream.",
            'regular': "Last year it streamed its Christmas Eve Eucharist and two children's pageants on YouTube, and it streams Sunday worship every week."},
    watch={'url': 'https://www.heavenlyrest.org/sunday-service-livestream', 'label': 'Heavenly Rest Sunday service livestream', 'note': ''},
    also=[A('Sun, Dec 13 · 5:00 PM', 'Traditional Nine Lessons and Carols', 'Church of the Heavenly Rest', 'https://www.heavenlyrest.org/calendar?view=calendar&month=12-2026', 'Candlelit, with the Choir, Choristers, organ and handbells, and a reception after'),
          A('Through Sun, Dec 13', 'Toy Drive', 'Welcome Table, the Nave', 'https://www.heavenlyrest.org/calendar?view=calendar&month=12-2026', '150 stars on the tree, each a gift for a child served by a partner group'),
          A('Fri, Dec 25', 'Christmas Day Rite II Holy Eucharist', 'Church of the Heavenly Rest', 'https://www.heavenlyrest.org/calendar/rite-ii-holy-eucharist-5-ra7p5-4xhpl-66xam-xrpfw-e6nr5-69ekg-7ynpa-36p7p-2kydd')],
    families={'title': 'For families with children', 'paras': [
        "Heavenly Rest has not listed a children's pageant for Christmas Eve 2026 yet. Last year it held two, at 3:30 and 5 PM, and its 5 PM pageant was the 56th annual one, so check the church calendar closer to the day.",
        "Before Christmas, the candlelit Lessons and Carols on Sunday, December 13 at 5 PM brings in the Choristers and the handbells, with a reception after."],
        'links': [L('Heavenly Rest: December calendar', 'https://www.heavenlyrest.org/calendar?view=calendar&month=12-2026'), L('Children, Youth and Family', 'https://www.heavenlyrest.org/children-youth-family')]},
    ready=["The choral prelude starts the service at 8:30 PM, so arrive a little before"],
    train_tip="Take the 6 train to 86th Street or 96th Street, the way Rally would, then cross to Fifth Avenue at 90th Street, right by Central Park.",
    rally_says="Rally says the walk up Fifth Avenue along the park is half the fun. Bundle up, because the wind off the reservoir is no joke in December.",
)

D['hope-church-nyc-new-york-ny'] = dict(
    website_label='hopechurchnyc.org',
    svc_links={'16:00': 'https://www.hopechurchnyc.org/christmas', '17:30': 'https://www.hopechurchnyc.org/christmas'},
    svc_notes={'16:00': "At Hope East Village. A nursery is offered, and kids and tots are invited to join the service.",
               '17:30': "The same Christmas Eve service at Hope East Village, with a nursery and kids and tots welcome in the service."},
    langs={},
    stream={'channel_id': 'UCzsVimQB0mZmxMl1zL_wV2g', 'channel_url': 'https://www.youtube.com/@HopeEastVillage', 'videos_url': 'https://www.youtube.com/@HopeEastVillage',
            'services': [], 'basis': "Hope's Christmas page does not say whether its Christmas Eve services will stream.",
            'regular': "Last year's Christmas Eve candlelight service from Hope East Village is on the Hope East Village YouTube channel."},
    watch={'url': 'https://www.youtube.com/@HopeEastVillage', 'label': 'Hope East Village on YouTube', 'note': ''},
    also=[A('Sun, Dec 20 · 11:00 AM', 'All Hope Christmas Service', 'Hope West Side', 'https://www.hopechurchnyc.org/christmas', 'Kids and tots offered, with a community lunch after'),
          A('Sun, Dec 27 · 9:30 and 11:30 AM', 'All Hope Services', 'Hope Midtown', 'https://www.hopechurchnyc.org/christmas', 'Nursery offered, and kids programming for families who want it')],
    families={'title': 'For families with children', 'paras': [
        "Both Christmas Eve services, at 4:00 and 5:30 PM, are at Hope East Village. Hope says a nursery is offered and that kids and tots are invited to join the service, so this is a night to keep the family together.",
        "If you would rather have a separate kids program, the All Hope service at Hope West Side on Sunday, December 20 offers kids and tots programs and a lunch after."],
        'links': [L('Hope Church NYC: Christmas services', 'https://www.hopechurchnyc.org/christmas')]},
    ready=["Both Christmas Eve services are at Hope East Village, not the West Side or Midtown locations"],
    train_tip="Take the L train to First Avenue, the way Rally would, and walk a few blocks south to East 11th Street.",
    rally_says="Rally thinks the 4 PM service is the one for small paws. It is early enough to be home for dinner and the nursery is right there if someone needs a break.",
)

D['marble-collegiate-church-new-york-ny'] = dict(
    church_page='https://www.marblechurch.org/advent', website_label='marblechurch.org',
    svc_links={'18:30': 'https://www.marblechurch.org/advent'},
    svc_notes={'18:30': "Christmas Eve worship called A Future Begins Here, with a meditation by Dr. Michael Bos. A prelude for brass, choir and organ starts at 6:10 PM."},
    langs={},
    stream={'channel_id': 'UCkHWxzdPsVkdkdALKMBOhwQ', 'channel_url': 'https://www.youtube.com/@MarbleChurch', 'videos_url': 'https://www.marblechurch.org/watch',
            'videos_label': "Marble's Watch page", 'services': [],
            'basis': "Marble has not said on its Advent page whether Christmas Eve worship will stream.",
            'regular': "The church streams worship on its own Watch page."},
    watch={'url': 'https://www.marblechurch.org/watch', 'label': "Marble's Watch page", 'note': ''},
    also=[A('Sun, Dec 13 · 2:00 PM', 'A Marble Christmas Concert: Star of Wonder', 'Marble Collegiate Church', 'https://www.marblechurch.org/advent', 'Tickets $20'),
          A('Sun, Dec 13', 'Merry Merry Marble', 'Marble Collegiate Church', 'https://www.marblechurch.org/advent'),
          A('Wed, Dec 16', 'Online Christmas Tea Time', 'online', 'https://www.marblechurch.org/advent'),
          A('Sun, Dec 20', 'Christmas Pageant', 'Marble Collegiate Church', 'https://www.marblechurch.org/advent'),
          A('Sun, Dec 20', 'Caroling on Fifth', 'Fifth Avenue', 'https://www.marblechurch.org/advent'),
          A('Fri, Dec 25', 'Christmas Day Coffee', 'on Zoom', 'https://www.marblechurch.org/advent')],
    families={'title': 'For families with children', 'paras': [
        "Marble holds one Christmas Eve service, at 6:30 PM, with the brass, choir and organ prelude from 6:10. For the children's part of the season, look at the Sunday, December 20 pageant and Caroling on Fifth the same day, both on Marble's Advent page."],
        'links': [L('Marble Church: Advent and Christmas', 'https://www.marblechurch.org/advent')]},
    ready=["The prelude for brass, choir and organ starts at 6:10 PM, twenty minutes before the service"],
    train_tip="Take the N, R or W to 28th Street and Broadway, or the 6 to 28th Street, the way Rally would, then walk to Fifth Avenue at 29th Street.",
    rally_says="Rally's advice for Marble: come for the brass at 6:10. It is the part little ears remember on the train home.",
)

D['plymouth-church-brooklyn-ny'] = dict(
    embed={'src': 'https://boxcast.tv/view-embed/plymouth-church-sunday-worship-ffph6qefxppwo4swvqvk?showTitle=1&showDescription=0&showHighlights=0&showRelated=0&defaultVideo=next&market=smb&showDocuments=0&showIndex=0&showDonations=0', 'live': True, 'kind': 'boxcast', 'title': "Plymouth Church's own player", 'label': 'Live and upcoming services from Plymouth. Plays right here.', 'note': "This is the BoxCast player from Plymouth's Watch Worship page. At 3 PM and 6 PM on Christmas Eve it carries the service live."},
    church_page='https://www.plymouthchurch.org/advent-and-christmas', website_label='plymouthchurch.org',
    svc_links={'15:00': 'https://www.plymouthchurch.org/advent-and-christmas', '18:00': 'https://www.plymouthchurch.org/advent-and-christmas', '22:00': 'https://www.plymouthchurch.org/advent-and-christmas'},
    svc_notes={'15:00': "A family service for all ages, with carols, the Christmas story and a visit to the nativity. Plymouth streams it on its Watch Worship page.",
               '18:00': "The evening celebration, built on this year's Advent theme of listening for the whisper of God with us. Also streamed on the Watch Worship page.",
               '22:00': "A quiet service that remembers the silent night beyond the noise of Christmas, with candles, communion and the story of Christ's birth."},
    langs={},
    stream={'channel_url': 'https://www.plymouthchurch.org/watch-worship', 'videos_url': 'https://vimeo.com/showcase/6718595', 'videos_label': 'Past services on Vimeo',
            'services': ['15:00', '18:00'],
            'basis': "Plymouth says its 3:00 PM Children's Service and 6:00 PM Celebration of Christmas Eve will be livestreamed on its Watch Worship page.",
            'regular': "The 10:00 PM Candlelight Communion is not listed as streamed."},
    watch={'url': 'https://www.plymouthchurch.org/watch-worship', 'label': "Plymouth's Watch Worship page", 'note': 'Plymouth streams on its own site, not on YouTube.'},
    also=[A('Sun, Dec 13 · 6:00 PM', 'A Service of Lessons and Carols', 'Sanctuary', 'https://www.plymouthchurch.org/advent-and-christmas', "Plymouth's Choir with a chamber orchestra, a 94 year tradition, refreshments after"),
          A('Through Tue, Dec 15', 'Annual Toy Drive for Colony Houses South Brooklyn', 'Plymouth Church', 'https://www.plymouthchurch.org/toy-drive', 'The goal is 200 toys'),
          A('Sun, Dec 20 · 6:00 PM', 'Whispers of Comfort: A Service for Grief at Christmas', 'Sanctuary', 'https://www.plymouthchurch.org/advent-and-christmas', 'A quiet service for anyone carrying loss this season'),
          A('Dec 21 · 1:00 PM', 'Christmas Caroling in the Neighborhood', 'Meet in Beecher Garden', 'https://www.plymouthchurch.org/advent-and-christmas', 'Carolers of all ages, hot chocolate at the Parsonage after. The page calls it Sunday, Dec 21, which is a Monday, so check the day')],
    families={'title': 'For families with children', 'paras': [
        "The 3 PM Children's Service is the one for families. Plymouth says it is meant for all ages, with carols, the Christmas story and a visit to the nativity, and it streams live if you are watching from home.",
        "Before Christmas Eve, Plymouth invites carolers of all ages to sing through Brooklyn Heights from Beecher Garden, with hot chocolate at the Parsonage after."],
        'links': [L('Plymouth Church: Advent and Christmas', 'https://www.plymouthchurch.org/advent-and-christmas')]},
    train_tip="Take the 2 or 3 to Clark Street, the way Rally would. It is the closest stop, a short walk through the quiet streets of Brooklyn Heights.",
    rally_says="Rally loves a church with history. Before the late service, walk to the Promenade for the skyline, then come back for candles and a silent night.",
)

D['saint-peters-church-new-york-ny'] = dict(
    church_page='https://www.saintpeters.org/parish-life/christmas-2026', website_label='saintpeters.org',
    svc_links={'17:00': 'https://www.saintpeters.org/parish-life/christmas-2026', '22:30': 'https://www.saintpeters.org/parish-life/christmas-2026'},
    svc_notes={'17:00': "Christmas Eve Vespers: a Christmas from Around the World festival of readings and carols with Saint Peter's Choir and jazz singer Tabreeca Woodside.",
               '22:30': "The English-language Solemn ChristMass, Saint Peter's Midnight Mass."},
    langs={},
    stream={'channel_id': 'UC7BEBQrz2YjTBgKs_ieUIxg', 'channel_url': 'https://www.youtube.com/@SaintPetersNYC', 'videos_url': 'https://www.youtube.com/@SaintPetersNYC',
            'services': [], 'basis': "Saint Peter's has not said on its Christmas page whether this year's services will stream.",
            'regular': "Last year its 10:30 PM Solemn ChristMass went out live on its YouTube channel."},
    watch={'url': 'https://www.youtube.com/@SaintPetersNYC', 'label': "Saint Peter's on YouTube", 'note': ''},
    also=[A('Fri, Dec 11 · 7:00 PM', 'Misa en Español: Nuestra Señora de Guadalupe', "Saint Peter's Church", 'https://www.saintpeters.org/parish-life/christmas-2026'),
          A('Sun, Dec 13 · 12:00 PM', 'Hanging of the Greens Party', "Saint Peter's Church", 'https://www.saintpeters.org/parish-life/christmas-2026', 'After the bilingual Mass at 11'),
          A('Sun, Dec 20 · 5:00 PM', 'Jazz Vespers with Hector Martignon', "Saint Peter's Church", 'https://www.saintpeters.org/parish-life/christmas-2026'),
          A('Fri, Dec 25 · 11:00 AM', 'Christmas Day Solemn ChristMass', "Saint Peter's Church", 'https://www.saintpeters.org/parish-life/christmas-2026'),
          A('Sun, Dec 27 · 11:00 AM', 'Bilingual Carol Mass for Hope', "Saint Peter's Church", 'https://www.saintpeters.org/parish-life/christmas-2026'),
          A('Sun, Jan 3 · 12:00 PM', 'Three Kings Party', "Saint Peter's Church", 'https://www.tickettailor.com/events/saintpeterschurch/2531278', 'Reserve a free ticket, a large crowd is expected')],
    families={'title': 'For families with children', 'paras': [
        "Saint Peter's does not mark a Christmas Eve service as a children's service. The 5 PM Vespers is the early one, a festival of carols and readings from around the world with jazz singer Tabreeca Woodside, which suits families who cannot stay up for the 10:30 PM Mass.",
        "After Christmas, the Three Kings Party on Sunday, January 3 follows the bilingual Mass. The church asks you to reserve a ticket because it expects a large crowd."],
        'links': [L("Saint Peter's: Advent, Christmas and Epiphany", 'https://www.saintpeters.org/parish-life/christmas-2026')]},
    train_tip="Take the E or M to Lexington Avenue and 53rd Street, the way Rally would. Saint Peter's sits right at that corner.",
    rally_says="Rally's pick at Saint Peter's is the 5 PM Vespers. Carols from around the world and a jazz singer in a church is a very New York way to start Christmas.",
)

D['saint-thomas-church-fifth-avenue-new-york-ny'] = dict(
    church_page='https://www.saintthomaschurch.org/events/categories/worship-services/', website_label='saintthomaschurch.org',
    svc_links={'16:00': 'https://www.saintthomaschurch.org/events/a-festival-of-nine-lessons-and-carols-2026-12-24-4/',
               '18:00': 'https://www.saintthomaschurch.org/events/christmas-eve-vigil-mass-2026-12-24/',
               '22:00': 'https://www.saintthomaschurch.org/events/procession-and-solemn-eucharist-of-the-nativity-2026-12-24/',
               '22:30': 'https://www.saintthomaschurch.org/events/procession-and-solemn-eucharist-of-the-nativity-2026-12-24/'},
    svc_notes={'16:00': "Sung by the Saint Thomas Choir of Men and Boys. Doors open to everyone at 3 PM, an hour before.",
               '18:00': "A sung Mass right after Lessons and Carols, by the Saint Thomas Consort, with Schubert's Mass in G and a sermon by Fr. Gioia. The church's schedule note says 5:45 PM while its event page says 6 PM, so come straight from the 4 PM service or arrive early.",
               '22:00': "Christmas music for the organ before Midnight Mass. Doors open at 9:30 PM.",
               '22:30': "The Procession and Solemn Eucharist of the Nativity, sung by the Saint Thomas Choir of Men and Boys, with a sermon by Fr. Turner."},
    langs={},
    stream={'channel_id': 'UCD5PxNswHJ1uQFKa5mk_d5A', 'channel_url': 'https://www.youtube.com/@SaintThomasChurch5thAvenue', 'videos_url': 'https://www.saintthomaschurch.org/livestream/',
            'videos_label': 'Livestream on the church site', 'services': ['16:00', '22:00', '22:30'],
            'basis': "Saint Thomas marks its 4 PM Lessons and Carols and its late Solemn Eucharist with its livestream icon in the 2026 service listing.",
            'regular': "Its YouTube channel carried both services live last Christmas Eve."},
    watch={'url': 'https://www.saintthomaschurch.org/livestream/', 'label': 'Saint Thomas livestream page', 'note': ''},
    also=[A('Sat, Dec 12 · 4:00 PM', 'The Blessing of the Crèche (The Nativity Story)', 'High Altar', 'https://www.saintthomaschurch.org/events/the-blessing-of-the-creche-the-nativity-story-2026-12-12/', 'An annual family service. Visiting children may come in their own Nativity costumes'),
          A('Sun, Dec 13 · 4:00 PM', 'Festal Evensong', 'High Altar', 'https://www.saintthomaschurch.org/events/festal-evensong-2026-12-13/', 'Sung by the Saint Thomas Choir of Men and Boys'),
          A('Wed, Dec 16 · 12:00 PM', 'A Service of Christmas Lessons and Carols', 'High Altar', 'https://www.saintthomaschurch.org/events/a-service-of-christmas-lessons-and-carols-2026-12-16/', 'Sung by the Saint Thomas Consort'),
          A('Wed, Dec 16 · 5:30 PM', 'Choral Evensong with the Choir of Clare College, Cambridge', 'High Altar', 'https://www.saintthomaschurch.org/events/choral-evensong-2026-12-16/'),
          A('Sun, Dec 20 · 4:00 PM', 'A Festival of Nine Lessons and Carols', 'High Altar', 'https://www.saintthomaschurch.org/events/a-festival-of-nine-lessons-and-carols-2026-12-20/', 'The same service as Christmas Eve, four days earlier'),
          A('Fri, Dec 25 · 11:00 AM', 'Procession and Solemn Eucharist of the Nativity', 'High Altar', 'https://www.saintthomaschurch.org/events/procession-and-solemn-eucharist-of-the-nativity-2026-12-25/', 'Sermon by Fr. Schultz')],
    families={'title': 'For families with children', 'paras': [
        "None of the Christmas Eve services at Saint Thomas is billed as a children's service, and the 4 PM and 10:30 PM services draw big crowds, with doors opening an hour before. For younger children, the 4 PM Lessons and Carols is the gentlest choice, and it streams live too.",
        "The family event to plan around is the Blessing of the Crèche on Saturday, December 12 at 4 PM, an annual family service where visiting children may come in their own Nativity costumes."],
        'links': [L('The Blessing of the Crèche', 'https://www.saintthomaschurch.org/events/the-blessing-of-the-creche-the-nativity-story-2026-12-12/')]},
    ready=["The church closes from 1 to 3 PM and from 6:30 to 9:30 PM on Christmas Eve, and doors open one hour before each service"],
    train_tip="Take the E or M to Fifth Avenue and 53rd Street, the way Rally would. You come up right at the church doors.",
    rally_says="Rally says get in line early at Saint Thomas. The doors open an hour before and the Choir of Men and Boys is worth every minute of the wait.",
)

D['st-bartholomews-church-new-york-ny'] = dict(
    website_label='stbarts.org',
    svc_links={'12:05': 'https://stbarts.org/worship/advent-and-christmastide/', '16:00': 'https://stbarts.org/christmas-pageant-2026/',
               '19:00': 'https://stbarts.org/worship/advent-and-christmastide/', '23:00': 'https://stbarts.org/worship/advent-and-christmastide/'},
    svc_notes={'12:05': "An intimate midday service with congregational carols.",
               '16:00': "Children tell the Christmas story, with St. Bartholomew's Choristers singing. No rehearsal is needed, and any child may take part, member or not.",
               '19:00': "All three choirs lead one of St. Bart's biggest services of the year. The choral prelude starts at 6:30 PM.",
               '23:00': "The same service as at 7 PM, with St. Bartholomew's Choir and St. Bart's Singers. St. Bart's says seats are easier to find at this one. Choral prelude from 10:30 PM."},
    langs={},
    stream={'channel_id': 'UCEhlkeXKAekLq29RXOYzpEw', 'channel_url': 'https://www.youtube.com/@STBARTSNYC', 'videos_url': 'https://stbarts.org/worship/livestream/',
            'videos_label': 'Livestream on the St. Bart\'s site', 'services': ['16:00', '19:00'],
            'basis': "St. Bart's lists a livestream for the 4:00 PM Christmas Pageant and Eucharist and the 7:00 PM Festival Eucharist, and both are scheduled on its YouTube channel.",
            'regular': "It also streams on Facebook and on its own livestream page."},
    watch={'url': 'https://stbarts.org/worship/livestream/', 'label': "St. Bart's livestream page", 'note': ''},
    also=[A('Tue, Dec 8 · 7:30 PM', 'A Joyous Christmas Concert', 'St. Bart\'s', 'https://onthestage.tickets/show/mid-manhattan-performing-arts-foundation-mmpaf/6aa580018566f6adb3014598/tickets#/productions-view', 'St. Bartholomew\'s Choir with the pipe organ. Tickets'),
          A('Thu, Dec 17 · 12:00 PM', 'Community Carols', 'St. Bart\'s', 'https://stbarts.org/worship/advent-and-christmastide/', 'Lessons and carols for people who work nearby, under an hour'),
          A('Thu, Dec 17 · 7:00 PM', 'Imagine Worship: Word Made Fresh', 'The Chapel', 'https://stbarts.org/worship/advent-and-christmastide/', 'Carols, gospel music and Eucharist, with food after'),
          A('Sun, Dec 20 · 5:00 PM', 'Candlelight Carols', 'St. Bart\'s', 'https://stbarts.org/worship/advent-and-christmastide/', 'A candlelit procession and carols, livestreamed'),
          A('Fri, Dec 25 · 11:00 AM', 'Christmas Day Choral Eucharist', 'St. Bart\'s', 'https://stbarts.org/worship/advent-and-christmastide/', 'The only Christmas Day service, livestreamed'),
          A('Thu, Dec 31 · 11:00 PM', 'A Concert to Usher in the New Year', 'St. Bart\'s', 'https://stbarts.org/worship/advent-and-christmastide/', 'Organ recital and a champagne reception at midnight, $20 suggested donation')],
    train_tip="Take the 6 to 51st Street or the E or M to Lexington Avenue and 53rd Street, the way Rally would, and walk one block west to Park Avenue.",
    rally_says="Rally's favorite St. Bart's moment is the 4 PM pageant. Any child can be in it, so bring a little shepherd and let them join the story.",
)

D['the-brick-presbyterian-church-new-york-ny'] = dict(
    church_page='https://www.brickchurch.org/events-1/christmas-eve-day-services-4', website_label='brickchurch.org',
    svc_links={'16:00': 'https://brickchurch.ccbchurch.com/goto/events/public/6154/20261224?focus=month&view=calendar',
               '22:00': 'https://brickchurch.ccbchurch.com/goto/events/public/5985/20261224?focus=month&view=calendar'},
    svc_notes={'16:00': "The Children's Christmas Pageant in the Sanctuary.",
               '22:00': "Candlelight Communion in the Sanctuary, with Christmas Eve prelude music from 9:30 PM."},
    langs={},
    stream={'channel_id': 'UCpL9x7vAVMz6Li0PpVY87wA', 'channel_url': 'https://www.youtube.com/channel/UCpL9x7vAVMz6Li0PpVY87wA', 'videos_url': 'https://www.brickchurch.org/worship',
            'videos_label': "Brick's Watch page", 'services': [],
            'basis': "Brick's Christmas page does not say which services will stream.",
            'regular': "Last year it posted both its 4 PM family service and its 10 PM candlelight communion on YouTube."},
    watch={'url': 'https://www.brickchurch.org/worship', 'label': "Brick's Watch page", 'note': ''},
    families={'title': 'For families with children', 'paras': [
        "The 4 PM Children's Christmas Pageant is Brick's family service. Last year's 4 PM service ran about an hour, with the Rev. Dr. Thomas E. Evans telling the Christmas story, so it fits before an early dinner."],
        'links': [L('Brick Church: Christmas Eve and Day services', 'https://www.brickchurch.org/events-1/christmas-eve-day-services-4')]},
    train_tip="Take the 6 train to 86th Street or 96th Street, the way Rally would, and walk over to Park Avenue at 92nd Street.",
    rally_says="Rally likes the late service at Brick. Prelude music at 9:30, candles at 10, and Park Avenue lit up for the walk home.",
)

D['the-church-of-the-holy-trinity-new-york-ny'] = dict(
    website_label='holytrinity-nyc.org',
    svc_links={'17:00': 'https://www.holytrinity-nyc.org/christmas-schedule-2026', '19:00': 'https://www.holytrinity-nyc.org/christmas-schedule-2026', '23:00': 'https://www.holytrinity-nyc.org/christmas-schedule-2026'},
    svc_notes={'17:00': "Carols and a simple celebration of Holy Communion.",
               '19:00': "Christmas Lessons and Carols, followed by an optional Holy Communion.",
               '23:00': "Midnight Mass, after a prelude of carols for choir and congregation from 10:30 PM. The music includes The Mass of the Quiet Hour by George Oldroyd."},
    langs={},
    watch={'url': 'https://facebook.com/holytrinitynyc', 'label': 'Holy Trinity on Facebook', 'note': 'Holy Trinity streams its services on Facebook.'},
    also=[A('Fri, Dec 25 · 11:00 AM', 'Christmas Day Holy Eucharist', 'The Church of the Holy Trinity', 'https://www.holytrinity-nyc.org/christmas-schedule-2026', 'Also online on Facebook')],
    families={'title': 'For families with children', 'paras': [
        "The 5 PM Family Service is the one for children: carols and a simple celebration of Holy Communion, early in the evening. It is also online on Holy Trinity's Facebook page if someone at home wants to follow along."],
        'links': [L('Holy Trinity: Christmas schedule', 'https://www.holytrinity-nyc.org/christmas-schedule-2026')]},
    train_tip="Take the 4, 5 or 6 to 86th Street and Lexington Avenue, or the Q to 86th Street and Second Avenue, the way Rally would, then walk to East 88th Street.",
    rally_says="Rally says peek at the garden when you arrive. Holy Trinity's buildings wrap around it, and it is a calm spot before a busy night.",
)

D['the-first-baptist-church-in-the-city-of-new-york-ny'] = dict(
    embed={'src': 'https://cpmfiles1.com/firstnyc.org/26-11-29-harry.mp3', 'kind': 'audio', 'title': 'Bury Important, a sermon by Harry Fujiwara, November 29, 2026', 'status': 'Listen to a recent First Baptist sermon.', 'note': 'First Baptist posts audio of its Sunday sermons, not video, and has not said whether Christmas Eve will stream. More sermons are on its site.'},
    church_page='https://www.firstnyc.org/events/event/203/christmas-eve-service-6-pm/2026-12-24', website_label='firstnyc.org',
    svc_links={'18:00': 'https://www.firstnyc.org/events/event/203/christmas-eve-service-6-pm/2026-12-24'},
    svc_notes={'18:00': "The church calendar lists the Christmas Eve service from 6 to 8 PM at 265 West 79th Street, on the northwest corner of 79th and Broadway."},
    langs={},
    watch={'url': 'https://www.firstnyc.org/sermons', 'label': 'First Baptist sermons', 'note': 'First Baptist posts sermons on its site. It has not said whether Christmas Eve will stream.'},
    train_tip="Take the 1 train to 79th Street, the way Rally would. You come up at the church's own corner of Broadway.",
    rally_says="Rally's tip for First Baptist: the service runs until about 8, so plan dinner after, and the Upper West Side has plenty of places to warm up.",
)

D['the-riverside-church-new-york-ny'] = dict(
    website_label='trcnyc.org',
    svc_links={'16:00': 'https://www.trcnyc.org/event/christmasevechildrenandfamilies/'},
    svc_notes={'16:00': "A service for children and families, in the Nave and online, from 4 to about 5:30 PM. Riverside says more details are coming."},
    langs={},
    stream={'channel_id': 'UC6Mm5LIzoxS3PrfgQwoHncA', 'channel_url': 'https://www.youtube.com/@trcnyc', 'videos_url': 'https://www.trcnyc.org/watch/',
            'videos_label': 'Watch on the Riverside site', 'services': ['16:00'],
            'basis': "Riverside lists its Christmas Eve Service for Children and Families as in the Nave and online.",
            'regular': "Last year both its family service and its evening Lessons and Carols went out live on its YouTube channel."},
    watch={'url': 'https://www.trcnyc.org/watch/', 'label': 'Riverside watch page', 'note': ''},
    also=[A('Weekdays through Sun, Dec 13', 'Holiday Gift Drive', 'The Riverside Church', 'https://www.trcnyc.org/event/holiday-gift-drive/2026-12-08/')],
    train_tip="Take the 1 train to 116th Street, the way Rally would, walk north on Broadway to 120th Street and turn west to Claremont Avenue.",
    rally_says="Rally says look up when you get to Riverside. The tower is hard to miss, and it makes a fine landmark to point out to a small person.",
)

D['trinity-church-wall-street-new-york-ny'] = dict(
    ready=["The 5 PM service is the Spanish-language pageant and Eucharist, so pick the 3 PM one for the same pageant in English",
           "Every Christmas Eve service at Trinity streams live, so family at home can watch the same service you are at"],
)

D['saint-augustine-saint-francis-xavier-brooklyn-ny'] = dict(
    embed={'src': 'https://boxcast.tv/view-embed/vmvmgsaiwkvy2o6ix49l?showTitle=1&showDescription=0&showHighlights=0&showRelated=0&defaultVideo=next&market=smb&showDocuments=0&showIndex=0&showDonations=0', 'live': True, 'kind': 'boxcast', 'title': 'Mass from Saint Augustine and Saint Francis Xavier', 'label': "The parish's own player. Plays right here.", 'note': 'This is the BoxCast player from sasfx.org, where the parish streams Mass. It carries the Midnight Mass live on Christmas Eve.'},
    church_id='saint-augustine-saint-francis-xavier-brooklyn-ny', tradition='Catholic', church_page='https://sasfx.org/christmas-mass-times', website_label='sasfx.org',
    svc_links={'17:00': 'https://sasfx.org/christmas-mass-times', '23:00': 'https://sasfx.org/christmas-mass-times'},
    svc_notes={'17:00': "The Christmas Eve Vigil Mass at Saint Augustine, Sixth Avenue at Sterling Place.",
               '23:00': "A prelude of sacred Christmas music from 11 PM, then Midnight Mass at 12 AM, at Saint Francis Xavier, Sixth Avenue at Carroll Street. Livestreamed on Facebook and sasfx.org."},
    langs={},
    stream={'channel_url': 'https://www.facebook.com/stfxbrooklyn', 'videos_url': 'https://sasfx.org/', 'videos_label': 'sasfx.org', 'services': ['23:00'],
            'basis': "The parish's Christmas Mass page marks the Midnight Mass at Saint Francis Xavier as livestreamed on Facebook and sasfx.org.",
            'regular': "The 5 PM Vigil Mass at Saint Augustine is not marked as streamed."},
    watch={'url': 'https://sasfx.org/', 'label': 'sasfx.org', 'note': 'The parish streams on Facebook and its own site.'},
    also=[A('Fri, Dec 25 · 9:30 AM', 'Christmas Day Mass', 'Saint Francis Xavier', 'https://sasfx.org/christmas-mass-times', 'Livestreamed'),
          A('Fri, Dec 25 · 12:00 PM', 'Christmas Day Mass', 'Saint Augustine', 'https://sasfx.org/christmas-mass-times')],
    know=[{'h': "Two churches, one parish", 'p': "Saint Augustine is at 116 Sixth Avenue, at Sterling Place, and Saint Francis Xavier is at 225 Sixth Avenue, at Carroll Street. The Vigil Mass is at Saint Augustine and Midnight Mass is at Saint Francis Xavier, so check which church you are heading to.", 'src': L('Christmas Mass Times', 'https://sasfx.org/christmas-mass-times')},
          {'h': "Parish office", 'p': "The office is open Monday to Friday, 9:30 AM to 4:30 PM, on 718-638-1880.", 'src': L('Christmas Mass Times', 'https://sasfx.org/christmas-mass-times')}],
    families={'title': 'For families with children', 'paras': [
        "The 5 PM Vigil Mass at Saint Augustine is the early choice for families. Midnight Mass begins at 12 AM at Saint Francis Xavier, after an hour of sacred Christmas music, and it streams on Facebook and sasfx.org for anyone who stays home."],
        'links': [L('Saint Augustine and Saint Francis Xavier: Christmas Mass times', 'https://sasfx.org/christmas-mass-times')]},
    ready=["The Vigil Mass and Midnight Mass are at two different churches on Sixth Avenue, Saint Augustine and Saint Francis Xavier"],
    transit="The R stops at Union Street on Fourth Avenue, two avenues from Saint Francis Xavier at Carroll Street. For Saint Augustine at Sterling Place, the B and Q stop at 7th Avenue on Flatbush Avenue.",
    train_tip="Take the R to Union Street, the way Rally would, and walk up the hill to Sixth Avenue. Park Slope is lovely at night with the brownstones lit for Christmas.",
    rally_says="Rally says the Midnight Mass is worth staying up for. An hour of Christmas music first, then Mass at midnight, and Christmas morning starts on the walk home.",
)

BAD = re.compile(r'[–—!]| - |magical', re.I)
for cid, keys in D.items():
    f = os.path.join(P, cid + '.json')
    p = json.load(open(f)) if os.path.exists(f) else {}
    keys = dict(keys)
    keep_families = 'families' in p and cid in ('christ-church-nyc-united-methodist-new-york-ny', 'the-riverside-church-new-york-ny')
    if keep_families: keys.pop('families', None)
    if cid != 'trinity-church-wall-street-new-york-ny':
        keys['area'] = keys.get('area') or {'cathedral-of-st-john-the-divine-new-york-ny': 'Morningside Heights', 'christ-church-nyc-united-methodist-new-york-ny': 'Upper East Side',
            'church-of-the-heavenly-rest-new-york-ny': 'Carnegie Hill, Upper East Side', 'hope-church-nyc-new-york-ny': 'East Village', 'marble-collegiate-church-new-york-ny': 'NoMad',
            'plymouth-church-brooklyn-ny': 'Brooklyn Heights', 'saint-peters-church-new-york-ny': 'Midtown East', 'saint-thomas-church-fifth-avenue-new-york-ny': 'Midtown',
            'st-bartholomews-church-new-york-ny': 'Midtown East', 'the-brick-presbyterian-church-new-york-ny': 'Carnegie Hill, Upper East Side',
            'the-church-of-the-holy-trinity-new-york-ny': 'Yorkville, Upper East Side', 'the-first-baptist-church-in-the-city-of-new-york-ny': 'Upper West Side',
            'the-riverside-church-new-york-ny': 'Morningside Heights', 'saint-augustine-saint-francis-xavier-brooklyn-ny': 'Park Slope, Brooklyn'}[cid]
        keys['nearby_events'] = nearby(cid)
    if 'ready' in keys and cid != 'hope-church-nyc-new-york-ny':  # add to what is there, do not drop the church's own lines
        keys['ready'] = list(dict.fromkeys((p.get('ready') or []) + keys['ready']))
    if cid == 'the-church-of-the-holy-trinity-new-york-ny':
        p['stream'] = dict(p.get('stream') or {}, videos_label='Holy Trinity on Facebook')
    for k, v in keys.items():
        p[k] = v
    s = json.dumps(keys, ensure_ascii=False)
    for m in BAD.finditer(s):
        ctx = s[max(0, m.start() - 40): m.end() + 40]
        if 'http' not in ctx and 'onthestage' not in ctx: raise SystemExit('voice check failed in %s: %r' % (cid, ctx))
    json.dump(p, open(f, 'w'), indent=2, ensure_ascii=False)
    print('enriched', cid, sorted(keys))
