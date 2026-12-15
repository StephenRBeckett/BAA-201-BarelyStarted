/* The printable manual (roadmap #5 and #19, v0.5.0).
   Builds a complete A4 book from the visitor's answers: cover, front pages, the guides (each on a
   new page) and back pages. It opens in a new tab, where Paged.js lays it out as numbered pages so
   the contents and index can show real page numbers. Nothing leaves the visitor's device. */
(function () {
  "use strict";
  const FIG_DATE = "21 November 2026";
  const BA = { contact: "barelyartificial.com/contact", email: "info@barelyartificial.com", place: "West Bridgford, Nottingham" };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const gid = (id) => "g" + String(id).replace(/[^0-9A-Za-z]/g, "-");
  // Page numbers are filled in after the pages are laid out (see runner). Until then each one holds
  // "888", hidden, so the space it needs is already taken and nothing moves when the real number goes in.
  // (Paged.js's own target-counter does the same job but slows to minutes on a 400-page manual.)
  const PH = "888";
  const pg = (href) => `<a class="pg" href="#${href}" data-pg="${href}">${PH}</a>`;
  const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  // ---------- fixed wording ----------
  // The privacy notice is generic wording drafted by Claude for Stephen (2026-12-10). It still needs
  // a solicitor's review before public launch (roadmap #10). It is also shown in the app's footer.
  function privacyHtml() {
    return `<p class="meta">Last updated 10 December 2026.</p>
      <h3>Who we are</h3>
      <p>BarelyStarted is provided by Barely Artificial, a business consultancy in ${BA.place} ("we", "us"). For anything about your privacy, email ${BA.email} or use ${BA.contact}.</p>
      <h3>The short version</h3>
      <p>BarelyStarted works in your own browser. Your answers, your cover details and your manual are saved only on your device. We don't receive them, there are no accounts, and we don't use cookies.</p>
      <h3>The answers you enter</h3>
      <p>So that you can come back later, your answers and cover details are saved in your browser's own storage on this device. This is not a cookie, and nothing in it is sent to us or to anyone else. It stays until you press "Start again" or clear your browser's data for this site. Anyone else who uses this device and browser could see it, so use "Start again" when you've finished if you share a device.</p>
      <p>If you use "Save my plan", your answers are saved as a file wherever you choose. We never see that file. Loading a plan reads the file on your device only.</p>
      <h3>Your printable manual</h3>
      <p>The manual is put together on your device. If you print it or save it as a PDF, that copy is yours to look after. It may include your name and business details, so think before you share it.</p>
      <h3>What our hosting provider receives</h3>
      <p>The site is hosted by Cloudflare. As with any website, when your browser asks for the page, Cloudflare's servers receive technical information such as your IP address and the type of browser you use. This is needed to deliver the page and to protect the site from attack. We don't use it to identify you, and we don't add any tracking or advertising. We may see overall figures, such as how many times the page was visited, but not who visited. Cloudflare's own privacy policy explains how it handles this information.</p>
      <h3>Cookies</h3>
      <p>BarelyStarted doesn't use cookies, so there's nothing to accept or decline.</p>
      <h3>Other websites</h3>
      <p>The guides name official websites such as GOV.UK. If you visit them, their own privacy notices apply.</p>
      <h3>If you contact us</h3>
      <p>If you email us or send an enquiry, we use what you send only to reply and to deal with your request, and we keep it only for as long as we need to for that.</p>
      <h3>Your rights</h3>
      <p>Under UK data protection law you can ask us what personal information we hold about you, and ask us to correct or delete it, or to stop using it. Because your answers never reach us, we usually hold nothing about you from BarelyStarted itself.</p>
      <h3>Complaints</h3>
      <p>If you're unhappy with how we've handled your information, please tell us first so we can put it right. You can also complain to the Information Commissioner's Office (ICO) at ico.org.uk/make-a-complaint.</p>
      <h3>Changes to this notice</h3>
      <p>If the way BarelyStarted works changes, we'll update this notice and the date at the top.</p>`;
  }
  function disclaimerHtml() {
    return `<p><strong>This manual is general information only.</strong> It isn't legal, tax, financial or other professional advice, and you shouldn't rely on it as if it were.</p>
      <p>It was put together automatically from the answers you gave. If an answer was wrong or incomplete, or your plans change, parts of it may not apply to you, and something that does apply may be missing.</p>
      <p><strong>Figures and rules change.</strong> Fees, thresholds, rates and deadlines were checked on the dates shown in each guide (the latest as at ${FIG_DATE}) and many change every year, often in April. Check every figure with the official source before you act. The "Figures to check" pages at the back list them.</p>
      <p><strong>Other organisations' information may change.</strong> Details of government bodies, regulators, banks, insurers and other organisations are theirs, and they may change them at any time.</p>
      <p><strong>Get advice when it matters.</strong> For decisions such as your legal structure, tax, employing people, licences, contracts and anything regulated, take advice from a qualified professional, such as an accountant or solicitor.</p>
      <p>As far as the law allows, Barely Artificial isn't responsible for any loss that comes from using this manual. Nothing here limits any responsibility that by law can't be limited.</p>`;
  }
  function copyrightHtml() {
    return `<p>© 2026 Barely Artificial. All rights reserved. You may print and copy this manual for your own business and share it with your advisers. Please don't sell it, or publish it as your own work.</p>
      <p>Contains public sector information licensed under the Open Government Licence v3.0.</p>
      <p>Names and logos of other organisations belong to their owners. Their mention doesn't mean they endorse BarelyStarted.</p>`;
  }
  function whoWeAreHtml() {
    return `<p class="kick">// may contain artificial intelligence</p>
      <p>BarelyStarted is made by Barely Artificial, a business consultancy based in ${BA.place}.</p>
      <p>We're two people, not a faceless agency. Paul O'Brien has spent more than 20 years delivering technical projects for demanding clients in broadcast and media. Stephen Beckett has held senior management roles across a range of industries and has run his own businesses, so he knows what starting one feels like.</p>
      <p>We built this manual because the early paperwork of a business is the same for nearly everyone, and nobody hands you the list. Now you have the list.</p>
      <p>It's free. There's no catch. If it saves you an evening of searching, it's done its job.</p>`;
  }
  function helpHtml() {
    return `<h2>You've got the manual. Here's what we do when you want a hand.</h2>
      <p>Your manual tells you what to set up. If you'd rather not do the technical parts alone, that's our day job.</p>
      <p><strong>Getting set up.</strong> Your website, your business email, and the IT a new business needs from day one. We set it up with you and show you how to look after it, so the upkeep takes next to no time.</p>
      <p><strong>AI training.</strong> How to use AI tools well from the start: what they're good for in a business like yours, and what to leave alone.</p>
      <p>Once you're up and running, there are three more ways we work with businesses.</p>
      <p><strong>Consultancy.</strong> We find the one or two things in your business where AI saves real time or money, then build a working system and hand it over. It could be a simple automation or an app made for you. You don't need to know anything about AI going in.</p>
      <p><strong>Training.</strong> Practical training that gets you and your team using the tools you already pay for, properly. No theory, no lectures.</p>
      <p><strong>Services.</strong> A virtual IT manager. Someone senior keeping an eye on your technology and running your tech projects, without you hiring anyone full time.</p>
      <h2>How it works</h2>
      <ol><li><strong>Discovery call.</strong> A free 45-minute conversation about what's going on in your business.</li>
      <li><strong>Scoping.</strong> We work out what's involved and what it costs before anything paid begins.</li>
      <li><strong>Delivery.</strong> We build, test and refine, and keep to what we agreed.</li>
      <li><strong>Handover.</strong> Plain instructions and proper training, so you aren't calling us for every small change.</li></ol>
      <h2>Start with a conversation</h2>
      <p>The first 45 minutes are free, and you'll be talking to one of us, not a salesperson. If we're not the right people for your problem, we'll say so and point you somewhere better.</p>
      <div class="box"><p><strong>Book a call or send an enquiry:</strong> ${BA.contact}</p><p><strong>Email:</strong> ${BA.email}</p><p style="margin:0">${BA.place}</p></div>`;
  }

  // Plain-English glossary (roadmap #19e). General meanings only, with no figures, which stay in the
  // guides and on the "Figures to check" pages. Only terms that appear in the visitor's guides are printed.
  const GLOSSARY = [
    ["Accounting period", /accounting period/i, "The stretch of time, usually 12 months, that a set of accounts or a tax return covers."],
    ["Annual accounts", /annual accounts/i, "A yearly summary of a business's finances. Companies and LLPs must file theirs at Companies House."],
    ["Articles of association", /articles of association/i, "The rules for how a company is run, agreed when it's set up."],
    ["Bookkeeping", /bookkeeping/i, "Recording the money that comes into and goes out of the business."],
    ["Business plan", /business plan/i, "A written plan of what the business will do, who it's for and how it will make money."],
    ["Business rates", /business rates/i, "A tax on most non-domestic property, such as shops, offices and workshops, collected by the local council."],
    ["Cash flow forecast", /cash ?flow/i, "An estimate of the money coming in and going out of the business, month by month."],
    ["Companies House", /Companies House/, "The UK's registrar of companies, where companies and LLPs are registered and file their accounts and yearly details."],
    ["Confirmation statement", /confirmation statement/i, "A yearly check, filed at Companies House, that a company's or LLP's registered details are up to date."],
    ["Construction Industry Scheme (CIS)", /\bCIS\b|Construction Industry Scheme/, "HMRC's rules for payments from contractors to subcontractors in construction, under which tax may be taken from payments."],
    ["Corporation Tax", /Corporation Tax/i, "The tax a limited company pays on its profits."],
    ["Data protection fee", /data protection fee/i, "A yearly fee that most organisations handling personal information must pay to the ICO, unless they're exempt."],
    ["Director", /\bdirectors?\b/i, "A person legally responsible for running a company."],
    ["Dividend", /dividends?\b/i, "A payment to a company's shareholders out of its profits after Corporation Tax."],
    ["Employer's liability insurance", /employer'?s'? liability/i, "Insurance that most employers must have by law. It covers claims from staff injured or made ill at work."],
    ["EORI number", /\bEORI\b/, "A reference number a business needs to move goods into or out of the UK."],
    ["Franchise", /franchis/i, "A business you run under another company's brand and system, under a franchise agreement, usually paying fees."],
    ["HMRC", /\bHMRC\b/, "HM Revenue and Customs, the UK's tax authority."],
    ["ICO", /\bICO\b|Information Commissioner/, "The Information Commissioner's Office, the UK regulator for data protection."],
    ["Incorporation", /incorporat/i, "Forming a company by registering it at Companies House."],
    ["Invoice", /invoic/i, "A bill sent to a customer that sets out what they owe and when to pay."],
    ["Limited company", /limited compan/i, "A business that is a separate legal body from its owners. The owners' liability is usually limited to what they've put in."],
    ["Limited liability partnership (LLP)", /\bLLPs?\b/, "A partnership whose members have limited liability, registered at Companies House."],
    ["Making Tax Digital", /Making Tax Digital|\bMTD\b/, "HMRC's rules that require digital records, and returns sent using compatible software, for some taxes."],
    ["National Insurance", /National Insurance/i, "Contributions paid by workers, self-employed people and employers, which count towards benefits such as the State Pension."],
    ["Partnership", /partnership/i, "Two or more people running a business together and sharing the profits. In an ordinary partnership each partner is personally responsible for the business's debts."],
    ["PAYE", /\bPAYE\b/, "Pay As You Earn: the system employers use to take Income Tax and National Insurance from staff pay and pass it to HMRC."],
    ["People with significant control (PSC)", /\bPSCs?\b|significant control/i, "The people who own or control a company or LLP. Their details are recorded at Companies House."],
    ["Planning permission", /planning permission/i, "Approval from the local planning authority to build, or to change how a building or land is used."],
    ["Public liability insurance", /public liability/i, "Insurance against claims from members of the public who are hurt, or whose property is damaged, because of your business."],
    ["Registered office", /registered office/i, "The official address of a company or LLP. It's on the public register and official letters are sent there."],
    ["Right to work check", /right to work/i, "The check an employer must make, before someone starts, that they're allowed to work in the UK."],
    ["Self Assessment", /Self Assessment/i, "The system HMRC uses to collect Income Tax that isn't taken at source, including from sole traders and partners, through a yearly tax return."],
    ["SIC code", /\bSIC\b/, "A standard code that describes what a company does, chosen when it's registered."],
    ["Sole trader", /sole trader/i, "A self-employed person who owns and runs the business alone. You and the business are legally the same, so you're personally responsible for its debts."],
    ["Trade mark", /trade ?marks?/i, "A registered sign, such as a name or logo, that marks out your goods or services. Registered with the Intellectual Property Office."],
    ["Trading name", /trading name/i, "A name a business trades under that's different from the owner's name or the company's registered name."],
    ["Unique Taxpayer Reference (UTR)", /\bUTR\b/, "The 10-digit number HMRC gives to people and companies for their tax."],
    ["VAT", /\bVAT\b/, "Value Added Tax, added to the price of most goods and services. Businesses over the registration threshold must register, charge it and send returns."],
    ["Workplace pension", /workplace pension|automatic enrolment|auto-?enrol/i, "A pension that employers must set up for eligible staff and pay into (automatic enrolment)."]
  ];
  // Extra index-only words: everyday topics a reader may look up.
  const INDEX_EXTRA = [
    ["Accountant", /accountants?\b/i], ["Bank account", /bank account/i], ["Contracts", /contracts?\b/i], ["Customers' personal data", /personal data/i],
    ["Domain name", /domain name/i], ["Employing staff", /employ(ing|ees?|ment)\b/i], ["Equipment", /equipment/i], ["Food hygiene", /food hygiene/i],
    ["Funding and loans", /\b(loans?|funding)\b/i], ["Grants", /\bgrants?\b/i], ["Health and safety", /health and safety/i], ["Insurance", /insurance/i],
    ["Lease", /\blease\b/i], ["Licences", /licen[cs]es?\b/i], ["Marketing", /marketing/i], ["Premises", /premises/i], ["Pricing", /pric(e|es|ing)\b/i],
    ["Records", /records?\b/i], ["Terms and conditions", /terms and conditions/i], ["Vehicles", /vehicles?\b|\bvans?\b/i], ["Website", /website/i]
  ];
  const BODIES = [
    ["GOV.UK", "www.gov.uk", "The UK government's website, for most registrations, guidance and forms."],
    ["HM Revenue and Customs (HMRC)", "www.gov.uk/government/organisations/hm-revenue-customs", "Tax, National Insurance, VAT and PAYE."],
    ["Companies House", "www.gov.uk/government/organisations/companies-house", "Registering and running a company or LLP."],
    ["Information Commissioner's Office (ICO)", "ico.org.uk", "Data protection and the data protection fee."],
    ["Intellectual Property Office", "www.gov.uk/government/organisations/intellectual-property-office", "Trade marks, designs and patents."],
    ["Health and Safety Executive (HSE)", "www.hse.gov.uk", "Health and safety at work."],
    ["Acas", "www.acas.org.uk", "Free advice on employing people."],
    ["The Pensions Regulator", "www.thepensionsregulator.gov.uk", "Workplace pensions for employers."],
    ["Your local council", "www.gov.uk/find-local-council", "Business rates, many licences, planning and food business registration."]
  ];
  const NATION_BODIES = {
    sco: ["Business Gateway (Scotland)", "www.bgateway.com", "Free business support in Scotland."],
    wal: ["Business Wales", "businesswales.gov.wales", "Free business support in Wales."],
    ni: ["NI Business Info", "www.nibusinessinfo.co.uk", "Official business information for Northern Ireland."]
  };

  // ---------- guide text ----------
  // Author-facing parts of a guide are left out of the printed copy: the "Figures to verify" notes
  // (gathered at the back instead), worked examples used for testing, and the repeated one-line
  // disclaimer (it's on the "Read this first" page and the cover).
  function cleanGuide(src) {
    const out = []; let skip = false;
    src.split("\n").forEach((l) => {
      if (/^##\s/.test(l)) skip = /^##\s+(Figures to verify|Worked examples)/i.test(l);
      if (skip) return;
      if (/^\*General information only[^*]*\*\s*$/.test(l.trim())) return;
      out.push(l);
    });
    return out.join("\n");
  }
  // The essentials version of a guide, for the quick start (D-026): its title, when to do it, the
  // figures date, the steps as a numbered list of their headings, and its checklist. Overviews and
  // decision guides have no numbered steps, so they keep their first section instead.
  function essentials(src) {
    const head = [], steps = [], ticks = [], firstSec = [];
    let sec = "", firstName = null, past = false;
    src.split("\n").forEach((l) => {
      if (/^#\s/.test(l)) { head.push(l); return; }
      if (/^\*\*(When to do this|Costs and figures as at)/.test(l.trim())) { head.push(l.trim()); return; }
      if (/^##\s/.test(l)) {
        sec = l;
        if (firstName === null) { if (!/Figures to verify|Worked examples/i.test(l)) firstName = l; } else past = true;
        return;
      }
      if (firstName !== null && !past && sec === firstName) firstSec.push(l);
      const m = /^###\s+Step\s*\d+[.:)]?\s*(.*)/i.exec(l);
      if (m) steps.push(m[1].trim());
      else if (/^\s*[-*]\s+\[( |x)\]\s+/.test(l)) ticks.push(l.trim());
    });
    let out = head.join("\n\n") + "\n\n";
    if (steps.length) out += "## The steps\n\n" + steps.map((t, i) => (i + 1) + ". " + t).join("\n") + "\n\n";
    else if (firstSec.length) out += firstName + "\n\n" + firstSec.join("\n") + "\n\n";
    if (ticks.length) out += "## Checklist\n\n" + ticks.join("\n") + "\n\n";
    return out + "*The full guide, with costs, common mistakes and official links, is in the full manual.*";
  }
  function section(src, re) {
    const L = src.split("\n"), out = []; let on = false;
    L.forEach((l) => { if (/^##\s/.test(l)) on = re.test(l); else if (on) out.push(l); });
    return out.join("\n");
  }

  // ---------- the book ----------
  function bookHtml(H) {
    const { m, st, D, M, GUIDES, md, variantText, nationHtml, calendarAppendix, figuresAppendix } = H;
    const cover = st.cover || {}, made = today();
    const items = [], toc = [];
    // A checkpoint with no text of its own is a marker: listed on its phase page, with no page of its own.
    const blank = (x) => x.kind === "checkpoint" && !GUIDES[x.id];
    m.phases.forEach((p) => p.items.forEach((x) => { if (x.kind !== "hub" && !blank(x)) items.push(Object.assign({ phase: p.phase }, x)); }));
    const order = {}; items.forEach((x, i) => { order[x.id] = i; });
    const pgs = (ids) => ids.slice().sort((a, b) => order[a] - order[b]).map((id) => pg(gid(id))).join(", ");
    const texts = {};
    const ess = st.mode === "quick";
    items.forEach((x) => { if (GUIDES[x.id]) { const t = cleanGuide(variantText(x.id, GUIDES[x.id], m).text); texts[x.id] = ess ? essentials(t) : t; } });
    const sect = (id, title, inner, cls) => { toc.push({ id, title, level: 0 }); return `<section class="sect ${cls || ""}" id="${id}"><h1>${esc(title)}</h1>${inner}</section>`; };
    const link = (x) => `<a href="#${gid(x.id)}">${esc(x.id)} ${esc(x.title)}</a>`;

    // Cover
    const name = (cover.name || "").trim(), owner = (cover.owner || "").trim(), place = (cover.place || "").trim();
    const coverHtml = `<section class="cover"><div class="band">
        <img src="${H.logoDark}" alt="Barely Artificial">
        <p class="kick">// your ${ess ? "essentials" : "set-up"} manual</p>
        <h1>${esc(name || "Your business")}</h1>
        <p class="lede">Every step to set up and run ${name ? "the business" : "your business"}, in the order you'll need them.</p></div>
      <div class="facts">${owner ? `<p><span>Prepared for</span>${esc(owner)}</p>` : ""}${place ? `<p><span>Where</span>${esc(place)}</p>` : ""}
        <p><span>Made on</span>${esc(made)}</p><p><span>Figures as at</span>${FIG_DATE} (check them before you act)</p>
        <p><span>Inside</span>${items.length} guides in ${m.phases.length} phases</p>
        ${ess ? `<p class="prov">Essentials version: made from the quick-start questions. Each guide is shown in short form. For every guide in full, answer the rest of the questions in BarelyStarted and make a new copy.</p>` : ""}
        ${m.provisional ? `<p class="prov">Provisional: some of your answers were "not sure" or your structure is still undecided, so this manual includes extra guides to be safe. Each one is marked "Check whether this applies".</p>` : ""}</div>
      <div class="foot"><p><strong>Made with BarelyStarted by Barely Artificial</strong>, a business consultancy in ${BA.place}.</p><p>${BA.contact} · ${BA.email}</p><p>General information only. Not legal, tax or financial advice.</p></div></section>`;

    // Front pages
    const readFirst = sect("read-first", "Read this first", disclaimerHtml());
    toc.push({ id: "contents", title: "Contents", level: 0 });
    let front = "";
    front += sect("about", "About this manual", `<p>This is your own set-up manual, put together from the answers you gave BarelyStarted. It covers the steps that apply to the business you described, in the order you'll need them, from first decisions to the yearly routine once you're trading.</p>
      <h2>How it's organised</h2>
      <p>The guides are grouped into ${m.phases.length} phases. Each phase starts with a page listing what's in it. ${ess ? "This is the essentials version, so each guide is shown in short form: when to do it, the list of steps, and a checklist to tick off. In the full manual every guide starts on a new page and also covers:" : "Every guide starts on a new page and follows the same pattern:"}</p>
      <ol><li><strong>When to do it</strong>, and whether it's right for you.</li><li><strong>What you need</strong> before you start, and what it costs and how long it takes.</li><li><strong>Step by step:</strong> numbered steps to follow.</li><li><strong>Common mistakes</strong> and what happens if you get it wrong.</li><li><strong>Related guides, official links and a checklist</strong> to tick off.</li></ol>
      <h2>How to use it</h2>
      <ul><li>Start with <strong>Start here</strong> on page ${pgInline("start-here")}: the first things to do, and anything you must do before you trade.</li>
      <li>Work through the phases in order. Tick the boxes as you go${ess ? "." : "; the <strong>master checklist</strong> at the back gathers every tick list in one place."}</li>
      <li>Check every figure before you act. Fees and thresholds change, often each April. The <strong>Figures to check</strong> pages list them.</li>
      <li>Use the <strong>contents</strong>, the <strong>glossary</strong> and the <strong>index</strong> to find things, and the <strong>notes</strong> pages at the back for your own reminders.</li></ul>
      <h2>Who we are</h2>${whoWeAreHtml()}`);

    // Start here (#19c)
    let sh = "";
    if (ess) {
      sh += `<div class="box"><p><strong>This is your essentials manual.</strong> It's made from the quick-start questions, so it covers the main steps for your business in short form.${H.notAsked && H.notAsked.length ? ` Not asked about yet: ${H.notAsked.map(esc).join("; ")}.` : ""} Answer the rest of the questions in BarelyStarted for every guide in full.</p></div>
        <h2>Check these legal duties too</h2><p>The quick start didn't ask about them, and they apply to many new businesses:</p>
        <ul><li>If you keep personal details of customers, staff or suppliers, you'll probably need to pay the ICO's data protection fee (Guide 12.3).</li>
        <li>You must register for VAT if your taxable turnover goes over the threshold (Guides 4.3 and 4.4).</li>
        <li>If you use a vehicle for work, its insurance must cover business use (Guide 7.2).</li>
        <li>If you import or export goods, you'll usually need an EORI number (Guide 21.3).</li></ul>`;
    }
    if (m.blockers.length) sh += `<h2>Don't start trading until</h2><ul>${m.blockers.map((b) => `<li>${esc(b.text)}</li>`).join("")}</ul>`;
    m.banners.forEach((b) => { sh += `<div class="warn">${esc(b)}</div>`; });
    let first = items.filter((x) => x.flags.includes("Do this first"));
    if (first.length < 5) first = first.concat(items.filter((x) => !first.includes(x) && x.kind !== "checkpoint").slice(0, 6 - first.length));
    sh += `<h2>Your first steps</h2><p>Do these first, in this order.</p><ol class="refs">${first.map((x) => `<li>${link(x)} ${pg(gid(x.id))}</li>`).join("")}</ol>`;
    const decs = items.filter((x) => x.kind === "dec"), done = decs.filter((x) => st.t && st.t[x.id]);
    const open = decs.filter((x) => !done.includes(x));
    if (open.length) sh += `<h2>Decisions still to make</h2><p>Each has a guide to help you decide.</p><ul class="refs">${open.map((x) => `<li>${link(x)} ${pg(gid(x.id))}</li>`).join("")}</ul>`;
    sh += `<h2>Before you act on any figure</h2><p>Check it against the official source. The figures in this manual are as at ${FIG_DATE} at the latest.</p>`;
    front += sect("start-here", "Start here", sh);

    // What you told us (#19a)
    let told = `<p>This manual is based on these answers. If any are wrong, change them in BarelyStarted and make a new copy. An adviser can use this page to see what the manual assumes.</p>`;
    if (name || owner || place) told += `<h2>Your details</h2><table><tr><th>Business name</th><td>${esc(name || "Not given")}</td></tr><tr><th>Your name</th><td>${esc(owner || "Not given")}</td></tr><tr><th>Town or area</th><td>${esc(place || "Not given")}</td></tr></table>`;
    D.sections.forEach((s) => {
      const qs = M.visibleQuestions(st, s.id).filter((q) => q.type !== "flow" && q.type !== "per_decision");
      if (!qs.length) return;
      told += `<h2>${esc(s.title)}</h2><table>${qs.map((q) => `<tr><th>${esc(q.text)}</th><td>${esc(answerText(q, st))}</td></tr>`).join("")}</table>`;
    });
    const ran = Object.keys(st.t || {});
    if (ran.length) told += `<h2>Decisions you worked through</h2><ul>${ran.map((id) => `<li>${esc(H.toolTitle(id))}</li>`).join("")}</ul>`;
    front += sect("told-us", "What you told us", told);

    // The guides, phase by phase
    let body = "";
    m.phases.forEach((p) => {
      const pid = "phase" + p.phase;
      const tocP = { id: pid, title: `Phase ${p.phase}: ${p.name}`, level: 0, kids: [] };
      toc.push(tocP);
      let list = "", inList = false;
      p.items.forEach((x) => {
        if (x.kind === "hub") { if (inList) list += "</ul>"; list += `<h3>${esc(x.title)}</h3><ul class="refs">`; inList = true; return; }
        if (!inList) { list += `<ul class="refs">`; inList = true; }
        list += blank(x) ? `<li>Checkpoint: ${esc(x.title)}</li>` : `<li>${link(x)} ${pg(gid(x.id))}</li>`;
      });
      if (inList) list += "</ul>";
      const n = p.items.filter((x) => x.kind !== "hub" && !blank(x)).length;
      body += `<section class="phase" id="${pid}"><p class="kick">// phase ${p.phase}</p><h1>Phase ${p.phase}: ${esc(p.name)}</h1><p>${n} ${n === 1 ? "guide" : "guides"} in this phase, each starting on a new page.</p>${list}</section>`;
      p.items.forEach((x) => {
        if (x.kind === "hub" || blank(x)) return;
        tocP.kids.push({ id: gid(x.id), title: `${x.id} ${x.title}` });
        const flags = x.flags.length ? `<div class="warn">${x.flags.map(esc).join(" · ")}${x.flags.includes("Structure needed") ? ". Decide your legal structure first (Guide 3.2). This step differs by structure." : ""}</div>` : "";
        if (texts[x.id]) body += `<article class="gd${ess ? " ess" : ""}" id="${gid(x.id)}">${flags}${nationHtml(GUIDES[x.id], m.S.nation)}${md(texts[x.id])}</article>`;
        else body += `<article class="gd" id="${gid(x.id)}"><h1>${esc(x.id)} ${esc(x.title)}</h1>${flags}<p>The full text of this guide isn't available yet.</p></article>`;
      });
    });

    // Back pages
    let back = "";
    const cal = calendarAppendix(m);
    if (cal) back += sect("calendar", "Your master calendar", cal.replace(/^<div[^>]*>\s*<h1[^>]*>[^<]*<\/h1>/, "").replace(/<\/div>\s*$/, ""));
    let cl = "", nTicks = 0;
    items.forEach((x) => {
      if (!texts[x.id]) return;
      const ticks = texts[x.id].split("\n").filter((l) => /^\s*[-*]\s+\[( |x)\]\s+/.test(l));
      if (!ticks.length) return;
      nTicks += ticks.length;
      cl += `<div class="cl"><h3>${link(x)} ${pg(gid(x.id))}</h3>${md(ticks.join("\n"))}</div>`;
    });
    if (cl && !ess) back += sect("checklist", "Master checklist", `<p>Every tick list from your guides in one place (${nTicks} items), in the order you'll need them. The page number shows where each guide starts.</p>${cl}`);
    const fig = figuresAppendix(m);
    if (fig) back += sect("figures", "Figures to check", fig.replace(/^<div[^>]*>\s*<h1[^>]*>[^<]*<\/h1>/, "").replace(/<\/div>\s*$/, ""));

    // Official contacts (#19f)
    const nations = (m.S.nation || []).concat(st.u && st.u.includes("nation") ? ["sco", "wal", "ni"] : []);
    const bodies = BODIES.concat(Object.keys(NATION_BODIES).filter((k) => nations.includes(k)).map((k) => NATION_BODIES[k]));
    let oc = `<p>The main official bodies for a new business. Type the address into your browser, or search for the name.</p><table><tr><th>Organisation</th><th>Website</th><th>For</th></tr>${bodies.map((b) => `<tr><td>${esc(b[0])}</td><td>${esc(b[1])}</td><td>${esc(b[2])}</td></tr>`).join("")}</table>`;
    const named = {};
    items.forEach((x) => {
      if (!texts[x.id]) return;
      section(GUIDES[x.id], /^##\s+(Official links|Related guides, links and checklist)/i).split(/;|\n/).map((t) => t.replace(/^\s*[-*]\s+/, "").replace(/\*\*/g, "").trim()).filter((t) => t && !/^\[/.test(t)).forEach((t) => {
        // Group by organisation: the part before a colon ("HMRC: PAYE dates") or a leading
        // abbreviation ("ACAS Code of Practice"). Anything else is a topic, not an organisation.
        const c = /^([^:()]{2,45}):/.exec(t), a = /^([A-Z][A-Z.&]{1,9})\b/.exec(t);
        const org = c ? c[1].trim() : a ? a[1] : null;
        if (!org) return;
        const k = org.toLowerCase().replace(/^the /, "");
        (named[k] = named[k] || { t: org, ids: [] }).ids.includes(x.id) || named[k].ids.push(x.id);
      });
    });
    const nl = Object.values(named).sort((a, b) => a.t.localeCompare(b.t, "en-GB", { sensitivity: "base" }));
    if (nl.length) oc += `<h2>Organisations named in your guides</h2><p>Each guide's "Official links" section says which of their pages to look at. The page numbers show those guides.</p><ul class="ix">${nl.map((o) => `<li>${esc(o.t)} ${pgs(o.ids)}</li>`).join("")}</ul>`;
    back += sect("contacts", "Official contacts and links", oc);

    // Glossary (#19e) and index
    const all = Object.values(texts).join("\n");
    const gl = GLOSSARY.filter((g) => g[1].test(all));
    if (gl.length) back += sect("glossary", "Glossary", `<p>Plain-English meanings of terms used in your guides.</p><dl>${gl.map((g) => `<dt>${esc(g[0])}</dt><dd>${esc(g[2])}</dd>`).join("")}</dl>`);
    const terms = gl.map((g) => [g[0], g[1]]).concat(INDEX_EXTRA).concat(items.filter((x) => texts[x.id]).map((x) => [shortTitle(x.title), null, x]));
    const idx = [];
    terms.forEach(([label, re, own]) => {
      let ids;
      if (own) ids = [own.id];
      else {
        const inTitle = items.filter((x) => texts[x.id] && re.test(x.title)).map((x) => x.id);
        const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
        const often = items.filter((x) => texts[x.id] && !inTitle.includes(x.id) && ((texts[x.id].match(g) || []).length >= 3)).map((x) => x.id);
        ids = inTitle.concat(often).slice(0, 8);
      }
      if (ids.length) idx.push({ label, ids });
    });
    idx.sort((a, b) => a.label.localeCompare(b.label, "en-GB", { sensitivity: "base" }));
    let letter = "", ix = "";
    idx.forEach((e) => {
      const L = e.label[0].toUpperCase();
      if (L !== letter) { ix += `${letter ? "</ul>" : ""}<h3>${esc(L)}</h3><ul class="ix">`; letter = L; }
      ix += `<li>${esc(e.label)} ${pgs(e.ids)}</li>`;
    });
    if (ix) back += sect("index", "Index", `<p>Page numbers show where the guide that covers each topic starts.</p><div class="cols">${ix}</ul></div>`);

    back += sect("legal", "Disclaimer, privacy and copyright", `<h2>Disclaimer</h2>${disclaimerHtml()}<h2>Privacy notice</h2>${privacyHtml()}<h2>Copyright</h2>${copyrightHtml()}`, "legal");
    back += sect("help", "How we can help", helpHtml());
    const lines = "<div class=\"line\"></div>".repeat(26);
    toc.push({ id: "notes", title: "Notes", level: 0 });
    back += `<section class="sect notes" id="notes"><h1>Notes</h1>${lines}</section><section class="sect notes"><h1 class="cont">Notes</h1>${lines}</section>`;

    // Contents (#19g: every entry is a link, so it can be clicked in the PDF too)
    const tocHtml = `<section class="sect toc" id="contents"><h1>Contents</h1><ol>${toc.filter((t) => t.id !== "contents").map((t) => `<li class="l0"><a href="#${t.id}">${esc(t.title)}<span class="n" data-pg="${t.id}">${PH}</span></a>${t.kids ? `<ol>${t.kids.map((k) => `<li><a href="#${k.id}">${esc(k.title)}<span class="n" data-pg="${k.id}">${PH}</span></a></li>`).join("")}</ol>` : ""}</li>`).join("")}</ol></section>`;
    const foot = [name || "Your business manual", "made " + made, "figures as at " + FIG_DATE].join(" · ");
    return { html: coverHtml + readFirst + tocHtml + front + body + back, foot, title: (name ? name + " " : "My ") + "set-up manual" };
  }
  function pgInline(id) { return `<a class="pg" href="#${id}" data-pg="${id}">${PH}</a>`; }
  function shortTitle(t) { return String(t).replace(/^How to /i, "").replace(/\s*\(UK\)\s*$/i, "").replace(/^./, (c) => c.toUpperCase()); }
  function answerText(q, st) {
    if (st.u.includes(q.sets)) return "Not sure";
    const v = st.a[q.sets];
    if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) return Array.isArray(v) ? "None" : "Not answered";
    const lab = (x) => { const o = (q.opts || []).find((o) => o[0] === x); return o ? o[1] : String(x).replace(/_/g, " "); };
    if (q.type === "bool") return v === true ? "Yes" : v === false ? "No" : String(v);
    if (q.type === "date") { const d = new Date(v + "T12:00:00"); return isNaN(d) ? v : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
    if (Array.isArray(v)) return v.map(lab).join(", ");
    return lab(v);
  }

  // ---------- styles for the printed pages ----------
  function bookCss(foot) {
    const cssStr = (s) => '"' + String(s).replace(/["\\]/g, "\\$&").replace(/[\r\n]+/g, " ") + '"';
    const mono = '"Share Tech Mono", monospace';
    return `
@page { size: A4; margin: 17mm 15mm 19mm 15mm;
  @top-left { content: "BarelyStarted"; font: 8pt ${mono}; color: #0284C7; vertical-align: bottom; padding-bottom: 2.5mm; }
  @top-right { content: string(guide); font: 8pt ${mono}; color: #64748B; vertical-align: bottom; padding-bottom: 2.5mm; width: 80%; text-align: right; }
  @bottom-left { content: ${cssStr(foot)}; font: 7.5pt ${mono}; color: #475569; vertical-align: top; padding-top: 2.5mm; border-top: 0.6pt solid #0284C7; width: 80%; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 600 9pt "Rajdhani", sans-serif; color: #0C4A6E; vertical-align: top; padding-top: 2mm; border-top: 0.6pt solid #0284C7; }
}
@page cover { margin: 0; @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; border: 0; } @bottom-right { content: none; border: 0; } }
html, body { background: #fff; color: #111827; }
body { font-family: "Rajdhani", sans-serif; font-size: 11pt; line-height: 1.32; margin: 0; }
h1 { string-set: guide content(text); font-size: 19pt; line-height: 1.12; color: #0C4A6E; margin: 0 0 3mm; font-weight: 700; }
h1.cont { string-set: none; }
h2 { font-size: 13.5pt; line-height: 1.2; color: #0C4A6E; margin: 5mm 0 1.8mm; padding-bottom: 0.8mm; border-bottom: 0.6pt solid #7DD3FC; break-after: avoid; font-weight: 700; }
h3 { font-size: 11.5pt; color: #0C4A6E; margin: 3.5mm 0 1mm; break-after: avoid; font-weight: 700; }
h4 { font-size: 11pt; margin: 3mm 0 1mm; break-after: avoid; }
p { margin: 0 0 2mm; orphans: 2; widows: 2; }
ul, ol { margin: 0 0 2.2mm; padding-left: 6mm; } li { margin: 0 0 0.7mm; }
strong { font-weight: 700; }
table { border-collapse: collapse; width: 100%; font-size: 9.5pt; line-height: 1.25; margin: 1mm 0 3mm; }
th, td { border: 0.5pt solid #94A3B8; padding: 1mm 1.6mm; text-align: left; vertical-align: top; }
th { background: #E0F2FE; color: #0C4A6E; font-weight: 700; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
tr { break-inside: avoid; }
hr { border: 0; border-top: 0.5pt solid #CBD5E1; margin: 3mm 0; }
a { color: #0C4A6E; text-decoration: none; }
code { font-family: ${mono}; font-size: 9pt; }
input[type=checkbox] { -webkit-appearance: none; appearance: none; width: 3.4mm; height: 3.4mm; border: 0.8pt solid #334155; border-radius: 0.6mm; margin: 0 1.8mm 0 0; vertical-align: -0.5mm; background: #fff; }
.warn { border: 0.5pt solid #CBD5E1; border-left: 2.5pt solid #B45309; padding: 2mm 3mm; margin: 0 0 3mm; font-size: 10pt; }
.warn ul { margin: 1mm 0 0; }
.meta { color: #475569; font-size: 9.5pt; }
.kick { font-family: ${mono}; color: #0284C7; font-size: 9pt; margin: 0 0 1.5mm; }
.box { border: 0.6pt solid #0284C7; border-radius: 2mm; padding: 3mm 4mm; margin: 2mm 0 4mm; }
.sect, .phase, .gd { break-before: page; }
.gd h1 { font-size: 17pt; }
.gd.ess { break-before: auto; border-top: 0.8pt solid #0284C7; padding-top: 4mm; margin-top: 7mm; }
.phase + .gd.ess { border-top: 0; margin-top: 0; }
.gd.ess h1 { font-size: 15pt; }
.phase h1 { font-size: 24pt; margin-bottom: 4mm; }
.phase { padding-top: 10mm; }
.phase h3 { margin-top: 5mm; }
[data-pg] { color: transparent; }
a.pg { color: #0C4A6E; font-weight: 700; }
ul.refs, ol.refs { padding-left: 6mm; }
.toc ol { list-style: none; padding: 0; margin: 0; }
.toc li.l0 { margin: 2.2mm 0 0.8mm; font-weight: 700; font-size: 11.5pt; }
.toc li.l0 > ol { font-weight: 400; font-size: 10pt; margin-top: 0.8mm; }
.toc li li { padding-left: 5mm; margin: 0; }
.toc a { display: block; color: #111827; border-bottom: 0.4pt dotted #94A3B8; padding: 0.4mm 0; }
.toc a .n { float: right; color: #0C4A6E; font-weight: 700; padding-left: 3mm; }
.toc a .n[data-pg] { color: transparent; }
.cl h3 { font-size: 10.5pt; margin: 3mm 0 0.5mm; }
.cl ul { margin-bottom: 1mm; }
dl { margin: 0; } dt { font-weight: 700; color: #0C4A6E; margin-top: 2mm; break-after: avoid; } dd { margin: 0 0 0 5mm; }
.cols { column-count: 2; column-gap: 8mm; font-size: 10pt; }
.cols h3 { margin: 2mm 0 0.5mm; break-after: avoid; }
ul.ix { list-style: none; padding: 0; margin: 0; } ul.ix li { margin: 0 0 0.5mm; }
.legal { font-size: 10pt; } .legal h3 { font-size: 10.5pt; margin-top: 2.5mm; }
.notes .line { height: 8.6mm; border-bottom: 0.5pt solid #CBD5E1; }
.cover { page: cover; height: 296mm; position: relative; overflow: hidden; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.cover .band { background: #0C4A6E; color: #fff; padding: 16mm 18mm 14mm; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.cover .band img { width: 62mm; display: block; margin-bottom: 30mm; }
.cover .band .kick { color: #7DD3FC; font-size: 11pt; }
.cover h1 { color: #fff; font-size: 36pt; margin: 0 0 4mm; }
.cover .lede { font-size: 15pt; color: #E0F2FE; margin: 0; }
.cover .facts { padding: 12mm 18mm 0; font-size: 12.5pt; }
.cover .facts p { margin: 0 0 2.5mm; }
.cover .facts span { display: inline-block; width: 38mm; font-family: ${mono}; font-size: 9.5pt; color: #0284C7; }
.cover .prov { margin-top: 5mm !important; border-left: 2.5pt solid #B45309; padding-left: 3mm; font-size: 11pt; }
.cover .foot { position: absolute; left: 18mm; right: 18mm; bottom: 16mm; border-top: 0.8pt solid #0284C7; padding-top: 4mm; font-size: 10.5pt; }
.cover .foot p { margin: 0 0 1mm; }
`;
  }

  // ---------- the new tab ----------
  // Runs inside the new tab. Kept free of outside variables because it is copied in as text.
  async function runner() {
    const cfg = window.BS_BOOK;
    const msg = document.getElementById("bs-msg");
    // On a narrow screen, shrink the A4 pages (794px wide) to fit, so nothing is cut off. Screen only:
    // the zoom sits inside @media screen, so printing and the PDF stay full size. It is applied only
    // once the pages are laid out, because Paged.js measures the pages and a zoom changes the result.
    const fit = () => { const z = Math.min(1, (document.documentElement.clientWidth - 16) / 794); document.documentElement.style.setProperty("--bs-fit", z > 0 ? String(z) : "1"); };
    // A browser pauses animation frames in a tab that isn't on screen, and the layout waits on them.
    // Fall back to timers while the tab is hidden so the work carries on.
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (f) => (document.hidden ? setTimeout(() => f(performance.now()), 0) : raf(f));
    try { await document.fonts.ready; } catch (e) { /* carry on with fallback fonts */ }
    const t0 = performance.now();
    let n = 0;
    try {
      const pv = new (window.PagedModule || window.Paged).Previewer();
      pv.on("page", () => { n++; if (n % 4 === 0) msg.textContent = "Laying out page " + n + "…"; });
      await pv.preview(document.getElementById("bs-book").content, [{ [location.href.split("#")[0] + "#book.css"]: cfg.css }], document.getElementById("bs-pages"));
      // Fill in the page numbers: the page each target starts on (its first piece, if it was split).
      const at = {};
      document.querySelectorAll(".pagedjs_page [id]").forEach((el) => { if (!(el.id in at)) at[el.id] = el.closest(".pagedjs_page").dataset.pageNumber; });
      document.querySelectorAll("[data-pg]").forEach((el) => { el.textContent = at[el.getAttribute("data-pg")] || "–"; el.removeAttribute("data-pg"); });
      const pages = document.querySelectorAll(".pagedjs_page").length;
      document.getElementById("bs-status").hidden = true;
      document.getElementById("bs-count").textContent = pages;
      document.getElementById("bs-bar").hidden = false;
      fit();
      window.addEventListener("resize", fit);
      document.getElementById("bs-print").focus();
      window.BS_DONE = { pages, seconds: Math.round((performance.now() - t0) / 100) / 10 };
    } catch (e) {
      msg.textContent = "Sorry, the pages didn't finish laying out. Close this tab and try again. If it happens again, use \"Read it on screen\" in BarelyStarted instead.";
      window.BS_DONE = { error: String((e && e.message) || e) };
    }
  }

  // Example manual pages (roadmap #20), shown inside the app. Built from an example business with the
  // same code as the real manual, so they never go out of date. Page numbers need the full layout,
  // so they are left out and the captions say so.
  function sampleDoc(H, x) {
    H.st.cover = { name: x.label };
    const b = bookHtml(H);
    const html = b.html.replace(/(,\s*)?<a class="pg" href="#[^"]*" data-pg="[^"]*">888<\/a>/g, "").replace(/<span class="n" data-pg="[^"]*">888<\/span>/g, "");
    const t = document.createElement("template"); t.innerHTML = html;
    const R = t.content, pick = (sel) => { const e = R.querySelector(sel); return e ? e.outerHTML : ""; };
    const g = R.querySelector("#" + gid(x.guide)), gTitle = g && g.querySelector("h1") ? g.querySelector("h1").textContent : x.guide;
    const cl = R.querySelector("#checklist");
    const clHtml = cl ? `<section class="sect"><h1>Master checklist</h1><p>The first part of this business's master checklist. The whole list has ${cl.querySelectorAll("input").length} items.</p>${[...cl.querySelectorAll(".cl")].slice(0, 3).map((e) => e.outerHTML).join("")}</section>` : "";
    const sheets = [["The cover", pick(".cover"), "c"], ["The contents. The real manual gives the page number for every entry.", pick("#contents")], ["Start here", pick("#start-here")],
      ["One guide in full: " + gTitle, g ? g.outerHTML : ""], ["Part of the master checklist", clHtml], ["The index. The real manual gives the page numbers for every topic.", pick("#index")]];
    return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>${H.fonts}${bookCss(b.foot)}
body { background: #E2E8F0; margin: 0; padding: 4px 0 24px; }
.cap { max-width: 210mm; margin: 20px auto 6px; font: 600 15px "Rajdhani", sans-serif; color: #334155; padding: 0 8px; box-sizing: border-box; }
.sheet { position: relative; width: 210mm; min-height: 297mm; margin: 0 auto; background: #fff; box-shadow: 0 1px 6px rgba(15,23,42,.25); padding: 17mm 15mm; box-sizing: border-box; overflow: hidden; }
.sheet.c { padding: 0; }
.sheet::after { content: "SAMPLE"; position: absolute; top: 6mm; right: 8mm; font: 700 10pt "Share Tech Mono", monospace; color: #B45309; background: #fff; border: 1.2pt solid #B45309; padding: 0.5mm 2.5mm; border-radius: 1.5mm; letter-spacing: .12em; }
.sheet .sect, .sheet .gd { break-before: auto; }
@media (max-width: 820px) { .sheet { width: auto; min-height: 0; margin: 0 6px; padding: 14mm 5mm 8mm; } .sheet.c { padding: 0; } .sheet .cover { height: auto; padding-bottom: 46mm; } .cols { column-count: 1; } }
</style></head><body>${sheets.filter((p) => p[1]).map((p) => `<p class="cap">${esc(p[0])}</p><div class="sheet ${p[2] || ""}">${p[1]}</div>`).join("")}</body></html>`;
  }

  function documentHtml() {
    const H = window.MainUI.bookParts();
    const b = bookHtml(H);
    const cfg = JSON.stringify({ css: bookCss(b.foot) }).replace(/</g, "\\u003c");
    const S = "script";
    return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(b.title)}</title>
<style>${H.fonts}
body { margin: 0; background: #E2E8F0; font-family: "Rajdhani", system-ui, sans-serif; }
.bs-ui { position: sticky; top: 0; z-index: 10; background: #0C4A6E; color: #fff; padding: 12px 18px; font-size: 17px; line-height: 1.4; box-shadow: 0 2px 8px rgba(0,0,0,.2); }
.bs-ui[hidden] { display: none; }
.bs-ui b { font-weight: 700; }
.bs-ui button { font: 700 17px "Rajdhani", sans-serif; background: #7DD3FC; color: #0C4A6E; border: 0; border-radius: 8px; padding: 8px 16px; cursor: pointer; margin: 6px 10px 6px 0; }
.bs-ui button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
.bs-ui details { margin-top: 4px; } .bs-ui summary { cursor: pointer; text-decoration: underline; }
.bs-ui ol { margin: 6px 0 4px; padding-left: 22px; max-width: 820px; } .bs-ui li { margin-bottom: 4px; }
.bs-ui .k { font-family: "Share Tech Mono", monospace; color: #7DD3FC; font-size: 14px; }
@media screen { .pagedjs_pages { display: flex; flex-direction: column; align-items: flex-start; padding: 16px 0 40px; zoom: var(--bs-fit, 1); } .pagedjs_page { background: #fff; box-shadow: 0 1px 6px rgba(15,23,42,.25); margin: 0 auto 14px; } }
@media print { .bs-ui { display: none !important; } body { background: #fff; } }
</style>
<${S}>window.BS_BOOK = ${cfg};</${S}>
<${S}>${H.pagedSrc}</${S}>
</head><body>
<div class="bs-ui" id="bs-status" role="status" aria-live="polite"><span class="k">// making your printable manual</span><br><b id="bs-msg">Getting your pages ready…</b><br>A typical manual takes about a minute, a large one two or three. Keep this tab open and on screen until it finishes.</div>
<div class="bs-ui" id="bs-bar" hidden><span class="k">// your manual is ready</span><br><b><span id="bs-count"></span> A4 pages.</b> Check it below, then print it or save it as a PDF.<br>
<button type="button" id="bs-print" onclick="window.print()">Print or save as PDF</button>
<details><summary>How to save it as a PDF</summary><ol>
<li>Press <b>Print or save as PDF</b>. Your browser's print window opens.</li>
<li>To keep a copy on your computer, set <b>Destination</b> (or <b>Printer</b>) to <b>Save as PDF</b>, then press <b>Save</b>. On a Mac, use the <b>PDF</b> button at the bottom of the print window. On a phone, choose <b>Print</b> from the share menu, then save or share it as a PDF.</li>
<li>Leave paper size on <b>A4</b> and scale at <b>100%</b>. Under <b>More settings</b>, turn on <b>Background graphics</b> so the cover prints in colour. If you see <b>Headers and footers</b>, turn it off: the manual has its own page numbers.</li>
<li>To print just part of it, type page numbers under <b>Pages</b>. The contents page lists them.</li>
<li>The PDF can be large (about 9 MB for 500 pages), so give it a moment to save.</li>
</ol></details></div>
<template id="bs-book">${b.html}</template>
<div id="bs-pages"></div>
<${S}>(${runner.toString()})();</${S}>
</body></html>`;
  }

  // Opens the manual in a new tab. A pop-up blocker can refuse a new tab, so the caller gets the
  // address back to offer as an ordinary link instead.
  function open() {
    const url = URL.createObjectURL(new Blob([documentHtml()], { type: "text/html" }));
    const w = window.open(url, "_blank");
    return { url, opened: !!w };
  }

  window.BSBook = { open, documentHtml, sampleDoc, essentials, privacyHtml, disclaimerHtml, copyrightHtml, FIG_DATE };
})();
