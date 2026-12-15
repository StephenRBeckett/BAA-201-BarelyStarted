# BarelyStarted: Decisions

Product, technical and workflow decisions that matter later. Numbered in order; never reuse a
number. If a decision changes, add a new entry and mark the old one "Superseded by D-NNN".

D-001 to D-013 were agreed by Stephen in Claude Chat before the move to Claude Code. They are
copied from `docs/handover/07-decisions-log.md` and `docs/build-decisions-2026-11-25.md`. Where
the original date is not recorded, the entry is dated 2026-11-25, the date of the build decisions
note.

---

## D-001 — UK only, information only

- Date: 2026-11-25 (or earlier)
- Status: Accepted
- Decided by: Stephen
- Decision: Cover the UK only, all four nations, flagging regional differences. The app gives
  general information only, never legal, tax or financial advice.
- Why: Scope and liability. Rules differ by country and the app is not a regulated adviser.
- Consequences: Nation banners in the manual; layered disclaimers (D-011).
- References: `docs/handover/01-purpose-and-audience.md`

## D-002 — Free public tool for lead generation

- Date: 2026-11-25
- Status: Accepted
- Decided by: Stephen
- Decision: The tool and the manual are free and not gated. Its business purpose is lead generation
  for Barely Artificial: an About section, services, a free online meeting and free scoping
  estimates.
- Why: Builds trust and brings in work for Barely Artificial.
- Consequences: No payments. If the manual is ever charged for, hosting must change to include a
  server and database.
- References: `docs/build-decisions-2026-11-25.md`

## D-003 — Three routes at every decision

- Date: 2026-11-25 (or earlier)
- Status: Accepted
- Decided by: Stephen
- Decision: At every decision point the user can choose "I know what I want", "Help me decide"
  (a decision tool) or "I want to learn first".
- Why: Users range from those who know exactly what they want to complete beginners.
- Consequences: 24 decision tools whose results feed back into the answers.
- References: spec; `docs/handover/02-questionnaire-and-tools.md`

## D-004 — "Not sure" adds, never removes

- Date: 2026-11-25 (or earlier)
- Status: Accepted
- Decided by: Stephen
- Decision: A "not sure" answer adds every guide that could apply plus decision help. It never
  removes content.
- Why: Missing a requirement is worse than reading an extra guide.
- Consequences: Provisional manuals can be larger. Tests check this (scenario X10).
- References: spec; `AGENTS.md`

## D-005 — Manual in chronological order, phases 0 to 7

- Date: 2026-11-25 (or earlier)
- Status: Accepted
- Decided by: Stephen
- Decision: Order the manual by phase: 0 Decide and plan, 1 Name and brand, 2 Register and
  approvals, 3 Money and cover, 4 Build the business, 5 Customers, rules and systems, 6 Launch,
  7 Run and review.
- Why: People need the steps in the order they'll do them.
- References: `docs/handover/03-manual-assembly-and-format.md`

## D-006 — Guides are how-tos with a standard structure

- Date: 2026-11-25 (or earlier)
- Status: Accepted
- Decided by: Stephen
- Decision: Guides are numbered practical steps using the standard eight-part structure, and every
  figure carries an "as at [date]".
- References: `docs/guide-conventions.md`

## D-007 — Static web app, code on GitHub

- Date: 2026-11-25
- Status: Accepted; host chosen in D-015
- Decided by: Stephen
- Decision: A static web app with no server of its own, with the code in a GitHub repository.
- Why: Cheap, simple, and answers stay in the visitor's browser.
- Consequences: Lead capture needs a host that can receive forms (see D-015).
- References: `docs/build-decisions-2026-11-25.md`

## D-008 — Saving: browser auto-save plus a plan file

- Date: 2026-11-25
- Status: Built in v0.5.0 (details in D-025)
- Decided by: Stephen
- Decision: Auto-save in the visitor's browser, plus "Save my plan" (download) and "Load my plan"
  (upload). Accounts and cross-device sign-in come later, as a separate layer.
