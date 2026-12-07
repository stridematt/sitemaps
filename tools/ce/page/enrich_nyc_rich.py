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
S = L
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
    'fifth-avenue-presbyterian-church-new-york-ny': (40.76182, -73.97513), 'grace-church-new-york-ny': (40.7322, -73.99127),
    'church-of-st-ignatius-loyola-new-york-ny': (40.77842, -73.95857), 'west-end-collegiate-church-new-york-ny': (40.78264, -73.98106),
    'danish-seamens-church-brooklyn-ny': (40.6979892, -73.9957724), 'metropolitan-baptist-church-brooklyn-ny': (40.6107051, -74.0055241),
    'calvary-church-new-york-ny': (40.73427, -73.98443), 'christ-church-nyc-new-york-ny': (40.7807274, -73.9561611), 'prince-of-peace-lutheran-church-new-york-ny': (40.6989471, -73.7324029), 'st-nicholas-antiochian-orthodox-cathedral-brooklyn-ny': (40.68776, -73.98475),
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
        out.append({k: e[k] for k in ('title', 'url', 'when', 'where', 'tag')} | {'note': e['note'] + ', ' + dist, 'miles': round(m, 1)})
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
    train_tip="Take the 1 train uptown to Cathedral Parkway (110th Street), then walk two blocks north on Amsterdam Avenue to the cathedral steps.",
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
    train_tip="Take the 4, 5, 6, N, R or W to Lexington Avenue and 59th Street, and walk one block west to Park Avenue.",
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
    train_tip="Take the 6 train to 86th Street or 96th Street, then cross to Fifth Avenue at 90th Street, right by Central Park.",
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
    train_tip="Take the L train to First Avenue, and walk a few blocks south to East 11th Street.",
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
    train_tip="Take the N, R or W to 28th Street and Broadway, or the 6 to 28th Street, then walk to Fifth Avenue at 29th Street.",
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
    train_tip="Take the 2 or 3 to Clark Street. It is the closest stop, a short walk through the quiet streets of Brooklyn Heights.",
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
    train_tip="Take the E or M to Lexington Avenue and 53rd Street. Saint Peter's sits right at that corner.",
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
    train_tip="Take the E or M to Fifth Avenue and 53rd Street. You come up right at the church doors.",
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
    train_tip="Take the 6 to 51st Street or the E or M to Lexington Avenue and 53rd Street, and walk one block west to Park Avenue.",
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
    train_tip="Take the 6 train to 86th Street or 96th Street, and walk over to Park Avenue at 92nd Street.",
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
    train_tip="Take the 4, 5 or 6 to 86th Street and Lexington Avenue, or the Q to 86th Street and Second Avenue, then walk to East 88th Street.",
    rally_says="Rally says peek at the garden when you arrive. Holy Trinity's buildings wrap around it, and it is a calm spot before a busy night.",
)

D['the-first-baptist-church-in-the-city-of-new-york-ny'] = dict(
    embed={'src': 'https://cpmfiles1.com/firstnyc.org/26-11-29-harry.mp3', 'kind': 'audio', 'title': 'Bury Important, a sermon by Harry Fujiwara, November 29, 2026', 'status': 'Listen to a recent First Baptist sermon.', 'note': 'First Baptist posts audio of its Sunday sermons, not video, and has not said whether Christmas Eve will stream. More sermons are on its site.'},
    church_page='https://www.firstnyc.org/events/event/203/christmas-eve-service-6-pm/2026-12-24', website_label='firstnyc.org',
    svc_links={'18:00': 'https://www.firstnyc.org/events/event/203/christmas-eve-service-6-pm/2026-12-24'},
    svc_notes={'18:00': "The church calendar lists the Christmas Eve service from 6 to 8 PM at 265 West 79th Street, on the northwest corner of 79th and Broadway."},
    langs={},
    watch={'url': 'https://www.firstnyc.org/sermons', 'label': 'First Baptist sermons', 'note': 'First Baptist posts sermons on its site. It has not said whether Christmas Eve will stream.'},
    train_tip="Take the 1 train to 79th Street. You come up at the church's own corner of Broadway.",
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
    train_tip="Take the 1 train to 116th Street, walk north on Broadway to 120th Street and turn west to Claremont Avenue.",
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
    train_tip="Take the R to Union Street, and walk up the hill to Sixth Avenue. Park Slope is lovely at night with the brownstones lit for Christmas.",
    rally_says="Rally says the Midnight Mass is worth staying up for. An hour of Christmas music first, then Mass at midnight, and Christmas morning starts on the walk home.",
)

D['fifth-avenue-presbyterian-church-new-york-ny'] = dict(
    church_id='fifth-avenue-presbyterian-church-new-york-ny', tradition='Presbyterian', church_page='https://www.fapc.org/worship/calendar', website_label='fapc.org',
    svc_links={'16:00': 'https://www.fapc.org/sermon/christmas-eve-family-service-2026', '19:30': 'https://www.fapc.org/sermon/christmas-eve-early-evening-2026', '23:00': 'https://www.fapc.org/sermon/christmas-eve-late-service'},
    svc_notes={'16:00': "A family friendly service in the Sanctuary in the church's Chapel Church style, a welcoming space for children and adults with music and the story of Jesus's birth.",
               '19:30': "The early evening service in the Sanctuary, also livestreamed. The Rev. Dr. Scott Black Johnston preaches.",
               '23:00': "The late service in the Sanctuary. The Rev. Dr. Scott Black Johnston preaches."},
    langs={},
    stream={'channel_id': 'UCRtg03C8Bv7dBwWge51_DXg', 'channel_url': 'https://www.youtube.com/@FAPCinNYC', 'videos_url': 'https://www.youtube.com/@FAPCinNYC', 'services': ['19:30'],
            'basis': "Fifth Avenue Presbyterian lists its 7:30 PM Christmas Eve service in the Sanctuary and on livestream.", 'regular': "Last year's Christmas Eve service is on its YouTube channel."},
    watch={'url': 'https://www.youtube.com/@FAPCinNYC', 'label': 'Fifth Avenue Presbyterian on YouTube', 'note': ''},
    families={'title': 'For families with children', 'paras': ["The 4 PM Christmas Eve Family Service is the one for children. The church says it follows its Chapel Church style, a welcoming space for children and adults alike, with fun music and the story of Jesus's birth."],
              'links': [L('Fifth Avenue Presbyterian: Christmas Eve Family Service', 'https://www.fapc.org/sermon/christmas-eve-family-service-2026')]},
    transit="The E and M stop at Fifth Avenue and 53rd Street, and the N, R and W stop at Fifth Avenue and 59th Street, both a short walk to West 55th Street.",
    train_tip="Take the E or M to Fifth Avenue and 53rd Street, and walk two blocks up Fifth Avenue.",
    rally_says="Rally's pick for little ones is the 4 PM family service. Then walk a block or two up Fifth Avenue to see the window displays.",
)

