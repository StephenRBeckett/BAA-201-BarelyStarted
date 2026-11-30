# Manual format requirements (25 November 2026)

Owner requirements for the final manual, added after the build-decisions note (`claude/build-decisions-2026-11-25.md`). Status updated later the same day after the owner answered the three open questions.

## Owner requirements
1. Cover with Barely Artificial branding and the user's own name and business name, so each manual is personalised.
2. Page numbers throughout.
3. Intro page; "who we are" and "what we do" pages (owner to supply the wording later).
4. An index so sections are easy to find.
5. Terms and conditions page, copyright information and a cookie notice if needed.
6. Very clear statements that: the information cannot be relied on and is for information only; information and figures are subject to change; the data relates to third parties and is subject to change.
7. Divided into logical categories; each new topic or area starts on a fresh page.

## Confirmed by the owner (25 November 2026)
- **Every how-to starts on a new page.**
- **Tick box before the manual is generated** ("I understand this is general information only").
- **Legal review:** Claude flags the points for a solicitor; see `claude/legal-review-points-2026-11-25.md`.

## Proposed running order (not yet confirmed)
**Front matter:** cover (personalised, with the date generated) -> "Important: read this first" notice -> contents -> how to use this manual -> your business at a glance (summary of the user's answers and decisions) -> who we are and what we do.
**Body:** parts by phase (0 to 7 in the spec), each part opening on a new page with its hub text; each how-to file starts on a new page.
**Back matter:** master calendar; figures to check; useful links and regulators; A-Z index; terms and conditions; copyright and licence acknowledgements; privacy and cookies; how Barely Artificial can help.

## Proposed decisions (not yet confirmed)
- Optional cover fields at the start of the questionnaire (name, business name). Kept in the browser unless the user chooses to share them.
- Disclaimer in layers: the cover, the "read this first" page, a one-line footer on every page, and the existing closing line on each guide. Each guide and the whole manual show an "as at" date.
- Contents with page numbers plus an A-Z subject index built from a keyword list added to each guide.
- Acknowledge GOV.UK and other public-sector sources under the Open Government Licence where their information is used; check each source's licence terms.
- Cookie position: no cookies; saving in the browser is described in the privacy and cookie notice.
- Legal wording drafted by Claude as a starting point and reviewed by a solicitor before launch.

## Technical risk to test first
Page numbers on every page and contents entries with page numbers are not reliable with a plain browser print. Plan: test a paged-media library (such as Paged.js) on a full-size manual in the browser before committing. With every how-to on a new page, expect a manual of about 300 pages or more at full detail (about 100 how-to files at 3 to 4 pages each); offer download by part as well as the whole.

## Open items
- Owner to supply "who we are" and "what we do" wording; SVG logos; services copy.
- Whether the owner has a solicitor for the legal review.

*General information only; not legal, tax or financial advice.*
