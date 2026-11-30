# Build decisions: hosting, audience and shape of the app (25 November 2026)

Owner decisions from the build discussion. Where these differ from earlier notes, this is the later record.

| Topic | Decision |
|---|---|
| Hosting | Static web app, code in a GitHub repository. No server of our own. Deploy host still to choose (see open items) |
| Audience and purpose | Free public tool. Primary purpose is lead generation for Barely Artificial |
| Lead-generation content | An "About us" section on Barely Artificial and its services; offers of a free online meeting and a free scoping estimate for work |
| Saving | Progress bar needed. Save and return wanted if possible; downloading a plan file is acceptable at this stage |
| Questionnaire shape | Short first-pass questionnaire (about 10 to 12 core questions) that produces a starter manual, then optional sections that add detail |

## Design consequences agreed or proposed
- Auto-save in the visitor's browser plus "Save my plan" (download) and "Load my plan" (upload). Accounts and emailed magic links are a later step.
- Progress: a section stepper plus "about N questions left", worked out from the questions that are visible for that person's answers.
- Manual in three layers: Start here (summary, blockers, first actions, calendar); roadmap by phase with tick-off checklists; full guides.
- Lead capture must be optional. The manual is free and not gated. Sending a plan summary to Barely Artificial is opt-in only, with a privacy notice and a separate marketing opt-in.
- Calls to action: an About page, contextual "we can help" boxes only in guides where the services fit (for example website, marketing, systems and software, e-commerce), and contact details on the printed or PDF manual.

## Open items
- Deploy host: GitHub Pages alone cannot receive form submissions, so a form service or a host such as Cloudflare Pages or Netlify is needed for lead capture.
- Booking tool for the free online meeting; where leads are delivered (email or CRM).
- Brand assets, domain, services to feature, and the legal entity named in the privacy notice.
- Move guides and JSON from the Project into the repository (needs the desktop app linked to a folder).
- Privacy notice, cookie position (aim for none), disclaimer and terms pages.
- A routine for re-checking figures and showing "last checked" dates.

*General information only; not legal, tax or financial advice.*
