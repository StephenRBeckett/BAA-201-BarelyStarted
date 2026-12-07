# Business Manual: instructions for Claude Code

A UK-only web questionnaire that asks the questions someone setting up a business needs answered, routes each answer to step-by-step how-to guides (steps, costs, issues, implications), and assembles a personalised, chronological manual. Free public tool; its commercial purpose is lead generation for **Barely Artificial** (owner: Stephen).

**Read `docs/handover/00-start-here.md` first**, then the numbered files in `docs/handover/` as needed. The authoritative design spec is `questionnaire/00-questionnaire-spec.md`.

## Commands

```
cd src
node build.js        # writes ../dist/index.html (single self-contained page, about 2.1 MB)
node test.js         # 174 worked examples from the tool definitions
node main-test.js    # 20 whole-questionnaire scenarios
node main-fuzz.js    # 4,000 random answer sets
```

Node.js only. No dependencies, nothing to install. Run all four after any change to engine, data or guides; all must pass before you commit.

## Rules that matter

- **UK only**, all four nations; flag regional differences. General information only, never legal, tax or financial advice.
- **"Not sure" always adds content, never removes it.** Never write logic that drops a guide because an answer was unknown.
- **Guides are how-tos**, not essays: numbered practical steps. Follow `docs/guide-conventions.md` (standard eight-part structure; every cost and figure carries an "as at [date]").
- **Do not hand-edit generated or copied data blindly.** The JSON data files are large; edit with scripts or targeted edits, then re-run all tests. Validate JSON parses.
- **Brand**: Barely Artificial brand guide applies (see `docs/handover/09-brand-voice-legal.md`). Never redraw the logo; use files in `brand/logos/`.
- **No affiliate links to financial products.** No cookies, cookie-free analytics only.
- Do not invent facts, fees, thresholds or dates. Anything dated goes on the "Figures to check" list and needs a source (gov.uk, HMRC, Companies House, etc.).
- Ask the owner before changing agreed decisions in `docs/handover/07-decisions-log.md`.

## Known gaps in this repo

See `docs/handover/08-open-items-and-next-steps.md`. Biggest: the Claude Project still holds notes not yet copied here (`claude/` stage notes, `prototype/` slice findings, brand PDF); Project's 07-tools-d is v0.4 while this repo has v0.5 (repo is newer).

## Git

Commit messages: short imperative summary, then a line on why. Never commit `dist/` or `node_modules/` (already in `.gitignore`).
