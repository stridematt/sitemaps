"""Cards for the inner-suburb events that move into the Boston city guide in the Massachusetts merge (Dec 9 2026).
Checked on the hosts' pages Dec 9 2026 (ma-notes.md). Same method as tools/regions/al/suburb_cards.py.
Usage: python3 boston_cards.py <boston post json>   (writes /home/claude/extra/cards.json for add_cards.py)"""
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'al'))
import suburb_cards as S
S.CHECKED = '2026-12-09'
CARDS = [
 dict(slug='holiday-open-house-at-the-longfellow-house-cambridge-ma', n='Holiday Open House at the Longfellow House in Cambridge', town='Cambridge',
      tag='Holiday house tour', ty='history', fl='free weekend', l='105 Brattle Street, Cambridge, MA 02138',
      d=[['2026-12-11', '13:00', '16:00', ''], ['2026-12-11', '17:00', '20:00', '']], when='Friday, December 11, 2026: early-bird open house 1 to 4 pm, evening open house 5 to 8 pm', cost='Free', ages='All ages',
      body=['The National Park Service opens the Longfellow House, decorated in period style with seasonal objects from the museum collection. The evening hours add a luminaria display on the grounds.',
            'It is free with no reservations. Every bag, even a small one, goes to the bag check before entering the house.'],
      tip='Leave bags at home to skip the bag check line; the afternoon hours are the quieter ones.',
      host='Longfellow House Washington&rsquo;s Headquarters (National Park Service)', hosturl='https://www.nps.gov/long/planyourvisit/holidays.htm', signup='No reservations'),
 dict(slug='juletrefest-for-barn-childrens-christmas-party-west-newton-ma', n='Juletrefest for Barn: a Norwegian Children&rsquo;s Christmas Party in West Newton', town='Newton',
      tag='Holiday party', ty='crafts', fl='weekend indoor', l='Scandinavian Cultural Center, 206 Waltham Street, West Newton, MA 02465',
      d=[['2026-12-12', '13:00', '15:00', '']], when='Saturday, December 12, 2026, 1 to 3 pm', cost='No price listed by the host', ages='Kids',
      body=['Norumbega Lodge holds its annual children&rsquo;s Christmas party, Juletrefest for barn, at the Scandinavian Cultural Center in West Newton.',
            'The lodge&rsquo;s flyer on its event page has the details.'],
      tip='Open the lodge&rsquo;s flyer before you go; it lists what the afternoon includes.',
      host='Norumbega Lodge', hosturl='https://norumbegasofn.org/event/juletrefest-for-barn/', signup='See the lodge&rsquo;s flyer'),
]
if __name__ == '__main__':
    T = S.template(json.load(open(sys.argv[1]))['item']['body'])
    cards, meta = {}, {}
    for e in CARDS:
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    json.dump({'boston': {'cards': cards, 'meta': meta}}, open('/home/claude/extra/cards.json', 'w'), ensure_ascii=False)
    print(list(cards))
