# 03. Manual assembly and required format

Sources: spec sections on assembly; `docs/manual-format-requirements-2026-11-25.md` (agreed requirements); `docs/build-decisions-2026-11-25.md`.

## Assembly algorithm (built and tested)

- Include a guide file if `set.when && file.i`, **or** a variable it depends on is "unsure", **or** a stored tool result switches it on.
- Sort by **phase** 0 to 7, then set order, then file number.
- Hub pages open each section.
- Nation banners appear when the answers imply a non-England nation.
- Structure-variant sections appear only for the chosen structure (ten guides).
- A **master calendar** is built from Guide 14.4.
- A **"Figures to check"** appendix lists dated figures.
- Print to PDF works from the browser today.
- Manual size in tests: 67 to 137 files (median 102). Expect about 300 pages at full detail.

## Phases

0 Decide and plan; 1 Name and brand; 2 Register and approvals; 3 Money and cover; 4 Build the business; 5 Customers, rules and systems; 6 Launch; 7 Run and review.

## Required finished-manual format (agreed, NOT yet built)

**Three layers:** (1) Start here, (2) a roadmap with tick-off checklists, (3) the full guides.

**Front matter:** personalised cover (user's name and business name, kept in the browser only, branded), "Read this first" (disclaimer), contents with page numbers, how to use this manual, "business at a glance" summary, who we are.

**Body:** divided into logical categories; every top-level topic and **every how-to starts on a new page**; page numbered throughout.

**Back matter:** master calendar, figures to check, useful links, A-Z index, terms and conditions, copyright and Open Government Licence attribution, privacy and cookies notice, how we can help (services, free meeting, scoping estimate).

**Disclaimers (layered):** a clear statement that the information cannot be relied on, is information only, that figures and rules are subject to change, and that data relates to third parties and may change. Layers: on the questionnaire, a **tick box "I understand this is general information only" required before generating**, on the manual's first page, and in the footer.

## Technical risk: paged output

Browser print cannot reliably produce page numbers inside a contents list or an index. Plan: **test Paged.js** (about 503 KB raw, 97 KB gzip, lazy-loaded only when generating) on a full-size manual (about 300 pages) for: page numbers, contents with page references, A-Z index page references, new page per how-to, running headers/footers, print-to-PDF speed and memory. Fallbacks if it fails: server-side PDF (changes hosting), or contents without page numbers (links only). This is the **recommended first technical task** (see `08`).
