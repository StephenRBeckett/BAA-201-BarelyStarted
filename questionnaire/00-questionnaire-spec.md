# Questionnaire Specification (v0.3)

**Status:** first full draft 19 November 2026; v0.2 the same day added Guide 24 (charities, CICs and social enterprises); **v0.3 (20 November 2026) records that all Route B tools are now extracted to JSON** (23 in `07-tools-a` to `d`, plus 3.2 in `02-...json`, so 24 in all, not "21"), updates the file list, the new tool-output variables, the tool-only expression forms and the open build points. Companion data files in `questionnaire/`:

| File | Contents |
|---|---|
| `01-variables-and-questions.json` | Every variable, derived variable, section and question, with answer options, what each sets and when it shows (v0.2 includes A2a and the Guide 24 variables). **To do:** add the new tool-output variables listed in section 3a |
| `02-structure-decision.json` | The legal-structure flow (known / help / learn / undecided), the Guide 24 routing step, the full 3.2 logic (v0.3 adds the LLP salaried-member warning) and the undecided-mode rules |
| `03-guide-catalogue-core.json` | Guides 1 to 14: every file, kind, phase and inclusion rule |
| `04-guide-catalogue-conditional.json` | Guides 15 to 24: set-level trigger, every file, kind, phase and inclusion rule |
| `05-tools-and-facts.json` | (v0.3) Route B tool outputs (what each "help me decide" tool writes back), the real inclusion overrides keyed to each tool's output codes, and the shared figures registry (now including employer NI, employer pension, Start Up Loan business limit and food registration notice) |
| `06-guide-24-addendum.json` | Known data issues and open build points left from the Guide 24 merge. Everything else in it has been merged into 01, 02, 04 and 05 |
| `07-tools-00-schema.md` | The JSON shape and conventions for the Route B tools |
| `07-tools-a-idea-to-funding.json` | Tools 1.2, 2.2, 4.3, 5.2, 6.5 (v0.2) |
| `07-tools-b-cover-to-customers.json` | Tools 7.2, 8.2, 9.2, 10.2, 11.2, 12.2 (v0.2) |
| `07-tools-c-operations-to-stock.json` | Tools 13.2, 14.2, 15.2, 16.2, 17.2, 18.2 (v0.2) |
| `07-tools-d-sectors-to-purpose.json` | Tools 19.2, 20.2, 21.2, 22.2, 23.2, 24.2 (v0.2) |
| `07-tools-findings.md` | What was found while extracting the tools and how each issue was resolved |

The guides (`guides/...`) remain the single source of content. These files only say **what to ask, what each answer switches on, and in what order the manual is assembled**. Each Route B tool's logic is written out in the `07-tools-*.json` files (and 3.2 in `02-...json`) with worked examples that the engine must reproduce; the guide file stays the source of truth, and each tool entry carries a `source_as_at` date so a stale extract can be spotted. None of the JSON has been machine-parsed yet.

---

## 1. Principles

