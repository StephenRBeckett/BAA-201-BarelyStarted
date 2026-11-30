# Business Manual

A UK-only web questionnaire that asks the questions someone setting up a business needs answered, routes each answer to a step-by-step how-to guide (steps, costs, issues and implications), and assembles a chronological manual for setting up a fully working business.

Owner: Barely Artificial. Status: prototype built and tested; full build not started. General information only; not legal, tax or financial advice.

## Layout

| Folder | What is in it |
|---|---|
| `src/` | Questionnaire engine (`engine.js`, `engine2.js`), interface (`main.js`, `main-ui.js`, `template.html`), prototype data, build script and tests |
| `guides/` | The 178 guide files (Guides 1 to 24), named by guide number, for example `3.5.md`. These are embedded in the prototype by `build.js` |
| `questionnaire/` | Questionnaire data: variables and questions (01), structure decision flow (02), tools and facts registry (05) and the "help me decide" tool definitions (07-a, 07-b, 07-d) |
| `docs/` | Project notes and test findings |
| `brand/logos/` | Barely Artificial logos (dark and light, solid and transparent SVG; light PNG for Word) |

## Build and test

Needs Node.js only; nothing to install.

```
cd src
node build.js        # writes ../dist/index.html (about 2.1 MB, a single self-contained page)
node test.js         # 174 worked examples from the tool definitions
node main-test.js    # 20 whole-questionnaire scenarios
node main-fuzz.js    # 4,000 random answer sets
```

## Known gaps in this repository

Not yet in this folder (still only in the Claude Project "Business Manual - How-To-Guide"): `claude/business-manual-structure.md` (the master scope document), the `claude/` stage 5, consistency-pass and fact-check notes, the `prototype/` slice findings and `engine.js`, and `Barely_Artificial_Brand_Style_Guide.pdf`. Copy them in before relying on this repository as the full record. `docs/` holds the build-decision, manual-format, legal-review and guide-conventions notes. The guides in the Project are held in numbered folders (for example `guides/19-regulated-sectors/02-regulated-sectors-help-me-decide.md`); here they are flattened to `19.2.md`. The questionnaire folder holds 00 to 07 in full.

Versions of the questionnaire data here: 01 v0.3, 02 v0.5, 05 v0.6, 07-a v0.3, 07-b v0.6, 07-d v0.5 (23 November 2026; the Project copy of 07-d is still v0.4).

## Brand

Logos are in `brand/logos/`. The full brand style guide is `Barely_Artificial_Brand_Style_Guide.pdf` in the Claude Project; add it to `brand/` if it should live with the code.