D['grace-church-new-york-ny'] = dict(
    church_id='grace-church-new-york-ny', tradition='Episcopal', church_page='https://gracechurchnyc.org/', website_label='gracechurchnyc.org',
    svc_links={t: 'https://gracechurchnyc.org/wp-content/uploads/2026/12/FULL-TEXT-11AM-Advent-2-Dec-6-26.pdf' for t in ('16:00', '20:00', '23:00')},
    svc_notes={'16:00': "The Christmas Pageant, with a cast of friendly beasts, angels, shepherds and villagers. Doors open at 3:30 PM, and the service is livestreamed.",
               '20:00': "A Festival of Nine Lessons and Carols with the Choir of Men and Boys and the Girls' and Adult Choirs, and a sermon by the Rector. From 7:30 PM, festive music for violin, trumpet and organ. Livestreamed.",
               '23:00': "Candlelight Choral Eucharist with the Adult Choir and a sermon by the Rector, after festive music for violin, trumpet and organ from 10:30 PM."},
    langs={},
    stream={'channel_id': 'UChVgnDB7zSJhJu-20qLoCtg', 'channel_url': 'https://www.youtube.com/@GraceChurchNYC', 'videos_url': 'https://gracechurchnyc.org/worship/live/', 'videos_label': 'Grace Church livestream page', 'services': ['16:00', '20:00'],
            'basis': "Grace Church's December 6 leaflet says the 4 PM pageant and the 8 PM Lessons and Carols will be livestreamed.", 'regular': "It streams its Sunday 11 AM service on its own livestream page."},
    watch={'url': 'https://gracechurchnyc.org/worship/live/', 'label': 'Grace Church livestream', 'note': ''},
    also=[A('Wed, Dec 9 · 12:15 PM', 'The Community Carol Sing', 'Grace Church', None, 'Sing classic carols with the choristers, until 12:45'),
          A('Sun, Dec 13 · 4:00 PM', 'A Ceremony of Carols by Benjamin Britten', 'Grace Church', None, "The Girls' Choir with alumni and members of the Adult Choir"),
          A('Fri, Dec 25 · 11:00 AM', 'Holy Eucharist with Carols', 'Grace Church', None, 'The Adult Choir, sermon by the Rector'),
          A('Sun, Jan 10 · 4:00 PM', 'Amahl and the Night Visitors', 'Grace Church', None, 'The Adult Choir')],
    families={'title': 'For families with children', 'paras': ["The 4 PM Christmas Pageant is the family service, with a cast of friendly beasts, angels, shepherds and villagers. Doors open at 3:30 PM, so come early for a good view, and it is livestreamed if someone is watching from home.",
              "On Sundays Grace runs a staffed nursery for ages 0 to 4 and a Children's Chapel for ages 5 and up."],
              'links': [L('Grace Church leaflet with the Christmas schedule (PDF)', 'https://gracechurchnyc.org/wp-content/uploads/2026/12/FULL-TEXT-11AM-Advent-2-Dec-6-26.pdf')]},
    transit="The 6 stops at Astor Place and the R and W at 8th Street and Broadway, both a short walk to Broadway at 10th Street. The 4, 5, 6, L, N, Q, R and W stop at Union Square.",
    train_tip="Take the R or W to 8th Street, and walk two blocks up Broadway to the church.",
    rally_says="Rally says come at 3:30 for the pageant. The friendly beasts are the best part, and the doors open half an hour early.",
)

D['church-of-st-ignatius-loyola-new-york-ny'] = dict(
    church_id='church-of-st-ignatius-loyola-new-york-ny', tradition='Catholic', church_page='https://ignatius.nyc/event/christmas-observance-parish-house-mass-schedule-2026/', website_label='ignatius.nyc',
    svc_links={t: 'https://ignatius.nyc/event/christmas-observance-parish-house-mass-schedule-2026/' for t in ('16:00', '18:00', '20:00')},
    svc_notes={'16:00': "The Family Mass.", '18:00': "An evening Mass on Christmas Eve.", '20:00': "The Vigil Mass. Midnight Mass follows at midnight and is livestreamed."},
    langs={},
    stream={'channel_id': 'UCiSi7Vce8pL3F-I3NvC8Orw', 'channel_url': 'https://www.youtube.com/@StIgnatiusNYC', 'videos_url': 'https://www.youtube.com/@StIgnatiusNYC', 'services': [],
            'basis': "St. Ignatius says its Midnight Mass and its 10 AM Christmas Day Mass are livestreamed.", 'regular': "Last year's Midnight Mass is on its YouTube channel."},
    watch={'url': 'https://www.youtube.com/@StIgnatiusNYC', 'label': 'St. Ignatius Loyola on YouTube', 'note': ''},
    also=[A('Sun, Dec 13 · 11:00 AM', 'Bambinelli Sunday', 'Church of St. Ignatius Loyola', 'https://ignatius.nyc/events/category/christmas/'),
          A('Sun, Dec 13 · 12:00 PM', 'Wallace Hall Christmas Pageant', 'Wallace Hall', 'https://ignatius.nyc/event/wallace-hall-christmas-pageant/'),
          A('Fri, Dec 25 · 10:00 AM', 'Christmas Day Mass', 'Church of St. Ignatius Loyola', 'https://ignatius.nyc/event/christmas-observance-parish-house-mass-schedule-2026/', 'Livestreamed'),
          A('Fri, Dec 25 · 12:00 PM', 'Noon Solemn Mass', 'Church of St. Ignatius Loyola', 'https://ignatius.nyc/event/christmas-observance-parish-house-mass-schedule-2026/')],
    families={'title': 'For families with children', 'paras': ["The 4 PM Family Mass is the one for children on Christmas Eve. Earlier in the month the parish holds Bambinelli Sunday and the Wallace Hall Christmas Pageant, both on Sunday, December 13."],
              'links': [L('St. Ignatius Loyola: Christmas events', 'https://ignatius.nyc/events/category/christmas/')]},
    ready=["The Parish House closes at 11:30 PM on Christmas Eve"],
    transit="The 4, 5 and 6 stop at 86th Street and Lexington Avenue, a short walk to Park Avenue at 84th Street.",
    train_tip="Take the 4, 5 or 6 to 86th Street, and walk two blocks south and one block west to Park Avenue.",
    rally_says="Rally says the 4 PM Family Mass is the one for small paws. If you stay up late, the Midnight Mass is livestreamed for anyone at home.",
)

