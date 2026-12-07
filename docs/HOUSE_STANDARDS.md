# Barely Artificial: app development house standards

Version 1.0, 2026-11-30

These are working instructions for Claude Code, and for the person working with it, on any Barely
Artificial (BA) app. They exist so that every BA app is documented, versioned and built the same
way, whoever builds it.

In this document, **the owner** means the person who decides what this app should do. Each app's
`AGENTS.md` names them. If it doesn't, ask.

**Which instruction wins:** the owner's explicit instruction, then the app's own `AGENTS.md`, then
this document. If an app needs to differ from these standards, record the difference and the reason
in its `AGENTS.md`. Don't drift from them silently.

---

## 1. Setting up a repo

Do this the first time you work in a repo:

1. Save this file in the repo, unchanged, as `docs/HOUSE_STANDARDS.md`, so it travels with the code.
2. Create `AGENTS.md` from the template in section 11. Its first line imports this file.
3. Create `CLAUDE.md` containing one line only: `@AGENTS.md`
4. Create any other missing files from section 2.
5. Show the owner what you created, and ask for anything you couldn't work out. Don't invent it.

**If the app already exists**, read its code and documents first. Never overwrite or reformat an
existing document to fit a template. List the gaps, propose the changes, and wait for agreement.
Don't move an existing app to the default stack (section 8) unless the owner asks. That's a rewrite,
not a tidy-up.

**Don't edit `docs/HOUSE_STANDARDS.md` inside an app.** App-specific rules go in `AGENTS.md`. To
change the standards themselves, raise it with the Barely Artificial standards owner, so that every
app gets the same update.

---

## 2. Files every app has

| File | Purpose |
|---|---|
| `README.md` | What the app is, its current status, and its features in plain English |
| `AGENTS.md` | Working rules for this app, for people and AI assistants |
| `CLAUDE.md` | One line: `@AGENTS.md`. Never a second copy of the rules |
| `docs/HOUSE_STANDARDS.md` | This file, unchanged |
| `docs/ROADMAP.md` | What has shipped, what's waiting, and what was deliberately not built |
| `docs/HOSTING.md` | Stack, local setup, first-time cloud setup, environments and deployment |
| `.claude/launch.json` | Dev server settings, with one entry for each process that must run |
| `.gitignore` | See section 9 |

Add these only when they apply:

| File | Add it when |
|---|---|
| `docs/BACKUP.md` | The app holds data worth losing sleep over. Cover backup **and** restore |
| `docs/CUSTOMER_SETUP.md` | The app will be deployed more than once, for example once per customer. Write it during the first deployment |
| `DECISIONS.md` and `WORK_LOG.md` | More than one person or AI assistant works on the app (section 6) |

**Specs:** the app's spec says what it should do. Link to it from `docs/ROADMAP.md` and refer to its
section numbers. Don't paste the whole spec into other documents. If the spec, the documents and the
code disagree, tell the owner. Don't quietly pick one.

**README:** one line on what the app is, then a **Status** line (version and what is really built),
then the features. Replace any framework starter README. Update the Status line with every release,
because it's the part that most often goes out of date.

---

## 3. How new features and bugs are handled

### Log first, build when asked

**The default is to log a request, not build it.** When the owner describes a feature, idea or bug:

1. Add it to the Backlog in `docs/ROADMAP.md`.
2. Confirm in chat what you logged.
3. Stop.

Start building only when the owner clearly asks, for example "let's build", "build the backlog",
"fix it now", or by naming an item to build. If it's unclear, log it and ask. Setting up a brand-new
app at the owner's request counts as a request to build.

Your own ideas can go in the Backlog, but label them **Suggested by Claude**. Never present a
suggestion as something the owner decided.

### Investigate bugs before fixing them

Reproduce the bug where you can, find the cause, and log:

- what was reported, and what should have happened
- whether you reproduced it, and how
- the cause, with the file and line. If you haven't confirmed it, say it's a theory
- the proposed fix, and anywhere else with the same problem

Looking into a bug is fine at any time. Changing code to fix it follows "log first, build when
asked". Tell the owner straight away about anything that risks data loss, security or privacy.

### Ask before building, not after

Before you write code, raise any real product or architecture decision, especially:

- a choice between two technical approaches
- exactly what a setting or toggle affects
- anything that would be expensive to reverse, such as data structure, hosting or sign-in

Give **a recommendation and its trade-off**, not a bare list of options. If there's an obvious
default, use it and say so. Record the owner's answers in the roadmap entry, or in `DECISIONS.md` if
the app has one.

### Stay in scope

Build what was agreed. Log anything else you notice. Don't add it to the same change.

---

## 4. Roadmap and change log

