"""Louisiana (Dec 10 2026, docs/louisiana-regions.md): the flagship events the guides were missing, each a new event page
(noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026.
- Noel Acadien au Village at LARC's Acadian Village (Lafayette): acadianvillage.org (December hours: 5:30 to 9 pm, a ticket
  required) and its Noel Acadien flyer on the same site (45th year, December 1 to 23, nightly, weather permitting; $12 at the
  gate, $11 online, $10 in advance at area Shoprite stores; entertainment, carnival rides, photos with Santa, local food).
  The nightly entertainment schedule is LARC's own image (lafayettelarc.org).
- Holiday Light Safari at the Alexandria Zoo: thealexandriazoo.com/holidaylightsafari.html (December 11, 12, 18, 19, 21 to
  23 and 26; 5:30 pm, last entry 8, closed 9; $10 a person ages 2 and up; separately ticketed; train ride, Santa, cookies
  and a craft at Atwood's Merry Creations).
Rows start December 11; past nights are left off. Neither is free."""
_NOEL = [f'2026-12-{d}' for d in range(11, 24)]
_SAFARI = ['2026-12-11', '2026-12-12', '2026-12-18', '2026-12-19', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-26']
NEW = [
 dict(g='laf', slug='noel-acadien-au-village-lafayette-la', new=True,
      n='Noel Acadien au Village', town='Lafayette', tag='Christmas lights', ty='lights santa outing',
      venue='LARC&rsquo;s Acadian Village', street='200 Greenleaf Dr', loc='Lafayette', zip='70506', lat=30.17776, lng=-92.09361,
      d=[[x, '17:30', '21:00', ''] for x in _NOEL],
      when='Nightly through December 23, 2026, 5:30 to 9 pm (weather permitting)',
      cost='$12 at the gate, $11 online, $10 in advance at area Shoprite stores', free=False, ages='All ages',
      body=['LARC&rsquo;s Acadian Village, a re-created Cajun village of old houses, a chapel and a general store on the south side of Lafayette, holds its 45th Noel Acadien au Village from December 1 to 23. The 10-acre grounds are decorated with lights and holiday displays, and the evenings add carnival rides, local food and photos with Santa.',
            'Each night has local entertainment on the pavilion and in the chapel, mostly school choirs, bands and dance studios, with a Cajun Nativity book reading on some evenings. The festival is a fundraiser for LARC, which serves people with intellectual and developmental disabilities, and the village is open by day at regular admission.'],
      tip='Tickets are a dollar cheaper online than at the gate, and the nightly entertainment schedule is posted on LARC&rsquo;s site if you want to time it for a choir or the Cajun Nativity reading.',
      host=('LARC&rsquo;s Acadian Village', 'https://acadianvillage.org/'),
      src='https://acadianvillage.org/', signup='Tickets'),
 dict(g='la', slug='holiday-light-safari-at-the-alexandria-zoo-la', new=True,
      n='Holiday Light Safari at the Alexandria Zoo', town='Alexandria', tag='Christmas lights', ty='lights animals santa',
      venue='Alexandria Zoological Park', street='3016 Masonic Dr', loc='Alexandria', zip='71301', lat=31.28802, lng=-92.45884,
      d=[[x, '17:30', '21:00', ''] for x in _SAFARI],
      when='December 11, 12, 18, 19, 21, 22, 23 and 26, 2026, 5:30 to 9 pm (last entry 8 pm)',
      cost='$10 a person, ages 2 and up', free=False, ages='All ages',
      body=['The Alexandria Zoo reopens after dark as Holiday Light Safari, a walk along lit paths past lighted animal figures, with a train ride through more lights and music, a visit with Santa, and a cookie and a craft at Atwood&rsquo;s Merry Creations.',
            'It is ticketed apart from the daytime zoo, which closes at 5 pm; zoo memberships and passes are not valid on safari nights. The zoo posts any weather cancellation on its Facebook page.'],
      tip='Most of the animals are asleep by safari time, so we would tell the kids it is a lights walk with a train ride and Santa, not a night at the zoo.',
      host=('Alexandria Zoo', 'https://www.thealexandriazoo.com/holidaylightsafari.html'),
      src='https://www.thealexandriazoo.com/holidaylightsafari.html', signup='Tickets'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