D['west-end-collegiate-church-new-york-ny'] = dict(
    church_id='west-end-collegiate-church-new-york-ny', tradition='Reformed', church_page='https://www.westendchurch.org/worship', website_label='westendchurch.org',
    svc_links={'17:00': 'https://www.westendchurch.org/calendar?view=calendar&month=12-2026'},
    svc_notes={'17:00': "Christmas Eve Worship. The church lists it at 5 PM, between its Christmas Pageant on Sunday, December 20 and Lessons and Carols on Sunday, December 27."},
    langs={},
    stream={'channel_id': 'UC4af6sbiPoMY8BS_WsTAWZw', 'channel_url': 'https://www.youtube.com/@westendchurch5320', 'videos_url': 'https://www.youtube.com/@westendchurch5320', 'services': [],
            'basis': "West End has not said whether Christmas Eve will stream.", 'regular': "It streams Sunday worship at 11 AM on YouTube."},
    watch={'url': 'https://www.youtube.com/@westendchurch5320', 'label': 'West End Church on YouTube', 'note': ''},
    also=[A('Sun, Dec 20', 'Sunday Worship and Christmas Pageant', 'West End Church', 'https://www.westendchurch.org/calendar?view=calendar&month=12-2026'),
          A('Sun, Dec 27', 'Lessons and Carols Worship', 'West End Church', 'https://www.westendchurch.org/calendar?view=calendar&month=12-2026')],
    families={'title': 'For families with children', 'paras': ["West End's Christmas Pageant is part of Sunday worship on December 20. On Christmas Eve the church holds one service, at 5 PM, early enough for young children."],
              'links': [L('West End Church: December calendar', 'https://www.westendchurch.org/calendar?view=calendar&month=12-2026')]},
    transit="The 1 train stops at 79th Street and Broadway, a short walk to West 77th Street and West End Avenue.",
    train_tip="Take the 1 train to 79th Street, and walk two blocks down to West End Avenue at 77th Street.",
    rally_says="Rally likes a 5 PM Christmas Eve. Church, then home for dinner, and still time to leave cookies out.",
)

D['danish-seamens-church-brooklyn-ny'] = dict(
    church_id='danish-seamens-church-brooklyn-ny', tradition='Lutheran', church_page='https://www.dskny.org/b/julegudstjeneste-5244819', website_label='dskny.org',
    svc_links={'14:00': 'https://www.dskny.org/b/julegudstjeneste-5244819'},
    svc_notes={'14:00': "Julegudstjeneste, the Christmas Eve service in Danish, from 2 to 3 PM in the church's brownstone on Willow Street."},
    langs={'14:00': 'Danish'},
    stream={'channel_id': 'UCCP8Y0PkiZTl4wJd3TWo27Q', 'channel_url': 'https://www.youtube.com/@danishseamenschurch3172', 'videos_url': 'https://www.youtube.com/@danishseamenschurch3172', 'services': [],
            'basis': "The church has not said whether Christmas Eve will stream.", 'regular': "Its YouTube channel has a Christmas service from 2020."},
    watch={'url': 'https://www.youtube.com/@danishseamenschurch3172', 'label': "Danish Seamen's Church on YouTube", 'note': ''},
    families={'title': 'For families with children', 'paras': ["The service is at 2 PM and lasts about an hour, a gentle fit for children. It is in Danish, with carols many Danish families know."],
              'links': [L("Danish Seamen's Church: Julegudstjeneste", 'https://www.dskny.org/b/julegudstjeneste-5244819')]},
    transit="The 2 and 3 stop at Clark Street, a few minutes' walk from Willow Street in Brooklyn Heights.",
    train_tip="Take the 2 or 3 to Clark Street, and walk over to Willow Street.",
    rally_says="Rally loves a Christmas in Danish. Glædelig jul, and stay for a walk along the Brooklyn Heights Promenade after.",
)

D['metropolitan-baptist-church-brooklyn-ny'] = dict(
    church_page='https://www.mbcbrooklyn.org/events', website_label='mbcbrooklyn.org',
    svc_links={'18:00': 'https://www.mbcbrooklyn.org/events'},
    svc_notes={'18:00': "A candlelight service from 6 to 6:45 PM."},
    langs={},
    transit="The D train stops at 18th Avenue on the West End line, a short walk from 84th Street.",
    train_tip="Take the D train to 18th Avenue, and walk over to 84th Street.",
    rally_says="Rally says a 45 minute candlelight service is just right for small paws.",
)

