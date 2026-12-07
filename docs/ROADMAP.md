# BarelyStarted: Roadmap

Spec: [questionnaire/00-questionnaire-spec.md](../questionnaire/00-questionnaire-spec.md)

**Default workflow:** new requests go in the Backlog. They're only built when the owner asks.

Status key: ✅ Built · 🔨 In progress / partial · ⏳ Not started

---

## Shipped

### v0.1.0 — Prototype live on Cloudflare (2026-12-03)

- **Online for the first time:** the prototype built in Claude Chat is now published at
  https://baa-201-barelystarted.baa-201-barelystarted.workers.dev. It is unchanged: the prototype
  look, the old "Business Manual" name and the developer tabs. It was published first to prove the
  route from code to live site before the redesign.
- **Why a Cloudflare Worker:** the app is one static page, and one Cloudflare Worker is the house
  standards' default host. The same Worker can take an API later (for example lead capture). See
  [HOSTING.md](HOSTING.md).
- **One-command start and publish:** `npm run dev` runs it locally and `npm run deploy` publishes
  it. Publishing runs every test first and stops if any fail.
- **Data or setup:** None. There is no stored data; answers stay in each visitor's browser.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass. The
  site runs locally; the café example builds an 86-page manual. The live page loads, its file
  is byte-for-byte identical to the local build, and the café example builds the same 86-page
  manual there. **Not checked:** printing to PDF, phones, accessibility, and any browser other than the built-in preview.

## Backlog / ideas

### V1

- ⏳ **#1 Rename the app to BarelyStarted** (logged 2026-11-30, raised by Stephen).
  The app was developed as "Business Manual"; its product name is now **BarelyStarted** (app ID
  BAA-201). The old name still appears in three places:
  - `src/template.html` line 6: the browser tab title ("Business Manual: prototype slice …")
  - `src/template.html` line 46: the page heading ("Business Manual: prototype")
  - `README.md`: the title and description

  Scope: change the app's name wherever it is shown to users or names the product in the docs.
  The project folder is already called `BarelyStarted`.
  Open questions:
  - Should "Your business manual" stay as the name of the *thing the user gets* (`src/main-ui.js`
    line 377)? Suggested by Claude: yes. It describes the output, not the app, e.g. "BarelyStarted
    builds your business manual".
  - Is it always written as one word, "BarelyStarted", including in headings and the logo area?

The items below come from the Claude Chat handover work list (`docs/handover/08-open-items-and-next-steps.md`),
in its suggested order. The features themselves were agreed by Stephen (see `DECISIONS.md`); the
order was suggested in the handover.

- ⏳ **#2 Copy the remaining Claude Project notes into the repo** (logged 2026-12-03, from the
  handover). The master scope document, stage notes, fact-check notes and `prototype/` slice
  findings are still only in the Claude Project. Stephen downloads them; don't hand-copy. Also
  update the Project's `07-tools-d` to the repo's v0.5.
- ⏳ **#3 One source of truth for the data** (logged 2026-12-03, from the handover). The data lives
  in both `questionnaire/` and `src/`, and the build uses the `src/` copies. Make `build.js` read
  one source so they can't drift. Open question: which copy wins where they differ.
- ⏳ **#4 Paged.js test** (logged 2026-12-03, from the handover). The biggest technical risk.
  Browser printing can't put page numbers in a contents list or index. Test Paged.js on a full-size
  manual (about 300 pages) for page numbers, contents, index, new page per how-to, headers and
  footers, and speed. Report to Stephen before building the manual layout. Fallbacks: server-side
  PDF, or contents without page numbers.
- ⏳ **#5 Finished manual layout** (logged 2026-12-03, from the handover; D-010). Cover, front and
  back matter, contents, index, new page per how-to, three layers. Depends on #4.
- ⏳ **#6 Short first pass, progress and saving** (logged 2026-12-03, from the handover; D-008,
  D-009). About 10 to 12 core questions, provisional starter manual, section stepper, "about N
  questions left", auto-save, Save and Load. Open question: should Claude propose the first-pass
  questions from the existing sections for Stephen to confirm?
- ⏳ **#7 Brand and redesign the interface** (logged 2026-12-03, from the handover and Stephen's
  request for a modern UI). Light and dark themes, brand fonts and logo, plain-English microcopy,
  accessibility pass (keyboard, contrast, screen reader). Open question: does BarelyStarted use
  Barely Artificial's look, or its own?
- ⏳ **#8 Show the version in the app** (logged 2026-12-03, Suggested by Claude). The house
  standards require the version and a short "what's new" in the app (About, or the closest
  equivalent). Best done with #7.
- ⏳ **#9 Lead capture and About page** (logged 2026-12-03, from the handover; D-002, D-013).
  Waiting on Stephen for "who we are" and services wording, the booking tool, and where leads go.
- ⏳ **#10 Legal pages and solicitor review** (logged 2026-12-03, from the handover; D-011, D-012).
  Terms, privacy, cookies statement, copyright and OGL attribution; the required tick box and
  disclaimers. Waiting on Stephen for Barely Artificial's legal form and a solicitor.
- ⏳ **#11 Content refresh** (logged 2026-12-03, from the handover). Re-check dated figures, ERA
  dates, subscription rules and business rates relief; scan the guides and on-screen wording for the
  brand guide's banned words; refresh "Figures to check".
- ⏳ **#12 Domain and analytics** (logged 2026-12-03, from the handover). Choose and connect a
  domain; add Cloudflare Web Analytics, which is cookie-free. Waiting on Stephen for the domain.

## Noted but deliberately deferred

Nothing yet.
