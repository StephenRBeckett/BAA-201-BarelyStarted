# BAA-201: BarelyStarted

A free UK web tool for anyone starting or buying a business. It asks what they're planning and
builds a personalised, step-by-step set-up manual. Made by Barely Artificial. General information
only; not legal, tax or financial advice.

**Status:** v0.6.0, built and tested locally, not yet deployed (v0.5.0 is live on Cloudflare).
New in v0.6.0: a quick start of 12 questions that makes a shorter essentials manual, with "Add
more detail" for the rest, and example manuals for five kinds of business. Since v0.5.0: a
printable manual with a cover, contents and index with page numbers, and every guide on its own page; answers that
save on the device, with "Save my plan" and "Load a plan"; and a privacy notice. Also a working,
tested questionnaire with plain answers on every decision, light and dark themes and the Barely
Artificial look. Not built yet:
lead capture, terms and conditions, and a solicitor's review of the legal
wording. See [the roadmap](docs/ROADMAP.md).

## What it does

- **Questionnaire:** asks about the business, covering all four UK nations. Every question allows
  "not sure", which adds guidance rather than leaving it out.
- **Three routes at each decision:** "I know what I want", "Help me decide" (24 decision tools
  that end in a recommendation), or "I want to learn first".
- **Personalised manual:** picks the relevant guides from 178 how-tos, puts them in the order
  they're needed (phases 0 to 7), and adds a master calendar and a list of dated figures to check.
- **Printable manual:** opens in a new tab as numbered A4 pages: a cover with the business name,
  contents and an A to Z index with page numbers, "Start here", "What you told us", every guide on
  a new page, a master checklist, a glossary, official contacts, the legal pages, how Barely
  Artificial can help, and pages for notes. Print it or save it as a PDF.
- **Saving:** answers save on the visitor's device as they go, so they can come back later. "Save
  my plan" downloads them as a file for another device or a business partner.
- **Light and dark themes:** follows the visitor's device, with a switch in the header.
- **Private by design:** answers are saved only on the visitor's device and never sent to us. No
  sign-in, no cookies, and the page loads nothing from other sites (fonts, logos and the page-layout
  library are built in). A privacy notice is linked from every page.

## Names

| Where | Name |
|---|---|
| Product | BarelyStarted (developed in Claude Chat as "Business Manual") |
| App ID | BAA-201 |
| GitHub repo | `StephenRBeckett/BAA-201-BarelyStarted` |
| Cloudflare Worker | `baa-201-barelystarted` |

## Folders

| Folder | What's in it |
|---|---|
| `src/` | The engine, interface, build script, tests and the data copies the build uses |
| `guides/` | The 178 how-to guides, named by guide number, e.g. `3.5.md` |
| `questionnaire/` | The spec and the source questionnaire and tool data |
| `docs/` | Roadmap, hosting guide, house standards, decision and legal notes, and the Claude Chat handover pack (`docs/handover/`) |
| `brand/` | Barely Artificial brand guide and logos |

## Getting started

See [the hosting guide](docs/HOSTING.md) for setup and deployment, and
[AGENTS.md](AGENTS.md) for the working rules. In short:

```powershell
npm install
npm run dev
```

## Known gaps in this repo

Still only in the Claude Project "Business Manual - How-To-Guide": the master scope document
(`claude/business-manual-structure.md`), the stage 5, consistency-pass and fact-check notes, and
the `prototype/` slice findings. Copy them in before treating this repo as the full record. The
Project's copy of `07-tools-d` is v0.4; this repo has the newer v0.5.
