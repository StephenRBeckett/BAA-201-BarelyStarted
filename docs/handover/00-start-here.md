# 00. Start here

Handover pack written 30 November 2026 for continuing the Business Manual project in Claude Code. It was previously built in claude.ai chats and a Claude Project ("Business Manual - How-To-Guide").

## One-paragraph summary

A free, UK-only web tool. A visitor answers a questionnaire about the business they want to start. The app works out which of 24 sets of how-to guides apply, assembles them into a personalised manual in chronological order, and lets them print or save it as a PDF. Behind it sit 178 guide files, about 24 "help me decide" tools, and a JSON-driven rules engine. The prototype engine, data, guides and tests all work. What is not built yet: the finished manual layout (cover, contents with page numbers, index, legal pages), the branded look, saving/loading, lead capture, hosting and the legal review.

## Reading order

| File | Read it for |
|---|---|
| `01-purpose-and-audience.md` | Why the app exists, who uses it, business model, scope limits |
| `02-questionnaire-and-tools.md` | How the questionnaire, three routes, decision tools and structure flow work |
| `03-manual-assembly-and-format.md` | How the manual is assembled, and what the finished manual must look like |
| `04-architecture-and-repo.md` | Code layout, build, tests, data file map, versions |
| `05-guides-content.md` | The 24 guide sets, conventions, content status |
| `06-status-and-progress.md` | What is done, measured, tested; what is not |
| `07-decisions-log.md` | Decisions already agreed (do not reopen without asking) |
| `08-open-items-and-next-steps.md` | Prioritised work list, blockers, questions for the owner |
| `09-brand-voice-legal.md` | Brand, tone, banned words, legal and disclaimer requirements |

## Authoritative sources, in order

1. `questionnaire/00-questionnaire-spec.md` (design spec, v0.3)
2. `questionnaire/07-tools-00-schema.md` (decision tool schema)
3. `docs/*.md` (dated decision, format and legal notes)
4. The code and its tests
5. The Claude Project docs (still hold some notes not yet in the repo)

If a handover file and the spec disagree, the spec wins; tell the owner.

## Working with the owner

Stephen runs Barely Artificial (self-employed, DIY website builder). He is not a developer; explain choices plainly, give him things he can run or open, and keep him informed in short, direct messages. UK English throughout.