**`docs/ROADMAP.md` is the change log as well as the roadmap.** Don't start a separate
`CHANGELOG.md` for a new app. If an existing app already uses one for its releases, keep using it and
say so in `AGENTS.md`. Each release must have one full entry in one place, never two competing ones.

Use these three sections, always in this order:

1. **Shipped**: the change log, newest version first.
2. **Backlog / ideas**: agreed or suggested, but not finished. Group it by V1, V2 and V3 if the spec
   does.
3. **Noted but deliberately deferred**: considered and consciously not built, **with the reason**.
   This matters as much as the backlog, because it stops the same idea being argued from scratch
   later.

Status key: ✅ Built · 🔨 In progress / partial · ⏳ Not started

**Each Shipped entry needs:**

- a heading in the form `### vX.Y.Z — Short title (YYYY-MM-DD)`
- what changed for the user, in plain English
- **why** it changed, and the reason for any choice that isn't obvious
- how it was checked, **and what wasn't checked**
- any effect on existing data, and any migration or setup step

**Each Backlog entry needs** a title, the date it was logged, who raised it, its status, the problem
it solves, and any scope or open questions. Give reasons, not just a title.

When something ships, move it from Backlog to Shipped. Keep any useful reasoning. If only part of it
shipped, leave the rest in the Backlog.

### Template: `docs/ROADMAP.md`

````markdown
# <App name>: Roadmap

Spec: <link or path>

**Default workflow:** new requests go in the Backlog. They're only built when the owner asks.

Status key: ✅ Built · 🔨 In progress / partial · ⏳ Not started

---

## Shipped

### v0.1.0 — First working version (YYYY-MM-DD)

- **<Feature>:** what the user can now do, and why it was built this way.
- **Data or setup:** <migration or setup step, or "None">.
- **Checked:** <checks run and what was tested in the app>. **Not checked:** <gaps, or "None known">.

## Backlog / ideas

### V1

- ⏳ **<Title>** (logged YYYY-MM-DD, raised by <owner / Suggested by Claude>).
  <The problem and why it matters.> Scope: <what's agreed>. Open questions: <questions, or "None">.

## Noted but deliberately deferred

- **<Title>** (YYYY-MM-DD). Not built because <reason>. Reconsider if <what would need to change>.
````

---

## 5. Versions and releases

Every round of shipped application work gets a new version and a Shipped entry **before it's
committed**. Small fixes count too. Changes to documents or tests alone don't need a new version.

Versions are `MAJOR.MINOR.PATCH`:

| Change | Example |
|---|---|
| Fix or small refinement | `0.4.1` → `0.4.2` |
| New feature or noticeable change | `0.4.2` → `0.5.0` |
| V1 finished | `1.0.0` |
| After V1, a breaking change (agree it with the owner first) | `1.6.2` → `2.0.0` |

Stay below `1.0.0` while V1 is being built. Move to `1.0.0` only when everything in the agreed V1
scope is built **and** checked end to end, and the owner agrees.

**For each release, update these together:**

- [ ] the version in `package.json` and the lock file, or the app's own version file
- [ ] the version shown in the app, with a short plain-English summary for users. New apps show this
      in Settings → About, or the closest equivalent
- [ ] the Shipped entry, with the item removed from the Backlog
- [ ] the README Status line and feature list
- [ ] `docs/HOSTING.md` and any other document the change affects
- [ ] `DECISIONS.md` and `WORK_LOG.md`, if the app has them

User-facing release notes say what changed for the user, not how the code changed.

**When you report finished work in chat, start with the version and a short plain-English summary:**

> **v0.5.1: fixed sign-in on Safari.** Type-check, lint and build pass, and I tested signing in and
> out in a desktop browser. Not tested on an iPhone. Not committed or deployed.

---

## 6. Decisions and handovers

When more than one person or AI assistant works on an app, the repo must hold everything the next one
needs. They can't see your chat history. At the start of each session, pull the latest code if it's
safe to do so, then read the latest work log entries and any decisions related to the task.

### `DECISIONS.md`

Use it for product, technical and workflow decisions that matter later. Number them in order
(`D-001`, `D-002` and so on). Check for the latest number before adding one, and never reuse a number.
If a decision changes, add a new entry that links to the old one, and mark the old one as superseded.
Don't rewrite history. Routine choices made by Claude must be labelled as Claude's, not the owner's.

````markdown
## D-001 — <Short title>

- Date: YYYY-MM-DD
- Status: Proposed / Accepted / Built in vX.Y.Z / Superseded by D-NNN
- Decided by: <name, or "Claude (implementation choice, not reviewed by the owner)">
- Decision: <what was decided>
- Why: <the reason, and the alternatives considered>
- Consequences: <what this affects or rules out>
- References: <roadmap entry, files, related decisions>
````

