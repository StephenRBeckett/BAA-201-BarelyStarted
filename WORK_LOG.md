# BarelyStarted: Work log

One entry per working session, newest at the end. Earlier work in Claude Chat is summarised in
`docs/handover/`.

## 2026-11-30 — Claude Code (Opus 5.5): handover, repo set-up and first push

- Request: Take over the app from Claude Chat, review the house standards, and get it onto GitHub.
- Changes and why: Reviewed the house standards against the handover pack and listed nine gaps
  with recommendations. Copied the Claude Chat export into `BarelyStarted/`. Replaced `.gitignore`
  with the house-standard list. Started `docs/ROADMAP.md` with issue #1 (rename). Product name
  confirmed as BarelyStarted (D-014).
- Checks: build passes; 174/174 tool examples, 20/20 scenarios, 4,000 fuzz runs with 0 bad.
- Git and deployment: commit `07600f3` pushed to the private repo `BAA-201-BarelyStarted`
  (D-017). Not deployed.
- Next: Cloudflare set-up.

## 2026-12-03 — Claude Code (Opus 5.5): first deploy and project documents (v0.1.0)

- Request: Publish to Cloudflare, then add the house-standard project documents.
- Changes and why: Added `package.json`, `wrangler.jsonc`, `.claude/launch.json` and Wrangler
  4.170. Published the unchanged prototype to prove the route (D-015, D-016). Added the brand guide
  PDF, `docs/HOSTING.md`, the v0.1.0 roadmap entry, `AGENTS.md`, `CLAUDE.md`,
  `docs/HOUSE_STANDARDS.md` (unchanged copy), the Claude Chat handover pack in `docs/handover/`, a
  README in the standard layout, this log and `DECISIONS.md`.
- Checks: all tests pass. Local site runs; the café example builds 86 guide pages locally and live.
  The live file matches the local build. Not checked: printing to PDF, phones, accessibility,
  other browsers.
- Git and deployment: v0.1.0 in commit `ade4e1c`, pushed. Deployed to production at
  https://baa-201-barelystarted.baa-201-barelystarted.workers.dev. The project documents were
  committed and pushed separately on 2026-12-07 ("Add house-standard project documents"); they
  don't change the app, so there is no new version and nothing to deploy.
- Next: decide whether BarelyStarted uses Barely Artificial's look or its own, then the redesign.
  Consider tidying the workers.dev subdomain.

## 2026-12-07 — Claude Code (Opus 5.5): redesign, rename and version display (v0.2.0)

- Request: A modern interface. Stephen chose Barely Artificial's look (D-018) and the "Manual"
  layout (D-019) from four mock-ups, and agreed the scope and embedded fonts (D-020, D-021).
- Changes and why: New page shell and theme values in `src/template.html`; new welcome screen,
  "Your manual so far" panel, progress, manual contents layout and focus handling in
  `src/main-ui.js`; fonts, logos and version embedded by `src/build.js`. The engine and data were
  not changed. Mock-ups kept in `docs/design/`. Roadmap issues #1 and #8 shipped; #7 shipped with
  checks remaining; #13 and #14 logged. See the roadmap's v0.2.0 entry.
- Checks: all tests pass (174, 20, 4,000). Used in the app locally in both themes and at phone
  width; details and gaps are in the roadmap entry. Not checked: print preview, real phones, a
  screen reader, other browsers.
- Review changes, same day: Stephen couldn't get "Start again" to work and asked for a warning
  with Yes and No buttons. Cause: it used the browser's own pop-up, which the Claude preview pane
  doesn't show. Replaced with a warning drawn in the page (`#reset-ask` in `src/template.html`,
  called from `src/main-ui.js`). Re-ran all tests (pass) and tried No, Yes and both themes in the
  preview. Stephen also asked about saving; the detail is logged under #6, not built.
  He then reported that section 9's top answer didn't pass down to the per-decision list. Cause
  and fix are in the roadmap's v0.2.0 entry (`src/main-ui.js`, section I change handler). Tests
  re-run (pass) and checked in the preview. He also reported the launch date's year couldn't be
  typed; fixed the same way (see the roadmap entry). Logged #15 and #16.
- Git and deployment: committed on 2026-12-07 at Stephen's request (the commit titled "v0.2.0").
  Not pushed, not deployed. Production is still v0.1.0.
