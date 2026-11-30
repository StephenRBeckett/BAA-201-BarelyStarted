# Route B tools: JSON schema (v0.7, 21 November 2026)

Companion to `00-questionnaire-spec.md` (v0.3). The "help me decide" tools are extracted from the guide files into `07-tools-*.json`. **The guide file stays the source of truth**; if a guide changes, regenerate its entry. Each file has `source_as_at` per tool so a stale extract can be spotted. Files a is version 0.2, file b is 0.5, file c is 0.5 and file d is 0.4 (21 November 2026, after the prototype replays recorded in `prototype/slice-1-findings.md` to `slice-4-findings.md`). v0.3 of this schema added the "Rules the engine depends on" section below; v0.4 closed rule 8 (the 10.2 shortlist decision); v0.5 added rules 11 to 13 (decisions on 17.2 and 18.2 from slice 3); v0.6 marked them applied, corrected rule 11 and added rule 14; v0.7 adds rules 15 and 16 (from the stage 2 replay and the stage 5 clean-up).

| File | Tools |
|---|---|
| `07-tools-a-idea-to-funding.json` | 1.2, 2.2, 4.3, 5.2, 6.5 |
| `07-tools-b-cover-to-customers.json` | 7.2, 8.2, 9.2, 10.2, 11.2, 12.2 |
| `07-tools-c-operations-to-stock.json` | 13.2, 14.2, 15.2, 16.2, 17.2, 18.2 |
| `07-tools-d-sectors-to-purpose.json` | 19.2, 20.2, 21.2, 22.2, 23.2, 24.2 |

3.2 is extracted in `02-structure-decision.json` (key `tool_3_2`). That makes 23 further tools, not the 21 the first spec said (it had left out 1.2 and 2.2); 24 tools in all.

## Tool object

```
{
  "id": "6.5",
  "title": "...",
  "guide_file": "guides/...",
  "source_as_at": "2026-11-11",
  "style": "scored | rules | knockout+scored | multi-stage ...",
  "intro_if_missing": "optional: a guide to offer first (for example 6.3 before 6.5)",
  "questions": [ {id, text, type, options:[[value,label]], prefill, prefill_mode, ns, show, fact_refs, help, supplementary} ],
  "stages": { ...rules, scoring, tests; shape depends on the tool, see below... },
  "outputs": { variable name: how it is computed },
  "output_values": { variable name: [allowed values] },
  "feeds": "what the result switches on (matches 05-tools-and-facts.json)",
  "warnings": [ {if, text} ],
  "worked_examples": [ {name, answers:{qid:value}, expect:{...}} ],
  "build_notes": [ ... ]
}
```

In practice the "stages" are named per tool (`hard_rules`, `knockouts`, `rules`, `scoring`, `result_rules`, `affordability_test`, `calculator` and so on); the style line says which.

## Rules the engine depends on (added in v0.3 from the prototype)

These came out of running tools 1.2, 3.2, 10.2, 11.2, 15.2, 17.2 and 18.2 through a working engine (46 of 46 worked examples reproduce, including the extra examples marked in the prototype). Follow them when writing or changing any tool.

