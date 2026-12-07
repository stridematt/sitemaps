# Several agents at once

Several agents (and Matt) can work in this repo at the same time. The rules below keep them from undoing each other's
work or producing pull requests that cannot be merged. They come from what went wrong earlier in the season: generated
files edited in two branches, a bundle committed by hand, and one test broken on `main` by a merge that changed text
another page depended on.

## 1. Claim before you start

One file per task in [claims/](claims/), named `<yyyy-mm-dd>-<short-task>.md`, committed on your branch as the first
commit and pushed right away (open the PR as a draft if you like). Before claiming, run `git fetch origin` and read
`claims/` on `origin/main` **and** on open PR branches:

```
git fetch origin && gh pr list --state open --json number,title,headRefName --jq '.[] | "#\(.number) \(.headRefName) \(.title)"'
for b in $(gh pr list --state open --json headRefName --jq '.[].headRefName'); do git ls-tree -r --name-only origin/$b -- docs/agents/claims/; done | sort -u
```

A claim says what you will touch. Template:

```
# Claim: <task>
- Agent/session: <link or id>
- Branch: <branch>
- Started: <date time, Pacific>
- Scope: <cities, churches or pages>
- Files I will change: <list>
- Files I will regenerate: <list of tools/ce/out/*.sql>
- Status: working | PR #<n> | done
```

Delete your claim file in the same PR that finishes the task (or set Status to done). If a claim is more than a day old
with no PR, it is abandoned and the task is free.

## 2. Split work so files do not collide

| Safe to split by | Example |
|---|---|
| City overlay | one agent on `overlays/new-york-ny.json`, another on `overlays/bronx-ny.json` |
| Church profile | one file per church in `tools/ce/page/profiles/` |
| Page type | one agent on `church-page.js`, another on `guide-page.js` |

Two agents on the same overlay file is fine **only** if each edits different church entries and rebases before the
PR (JSON entries merge cleanly when they are not adjacent; if Git conflicts, keep both entries).

## 3. Generated files: regenerate, never hand-merge

`tools/ce/out/*.sql`, `tools/ce/out/profiles.sql`, `tools/ce/out/videos.sql` and `tools/ce/data/guides.json` are built.
On a conflict, do not edit them by hand:

```
git fetch origin && git rebase origin/main          # on conflict in a built file:
git checkout --theirs tools/ce/out/<file>.sql        # take main's copy (either side is fine, it is rebuilt next)
python3 tools/ce/build_sql.py --check && python3 tools/ce/profiles_sql.py
git add tools/ce/out && git rebase --continue
```

`build_sql.py` rewrites every city's file (the header carries the build date). Keep only the cities you changed:

```
for f in $(git diff --name-only tools/ce/out/); do case $f in *new-york-ny.sql|*profiles.sql) ;; *) git checkout -- $f;; esac; done
```

(list your own cities in the `case`). Never commit `worker/deploy/rtt-hreflang.min.js`.

## 4. Shared lists in `worker/src/index.js`

`EVE_RELEASED`, `RTT_NOINDEX` and `RTT_REDIRECTS` are lists many tasks touch. Add or remove single lines, each with a
dated comment, and never reorder or reformat the list, so concurrent edits merge. `EVE_RELEASED` is one long line: add
your path at the end of the array.

## 5. Shared CSS and template text

`CHURCH_CSS` (church-page.js) and `GUIDE_CSS` (guide-page.js) are also served as one hashed file. Add rules at the
start of the template string rather than editing the middle of a long rule, so two changes rarely touch the same line.

Visible template text on church pages counts against every page's uniqueness score. A sentence added to every church
page lowers every score. Run `node --no-warnings tools/ce/page/uniqueness.mjs all` after any template change. The
lowest pages on Dec 7 were Grace (80.2%), Calvary-St. George's (80.3%) and Brick (80.5%).

## 6. One PR per task, small

- Branch name: `<area>-<task>`, e.g. `nyc-recheck-dec15`, `queens-guide`.
- Rebase on `origin/main` right before opening the PR and again if CI is slow and `main` moved.
- PR description: what changed, how it was checked, and the exact D1 load command (rule 3 in AGENTS.md).
- Confirm `mergeable` / `clean` before asking Matt to merge.

## 7. Handing off mid-task

If you stop before finishing, push the branch, set your claim's Status to what is done and what is next (one line
each), and link it in your last message. The next agent continues from the claim, the branch and
[christmas-eve-handoff.md](christmas-eve-handoff.md) without needing your conversation.
