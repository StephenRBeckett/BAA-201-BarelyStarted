# Legal wording: drafts for the solicitor

Status: **drafted by Claude on 2026-12-10 at Stephen's request. In the app from v0.5.0. Not yet
reviewed by a solicitor (roadmap #10).**

The wording itself lives in one place, `src/book.js` (the functions `privacyHtml`,
`disclaimerHtml` and `copyrightHtml`), so the app's footer and the printed manual always match.
To read it as a visitor sees it: the "Privacy" link at the bottom of any page, or the
"Disclaimer, privacy and copyright" pages near the back of the printable manual.

## What each piece covers

- **Privacy notice.** Who we are and how to contact us; answers saved only in the browser's own
  storage on the visitor's device (not a cookie, never sent to us) until "Start again" or the
  browser's data is cleared; "Save my plan" files; the printed manual; what Cloudflare receives
  as the host (IP address and browser type, to deliver and protect the site); no cookies, tracking
  or advertising; other websites; enquiries sent to us; the visitor's rights; complaints to the
  ICO; changes to the notice.
- **Disclaimer** (D-011). General information only, not professional advice; made automatically
  from the visitor's answers; figures and rules change; other organisations' details may change;
  take advice for decisions that matter; a limit on liability as far as the law allows.
- **Copyright.** © 2026 Barely Artificial; the visitor may print and copy for their own business
  and advisers; Open Government Licence v3.0 attribution; other organisations' names and logos.

## Points for the solicitor to check

1. Barely Artificial's legal form and registered details (company number, registered office),
   which should be added to "Who we are".
2. Whether the liability wording is enough, and whether it needs to name the legal entity.
3. The lawful basis for the hosting provider's technical data (we suggest legitimate interests)
   and whether to name it.
4. Whether Barely Artificial needs to pay the ICO data protection fee, given that enquiries by
   email are its only personal data from this app.
5. Whether the claim that Cloudflare receives only technical data is accurate for the current
   Cloudflare settings (check that request logging and analytics are as described).
6. Whether terms and conditions are needed for a free tool, and what they should say.
7. The copyright licence to visitors (print and copy for their own business and advisers).
