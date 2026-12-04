# Frankfurt flagships (Dec 4, 2026)

English `/germany-events/frankfurt/best-christmas-activities` (new; there was no English Frankfurt page) and German
`/weihnachten-mit-kindern/frankfurt` (moved from `/christmas-events/weihnachten-mit-kindern-frankfurt`).
Only events inside Frankfurt (Matt, Dec 4): 19 from the German guide plus 4 new (Advent calendar on the Historisches
Museum, the Christmas boat program, the Hafenbahn steam train, A Christmas Carol in English). Same host link, dates
and times in both languages.

1. `events.py`: English text for the German guide's events, the new events in both languages, `DROP`.
2. `mkcards.py` (with `fcard.py`): English cards from the Paris English card markup, German cards from the
   Frankfurt German card markup.
3. `enbuild.sh`: English event pages (sa/ pipeline), card links aligned to the page slugs.
4. `debuild.sh` + `dejson.py` + `depost.py`: German event pages, template strings matched to the live German pages.
5. `gen_fra.py`: lede, how, three day plans, Christmas trains, Hesse school break (Dec 23 to Jan 12), calmer picks,
   history (1393, Goethe 1774, Bethmännchen, Struwwelpeter 1844, the 2026 tree), FAQ, sources, plan JSON-LD.
6. `assemble_fra.py`: English built on the Paris English city page template with every card replaced; German built on
   the German page with past and out-of-town cards out. `lang_mk.py`: the EN/DE switch.