D['calvary-church-new-york-ny'] = dict(
    church_id='calvary-church-new-york-ny', tradition='Episcopal', church_page='https://www.calvarystgeorges.org/events', website_label='calvarystgeorges.org',
    svc_links={'16:00': 'https://www.calvarystgeorges.org/events-1/christmas-eve-pageant', '20:00': 'https://www.calvarystgeorges.org/events-1/christmas-eve-service-1', '22:30': 'https://www.calvarystgeorges.org/events-1/christmas-eve-service-2'},
    svc_notes={'16:00': "A family Christmas Eve service with a pageant, followed by caroling. The parish lists it at St. George's Church, 7 Rutherford Place.",
               '20:00': "The first of two evening services. The parish says to choose between 8 PM and 10:30 PM, both at St. George's on Rutherford Place.",
               '22:30': "The late service, an hour long, at St. George's on Rutherford Place."},
    langs={},
    watch={'url': 'https://www.calvarystgeorges.org/online-worship', 'label': "Calvary-St. George's online worship", 'note': "The parish streams its Sunday 11 AM service on its website, Vimeo, YouTube and Facebook. It has not said whether Christmas Eve will stream."},
    also=[A('Thu, Dec 24 · 5:00 PM', 'Caroling in Stuyvesant Square Park', 'Stuyvesant Square', 'https://www.calvarystgeorges.org/events', 'Hosted by the Stuyvesant Park Neighborhood Association, between the pageant and the evening services'),
          A('Fri, Dec 25 · 11:00 AM', 'Christmas Day Service', "St. George's Church", 'https://www.calvarystgeorges.org/events-1/christmas-day-service', 'Until 12:30 PM')],
    story={'title': "One parish, two churches", 'paras': [
        "Calvary-St. George's is an Episcopal parish of two churches in Gramercy and around Stuyvesant Square: Calvary at Park Avenue South and 21st Street, and St. George's on Rutherford Place. Its worship follows The Book of Common Prayer.",
        "On an ordinary Sunday the 9 AM service at St. George's Chapel uses the Rite I liturgy, in the language of Elizabethan England, with piano and a soloist. The 11 AM service in St. George's Church is Rite II, with a larger choir, Sunday School for all ages and coffee afterwards. On Christmas Eve, every service is at St. George's."],
        'source': S("Calvary-St. George's: About", "https://www.calvarystgeorges.org/about")},
    know=[{'h': "Go to Rutherford Place", 'p': "All three Christmas Eve services are at St. George's on Rutherford Place, by Stuyvesant Square, not at Calvary on Park Avenue South.", 'src': S("Calvary-St. George's: Events", "https://www.calvarystgeorges.org/events")},
          {'h': "Carols in the park", 'p': "Between the 4 PM pageant and the evening services, the Stuyvesant Park Neighborhood Association hosts caroling in the park at 5 PM.", 'src': S("Calvary-St. George's: Events", "https://www.calvarystgeorges.org/events")}],
    faq_extra=[["Where are the Christmas Eve services at Calvary-St. George's?", "At St. George's on Rutherford Place, on Stuyvesant Square. The parish's other church, Calvary, is at Park Avenue South and 21st Street."]],
    families={'title': "The 4 PM pageant", 'paras': ["The 4 PM Christmas Eve Pageant is the family service, an hour long, with caroling afterwards. On Sundays the parish runs Sunday School for all ages during the 11 AM service."],
              'links': [L("Calvary-St. George's: Christmas Eve Pageant", 'https://www.calvarystgeorges.org/events-1/christmas-eve-pageant')]},
    transit="St. George's is on Rutherford Place at East 16th Street. The L stops at Third Avenue and 14th Street, and the 4, 5, 6, L, N, Q, R and W at Union Square.",
    train_tip="From the L at Third Avenue, walk two blocks north to Stuyvesant Square.",
    rally_says="Rally says sing in the park at 5, between the pageant and the evening service.",
)
D['st-nicholas-antiochian-orthodox-cathedral-brooklyn-ny'] = dict(
    church_id='st-nicholas-antiochian-orthodox-cathedral-brooklyn-ny', tradition='Orthodox', church_page='https://www.stnicholascathedral.org/schedule.html', website_label='stnicholascathedral.org',
    svc_links={'11:00': 'https://www.stnicholascathedral.org/schedule.html', '18:45': 'https://www.stnicholascathedral.org/schedule.html'},
    svc_notes={'11:00': "The Royal Hours of the Nativity, with the reception of new converts into the Church.",
               '18:45': "Festal Orthros, the morning prayer of the feast, followed by the Divine Liturgy of the Nativity, so the cathedral greets Christmas on the evening of December 24."},
    langs={},
    watch={'url': 'https://www.stnicholascathedral.org/livestream.html', 'label': "St. Nicholas Cathedral livestream", 'note': "The cathedral posts its latest livestream on its site, most recently the Orthros and Divine Liturgy for St. Nicholas Day. It has not said whether the Nativity services will stream."},
    story={'title': "St. Raphael's cathedral in Brooklyn", 'paras': [
        "In the 1890s Arabic-speaking Orthodox Christians in New York asked for a priest who spoke their language. Archimandrite Raphael Hawaweeny came to serve them, and in 1902 the parish bought a building on Pacific Street in Brooklyn, consecrated by the Russian Bishop Tikhon and named for St. Nicholas, Bishop of Myra.",
        "In 1904 Raphael became the first Orthodox bishop consecrated in North America. He was glorified as St. Raphael of Brooklyn in 2000, and in 2023 the Patriarchate of Antioch added him to its calendar of saints."],
        'source': S("St. Nicholas Cathedral: History", "https://www.stnicholascathedral.org/history.html")},
    know=[{'h': "A fast before the feast", 'p': "December 24 is still a fast day on the cathedral's calendar; Christmas Day, the Nativity of the Lord, is fast free.", 'src': S("St. Nicholas Cathedral: Schedule", "https://www.stnicholascathedral.org/schedule.html")},
          {'h': "Two languages", 'p': "The cathedral writes its name in English and Arabic, and its first community was Arabic-speaking.", 'src': S("St. Nicholas Cathedral: History", "https://www.stnicholascathedral.org/history.html")}],
    faq_extra=[["When is the Nativity Divine Liturgy at St. Nicholas Cathedral?", "On Christmas Eve, Thursday, December 24, after Festal Orthros, which begins at 6:45 PM."]],
    transit="The cathedral is at 355 State Street in Boerum Hill. The A, C and G stop at Hoyt-Schermerhorn and the 2, 3, 4, 5 at Nevins Street, each a short walk away.",
    train_tip="From Hoyt-Schermerhorn on the A, C or G, walk a few blocks to State Street.",
    rally_says="Rally says the evening Liturgy is the one to see, with candles and the Nativity hymns.",
)


