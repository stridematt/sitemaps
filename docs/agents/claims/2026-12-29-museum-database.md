# Claim: train museum database, then the new /train-museums hub
- Branch: museums/bulletproof
- Started: 2026-12-29, Pacific
- Scope: tools/museum-db/ and the weekly check. Next: worker/src/museum-index.js and the museum part of worker/src/sitesearch.js
- Status: PR open

- Dec 29 2026, branch `search/museum-db`: the site search reads the museum database (`worker/src/museum-search.js`, `sitesearch.js`, generated `museum-index.js`). Next: the new /train-museums hub on the same search.

- Dec 29 2026, branch `museums/new-hub`: the new hub, shown at /train-museums?hub=new (`worker/src/museum-hub*.js`, `hometrains.js` museumRides, `sitesearch.js` hub=1). Next: launch after Matt reviews, then remove the old hub from the page.
