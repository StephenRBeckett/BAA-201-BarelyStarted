# 02. Questionnaire, routes and decision tools

Full detail: `questionnaire/00-questionnaire-spec.md`. This is the working summary.

## Data-driven design

The questionnaire is not hard-coded. It is defined by JSON:

- `questionnaire/01-variables-and-questions.json` (v0.3): variables, questions, sections A to J, derived values.
- `questionnaire/02-structure-decision.json` (v0.5): the legal-structure decision flow.
- `questionnaire/03-guide-catalogue-core.json` and `04-guide-catalogue-conditional.json`: which guide files exist in each set and when they apply.
- `questionnaire/05-tools-and-facts.json` (v0.6): tools and facts registry (facts are dated figures used by tools).
- `questionnaire/06-guide-24-addendum.json`: Guide 24 additions.
- `questionnaire/07-tools-a/b/c/d-*.json`: the "help me decide" tool definitions. Schema in `07-tools-00-schema.md`.
- In `src/`, the running copies are `main-data.json`, `main-cat.json` and `slice-tools*.json`. (Build uses the `src/` copies; see `04`.)

## Expression language

Used in `when` conditions and tool rules: `eq`, `in`, `has`, `any`, `empty`, `unsure`, `&&`, `||`, `!`. Tool-only forms: `matched`, `score`, `top_is`. Implemented in `src/engine.js` and `src/engine2.js`.

## "Not sure" principle

Every question allows "not sure". A not-sure answer **adds** content (the guides that would apply under any answer, plus a decision-help guide), and **never removes** content. State holds a list `u` of variables marked unsure.

## Three routes at each decision point

1. **A. I know what I want**: pick it, go to the matching how-to.
2. **B. Help me decide**: a short question set with recommendation logic (hard rules first, then scoring) that ends in a recommendation and the matching how-to. 24 decision tools exist.
3. **C. I want to learn first**: plain-English overview and comparison, ending with an offer of B or a direct choice.

Tool results are stored and **feed back into the main answers** (`t[toolId] = { a, r, out }`), which can switch guides on.

## Decision tools (24)

Tool ids are numbered by guide set, for example 1.2 viability, 3.2 legal structure, 4.3 registration, 17.2 buy vs make. Each has questions, hard rules (knockouts), scoring, a recommendation and "figures to verify". 174 worked examples in `test.js` check them.

## Legal structure flow ("undecided" mode)

Candidate structures come from hard rules; a G-STRUCT checkpoint guide appears; the user can press "Choose now" to commit; an LLP salaried-member warning is shown; a purpose-led route goes via Guide 24 (charity, CIC, co-op, community benefit society). Once a structure is chosen, ten guides have **structure variant** sections that appear only for the relevant structure.

## State shape (src/main.js)

```
{ a: answers and tool outputs,
  u: [variables marked "not sure"],
  routes: { n: 'A'|'B'|'C' },
  t: { toolId: { a: toolAnswers, r: result, out: [variables written] } } }
```

## Planned first-pass design (agreed 25 Nov, not built)

Short first pass of about 10 to 12 core questions gives a **provisional starter manual** immediately. Optional "add detail" sections then refine it. Plus: section stepper and an "about N questions left" progress indicator; browser auto-save; Save/Load plan file (download and re-upload).
