# How to read web pages (MANDATORY)

The person is asleep and cannot approve prompts. **Never call WebFetch** (it waits for an approval nobody will give,
and you will hang until morning). Use these instead:

1. **Search:** `WebSearch` (no approval needed).
2. **Read any external page:** the built-in browser tool `mcp__remote-devices__Claude_Browser__browser_repl`
   (load it first with ToolSearch: `select:mcp__remote-devices__Claude_Browser__browser_repl`).
   Several agents share this browser and one JavaScript context, so:
   - Name every variable with your own prefix (e.g. `PHX_tab`, `PHX_t`) so you never clash with another agent.
   - On your first call, open your own empty tab (an empty tab prints almost nothing):
     ```js
     var PHX_tab = await browser.tabs.create("about:blank");
     ```
     Use `var` (not let/const) so a retry can declare it again.
   - Read pages by navigating your tab and printing text only (never print snapshots of whole pages):
     ```js
     await PHX_tab.page.goto("https://example.com/holiday");
     var PHX_t = await PHX_tab.page.locator("body").innerText();
     console.log(PHX_t.slice(0, 12000));
     ```
     Read several pages in one script (loop over URLs), each sliced, to save time. A call stops after 45 seconds.
   - If a call fails with "needs_request_access", skip that site and use another official source; do not wait.
   - Close your tab at the end: `await PHX_tab.close();`
3. **Our own site** (rallytakesthetrain.com pages, town guides, event pages, museum pages): use `curl -s` in Bash
   on `https://rally-takes-the-train-site.squarespace.com/<path>` (same content, no Worker), or the live
   `https://www.rallytakesthetrain.com/<path>`.

**Tab limit:** the browser holds only about 6 tabs. Open exactly ONE tab, reuse it for every page (goto), and close
it as soon as you finish a research round. If tabs.create fails with a tab limit, wait 30 seconds and retry; never open
a second tab.
