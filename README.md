# BAA-201: BarelyStarted

A free UK web tool for anyone starting or buying a business. It asks what they're planning and
builds a personalised, step-by-step set-up manual. Made by Barely Artificial. General information
only; not legal, tax or financial advice.

**Status:** v0.4.0. Every decision now gives a plain answer first. Decision tools now come one at a time, with the result first. A working, tested app with the Barely Artificial look, light and dark themes,
a welcome screen and the manual's contents building beside the questions. v0.4.0 is live on Cloudflare (deployed
2026-12-07). Not built yet: the finished
manual layout, the short first pass, saving and loading, lead capture and the legal pages. See
[the roadmap](docs/ROADMAP.md).

## What it does

- **Questionnaire:** asks about the business, covering all four UK nations. Every question allows
  "not sure", which adds guidance rather than leaving it out.
- **Three routes at each decision:** "I know what I want", "Help me decide" (24 decision tools
  that end in a recommendation), or "I want to learn first".
- **Personalised manual:** picks the relevant guides from 178 how-tos, puts them in the order
  they're needed (phases 0 to 7), and adds a master calendar and a list of dated figures to check.
  It prints to PDF from the browser.
- **Light and dark themes:** follows the visitor's device, with a switch in the header.
- **Private by design:** answers stay in the visitor's browser. No sign-in, no cookies, and the page loads
  nothing from other sites (fonts and logos are built in).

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
