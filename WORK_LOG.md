# BarelyStarted: Work log

One entry per working session, newest at the end. Earlier work in Claude Chat is summarised in
`docs/handover/`.

## 2026-11-30 — Claude Code (Opus 5.5): handover, repo set-up and first push

- Request: Take over the app from Claude Chat, review the house standards, and get it onto GitHub.
- Changes and why: Reviewed the house standards against the handover pack and listed nine gaps
  with recommendations. Copied the Claude Chat export into `BarelyStarted/`. Replaced `.gitignore`
  with the house-standard list. Started `docs/ROADMAP.md` with issue #1 (rename). Product name
  confirmed as BarelyStarted (D-014).
- Checks: build passes; 174/174 tool examples, 20/20 scenarios, 4,000 fuzz runs with 0 bad.
- Git and deployment: commit `07600f3` pushed to the private repo `BAA-201-BarelyStarted`
  (D-017). Not deployed.
- Next: Cloudflare set-up.

## 2026-12-03 — Claude Code (Opus 5.5): first deploy and project documents (v0.1.0)

- Request: Publish to Cloudflare, then add the house-standard project documents.
- Changes and why: Added `package.json`, `wrangler.jsonc`, `.claude/launch.json` and Wrangler
  4.170. Published the unchanged prototype to prove the route (D-015, D-016). Added the brand guide
  PDF, `docs/HOSTING.md`, the v0.1.0 roadmap entry, `AGENTS.md`, `CLAUDE.md`,
  `docs/HOUSE_STANDARDS.md` (unchanged copy), the Claude Chat handover pack in `docs/handover/`, a
  README in the standard layout, this log and `DECISIONS.md`.
- Checks: all tests pass. Local site runs; the café example builds 86 guide pages locally and live.
  The live file matches the local build. Not checked: printing to PDF, phones, accessibility,
  other browsers.
- Git and deployment: v0.1.0 in commit `ade4e1c`, pushed. Deployed to production at
  https://baa-201-barelystarted.baa-201-barelystarted.workers.dev. The project documents were
  committed and pushed separately on 2026-12-07 ("Add house-standard project documents"); they
  don't change the app, so there is no new version and nothing to deploy.
- Next: decide whether BarelyStarted uses Barely Artificial's look or its own, then the redesign.
  Consider tidying the workers.dev subdomain.
