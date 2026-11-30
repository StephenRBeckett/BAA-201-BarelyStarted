# BarelyStarted: Roadmap

Spec: [questionnaire/00-questionnaire-spec.md](../questionnaire/00-questionnaire-spec.md)

**Default workflow:** new requests go in the Backlog. They're only built when the owner asks.

Status key: ✅ Built · 🔨 In progress / partial · ⏳ Not started

---

## Shipped

Nothing shipped from this repo yet. The prototype carried over from Claude Chat builds and passes
all its tests (checked 2026-11-30); it will be recorded here as the first version when the repo is
set up.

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