# ---------- Dec 7: content that only this church's page has (uniqueness rule, 80%+). Facts from each church's own site. ----------
U = {}
U['fifth-avenue-presbyterian-church-new-york-ny'] = dict(
    story={'title': "A red sandstone church on Fifth Avenue since 1875", 'paras': [
        "The congregation began on November 6, 1808, as the Presbyterian Church in Cedar Street, in lower Manhattan. It moved three times before settling at Fifth Avenue and 55th Street in 1875, and its Victorian Gothic church of New Jersey red sandstone is older than St. Patrick's Cathedral and the Plaza Hotel.",
        "When the clock tower was finished in 1876, its 286 foot steeple made the church the tallest building in Manhattan. The original clockworks still run and are wound by hand once a week. There are no bells up there: St. Luke's Hospital stood next door when the church was built, and the congregation did not want to disturb the patients.",
        "The Sanctuary has room for more than 1,800 people. It hosted the 1910 wedding of Theodore Roosevelt Jr. and, in 1965, Duke Ellington's recording of A Concert of Sacred Music."],
        'source': S("Fifth Avenue Presbyterian: A Brief History", "https://www.fapc.org/history")},
    know=[{'h': "Who is preaching", 'p': "All three Christmas Eve services share one sermon title, Full of Grace and Truth, on John 1:9 to 14. The Rev. Werner Ramirez preaches at the 4 PM Family Service, and the Rev. Dr. Scott Black Johnston at 7:30 and 11 PM.", 'src': S("Advent and Christmas at Fifth Avenue", "https://www.fapc.org/news/post/copy-advent-and-christmas-at-fifth-avenue-2026")},
          {'h': "Which one is online", 'p': "Only the 7:30 PM Early Evening service is listed for the Sanctuary and livestream. The 4 PM and 11 PM services are in the Sanctuary only.", 'src': S("Advent and Christmas at Fifth Avenue", "https://www.fapc.org/news/post/copy-advent-and-christmas-at-fifth-avenue-2026")},
          {'h': "Coming by car", 'p': "The church has an arrangement with the garage at 51 West 56th Street: up to three hours for $16. Give your phone number or email at the 55th Street reception desk and you get a QR code for the garage.", 'src': S("Fifth Avenue Presbyterian: Directions", "https://www.fapc.org/visit")}],
    also=[A('Sun, Dec 13 · 11:00 AM', "Children's Christmas Pageant", 'Sanctuary and livestream', 'https://www.fapc.org/news/post/copy-advent-and-christmas-at-fifth-avenue-2026', 'At the Third Sunday of Advent service'),
          A('Wed, Dec 16 · 6:30 PM', 'Blue Christmas', 'Kirkland Chapel and livestream', 'https://www.fapc.org/news/post/copy-advent-and-christmas-at-fifth-avenue-2026', 'A quiet service of meditation and contemplation'),
          A('From Sun, Nov 22', 'Emmanuel: God\'s Many Advents', 'Chesnut Gallery', 'https://www.fapc.org/news/post/copy-advent-and-christmas-at-fifth-avenue-2026', 'An interactive Advent art exhibit')],
    faq_extra=[["Why does Fifth Avenue Presbyterian have no church bells?", "When the church was built in the 1870s, St. Luke's Hospital was next door, and the congregation worried bells would disturb the patients. The clock tower has its original clockworks instead, still wound by hand each week."]],
    families={'title': "The 4 PM Family Service", 'paras': ["Fifth Avenue's 4 PM service is built for children. The church says it follows its Chapel Church style, with lively music and the story of Jesus's birth, and the Rev. Werner Ramirez preaches. If your children like to see a pageant, the church's Children's Christmas Pageant is earlier, at the 11 AM service on Sunday, December 13."],
              'links': [L('Fifth Avenue Presbyterian: Christmas Eve Family Service', 'https://www.fapc.org/sermon/christmas-eve-family-service-2026')]},
    train_tip="From the E or M at 53rd Street, it is two blocks north on Fifth Avenue to the red sandstone tower at 55th.",
)
U['west-end-collegiate-church-new-york-ny'] = dict(
    story={'title': "A Dutch church on West End Avenue", 'paras': [
        "West End is part of the Collegiate Church of New York, which traces its start to Dutch settlers worshiping in a loft above a gristmill in New Amsterdam in 1628. The millstones from that mill are in the church's vestibule. Its sister churches are Middle Church in the East Village and Marble Church in NoMad.",
        "The church went up in 1891 and 1892 on West End Avenue at 77th Street, a site it shares with Collegiate School. Architect Robert W. Gibson modeled it on the 1606 Vleeshal, the old meat hall in Haarlem, in long brown Roman brick trimmed with buff terra cotta.",
        "Look up at the round window in the south gable: it carries the coats of arms of the Dutch provinces of the Union of Utrecht beside the symbols of the United States and of New York. Three of the church's windows are from the Tiffany studios."],
        'source': S("West End Church: Our History", "https://www.westendchurch.org/our-history")},
    know=[{'h': "One service, at 5", 'p': "West End holds a single Christmas Eve service, at 5 PM, listed on its worship page.", 'src': S("West End Church: Worship", "https://www.westendchurch.org/worship")},
          {'h': "Music on Sundays", 'p': "A volunteer sanctuary choir with professional soloists sings every Sunday, and hymns old and new are part of each service, the church says.", 'src': S("West End Church: Music and Arts", "https://www.westendchurch.org/music-and-arts")},
          {'h': "Pastor", 'p': "The Rev. William Critzman has led West End since 2018 and is the 58th Senior Minister of the Collegiate Church.", 'src': S("West End Church: Who We Are", "https://www.westendchurch.org/who-we-are")}],
    faq_extra=[["What denomination is West End Collegiate Church?", "In November 2024 its members voted to affiliate with the United Church of Christ. It remains part of the Collegiate Church of New York, which keeps its Reformed Church in America ties and Dutch heritage."]],
    families={'title': "West End's pageant and a 5 PM Christmas Eve", 'paras': ["West End's Christmas Pageant is part of Sunday worship on December 20, with backdrops the church says its own artists help paint. On Christmas Eve the one service is at 5 PM, early enough for young children to be home for dinner."],
              'links': [L('West End Church: Worship', 'https://www.westendchurch.org/worship')]},
    train_tip="Ride the 1 to 79th Street, then walk two blocks south and one block west to West End Avenue at 77th.",
)
U['church-of-st-ignatius-loyola-new-york-ny'] = dict(
    story={'title': "A Jesuit church on Park Avenue", 'paras': [
        "St. Ignatius was founded in 1851 by Irish immigrants who had fled the famine and settled in Yorkville. The Jesuits took over the parish in 1866, and the present limestone church, a classical take on 17th century Italian churches, was dedicated on December 11, 1898 and finished in 1900, with marble, mosaics and pink granite columns inside.",
        "Its N.P. Mander organ, dedicated in 1993, weighs 30 tons and has about 5,000 pipes, the largest tracker organ in New York, the parish says. The church is a New York City Landmark and has been on the National Register of Historic Places since 1980."],
        'source': S("St. Ignatius Loyola: Our History", "https://ignatius.nyc/our-parish/our-history/")},
    know=[{'h': "Midnight Mass, online", 'p': "After the 4, 6 and 8 PM Masses, Midnight Mass is livestreamed. The 10 AM Mass on Christmas Day is livestreamed too.", 'src': S("St. Ignatius: Christmas Observance", "https://ignatius.nyc/event/christmas-observance-parish-house-mass-schedule-2026/")},
          {'h': "Parish House hours", 'p': "The Parish House at 980 Park Avenue closes at 11:30 PM on Christmas Eve and at 1 PM on Christmas Day.", 'src': S("St. Ignatius: Christmas Observance", "https://ignatius.nyc/event/christmas-observance-parish-house-mass-schedule-2026/")},
          {'h': "Follow the Star", 'p': "The parish's Christmas concerts, on December 13 and 20 at 3 PM, bring Margaret Bonds' Ballad of the Brown King, O Holy Night and the Hallelujah Chorus, with carols to sing. The parish says they sell out quickly.", 'src': S("St. Ignatius: Follow the Star", "https://ignatius.nyc/music/concerts/follow-star/")}],
    faq_extra=[["Is there a Midnight Mass at St. Ignatius Loyola?", "Yes. Midnight Mass follows the 8 PM Vigil Mass and is livestreamed."]],
    families={'title': "Children at St. Ignatius", 'paras': ["St. Ignatius sets aside its 4 PM Mass on Christmas Eve as the Family Mass. Two weeks before, on Sunday, December 13, the parish holds Bambinelli Sunday at 11 AM, when children bring the baby Jesus from their home nativity to be blessed, and the Wallace Hall Christmas Pageant at noon."],
              'links': [L('St. Ignatius: Christmas events', 'https://ignatius.nyc/events/category/christmas/')]},
    train_tip="The 4, 5 and 6 stop at 86th Street and Lexington; from there it is a short walk to Park Avenue at 84th.",
)
U['danish-seamens-church-brooklyn-ny'] = dict(
    story={'title': "New York's Danish church", 'paras': [
        "The Danish Seamen's Church began with a service on July 10, 1878, held by Rasmus Andersen for Danish sailors and emigrants. Two people came. One was Jacob A. Riis, who became a lifelong friend of the church. Andersen served as its pastor for 46 years.",
        "The church moved to 102 Willow Street in Brooklyn Heights in 1958. Today it is the Danish national church in the United States, open to anyone with ties to Denmark, under the Bishop of Copenhagen.",
        "Above the altar is a glass mosaic by the Danish artist Maja Lisa Engelhardt, unveiled in 2011. It shows the risen Jesus on the shore, not yet recognized by his disciples."],
        'source': S("Danish Seamen's Church: History", "https://www.dskny.org/om-kirken/historie")},
    know=[{'h': "In Danish, one hour", 'p': "Julegudstjeneste is on Thursday, December 24, from 2 to 3 PM.", 'src': S("Danish Seamen's Church: Julegudstjeneste", "https://www.dskny.org/b/julegudstjeneste-5244819")},
          {'h': "Parking and ferries", 'p': "Parking is hard in Brooklyn Heights on weekends, the church says, and points to Central Parking between Cadman Plaza and Henry Street and Smart Park at 89 Cadman Plaza West. By ferry, get off at Dumbo and walk about 500 yards.", 'src': S("Danish Seamen's Church: Christmas Fair", "https://www.dskny.org/christmas-fair")}],
    faq_extra=[["Is the Danish Seamen's Church Christmas service in English?", "It is a Danish service, Julegudstjeneste, at 2 PM on Christmas Eve."]],
    families={'title': "A Danish Christmas afternoon", 'paras': ["At 2 PM and about an hour long, the Danish service leaves the evening free for a Danish juleaften at home. Families who came to the church's Christmas Fair in November will know the hall: the fair sold Danish candy, Christmas calendars, pork roast and cherry sauce for risalamande."],
              'links': [L("Danish Seamen's Church: Christmas Fair", 'https://www.dskny.org/christmas-fair')]},
    train_tip="Get off the 2 or 3 at Clark Street and walk three short blocks to Willow Street.",
)
U['metropolitan-baptist-church-brooklyn-ny'] = dict(
    story={'title': "On the site of New Utrecht", 'paras': [
        "The Dutch community of New Utrecht was founded in 1652 on the very property where Metropolitan Baptist meets. The cemetery next door had its first burial in 1654, and a Dutch Reformed church stood here from 1657.",
        "The present building went up in 1897 for a German Lutheran congregation, St. John's Lutheran, according to the cornerstone on the bell tower. Metropolitan bought it in 1974, and the congregation became a Reformed Baptist church in the early 1980s."],
        'source': S("Metropolitan Baptist Church: Who We Are", "https://www.mbcbrooklyn.org/about")},
    know=[{'h': "Forty five minutes by candlelight", 'p': "The Christmas Eve Candlelight Service runs from 6 to 6:45 PM.", 'src': S("Metropolitan Baptist Church: Events", "https://www.mbcbrooklyn.org/events")},
          {'h': "Come as you are", 'p': "No one dresses up, the church says, and visitors are not asked to speak, read, pray aloud or give.", 'src': S("Metropolitan Baptist Church: Plan your visit", "https://www.mbcbrooklyn.org/plan")}],
    faq_extra=[["How long is the Christmas Eve service at Metropolitan Baptist?", "45 minutes, from 6 to 6:45 PM."]],
    families={'title': "Children at Metropolitan Baptist", 'paras': ["On Sundays, Metropolitan Baptist keeps children with their parents for the singing, then children 6 to 12 go to children's church, with a preschool class and a nursery for the youngest. The Christmas Eve service is 45 minutes long."],
              'links': [L('Metropolitan Baptist Church: Plan your visit', 'https://www.mbcbrooklyn.org/plan')]},
    train_tip="The D stops at 18th Avenue, and the church is a short walk away at 84th Street.",
)
U['grace-church-new-york-ny'] = dict(
    story={'title': "Renwick's Gothic church at the bend in Broadway", 'paras': [
        "Grace Church held its first service on December 21, 1808, at Broadway and Rector Street. As the city moved north, the parish bought part of Henry Brevoort Jr.'s apple orchard at Broadway and 10th Street, and the church there was consecrated on March 7, 1846.",
        "Its architect, James Renwick Jr., was a young civil engineer who had never built anything so grand; he drew the Gothic design mostly from books. The first steeple was wood, replaced in marble in 1883, and most of the 46 stained glass windows came after Catharine Lorillard Wolfe gave the great Te Deum window."],
        'source': S("Grace Church: History", "https://gracechurchnyc.org/about/history/")},
    know=[{'h': "Step-free entry", 'p': "Grace offers accessible entry whenever it is open. Come to the 802 Broadway entrance, where ushers take you to the accessible north entrance, and accessible restrooms are on site.", 'src': S("Grace Church: Visit", "https://gracechurchnyc.org/visit/")},
          {'h': "An audio tour", 'p': "A free phone tour of the windows, the Bicentennial Organ and famous parishioners plays at (917) 791-5000. Walk clockwise around the church as it plays.", 'src': S("Grace Church: Architecture", "https://gracechurchnyc.org/about/architecture/")}],
    faq_extra=[["When does Grace Church open for the Christmas Pageant?", "Doors open at 3:30 PM for the 4 PM pageant."]],
    train_tip="From Union Square (4, 5, 6, L, N, Q, R, W), walk south on Broadway; Grace is on the left between 10th and 11th.",
)
D['christ-church-nyc-new-york-ny'] = dict(church_id='christ-church-nyc-new-york-ny', tradition='Anglican', church_page='https://christchurchnyc.com/', website_label='christchurchnyc.com', pending_checked='2026-12-07',
    story={'title': "Sunday mornings on East 87th Street", 'paras': ["Christ Church NYC meets every Sunday at 10 AM at 111 East 87th Street, with children's programs during the service. Its services open with singing and confession, then a prayer for the children before Sunday School, Bible readings, prayer and teaching, with Holy Communion every other week."],
        'source': S("Christ Church NYC: Rhythm of Worship", "https://christchurchnyc.com/rhythm-of-worship/")},
    transit="The 4, 5 and 6 stop at 86th Street and Lexington Avenue, a block away.")