1. **UK only.** Ask the nation(s) first. Where a guide says "mainly England", the manual shows a nation banner.
2. **Not sure means more, never less.** Any "not sure" answer switches on the superset: the guide's overview (Route C) and decision tool (Route B) are added, and every how-to that the unsure variable could trigger is included, marked "Check whether this applies".
3. **Three routes per decision** (A "I know", B "help me decide", C "I want to learn first"), as in `claude/guide-conventions.md`. Route C ends by offering B or a direct choice. Route B ends in a recommendation the user can accept or override. A user can always move C to B to A.
4. **One question set, many guides.** The questionnaire asks each gate question once; each guide's own gate questions are folded into the shared variable list (`01-...json`), so the user is never asked the same thing twice. Each Route B tool lists a `prefill` for its own questions so answers already given are not asked again (the user confirms suggested ones).
5. **Final manual is chronological, not by guide number.** Each file has a phase (0 to 7) and an order within it.
6. **Facts live in one place.** Thresholds and rates the questionnaire itself uses (for example the VAT threshold) come from the facts registry (`05-...json`), with an as-at date and an owning guide. A tool must not restate a figure the registry holds (tool 24.2's rule A4 is a pointer for this reason).
7. **Answers are stored, results are stored.** Both the answers and the output of every Route B tool are saved, so the manual can be regenerated when something changes ("I've now chosen a structure", "I've decided to hire").
8. **A tool result is advice the person can decline.** Where a tool overrides an answer (for example 24.2 rule R11 turning "No" to charity status into "Yes" for a charitable purpose), the screen shows it as a suggestion with a "keep my choice" button.

## 2. The expression language (used in `show`, `i`, `when` and `derived`)

Plain strings, evaluated against the answers. No functions beyond these:

| Form | Meaning |
|---|---|
| `eq(v,'x')` | single-choice variable equals x |
| `in(v,['x','y'])` | single-choice variable is one of the list |
| `has(v,'x')` | multi-choice variable includes x |
| `any(v,['x','y'])` | multi-choice variable includes at least one of the list. The Guide 24 catalogue also uses it on a single-choice variable (`structure_purpose_form`), where it means "equals one of the list". The engine should accept both |
| `empty(v)` / `!empty(v)` | multi-choice variable has no answers / some answers |
| `unsure(v)` | the user answered "not sure" to v |
| `&&`, `||`, `!`, brackets | logic |
| Names in `derived` | computed variables, usable like any other (for example `has_employees`) |

**Tool-only forms** (inside the `07-tools-*.json` files and 3.2; defined in `07-tools-00-schema.md`): `matched('S1')`, `any_matched([...])`, `score(option)`, `top_minus_second_ge(n)` and `_le(n)`, `top_is('x')`, `top_is_any([...])`, `all_routes_le(n)`, `all_types_le(n)`, `all_models_le(n)`, `gt/ge/lt/le(a,b)`, `level_ge(x)`. Tool-local question ids are `t<guide>_q<n>`. A tool may also ask a few **supplementary questions** (marked `supplementary: true`) that a rule needs but the guide does not list; they appear only when the rule needs them.

**Effective inclusion of a how-to file = `set.when && file.i`, OR any variable used in `set.when && file.i` is `unsure`** (principle 2). The engine finds the variables by parsing the expression, so no extra field is needed.

## 3. Question flow

Screens are grouped into sections. Within a section, questions follow the order in `01-...json` and are skipped when their `show` expression is false. Every question except free text allows "Not sure", and each shows a plain-English help line.

| Section | Purpose | Main variables set |
|---|---|---|
| **A. Your idea** | Nation, how you are starting (scratch, franchise, buying), stage, main or side income, **whether the organisation is purpose-led (A2a)**, what you sell, to whom, where | `nation`, `start_route`, `stage`, `income`, `purpose_led`, `offer`, `sectors`, `customers`, `reach`, `places` |
| **B. Legal structure** | The special flow in section 4 below | `structure_status`, `structure`, `structure_candidates`, `structure_purpose_form` |
| **C. People** | Owners, staff, helpers, director salary, investors | `owners`, `employ`, `helpers`, `director_salary`, `shares_incentives` |
| **D. Goods and trade** | Stock, making or buying, where from, import and export, regulated goods | `holds_stock`, `goods_origin`, `trade_abroad`, `regulated_goods` |
| **E. Money** | Start-up cost, own money, outside funding, VAT expectation, how customers pay | `start_cost`, `own_money`, `funding_need`, `funding_choices`, `vat_expectation`, `payment_methods` |
| **F. Customers and rules** | Quotes and deposits, subscriptions, how people order, personal data, marketing messages, reviews | `prices_in_advance`, `subscriptions`, `order_channels`, `holds_personal_data`, `marketing_messages`, `advertises_reviews` |
| **G. Brand and online** | Name, website route, email, trade mark interest | `name_status`, `website_route`, `email_users`, `trademark_interest` |
| **H. Operations** | Suppliers, equipment, vehicles, premises detail | `buys_in`, `equipment_significant`, `vehicle`, `premises_status`, `premises_tenure`, `home_extent`, `tenure` |
| **I. How you want to be guided** | One global default (A / B / C / ask each time), then only the decision screens that apply | `default_route`, `route_1` to `route_24` |
| **J. Launch** | Target date, year end, soft or full launch | `launch_target` |

**Order constraint:** A2a must be asked before section B, because the structure flow reads `purpose_led`. The Guide 24 tool's own questions (purpose, charity status, income mix, investor return, control, pay, income band, starting point, assets or staff) are asked inside tool 24.2, not on the main screens; see `tool_only_questions` in `01-...json`.

### 3a. Variables written by the Route B tools (to add to `01-...json`)

Real output codes are in each tool's `outputs` and `output_values` blocks. The variables below are new or changed since v0.2; the inclusion rules that read them are in `05-tools-and-facts.json` (`tool_output_inclusion_overrides`).

| Variable | Written by | Values |
|---|---|---|
| `launch_status` | 14.2 | `ready`, `ready_with_warnings`, `not_yet` |
| `launch_style` | 14.2 | `soft_invite_only`, `soft_public_quiet`, `timed_full`, `full`, `phased` |
| `launch_style_label` | 14.2 | the label shown ("Your launch style" or "Your plan for when your blockers are cleared") |
| `home_rating` | 22.2 | `green`, `amber`, `red` (red switches on Guide 17) |
| `customs_method` | 21.2 | `check_importer_of_record`, `full_service_forwarder`, `broker_standing_instruction`, `broker_or_in_house`, `marketplace_programme`, `courier_plus_broker` |
| `trade_rules_apply` | 21.2 | the matched A rule ids (A1 to A11) |
| `deal_structure` | 23.2 | `asset_purchase`, `share_purchase`, `ask_sellers_accountant` |
| `start_route_ranking` | 23.2 | top two of scratch, franchise_new, franchise_resale, buy_assets, buy_shares (buy_assets and buy_shares both set `start_route = buy_business`) |
| `agreement_type` | 20.2 | `partnership_agreement`, `llp_agreement`, `founders_agreement`, `full_shareholders_agreement`, `shareholders_agreement` |
| `help_type` | 16.2 | `employee`, `contractor`, `apprentice`, `agency` |
| `sourcing_model` | 18.2 | `make`, `buy_hold`, `dropship`, `pod`, `three_pl`, `do_own_fulfilment` |
| `premises_type` | 17.2 | `home`, `coworking`, `shared_kitchen`, `popup`, `lease`, `buy` |
| `r11_suggestion_shown` | 24.2 | true when R11 changed a "No" to charity status into "Yes" |
| `compliance_areas` | 12.2 | adds `intellectual_property` (switches on 12.5) |

## 4. Legal structure: unsure handling (the special flow)

The user asked for this to be handled deliberately: if someone is not sure, show the structures guide first, then prompt them to choose; if they still cannot, the manual must carry every relevant option. The flow is written out in `02-structure-decision.json`; in outline:

```
B1  "Do you know which legal structure you want?"
     ├─ Yes → choose: Sole trader / Partnership / LLP / Limited company / A purpose-led body
     │        (purpose-led → G24: Guide 24 Route A, B or C)
     ├─ Help me decide → [if purpose_led is yes or not sure: offer Guide 24] → 3.2 questions → recommendation + runner-up
     └─ Not sure / learn first → show 3.1 (overview) in full, then:

B2  "Ready to choose?"  [Pick one]  [Ask me the questions (3.2)]  [I still can't decide]

B3  After 3.2 result: [Accept]  [Choose a different one]  [I still can't decide]

"I still can't decide" at B2 or B3  →  structure = 'undecided'
```

**What 'undecided' does**

1. **Candidate set from hard rules, not guesses.** The engine removes only options that are certain to be unavailable: one owner removes Partnership and LLP; more than one owner removes Sole trader; "customers require a limited company" leaves Limited company only. The remaining options are `structure_candidates`. When `purpose_led` is yes or not sure, `social_other` is added to the candidates.
2. **The manual includes the how-to for every candidate** (3.3 to 3.6), plus 3.1 and 3.2 at the very front marked "Do this first". If `purpose_led` is not sure, 24.1 and 24.2 are also at the front, marked "Do this first".
3. **Every structure-dependent guide shows all candidate variants** (tabs or stacked sections), using the per-structure sections the guides already have. The list is in `02-...json` under `structure_variant_guides`; the exact section headings still need a confirming scan when the manual is generated (see section 8). For `social_other` the variant is a pointer to Guide 24, not repeated content.
4. **A decision checkpoint** ("G-STRUCT") is placed in the timeline before the first step that cannot be undone cheaply. The manual shows a banner on each blocked step: *"Decide your legal structure first (Guide 3.2). This step differs by structure."* The blocked steps are listed in `02-...json` under `checkpoint_blocks`: tax registration, Companies House, business bank account, borrowing, insurance purchase, licence applications, final trading name, customer terms and hiring, plus 24.3 to 24.5 where the purpose is purpose-led or unsure.
5. **A "Choose now" button on the manual** lets the user pick a structure and regenerates the manual without redoing the questionnaire.
6. **Warning shown on undecided manuals:** trading before choosing may mean you are already a sole trader (or a partnership if two or more of you trade together) for tax purposes, with unlimited personal liability. *This statement needs checking against Guide 3.3 and 3.4 before it is shown; it is flagged as "verify" in the data.*
7. **Purpose-led bodies** (charity, community interest company, co-operative, community benefit society, not-for-profit company) are handled by Guide 24. Choosing the purpose-led option sets `structure = social_other` and `purpose_led = yes`, then runs the Guide 24 step (Route A: pick a form; Route B: tool 24.2; Route C: overview 24.1). The form chosen is stored in `structure_purpose_form` and decides which of 24.3, 24.4 and 24.5 appear. If the user cannot decide the form, all three appear.
8. **LLP warning.** Whenever LLP is the 3.2 recommendation or runner-up (and, proposed, when it is chosen directly), the screen shows the salaried-member warning (members can be taxed as employees if all three tests are met), pointing to 20.6 Step 3 and 3.5 Step 6. Added to `02-...json` in v0.3.

Other structure edge cases handled in the flow: already trading as a sole trader and thinking of incorporating (send to the "switching" section of 3.6); regulated profession (flag to check the professional body's rules); already a company (skip the questions); user said purpose-led but chose an ordinary structure (prompt to look at Guide 24, not a block).

## 5. Manual assembly algorithm

1. Compute the derived variables.
2. For each guide set in `03` and `04`: if `when` is true (or any variable in it is unsure), consider its files.
3. Include a file if `set.when && file.i` is true, or any variable in the expression is unsure; **or** if a stored tool result switches it on (`tool_output_inclusion_overrides` in `05-...json`).
4. Always include the hub summary page for each included set as the section opener (hub text is the "what this section is for").
5. Add the stored result of every Route B tool the user ran, at the top of its section.
6. Sort by phase, then by set `order`, then by file number.
7. Insert the G-STRUCT checkpoint where `structure = undecided`.
8. Insert nation banners where a guide notes a regional difference and the user's nation is not England.
9. Append the master calendar (14.4) and the consolidated "Figures to verify" list for every included file.
10. Turn each hard "do not trade until" item from 19.2 and each hard blocker from 14.2 into a checkpoint in the timeline.

## 6. Phases (the manual order)

| Phase | Name | Contains |
|---|---|---|
| 0 | Decide and plan | Guides 1 and 2; 3.1 and 3.2 (structure decision); 6.3 (costs and cash flow); 20.1 to 20.4 and 23.1 to 23.4 where they apply; 22.1 and 22.2 |
| 1 | Name and brand | Guide 8 (name before registration; domain and handles straight away) |
| 2 | Register and get approvals | 3.3 to 3.6; Guide 4; Guide 5 (not 5.8); Guide 19 (not 19.9); 20.5 to 20.7; 23.5 to 23.7; 22.3, 22.4, 22.7; Guide 24 (24.1 to 24.7, with the choice of form made through the structure flow beforehand) |
| 3 | Money and cover | Guide 6 (6.1, 6.2, 6.4 to 6.8); Guide 7; 22.5 and 22.6 |
| 4 | Build the business | Guide 9; Guide 15; Guide 16 (hiring steps); Guide 17; Guide 18; Guide 21 |
| 5 | Customers, rules and systems | Guides 10 (10.1 to 10.6), 11, 12, 13 |
| 6 | Launch | 14.1 to 14.4 |
| 7 | Run and review | 14.5 to 14.8; 5.8; 10.7 and 10.8; 15.7; 16.6 to 16.7; 17.8; 18.8; 19.9; 20.8; 23.8; 24.8 |

*Guide 24 phases follow `04-guide-catalogue-conditional.json` (set phase 2, with 24.8 in phase 7).*

## 7. Coverage gaps the questionnaire exposes (for the "further conditional guides" decision)

| Gap | Where it shows up | Suggested handling |
|---|---|---|
| ~~Charities, CICs, co-operatives, social enterprises~~ | **Closed 19 November 2026 by Guide 24** | Done. Pointers from other guides (3.2, 4, 6.7, 7, 12.3, 17.5, 19.4, 20 and 23) are still to be added |
| **Vehicles and mobile businesses** | `vehicle = true` and `places` includes vehicle or customer sites; vehicle insurance, tax, operator licences and mobile trading are flagged only (17.7, 7.5, 5.6, 19.8) | New guide (vehicles and mobile working); pop-up and event trading could be folded in |
| **Seasonal, pop-up and event trading** | Markets, stalls, festivals, temporary event notices sit in 5.5 and 5.6 with no end-to-end how-to | New guide or an extension of 5.6 |
| **Scotland, Wales and Northern Ireland** | Many guides say "mainly England, not researched" (business rates, leases, childcare regulators, planning, SDLT equivalents) | Nation-variant sections, written per guide; the questionnaire already captures `nation` |
| **Side business and employed-and-self-employed** | `income = side` only changes tone; tax interplay with employment income is thin | Short section in 4.1 |
| **Selling to the public sector** | `customers` includes public bodies; only 11.5 touches it | Short section in 11.5 or 10.6 |

## 8. Known issues to resolve before build

1. **Structure-variant section headings.** `structure_variant_guides` lists the guides where content differs by structure. Each must be scanned to confirm the section headings the engine will use for tabs. 3.1 to 3.6, 4.1, 14.6 and 20.5 to 20.6 are confirmed to have per-structure content.
2. ~~**Route B tools** need their questions, rules and outputs extracted into JSON.~~ **Done 20 November 2026** (24 tools: 3.2 in `02-...json`, the other 23 in `07-tools-a` to `d`; guide-level fixes applied first, JSON v0.2). Still to do: parse the JSON and replay each worked example's `expect` block when the engine exists.
3. **Figures registry** holds only the figures the questionnaire itself uses (v0.3 adds employer NI, employer pension, Start Up Loan business limit and food registration notice). Still missing: the subscription regime commencement date, the VAT deregistration threshold and the ICO fee tiers. The open data conflicts (VAT threshold source disagreement, DBS fee, BADR limit, Companies House timing, rates multipliers, ICO tiers, LLP fee, marketplace fees, the charity small-trading exemption, food registration 28 versus 56 days, apprentice wage wording) are listed in `claude/consistency-pass-log.md`, `claude/consistency-pass-log-continued.md` and the Guide 24 `known_data_issues`.
4. **5.7** may become a pointer to 19.2 to 19.8; if so, remove 5.7 from the catalogue and point `is_regulated` at Guide 19.
5. **Copy and plain-English wording** of every question needs a read-through by someone who is not the author; the help lines are first drafts.
6. **`any()` on single-choice variables** (see section 2): decide whether to keep this or change the Guide 24 catalogue expressions to `in()`.
7. **A2a placement** must stay before section B in the build (section 3).
8. **Value lists must agree.** Tool 24.2 writes `cic_shares_or_cbs` (rule R9), `not_purpose_led` (R1) and `resolve_conflict` (R2); `02-...json` lists `cic_shares`, `charitable_trust`, `unincorporated_charity` and `clg_not_for_profit` instead. Reconcile (see the note in `02-...json` `structure_purpose_form_note`).
9. **New decision rules to confirm in the build** (introduced while fixing the guides): 6.5 tie-break order; 15.2 fallback R5; 17.2 flexibility order; 18.2 cash order (dropship before print on demand); 23.2 "not yet" 4-point threshold and "shares hidden for a sole trader or partnership"; 24.2 R11 as a declinable suggestion; 19.2 which sectors form the hard group in T1.
10. **Supplementary questions.** Rules in these tools need an answer the guide does not ask: 1.2 (spend more than affordable), 7.2 (which covers were required), 13.2 (critical supplier), 14.2 (fixed costs due), 18.2 (large first order), 19.2 (DBS done; lease being signed), 20.2 (about to commit), 23.2 (adviser appointed; bank-funded franchise; four deal-structure questions) and 24.2 (investor scale). Decide whether to ask each, or drop the rule.
11. **Replaying examples.** Some tool examples carry text such as "(added)" in an answer value (15.2, 18.2); strip it before replay. 18.2 example 6 needs `t18_q1 = no`.

## 9. Build plan

| Step | What | Output |
|---|---|---|
| 1 | This spec and the data files | Done (v0.3) |
| 2 | Extract the Route B tools into JSON (questions, rules, outputs) | **Done:** `07-tools-*.json` (23 tools) plus 3.2 in `02-...json` |
| 3 | Scan structure-variant guides for section anchors | Updated `02-...json` |
| 4 | Prototype web form (single page, JSON-driven) and a manual generator that stitches the guide files | **Not approved** |
| 5 | Parse the JSON and test with the worked examples in each decision tool and the invented businesses below | Test log |
| 6 | Decide on further conditional guides (section 7) | Guide 25+ |

### Test cases for the prototype

| # | Business | Expected inclusion highlights |
|---|---|---|
| T1 | Solo freelance web designer, from home, services, consumers and businesses, no staff, sure of structure (sole trader) | Guides 1 to 14, 22; 3.3 only; no 15 to 21, 23 or 24; 11.3, 11.4, 11.5 |
| T2 | Two friends opening a café with a lease, undecided on structure | Guides 17, 19 (19.3), 20; 3.1, 3.2, candidates partnership, LLP, company; G-STRUCT checkpoint; 5.4, 5.5, 7.3 |
| T3 | Online homeware seller, importing from China, selling on Etsy and own shop, from a spare room | Guides 15, 18, 21, 22; 15.3 and 15.6; 21.3 to 21.5; 22.x |
| T4 | Buying a local cleaning company (shares), five staff | Guide 23 (23.6, 23.7), 16 (16.7 TUPE), 4.5, 12.3 |
| T5 | Plumber, one employee, CIS subcontractor, van | Guide 19 (19.7), 16, 4.5, 7.3, 7.5; vehicle gap flagged |
| T6 | Child-minder at home | Guide 19 (19.4), 22, 12.3; no 4.5 unless assistants; 22.2 gives Amber (tool example 6) |
| T7 | Not sure about anything (every answer "not sure") | Everything with overviews and decision tools; no crash; manual flagged "provisional" |
| T8 | Community group opening a village shop, wants charity status, volunteers plus one paid manager | A2a = yes; Guide 24 (24.1 or 24.2 by route), 24.4 via `charity_route`, 24.6, 24.7, 24.8; 16 (volunteers); 17 and 17.5 pointer |
| T9 | Founder unsure whether a social enterprise should be a CIC, a charity or an ordinary company, undecided on structure | A2a = not sure; 24.1 and 24.2 "Do this first"; 3.1 and 3.2; `social_other` in candidates; 24.3, 24.4 and 24.5 all included and marked "Check whether this applies" |

*General information only; not legal, tax or financial advice.*