1. **Write every condition as a positive test.** An unanswered question makes every test on it false, so a condition such as `!eq(t15_q5,'lt300')` is true when Q5 is unanswered. That scored points nobody had earned in 10.2 (`over50`) and 15.2 (`q5_300plus`). Write `in(t15_q5,['300_1500','1500_5000','gt5000'])` instead. Negations are acceptable only when the question is guaranteed answered (a required question), or when the negation tests a rule match (`!any_matched([...])`) or a build flag that is always set. 13.2 R2 and R7 were rewritten as positive tests in `07-tools-c` v0.5. **File d (v0.4, 21 November 2026) had the same fix applied** to 19.2 S7 and the nation override, 20.2 C1, 22.2 R4 and A6, 23.2 buy_assets and 24.2 K2, K7 and ALT3. Other negations may remain in the 14.2 situation checks (`!empty(trade_abroad)`, `na_if: !holds_personal_data`); these read main-questionnaire variables that are always set, so they are acceptable, but check them in the full build.
2. **Unanswered handling.** Unanswered scores 0 in scored tools and is false in every condition. Not sure scores 0 unless a row says otherwise. Tools that show "unanswered" to the user should count the questions left blank.
3. **One expression style.** Use `eq(x,'y')`, `in(x,[...])`, `has(x,'y')`, `any(x,[...])`, `empty(x)`, `&&`, `||`, `!`. Tool 3.2 in `02-structure-decision.json` still uses `q3_2_q1 == 'just_me'`; the prototype reads both. Rewrite to the `eq` style when that file is next touched, and rename its ids from `q3_2_q1` to `t3_q1`.
4. **`in` is a reserved word in JavaScript.** An engine written in JavaScript must rewrite `in(` to another name before evaluating.
5. **Option values are strings.** Scored options in 1.2 are the strings `"0"`, `"2"`, `"4"`; the engine parses them to numbers. Bands and singles use the option value, never the label, and never prose such as `"1_10 (added)"`. Worked-example answers must be plain option values (corrected in 15.2 and 18.2 in v0.3 of those files).
6. **Machine fields, not prose, for rule links.** `replaced_by` in 11.2 (R8c, R9) is prose such as "R10 when both match"; the prototype reads the leading rule id. Preferred: `"replaced_by_rule": "R10"`. `dedupe_with` (11.2 R3b) names another rule id; the engine merges the two items under that rule's `code`.
7. **Tool-specific functions** used inside expressions (the engine must provide them): `all_routes_le(n)`, `all_types_le(n)`, `all_models_le(n)`, `top_minus_second_ge(n)`, `top_minus_second_le(n)`, `top_is('x')`, `top_is_any([...])`, `score('x')`, `best_marketplace_score` (a value, 15.2), and `abs(x)`. They are listed under Expressions below, except `best_marketplace_score` and `abs`. Since rule 11, `all_types_le`, `all_models_le`, `top_is`, `top_minus_second_ge` and `top_minus_second_le` work on the candidates that remain after R3, not on the full list.
8. **Shortlist rules must be stated.** Where a tool shows a short list, the guide must say exactly how many items are shown and in what order ties are broken, or the tool must present the list as advice on top of the ranked scores. **Decided for 10.2 on 20 November 2026:** the shortlist is a stated rule. `scoring.shortlist_size` gives base 3, extended to 5 when time is over 8 hours or budget is £200 or more, then capped at 2 under 3 hours and at 4 over 8 hours; `scoring.tie_order` gives the fixed order of ties (B, A, D, J, K, H, L, N, C, E, I, M, G, F). The worked-example shortlists are what the rule produces; "Also consider" advice stays in the guide text only. Use the same pattern (`shortlist_size`, `tie_order`) for any other ranked list.
9. **Tie-breaks in prose are not engine rules.** Where the guide gives a tie-break in words (3.2, 10.2), the file proposes an explicit order (`tie_order`) and marks it a build decision. For 10.2 the order is now decided and stated in the guide.
10. **Check worked-example arithmetic by replay.** Three guide errors (10.2 example 1 channels K and N; the earlier 15.2 and 18.2 mismatches) were found only by running the examples through an engine. The test harness checks only the score keys listed in `expect`, so a channel left out of a list passes silently: list every channel. Every tool with a score should be replayed before the full build. **The stage 2 replay (all 24 tools, 174 of 174 examples) found two more wrong `expect` blocks in file d** (23.2 example 6 and the 20.2 worksheet test); both were corrected in v0.4.

### Decisions from slice 3 (20 November 2026, owner approved; applied in full-build stage 1)

11. **"Revisit" checks run after the lead is removed.** In 17.2 (R4) and 18.2 (R5), the "all scores 0 or below" test runs after R3 has removed the long lease or buy (17.2) or buy-and-hold and make-it-yourself (18.2) from the lead, and looks only at the candidates left. The order is R3, R4, R1, R2 (17.2) and R3, R5, R4, R1, R2 (18.2). This stops the "revisit" check misfiring on options R3 removes; rule 14 closes the remaining gap. Applied in guides 17.2 and 18.2, `07-tools-c` v0.5 and the prototype.
12. **18.2 R4 is terminal.** "Do your own fulfilment first" replaces the lead and ends the rule sequence; R1 and R2 do not then run. The runner-up is shown as "then consider". Applied.
13. **R2 tie-break orders are confirmed.** 17.2, more flexible first: home, pop-up, co-working, shared kitchen, lease, buy. 18.2, lower cash first: dropship, print on demand, make it yourself, 3PL, buy and hold. 18.2 gains an optional numeric question, "Cash you can put into stock (£)" (`t18_cash_available`, guide Q13), used only by the half-of-cash rule; the band in Q3 is kept for scoring and is the fallback. Applied.
14. **R2 never picks a score of 0 or below.** When the top two are within 3 points, R2 chooses the more flexible (17.2) or lower-cash (18.2) of the two only if its score is above 0 (`min_score_to_win: 1` on the rule); otherwise the higher-scoring of the two leads. With rules 11 and 14 together, no recommended type or model scores 0 or below (checked over every complete answer set: 11,664 for 17.2 and 46,656 for 18.2). Use `min_score_to_win` in any new tool whose tie-break prefers one option for a reason other than score.

### Decisions from the stage 2 replay and stage 5 clean-up (21 November 2026)