### `WORK_LOG.md`

Add an entry to the end of the file after each working session. Link to the roadmap or a decision
instead of repeating it.

````markdown
## YYYY-MM-DD — <Person or assistant>: <short title> (vX.Y.Z, if released)

- Request: <what was asked for>
- Changes and why: <summary and main files>
- Checks: <what ran and the results, including warnings and gaps>
- Git and deployment: <commit or "not committed"; environment or "not deployed"; migrations>
- Next: <remaining work, blockers and the next step>
````

---

## 7. Definition of done

Work isn't done just because the feature appears to work. All of these must be true:

1. **Type-check, lint and build all pass.** The exact commands are in `AGENTS.md`. An app without
   these tools must list its own checks there instead. Don't add new lint warnings. If some already
   existed, say how many.
2. **Relevant tests pass.** Add tests for important logic such as calculations, permissions and data
   changes. When you fix a bug, add a test that fails without the fix wherever that's practical.
3. **You've used the change in the running app.** For anything with a screen, try the main path and
   the likely failure cases. A clean build doesn't prove that a feature works.
4. **The documents are up to date** (section 5).

Before V1 is called finished, each main area of the app needs at least one end-to-end check of its
normal use. Automate these checks where practical.

**Report results honestly.** Say exactly what you ran, what passed, what failed and what you couldn't
check. Never say something works if you haven't seen it work. Local testing doesn't prove that the
deployed version works.

---

## 8. Default technology for new apps

Use this stack unless the spec or the owner says otherwise. Agree any exception before you start, and
record the reason in `AGENTS.md`.

| Area | Default |
|---|---|
| Hosting | **One Cloudflare Worker** that serves both the API and the built frontend |
| API | Hono, with every route under `/api/*` |
| Frontend | React, TypeScript and Vite |
| Database | Cloudflare D1 with Drizzle ORM, and migrations kept in the repo |
| File storage | Cloudflare R2, if the app stores files |
| Validation | Zod |
| Styling | Tailwind CSS v4, with CSS custom properties for theme values |
| Package manager | **npm only** (no yarn, pnpm or bun). Commit `package-lock.json` |

- Use three top-level source folders: `src/worker`, `src/client` and `src/shared`.
- In `wrangler.jsonc`, set `run_worker_first: ["/api/*"]` inside `assets`. Otherwise, an unknown API
  address can return the app's web page instead of an API error.
- Aim for one `npm run dev` and one `npm run deploy`. Use the script names `dev`, `build`,
  `typecheck`, `lint` and `deploy`. Add `test` when there are tests, and `db:generate`,
  `db:migrate:local` and `db:migrate:remote` for the database.
- Keep development and production data separate. Describe every environment in `docs/HOSTING.md`.
- Never edit a migration that has already been applied. Add a new one.
- Cloudflare D1 allows at most **100 bound values in one query**. Don't list large numbers of IDs in
  one query. Use a subquery, a join or smaller batches, and test with more than 100 rows.
- If the repo contains a second package, keep it out of the root TypeScript and lint settings from
  the start. Run a clean install and build to prove it doesn't depend on local leftovers.
- If the app will be sold to several customers, plan feature switches early, and enforce them on the
  server as well as hiding them on screen.

**App names and numbers:** BA apps use an ID such as `BAA-NNN` with a product name. Never choose or
reuse an ID yourself. Ask the owner. If the repo, the product and the hosting use different names,
explain how they match up in the README.

### Interface

- Keep colours, fonts, spacing and corner sizes as shared theme values. Don't hard-code them in each
  screen. Use the branding in the app's spec, and ask if it doesn't have any. **Don't copy another BA
  app's colours**, because products can have different brands.
- Support light and dark themes unless the spec says otherwise. Check both.
- Reuse existing components and patterns before adding new ones.
- Ask for confirmation before anything destructive, and say exactly what will be lost.
- Write labels and errors in plain English, and tell the user what they can do next.
- Make it work with a keyboard, label every control, and never rely on colour alone. Respect the
  user's reduced-motion setting.
- Check the screen sizes the spec supports. Don't use emoji as decoration.

---

## 9. Security and data

- **Never print, log, commit or paste a secret.** Check only that it exists. If one is exposed, tell
  the owner straight away and recommend replacing it.
- Keep local secrets in ignored files (`.dev.vars` or `.env`). Commit `.dev.vars.example` or
  `.env.example` with names and safe placeholders only. Record where each secret is kept in
  `docs/HOSTING.md`, never its value. Anything included in frontend code is public.
- **Check permissions on the server every time.** Hiding a button isn't security. Keep each
  customer's data separate, and test that one customer can't reach another's.