D['prince-of-peace-lutheran-church-new-york-ny'] = dict(church_id='prince-of-peace-lutheran-church-new-york-ny', tradition='Lutheran', pending_checked='2026-12-07', church_page='', website_label='',
    transit="Cambria Heights is in southeast Queens, near the Nassau County line; buses run along Linden Boulevard and Francis Lewis Boulevard.")

for _cid, _u in U.items():
    D[_cid].update(_u)


# Churches that already have a story and notes: add to them (kept in order, never duplicated).
U2 = {}
U2['the-brick-presbyterian-church-new-york-ny'] = dict(
    story_add=["Brick has a particular claim on Christmas. Henry van Dyke, its pastor from 1883, wrote the words of Joyful, Joyful We Adore Thee and the Christmas tale The Story of the Other Wise Man, and the church credits him with starting to keep Christmas Day as a church holiday.",
               "During the Revolutionary War the British took over the first building, on Beekman Street, as a hospital and later a prison. The congregation moved to Fifth Avenue and 37th Street in 1858 and to Park Avenue in 1940."],
    story_src=S("Brick Church: History and Archives", "https://www.brickchurch.org/history-archives"),
    know_add=[{'h': "Two organs and a Steinway", 'p': "The Sanctuary organ is a 2005 Casavant Frères, the Chapel organ a 1996 Guilbault-Thérien, and a restored 1898 Steinway C grand stands in the Sanctuary. The Chancel Choir sings at the Christmas services, led by Minister of Music Raymond Nagem.", 'src': S("Brick Church: Ministry of Music", "https://www.brickchurch.org/ministry-of-music")},
              {'h': "The angel tree", 'p': "Brick's Be an Angel toy drive asks you to take an angel ornament from the tree, buy a gift for the child it represents and bring it to the Garden Room by December 11, or give online.", 'src': S("Brick Church: Be an Angel This Christmas", "https://www.brickchurch.org/post/be-an-angel-this-christmas-toy-drive")}],
    faq_add=[["Who wrote Joyful, Joyful We Adore Thee?", "Henry van Dyke, pastor of the Brick Church from 1883. He also wrote The Story of the Other Wise Man."]],
)
U2['the-first-baptist-church-in-the-city-of-new-york-ny'] = dict(
    know_add=[{'h': "Caroling first", 'p': "Three days before Christmas Eve, on Monday, December 21, the church goes Christmas caroling from 5:30 to 7 PM.", 'src': S("First Baptist: Events", "https://www.firstnyc.org/events")},
              {'h': "The pastor", 'p': "Harry Fujiwara has been pastor of First Baptist since September 2019, after six years as an associate pastor at North Shore Baptist Church in Bayside, Queens.", 'src': S("First Baptist: Our Pastors", "https://www.firstnyc.org/our-pastors")}],
    also=[A('Mon, Dec 21 · 5:30 PM', 'Christmas Caroling', 'First Baptist Church', 'https://www.firstnyc.org/events', 'Until 7 PM')],
)
U2['saint-peters-church-new-york-ny'] = dict(
    story_add=["The church you walk into dates from 1977, designed by Hugh Stubbins and Easley Hamner with Lella and Massimo Vignelli, and a city landmark since 2016. It stands free inside a block that runs from Lexington to Third Avenue between 53rd and 54th Streets. The floor and baptismal font are Caledonia granite, the furnishings red oak and steel, and everything moves, so the room can turn into a concert hall or a theater."],
    story_src=S("Saint Peter's Church: The Space", "https://www.saintpeters.org/the-space"),
)
U2['christ-church-nyc-united-methodist-new-york-ny'] = dict(
    story_add=["The church you see was dedicated in 1933, when the Madison Avenue Methodist Episcopal Church joined the 61st Street Church, which began in 1863 as a Sunday school in a hall above a Third Avenue saloon. Its pastor, Dr. Ralph W. Sockman, wanted a church for people of all communions, and the Byzantine sanctuary was built in marble and mosaic.",
               "In the apse mosaics are the words of the church's mission: to love God above all things and our neighbors as ourselves."],
    story_src=S("Christ Church NYC: Our History", "https://www.christchurchnyc.online/our-history"),
    know_add=[{'h': "A tour after church", 'p': "Christ Church gives tours of the sanctuary on the second Sunday of each month, after the 11 AM service, starting in the pews in front of the pulpit.", 'src': S("Christ Church NYC: Our History", "https://www.christchurchnyc.online/our-history")}],
)
U2['the-church-of-the-holy-trinity-new-york-ny'] = dict(
    story_add=["Serena Rhinelander bought extra land toward 87th Street so the church could be set back behind a lawn and trees. In 1899 the New York Evening Post called the garden a park for the surrounding tenements.",
               "The open bell tower rises 150 feet from the center of the block, crowned with terra-cotta finials, fleurs de lis and 15 gargoyles. A cloister links the rectory, the church and St. Christopher's House, so you can walk the whole complex without going outside."],
    story_src=S("Holy Trinity: Architecture", "https://www.holytrinity-nyc.org/architecture"),
)
U2['church-of-the-heavenly-rest-new-york-ny'] = dict(
    story_add=["Heavenly Rest was born after the Civil War: its first services were held at the Rutgers Female Institute on 42nd Street and Fifth Avenue. As Midtown filled with offices, the parish moved north, and the new church opened on Easter Day, March 31, 1929, a few months before the Depression. Mayor Fiorello LaGuardia worshiped there.",
               "On August 7, 1993, a fire in the chancel destroyed the organ console and choir stalls. The stained glass survived, and the church took a year to restore."],
    story_src=S("Heavenly Rest: Our History", "https://www.heavenlyrest.org/our-history-long-view"),
)
U2['st-bartholomews-church-new-york-ny'] = dict(
    story_add=["Before Park Avenue, St. Bart's stood at Madison Avenue and 44th Street in a church by James Renwick, with a triple portal by Stanford White. Bertram Goodhue designed the present church, and the parish moved in in 1918, bringing the White portal along.",
               "Music has long been part of St. Bart's. In 1905 it brought Leopold Stokowski from Europe to direct its choir, before he became one of the world's great conductors."],
    story_src=S("St. Bart's: History and Architecture", "https://stbarts.org/connect/history-and-architecture/"),
)
U2['west-end-collegiate-church-new-york-ny'] = dict(
    know_add=[{'h': "Inside the church", 'p': "The large octagonal pulpit has a carved oak base with the arms of the Reformed Church, and the carved oak pulpit chairs are in the Old Dutch style, as the 1893 yearbook describes them.", 'src': S("West End Church: Our History", "https://www.westendchurch.org/our-history")}],
)
for _cid, _u in U2.items():
    _f = os.path.join(P, _cid + '.json'); _p = json.load(open(_f)) if os.path.exists(_f) else {}
    _d = D[_cid]
    if 'story_add' in _u:
        _st = dict(_d.get('story') or _p.get('story') or {}); _paras = list(_st.get('paras') or [])
        _paras += [x for x in _u['story_add'] if x not in _paras]; _st['paras'] = _paras
        _st.setdefault('sources', []); 
        if _u['story_src'] not in _st['sources'] and _u['story_src'] != _st.get('source'): _st['sources'] = _st['sources'] + [_u['story_src']]
        _d['story'] = _st
    if 'know_add' in _u:
        _k = list(_d.get('know') or _p.get('know') or []); _hs = [k['h'] for k in _k]
        _d['know'] = _k + [k for k in _u['know_add'] if k['h'] not in _hs]
    if 'faq_add' in _u:
        _q = list(_d.get('faq_extra') or _p.get('faq_extra') or []); _d['faq_extra'] = _q + [q for q in _u['faq_add'] if q not in _q]
    if 'also' in _u:
        _a = list(_d.get('also') or _p.get('also') or []); _d['also'] = _a + [a for a in _u['also'] if a not in _a]


