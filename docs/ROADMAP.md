# BarelyStarted: Roadmap

Spec: [questionnaire/00-questionnaire-spec.md](../questionnaire/00-questionnaire-spec.md)

**Default workflow:** new requests go in the Backlog. They're only built when the owner asks.

Status key: ✅ Built · 🔨 In progress / partial · ⏳ Not started

---

## Shipped

### v0.6.0 — Quick start, essentials manual and example manuals (2026-12-15)

- **Quick start or full manual (#6, D-009, D-026):** the welcome screen now offers "Quick start:
  12 questions, about 5 minutes" or "Full manual: about 50 questions, about 20 minutes". The quick
  start asks where in the UK, how you're starting, where you are now, what you'll sell, activities
  that need a licence, your customers, where you'll work from, selling online, other owners, legal
  structure (including "not decided"), employing anyone and outside money. The progress bar now
  also says "about N questions left".
- **Essentials manual (D-026):** a quick start makes an essentials manual. It has every guide that
  the quick answers call for, each cut to its title, when to do it, the figures date, the list of
  steps and its checklist, with a line saying the full guide is in the full manual. The café
  example is 100 pages instead of 405, and lays out in about 10 seconds instead of a minute.
- **Why essentials, not just fewer questions:** Claude tested the 12 questions on the example
  businesses before building. Those answers call for almost every guide, so a manual made from
  fewer questions was the same size (the café still had 86 guides, about 400 pages). Stephen chose
  the essentials version on 2026-12-15.
- **Nothing legal silently dropped:** a question that hasn't been asked adds nothing to the
  manual, unlike "not sure", which still adds guides. So the essentials manual says so on its
  cover, its "Start here" page and the manual screen, lists the sections not asked about yet, and
  "Start here" lists four legal duties to check anyway: the ICO data protection fee, VAT
  registration over the threshold, business use on vehicle insurance and an EORI number for
  importing or exporting. Each points to its guide. This wording is Claude's and goes to the
  solicitor with the rest (#10).
- **Add more detail:** a button on the manual screen switches to the full questionnaire, keeps
  every answer, and starts at the first section with questions left, so nothing is asked twice.
  Saving and plan files keep which version you're on.
- **Example manuals (#20):** "See an example manual" on the welcome screen offers five examples:
  a café run by two friends, a freelance web designer, an online shop importing homeware, a
  plumber with a van and a childminder working from home. Each shows, as A4-style pages marked
  "Sample", the cover, contents, "Start here", one guide in full (food business registration;
  contracts and terms for business customers; setting up an online shop; construction trades and
  CIS; registering a childcare business), the first part of the master checklist and the index,
  with the size of the whole manual (for example "86 guides in 8 phases, about 400 pages"). They
  are built from the guides each time, so they never go out of date and add no files. Contents and
  index have no page numbers there, and the captions say the real manual has them.
- **Printable manual on phones (bug reported by Stephen, 2026-12-15):** in v0.5.0 the printable
  manual was cut off on a phone, with no way to scroll to the missing part. Cause: each A4 page is
  794 pixels wide and was centred in a narrower screen, which pushes the left part off the edge,
  where a browser cannot scroll (`src/book.js`, the page styles in the new tab). Reproduced in
  headless Chrome at 375 pixels wide: each page started 209 pixels off screen. Fix: once the
  pages are laid out, they shrink to fit the screen width (pinch to zoom in), and they no longer
  centre in a way that can push them off screen. Printing and the saved PDF are unchanged. The
  shrink waits until layout is finished, because applying it earlier changed how Paged.js split
  the pages (56 pages instead of 100).
- **Data or setup:** none. Saved plans from v0.5.0 load as the full version.
- **Deployed:** 2026-12-15 to production (Cloudflare version `3c50a38d`), from commit `86e755f`.
  The live page matches the local build byte for byte; the welcome choice and an example manual
  were checked on the live site. Not yet tried on a real phone.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass.
  In the app: both start buttons, the quick sections (5 plus the manual), the "This is your
  essentials manual" note, "Add more detail", saving and "Welcome back" keeping the quick version,
  all five examples, phone width and dark theme. In headless Chrome: the printable manual at phone
  width (pages fit the screen, same 100 pages, page numbers correct); the café essentials manual
  (100 pages, 564 page references all correct, PDF links work) and the café full manual (405
  pages, unchanged). Fixed during checking: the "See an example manual" link did nothing, and the
  "Sample" mark overlapped headings at phone width. **Not checked:** Firefox, Safari, real phones,
  a screen reader, printing the essentials manual by hand.

### v0.5.0 — Printable manual, saving and a privacy notice (2026-12-10)

- **Printable manual (#5, #19, D-010):** "Make my printable manual" on the manual page opens the
  manual in a new tab as numbered A4 pages, ready to print or save as a PDF. In order: a branded
  cover (business name, owner, town, date made, "figures as at", Barely Artificial's details);
  "Read this first" (disclaimer); contents with page numbers; "About this manual" (what it is, how
  it's organised, how to use it, and the approved "Who we are"); "Start here" (anything that stops
  trading, the first steps, decisions still open); "What you told us" (every answer); each phase
  opening with a page that lists its guides and their pages; every guide on a new page; the master
  calendar; a master checklist of every tick list (723 items for the café); figures to check;
  official contacts; a glossary; an A to Z index; disclaimer, privacy and copyright; "How we can
  help" (approved wording); two notes pages. Every page has a header with the guide's name and a
  footer with the business name, date made, "figures as at" and "Page N of M". Every contents and
  index entry is a link, and the links still work in the saved PDF (#19g).
- **Why it's built this way:** the browser's own print can't put page numbers in a contents list.
  Paged.js 0.4.3 (MIT licence) lays out the pages; it is built into the page, so there are still
  no outside requests. Its own page-number feature took over two minutes on a 400-page manual, so
  BarelyStarted fills in the page numbers itself once the pages are laid out: 27 seconds for the
  café example instead of 134. A progress message shows while it works.
- **Shorter:** the café manual is 405 pages, down from 495 in the #4 test, from smaller type and
  spacing, and by leaving out parts of each guide written for the authors (the "Figures to verify"
  notes, which are gathered at the back instead, the worked examples used for testing, and the
  repeated one-line disclaimer).
- **Cover details:** section J ("Launch") now asks, optionally, for a business name, your name and
  town or area. They appear only on the cover and the "What you told us" page.
- **"I understand" tick box (D-011):** the visitor ticks "I understand this manual is general
  information only…" before making the manual or reading it on screen. If they forget, a message
  says so and the box gets the focus.
- **Saving (#6, D-008):** answers save on the device as you go, with "Saved on this device" beside
  the progress bar. Coming back shows "Welcome back" with "Carry on where I left off" or "Start
  again". "Save my plan" downloads the answers as a small file and "Load a plan" reads one back,
  after a "Replace your answers?" warning; a file that isn't a plan is refused and nothing
  changes. "Start again" also deletes the saved copy, and its warning now says so. A saved copy
  stays until "Start again" or the browser's data is cleared (the privacy notice says this). The
  developer view (`?dev`) doesn't save, so example businesses never overwrite a real plan. The
  numbers typed into the calculators are not saved, and the screens now say so.
- **Privacy notice:** generic wording drafted by Claude at Stephen's request (2026-12-10),
  following what UK GDPR asks a privacy notice to cover. Linked from the footer of every page and
  printed in the manual. **Needs a solicitor's review before public launch (#10).** The disclaimer
  and copyright wording in the manual are also Claude's drafts for the same review.
- **Wording:** "Nothing you enter is stored or sent" is now "Saved only on this device and never
  sent to us" (welcome, footer, About). Still no cookies.
- **Glossary and index:** 40 plain-English definitions, written by Claude with no figures in them;
  only terms that appear in the visitor's guides are printed. The index lists the glossary terms,
  21 everyday topics and every guide, with the pages of the guides that cover them.
- **Data or setup:** new development dependency `pagedjs` 0.4.3 (run `npm install`). The page is
  now about 2.9 MB (from 2.3 MB). Nothing to migrate: earlier versions stored nothing.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass.
  Printable manual in Chrome (headless) for the café example: 405 pages in 27 seconds, all 882
  page numbers in the contents, phase pages and index match the page their guide starts on, none
  left blank, 1,136 working links in the PDF (9.5 MB). The largest possible manual (every answer "not sure"): 726 pages in 76 seconds (934 pages in 111 seconds in the #4 test), all 1,343 page numbers right, 17.7 MB PDF. Pages looked at: cover, contents, start
  here, what you told us, a phase page, a guide, the checklist, contacts, index, legal. Saving in
  the app: auto-save, welcome back and carry on, cover details, save to a file, load a file
  (including the warning and a bad file), start again clearing the saved copy, the tick box
  message, and phone width (375 px). **Not checked:** the browser's own print window and "Save as
  PDF" by hand (the PDF was made by Chrome's print engine directly); Firefox, Safari and phones
  for the printable manual; a screen reader. The new controls were checked for contrast in light and dark (all above 4.5 to 1).
- **Deployed:** to production on 2026-12-10 at Stephen's request (Cloudflare version `9674e9bc`).
  Checked live: the page is byte-for-byte the local build and shows v0.5.0; the privacy notice
  opens; an answer saves on the device; the printable manual is built with the layout library
  inside; no errors in the browser console. The full layout was not run on the live site.

### v0.4.0 — Plain answers on every decision (2026-12-07)

- **The answer first, in one line (issue #17, step two):** all 24 decision tools now lead with a
  plain answer, for example "You must have: Employers' liability and Motor", "Don't register
  yet: monitor your turnover" or "3 licences or registrations you almost certainly need". The
  detail follows as short lists with the guide for each item. Before, 17 of the tools showed a
  table of internal labels such as "Rule", "Knockouts" and "Add ons". Why: Stephen found the
  results confusing.
- **"Stop" warnings stand out:** where a tool says not to go ahead until something is done, it is
  shown as a red-edged "Stop." box above the lists.
- **Working still available:** scores and rule codes stay under "See how we worked this out".
- **Wording:** the headline words come from the tools' own data wherever it has them (for
  example the VAT and plan labels). The linking words are Claude's, listed in D-023, and Stephen
  approved them on 2026-12-07.
- **Two missing titles added:** "Is my business name a good one?" (8.2) and "Am I ready to
  launch?" (14.2). They were left out of the v0.3.0 list by mistake; that list had 22, not 24.
- **Safety net:** if a result can't be shown in the new layout, the old table is used.
- **Not in this version:** separate "Why" and "What this adds to your manual" sections. The
  guide references sit beside each item instead. Logged under #17.
- **Data or setup:** None. The engine and its answers are unchanged; only how results are shown.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass. In
  the app, locally, every worked example of every tool (174) plus an empty run of each (24) was
  drawn: no errors, no blank or broken text, and every result has a headline except the name
  tool with no answers, which falls back to the old table. Funding and home-working results
  looked at on screen in light and dark. **Not checked:** the other 22 tools' results by eye; a
  real phone; a screen reader; print.
- **Deployed:** to production on 2026-12-07 at Stephen's request (Cloudflare version `d8168ff8`).
  Checked live: the page is byte-for-byte the local build, shows v0.4.0, and the café example's
  marketing decision leads with "Start with these 3" and the three channels.

### v0.3.1 — Author's note removed from the guides (2026-12-07)

- **Tidier guides:** the line after each guide's figures date no longer ends "Re-check at time of
  publishing". It now reads, for example, "Costs and figures as at 12 November 2026." Why: Stephen's
  print preview showed that this note, written for the authors, was visible to visitors. The
  dates themselves are unchanged.
- **How:** removed by script from all 178 files in `guides/`, one occurrence in each. No other
  text was touched.
- **Not in this version:** "(not researched)" beside some costs, which appears 301 times. Each
  needs a sourced figure or agreed wording; it stays in #11.
- **Data or setup:** None.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass. The
  built page contains no "Re-check at time of publishing". In the app, locally, the café example's
  full manual shows the shorter line and the footer shows v0.3.1. **Not checked:** print preview
  of the changed line.
- **Deployed:** to production on 2026-12-07 at Stephen's request (Cloudflare version `a15c8574`).
  Checked live: the page is byte-for-byte the local build, shows v0.3.1 and no longer contains
  the phrase.

### v0.3.0 — Decision tools, one at a time (2026-12-07)

- **One decision at a time (issue #17, D-022):** the "Decision tools for you" section now shows a
  numbered list of your decisions, each marked To do, Done or Skipped, with one open beneath it
  ("decision 2 of 5"). Before, it was a stack of cards to open and close. Why: Stephen found the
  section confusing and asked for it to be clear and simple.
- **You land on your result:** pressing "Show my result" folds the questions away and moves the
  screen to the top of the result. Before, the result was drawn under the questions and the page
  stayed where it was, so you were left at the end of the tool.
- **Buttons on every decision:** "Next decision", "Change my answers" and "Close" under a result;
  "Skip this one" and "Close" under the questions. "Next decision" goes to the next one not yet
  done; after the last it says "Finish decisions" and points you to Next.
- **The working is folded away:** scores, ranking tables and rule codes now sit under "See how we
  worked this out", so the answer comes first. In the 17 tools that still use the standard result
  layout, empty rows are hidden and the developer note about a "generic layout" is gone.
- **Plain names for every decision:** each decision now has a plain-question title and one line
  saying what it works out, for example "Taking someone on: what kind of help, and can you afford
  it?" in place of "Help me decide: type of help and affordability". Stephen found that title
  unclear and asked for all of them to be done. The wording is Claude's and Stephen approved it on 2026-12-07
  (`TOOL_PLAIN` in `src/main-ui.js`). Calculators now sit under a "Work out the numbers"
  heading and can be used without answering the questions first. The guides keep their own
  titles in the manual.
- **A line saying why:** the section now starts by saying these answers choose which guides go in
  your manual and that each decision is optional.
- **Phone fixes found while checking:** the header no longer runs off the side of a small phone
  (it overflowed by about 15px at 375px wide in v0.2.0, which the v0.2.0 check missed), and wide
  calculator tables now scroll inside their box.
- **Not in this version:** a plain-sentence headline for each tool's result ("Start with these
  three…"). That is step two of #17 and needs wording agreed tool by tool.
- **Data or setup:** None.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass (the
  engine was not changed). In the app, locally, with the "Everything not sure" example (13
  decisions) and the café example (1): run a tool and land on the result, Next decision, Skip,
  Close, re-open, Change my answers, Back to my result, the last decision; the marketing and
  partners results with the working folded; light and dark; no sideways scrolling at 360px.
  **Not checked:** every one of the 24 tools' results by eye (two were looked at); the legal-structure
  tool in section 2, which uses the same result but not the new flow; a real phone; a screen
  reader; print.
- **Deployed:** to production on 2026-12-07 at Stephen's request (Cloudflare version
  `d7fc8df7`), which also took v0.2.0 live for the first time. Checked on the live site: the
  page is byte-for-byte the local build, the footer shows v0.3.0, the welcome screen loads, and
  the café example's marketing decision shows its plain title, result and buttons. One load in
  the preview pane showed the old page from the browser's own saved copy; a fresh load was
  correct.

### v0.2.0 — New look and new name (2026-12-07)

- **New look (issue #7, D-018, D-019):** the app now wears the Barely Artificial brand: its
  colours, the Rajdhani and Share Tech Mono fonts, the supplied logo and the strapline. There are
  light and dark themes. The theme follows the visitor's device and can be switched in the header;
  the choice isn't stored. Stephen chose the "Manual" layout from four mock-ups
  (`docs/design/`).
- **Welcome screen:** visitors now land on a short explanation and a "Start my manual" button,
  instead of going straight into the questions.
- **Your manual builds beside the questions:** a "Your manual so far" panel shows the number of
  guides in each phase and marks what each answer added or removed. Why: it shows why each question
  matters and makes "not sure adds guides" visible. On a phone it is a fold-out above the questions.
- **Clearer answers and progress:** answers are large tap-friendly buttons, each question has its
  own card, and there is a progress bar with numbered section buttons.
- **New name (issue #1):** "BarelyStarted" replaces "Business Manual" in the page title, header and
  documents. "Your manual" still names the thing the visitor gets.
- **Version in the app (issue #8):** the footer links to an About panel with the version and
  what's new.
- **Developer tabs hidden:** the 24 tool tabs, the self-test and the example-business loader are
  now only shown when `?dev` is added to the address.
- **No outside requests (D-020):** the fonts and logos are built into the page, so nothing is
  loaded from Google or anyone else. This adds about 160 KB (the page is now about 2.3 MB, 760 KB
  compressed).
- **"Start again" warning:** pressing "Start again" now opens a warning in the page saying that
  every answer will be lost, with "No, keep my answers" and "Yes, start again" buttons. Stephen
  asked for a Yes/No warning on 2026-12-07 after the first version did nothing for him. Cause: it
  used the browser's own pop-up, which the Claude preview pane doesn't show and which some browsers
  let people switch off, so it's now part of the page. "No" has the focus when it opens, so a
  stray Enter keeps the answers.
- **"How you want to be guided" now passes down (section 9):** changing the answer at the top
  now changes every decision in the list below, except any the visitor set themselves. Stephen
  reported on 2026-12-07 that it didn't pass down. Cause (`src/main-ui.js`, section I change
  handler): any click in the section saved every row's current setting as if the visitor had
  chosen it, so the rows stopped following the answer above. This fault came from the prototype,
  so it is also in the live v0.1.0. Checked in the preview: top answer changed three times with
  one row set by hand; the other 12 rows followed and the hand-set row stayed.
- **Launch date can be typed (section 11):** Stephen reported on 2026-12-07 that the year
  couldn't be entered. Cause (`src/main-ui.js`, the general change handler): a date box reports a
  change as soon as the first digit of the year is typed, and the app re-drew the screen on every
  change, which rebuilt the box mid-typing. A date is now saved without a re-draw. Checked in the
  preview after the fix by typing 15/03/2027: it was accepted, saved, and still there after going
  back and forward. The fault was not reproduced before the fix, so the cause is from reading the
  code. Not checked: the calendar picker by mouse, a phone's date picker.
- **Small fixes found on the way:** Keyboard focus is kept when an answer re-draws the screen, and moves to the heading when the
  section changes. "Change my answers" on the manual screen now goes back to the first section (it
  did nothing before). The duplicate "Checkpoint" label is gone. The printed manual is always on
  white.
- **Data or setup:** run `npm install` once to get the two font packages. No stored data.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass (the
  engine was not changed). In the app, locally: welcome, every section through to the manual, the
  legal-structure "undecided" route, a decision tool run, the café example (86 guides, as before),
  the full manual with calendar and figures list, the developer tabs and in-page self-test
  (174 of 174), Start again, the About panel, both themes, and no sideways scrolling at phone
  width. **Not checked:** print preview and saving to PDF; a real phone; a screen reader; colour
  contrast measured element by element; browsers other than the built-in preview; every branch of
  the legal-structure and Guide 24 flows by hand (the automated tests cover their logic, not their
  screens). Not deployed.

### v0.1.0 — Prototype live on Cloudflare (2026-12-03)

- **Online for the first time:** the prototype built in Claude Chat is now published at
  https://baa-201-barelystarted.baa-201-barelystarted.workers.dev. It is unchanged: the prototype
  look, the old "Business Manual" name and the developer tabs. It was published first to prove the
  route from code to live site before the redesign.
- **Why a Cloudflare Worker:** the app is one static page, and one Cloudflare Worker is the house
  standards' default host. The same Worker can take an API later (for example lead capture). See
  [HOSTING.md](HOSTING.md).
- **One-command start and publish:** `npm run dev` runs it locally and `npm run deploy` publishes
  it. Publishing runs every test first and stops if any fail.
- **Data or setup:** None. There is no stored data; answers stay in each visitor's browser.
- **Checked:** 174 of 174 tool examples, 20 of 20 scenarios and 4,000 random answer sets pass. The
  site runs locally; the café example builds an 86-page manual. The live page loads, its file
  is byte-for-byte identical to the local build, and the café example builds the same 86-page
  manual there. **Not checked:** printing to PDF, phones, accessibility, and any browser other than the built-in preview.

## Backlog / ideas

### V1

The items below come from the Claude Chat handover work list (`docs/handover/08-open-items-and-next-steps.md`),
in its suggested order. The features themselves were agreed by Stephen (see `DECISIONS.md`); the
order was suggested in the handover.

- ⏳ **#2 Copy the remaining Claude Project notes into the repo** (logged 2026-12-03, from the
  handover). The master scope document, stage notes, fact-check notes and `prototype/` slice
  findings are still only in the Claude Project. Stephen downloads them; don't hand-copy. Also
  update the Project's `07-tools-d` to the repo's v0.5.
- ⏳ **#3 One source of truth for the data** (logged 2026-12-03, from the handover). The data lives
  in both `questionnaire/` and `src/`, and the build uses the `src/` copies. Make `build.js` read
  one source so they can't drift. Open question: which copy wins where they differ.
- ✅ **#4 Paged.js test** (logged 2026-12-03, from the handover; tested 2026-12-07 at Stephen's
  request). Question: can a browser-made PDF have page numbers in its contents and index, a new
  page per how-to, and headers and footers? **Answer: yes, with Paged.js 0.4.3 (MIT licence).**
  - **How it was tested:** a throwaway test page (`paged-test/`, not committed) took the app's
    real full manual, added a cover and a contents list, and ran Paged.js over it in Chrome on
    Stephen's PC. Not tested in the app itself.
  - **Contents page numbers:** correct. On the largest possible manual, all 178 contents entries
    showed the page their guide actually starts on (0 wrong).
  - **Headers and footers:** work. Each page showed the current guide's name at the top and
    "Page 14 of 71" style numbering at the bottom, with a line of our own text. The cover can
    be left clean.
  - **New page per how-to:** works.
  - **Speed, in Chrome on this PC:** café example (88 guides) 495 pages in 39 seconds, then 6
    seconds to save a 9 MB PDF. Largest manual (170 guides) 934 pages in 111 seconds, then 15
    seconds for a 17 MB PDF. It slows down as the document grows. Phones will be slower; not
    measured.
  - **Size:** the library adds about 500 KB to the page (about 2.3 MB today).
  - **Findings to act on:** (1) the manual is much longer than the "about 300 pages" the handover
    assumed: 495 pages for a typical business; (2) visitors need a progress message while the
    pages are laid out, and it must not run until they ask for the printable version; (3) the
    built-in preview pane can't run it when it isn't on screen, so check it in a real browser;
    (4) not yet tested: an index at the back (same mechanism as the contents, so expected to
    work), Firefox and Safari, a phone, and how tables split across pages on every guide.
  - **Recommendation (Suggested by Claude):** use Paged.js for the manual layout (#5). Fallbacks if
    it proves too slow on phones: make the PDF on the server, or drop page numbers from the
    contents on small devices.
- 🔨 **#5 Finished manual layout** (logged 2026-12-03, from the handover; D-010). Cover, front and
  back matter, contents, index, new page per how-to, three layers. Depends on #4.
  **Built in v0.5.0** (see Shipped), at Stephen's request on 2026-12-10. **Still open:** (1) the
  disclaimer, privacy and copyright wording are Claude's drafts awaiting a solicitor (#10), and
  the company's registered details for the legal page; (2) footnotes were not added: the guides
  have none, and "figures as at" sits in every footer instead; (3) borders are light rules under
  headings and above the footer, as Claude suggested, not a frame round each page; tell Claude if
  you'd prefer a frame; (4) cover details chosen by Claude: business name, your name, and town or
  area, all optional; (5) not checked in Firefox, Safari or on a phone.
  **Stephen's instructions for the downloaded manual (2026-12-07):** overall it must be in Barely
  Artificial branding, clear and easy to read, perhaps with suitable borders and footnotes.
  1. **Cover:** the visitor's business name and details, plus Barely Artificial's information and
     contact details. Needs a new question in the questionnaire for the business name and details.
  2. **Intro page:** what the manual is and how it helps, how the guides and step-by-step
     instructions work, who Barely Artificial are and the services offered. Claude drafted the
     "who we are" and "how we can help" wording from barelyartificial.com at Stephen's request:
     `docs/content/manual-about-pages-draft.md`. Stephen answered the six questions on 2026-12-07
     (recorded in that file) and approved the wording the same day.
  3. **Index page:** the guides and step-by-step instructions listed by page number. Page numbers
     depend on the #4 test.
  4. **Legal page:** (a) privacy notice, (b) disclaimer about relying on the information and the
     need for professional advice, (c) copyright notice. Wording overlaps with #10.
  5. **The manual itself:** each area or topic starts on a new page, and every section follows
     the same pattern: description, information, guides, step by step.
  6. **"How we can help" page:** the services Barely Artificial provide. Stephen to supply.
  7. **Notes page** at the back.
  8. **Saving:** print or save as PDF, with clear instructions for the visitor to follow.
  **Print preview checked by Stephen on 2026-12-07 (one page of Guide 1.3):** white page, brand
  colours and fonts, header and buttons hidden, tables intact. The browser adds its own date and
  page title at the top of each page; the saving instructions should say how to switch that off
  ("Headers and footers" in the print window), or the layout should supply its own footer (#19b).
  Open questions: which business details go on the cover beyond the name; Barely Artificial's
  contact details; whether "borders" means a frame round each page or lighter rules (Claude
  suggests rules and a footer, to keep pages easy to read and light on ink).
- ⏳ **#18 Tick boxes that can be filled in, and a Word copy of the checklists** (logged
  2026-12-07, raised by Stephen; approach Suggested by Claude and agreed by Stephen the same day).
  Stephen asked whether the manual could be saved as a Word document with tick boxes that can be
  filled in. Agreed approach: tick boxes work in the on-screen manual and are remembered on the
  visitor's device (needs saving, #6), and the checklists alone can be saved as a Word document.
  The whole manual is not exported to Word, because that would mean building and maintaining a
  second layout beside the PDF. Open questions: None yet; not investigated in code. Saving (#6)
  shipped in v0.5.0, so this is no longer blocked. The printed checklists have empty boxes to tick
  by hand.
- ✅ **#19 Additions to the downloaded manual** (logged 2026-12-07, Suggested by Claude; all seven
  agreed by Stephen the same day). Built with #5 in v0.5.0: all seven, (a) to (g).
  (a) A "What you told us" page listing the visitor's answers, so they or an adviser can see what
  the manual is based on. (b) A footer on every page with the business name, page number, the
  date the manual was made and "figures as at", because the figures go out of date. (c) A
  "Start here" page with the first few things to do and anything that must be done before
  trading. (d) One master checklist at the back that gathers every tick list. (e) A plain-English
  glossary. (f) A page of official contacts and links (HMRC, Companies House and so on).
  (g) Contents entries that can be clicked in the PDF.
- ✅ **#20 Sample manuals for 4 or 5 kinds of business** (logged 2026-12-15, raised by Stephen). **Built in v0.6.0**: Stephen accepted every suggestion below ("Yes, build both", 2026-12-15); see the Shipped entry.
  So people can see what they'll get before they start, offer a choice of 4 or 5 industry
  examples. Each shows a sample manual: the index and contents, to show how many topics it
  covers, and some of the pages, but not the whole manual.
  **Suggested by Claude (for Stephen to confirm):**
  - A "See an example manual" link on the welcome screen, then a choice of five examples. The app
    already has tested example businesses for: a café run by two friends, a freelance web
    designer, an online shop importing homeware, a plumber with a van, and a childminder working
    from home.
  - The sample opens instantly on screen as A4-style pages marked "Sample": the cover, the
    contents, "Start here", one complete guide, a page of the master checklist and the index.
    Below it, a line such as "The full café manual is about 400 pages" and a "Start my manual"
    button.
  - Built from the app's own guides each time it's shown, so it never goes out of date when a
    guide changes, adds no extra files, and stays inside the no-outside-requests rule. The
    trade-off: the on-screen sample's contents and index can't show page numbers without the
    27-second layout, so they list topics without numbers, with one note saying the real manual
    has them. The alternative, a ready-made PDF extract for each example, shows exact page
    numbers but must be remade by hand whenever guides change.
  Open questions: (1) are those the right five industries? (2) which guide to show in full for
  each (Claude suggests the one most specific to that business, such as food business
  registration for the café)? (3) on-screen sample or ready-made PDF extracts?
- ✅ **#6 Short first pass and saving** (logged 2026-12-03, from the handover; D-008,
  **Light version built in v0.6.0** to Claude's suggestions below, which Stephen accepted on 2026-12-15, with one change agreed during the build: the quick manual is an "essentials" version (see D-026). Not built: one question per screen (logged as a separate idea below if wanted).
  D-009). **Saving built in v0.5.0** (every point in the agreed detail below). The open question
  about how long a saved copy is kept was settled by Claude as "until Start again or the browser's
  data is cleared", and the privacy notice says so; tell Claude if you want an expiry date.
  **Still to do:** the short first pass (about 10 to 12 core questions, "about N questions left",
  one question per screen). It needs Stephen to agree which questions go first.
  **Stephen's request, 2026-12-15 (after testing v0.5.0): a "light version".** The questionnaire
  is long and some people won't give it the time. When the app first opens, offer a choice: a
  quick version with only the main questions, which makes a smaller, less detailed manual, or the
  full questionnaire. Anyone who finishes the quick version can carry on and answer more
  questions to get more in their manual. This is D-009's short first pass, now with Stephen's
  design.
  **Suggested by Claude (for Stephen to confirm):**
  - Welcome screen: two choices, "Quick start: about 12 questions, about 5 minutes" and "Full
    manual: about 50 questions, about 20 minutes". Both make the same kind of printable manual;
    the quick one is shorter.
  - Proposed quick questions (12): where in the UK (A1); starting, franchise or buying (A2);
    where you are now (A3); what you'll sell (A5); activities that need a licence (A6); who your
    customers are (A7); where you'll work from (A9); selling online (A10); other owners (C1);
    legal structure (B1, including "not decided"); employing anyone (C3); needing outside money
    (E3). These are the answers that change the manual most, including the licences and legal
    duties people most often miss.
  - The quick manual says clearly on its cover and "Start here" page that it covers the
    essentials only, and lists the topics not yet asked about (for example stock and suppliers,
    VAT, payments, customer data, branding, equipment and vehicles), with a button to answer them.
  - "Add more detail" carries on from the quick answers into the remaining questions, section by
    section, so nothing is asked twice. Saving keeps either version.
  - "Not sure" still adds guides. A question not asked yet is different: it adds nothing until it
    is answered, which is what makes the quick manual shorter.
  Open questions: (1) are those the right 12 questions? (2) the names "Quick start" and "Full
  manual"? (3) Claude to check, before building, how the engine treats a question that hasn't
  been asked, so no legal must-do is silently dropped from a quick manual.
  Earlier notes: about 10 to 12 core questions, provisional starter manual, section stepper, "about N
  questions left", auto-save, Save and Load. Open question: should Claude propose the first-pass
  questions from the existing sections for Stephen to confirm? (A section progress bar shipped in
  v0.2.0; "about N questions left" and one question per screen belong here.)
  **Saving detail agreed with Stephen on 2026-12-07** (as of v0.2.0 nothing is saved, so a refresh
  or closed tab loses every answer, and the app doesn't warn of that):
  - Auto-save on the visitor's own device as they answer. No Save button on each section: Stephen
    asked about one, and Claude advised against it because it makes people doubt the auto-save.
  - A permanent "Saved on this device" note near the progress bar that confirms after each answer.
  - A line on the welcome screen saying answers save on this device and they can come back.
  - A "Welcome back: carry on or start again?" prompt on return.
  - "Save my plan" and "Load my plan" (a downloaded file) as the one deliberate save, for another
    device or a business partner.
  - Change "Nothing you enter is stored or sent" (welcome, footer, About, tool screens) to wording
    such as "saved only on this device and never sent to us". Still no cookies.
  - "Start again" must also clear the saved copy.
  - Open question: how long a saved copy is kept, and whether to say so.
- 🔨 **#7 Brand and redesign the interface: remaining checks** (logged 2026-12-03, from the
  handover and Stephen's request for a modern UI). The redesign shipped in v0.2.0. Still to do: an
  accessibility pass with a screen reader and measured colour contrast, and a check on real phones
  and other browsers. (Print preview was checked by Stephen on 2026-12-07; see #5.) The tailored result screens for most decision tools still use
  the prototype's generic table layout.
- ⏳ **#13 Logo is hard to read at header size** (logged 2026-12-07, Suggested by Claude; also in
  the handover). "ARTIFICIAL" and the strapline are faint when the supplied logo is shown small,
  and there is no mid-tone variant. The brand guide forbids altering the logo, so this needs new
  files from the designer.
- ⏳ **#14 Mid Blue links on white miss the contrast standard** (logged 2026-12-07, Suggested by
  Claude). The brand guide says to use Mid Blue (#0284C7) for links on white, but for small text
  it measures about 4.1:1 against the 4.5:1 that WCAG AA asks for. The app uses Deep Navy for
  links and buttons in the light theme and keeps Mid Blue for accents. Open question: is that
  acceptable, or should the brand guide be updated?
- ⏳ **#15 Section 9's decision list still has the old plain buttons** (logged 2026-12-07,
  Suggested by Claude; Stephen agreed to log it). In "How you want to be guided", the list of
  decisions uses small plain round buttons ("I know", "Help me decide", "Teach me") in a table,
  not the pill-style answers used everywhere else. They are small to tap on a phone and look out
  of place. Scope: restyle that list to match the rest of the questionnaire and check it at phone
  width. Open questions: None.
- 🔨 **#17 Decision tools: remaining polish** (logged 2026-12-07, raised by Stephen). Shipped: the
  one-at-a-time flow and plain titles (v0.3.0) and a plain answer on every result (v0.4.0). Still
  to do: (b) separate "Why" and
  "What this adds to your manual" sections on each result; (c) the legal-structure tool in
  section 2 does not use the new flow or show its plain title; (d) look at every tool's result
  on screen, on a phone and in print.
- ⏳ **#16 The launch date isn't used** (logged 2026-12-07, Suggested by Claude). The last
  question asks when the visitor wants to launch, but nothing in the manual reads the answer
  (`launch_target` is only stored). Asking for something and ignoring it wastes the visitor's
  time. Open question: what should it do (for example, dates on the calendar or a countdown plan),
  or should the question go? Check the spec and handover first.
- ⏳ **#9 Lead capture and About page** (logged 2026-12-03, from the handover; D-002, D-013).
  Waiting on Stephen for "who we are" and services wording, the booking tool, and where leads go.
- ⏳ **#10 Legal pages and solicitor review** (logged 2026-12-03, from the handover; D-011, D-012).
  Terms, privacy, cookies statement, copyright and OGL attribution; the required tick box and
  disclaimers. Waiting on Stephen for Barely Artificial's legal form and a solicitor.
  **v0.5.0 (2026-12-10):** the tick box and the manual's disclaimer are built, and a generic
  privacy notice is in the app's footer and the manual. Stephen asked Claude for generic privacy
  wording; Claude wrote it to cover what UK GDPR asks a notice to say, based on how the app
  actually works (answers saved only on the device, Cloudflare hosting, no cookies, no tracking).
  The disclaimer and copyright wording are also Claude's. All of it is in `src/book.js` and lists
  for the solicitor are in `docs/content/legal-wording-draft.md`. Still to do: the solicitor's
  review, terms and conditions, and Barely Artificial's registered details.
- ⏳ **#11 Content refresh** (logged 2026-12-03, from the handover). Re-check dated figures, ERA
  dates, subscription rules and business rates relief; scan the guides and on-screen wording for the
  brand guide's banned words; refresh "Figures to check".
  **Seen in Stephen's print preview on 2026-12-07 (Guide 1.3):** notes meant for the authors are
  showing to visitors. "Re-check at time of publishing" was removed from all 178 guides in
  v0.3.1. Still to do: "(not researched)" beside some costs, 301 times across the guides. Decide
  the wording visitors should see (a sourced figure, or "varies"), then change them by script, not
  by hand.
- ⏳ **#12 Domain and analytics** (logged 2026-12-03, from the handover). Choose and connect a
  domain; add Cloudflare Web Analytics, which is cookie-free. Waiting on Stephen for the domain.

## Noted but deliberately deferred

Nothing yet.