- Consequences: No server-held answers for now.
- References: `docs/build-decisions-2026-11-25.md`

## D-009 — Short first pass, then optional detail

- Date: 2026-11-25
- Status: Built in v0.6.0 (see D-026); one question per screen not built
- Decided by: Stephen
- Decision: A short first-pass questionnaire of about 10 to 12 core questions produces a
  provisional starter manual. Optional sections add detail. Progress shows a section stepper and
  "about N questions left".
- References: `docs/build-decisions-2026-11-25.md`

## D-010 — Manual format

- Date: 2026-11-25
- Status: Built in v0.5.0 (details in D-024; the A-Z index lists topics and guides, not every word)
- Decided by: Stephen
- Decision: Three layers (Start here; roadmap with tick-off checklists; full guides). Personalised
  cover kept in the browser only. Every how-to starts on a new page. Contents with page numbers and
  an A-Z index. Front and back matter as in `docs/handover/03-manual-assembly-and-format.md`.
- Consequences: Needs paged output; Paged.js to be tested first.
- References: `docs/manual-format-requirements-2026-11-25.md`

## D-011 — Tick box and layered disclaimers

- Date: 2026-11-25
- Status: Built in v0.5.0 (tick box and manual disclaimer; wording awaits a solicitor, #10)
- Decided by: Stephen
- Decision: A required tick box, "I understand this is general information only", before the
  manual is generated. Disclaimers on the questionnaire, the manual's first page and the footer:
  information only, not to be relied on, figures and rules subject to change, third-party data may
  change.
- References: `docs/legal-review-points-2026-11-25.md`

## D-012 — No cookies, no affiliate links

- Date: 2026-11-25
- Status: Accepted
- Decided by: Stephen
- Decision: No cookies (so no consent banner) and cookie-free analytics only. Open Government
  Licence attribution for government material. No affiliate links to financial products.
- Why: Privacy, simplicity, and avoiding FCA financial promotion issues.
- References: `docs/handover/09-brand-voice-legal.md`

## D-013 — Opt-in lead capture

- Date: 2026-11-25
- Status: Accepted, not built
- Decided by: Stephen
- Decision: Lead capture is optional: a scoping-estimate form that can attach an answers summary,
  and a booking embed. Sending anything to Barely Artificial is opt-in, with a privacy notice and a
  separate marketing opt-in.
- References: `docs/build-decisions-2026-11-25.md`

## D-014 — Product name BarelyStarted, app ID BAA-201

- Date: 2026-11-30
- Status: Built in v0.2.0
- Decided by: Stephen
- Decision: The app is called BarelyStarted (one word), app ID BAA-201. It was developed as
  "Business Manual".
- Consequences: Repo `BAA-201-BarelyStarted`, Worker `baa-201-barelystarted`.
- References: `docs/ROADMAP.md` issue #1

## D-015 — Host on one Cloudflare Worker; keep the existing build

- Date: 2026-12-03
- Status: Built in v0.1.0
- Decided by: Recommended by Claude on 2026-11-30; Stephen went ahead with it and approved the
  first publish on 2026-12-03
- Decision: Host the built page as one Cloudflare Worker with static assets. Keep the existing
  plain-JavaScript build rather than moving to the house-standard stack.
- Why: The house standards default to one Cloudflare Worker, and the same Worker can take an API
  later for lead capture (D-013). Cloudflare Pages and Netlify were the alternatives in the
  handover. Rewriting into React, Hono and D1 would be weeks of work for no gain while the app
  stores no data.
- Consequences: Recorded as differences in `AGENTS.md`. No type-check or lint.
- References: `docs/HOSTING.md`, `wrangler.jsonc`

## D-016 — Publishing is a separate step from pushing

- Date: 2026-12-03
- Status: Accepted
- Decided by: Recommended by Claude; Stephen went ahead with it on 2026-12-03
- Decision: Pushing to GitHub does not publish the site. Publishing is a separate
  `npm run deploy`, run only when Stephen asks. It runs every test first.
- Why: Stephen always knows when the live site changes, and a mistake can't go live just by
  saving code. The alternative, automatic publishing on every push, is quicker but riskier.
- Consequences: Reconsider when a staging environment exists.
- References: `docs/HOSTING.md`

## D-017 — Private repository

- Date: 2026-11-30
- Status: Accepted
- Decided by: Stephen
- Decision: The GitHub repository is private.
- Why: It holds the guides, the decision logic and the legal review notes. The live site is public
  either way.
- References: https://github.com/StephenRBeckett/BAA-201-BarelyStarted

## D-018 — BarelyStarted uses Barely Artificial's look

- Date: 2026-12-07
- Status: Built in v0.2.0
- Decided by: Stephen
- Decision: BarelyStarted uses the Barely Artificial brand: its palette, the Rajdhani and Share
  Tech Mono fonts, the supplied logo and the strapline. It does not get a separate identity.
- Why: The tool exists to bring people to Barely Artificial, the brand guide is ready, and the
  name already ties the two together. The alternative was a separate, friendlier identity with
  "by Barely Artificial" as a credit; it would mean inventing colours, fonts and a logo.
- Consequences: Follow the brand guide's rules: never Sky Cyan text on white (use Mid Blue), never
  redraw or recolour the logo, near-black backgrounds for digital only, banned words, at most one
  exclamation mark. The printed manual uses white backgrounds.
- References: `brand/Barely_Artificial_Brand_Style_Guide.pdf`, roadmap issue #7

## D-019 — Interface style: "Manual"

- Date: 2026-12-07
- Status: Built in v0.2.0
- Decided by: Stephen, from four mock-ups (A Dashboard, B Focus, C Manual, D Terminal)
- Decision: Use style C, "Manual": the question on the left and the manual's contents growing
  beside it as the visitor answers, with a welcome screen styled around a manual cover.
- Why: The manual is what people come for; watching it build shows why each question matters and
  makes the "not sure adds guides" rule visible. It also matches the finished manual layout
  (issue #5). Claude recommended it; on a phone the contents move below or behind the question.
- Consequences: Needs a live count of guides per phase while answering.
- References: `docs/design/redesign-options.html`, `docs/design/redesign-preview.html`, issue #7

## D-020 — Fonts and logos are built into the page

- Date: 2026-12-07
- Status: Built in v0.2.0
- Decided by: Stephen, on Claude's recommendation
- Decision: Embed the brand fonts and logos in the page at build time, from the
  `@fontsource/rajdhani` and `@fontsource/share-tech-mono` packages (SIL Open Font License 1.1).
  The page loads nothing from other sites.
- Why: Loading fonts from Google would tell Google about every visitor, which sits badly with the
  no-cookies, privacy-first position (D-012) and would need a line in the privacy notice. The
  alternative was a link to Google Fonts: simpler, and about 160 KB lighter.
- Consequences: The page is about 160 KB larger. `npm install` is needed before building.
- References: `src/build.js`, `docs/HOSTING.md`

## D-021 — v0.2.0 scope, and choices Claude made while building it

- Date: 2026-12-07
- Status: Built in v0.2.0
- Decided by: Stephen agreed the scope and items 1 to 3. Items 4 to 6 are Claude's implementation
  choices, not reviewed by the owner.
- Decision:
  1. v0.2.0 is the redesign, the rename and the version display only. One question per screen, the
     short first pass, saving, lead capture, the print layout and the legal pages stay in the
     backlog.
  2. The developer tabs are hidden unless `?dev` is in the address.
  3. The theme follows the device, with a switch in the header.
  4. The theme choice is not stored, so the app still stores nothing in the browser.
  5. In the light theme, links and buttons use Deep Navy, not Mid Blue (see roadmap issue #14).
  6. The third figure on the manual screen is the number of "help me decide" tools. A count of
     "guides with dated figures" was dropped because every guide has them.
- References: roadmap v0.2.0 entry

## D-022 — Decision tools shown one at a time, in two steps

- Date: 2026-12-07
- Status: Step one built in v0.3.0; step two in the backlog (#17)
- Decided by: Stephen, on Claude's recommendation. The details in "Consequences" are Claude's
  implementation choices, not reviewed by the owner.
- Decision: Show the decision tools one at a time, land on the result, give every decision Next,
  Skip, Change and Close buttons, and fold the working away. Build this shared frame first as
  v0.3.0; write a plain-sentence headline for each tool's result afterwards, tool by tool.
- Why: Stephen found the section confusing: the result appeared under the questions, there was no
  obvious way on, and the result showed scores and rule codes. The frame fixes most of that for
  all 24 tools at once. The headlines need wording agreed for each tool, so they come second.
- Consequences: "Skipped" is remembered only until the visitor starts again and has no effect on
  the manual. Rows with nothing in them are hidden in the standard result layout. These result
  keys count as working and are folded away: rule, rules, rules applied, knockouts, stops,
  add ons, scores, ranked, caps applied.
- References: roadmap v0.3.0 entry and #17; `src/main-ui.js` (toolsFlowHtml), `src/template.html`
  (result views)

## D-023 — Result wording for the decision tools

- Date: 2026-12-07
- Status: Built in v0.4.0; wording approved by Stephen on 2026-12-07
- Decided by: Stephen asked for step two of #17. The wording below is Claude's; Stephen approved it
  on 2026-12-07 from a table of example answers.
- Decision: Every result leads with one plain line. Headline words are taken from the tool data
  where it has them. Claude wrote these linking phrases: "The plan you need"; "Ask to review
  it"; "Add these sections to your plan"; "Keep watch on your turnover"; "N licences or
  registrations you almost certainly need"; "N legal duties apply to you"; "The funding to look
  at first", "Then consider", "Also worth a look", "Ruled out by your answers", "Less likely to
  suit you"; "You must have: …", "No insurance is required by law for what you told us", "Very
  likely to need", "Worth considering", "Not needed yet"; "This name can't be used as it
  stands", "What rules it out", "Not yet checked"; "Your website", "Business email", "Also do
  this"; "N to set up now, N soon"; "You're ready to launch", "Ready, with warnings to deal
  with", "Not yet: clear your blockers first", "Sort these out before you launch"; "The kind of
  help that fits", "Can you afford it now?"; "N sets of sector rules apply to you", "What you
  need in place"; "The agreement you need", "It should also cover"; "How to handle customs",
  "What applies to you"; "Running it from home", "What to sort out", "Signs it's time to move
  out"; "The route that fits best", "Also consider", "How to structure the purchase"; "The form
  that fits", "What comes with it"; "Start with these N"; "N things you must have".
- Why: the tools' results were shown as tables of internal field names. The engine's answers are
  unchanged, so this is presentation only and the worked examples still pass.
- Consequences: "required by law" is used for the insurance tool's "required" list (employers'
  liability and motor in the data). If a tool gains a new kind of result, its view needs
  updating or it falls back to the old table.
- References: roadmap v0.4.0 entry and #17; `VIEWS` in `src/template.html`

## D-024 — How the printable manual is made

- Date: 2026-12-10
- Status: Built in v0.5.0
- Decided by: Stephen (to build #5 and #19 with Paged.js, after the #4 test); the details are
  Claude's implementation choices, not reviewed by the owner.
- Decision: the printable manual opens in a new tab, where Paged.js 0.4.3 lays it out as numbered
  A4 pages. The library is built into the page (no outside requests). BarelyStarted fills in the
  page numbers itself once layout is finished, holding space for each one ("888", hidden) so
  nothing moves; Paged.js's own `target-counter` is not used. Author-facing parts of each guide
  ("Figures to verify", worked examples for testing, the repeated one-line disclaimer) are left
  out of the printed copy; the figures notes are gathered at the back. A checkpoint with no text
  of its own is listed on its phase page but gets no page. Cover details are three optional
  questions in section J. The D-011 tick box is required before making the manual or reading it
  on screen.
- Why: browser print can't number a contents list. `target-counter` re-checks every earlier page
  for each reference and took 134 seconds on the café manual (405 pages) against 27 seconds this
  way. A new tab keeps the pages and print styles apart from the app.
- Consequences: a manual of more than 999 pages could have a page number slightly wider than its
  space (the largest manual is under that). If a pop-up blocker stops the new tab, the app shows
  a link to open it instead.
- References: roadmap v0.5.0 and #4, #5, #19; `src/book.js`; D-010, D-011

## D-025 — Saving: where, for how long, and the developer view

- Date: 2026-12-10
- Status: Built in v0.5.0
- Decided by: Stephen (the saving design, 2026-12-07, D-008); Claude chose the details below
  (implementation choices, not reviewed by the owner).
- Decision: answers, cover details and the current section are kept in the browser's
  `localStorage` under one key on the device. They stay until "Start again" or the browser's data
  is cleared; there is no expiry. "Save my plan" downloads the same data as a JSON file; "Load a
  plan" accepts only a file marked as a BarelyStarted plan, keeps only the expected parts, and
  asks before replacing existing answers. The developer view (`?dev`) never saves or offers a
  saved plan. Calculator numbers and the theme choice are not saved.
- Why: D-008 asked for device saving plus a plan file, and no server. An expiry date would delete
  plans people mean to come back to; the privacy notice tells people how to clear it.
- Consequences: the "nothing stored" promise is replaced with "saved only on this device and never
  sent to us". Anyone using the same browser can see a saved plan; the privacy notice says so.
- References: roadmap v0.5.0 and #6; D-008; `src/main-ui.js` (saving section)

## D-026 — Quick start makes an "essentials" manual

- Date: 2026-12-15
- Status: Built in v0.6.0
- Decided by: Stephen (the quick start, its 12 questions, "Add more detail", the five example
  manuals and their design, all accepted on 2026-12-15; the essentials manual chosen on
  2026-12-15). Claude chose the details below (implementation choices, not reviewed by the owner).
- Decision: the welcome screen offers "Quick start" (12 questions) or "Full manual". A quick start
  makes an essentials manual: every guide its answers call for, each cut to title, when to do it,
  figures date, the list of step headings and the checklist (overviews and decision guides, which
  have no numbered steps, keep their first section). Questions not asked add nothing; "not sure"
  still adds guides. The essentials manual says what it is on its cover, "Start here" and the
  manual screen, lists the sections not asked about, and names four legal duties to check anyway
  (ICO fee, VAT registration, vehicle insurance for business use, EORI). "Add more detail" switches
  to the full questionnaire and keeps every answer. Saved plans record which version is in use.
  The master checklist is left out of the essentials manual, because each short guide already ends
  with its checklist.
- Why: Claude tested the 12 questions on the example businesses first. Their answers call for
  almost every guide, so fewer questions alone gave the same 400-page manual. Cutting each guide
  to its steps and checklist makes it about a quarter of the length (café: 100 pages, not 405).
  The alternative, full guides with fewer questions, didn't make the manual shorter.
- Consequences: an essentials manual leaves out costs, common mistakes and official links, and
  any guide tied to a question not asked (for example data protection, VAT detail, stock and
  imports). The legal-duty list is Claude's wording and goes to the solicitor (#10).
- References: roadmap v0.6.0, #6 and #20; D-009; `src/main-ui.js` (quick start and samples),
  `src/book.js` (`essentials`, `sampleDoc`)