# Dec 7, second pass: a little more for the pages closest to the line, so each clears 80% with room.
U3 = {}
U3['the-brick-presbyterian-church-new-york-ny'] = dict(
    story_add=["Gardiner Spring, called in 1810 straight out of seminary, gave Brick its first full choir and the church bell it still has, and led the move to Fifth Avenue."],
    story_src=S("Brick Church: History and Archives", "https://www.brickchurch.org/history-archives"),
    know_add=[{'h': "Children in the choir", 'p': "Brick's Youth Choirs, led by Liz Richter, rehearse on Wednesday afternoons, sing on Sundays and lead songs at the Park Avenue Tree Lighting.", 'src': S("Brick Church: Ministry of Music", "https://www.brickchurch.org/ministry-of-music")}],
    know_add2=[{'h': "Born of the Wall Street Church", 'p': "Brick opened in 1767 because the Wall Street Church had grown too crowded; one set of pastors, led by the Rev. Dr. John Rodgers, served both until Brick became a congregation of its own in 1809.", 'src': S("Brick Church: History and Archives", "https://www.brickchurch.org/history-archives")}],
    faq_add=[["Does Brick Church have a children's choir?", "Yes. The Youth Choirs, led by Liz Richter, rehearse on Wednesday afternoons and sing on Sundays and at the Park Avenue Tree Lighting."]],
)
U3['saint-peters-church-new-york-ny'] = dict(
    story_add=["Inside is Louise Nevelson's Chapel of the Good Shepherd, finished in 1977: a whole room of white sculpture, now being restored, that the chapel's keepers call a harbor for the spirit.",
               "Jazz came with Pastor John Garcia Gensel, who started Jazz Vespers in 1965 for musicians who played until 4 AM and could not make a 9 AM service. It has met at Saint Peter's every week since May 15, 1966."],
    story_src=S("Saint Peter's: Jazz at 60", "https://www.saintpeters.org/jazz60"),
    know_add=[{'h': "Step-free entrance", 'p': "Use the Lexington Avenue entrance, which is wheelchair accessible. An elevator serves the three main floors, and accessible restrooms are on Lower Level 1.", 'src': S("Saint Peter's: Visit", "https://www.saintpeters.org/visitchurch")}],
)
U3['the-first-baptist-church-in-the-city-of-new-york-ny'] = dict(
    families={'title': "Children at First Baptist", 'paras': ["On Sundays First Baptist runs a nursery for ages 0 to 2 and children's church for ages 3 to 6, with screened and trained helpers. The Christmas Eve service is listed from 6 to 8 PM, so younger children may want a nap first."],
              'links': [L('First Baptist: What to Expect', 'https://www.firstnyc.org/what-to-expect')]},
    faq_add=[["Does First Baptist go Christmas caroling?", "Yes, on Monday, December 21, from 5:30 to 7 PM."]],
)
U3['christ-church-nyc-united-methodist-new-york-ny'] = dict(
    faq_add=[["Can you tour Christ Church NYC?", "Yes. Tours of the sanctuary start after the 11 AM service on the second Sunday of each month, and the office can arrange group tours at other times."]],
)
U3['church-of-st-ignatius-loyola-new-york-ny'] = dict(
    faq_add=[["How big is the organ at St. Ignatius Loyola?", "The N.P. Mander organ, dedicated in 1993, has about 5,000 pipes and weighs 30 tons. The parish calls it the largest tracker organ in New York."]],
)
U3['the-riverside-church-new-york-ny'] = dict(
    know_add=[{'h': "Walk the labyrinth", 'p': "On the floor of the chancel is a labyrinth adapted from the medieval maze at Chartres, the cathedral Riverside is modeled on.", 'src': S("Riverside Church: History", "https://www.trcnyc.org/history")}],
    faq_add=[["How tall is Riverside Church?", "Its 20 floor tower rises 392 feet, the tallest church in the United States, the church says. The first service was held on October 5, 1930."]],
)
U3['west-end-collegiate-church-new-york-ny'] = dict(
    faq_add=[["Where are the millstones at West End Collegiate Church?", "In the vestibule. They come from the New Amsterdam gristmill whose loft held the Collegiate Church's first services in 1628."]],
)
U3['the-church-of-the-holy-trinity-new-york-ny'] = dict(
    faq_add=[["Does Holy Trinity have a garden?", "Yes. The church sits back from East 88th Street behind a garden, which the New York Evening Post in 1899 called a park for the surrounding tenements."]],
)
U3['st-bartholomews-church-new-york-ny'] = dict(
    faq_add=[["Who designed St. Bart's on Park Avenue?", "Bertram Goodhue. The parish moved in in 1918, keeping the Stanford White portal from its old church on Madison Avenue."]],
)
U3['church-of-the-heavenly-rest-new-york-ny'] = dict(
    faq_add=[["When was the Church of the Heavenly Rest built?", "The church at 1085 Fifth Avenue opened on Easter Day, March 31, 1929."]],
)
for _cid, _u in U3.items():
    _f = os.path.join(P, _cid + '.json'); _p = json.load(open(_f)) if os.path.exists(_f) else {}
    _d = D[_cid]
    if 'families' in _u: _d['families'] = _u['families']
    if 'story_add' in _u:
        _st = dict(_d.get('story') or _p.get('story') or {}); _paras = list(_st.get('paras') or [])
        _paras += [x for x in _u['story_add'] if x not in _paras]; _st['paras'] = _paras
        _srcs = list(_st.get('sources') or [])
        if _u['story_src'] not in _srcs and _u['story_src'] != _st.get('source'): _srcs.append(_u['story_src'])
        _st['sources'] = _srcs; _d['story'] = _st
    if 'know_add' in _u:
        _k = list(_d.get('know') or _p.get('know') or []); _hs = [k['h'] for k in _k]
        _d['know'] = _k + [k for k in _u['know_add'] if k['h'] not in _hs]
    if 'faq_add' in _u:
        _q = list(_d.get('faq_extra') or _p.get('faq_extra') or []); _d['faq_extra'] = _q + [q for q in _u['faq_add'] if q not in _q]
    if 'know_add2' in _u:
        _k = list(_d.get('know') or _p.get('know') or []); _hs = [k['h'] for k in _k]
        _d['know'] = _k + [k for k in _u['know_add2'] if k['h'] not in _hs]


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
            'the-riverside-church-new-york-ny': 'Morningside Heights', 'saint-augustine-saint-francis-xavier-brooklyn-ny': 'Park Slope, Brooklyn', 'fifth-avenue-presbyterian-church-new-york-ny': 'Midtown', 'grace-church-new-york-ny': 'Greenwich Village', 'church-of-st-ignatius-loyola-new-york-ny': 'Upper East Side', 'west-end-collegiate-church-new-york-ny': 'Upper West Side', 'danish-seamens-church-brooklyn-ny': 'Brooklyn Heights', 'metropolitan-baptist-church-brooklyn-ny': 'Bensonhurst, Brooklyn', 'calvary-church-new-york-ny': 'Stuyvesant Square', 'christ-church-nyc-new-york-ny': 'Upper East Side', 'prince-of-peace-lutheran-church-new-york-ny': 'Cambria Heights, Queens', 'st-nicholas-antiochian-orthodox-cathedral-brooklyn-ny': 'Boerum Hill, Brooklyn'}[cid]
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
