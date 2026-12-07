# Claims

One file per task in progress, named `<yyyy-mm-dd>-<short-task>.md`. Read [../parallel-work.md](../parallel-work.md)
first. Check open PR branches for claims too, not only `main`.

Template:

```
# Claim: <task>
- Agent/session: <link or id>
- Branch: <branch>
- Started: <date time, Pacific>
- Scope: <cities, churches or pages>
- Files I will change: <list>
- Files I will regenerate: <list of tools/ce/out/*.sql>
- Status: working | PR #<n> | done
- Done so far / next: <one line each, when handing off>
```

Scheduled tasks already claimed (they run on their own; coordinate with them):

- `2026-12-15` and `2026-12-21`: recheck every NYC Christmas Eve time and add newly posted churches (overlays
  `new-york-ny.json` and `bronx-ny.json`, out files `new-york-ny.sql`, `bronx-ny.sql`, `profiles.sql`). Avoid editing
  those overlays on those mornings.