15. **Every tool has one list of questions the engine can read.** Tools 8.2 and 14.2 do not carry a top-level `questions` array: 8.2 keeps its questions in `per_name`, `knockouts`, `scoring_questions` and `logo_questions`, and 14.2 keeps them in `checks` (Stage 1) and `stage2_questions` (Stage 2). The prototype builds one list from those parts, in this order: for 8.2, the per-name checks (K1 to K7), then the scoring questions (S1 to S10), then the logo questions; for 14.2, the Stage 1 checks in id order, then the Stage 2 questions. **The full build must do the same and must not hold a second copy of the questions in the JSON**, because two copies can drift apart. If a tool later needs a hand-written `questions` array (for example to change the order shown), add it and make it the single source, removing the parts it replaces. Recorded here instead of changing `07-tools-b` and `07-tools-c` so that the 8.2 and 14.2 files do not carry duplicated text.
16. **Route filters use one shape.** A route filter (23.2) lists, for each answer, `shown` and `hidden` routes. A target whose routes depend on a score (23.2 `not_yet`) adds a `conditional` object with `routes` and `shown_only_if_score_at_least` and keeps `shown` for the routes that are always visible. Do not use an answer value (such as `not_yet`) as a key that holds rules of a different shape from its siblings. An unanswered target is treated as the default answer (`not_yet` in 23.2).

## Conventions

* **Question ids** are `t<guide>_q<n>`, for example `t6_q1` for 6.5 (guide number 6, question 1), `t19_q2` for 19.2. Options are `[value, label]`, as in `01-...json`.
* **Types:** `single`, `multi`, `bool`, `text`, `band`, `number`, `text_list`. `ns` (default true) means "Not sure" is allowed and stored as the value `not_sure`. Where the guide names a "Not sure" option it is included as an option.
* **Supplementary questions** (`supplementary: true`) are asked only when a rule needs an answer the guide does not list. They carry a `show` expression and a `help` line saying which rule needs them.
* **Prefill:** an expression over the main questionnaire variables (`01-...json`) that gives a suggested answer. `prefill_mode: "suggest"` means the user confirms; `"auto"` means the answer is taken as given. Default is `suggest`. Prefill is a build hint: the mapping from main answers to tool answers is sometimes approximate and is marked in `build_notes`.
* **Expressions** use the spec's forms (`eq`, `in`, `has`, `any`, `empty`, `unsure`, `&&`, `||`, `!`) over tool-local question ids, plus these tool-only forms:
  * `matched('S1')` is true when rule S1 matched; `any_matched(['S1','S2'])`.
  * `score(option)` is the running total of an option in a scored tool; `total` is the running total in a single-score tool.
  * `top_minus_second_ge(n)` and `top_minus_second_le(n)` compare the top two scores; `top_is('x')` and `top_is_any([...])` test the leader; `all_routes_le(n)`, `all_types_le(n)` and `all_models_le(n)` test that nothing scores above n.
  * `gt(a,b)`, `ge(a,b)`, `lt(a,b)`, `le(a,b)` for comparisons.
  * `level_ge(x)` compares plan levels in 2.2 (`one_page` < `lean` < `full`).
* **Rule types**
  * `additive`: every matching rule adds its output (guides 5.2, 19.2, 24.2 "what applies", and so on).
  * `first_match`: rules are tried in order; the first match decides. Where a tool states an evaluation order that differs from the array order, an `order` or `evaluation_order` field says so and the engine must follow it (15.2, 17.2, 18.2, 24.2).
  * `knockout`: hard (stop) or soft (warn) checks that run before ranking.
  * `scored`: each answer adds points per option; the highest total wins; second is the runner-up. Points in the +2/-2 tools move in steps of 2, so gaps are 0, 2, 4 and so on.
  * `raise_to`: starts at the lowest level; each matching rule can only raise it (2.2).
  * `route_filter` (23.2): removes routes before scoring; shape in rule 16.
* **Outputs** name the variables written back into the answers (they match the "writes" in `05-tools-and-facts.json`). Where the guide gives no variable value list, codes are proposed in snake case and listed under `output_values`. 05's inclusion overrides now use these real codes (v0.3).
* **Facts:** where a rule or text quotes a figure that the facts registry holds, the text uses a placeholder such as `{{vat_threshold}}` and lists it in `fact_refs`; where the guide uses a decision threshold chosen for the tool, it stays as a literal.
* **Ties:** where the guide does not say how to break a tie, `build_notes` says so and proposes a rule. These are build decisions, not guide content.
* **Worked examples** are test cases for the prototype and the full build: the engine must produce `expect` from `answers`. Questions not listed are unanswered. Answers must be plain option values (see rule 5 above); the earlier "(added)" notes in 15.2 and 18.2 were removed from the JSON in v0.3 and survive only in the guides.

*General information only; not legal, tax or financial advice.*
