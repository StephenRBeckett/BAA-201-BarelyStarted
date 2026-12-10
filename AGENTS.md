@docs/HOUSE_STANDARDS.md

# Working rules for BarelyStarted

This app follows the Barely Artificial house standards imported above. If that import didn't load,
read `docs/HOUSE_STANDARDS.md` in full before doing anything else.

## About this app

- App ID and name: BAA-201 BarelyStarted (developed in Claude Chat as "Business Manual")
- Owner (decides what gets built): Stephen
- Spec: `questionnaire/00-questionnaire-spec.md` (v0.3). The decision-tool schema is
  `questionnaire/07-tools-00-schema.md`.
- Background: the Claude Chat handover pack is in `docs/handover/`. Start with
  `00-start-here.md`. If the handover and the spec disagree, the spec wins; tell the owner.
- Repo: https://github.com/StephenRBeckett/BAA-201-BarelyStarted (private)

## Definition of done

- Type-check: none (plain JavaScript; see differences below)
- Lint: none (see differences below)
- Build: `npm run build` (writes `dist/index.html`)
- Tests: `npm test` (174 tool worked examples, 20 whole-questionnaire scenarios, 4,000 random
  answer sets). Run after any change to the engine, data or guides. All must pass.
- Check in the app: `npm run dev`, then start from the welcome screen, answer a few questions and
  watch "Your manual so far" change, go through to the manual and build the full manual. Add `?dev`
  to the address to load an example business (the café example builds 86 guide pages) and run the
  self-test. Check both themes, phone width and printing to PDF.

## Environments and permissions

- Environments: Local (http://localhost:8787) and Production on Cloudflare. Details in
  `docs/HOSTING.md`.
- Standing permissions from the owner: None.

## Differences from the house standards

- **Stack (section 8).** The app is one self-contained static page built by `src/build.js` from
  plain JavaScript, with no framework, API or database. It doesn't use React, Hono, D1, Drizzle,
  Zod or Tailwind. Hosting does follow the default: one Cloudflare Worker serving the built page.
  Why: the prototype already works and is tested, and the app stores no data. Moving it to the
  default stack would be a rewrite. Recommended by Claude on 2026-11-30; Stephen went ahead with
  this hosting on 2026-12-03. See D-015.
- **No type-check or lint.** They don't apply to the current plain JavaScript build. The build and
  the three test scripts are this app's checks.
- **Folder layout.** Code is in `src/`, not `src/worker`, `src/client` and `src/shared`, because
  there is no server code yet.

## Rules specific to this app

Carried over from the Claude Chat `CLAUDE.md` (kept unchanged in
`docs/handover/CLAUDE-from-claude-chat.md`):

- **UK only**, all four nations; flag regional differences. General information only, never legal,
  tax or financial advice.
- **"Not sure" always adds content, never removes it.** Never write logic that drops a guide
  because an answer was unknown.
- **Guides are how-tos**, not essays: numbered practical steps. Follow `docs/guide-conventions.md`
  (standard eight-part structure; every cost and figure carries an "as at [date]").
- **Don't hand-edit generated or copied data blindly.** The JSON data files are large; edit with
  scripts or targeted edits, then re-run all tests. Check the JSON still parses.
- **Brand:** the Barely Artificial brand guide is `brand/Barely_Artificial_Brand_Style_Guide.pdf`
  (summary in `docs/handover/09-brand-voice-legal.md`). Never redraw the logo; use the files in
  `brand/logos/`. BarelyStarted uses Barely Artificial's look (D-018) in the "Manual" layout (D-019).
  Colours, fonts, spacing and corner sizes are theme values at the top of the styles in
  `src/template.html`; change them there, not in each screen. In the light theme, links and
  buttons use Deep Navy because Mid Blue is too faint for small text.
- **No outside requests.** Fonts and logos are embedded by `src/build.js` (D-020). Don't add links
  to fonts, scripts or images on other sites.
- **Saving stays on the device** (D-008, D-025). Answers are kept in the browser's own storage and
  never sent anywhere; no cookies. The theme choice isn't stored.
- **No affiliate links to financial products.** No cookies; cookie-free analytics only.
- **Don't invent facts, fees, thresholds or dates.** Anything dated goes on the "Figures to check"
  list and needs a source (gov.uk, HMRC, Companies House, etc.).
- Ask the owner before changing an agreed decision in `DECISIONS.md`.
- `src/main-test.js` rewrites `src/main-scenarios.json` each time it runs, and the build embeds
  that file. Check `git status` after testing.
- **Data in two places:** `questionnaire/` holds the source data, and `src/` holds the copies the
  build actually uses. Until that is fixed (see the roadmap), change both and tell the owner.
