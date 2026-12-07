# 08. Open items and next steps

## Suggested order of work

1. **Set up the repo in Claude Code**: initialise git, run the four commands, confirm all pass, push to the private GitHub repo (name TBC by owner).
2. **Close repo gaps**: copy in from the Project the missing files (`claude/business-manual-structure.md` master scope document, `claude/` stage notes and fact-check notes, `prototype/slice-*-findings.md`, brand PDF into `brand/`). The owner should download these; do not hand-copy. Reconcile 07-tools-d (repo v0.5 is newer; update the Project copy).
3. **Decide source of truth for data**: `questionnaire/` versus `src/` copies; make `build.js` read one.
4. **Paged.js test** on a full-size manual (see `03`). This decides the layout approach. Report results to the owner before building the rest of the manual.
5. **Build the finished manual layout** (cover, front/back matter, contents, index, new page per how-to, three layers).
6. **Short first-pass questionnaire** and provisional starter manual, stepper, progress, auto-save, Save/Load.
7. **Brand the interface** (palette, fonts, logo, copy).
8. **Lead capture and About page**, once the owner supplies copy and tools.
9. **Legal pages and solicitor review**; tick-box and disclaimers.
10. **Content refresh**: re-check dated figures, ERA dates, subscription rules, business rates relief; banned-words scan; refresh "Figures to check".
11. **Hosting and domain**, deploy, cookie-free analytics.

## Waiting on the owner

- "Who we are" and "what we do" wording, services copy.
- Booking tool and where leads should go (email address or service).
- Domain, GitHub account and repo name, deploy host choice.
- Legal form of Barely Artificial (for T&Cs and privacy notice); solicitor.
- A mid-tone logo variant and proper logo exports from the designer.

## Known open issues

- Logo: strapline faint and unreadable at the 120 px minimum; no mid-tone variant; empty right third of lockup; bottom-left bracket touches the strapline. Raise with designer.
- Hosting Sheet ("Hosting options for the Business Manual site") agrees with the recommendation in `04` (option A first).
- Price figures in that Sheet are indicative, unchecked.
- If the manual is ever charged for, or resume-by-email is wanted, hosting must change to include a small server and database.
- Paged-media risk (see `03`).
- Test status is logic only; no visual or accessibility testing yet. Add an accessibility pass (keyboard, contrast, screen reader) when branding.

## Questions Claude Code should ask the owner before starting big work

- Go ahead with Paged.js test first? (Recommended.)
- Which deploy host?
- Should first-pass questions be chosen by Claude from the existing sections, then confirmed?