- Next: v0.3.0, the decision tools flow (#17), which Stephen asked for. Push and deploy when he
  asks. Then the Paged.js test (#4).

## 2026-12-07 — Claude Code (Opus 5.5): decision tools one at a time (v0.3.0)

- Request: Stephen found the decision tools section confusing and agreed to Claude's suggested
  flow, built as v0.3.0 after committing v0.2.0 (D-022, #17).
- Changes and why: new one-at-a-time flow in `src/main-ui.js` (toolsFlowHtml, nextTool, the
  section T button handlers, scroll and focus after each action); working folded away in the
  result views in `src/template.html`; styles for the decision list. Also fixed the header
  overflowing on small phones and let wide calculator tables scroll. Logged #15, #16 and the rest
  of #17.
  Later the same day, at Stephen's request: plain titles and one-line descriptions for all 24
  decisions (wording by Claude, approved by Stephen); manual instructions logged under #5, #18 and
  #19; "who we are" and "how we can help" wording drafted and approved
  (`docs/content/manual-about-pages-draft.md`).
- Checks: all tests pass (174, 20, 4,000). Used in the app locally; details and gaps are in the
  roadmap's v0.3.0 entry.
- Git and deployment: v0.2.0 is commit `72ce88f`. v0.3.0 was committed and both were pushed on
  2026-12-07 at Stephen's request (v0.3.0 is commit `1b27458`). Deployed to production the same day at his
  request: Cloudflare version `d7fc8df7`, checked live (see the roadmap's v0.3.0 entry).
- Next: step two of #17 (plain-sentence results), or the Paged.js test (#4) before the manual
  layout (#5). Stephen to check print preview.

## 2026-12-07 — Claude Code (Opus 5.5): author's note removed from the guides (v0.3.1)

- Request: Stephen sent a print preview of Guide 1.3 and agreed to remove "Re-check at time of
  publishing" from the guides.
- Changes and why: removed the phrase from all 178 files in `guides/` by script. Logged the
  print findings under #5 and #11 ("(not researched)" appears 301 times and is left for #11).
- Checks: all tests pass (174, 20, 4,000); the built page no longer contains the phrase; checked
  in the app locally.
- Git and deployment: committed, pushed and deployed on 2026-12-07 at Stephen's request
  (Cloudflare version `a15c8574`, checked live). Production is v0.3.1.
- Next: step two of #17, the Paged.js test (#4), or saving (#6).

## 2026-12-07 — Claude Code (Opus 5.5): plain answers on every decision (v0.4.0)

- Request: Stephen asked for step two of #17.
- Changes and why: result views for the 17 tools that used the standard table (`VIEWS` in
  `src/template.html`), headlines added to the idea, marketing and paperwork results, and plain
  titles for 8.2 and 14.2 (`TOOL_PLAIN` in `src/main-ui.js`). See D-023 and the roadmap entry.
- Checks: all tests pass (174, 20, 4,000). Every worked example and an empty run of every tool
  drawn in the app without errors. Gaps are in the roadmap entry.
- Git and deployment: Stephen approved the wording, then asked for commit, push and deploy on
  2026-12-07. Deployed as Cloudflare version `d8168ff8` and checked live. Production is v0.4.0.
- Next: the Paged.js page-number test (#4), then the manual layout (#5), which Stephen has asked
  for after noticing the printed manual has no cover, intro or index yet.

## 2026-12-07 — Claude Code (Opus 5.5): Paged.js page-number test (#4)

- Request: Stephen asked for the page-number test after noticing the printed manual has no
  cover, intro or index.
- Changes and why: none to the app. Built a throwaway test page in `paged-test/` (untracked) and
  ran it in Chrome with a script kept outside the repo. Findings are in the roadmap under #4.
- Checks: contents page numbers 178 of 178 correct on the largest manual; timings in the roadmap.
- Git and deployment: roadmap and work log changed, not committed. Nothing deployed.
- Next: Stephen to decide whether to build the manual layout (#5) with Paged.js, and what to do
  about the manual's length.

## 2026-12-10 — Claude Code (Opus 5.5): printable manual, saving and privacy notice (v0.5.0)

- Request: Stephen asked for #5 and #19 (the finished, downloadable manual), then #6 (saving), and
  for generic privacy notice wording.
- Changes and why: new `src/book.js` builds the printable manual and lays it out with Paged.js in
  a new tab (D-024); cover questions in section J; the D-011 tick box; saving on the device with
  "Save my plan" and "Load a plan" (D-025); a privacy notice in the footer and the manual; wording
  changed from "nothing stored" to "saved only on this device". `src/build.js` embeds Paged.js
  0.4.3 (new dev dependency). Legal wording notes for the solicitor:
  `docs/content/legal-wording-draft.md`. Details in the roadmap's v0.5.0 entry.
- Checks: `npm test` passes (174, 20, 4,000). Printable manual tested in headless Chrome with
  scripts kept outside the repo: café 405 pages in 27 s, largest 726 pages in 76 s, every page
  number checked against where its guide starts (0 wrong). Saving tested in the app by script.
  Not checked: Firefox, Safari, phones, a screen reader, the print window by hand.
- Git and deployment: committed (`99c5b4b`) and pushed to `main`, then deployed to production
  (Cloudflare version `9674e9bc`), each at Stephen's request. Live checks in the roadmap.
  `paged-test/` is still untracked and can be
  deleted.
- Next: Stephen to try the printable manual locally, then decide on commit, push and deploy.
  Waiting on Stephen: the solicitor's review (#10), which questions go in the short first pass
  (#6), and whether he wants a frame round each page.

## 2026-12-15 — Claude Code (Opus 5.5): quick start, essentials manual and example manuals (v0.6.0)

- Request: after testing v0.5.0, Stephen asked for a light version (a short questionnaire that
  makes a smaller manual, with the option to add more) and sample manuals for 4 or 5 kinds of
  business. He accepted Claude's suggested design ("Yes, build both"), then chose the essentials
  manual when Claude found fewer questions alone didn't shorten the manual.
- Changes and why: `src/main-ui.js` (quick or full choice, quick question list, "about N
  questions left", "This is your essentials manual" note, "Add more detail", example manual
  screens, mode kept in saved plans); `src/book.js` (essentials version of each guide, essentials
  notes on the cover and "Start here", example pages); `src/template.html` (styles). Also fixed
  Stephen's report that the printable manual was cut off on phones (`src/book.js`). Details in
  the roadmap's v0.6.0 entry and D-026.
- Checks: `npm test` passes (174, 20, 4,000). In the app and headless Chrome, as listed in the
  roadmap entry. Not checked: Firefox, Safari, real phones, a screen reader, printing by hand.
- Git and deployment: committed (`86e755f`) and pushed to `main`, then deployed to production (Cloudflare version `3c50a38d`), each at Stephen's request on 2026-12-15. The live page is byte-identical to the local build; quick start, example manuals and the v0.6.0 About text checked on the live site.
- Next: Stephen to try it locally, then decide on commit, push and deploy. The legal-duty list in
  the essentials manual goes to the solicitor with the rest (#10).
