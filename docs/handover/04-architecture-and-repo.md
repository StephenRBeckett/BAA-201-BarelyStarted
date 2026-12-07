# 04. Architecture and repository

## Shape

Static web app. `node build.js` inlines everything into one self-contained file `dist/index.html`. No server, no framework, no dependencies, no network calls. Works offline once loaded. Answers stay in the visitor's browser.

## Repo layout

| Path | Contents |
|---|---|
| `src/engine.js` | Stage 1 expression language and the first tools (1.2, 3.2, 10.2, 11.2, 15.2, 17.2, 18.2). Works in Node and browser |
| `src/engine2.js` | Remaining 17 tools; extends engine.js |
| `src/main.js` | Main questionnaire engine: state, derived values, routes, assembly, tool feedback |
| `src/main-ui.js` | Interface: questionnaire steps, manual contents screen |
| `src/template.html` | Page shell, CSS (prototype styling, **not yet branded**), placeholders for build |
| `src/build.js` | Replaces `/*ENGINE*/` etc. placeholders; writes `../dist/index.html` |
| `src/main-data.json`, `main-cat.json` | Questionnaire and catalogue data used at build and test |
| `src/slice-tools*.json` | Tool definitions used at build and test |
| `src/test.js` | 174 tool worked examples |
| `src/main-test.js` + `main-scenarios.json` | Whole-questionnaire scenarios (T1 freelance web designer, T2 café two friends undecided, T3 online homeware importer, T4 buying a cleaning company, T5 plumber with van, T6 childminder at home, T6b tools feed back, T7 everything not sure, T8 village shop charity, T9 unsure social enterprise) |
| `src/main-fuzz.js` | 4,000 random answer sets; checks no crash and sensible output |
| `src/brute.js`, `brute2.js` | Exhaustive combination checks for tools 17.2 and 18.2 (analysis scripts, not part of the normal test run) |
| `guides/` | 178 guide files named `<set>.<n>.md`, for example `3.5.md` (flattened from the Project's numbered folders) |
| `questionnaire/` | Source data and spec, see `02` |
| `docs/` | Decisions, requirements, legal review points, findings |
| `brand/logos/` | Four outlined SVGs (dark and light, solid and transparent) and a PNG for Word |

## Build and test

```
cd src && node build.js && node test.js && node main-test.js && node main-fuzz.js
```

## Measured sizes (26 Nov 2026)

`dist/index.html` 2,147,907 B (662 KB gzip). Guides 1.72 MB (547 KB gzip). App code about 0.43 MB (about 115 KB gzip). Fonts about 15 KB each. Typical generated manual about 0.56 MB. Whole site about 2.7 MB on disk, about 0.8 MB over the wire. Fine for static hosting.

## Hosting (recommended, not yet decided or set up)

Static hosting. Cloudflare Pages or Netlify preferred (they can handle forms or functions later). GitHub Pages works but cannot receive form posts, so lead capture would need an external form service. Cost about nothing plus a domain (about 10 to 15 pounds a year). Keep the saving step a **separate layer** so sign-in and server-held answers (a hosted database) could be added later without rebuilding. A Claude Sheet "Hosting options for the Business Manual site" (options A to H) agrees: Option A, static hosting, plus download-and-re-upload answers file. Add PWA later if wanted; desktop wrapper later at best (updates are the problem: dated figures go stale).

## Known structural debt

- Data files exist in two places (`questionnaire/` source and `src/` runtime copies). Decide on one source of truth and have `build.js` read it.
- Build is string replacement into a template; fine now, but consider modest modularisation before adding Paged.js, saving, and lead capture.
- Project and repo versions differ for 07-tools-d (repo v0.5 newer than Project v0.4).
- Template CSS is prototype styling.
