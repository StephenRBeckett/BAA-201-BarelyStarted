# Stage 5 findings: testing and fact checks (21 November 2026)

Status: first pass done; corrections applied to 10 guide files on 21 November 2026 (section E); project JSON fixes (section F); second round of official-page checks and three further guide corrections (section G); fidelity checks (section H); full-set re-test after all 24 sets were loaded (section A); calculator screens, extra spot checks and all four missing stage 4 items built (section I); official-page re-checks of the section D items and five guide updates (section J); Guide 11 hub aligned, 17.5 Budget relief added, JSON review (section K); prototype synced to the Project's v0.5 tool rules (section L); variant rules moved into 02 v0.5 and right-to-work and pubs relief checks (section M); 05, 07-tools-a and 07-tools-b updated and all Project JSON machine-parsed (section D). Remaining open items are in section D.

## A. Testing (all pass)
- Engine scenarios: 20 of 20 pass (`main-test.js`), rerun with all 24 sets loaded, after the section I changes, after section J and after section K.
- Fuzz: 4,000 random answer sets, 0 bad; manual size 67 to 137 files (median 102). Rerun after section K: same result.
- Page walk (jsdom, example business loaded, "Build my full manual"), rerun after section I: 1,214 headings, 114 tables, 471 checkboxes; no stray markdown (rendered text, scripts excluded); no errors; back button works. One leftover mention of a placeholder in the page text was not traced and may be ordinary wording.
- Earlier stages: 174 of 174 tool worked examples reproduce (against the prototype's own copies of the tool JSON; see section K for what that does and does not cover).
- Fidelity of the hand-copied guide files: see section H.

## B. Fact checks against official or near-official sources

| Item | Manual said | Check result |
|---|---|---|
| ICO fee tiers (12.1, 12.3, 14.1) | £52 / £78 / £3,763 | **Confirmed** on the ICO website: tier 1 £52 (turnover up to £632,000 or up to 10 staff), tier 2 £78 (up to £36m or 250 staff), tier 3 £3,763; £5 direct debit discount; fixed penalties £400 / £600 / £4,000; charities not otherwise exempt pay tier 1 only |
| VAT registration threshold (4.1, 4.2, 4.4) | £90,000 | **Confirmed on GOV.UK** (register-for-vat, VAT thresholds and Notice 700/11 supplement, 21 November 2026) |
| VAT deregistration threshold | £88,000 | **Confirmed on GOV.UK** (21 November 2026): "Cancel your VAT registration", VAT thresholds page, Notice 700/11 supplement and Notice 700/1 supplement all say £88,000. The GOV.UK measure note says the Northern Ireland £90,000 figure is for acquisitions, not the standard deregistration limit; no manual guide states an NI deregistration figure (4.1, 4.2, 4.4 say £88,000 only). 4.1 updated |
| Lower Earnings Limit (4.1, 4.5) | £129 a week | **Confirmed** on GOV.UK (£129 week, £559 month, £6,708 year) |
| Small business rate relief (17.5) | £12,000 / £15,000; second-property rule | **Confirmed** on GOV.UK; other properties each under £2,899, total under £20,000 (£28,000 in London) |
| Charity rate relief (17.5, 24.7 Part H) | 80% mandatory | **Confirmed**: GOV.UK says charitable rate relief gives "up to 80%"; councils may top up with discretionary relief; a property getting mandatory relief cannot also get small business rate relief (council pages) |
| RHL relief change 1 April 2027 (17.5) | Reported by ACCA and Deloitte | **Confirmed on GOV.UK** (21 November 2026): Budget 2026 package says £18,000 for 100% relief and £21,000 for tapered relief from 1 April 2027, to be reviewed at the 2029 revaluation. Same package: extra 20% relief for pubs, social clubs and all but the largest live music venues (35% in total) for 2027/28 and 2028/29, and a two-year freeze for other RHL properties. 17.5 updated (section K) |
| Employment Rights Act dates (16.1, 16.4, 16.6, 16.7) | See section G | **Confirmed on GOV.UK** timeline update (page updated 5 November 2026) |
| Subscription regime (11.2, 11.6, Guide 11 hub, 07-tools-b R7) | Expected January 2027 (R7 wording updated 21 November 2026; see section D) | **Announced on GOV.UK** (Prime Minister's Office, 9 August 2026): "New rules will now come into force in January 2027." Regulations and final guidance still awaited, so the guides call it the announced date and still say to check the regulations. 11.6 and the hub updated |
| Right-to-work widening 1 October 2026 (16.1, 16.3, 16.8) | Scheduled | **Confirmed on GOV.UK** (21 November 2026): the Home Office's final employer's guide was published on 1 October 2026 and says it came into force that day; the revised code of practice carries the same date. Law firms had reported section 48 of the Border Security, Asylum and Immigration Act 2025 and the Commencement No. 4 Regulations 2026. Penalty amounts and exact coverage of contract chains not re-read. 16.3 and 16.8 updated (section M) |

## C. Employment Rights Act timetable: what GOV.UK says (checked 21 November 2026)
Government timeline update, marked updated 5 November 2026:
- 6 April 2026: collective redundancy protective award doubled; day-one paternity and unpaid parental leave; SSP lower earnings limit and waiting period removed.
- **1 October 2026: tribunal time limit three to six months** (Scottish breach of contract claims: 9 November 2026).
- **30 October 2026: "all reasonable steps" duty to prevent sexual harassment; employers must not permit third-party harassment.**
- 1 December 2026: Seafarer Protection Regulations.
- **1 January 2027: unfair dismissal six-month qualifying period and uncapped compensatory awards; strengthened tipping law; duty to inform workers of their right to join a union.**
- **March 2027: fire and rehire protections.**
- April 2027: mandatory equality and menopause action plans (private and voluntary sector), bereavement leave, blacklisting changes, collective redundancy threshold applied organisation-wide.
- October 2027: enhanced dismissal protections for pregnant women and new mothers; flexible working.
- No date: zero hours reforms.

Conflict noted: Acas's own page still says tipping law changes in October 2026. GOV.UK says 1 January 2027; the guides follow GOV.UK.

## D. Still open
- Re-check the ERA dates before publishing; the government says all future dates may change. The October 2027 flexible working and pregnancy-protection items were not otherwise checked.
- Right-to-work widening (checked later on 21 November 2026): **now confirmed on GOV.UK.** The Home Office's "Right to work checks: an employer's guide" page was updated on 1 October 2026 ("Final employer RTW guidance added for 1 October") and the guide's own text says it came into force that day; the revised code of practice and the discrimination code of practice carry the same date; the right to work checklist was updated the same day. 16.3 and 16.8 reworded (section M). Not re-read in the final guide: the penalty amounts (£45,000 / £60,000) and exactly which contract chains are covered; the Step 6 text in 16.3 tells the reader to read the parts on who the guidance covers.
- Subscription regime: the January 2027 date is announced but the regulations are not published. 11.2, 11.6 and the Guide 11 hub now agree (section K). Re-check when the regulations appear.
- 17.5 (checked later on 21 November 2026): the pubs and live music venue eligibility criteria and the freeze exclusions are now in Step 4, taken from council pages (BCP, Somerset, Arun, South Oxfordshire), not from a GOV.UK page; the 15% relief for 2026/27 is likewise confirmed by council pages only. The GOV.UK Budget information letter (8/2026) says "all but the largest live music venues"; the £1 million rateable value exclusion comes from one council page only. Confirm the criteria on GOV.UK when the scheme guidance is published for 2027/28.
- Prototype versus Project JSON: compared in section L (13.2, 17.2, 18.2, then `07-tools-a` and `-b`). `07-tools-d` was checked in earlier stages (it was built from the tested copy).
- JSON validation (done 21 November 2026, late evening): the user copied `01-variables-and-questions`, `02-structure-decision`, `07-tools-a` and `07-tools-c` from the Project into a folder on their computer, and all four **parse as whole JSON** (01 v0.3, 02 v0.4, 07-tools-a v0.2, 07-tools-c v0.5; the 07-tools-c copy lacked its opening brace, a copy slip, and parsed once it was added). `05` (now v0.6) and `07-tools-b` (now v0.6) were parsed as local files before being saved to the Project; `07-tools-d` parsed in earlier stages. So all seven Project JSON files have been machine-parsed, though 05 and 07-tools-b were checked before saving, not read back.
- **07-tools-a fixed (v0.3) and prototype 5.2 gap closed.** Machine comparison of `07-tools-a` and `07-tools-c` against the prototype found two things the earlier by-eye comparison (section L) missed: (1) tool 2.2 rules L1 and X1 and worked example 6 tested the yes/no question `t2_q8` against the text `'yes'`; the engine's `eq` is strict, so a true answer never matched and the rules could not fire. Changed to `true` in the Project (file rewritten with lighter whitespace, data identical to the original apart from these three edits and the version, date and `updated` text) and a scan of `07-tools-a`, `-b` and `-c` found no other yes/no or text mismatch; (2) tool 5.2 has a free-text question `t5_q2` (council area, no effect on results) that the prototype lacked; the prototype now has it, with a text-input type on the tool screens. Rule ids and conditions, question ids and example counts otherwise match (the prototype has extra examples, a known addition). 174 of 174 examples, 20 of 20 scenarios, fuzz 4,000 with 0 bad; published as "5.2 council-area question added (text input)".
- `05-tools-and-facts.json` updated to v0.6 on 21 November 2026 (parsed with node before saving: 24 tool entries, 43 facts, 38 inclusion rules). `subscription_regime_date` now says announced for January 2027 with regulations awaited; new facts added for the VAT deregistration threshold, the lower earnings limit, small business rate relief, charity rate relief, the 2027 retail, hospitality and leisure relief, the ICO fee tiers and the Employment Rights Act dates; `facts_still_missing` rewritten. **R7 done:** `07-tools-b-cover-to-customers.json` is now v0.6 (rewritten whole, parsed with node: 6 tools, 21 rules in 11.2, 14 in 12.2, 14 channels in 10.2; rule ids, conditions, text and channel conditions matched the prototype except the intended R7 change). Rule R7 now reads "a plan for the new subscription regime (date: {{subscription_regime_date}})"; its `verify` note, the Gym example note and the 11.2 build note say the date is announced and the regulations are awaited. The prototype's registry value and R7 text were changed to match (the Gym example now expects "January 2027 (announced; regulations awaited)"); 174 of 174 examples, 20 of 20 scenarios, fuzz 4,000 with 0 bad; published as "R7 and subscription date: announced, regulations awaited".
- Guide 16.2 was not re-read for ERA wording in this pass (a search showed only 16.1, 16.4, 16.6 and 16.7 carrying the dates); 16.3 and 16.8 were read in section J and need no ERA change.
- `claude/business-manual-structure.md` (an internal notes file of about 70 KB) still says second-property rule "£2,900" and still lists some items as unconfirmed that are now confirmed (ICO fees, LEL, ERA dates, small business rate relief bands, charity relief, VAT deregistration, RHL thresholds). Left as is; treat this doc as the later record where they differ.
- Fidelity: a full line-by-line check of every remaining file is not possible with the tools available (see section H). It would become possible if the Project guides were exported to a folder on the user's computer (needs the desktop app linked); the user chose targeted checks instead.
- Also open: supplementary-question decisions; 02 LLP warning; 8.2 logo rule order; prefill gaps (1.2, 10.2, 14.2, 15.2, 16.2, 17.2).
- Variant sections (section I) cover ten guides. Not covered: 4.4, 7.3, 7.4, 11.8, 12.3, 16.5 and 20.7, where structures appear inside ordinary sentences or lists of exemptions rather than as separate sections or labelled lines; they are shown in full. 6.6 and 11.8 have no structure-specific text to hide. The guide 24 pointer lines listed in `02-structure-decision.json` were not added to the guides.
- The variant rules are now also written into `02-structure-decision.json` v0.5 (`structure_variant_rules`, section M). The prototype still runs from its own copy (`VARIANTS` in `main-ui.js`), keyed by line wording; if a guide's wording changes, the rule in both places needs the same change.
- Nation notes (section I) are found by keyword, so they can include a general line that names several nations; a hand-written nation note per guide would be better.
- Master calendar (section I) shows the usual dates from Guide 14.4, not the user's own, and does not turn them into a dated timeline. Its structure filter is by row wording (a keyword list), so a new row in 14.4 that is structure-specific needs a rule added; the 5 October row still names partnership forms for a company because it shares one row with Self Assessment registration.
- **Guide loading is complete (21 November 2026):** all 24 sets are in the prototype (178 files in the guides folder; build 2.1 MB).

## E. Corrections applied earlier on 21 November 2026
| File | Change |
|---|---|
| 16.1 People & employment overview | 1 January 2027 date marked confirmed (later superseded by section G) |
| 16.4 Contracts, pay, holidays and policies | Probation note and "Figures to verify" state the January 2027 date as confirmed; official link added |
| 16.6 Employment rights, leave and sickness | Step 7 table and "Figures to verify" updated (later superseded by section G) |
| 16.7 Managing performance and ending employment | Six-month qualifying period and removed cap stated as confirmed (later updated in section G) |
| 17.5 Business rates | Second-property rule added with £2,899 / £20,000 / £28,000; RHL 2027 change reworded (ACCA and Deloitte; superseded by sections J and K); Supporting Small Business cap noted |
| 12.1 Legal and compliance overview | ICO fee line states the three tiers, criteria and £5 discount |
| 12.3 Data protection and ICO fee | Fee tiers, criteria, £5 direct debit discount, fixed penalties and the tell-the-ICO point added |
| 4.1 Which taxes apply | LEL marked confirmed; VAT thresholds noted as checked |
| 4.5 Employer PAYE registration | LEL marked confirmed; figures line updated |
| 5.6 Council permissions | Read; no change needed |
Guides 4.1 and 4.5 were also updated in the prototype preview.

## F. Project JSON fixes (21 November 2026)
| Item | Result |
|---|---|
| `07-tools-d` negated tests | Rewritten as positive tests (19.2 S7 and nation override, 20.2 C1, 22.2 R4 and A6, 23.2 buy_assets, 24.2 K2, K7, ALT3); file now v0.4 |
| 20.2 worksheet test | Expected values replaced by the recomputed ones (A 2.8, B 3.05, shares 0.48 and 0.52) |
| 23.2 example 6 | Corrected: franchise_resale scores 4 so it is shown; buy_assets 2 stays hidden |
| 23.2 `not_yet` filter | Same keys as the other targets, score-gated routes under `conditional` |
| 8.2 and 14.2 `questions` arrays | Not added to the JSON; schema rule 15 records that the engine builds one list from their stage parts |
| 11.2 R7 | Re-checked: reads `{{subscription_regime_date}}` and says the date is not yet confirmed; no change needed |
| Schema | `07-tools-00-schema.md` now v0.7 (rules 15 and 16 added; rules 1 and 10 updated) |
| `07-tools-findings.md` | Updated with the v0.4 changes and the official-page checks |

## G. Employment Rights Act corrections (21 November 2026, second round)
| File | Change |
|---|---|
| 16.1 People & employment overview | "What changes in 2026 and 2027" rewritten from the GOV.UK timeline: tribunal limit (1 October) and harassment duty (30 October) now in force; 1 January 2027 items include tipping and the union-rights duty; **fire and rehire moved to March 2027** (the earlier January 2027 date, taken from law-firm reports, was wrong); April and October 2027 items added; header and "Figures to verify" updated |
| 16.6 Employment rights, leave and sickness | Step 5 now says "all reasonable steps" and third-party harassment apply from 30 October 2026; Step 7 table rebuilt from the GOV.UK dates; flexible working change shown as October 2027; checklist and common mistakes updated |
| 16.7 Managing performance and ending employment | Step 6 time limit now six months for events on or after 1 October 2026 (in force); Step 7 says the protective award doubled from 6 April 2026 and adds a fire-and-rehire note (March 2027); March 2027 diary line added; figures section updated |

## H. Fidelity check of prototype guide files (21 November 2026)
**Round 1.** Compared the prototype copy with the Project original, line by line, for 3.6, 4.1, 4.2, 4.4, 4.5, 6.6, 7.2, 14.1, 14.4 and 22.7 (the largest and most figure-heavy files). **No differences** apart from quote escaping in the Project export. A byte-exact diff is not possible because Project files can only be read into the conversation, so the check was by eye.

**Round 2 (after all 24 sets were loaded).**
- Structural check of all 178 local guide files: every file ends with its "General information only" closing line (two carry a longer version of it), so there is no truncation. The shortest file is 3.8 KB (14.1).
- Spot check of 16.5, 6.7, 5.4, 17.5, 21.5 and 20.4 against the Project originals: distinctive lines and figures (thresholds, rates, worked examples, checklist and closing lines, date notes) all found in the local copies; nothing missing.

**Round 3 (targeted checks, chosen with the user in place of a full check).** Read the Project original and compared every £, % and date figure, the line count and the file size against the local copy for 13 guides: 12.3, 24.8, 19.4, 15.4, 16.1, 19.1, 18.1, 16.4, 22.5, 17.4, 6.3, 23.7 and 7.3 (the unchecked guides carrying the most figures, plus a few chosen for fines, tax and lease figures). **All figures matched; nothing missing or altered.** Covered: ICO tiers, penalties and fine levels; charity accounting thresholds, filing windows and fees; Ofsted and DBS fees and dates; payment-provider rates and the worked example; minimum wage, NI, pension and SSP rates and the ERA dates; regulator fee ranges; EPR thresholds; the home-working flat rates and worked examples; the lease SDLT worked example; the Stamp Duty on shares rate; the employers' liability minimum cover and fines.

**Round 4 (section J).** 16.8 compared with the Project original (143 lines, 10,733 bytes): identical, apprentice wording matches 16.1 and 16.2. 4.1, 17.5, 11.6, 16.3 and 16.8 read in full from the Project before being rewritten; the rewritten copies are the Project's current versions and match the prototype.

Not done: a line-by-line comparison of the rest (about 130 files). The risk that remains is a small silent wording slip in an unchecked file; the figure-heavy guides have been prioritised, so a slip in a figure is less likely than one in ordinary text.

Two follow-up fixes from round 1:
| File | Change |
|---|---|
| 14.1 Launch overview | ICO fee row and "Figures to verify" now state £52 / £78 / £3,763 with the £5 direct debit discount, confirmed on the ICO website 21 November 2026. Fixed in the Project and the prototype |
| 4.1 Which taxes apply | "Figures to verify" now says the £90,000 registration threshold is confirmed on GOV.UK and the £88,000 deregistration threshold rests on secondary sources only (superseded by section J) |

## I. Built after the full load (21 November 2026)
- **Calculator screens** for 16.2 (hire-or-not cost), 23.2 (purchase affordability) and 20.2 (worksheet), added to the existing 17.2 and 18.2 calculators; shown under each tool when it is opened. Worked examples reproduce.
- **"Figures to check" appendix** at the end of the full manual: gathers the "Figures to verify" notes from every guide in the user's manual (56 guides in the T1 example, about 20,000 characters), with a jump link at the top. 172 of 178 guide files carry the section; the six decision-tool files without it are skipped.
- **Nation notes**: when the user ticked Wales, Scotland or Northern Ireland, each guide in the full manual gets a box listing the lines in that guide that mention that nation (up to five, with a count of the rest). Tested with Scotland (12 guides with notes) and Wales plus Northern Ireland (21 guides). England-only users see none. Keyword based, so some lines are general.
- **Master calendar**: the full manual now carries "Your master calendar", the date list from Guide 14.4 with each row kept only if one of its guide references is in the user's manual. Rows citing Guide 23 or 24 need one of those guides included. **Tailored by legal structure:** Corporation Tax, Company Tax Return, Companies House, confirmation statement, director and PSC and share Stamp Duty rows show only for a company or purpose-led body; the CIC report row only for a purpose-led body; partnership registration and return rows only for partnerships and LLPs. If the structure is undecided, rows show for every candidate and the intro says so. Tested: sole trader T1 34 rows (no company rows), T5 41, T9 61. Jump link at the top of the manual.
- **Variant sections**: in ten guides the text for other legal structures is hidden once the structure is known, and a note under the guide heading says so. Separate sections: 4.1 tax calendar, 14.6 Parts A and B, 20.6 Parts A and B, 4.5 "Paying yourself from a limited company". Labelled paragraphs or lines: 14.8 Step 8 closing routes, 8.3 Step 3 naming rules, 8.6 Step 2 display wording, 6.1 bank account requirements and documents (sole trader, partnership, company or LLP lines), 6.7 how to record money you put in, 4.6 record-keeping periods. If the structure is undecided, text shows when any candidate needs it; a company or purpose-led body keeps the company text; LLPs keep the company parts where the guide treats them alike. The guides themselves were not changed. Tested: sole trader T1 sees only sole-trader lines; company T4 only company lines; undecided T2 (two owners, so no sole trader) sees partnership, LLP and company; 20 of 20 scenarios, fuzz 4,000 with 0 bad, no errors.
- Tests after these changes: 20 of 20 scenarios, fuzz 4,000 with 0 bad, page walk with no errors. Published as "Variant filter extended to 6.1, 6.7, 4.6, 8.6".

## J. Section D re-checks and guide updates (21 November 2026)
Checked on GOV.UK where a page could be found by web search; law-firm reports otherwise. All five guides were read from the Project, changed, written back and copied into the prototype (published as "Section D re-checks: VAT £88,000, RHL 2027, subscription date, right-to-work wording"; 20 of 20 scenarios, fuzz 4,000 with 0 bad).

| File | Change |
|---|---|
| 4.1 Which taxes apply | "Figures to verify": £88,000 deregistration threshold now confirmed on GOV.UK (previously "secondary sources only") |
| 17.5 Business rates | Step 4 point 5 now cites the Budget 2026 package on GOV.UK (£18,000 / £21,000 from 1 April 2027, reviewed at the 2029 revaluation) instead of ACCA and Deloitte (further updated in section K) |
| 11.6 Online, distance and subscription rules | Intro and Part C status now say the GOV.UK announcement of 9 August 2026 gives January 2027 and law firms agree; the regulations and guidance are still awaited ("announced date", not "expected, not confirmed"); "Figures to verify" records that the 9 August announcement is real (an earlier note had said it was not found) |
| 16.3 Recruit and right-to-work | "Figures to verify": the 1 October 2026 start is reported by law firms under the Commencement No. 4 Regulations 2026; the final code and Home Office employer's guide still to check. Step 6 text unchanged |
| 16.8 Contractors, apprentices and agency staff | "Figures to verify": same right-to-work wording; apprentice rate confirmed to match 16.1 and 16.2 |

Not found or not done: a GOV.UK page for the right-to-work commencement; final regulations for the subscription regime.

## K. Guide 11 hub, 17.5 Budget relief, JSON review (21 November 2026, evening)
| Item | Result |
|---|---|
| Guide 11 hub (`guides/11-customers-and-contracts.md`) | Subscription wording changed from "expected from January 2027; start date not yet confirmed in regulations" to "announced for January 2027; regulations awaited", with the GOV.UK announcement of 9 August 2026 and the April 2026 "spring 2027" response noted. Written to the Project. The hub is not one of the prototype's guide files, so nothing changed in the prototype for it |
| 11.6 | Note that the hub and 11.2 still needed aligning replaced by a line saying they now carry the same wording |
| 17.5 Business rates | Step 4 point 5 and the cost table "Other relief" row now describe the Budget 2026 extra 20% pubs, social clubs and live music venue relief (35% in total) for 2027/28 and 2028/29 and the two-year real-terms freeze for other RHL properties, both from the GOV.UK Budget package. The detailed eligibility rules were not checked and the guide says so. A first draft of this edit also carried an information letter number and a £1 million live music exclusion that were not backed by anything read in this pass; both were removed before saving |
| Northern Ireland VAT deregistration | No guide states a £90,000 NI deregistration figure (4.1, 4.2 and 4.4 say £88,000 only); the earlier note in section B came from this findings file. GOV.UK says £90,000 is the NI acquisitions threshold. No guide change needed |
| JSON validation | The 11 local tool JSON files and `main-cat.json` / `main-data.json` parse. The six Project files (07-tools a, b, c; 01, 02, 05) were read in full and looked well formed but could not be machine-parsed at the time; they were parsed later (see section D) |
| Finding (corrected in section L) | An earlier version of this row said the prototype's tool JSON lacked most v0.5 content in 13.2, 17.2 and 18.2. That was overstated: only the gaps listed in section L were missing |
| Tests and publish | Rebuilt; 20 of 20 scenarios, fuzz 4,000 with 0 bad; published as "Rates relief 2027 (pubs, RHL freeze), subscription wording aligned" |

## L. Prototype synced to Project v0.5 for 13.2, 17.2 and 18.2 (21 November 2026, evening)
Compared the prototype's `slice-tools-g` and `slice-tools-c` with the Project's `07-tools-c` v0.5 by reading both. Already matching: the 13.2 positive tests for R2 and R7 and the "nothing answered" example; the 17.2 and 18.2 result-rule order with R3 first; the "pick the flexible or lower-cash option only if it scores above 0" logic in the engine and its examples; the R4 stop in 18.2.
| Item | Change |
|---|---|
| 18.2 `t18_cash_available` | Question added to the tool data (optional, supplementary) |
| 18.2 half-of-cash test | Engine now uses `t18_cash_available` when given, otherwise the lower bound of the Q3 band (500_3k = 500; 3k_10k = 3,000; gt10k = 10,000); not run for lt500 unless a figure is given. The calculator input is now `t18_cash_available`. Before this, the test ran only if a figure was typed into the calculator |
| 17.2 and 18.2 data markers | `min_score_to_win` 1 on R2 in both, `terminal` on 18.2 R4, rule 11 notes on 17.2 R4 and 18.2 R5 |
| Tests | 20 of 20 scenarios; 174 of 174 worked examples; fuzz 4,000, 0 bad; cash test checked for band fallback, under-£500 and a given figure. Published as "Synced to v0.5: t18_cash_available, R2 min score, R4 terminal" (version 1795295485-4971) |

**Second comparison (same evening): `07-tools-b` (7.2, 8.2, 9.2, 10.2, 11.2, 12.2) and `07-tools-a` (1.2, 2.2, 4.3, 5.2, 6.5).** Compared by reading the Project files against the prototype copies: question and rule ids, key conditions, worked-example counts and expected results, and the v0.4 and v0.5 changes. Result at the time: **no logic differences** (corrected later the same night: a machine comparison found the 2.2 `t2_q8` mismatch and the missing 5.2 council question, see section D). The prototype's 10.2 already used the positive `over50` helper, the corrected example 1 scores (K 0, N 4), the shortlist rule (the 2 and 4 caps come from the budget and time rules) and the tie order; 11.2 has R7 reading `{{subscription_regime_date}}` and the R8, R8b, R8c split; 7.2 has H2b; 9.2 has WO2 firing on W2; 6.5 has the tie-break order and example 4 result (investors, then grants, crowdfunding also considered); 4.3, 5.2, 2.2 and 1.2 match on rule ids and example counts. Only data notes differed: 10.2 now carries `cap_if_lt3` and `cap_if_gt8` and the decided tie-order note. The prototype has some extra examples and condensed fields (for example 8.2 logo rules) that the Project files do not; those are prototype additions, not conflicts. This was a comparison of structure and key values, not of every word of text. Rebuilt; 174 of 174 examples, 20 of 20 scenarios. Published as "10.2 data notes aligned to v0.5".
`07-tools-d` was not re-read in this pass; section D records that it matched the tested copy.

## M. Variant rules moved into 02; right-to-work and pubs relief checks (21 November 2026, late evening)
| Item | Result |
|---|---|
| `02-structure-decision.json` v0.5 | New block `structure_variant_rules`: the rules that hide text for other legal structures in ten guides (4.1, 14.6, 20.6, 4.5, 14.8, 6.1, 6.7, 4.6, 8.6, 8.3), the shared structure groups, the end-of-block regex, a plain description of how to apply them, the guides not covered, and the four master-calendar row rules. Generated from the prototype's own code, then checked: applying the JSON rules gives exactly the same text as the prototype for all 10 guides across every structure and several candidate sets (100 comparisons, 0 mismatches, 109 hidden sections). Nothing else in 02 changed (every other top-level block compared equal). The prototype still uses its own copy of the rules; the real build should read them from this block |
| 16.3 Recruit and right-to-work | Step 6 point 7, Official links and Figures to verify updated: GOV.UK final employer's guide of 1 October 2026 and the revised code of practice. Written to the Project and the prototype |
| 16.8 Contractors, apprentices and agency staff | Figures to verify updated to match |
| 17.5 Business rates | Step 4 point 5 now gives the pubs and live music eligibility criteria and the freeze exclusions, labelled as council-page sources; Figures to verify updated (15% 2026/27 relief confirmed by council pages only; removed from the "still to verify" list) |
| Tests and publish | 174 of 174 examples, 20 of 20 scenarios, fuzz 4,000 with 0 bad; published as "Right-to-work and pubs relief wording updated (16.3, 16.8, 17.5)" |

## Sources seen
ico.org.uk fee page; gov.uk register-for-vat, VAT thresholds, cancel your VAT registration, VAT Notice 700/11 and 700/1 supplements, VAT registration and deregistration thresholds measure note; gov.uk rates and thresholds for employers 2026 to 2027; gov.uk small business rate relief; gov.uk charitable rate relief; gov.uk Budget 2026 (HTML), business rates information letter and the Budget costings; gov.uk Prime Minister's Office announcement of 9 August 2026 on subscription traps; gov.uk Right to work checks: an employer's guide (updated 1 October 2026), code of practice on preventing illegal working (1 October 2026), right to work checklist; gov.uk Budget information letter 8/2026 (details of the Budget package and multipliers for 2027/28); council pages on pubs and live music relief (BCP, Somerset, Arun, South Oxfordshire); gov.uk Employment Rights Act timeline update (updated 5 November 2026, fetched 21 November 2026); council pages on charity rate relief (Guildford, North Northamptonshire, Woking, Southwark, Shropshire and others) and on the Budget rates changes (South Oxfordshire); Acas, CIPD, Irwin Mitchell, Trowers, CMS, Littler and Slaughter and May on the ERA timetable; law-firm notes on the right-to-work commencement; ACCA business rates (October 2026); Deloitte Taxscape; Simply Business and money.co.uk (earlier VAT deregistration check).

*General information only; not legal, tax or financial advice.*
