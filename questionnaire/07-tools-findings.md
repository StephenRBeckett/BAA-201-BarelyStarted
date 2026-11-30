# Route B tool extraction: findings (20 November 2026; updated 21 November 2026)

All 23 remaining tools are now in `07-tools-a` to `07-tools-d` (3.2 was already in `02-structure-decision.json`). The spec's "21 tools" now reads 23, or 24 with 3.2 (spec v0.3).

**LATEST (21 November 2026): STAGE 2 REPLAY AND STAGE 5 CLEAN-UP.** All 24 tools were replayed in the prototype: 174 of 174 worked examples reproduce after the corrections. `07-tools-d` is now v0.4: negated tests in 19.2 (S7, nation override), 20.2 (C1), 22.2 (R4, A6), 23.2 (buy_assets) and 24.2 (K2, K7, ALT3) rewritten as positive tests; 23.2 example 6 corrected (franchise_resale scores 4 so it is shown); 23.2 `not_yet` route filter given the same keys as the other targets; 20.2 worksheet expectations recomputed (A 2.8, B 3.05, shares 0.48 and 0.52). The saved file parses as JSON and matches the tested copy. `07-tools-00-schema.md` is v0.7 (rules 15 and 16 added). 11.2 R7 was re-checked: it reads `{{subscription_regime_date}}` and says the date is not yet confirmed. 8.2 and 14.2 have no `questions` array by design (schema rule 15). See `claude/stage-5-findings.md` section F.

**Status:** written; file d machine-parsed on 21 November 2026, files a to c not yet re-parsed as whole files. Every example has an `expect` block for replay.

**FULL BUILD APPROVED (20 November 2026). STAGE 1 DONE.** Applied: 17.2 and 18.2 result rules re-ordered (R3 first, then the "revisit" rule on what is left); 18.2 R4 terminal; both tie-break orders confirmed; 18.2 optional numeric cash question added (Q13); R2 in both tools now picks the flexible or lower-cash option only if it scores above 0 (schema rule 14, owner decision, so no recommendation scores 0 or below: checked over all 11,664 and 46,656 complete answer sets); guides 17.2 (new example 6) and 18.2 (new example 8) updated; `07-tools-c` is v0.5 (13.2 R2 and R7 now positive tests, plus a "nothing answered" example for 13.2; stale build notes corrected); schema v0.6 (rules 11 to 14); prototype republished.

**STEP 3 CLOSED (20 November 2026).** 17.2 and 18.2 replayed, with calculators (see `prototype/slice-3-findings.md`).

**STEP 2 CLOSED (20 November 2026).** The 10.2 shortlist is now a stated rule (owner approved). Base 3; 5 when time is over 8 hours or budget is £200 or more; capped at 2 under 3 hours and 4 over 8 hours; fixed tie order B, A, D, J, K, H, L, N, C, E, I, M, G, F. Written into guide 10.2 and `07-tools-b` v0.5. Schema v0.4 rule 8 updated.

**SOURCE-FILE FIXES APPLIED (step 1).** `07-tools-b` v0.4 (10.2 `over50` positive; example 1 K = 0) and `07-tools-c` v0.3 (15.2 `q5_300plus` positive; plain option values), then `07-tools-b` v0.5. Schema v0.3 added the "Rules the engine depends on" section.

**JSON UPDATED (version 0.2).** `07-tools-a` to `07-tools-d` match the fixed guides. Tools changed: 6.5, 7.2, 9.2, 10.2, 11.2 (files a and b); 14.2, 15.2, 17.2, 18.2 (file c); 22.2, 23.2, 24.2 (file d). Tools left as they were: 1.2, 2.2, 4.3, 5.2, 8.2, 12.2, 13.2, 16.2, 19.2, 20.2, 21.2 (13.2 changed later, in `07-tools-c` v0.5; 19.2, 20.2 and 22.2 changed in `07-tools-d` v0.4).

**DATA ITEMS FINISHED.** `07-tools-b` 11.2 rule R7 reworded (regime date read from fact `subscription_regime_date`). `07-tools-d` was v0.3 (24.2 Q8 five bands), now v0.4. `05-tools-and-facts.json` is v0.5. `01-variables-and-questions.json` is v0.3. `02-structure-decision.json` is v0.4. Guide 24.2 rewritten to the five Q8 bands.

**STEP 1 (earlier) CLOSED.** `05` v0.3, `02` v0.3, `00-questionnaire-spec.md` v0.3 and `07-tools-00-schema.md` v0.2 done earlier.

## Guide issues found: ALL 15 FIXED IN THE GUIDES, AND THE JSON NOW FOLLOWS

