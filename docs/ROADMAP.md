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

## Noted but deliberately deferred

Nothing yet.
