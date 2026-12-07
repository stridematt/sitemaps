import json, sys, shutil
TODAY = '2026-12-05'
HEAD = {
 'shreveport-la': 'Christmas in Roseland, BELIEVE at Shreveport Aquarium and Rockets Over the Red',
 'memphis-tn': 'Starry Nights at Shelby Farms, the Zoo Lantern Festival and Christmas at Graceland',
 'virginia-beach-va': 'the new Holiday Trail of Lights, the Holiday Parade at the Beach and the Lynnhaven boat parade',
 'syracuse-ny': 'Lights on the Lake, the Gingerbread Gallery and Holiday Nights at the zoo',
 'riverside-ca': 'the Mission Inn Festival of Lights, Candy Lane and THE POLAR EXPRESS in Perris',
 'omaha-ne': 'Christmas at Union Station, the Holiday Lights Festival and Zoolightful',
 'mesa-az': 'the Mesa Temple lights, the Mesa Santa Express and the Merry Main Street ice rink',
 'minneapolis-mn': 'A Christmas Carol at the Guthrie, the Holly Trolley and the Christkindl Market',
 'saint-paul-mn': 'the North Pole Express, the CPKC Holiday Train and the European Christmas Market',
 'hartford-ct': 'free skating at Winterfest, the Wadsworth Festival of Trees and A Christmas Carol',
 'buffalo-ny': 'Poinsettias After Dark, Holiday Pops and three Santa trains nearby',
 'stockton-ca': 'the Lighted Boat Parade, snow on the Lincoln Center Brickwalk and Santa Sunday at the Haggin',
 'south-bend-in': 'Santa’s House, Holiday Lights on the Diamond and the Southold Nutcracker',
 'fresno-ca': 'Christmas Tree Lane, the Downtown Christmas Parade and ZooLights',
 'topeka-ks': 'Zoo Lights, Winter Wonderland at Lake Shawnee and Ballet Midwest’s Nutcracker',
 'santa-rosa-ca': 'the ice show at Snoopy’s Home Ice, Railroad Square carriages and the Northern Lights walk',
 'port-saint-lucie-fl': 'PSLinLights, Winter Wonderland and the Fort Pierce boat parade',
 'port-orange-fl': 'the Holiday Parade, the Speedway lights and Breakfast with Santa at The Casements',
 'naperville-il': 'Naper Lights, Holly Jolly Days at Naper Settlement and Santa’s Trolley Express',
 'cleveland-oh': 'Wild Winter Lights, Tower City for the Holidays and the North Pole Adventure train',
}
ROWS = [l.strip().split('|') for l in open('/home/claude/batch/batch8_done.txt') if l.strip()]
out = []
for folder, city, st, title, slug in ROWS:
    D = f'/home/claude/{slug}/'
    meta = json.load(open(D + 'old_meta.json')); C = json.load(open(D + 'cards.json'))
    def last(c): return max((e[3] or e[0]) for e in c['d'])
    cur = [c for c in C if last(c) >= TODAY]
    free = [c for c in cur if c['facts'].get('Cost', '').lower().startswith('free')]
    h = open(D + 'new_stored.html', encoding='utf-8').read()
    shutil.copy(D + 'new_stored.html', f'/tmp/st8/{slug}.html')
    n, f = len(cur), len(free)
    desc = f'{n} Christmas events in {title} for 2026, fact-checked Dec 5: {HEAD[slug]}. {f} are free.'
    if len(desc) > 160: desc = f'{n} Christmas events in {title} for 2026, fact-checked Dec 5: {HEAD[slug]}.'
    out.append({'old': slug, 'folder': folder, 'city': city, 'st': st, 'title': title, 'oldId': meta['id'], 'publishOn': 1796472000000,
                'iso': '2026-12-05', 'len': len(h), 'newTitle': f'Christmas Events in {title} for Kids, Families and Couples (2026)',
                'seoTitle': f'Christmas Events in {title} 2026: {n} Events, {f} Free', 'seoDesc': desc})
    print(slug, n, f, len(desc), len(out[-1]['seoTitle']))
json.dump(out, open('/tmp/st8/manifest.json', 'w'), indent=0)