| Tool | Issue | Guide fix | JSON update (done) |
|---|---|---|---|
| 6.5 | Example 4 has a Grants/Crowdfunding tie at 4 with no tie-break | Tie-break order added; example 4 runner-up is Grants | `scoring.tie_break` list added; example 4 expect updated |
| 7.2 | Examples 2 and 3 list a cover scoring 2 as "very likely" | Plumber's equipment (2) and cafe's buildings (2) now "worth considering" | Examples 2 and 3 expect lists corrected |
| 9.2 | Override WO2 could never fire | WO2 now "Q5 = Not very and rule W2 matched"; example 7 added | WO2 condition changed to `matched('W2')`; example 7 added |
| 10.2 | Examples did not reproduce by the rules | All five recomputed; shortlist rule decided | All five examples replaced; v0.5 shortlist rule |
| 11.2 | Examples put items in a different list from the rule that produced them | New rule for £500 to £5,000; examples aligned | New rules R8, R8b, R8c; examples updated |
| 14.2 | Whether Stage 2 runs when Stage 1 says "not yet" was not stated | Stage 2 may run any time; relabelled while blockers are open | `stage_2.may_run`, label fields; extra example |
| 15.2 | Example 3 and rule gaps | New fallback R5; order R4, R1, R3, R2, R5 | R5 added; order stated |
| 17.2 | Gap of 3 not covered; example 3 wording; example 2 lacked Q9; rule order; R2 could pick a score of 0 | R2 "within 3 points" and a score test; order now R3, R4, R1, R2; examples 2, 3 and 5 fixed; example 6 added | order, R2 `min_score_to_win`, R3, notes; v0.5 |
| 18.2 | Examples 3 and 6 did not follow the rules; unit mismatch in R4; example 6 lacked Q1; R2 could pick a score of 0 | R2 "within 3 points" and a score test; order now R3, R5, R4, R1, R2; R4 terminal; K4 widened; Q13 added; examples 3 and 6 fixed; example 8 added | K4 `top_is_any`; order; `cash_order`; v0.5 |
| 19.2 | T1/T1b hard group is a judgement | **Not changed** (needs lead times from 19.4 to 19.8 checked) | None |
| 20.2 | 05 lists add-ons C1 to C9; guide has C1 to C12 | Not a guide issue | Done in 05 v0.3 |
| 22.2 | R5 omitted outbuilding and deliveries; K2 set no rating | R5 widened; example 3 Amber; example 6 added | R5 widened; examples 3 and 6 |
| 23.2 | Franchise routes shown for an independent target; example points not recomputed | Route filter by Q9; five examples recomputed | `route_filter`; examples 1 to 6 |
| 24.2 | R11 listed after R10 but must run early | Evaluation order stated; R11 a suggestion; example 8 added | `evaluation_order`; example 9 |

## Build decisions needed

- Rule order where the guide lists rules without an order: stated for 15.2, 17.2, 18.2, 24.2 and 9.2; still check 8.2 logo route.
- Supplementary questions the guide does not list but a rule needs: 1.2 spend more than affordable; 7.2 `t7_q12_list`; 13.2 critical supplier; 14.2 fixed costs; 18.2 large first order; 19.2 DBS done and lease; 20.2 about to commit; 23.2 adviser, bank-funded, and four deal-structure questions; 24.2 investor scale. (18.2 numeric cash is decided: added.) Decide whether to ask each or drop the rule.
- **Assumptions the user has not confirmed:** (a) 19.2 hard-stop group is childcare (S2), health and care (S3), financial services (S5) and taxi and private hire (S10); S4, S9, S11, S13 and S14 especially should be checked against 19.4 to 19.8 lead times. (b) 24.2 Q8 is re-banded around £40,000.
- **New decision rules from the fixes (confirm in the build):** 24.2 R11; 23.2 "Not yet" threshold of 4 points; 15.2 R5 fallback; 6.5 tie-break order; 02 handling of `cic_shares_or_cbs`, `not_purpose_led`, `resolve_conflict` and `unsure`. Decided: 10.2 shortlist rule; 17.2 flexibility order and 18.2 cash order; R2 score test.
- 02 LLP warning also on a direct LLP choice (B1a): proposed extension; confirm.

## Still to do

1. ~~Spec v0.3.~~ 2. ~~Update 05.~~ 3. ~~LLP warning in 02.~~ 4. ~~Missing facts.~~ 5. ~~23.2 example 6 note.~~ 6. ~~`structure_purpose_form` lists.~~ 7. ~~Spec 3a variables.~~ 8. ~~11.2 R7 wording.~~ All done.
9. Confirm the two assumptions above (19.2 hard group, 24.2 Q8 bands).
10. Official-page checks. Done 21 November 2026: Employment Rights Act dates (GOV.UK timeline update), VAT registration threshold £90,000 (GOV.UK), ICO fee tiers, small business rate relief bands, charity relief up to 80% (GOV.UK). Still open: VAT deregistration threshold £88,000 (secondary sources only), the subscription regime date, and the 17.5 retail, hospitality and leisure relief change from April 2027.
11. Validate the complete JSON files: file d done; files a to c still to do. Replay of all 24 tools is done (174 of 174).
12. ~~Prototype step 3.~~ Done.
13. ~~Step 4 approval.~~ Approved 20 November 2026. ~~Stage 1.~~ Done. ~~Stage 2.~~ Done. Stages 3 to 5 reported in `prototype/slice-*-findings.md` and `claude/stage-5-findings.md`.