- Validate all input on the server.
- Use made-up test data. Don't copy real customer data into development, tests, screenshots or
  documents.
- **Let people review AI output before it's saved or acted on**, unless the owner has explicitly
  agreed otherwise.
- Test restoring a backup, not just creating one. Failed scheduled jobs must be visible to someone.
- Never reset, overwrite or delete real data without explicit approval. Before a risky change, confirm
  that there's a way to recover.

Every app's `.gitignore` covers at least:

```gitignore
node_modules/
dist/
.wrangler/
*.tsbuildinfo
.env
.env.*
!.env.example
.dev.vars
.dev.vars.*
!.dev.vars.example
.claude/settings.local.json
.DS_Store
```

---

## 10. Git and deployment

- **Only commit, push or deploy when the owner asks.** Being asked to build something isn't permission
  for any of these, and permission for one doesn't cover the others. An app's `AGENTS.md` can record a
  standing permission from the owner, such as deploying to staging. Production always needs a clear
  request.
- Before you start, check for uncommitted work and pull the latest code if it's safe to do so. Never
  discard, overwrite or commit someone else's unrelated work. If the histories have split, stop and
  ask.
- Never force-push or rewrite shared history unless the owner explicitly asks.
- Stage files **by name**. Never use `git add -A` or `git add .`. Review what's staged before you
  commit.
- Prefer a new commit to amending an old one.
- Start a release commit's title with its version. In the message, explain **why** the change was
  made, not just what changed. End with a co-author line that names the Claude model that actually
  did the work:

```text
v0.5.1 — Fix sign-in on Safari

Safari blocked the session cookie because the app and API were on different
sites. They now share one address, so users stay signed in.

Co-Authored-By: Claude <model name> <noreply@anthropic.com>
```

- Use the Git identity, repo and cloud accounts set up for this app and this person. Never copy them
  from another BA app, and never guess.
- Before deploying, confirm the environment, the version, the checks and the order of any migrations.
  Afterwards, check the live app and record what was deployed and where. Never describe local changes
  as deployed.

---

## 11. Template: `AGENTS.md`

Replace every `<placeholder>`. Ask the owner for anything you don't know. Keep this file short and
don't repeat the house standards in it. Leave the `@docs/HOUSE_STANDARDS.md` line outside any code
block, or Claude Code won't import it.

````markdown
@docs/HOUSE_STANDARDS.md

# Working rules for <App name>

This app follows the Barely Artificial house standards imported above. If that import didn't load,
read `docs/HOUSE_STANDARDS.md` in full before doing anything else.

## About this app

- App ID and name: <ID and name, given by the owner>
- Owner (decides what gets built): <name>
- Spec: <link or path>
- Repo: <URL> (<private/public>)

## Definition of done

- Type-check: `<command>`
- Lint: `<command>`
- Build: `<command>`
- Tests: `<command, or "none yet">`
- Check in the app: <main things to try>

## Environments and permissions

- Environments: <names and addresses; details in docs/HOSTING.md>
- Standing permissions from the owner: None

## Differences from the house standards

- None. (Otherwise: what's different, why, who agreed it and when.)

## Rules specific to this app

- <Product principles, or anything unusual someone needs to know>
````

## 12. Template: `README.md`

````markdown
# <App ID>: <App name>

<One line: what it does and who it's for.>

**Status:** vX.Y.Z. <What's really built today.> See [the roadmap](docs/ROADMAP.md).

## What it does

- **<Feature>:** <what the user can do, in plain English>

## Getting started

See [the hosting guide](docs/HOSTING.md) for setup and deployment, and
[AGENTS.md](AGENTS.md) for the working rules.
````

## 13. Template: `docs/HOSTING.md`

Start this on day one, and update it as decisions are made. Don't reconstruct it later.

````markdown
# <App name>: Setup and hosting

## Stack
<What it runs on, and why>

## Local development
<Requirements, install, database setup and start commands>

## Environments
<For each one: name, address, its own database and storage, and who can deploy>

## Secrets
<For each one: name, purpose and where it's kept. Never the value>

## First-time cloud setup
<Exact steps, in order>

## Deploying
<Checks, migration order, deploy command, checks afterwards and how to roll back>

## Known problems
<Anything that has caught someone out, and the fix>
````

---

## 14. Quick checklist

**At the start:** read `AGENTS.md`, the relevant roadmap entries and, if the app has them, the latest
decisions and work log. Check the Git status. Work out whether you've been asked to **log** something
or **build** it.

**Before building:** raise any real decisions with a recommendation. Confirm the scope.

**Before saying it's done:** run the checks, use the change in the app, update the version and
documents, and report any gaps.

**Before any commit, push or deployment:** make sure the owner has asked for that specific step.
