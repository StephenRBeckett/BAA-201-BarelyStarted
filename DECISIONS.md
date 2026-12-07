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
- Status: Accepted, not built
- Decided by: Stephen
- Decision: Auto-save in the visitor's browser, plus "Save my plan" (download) and "Load my plan"
  (upload). Accounts and cross-device sign-in come later, as a separate layer.
- Consequences: No server-held answers for now.
- References: `docs/build-decisions-2026-11-25.md`

## D-009 — Short first pass, then optional detail

- Date: 2026-11-25
- Status: Accepted, not built
- Decided by: Stephen
- Decision: A short first-pass questionnaire of about 10 to 12 core questions produces a
  provisional starter manual. Optional sections add detail. Progress shows a section stepper and
  "about N questions left".
- References: `docs/build-decisions-2026-11-25.md`

## D-010 — Manual format

- Date: 2026-11-25
- Status: Accepted, not built
- Decided by: Stephen
- Decision: Three layers (Start here; roadmap with tick-off checklists; full guides). Personalised
  cover kept in the browser only. Every how-to starts on a new page. Contents with page numbers and
  an A-Z index. Front and back matter as in `docs/handover/03-manual-assembly-and-format.md`.
- Consequences: Needs paged output; Paged.js to be tested first.
- References: `docs/manual-format-requirements-2026-11-25.md`

## D-011 — Tick box and layered disclaimers

- Date: 2026-11-25
- Status: Accepted, not built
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
- Status: Accepted; renaming the app's screens is roadmap issue #1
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
