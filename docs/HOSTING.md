# BarelyStarted: Setup and hosting

## Stack

- **The app:** one self-contained web page (`dist/index.html`, about 2.3 MB, 760 KB compressed).
  `src/build.js` inlines the engine, interface, data, all 178 guides, the brand fonts, the logos
  and the version number into it. The page makes no requests to other sites. No framework, no server code, no database.
  Visitors' answers stay in their own browser.
- **Hosting:** one **Cloudflare Worker with static assets**, named `baa-201-barelystarted`. It
  serves the built page from `dist/`. Settings are in `wrangler.jsonc`.
- **Why:** the app is static today, and the house standards' default host is one Cloudflare Worker.
  When an API is needed (for example lead capture), add server code to the same Worker under
  `/api/*` and set `run_worker_first: ["/api/*"]` in `wrangler.jsonc`.
- **Source code:** GitHub, private repo
  https://github.com/StephenRBeckett/BAA-201-BarelyStarted (branch `main`).
- **Tools:** Node.js and npm (npm only). Wrangler, Cloudflare's command-line tool, is a dev
  dependency, pinned in `package-lock.json`.

## Local development

Requirements: Git for Windows and Node.js LTS.

```powershell
npm install        # first time only, or after package.json changes
npm run dev        # builds, then serves the site at http://localhost:8787
npm test           # 174 tool examples, 20 scenarios, 4,000 random answer sets
npm run build      # writes dist/index.html only
```

`dist/` is generated and is not committed.

**Developer view:** add `?dev` to the address (for example `http://localhost:8787/?dev`) to show
the 24 decision-tool tabs, the in-page self-test and the example-business loader.

**Fonts:** Rajdhani and Share Tech Mono come from the `@fontsource/rajdhani` and
`@fontsource/share-tech-mono` packages (SIL Open Font License 1.1) and are embedded at build time.
The build fails if `npm install` hasn't been run.

## Environments

| Name | Address | Data | Who can deploy |
|---|---|---|---|
| Local | http://localhost:8787 | None (browser only) | Anyone with the repo |
| Production | https://baa-201-barelystarted.baa-201-barelystarted.workers.dev | None (browser only) | Stephen, from his computer with Wrangler signed in |

There is no separate staging environment yet. The production address uses the account's
workers.dev subdomain (currently `baa-201-barelystarted`, chosen automatically by Wrangler on first
deploy). It can be changed in the Cloudflare dashboard under Workers & Pages → workers.dev
subdomain. That changes the address of every Worker on the account. No custom domain yet.

## Secrets

None. Wrangler signs in through the browser (`npx wrangler login`), and its sign-in token is stored
by Wrangler on the deploying computer, outside the repo. Remove it with `npx wrangler logout`.

## First-time cloud setup

Done 2026-12-03:

1. Created a free Cloudflare account and turned on two-factor sign-in.
2. In the project folder: `npm install`.
3. `npx wrangler login`. A browser window opens; sign in and click Allow.
4. `npm run deploy`. On the first deploy, Wrangler registered the account's workers.dev subdomain.

## Deploying

Only deploy when the owner asks (house standards, section 10).

1. Make sure the work is committed, and the version and `docs/ROADMAP.md` are updated.
2. Run `npm run deploy`. It builds, runs every test, and only uploads if all tests pass.
3. Open the production address and check it loads, then try an example business and open
   "Your manual".
4. Record what was deployed in `docs/ROADMAP.md` (and `WORK_LOG.md` once it exists).

**Rolling back:** in the Cloudflare dashboard, open Workers & Pages → `baa-201-barelystarted` →
Deployments, and roll back to an earlier version. Or check out an earlier commit and run
`npm run deploy`.

## Known problems

- Git on Windows prints "LF will be replaced by CRLF" warnings when files are added. They are
  harmless line-ending notices.
- `src/main-test.js` rewrites `src/main-scenarios.json` each time it runs. The content is normally
  unchanged, but check `git status` after running the tests.
