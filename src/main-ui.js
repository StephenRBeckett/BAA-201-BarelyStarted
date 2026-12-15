/* Stage 3 user interface: questionnaire steps and the manual contents screen. */
(function () {
  "use strict";
  const M = window.Main, TU = () => window.ToolUI;
  const MAINDATA = MAIN;
  const D = MAINDATA.data, C = MAINDATA.cat;
  M.init(D, C, DATA.tools, DATA.facts);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const st = M.newState();
  st.cover = {};
  st.mode = "full";
  const DEV = !!window.BS_DEV;
  const ui = { step: "A", structMode: null, g24: null, openTool: null, scenario: "", started: DEV, counts: null, sideOpen: false, toolAuto: true, toolEdit: {}, toolSkip: {}, scrollTool: false, ack: false, ackErr: false, bookUrl: null };
  const secTitle = {};
  D.sections.forEach((s) => { secTitle[s.id] = s.title; });
  secTitle.T = "Decision tools for you";
  secTitle.R = "Your manual";

  // ---------- quick start (roadmap #6, D-009, D-026) ----------
  // The quick start asks only the questions that change the manual most. Its manual shows every
  // guide that applies in short form (the "essentials"). "Add more detail" switches to the full
  // questionnaire, keeping every answer. Legal structure (section B) is the twelfth question.
  const QUICK_Q = ["A1", "A2", "A3", "A5", "A6", "A7", "A9", "A10", "C1", "C3", "E3"];
  const quick = () => st.mode === "quick";
  function shownQuestions(sec, s) {
    const S0 = s || st;
    return M.visibleQuestions(S0, sec).filter((q) => S0.mode !== "quick" || QUICK_Q.includes(q.id));
  }
  function stepList() {
    const out = [];
    if (quick()) {
      ["A", "B", "C", "E"].forEach((sec) => { if (sec === "B" || shownQuestions(sec).length) out.push(sec); });
      out.push("J", "R");
      return out;
    }
    ["A", "B", "C", "D", "E", "F", "G", "H"].forEach((sec) => { if (sec === "B" || shownQuestions(sec).length) out.push(sec); });
    out.push("I", "T", "J", "R");
    return out;
  }
  const answered = (q, s) => (s || st).a[q.sets] !== undefined || (s || st).u.includes(q.sets);
  // Questions still to answer in the given steps (flows and per-decision lists aren't counted).
  function questionsLeft(steps) {
    let n = 0;
    steps.forEach((sec) => {
      if (sec === "B") { if (!st.a.structure && !st.u.includes("structure")) n++; return; }
      shownQuestions(sec).forEach((q) => { if (q.type !== "flow" && q.type !== "per_decision" && q.type !== "date" && !answered(q)) n++; });
    });
    return n;
  }
  // Sections with questions the quick start didn't ask, for "Not asked about yet".
  function notAsked(s) {
    const S0 = s || st;
    if (S0.mode !== "quick") return [];
    const full = Object.assign({}, S0, { mode: "full" });
    return D.sections.filter((sec) => !["B", "I", "J"].includes(sec.id) && M.visibleQuestions(full, sec.id).some((q) => !QUICK_Q.includes(q.id) && q.type !== "flow" && !answered(q, S0))).map((sec) => sec.title);
  }

  // ---------- questions ----------
  function ns(q) { return q.ns !== false && !(q.opts || []).some((o) => o[0] === "not_sure") && q.type !== "date"; }
  function helpText(q) {
    return q.help ? esc(q.help).replace(/\{\{vat_threshold\}\}/g, esc(D.facts.vat_threshold)) : "";
  }
  function qHtml(q) {
    const v = st.a[q.sets], uns = st.u.includes(q.sets), name = "m_" + q.id;
    let body = "";
    if (q.type === "multi") {
      body = q.opts.map((o) => `<label class="opt"><input type="checkbox" name="${name}" value="${esc(o[0])}" ${(v || []).includes(o[0]) ? "checked" : ""}> <span>${esc(o[1])}</span></label>`).join("");
      if (ns(q)) body += `<label class="opt unsure"><input type="checkbox" name="${name}" value="__ns" ${uns ? "checked" : ""}> <span><em>Not sure</em></span></label>`;
      body = `<div class="opts">${body}</div>`;
    } else if (q.type === "date") {
      body = `<input type="date" name="${name}" value="${v ? esc(v) : ""}" style="font:inherit;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink)">`;
    } else {
      const opts = q.type === "bool" ? [["true", "Yes"], ["false", "No"]] : q.opts;
      const cur = q.type === "bool" ? (v === true ? "true" : v === false ? "false" : "") : (v == null ? "" : v);
      body = opts.map((o) => `<label class="opt"><input type="radio" name="${name}" value="${esc(o[0])}" ${!uns && cur === o[0] ? "checked" : ""}> <span>${esc(o[1])}</span></label>`).join("");
      if (ns(q)) body += `<label class="opt unsure"><input type="radio" name="${name}" value="__ns" ${uns ? "checked" : ""}> <span><em>Not sure</em></span></label>`;
      body = `<div class="opts">${body}</div>`;
    }
    return `<fieldset data-q="${q.id}"><legend>${esc(q.text)}</legend>${q.help ? `<div class="meta">${helpText(q)}</div>` : ""}${body}</fieldset>`;
  }
  function readQuestions(root, sec) {
    let changed = false;
    M.visibleQuestions(st, sec).forEach((q) => {
      if (q.type === "flow" || q.type === "per_decision") return;
      const els = root.querySelectorAll(`[name="m_${q.id}"]`);
      if (!els.length) return;
      const set = (val, uns) => {
        const before = JSON.stringify([st.a[q.sets], st.u.includes(q.sets)]);
        if (val === undefined) delete st.a[q.sets]; else st.a[q.sets] = val;
        st.u = st.u.filter((x) => x !== q.sets);
        if (uns) st.u.push(q.sets);
        if (JSON.stringify([st.a[q.sets], st.u.includes(q.sets)]) !== before) changed = true;
      };
      if (q.type === "multi") {
        const arr = Array.from(els).filter((e) => e.checked).map((e) => e.value);
        if (arr.includes("__ns")) set(undefined, true);
        else if (arr.length || Array.from(els).some((e) => e.checked)) set(arr, false);
        else if (st.a[q.sets] !== undefined || st.u.includes(q.sets)) set(undefined, false);
      } else if (q.type === "date") {
        const e = els[0]; if (e.value) set(e.value, false); else set(undefined, false);
      } else {
        const c = Array.from(els).find((e) => e.checked);
        if (!c) return;
        if (c.value === "__ns") set(undefined, true);
        else set(q.type === "bool" ? c.value === "true" : c.value, false);
      }
    });
    return changed;
  }

  // ---------- structure flow (section B) ----------
  const STRUCT_OPTS = [["sole_trader", "Sole trader"], ["partnership", "Partnership"], ["llp", "Limited liability partnership (LLP)"], ["company", "Limited company"], ["social_other", "A purpose-led body (charity, community interest company, co-operative, community benefit society or not-for-profit company)"]];
  const FORM_OPTS = [["cio", "Charitable incorporated organisation (CIO)"], ["scio", "Scottish CIO (SCIO)"], ["charitable_company", "Charitable company limited by guarantee"], ["charitable_trust", "Charitable trust"], ["unincorporated_charity", "Unincorporated charity"], ["cic_guarantee", "CIC limited by guarantee"], ["cic_shares", "CIC limited by shares"], ["clg_not_for_profit", "Not-for-profit company limited by guarantee"], ["co_operative_society", "Co-operative society"], ["community_benefit_society", "Community benefit society"], ["unsure", "I can't decide on a form yet"]];
  const radio = (name, opts, cur) => `<div class="opts" style="margin-top:10px">` + opts.map((o) => `<label class="opt"><input type="radio" name="${name}" value="${esc(o[0])}" ${cur === o[0] ? "checked" : ""}> <span>${esc(o[1])}</span></label>`).join("") + `</div>`;

  function toolFormHtml(id) {
    const T = TU(), tool = T.tools[id];
    const ans = (st.t[id] && st.t[id].a) || M.prefill(id, st);
    ui.toolDraft = ui.toolDraft || {};
    if (!ui.toolDraft[id]) ui.toolDraft[id] = JSON.parse(JSON.stringify(ans));
    const a = ui.toolDraft[id];
    const qs = T.qlist(id, tool).filter((q) => T.visibleQ(id, tool, q, a)).map((q) => T.questionHtml(tool, q, a)).join("");
    return `<form data-tool="${id}" onsubmit="return false">${qs}</form>
      <div class="meta" style="margin:-4px 0 8px">Answers already given on earlier screens are filled in. Check them and change anything that is wrong.</div>
      <div class="row"><button class="act primary" data-run="${id}">Show my result</button></div>`;
  }
  function readToolForm(root, id) {
    const T = TU(), tool = T.tools[id], f = root.querySelector(`form[data-tool="${id}"]`);
    if (f) ui.toolDraft[id] = T.readForm(tool, f);
  }
  function resultCard(id) {
    const r = st.t[id];
    if (!r) return "";
    return `<div class="card">${TU().resultHtml(id, r.a)}</div>`;
  }

  function structPanel() {
    const S = M.derive(st);
    let h = "";
    if (S.stage === "trading_company") {
      return `<div class="card"><strong>Legal structure</strong><p>You said you are already a limited company, so your structure is set to <strong>limited company</strong>. The manual will cover running a company, not setting one up.</p></div>`;
    }
    const cur = st.a.structure_status;
    h += `<div class="card"><strong>Do you know which legal structure you want for your business?</strong>`;
    if (S.purpose_led === "yes") h += `<div class="warn">You said this is a purpose-led organisation. Guide 24 covers charities, CICs and co-operatives. Choose "Yes, I know what I want" and pick the purpose-led option.</div>`;
    h += radio("b1", [["known", "Yes, I know what I want"], ["help", "No, ask me a few questions and recommend one"], ["learn", "I'm not sure, I'd like to understand the options first"]], ui.structMode === "learn2" ? "learn" : ui.structMode) + `</div>`;
    const mode = ui.structMode;
    if (mode === "known") {
      h += `<div class="card"><strong>Which structure?</strong>${radio("b1a", STRUCT_OPTS, st.a.structure === "undecided" ? "" : st.a.structure)}`;
      if (st.a.structure && st.a.structure !== "undecided") h += M.structureChecks(st, st.a.structure).map((n) => `<div class="warn">${esc(n.x)}</div>`).join("");
      h += `</div>`;
      if (st.a.structure === "social_other") h += g24Panel();
    }
    if (mode === "learn" || mode === "learn2") {
      h += `<div class="card"><div class="meta">In your manual, Guide 3.1 sets out the options side by side. Take your time over it, then choose.</div><strong>Ready to choose?</strong>${radio("b2", [["pick", "Yes, I'll pick one now"], ["ask", "Ask me a few questions and recommend one (Guide 3.2)"], ["undecided", "I still can't decide"]], ui.b2)}</div>`;
      if (ui.b2 === "pick") h += `<div class="card"><strong>Which structure?</strong>${radio("b1a", STRUCT_OPTS, st.a.structure === "undecided" ? "" : st.a.structure)}${st.a.structure && st.a.structure !== "undecided" ? M.structureChecks(st, st.a.structure).map((n) => `<div class="warn">${esc(n.x)}</div>`).join("") : ""}</div>` + (st.a.structure === "social_other" ? g24Panel() : "");
    }
    if (mode === "help" || ((mode === "learn" || mode === "learn2") && ui.b2 === "ask")) h += helpPanel(S);
    if (st.a.structure === "undecided") {
      const c = M.derive(st).structure_candidates;
      h += `<div class="card"><strong>That's fine.</strong> Your manual will include the steps for every option that could apply to you, and will show where you need to decide. Options still open: ${c.map((x) => `<span class="tag">${esc(({ sole_trader: "Sole trader", partnership: "Partnership", llp: "LLP", company: "Limited company", social_other: "Purpose-led body" })[x])}</span>`).join("")}</div>`;
    }
    return h;
  }
  function helpPanel(S) {
    let h = "";
    if ((S.purpose_led === "yes" || S.purpose_led === "not_sure") && !ui.skip24) {
      h += `<div class="card"><strong>Guide 24 may suit you better. Do you want to see it?</strong>${radio("hook24", [["yes", "Yes, show me Guide 24"], ["no", "No, continue with the ordinary business questions"]], ui.hook24)}</div>`;
      if (ui.hook24 === "yes") { return h + g24Panel(true); }
      if (ui.hook24 !== "no") return h;
    }
    h += `<div class="card"><strong>A few short questions</strong>${toolFormHtml("3.2")}</div>`;
    const r = st.t["3.2"];
    if (r) {
      const x = r.r, nm = { sole_trader: "Sole trader", partnership: "Partnership", llp: "LLP", company: "Limited company" };
      h += `<div class="card"><strong>Based on your answers we suggest ${esc(nm[x.recommended] || "(none)")}.</strong>${x.runner_up ? ` Also worth considering: ${esc(nm[x.runner_up])}.` : ""}
        <div class="meta">Before you commit, check with an accountant, especially if you are deciding between sole trader and limited company.</div>
        ${(x.warnings || []).map((w) => `<div class="warn">${esc(w.text || w)}</div>`).join("")}
        <div class="row" style="margin-top:10px"><button class="act primary" data-b3="accept">Show me how to set up ${esc(nm[x.recommended] || "")}</button><button class="act" data-b3="other">Choose a different structure</button><button class="act" data-b3="undecided">I still can't decide</button></div></div>`;
    }
    return h;
  }
  function g24Panel(fromHook) {
    const S = M.derive(st);
    let h = `<div class="card"><strong>Guide 24: purpose-led structures. How do you want to proceed?</strong>${radio("g24", [["A", "I know which form I want"], ["B", "Ask me questions and recommend one"], ["C", "Explain the options first (Guide 24.1), then I'll choose"]], ui.g24)}`;
    if (ui.g24 === "A" || ui.g24 === "C") {
      h += (ui.g24 === "C" ? `<div class="meta" style="margin:8px 0">Guide 24.1 in your manual explains how charities, CICs and societies differ.</div>` : "") + `<strong style="display:block;margin-top:8px">Which form?</strong>${radio("g24form", FORM_OPTS, st.a.structure_purpose_form)}`;
    }
    h += `</div>`;
    if (ui.g24 === "B") {
      h += `<div class="card"><strong>Purpose-led structure: a few questions</strong>${toolFormHtml("24.2")}</div>`;
      const r = st.t["24.2"];
      if (r) {
        h += resultCard("24.2");
        if (r.r.structure_purpose_form === "not_purpose_led") h += `<div class="card"><strong>This looks like an ordinary business after all.</strong> Your answer has been changed to "No" for purpose-led, and the ordinary structure questions will come next.<div class="row" style="margin-top:8px"><button class="act primary" data-g24back="1">Back to the ordinary questions</button></div></div>`;
      }
    }
    return h;
  }

  function bindStruct(root) {
    root.querySelectorAll('input[name="b1"]').forEach((e) => e.onchange = () => {
      ui.structMode = e.value; ui.b2 = null; ui.hook24 = null; ui.skip24 = false;
      if (e.value === "known" && st.a.structure === "undecided") { delete st.a.structure; delete st.a.structure_status; }
      st.a.structure_status = e.value === "known" ? (st.a.structure && st.a.structure !== "undecided" ? "known" : undefined) : e.value;
      if (st.a.structure_status === undefined) delete st.a.structure_status;
      if (e.value !== "known" && st.a.structure && st.a.structure !== "undecided") { delete st.a.structure; }
      render();
    });
    root.querySelectorAll('input[name="b1a"]').forEach((e) => e.onchange = () => { M.setStructure(st, e.value, "known"); ui.structMode = ui.structMode === "known" ? "known" : ui.structMode; if (e.value === "social_other") ui.g24 = ui.g24 || null; render(); });
    root.querySelectorAll('input[name="b2"]').forEach((e) => e.onchange = () => { ui.b2 = e.value; if (e.value === "undecided") { M.setStructure(st, "undecided", "undecided"); } else { st.a.structure_status = e.value === "ask" ? "help" : "learn"; if (e.value === "pick" && st.a.structure === "undecided") { delete st.a.structure; } } render(); });
    root.querySelectorAll('input[name="hook24"]').forEach((e) => e.onchange = () => { ui.hook24 = e.value; if (e.value === "yes") M.setStructure(st, "social_other", "known"); render(); });
    root.querySelectorAll('input[name="g24"]').forEach((e) => e.onchange = () => { ui.g24 = e.value; st.routes[24] = e.value; render(); });
    root.querySelectorAll('input[name="g24form"]').forEach((e) => e.onchange = () => { st.a.structure_purpose_form = e.value; if (e.value === "unsure") { /* stays 'unsure' */ } render(); });
    root.querySelectorAll("[data-b3]").forEach((b) => b.onclick = () => {
      const r = st.t["3.2"].r;
      if (b.dataset.b3 === "accept") { M.setStructure(st, r.recommended, "known"); ui.structMode = "known"; }
      if (b.dataset.b3 === "other") { st.a.structure_status = "known"; delete st.a.structure; ui.structMode = "known"; }
      if (b.dataset.b3 === "undecided") { M.setStructure(st, "undecided", "undecided"); }
      render();
    });
    root.querySelectorAll("[data-g24back]").forEach((b) => b.onclick = () => { delete st.a.structure; delete st.a.structure_status; ui.structMode = "help"; ui.hook24 = "no"; ui.skip24 = true; ui.g24 = null; render(); });
  }

  // ---------- section I: guidance ----------
  function guidanceHtml() {
    const S = M.derive(st);
    let h = D.questions.filter((q) => q.sec === "I" && q.type === "single").map(qHtml).join("");
    const rows = D.decisions.filter((d) => M.derive(st) && eval1(d.show, S));
    const def = ["A", "B", "C"].includes(st.a.default_route) ? st.a.default_route : null;
    h += `<fieldset><legend>${esc(D.questions.find((q) => q.type === "per_decision").text)}</legend>
      <div class="meta" style="margin:-2px 0 8px">${def ? "Each defaults to your answer above. Change any that you want handled differently." : "Choose for each decision."}${st.a.default_route === "ask" ? " (You chose to be asked each time, so please choose for every decision.)" : ""}</div>
      <table>${rows.map((d) => {
        const cur = st.routes[d.n] || def || "";
        return `<tr><td style="width:46%">${esc(d.l)}<div class="meta">Guide ${d.n}</div></td><td>${["A", "B", "C"].map((r) => `<label style="margin-right:12px;white-space:nowrap"><input type="radio" name="r_${d.n}" value="${r}" ${cur === r ? "checked" : ""}> ${r === "A" ? "I know" : r === "B" ? "Help me decide" : "Teach me"}</label>`).join("")}</td></tr>`;
      }).join("")}</table></fieldset>`;
    return h;
  }
  function eval1(expr, S) { try { return window.Engine.evalExpr(expr, S, { unsure: M.isUns }); } catch (e) { return false; } }

  // ---------- section T: decision tools ----------
  function toolsHtml() {
    const man = M.manual(st);
    const decs = man.items.filter((x) => x.kind === "dec" && x.id !== "3.2");
    if (!decs.length) return `<div class="card">None of your guides need a decision tool. Carry on to the next screen.</div>`;
    return toolsFlowHtml(decs);
  }
  // Which decision comes after this one: the next not yet done, further down the list first.
  function nextTool(decs, id) {
    const i = decs.findIndex((x) => x.id === id);
    const todo = (x) => !st.t[x.id] && !ui.toolSkip[x.id];
    const n = decs.slice(i + 1).find(todo) || decs.slice(0, Math.max(i, 0)).find(todo);
    return n ? n.id : null;
  }
  // Plain-English name for each decision and one line on what it works out (roadmap #17).
  // Shown in the questionnaire only; the guides keep their own titles in the manual.
  const TOOL_PLAIN = {
    "1.2": ["Is my idea worth pursuing?", "Scores your idea out of 40 on customers, demand, competitors and pricing, and shows the three weakest areas to fix."],
    "2.2": ["What kind of business plan do I need?", "Works out how detailed your plan needs to be, based on who will read it and how much money is involved."],
    "3.2": ["Which legal structure suits me?", "Compares sole trader, partnership, LLP and limited company against your answers and suggests one."],
    "4.3": ["Do I need to register for VAT?", "Checks whether you must register and, if you don't have to, whether registering anyway would help or hurt."],
    "5.2": ["Which licences and permits do I need?", "Lists the licences likely to apply to what you do and where you trade."],
    "6.5": ["How should I fund it?", "Suggests the kinds of funding that fit the amount you need, what it's for and how much risk you're willing to take."],
    "7.2": ["Which insurance do I need?", "Shows which insurance you must have by law and which is worth having for the way you work."],
    "8.2": ["Is my business name a good one?", "Checks whether you can use the name, scores how strong it is, and suggests how to get a logo."],
    "9.2": ["What sort of website and email should I set up?", "Suggests how to get your website built and which kind of business email to use."],
    "10.2": ["Which marketing should I start with?", "Picks the few marketing channels that best fit your customers, your budget and your time."],
    "11.2": ["What customer paperwork do I need?", "Lists the quotes, terms and other paperwork you need for the way you sell, split into must-have and recommended."],
    "12.2": ["Which legal duties apply to me?", "Lists the legal duties likely to apply to your business, so you know which guides to follow."],
    "13.2": ["What systems and records do I need?", "Lists the simple systems and records worth setting up for the way you work."],
    "14.2": ["Am I ready to launch?", "Checks what must be in place before you start trading, and suggests how to launch."],
    "15.2": ["Own online shop, a marketplace, or both?", "Suggests where to sell online first and which kind of shop platform fits."],
    "16.2": ["Taking someone on: what kind of help, and can you afford it?", "Works out whether you need an employee, a contractor, an apprentice or agency staff, and whether the business can afford it yet. Includes a calculator for the full yearly cost of one employee."],
    "17.2": ["What kind of premises, and can I afford them?", "Suggests the type of premises that fits your work and checks it against your budget. Includes a calculator."],
    "18.2": ["How should I get and hold my stock?", "Suggests how to source your products and get them to customers, and checks how much cash that ties up. Includes a calculator."],
    "19.2": ["Is my type of work regulated?", "Finds the regulators and registrations for your sector, and what must be in place before you trade."],
    "20.2": ["What agreement do I need with my co-owners?", "Suggests the agreement you and your co-owners need. Includes a worksheet to help you discuss how to split ownership."],
    "21.2": ["What do I need in place to import or export?", "Shows which customs and tax rules apply to the goods you move, and what to sort out before you ship."],
    "22.2": ["Can I run this business from home?", "Rates how realistic it is to run this from your home and lists what to check before you start."],
    "23.2": ["Start from scratch, buy a franchise, or buy a business?", "Compares the routes against your budget, experience and appetite for risk. Includes a calculator for testing affordability and price."],
    "24.2": ["Which purpose-led structure suits us?", "Suggests the form that fits, such as a charity, a community interest company or a co-operative."],
  };
  const plainTitle = (x) => (TOOL_PLAIN[x.id] || [x.title])[0];
  const plainLine = (x) => (TOOL_PLAIN[x.id] || [])[1] || "";
  function toolsFlowHtml(decs) {
    if (!decs.some((x) => x.id === ui.openTool)) ui.openTool = null;
    if (!ui.openTool && ui.toolAuto) { const f = decs.find((x) => !st.t[x.id] && !ui.toolSkip[x.id]); if (f) ui.openTool = f.id; }
    const left = decs.filter((x) => !st.t[x.id] && !ui.toolSkip[x.id]).length;
    const list = `<ol class="tool-list" aria-label="Your decisions">${decs.map((x, i) => {
      const done = !!st.t[x.id], open = ui.openTool === x.id;
      return `<li><button type="button" class="tool-row" data-open="${esc(x.id)}" aria-expanded="${open}"><span class="n">${i + 1}</span><span class="t">${esc(plainTitle(x))}</span><span class="tag${done ? " ok" : ""}">${done ? "Done" : ui.toolSkip[x.id] ? "Skipped" : "To do"}</span></button></li>`;
    }).join("")}</ol>`;
    let h = `<p>Your answers here choose which guides go in your manual. Each decision is optional: skip any and your manual will still include its guide.</p>${list}`;
    const x = decs.find((d) => d.id === ui.openTool);
    if (!x) return h + `<div class="card">${left ? `${left} of ${decs.length} still to do. Pick one above, or press Next to carry on without ${left === 1 ? "it" : "them"}.` : "That's every decision dealt with. Press Next to carry on."}</div>`;
    const idx = decs.indexOf(x), done = !!st.t[x.id], asking = !done || ui.toolEdit[x.id];
    const nx = nextTool(decs, x.id);
    const calc = ["16.2", "20.2", "23.2", "17.2", "18.2"].includes(x.id) ? `<h3 style="margin-top:var(--s5)">Work out the numbers</h3><div data-calc="${x.id}"></div>` : "";
    const nextBtn = (primary) => `<button class="act${primary ? " primary" : ""}" type="button" data-toolnext="${esc(x.id)}">${nx ? "Next decision" : "Finish decisions"}</button>`;
    h += `<div class="card" id="tool-panel"><p class="eyebrow">// decision ${idx + 1} of ${decs.length}</p><h2 id="tool-h" tabindex="-1">${esc(plainTitle(x))}</h2>
      ${plainLine(x) ? `<p>${esc(plainLine(x))}</p>` : ""}<p class="meta">Guide ${esc(x.id)}${x.flags.map((f) => `<span class="tag">${esc(f)}</span>`).join("")}</p>`;
    if (asking) {
      h += `${toolFormHtml(x.id)}${calc}
        <div class="tool-actions">${done ? `<button class="act" type="button" data-toolback="${esc(x.id)}">Back to my result</button>` : `<button class="act" type="button" data-toolskip="${esc(x.id)}">Skip this one</button>`}<button class="act" type="button" data-toolclose="1">Close</button></div>`;
    } else {
      h += `<h3>Your result</h3>${TU().resultHtml(x.id, st.t[x.id].a)}${calc}
        <div class="tool-actions">${nextBtn(true)}<button class="act" type="button" data-tooledit="${esc(x.id)}">Change my answers</button><button class="act" type="button" data-toolclose="1">Close</button></div>`;
    }
    return h + `</div>`;
  }


  // ---------- guide text (minimal markdown) ----------
  function inl(t) {
    return esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>").replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function md(src) {
    const L = src.split("\n"); let h = "", i = 0, list = null;
    const close = () => { if (list) { h += "</" + list + ">"; list = null; } };
    while (i < L.length) {
      const l = L[i];
      if (/^\s*\|/.test(l) && /^\s*\|[\s:|-]+\|\s*$/.test(L[i + 1] || "")) {
        close();
        const row = (x) => x.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        h += "<table><tr>" + row(l).map((c) => "<th>" + inl(c) + "</th>").join("") + "</tr>"; i += 2;
        while (i < L.length && /^\s*\|/.test(L[i])) { h += "<tr>" + row(L[i]).map((c) => "<td>" + inl(c) + "</td>").join("") + "</tr>"; i++; }
        h += "</table>"; continue;
      }
      let m;
      if ((m = /^(#{1,4})\s+(.*)/.exec(l))) { close(); const n = Math.min(m[1].length + 0, 4); h += `<h${n}>${inl(m[2])}</h${n}>`; }
      else if (/^---+\s*$/.test(l)) { close(); h += "<hr>"; }
      else if ((m = /^\s*[-*]\s+\[( |x)\]\s+(.*)/.exec(l))) { if (list !== "ul") { close(); h += "<ul style='list-style:none;padding-left:4px'>"; list = "ul"; } h += `<li><input type="checkbox" ${m[1] === "x" ? "checked" : ""}> ${inl(m[2])}</li>`; }
      else if ((m = /^\s*[-*]\s+(.*)/.exec(l))) { if (list !== "ul") { close(); h += "<ul>"; list = "ul"; } h += `<li>${inl(m[1])}</li>`; }
      else if ((m = /^\s*\d+\.\s+(.*)/.exec(l))) { if (list !== "ol") { close(); h += "<ol>"; list = "ol"; } h += `<li>${inl(m[1])}</li>`; }
      else if (!l.trim()) { close(); }
      else { close(); h += `<p>${inl(l)}</p>`; }
      i++;
    }
    close(); return h;
  }
  const NATION = { wal: { name: "Wales", re: /\b(Wales|Welsh|Cymru|Senedd|Natural Resources Wales|Welsh Government)\b/ }, sco: { name: "Scotland", re: /\b(Scotland|Scottish|OSCR|Registers of Scotland|SEPA|Food Standards Scotland|Revenue Scotland|LBTT|Scottish Government)\b/ }, ni: { name: "Northern Ireland", re: /\b(Northern Ireland|NI Protocol|Windsor Framework|CCNI|Land and Property Services|Invest NI)\b/ } };
  function nationNotes(src, nations) {
    const out = [];
    (nations || []).forEach((n) => {
      const def = NATION[n]; if (!def) return;
      const seen = new Set(), lines = [];
      src.split("\n").forEach((l) => {
        const t = l.trim();
        if (!t || /^#/.test(t) || /^\|[\s:|-]+\|$/.test(t) || /^\*?General information only/.test(t)) return;
        if (/^\*\*(Jurisdiction|Figures and law)/.test(t)) return;
        if (!def.re.test(t)) return;
        const clean = t.replace(/^[-*]\s+(\[[ x]\]\s+)?/, "").replace(/^\d+\.\s+/, "").replace(/^\|/, "").replace(/\|\s*$/, "").replace(/\s*\|\s*/g, "; ");
        const k = clean.slice(0, 80); if (seen.has(k)) return; seen.add(k);
        lines.push(clean.length > 320 ? clean.slice(0, 317) + "..." : clean);
      });
      if (lines.length) out.push({ nation: def.name, lines: lines.slice(0, 5), more: Math.max(0, lines.length - 5) });
    });
    return out;
  }
  function nationHtml(src, nations) {
    const nn = nationNotes(src, nations);
    if (!nn.length) return "";
    return nn.map((n) => `<div class="warn"><strong>Notes for ${esc(n.nation)} in this guide.</strong> This guide is written mainly for England. These lines mention ${esc(n.nation)}; check the full text and the official ${esc(n.nation)} source.<ul>${n.lines.map((l) => "<li>" + inl(l) + "</li>").join("")}</ul>${n.more ? "<div class=\"meta\">and " + n.more + " more in the text below</div>" : ""}</div>`).join("");
  }
  function calRefs(cell) {
    const refs = [], c = cell.replace(/Part [A-Z]/g, "");
    const re = /(\d+)(?:\.(\d+))?(?:\s+to\s+(\d+)(?:\.(\d+))?)?/g; let k;
    while ((k = re.exec(c))) {
      if (k[2] == null) refs.push({ set: +k[1] });
      else if (k[4] != null && +k[3] === +k[1]) { for (let i = +k[2]; i <= +k[4]; i++) refs.push({ id: k[1] + "." + i }); }
      else refs.push({ id: k[1] + "." + k[2] });
    }
    return refs;
  }
  function calendarAppendix(m) {
    const src = GUIDES["14.4"]; if (!src) return "";
    const a = src.indexOf("## Master date list"), b = src.indexOf("\n## Common mistakes");
    if (a < 0 || b < 0) return "";
    const ids = new Set(m.files.map((x) => x.id)), sets = new Set(m.files.map((x) => String(x.id).split(".")[0]));
    const inc = (q) => q.id ? ids.has(q.id) : sets.has(String(q.set));
    const grp = (q) => { const s = q.id ? q.id.split(".")[0] : String(q.set); return s === "23" || s === "24"; };
    const keep = (cell) => { const r = calRefs(cell); if (!r.length) return true; const g = r.filter(grp); if (g.length) return g.some(inc); return r.some(inc); };
    const SS = m.S.structure, poss = SS === "undecided" ? (m.candidates || []) : SS ? [SS] : [];
    const CO = ["company", "social_other"], SA = ["sole_trader", "partnership", "llp"];
    const structOK = (row) => {
      if (!poss.length) return true;
      let need = null;
      if (/Community interest company report/.test(row)) need = ["social_other"];
      else if (/Corporation Tax|Company Tax Return|at Companies House|confirmation statement|director or PSC|Stamp Duty|Personal Self Assessment return if you take dividends/.test(row)) need = CO;
      else if (/Register for Self Assessment if new in the tax year/.test(row)) need = SA.concat(["company"]);
      else if (/partnership return|SA800|SA400/.test(row) && !/Self Assessment, partnerships/.test(row)) need = ["partnership", "llp"];
      return !need || poss.some((p) => need.includes(p));
    };
    const parts = src.slice(a, b).split(/\n(?=### )/).slice(1);
    let out = "", rows = 0;
    parts.forEach((p) => {
      const lines = p.split("\n"), head = lines[0], intro = [], tbl = [];
      lines.slice(1).forEach((l) => { if (/^\|/.test(l)) tbl.push(l); else if (l.trim() && l.trim() !== "---") intro.push(l); });
      if (tbl.length < 3) return;
      const kept = tbl.slice(2).filter((l) => { const c = l.split("|"); return keep(c[c.length - 2] || "") && structOK(l); });
      if (!kept.length) return;
      rows += kept.length;
      out += head + "\n\n" + (intro.length ? intro.join("\n") + "\n\n" : "") + tbl.slice(0, 2).concat(kept).join("\n") + "\n\n";
    });
    if (!rows) return "";
    return `<div class="gd card" id="master-calendar"><h1 style="font-size:1.3rem">Your master calendar</h1><p>This is the starter date list from Guide 14.4, cut down to the guides in your manual (${rows} entries)${SS === "undecided" ? ", shown for every legal structure you are still considering" : SS ? ", and to your legal structure" : ""}. Enter each one in your calendar with reminders at 90, 30 and 7 days, then replace the usual dates with your own from your letters, accounts and licences. Guide 14.4 explains how to set it up.</p>${md(out)}</div>`;
  }
  const SA3 = ["sole_trader", "partnership", "llp"], CO3 = ["company", "social_other"];
  const BOLD_END = /^\*\*[^*\n]+\*\*\s*:?\s*$|^\*\*[^*\n]+:\*\*|^#{1,6} |^---/;
  const VARIANTS = {
    "4.1": [{ s: /^### Sole trader \/ partner \/ LLP member/, lvl: 3, keep: SA3 }, { s: /^### Limited company\s*$/, lvl: 3, keep: CO3 }],
    "14.6": [{ s: /^## Part A: Sole traders and partners/, lvl: 2, keep: SA3 }, { s: /^## Part B: Limited companies/, lvl: 2, keep: CO3.concat(["llp"]) }],
    "20.6": [{ s: /^## Part A: LLP/, lvl: 2, keep: ["llp"] }, { s: /^## Part B: Limited company/, lvl: 2, keep: CO3 }],
    "4.5": [{ s: /^## Paying yourself from a limited company/, lvl: 2, keep: CO3 }],
    "14.8": [{ s: /^\*\*Sole trader or partnership:\*\*/, bold: true, keep: SA3 }, { s: /^\*\*Limited company:\*\*/, bold: true, keep: CO3.concat(["llp"]) }],
    "6.1": [
      { s: /^- \*\*Limited company, LLP:\*\*/, one: true, keep: CO3.concat(["llp"]) }, { s: /^- \*\*Partnership:\*\* strongly/, one: true, keep: ["partnership"] }, { s: /^- \*\*Sole trader:\*\* not a legal/, one: true, keep: ["sole_trader"] },
      { s: /^- \*\*Limited company or LLP:\*\*/, one: true, keep: CO3.concat(["llp"]) }, { s: /^- \*\*Partnership:\*\* partnership agreement/, one: true, keep: ["partnership"] }, { s: /^- \*\*Sole trader:\*\* your UTR/, one: true, keep: ["sole_trader"] }],
    "6.7": [{ s: /^\s+- \*\*Sole trader or partner:\*\*/, one: true, keep: ["sole_trader", "partnership"] }, { s: /^\s+- \*\*Limited company:\*\*/, one: true, keep: CO3 }],
    "4.6": [{ s: /^- Sole traders and partners: at least/, one: true, keep: SA3 }, { s: /^- Limited companies: at least/, one: true, keep: CO3.concat(["llp"]) }],
    "8.6": [{ s: /^\*\*Sole trader using your own name\*\*/, bold: true, keep: ["sole_trader"] }, { s: /^\*\*Sole trader or partnership using a different/, bold: true, keep: ["sole_trader", "partnership"] }, { s: /^\*\*Limited company:\*\*/, bold: true, keep: CO3 }, { s: /^\*\*LLP:\*\*/, bold: true, keep: ["llp"] }],
    "8.3": [{ s: /^\*\*Sole traders and partnerships\*\*/, bold: true, keep: ["sole_trader", "partnership"] }, { s: /^\*\*Limited companies and LLPs\*\*/, bold: true, keep: CO3.concat(["llp"]) }]
  };
  function variantText(id, src, m) {
    const rules = VARIANTS[id], SS = m.S.structure;
    const poss = SS === "undecided" ? (m.candidates || []) : SS ? [SS] : [];
    if (!rules || !poss.length) return { text: src, hidden: 0 };
    const lines = src.split("\n"), drop = new Array(lines.length).fill(false); let hidden = 0;
    rules.forEach((r) => {
      if (r.keep.some((k) => poss.includes(k))) return;
      for (let i = 0; i < lines.length; i++) {
        if (!r.s.test(lines[i])) continue;
        if (r.one) { drop[i] = true; hidden++; break; }
        let j = i + 1;
        while (j < lines.length) {
          if (r.bold ? BOLD_END.test(lines[j]) : (/^(#{1,6}) /.test(lines[j]) && RegExp.$1.length <= r.lvl)) break;
          j++;
        }
        for (let k = i; k < j; k++) drop[k] = true;
        hidden++; break;
      }
    });
    return { text: lines.filter((_, i) => !drop[i]).join("\n"), hidden };
  }
  function figuresOf(src) {
    const m = /^#{2,3}\s*Figures to verify[^\n]*\n([\s\S]*?)(?=\n\*General information|\n## |\n---|(?![\s\S]))/m.exec(src);
    return m ? m[1].trim() : "";
  }
  function figuresAppendix(m) {
    let h = "", n = 0;
    m.phases.forEach((p) => p.items.forEach((x) => {
      if (x.kind === "hub" || !GUIDES[x.id]) return;
      const f = figuresOf(GUIDES[x.id]);
      if (!f) return;
      n++;
      h += `<h3 style="font-size:1rem;margin:14px 0 4px">${esc(x.id)} ${esc(x.title)}</h3>${md(f)}`;
    }));
    if (!n) return "";
    return `<div class="gd card" id="figures-to-check"><h1 style="font-size:1.3rem">Figures to check before you rely on this manual</h1><p>Every figure, threshold, fee and date in this manual was correct on the date shown in each guide, and several change every year. This list gathers the ${n} "Figures to verify" notes from the guides in your manual, so you can check each one against the official source (GOV.UK, your regulator or your council) before you act. Where a note says "not researched" or "one source", treat the figure as unconfirmed.</p>${h}</div>`;
  }
  function fullManualHtml() {
    const m = M.manual(st); let have = 0, miss = 0, body = "";
    m.phases.forEach((p) => {
      body += `<h1 class="gd" style="font-size:1.4rem">Phase ${p.phase}: ${esc(p.name)}</h1>`;
      p.items.forEach((x) => {
        if (x.kind === "hub") { body += `<h2 style="margin-top:18px">${esc(x.title)}</h2>`; return; }
        const flags = x.flags.length ? `<div class="warn">${x.flags.map(esc).join(" · ")}${x.flags.includes("Structure needed") ? ". Decide your legal structure first (Guide 3.2). This step differs by structure." : ""}</div>` : "";
        if (GUIDES[x.id]) { have++; const vt = variantText(x.id, GUIDES[x.id], m); if (quick()) vt.text = window.BSBook.essentials(vt.text);
      body += `<div class="gd card">${flags}${nationHtml(GUIDES[x.id], m.S.nation)}${vt.hidden ? `<div class="meta noprint">Sections for other legal structures are hidden in this guide because they do not apply to your structure. Change your structure to see them.</div>` : ""}${md(vt.text)}</div>`; }
        else { miss++; body += `<div class="card">${flags}<strong>${esc(x.id)} ${esc(x.title)}</strong><div class="meta">Full text is not loaded into this preview yet. It is in the Project as the guide file for ${esc(x.id)}.</div></div>`; }
      });
    });
    return `<div class="row noprint"><button class="act" data-full="0">Back to contents</button><button class="act primary" id="make-book" type="button">Make my printable manual</button></div>${bookLink()}
      <div class="card"><strong>Your business manual</strong><div class="meta">${have} guide pages with full text in this preview, ${miss} still to load. ${m.provisional ? "Provisional: some answers are \"not sure\" or the structure is undecided." : ""}</div></div>` + m.banners.map((b) => `<div class="warn">${esc(b)}</div>`).join("") + (have ? `<p class="meta noprint"><a href="#figures-to-check">Jump to the list of figures to check</a>${GUIDES["14.4"] ? " · <a href=\"#master-calendar\">Jump to your master calendar</a>" : ""}</p>` : "") + body + calendarAppendix(m) + figuresAppendix(m);
  }

  // ---------- saving (roadmap #6, D-008) ----------
  // Answers are kept in this browser's own storage on this device and never sent anywhere. They stay
  // until the visitor presses "Start again" or clears their browser's data. "Save my plan" downloads
  // the same answers as a file, for another device or a business partner. The developer view
  // (?dev) neither saves nor offers a saved plan, so example businesses never overwrite a real one.
  const STORE = "barelystarted.plan";
  const store = (() => { try { const k = "barelystarted.test"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return localStorage; } catch (e) { return null; } })();
  let saveOk = !!store;
  const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  function planData() { return { a: st.a, u: st.u, routes: st.routes, t: st.t, cover: st.cover, mode: st.mode, step: ui.step }; }
  // Only the expected parts of a plan are kept, so a damaged or edited file can't break the app.
  function cleanPlan(p) {
    if (!isObj(p) || !isObj(p.a)) return null;
    const cover = {};
    if (isObj(p.cover)) ["name", "owner", "place"].forEach((k) => { if (typeof p.cover[k] === "string") cover[k] = p.cover[k].slice(0, 80); });
    return { a: p.a, u: Array.isArray(p.u) ? p.u.filter((x) => typeof x === "string") : [], routes: isObj(p.routes) ? p.routes : {}, t: isObj(p.t) ? p.t : {}, cover, mode: p.mode === "quick" ? "quick" : "full", step: typeof p.step === "string" ? p.step : "A" };
  }
  function applyPlan(p) {
    st.a = p.a; st.u = p.u; st.routes = p.routes; st.t = p.t; st.cover = p.cover; st.mode = p.mode;
    ui.openTool = null; ui.toolAuto = true; ui.toolEdit = {}; ui.toolSkip = {}; ui.toolDraft = {}; ui.counts = null; ui.ack = false; ui.ackErr = false; ui.bookUrl = null; ui.full = false;
    ui.structMode = st.a.structure_status === "help" ? "help" : st.a.structure_status === "undecided" ? "learn" : st.a.structure_status ? "known" : null;
    ui.b2 = st.a.structure_status === "undecided" ? "undecided" : null;
    ui.step = p.step; ui.started = true; ui.focusTitle = true;
  }
  function hasAnswers() { return Object.keys(st.a).length > 0 || st.u.length > 0 || Object.keys(st.t).length > 0 || Object.values(st.cover || {}).some((v) => String(v).trim()); }
  function autoSave() {
    if (!store || DEV || !ui.started || ui.resume) return;
    try {
      if (hasAnswers()) store.setItem(STORE, JSON.stringify({ format: 1, savedAt: Date.now(), plan: planData() }));
      else store.removeItem(STORE);
      saveOk = true;
    } catch (e) { saveOk = false; }
  }
  function readSaved() {
    if (!store) return null;
    try { const j = JSON.parse(store.getItem(STORE) || "null"); const p = j && cleanPlan(j.plan); return p ? { plan: p, at: j.savedAt } : null; } catch (e) { return null; }
  }
  function clearSaved() { try { if (store) store.removeItem(STORE); } catch (e) { /* nothing to clear */ } }
  ui.resume = DEV ? null : readSaved();
  function savedNote() {
    return saveOk ? `<span class="saved">Saved on this device</span>` : `<span class="saved warn-t">Not saved: this browser is blocking storage. Use "Save my plan" to keep a copy.</span>`;
  }
  function savePlanFile() {
    const c = st.cover || {}, d = new Date().toISOString().slice(0, 10);
    const slug = String(c.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
    const blob = new Blob([JSON.stringify({ app: "BarelyStarted", format: 1, savedAt: new Date().toISOString(), plan: planData() }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `barelystarted-plan-${slug ? slug + "-" : ""}${d}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    ui.flash = "Your plan was saved as a file. Look in your Downloads folder.";
    render();
  }
  function loadPlanFile() {
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = ".json,application/json";
    inp.onchange = () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const fail = () => { ui.flash = "That file isn't a BarelyStarted plan, so nothing was changed. Choose a file saved with \"Save my plan\"."; render(); };
      if (f.size > 2000000) return fail();
      f.text().then((txt) => {
        let p = null;
        try { const j = JSON.parse(txt); if (j && j.app === "BarelyStarted") p = cleanPlan(j.plan); } catch (e) { p = null; }
        if (!p) return fail();
        const go = () => { applyPlan(p); ui.resume = null; ui.flash = "Your plan was loaded."; render(); window.scrollTo(0, 0); };
        if (hasAnswers() || ui.resume) window.BS_confirm({ title: "Replace your answers?", text: "Loading this plan replaces the answers saved on this device with the ones in the file.", yes: "Yes, load the plan", no: "No, keep my answers" }, go);
        else go();
      }, fail);
    };
    inp.click();
  }
  function flashHtml() {
    if (!ui.flash) return "";
    const t = ui.flash; ui.flash = null;
    return `<p class="flash" role="status">${esc(t)}</p>`;
  }

  // ---------- cover details (roadmap #5) ----------
  // Shown in the last questions section. Only used on the cover of the printable manual.
  const COVER = [["name", "Business name", "Or a working name, if you haven't chosen one yet."], ["owner", "Your name", "As you'd like it on the cover."], ["place", "Town or area", "For example, Leeds or North Wales."]];
  function coverHtml() {
    const c = st.cover || {};
    return `<div class="card"><fieldset id="cover-q"><legend>For the cover of your manual</legend><div class="meta">Optional. These go on the front of your printable manual and nowhere else. Leave any blank.</div>
      ${COVER.map(([k, label, hint]) => `<label class="cover-f"><span>${label}</span><span class="meta">${hint}</span><input type="text" name="cover_${k}" maxlength="80" autocomplete="off" value="${esc(c[k] || "")}"></label>`).join("")}</fieldset></div>`;
  }

  // The way to the finished manual. D-011: the visitor confirms it's general information before it's made.
  function bookLink() {
    return ui.bookUrl ? `<p class="meta" role="status">Your browser blocked the new tab. <a href="${ui.bookUrl}" target="_blank" rel="noopener">Open your printable manual</a></p>` : "";
  }
  function getManualHtml() {
    const c = st.cover || {};
    return `<div class="card get-manual" id="get-manual"><h2>Get your manual</h2>
      <p>${quick() ? "Your printable essentials manual has a cover, contents and an index with page numbers, a \"Start here\" page, every guide that applies in short form (when to do it, the steps and a checklist), a glossary, official contacts and pages for notes." : "Your printable manual has a cover, contents and an index with page numbers, a \"Start here\" page, every guide on its own page, a master checklist, a glossary, official contacts and pages for notes."} It opens in a new tab as A4 pages, ready to print or save as a PDF, and takes ${quick() ? "a few seconds" : "about a minute"} to lay out.</p>
      <p class="meta">Cover: ${c.name ? esc(c.name) : "no business name yet"}${c.owner ? ", prepared for " + esc(c.owner) : ""}. <button class="linkbtn" data-step="J" type="button">Change the cover details</button></p>
      <label class="opt ack"><input type="checkbox" id="ack" ${ui.ack ? "checked" : ""}> <span>I understand this manual is general information only, not legal, tax or financial advice, and that I should check the figures and take professional advice where I need it.</span></label>
      ${ui.ackErr && !ui.ack ? `<p class="err" id="ack-err" role="alert">Tick the box above first, then try again.</p>` : ""}
      <div class="row" style="margin:12px 0 0"><button class="act primary" id="make-book" type="button">Make my printable manual</button><button class="act" data-full="1" type="button">Read it on screen</button></div>${bookLink()}
      <p class="meta" style="margin-top:14px">Your answers are saved on this device. To use them on another device or share them with a business partner, <button class="linkbtn" id="save-plan" type="button">save your plan as a file</button>.</p>${flashHtml()}</div>`;
  }

  function quickNoteHtml() {
    if (!quick()) return "";
    const na = notAsked();
    const fullLeft = (() => { st.mode = "full"; const n = questionsLeft(stepList().filter((x) => x !== "R")); st.mode = "quick"; return n; })();
    return `<div class="card quick-note"><h2>This is your essentials manual</h2>
      <p>It's built from your quick-start answers and covers every guide that applies to you, each in short form: when to do it, the steps, and a checklist.${na.length ? ` <strong>Not asked about yet:</strong> ${na.map(esc).join("; ")}.` : ""}</p>
      <p>Answer about ${fullLeft} more questions to add anything that's missing and get every guide in full, with costs, common mistakes and official links. Your answers so far are kept.</p>
      <button class="act primary" id="more-detail" type="button">Add more detail</button></div>`;
  }

  // ---------- sample manuals (roadmap #20) ----------
  // Five of the tested example businesses, each with the guide shown in full.
  const SAMPLES = [
    { key: "T2", label: "Café run by two friends", guide: "5.4" },
    { key: "T1", label: "Freelance web designer", guide: "11.5" },
    { key: "T3", label: "Online shop importing homeware", guide: "15.3" },
    { key: "T5", label: "Plumber with a van", guide: "19.7" },
    { key: "T6", label: "Childminder working from home", guide: "19.4" }
  ];
  const scenIndex = (key) => MAINDATA.scenarios.findIndex((s) => s.name.split(" ")[0] === key);
  function sampleState(i) {
    const s = MAINDATA.scenarios[i], x = M.newState();
    x.a = JSON.parse(JSON.stringify(s.a)); x.u = s.u.slice(); x.routes = Object.assign({}, s.routes); x.t = {}; x.cover = {}; x.mode = "full";
    (s.runs || []).forEach((r) => { try { M.applyTool(x, r.id, r.a); } catch (e) { /* skip a run that no longer applies */ } });
    return x;
  }
  function sampleHtml() {
    if (ui.sample === "pick") {
      return `<p class="eyebrow" style="padding-top:20px">// example manuals</p><h1 class="q-title" tabindex="-1">See an example manual</h1>
        <p>Choose a business like yours. You'll see some of the pages from its manual: the cover, the contents and index, "Start here", one guide in full and part of the checklist.</p>
        <div class="sample-pick">${SAMPLES.map((x, k) => `<button class="card" data-sample="${k}" type="button"><strong>${esc(x.label)}</strong><span class="meta">${M.manual(sampleState(scenIndex(x.key))).ids.length} guides</span></button>`).join("")}</div>
        <div class="row"><button class="act" id="sample-back" type="button">Back</button></div>`;
    }
    const x = SAMPLES[ui.sample], m = M.manual(sampleState(scenIndex(x.key)));
    const pages = Math.round((m.ids.length * 4.5 + 15) / 50) * 50;
    return `<p class="eyebrow" style="padding-top:20px">// example manual</p><h1 class="q-title" tabindex="-1">Example: ${esc(x.label)}</h1>
      <p>The full manual for this business has ${m.ids.length} guides in ${m.phases.length} phases, about ${pages} pages. Here are some of its pages. Each one is marked "Sample".</p>
      <div class="row"><button class="act primary" id="sample-back" type="button">Start my own manual</button><button class="act" data-sample="pick" type="button">Choose another example</button></div>
      <iframe id="sample-frame" class="sample-frame" title="Example manual pages for: ${esc(x.label)}"></iframe>
      <div class="row"><button class="act primary" id="sample-back2" type="button">Start my own manual</button><button class="act" data-sample="pick" type="button">Choose another example</button></div>`;
  }
  function mountSample(fr) {
    const x = SAMPLES[ui.sample];
    const b2 = container.querySelector("#sample-back2");
    if (b2) b2.onclick = () => { ui.sample = null; ui.focusTitle = true; render(); window.scrollTo(0, 0); };
    const fit = () => { try { fr.style.height = fr.contentDocument.documentElement.scrollHeight + "px"; } catch (e) { /* keep the default height */ } };
    fr.onload = () => { fit(); try { fr.contentDocument.fonts.ready.then(fit); } catch (e) { /* fonts already in */ } };
    fr.srcdoc = window.BSBook.sampleDoc(bookParts(sampleState(scenIndex(x.key))), x);
    if (!window.BS_sampleFit) {
      window.BS_sampleFit = true;
      window.addEventListener("resize", () => { const f2 = document.getElementById("sample-frame"); try { if (f2) f2.style.height = f2.contentDocument.documentElement.scrollHeight + "px"; } catch (e) { /* not loaded yet */ } });
    }
  }

  // ---------- result: manual contents ----------
  const KIND = { ov: "Overview", dec: "Decision tool", how: "How-to", hub: "Section", checkpoint: "Checkpoint" };
  const two = (n) => (n < 10 ? "0" : "") + n;
  function manualHtml() {
    const m = M.manual(st);
    const buttons = `<button class="act" data-goto="start">Change my answers</button><a class="act" href="#get-manual">Get my manual</a>`;
    let h = `<div class="m-head"><div style="flex:1 1 420px"><p class="eyebrow">// your business manual</p><h1 class="q-title" tabindex="-1">${quick() ? "Your essentials manual" : "Your set-up manual"}</h1>
      <p>${m.provisional ? "Some of your answers are \"not sure\" or your structure is undecided, so this list includes more than you may need. Pages added for that reason are marked \"Check whether this applies\". Change an answer and the list updates." : "Built from your answers. Change any answer and the list updates."}</p></div>
      <div class="row" style="margin:0">${buttons}</div></div>
      <div class="stats"><div class="card"><div class="big">${m.ids.length}</div><div class="l">guide pages in your manual${m.provisional ? `<span class="tag" style="color:var(--amber);border-color:var(--amber)">Provisional</span>` : ""}</div></div>
      <div class="card"><div class="big">${m.phases.length}</div><div class="l">phases, in the order you'll need them</div></div>
      <div class="card"><div class="big">${m.files.filter((x) => x.kind === "dec").length}</div><div class="l">"help me decide" tools included</div></div></div>` + quickNoteHtml() + getManualHtml();
    m.banners.forEach((b) => { h += `<div class="warn">${esc(b)}</div>`; });
    if (m.blockers.length) h += `<div class="card"><strong>Do not trade until</strong><ul class="items">${m.blockers.map((b) => `<li>${esc(b.text)}<div class="meta">From tool ${esc(b.from)}</div></li>`).join("")}</ul></div>`;
    m.phases.forEach((p) => {
      const n = p.items.filter((x) => x.kind !== "hub" && x.kind !== "checkpoint").length;
      h += `<div class="card"><div class="phase-h"><span class="num">${two(p.phase)}</span><h2>${esc(p.name)}</h2><span class="meta">${n} ${n === 1 ? "guide" : "guides"}</span></div><ul class="items">`;
      p.items.forEach((x) => {
        const isHub = x.kind === "hub";
        h += `<li style="${isHub ? "font-weight:700;color:var(--heading);" : "padding-left:14px;"}">${isHub ? "" : `<span class="meta">${esc(x.id)}</span> `}${esc(x.title)}<span class="tag">${esc(KIND[x.kind] || x.kind)}</span>${x.flags.filter((f) => f !== KIND[x.kind]).map((f) => `<span class="tag" style="${f === "Do this first" || f === "Structure needed" ? "color:var(--amber);border-color:var(--amber)" : ""}">${esc(f)}</span>`).join("")}${x.reason === "tool result" ? `<span class="tag">added by a tool result</span>` : ""}${x.variants ? `<div class="meta">Shows each option still open: ${x.variants.map((v) => esc(v.replace("_", " "))).join(", ")}</div>` : ""}</li>`;
      });
      h += `</ul></div>`;
    });
    h += `<div class="row"><button class="act" data-goto="start">Change my answers</button></div>`;
    return h;
  }

  // ---------- welcome ----------
  function resumeHtml() {
    const r = ui.resume, when = r.at ? new Date(r.at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
    const name = (r.plan.cover && r.plan.cover.name) || "";
    return `<div class="card resume"><h2>Welcome back</h2><p>You have answers saved on this device${name ? ` for ${esc(name)}` : ""}${when ? `, last changed on ${esc(when)}` : ""}.</p>
      <div class="row" style="margin:0"><button class="btn" id="resume-go" type="button">Carry on where I left off</button><button class="act" id="resume-new" type="button">Start again</button></div></div>`;
  }
  function welcomeHtml() {
    return `<section class="hero"><div>
        <p class="eyebrow">// free. UK only. no sign-up.</p>
        <h1 tabindex="-1">The manual your business didn't come with.</h1>
        <p class="lede">Tell us what you're starting. We'll write the set-up manual for it: every step, cost and deadline, in order.</p>
        ${ui.resume ? resumeHtml() : `<div class="choice2"><button class="btn lg" id="start-quick" type="button">Quick start<span>${QUICK_Q.length + 1} questions, about 5 minutes. A shorter essentials manual.</span></button><button class="act lg" id="start-full" type="button">Full manual<span>About ${D.questions.filter((q) => q.type !== "flow" && q.type !== "per_decision").length} questions, about 20 minutes. Every guide in full.</span></button></div><p class="meta" style="margin-top:10px">You can start quick and add more detail later. Not sure what you'll get? <button class="linkbtn" id="see-sample" data-sample="pick" type="button">See an example manual</button></p>`}
        <p class="meta save-line">Your answers save on this device as you go, so you can close the page and come back. They're never sent to us. <button class="linkbtn" id="load-plan" type="button">Load a saved plan file</button></p>
        ${flashHtml()}
        <ul class="facts"><li>${D.sections.length} short sections</li><li>${Object.keys(GUIDES).length} how-to guides behind it</li><li>Saved on your device, never sent to us</li><li>"Not sure" is always an answer</li></ul>
      </div>
      <div class="cover" aria-hidden="true"><span class="k">// set-up manual</span><span class="t">Your business, step by step</span><i></i><span class="who">Built from your answers<br>${C.phases.length} phases, from deciding to running</span></div>
    </section>
    <section class="steps3" aria-label="How it works">
      <div class="card"><div class="n">01</div><h2>Tell us the plan</h2><p>What you're starting, where in the UK, and who's involved. Say "not sure" whenever you need to.</p></div>
      <div class="card"><div class="n">02</div><h2>Decide as you go</h2><p>Sole trader or limited company? VAT or not? Pick it, get help deciding, or read up first.</p></div>
      <div class="card"><div class="n">03</div><h2>Get your manual</h2><p>The guides that apply to you, from first idea to first year. Print it or save it as a PDF.</p></div>
    </section>`;
  }

  // ---------- "your manual so far" ----------
  function manualCounts() {
    const m = M.manual(st), by = {};
    m.files.forEach((x) => { by[x.phase] = (by[x.phase] || 0) + 1; });
    return { by, total: m.ids.length, provisional: m.provisional };
  }
  function sideHtml() {
    const c = manualCounts(), prev = ui.counts;
    ui.counts = c;
    const chg = (d) => (d ? `<span class="chg">${d > 0 ? "+" : "−"}${Math.abs(d)}</span>` : "");
    const rows = C.phases.map((name, p) => {
      const n = c.by[p] || 0, d = prev ? n - (prev.by[p] || 0) : 0;
      return `<li class="${n ? "" : "empty"}"><span class="no">${p}</span><span>${esc(name)}${chg(d)}</span><span class="pg">${n || "–"}</span></li>`;
    }).join("");
    const dTotal = prev ? c.total - prev.total : 0;
    const note = c.provisional ? "Includes extra guides for anything you've marked \"not sure\", so nothing gets missed." : "Updates as you answer.";
    return {
      aside: `<aside class="side" aria-label="Your manual so far"><h2>Your manual so far</h2><div class="n">${c.total}</div><p class="cap">how-to guides${chg(dTotal)}</p><ol class="toc">${rows}</ol><p class="note">${note}</p></aside>`,
      mobile: `<details class="side-m" ${ui.sideOpen ? "open" : ""}><summary>Your manual so far: ${c.total} guides${chg(dTotal)}</summary><ol class="toc">${rows}</ol><p class="note meta">${note}</p></details>`
    };
  }

  // ---------- scenarios ----------
  function loadScenario(i) {
    const s = MAINDATA.scenarios[i];
    st.a = JSON.parse(JSON.stringify(s.a)); st.u = s.u.slice(); st.routes = Object.assign({}, s.routes); st.t = {}; st.cover = {}; st.mode = "full";
    ui.openTool = null; ui.toolAuto = true; ui.toolEdit = {}; ui.toolSkip = {};
    ui.toolDraft = {}; ui.structMode = st.a.structure_status === "help" ? "help" : st.a.structure_status === "undecided" ? "learn" : st.a.structure_status ? "known" : null;
    if (st.a.structure_status === "undecided") ui.b2 = "undecided";
    (s.runs || []).forEach((r) => { try { M.applyTool(st, r.id, r.a); } catch (e) {} });
    ui.step = "R"; ui.started = true;
  }

  // ---------- main render ----------
  let container = null, curTab = "start";
  const q = (v) => String(v).replace(/["\\]/g, "\\$&");
  // Re-rendering replaces the screen, so remember which control had the keyboard focus and give it back.
  function focusKey() {
    const a = document.activeElement;
    if (!a || !container || !container.contains(a)) return null;
    if (a.name) return `[name="${q(a.name)}"]` + (a.type === "radio" || a.type === "checkbox" ? `[value="${q(a.value)}"]` : "");
    if (a.id) return "#" + a.id;
    for (const k of ["step", "open", "run", "b3", "full", "goto"]) if (a.dataset && a.dataset[k] != null) return `[data-${k}="${q(a.dataset[k])}"]`;
    return null;
  }
  function settleFocus(key) {
    let el = null;
    if (ui.scrollTool) {
      ui.scrollTool = false;
      const p = container.querySelector("#tool-panel"), hd = container.querySelector("#tool-h");
      if (p) { p.scrollIntoView({ block: "start" }); if (hd) hd.focus({ preventScroll: true }); return; }
      const nb = container.querySelector("#next");
      if (nb) { nb.scrollIntoView({ block: "center" }); nb.focus({ preventScroll: true }); return; }
    }
    if (ui.focusTitle) { el = container.querySelector(".q-title, .hero h1"); ui.focusTitle = false; }
    else if (key) { try { el = container.querySelector(key); } catch (e) {} }
    if (el) el.focus({ preventScroll: true });
  }
  function render(tab, el) {
    if (tab) curTab = tab;
    if (el) container = el;
    if (!container) return;
    autoSave();
    const key = focusKey();
    const done = () => { bind(); settleFocus(key); };
    if (ui.full) { container.innerHTML = fullManualHtml(); done(); return; }
    if (curTab === "manual") { container.innerHTML = manualHtml(); done(); return; }
    if (ui.sample != null && !ui.started) { container.innerHTML = sampleHtml(); done(); return; }
    if (!ui.started) { container.innerHTML = welcomeHtml(); done(); return; }
    const steps = stepList();
    if (!steps.includes(ui.step)) ui.step = steps[0];
    const idx = steps.indexOf(ui.step), total = steps.length - 1;
    const scenOpts = MAINDATA.scenarios.map((s, i) => `<option value="${i}">${esc(s.name)}</option>`).join("");
    const devRow = DEV ? `<div class="row" style="margin-top:12px"><select id="scen" aria-label="Load an example business"><option value="">Load an example business…</option>${scenOpts}</select></div>` : "";
    const dots = `<ol class="dots" aria-label="Sections">${steps.map((s, i) => `<li><button type="button" data-step="${s}" class="${i < idx ? "done" : ""}" ${s === ui.step ? 'aria-current="step"' : ""} aria-label="${i + 1}: ${esc(secTitle[s])}" title="${esc(secTitle[s])}">${i + 1}</button></li>`).join("")}</ol>`;
    if (ui.step === "R") {
      container.innerHTML = `${devRow}<div style="padding-top:20px">${dots}</div><div id="stepbody" data-step-body="R">${manualHtml()}</div>`;
      done(); return;
    }
    let body = "";
    if (ui.step === "B") body = structPanel();
    else if (ui.step === "I") body = `<div class="card">${guidanceHtml()}</div>`;
    else if (ui.step === "T") body = toolsHtml();
    else body = shownQuestions(ui.step).map((x) => `<div class="card">${qHtml(x)}</div>`).join("") + (ui.step === "J" ? coverHtml() : "");
    const side = sideHtml();
    container.innerHTML = `${devRow}<div class="q-layout"><section>
        <div class="progress"><span>Section ${idx + 1} of ${total}${(() => { const n = questionsLeft(steps.slice(idx)); return n ? ` · about ${n} ${n === 1 ? "question" : "questions"} left` : ""; })()}</span><div class="track" role="progressbar" aria-label="Progress through the sections" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${idx + 1}"><div class="fill" style="width:${Math.round(((idx + 1) / total) * 100)}%"></div></div>${savedNote()}</div>
        ${dots}
        ${side.mobile}
        <p class="eyebrow">// ${quick() ? "quick start, " : ""}section ${idx + 1} of ${total}</p>
        <h1 class="q-title" tabindex="-1">${esc(secTitle[ui.step])}</h1>
        <div id="stepbody" data-step-body="${ui.step}">${body}</div>
        <div class="q-nav"><button class="act" id="back" ${idx === 0 ? "disabled" : ""}>Back</button><button class="act primary" id="next">${steps[idx + 1] === "R" ? "Show my manual" : "Next"}</button><span class="sp"></span><button class="linkbtn" id="save-plan" type="button">Save my plan</button><button class="linkbtn" id="load-plan" type="button">Load a plan</button><button class="linkbtn" id="reset" type="button">Start again</button></div>${flashHtml()}
      </section>${side.aside}</div>`;
    done();
  }
  function bind() {
    const root = container;
    const T = TU();
    const steps = stepList();
    const top = () => window.scrollTo(0, 0);
    const startBtn = root.querySelector("#start");
    if (startBtn) startBtn.onclick = () => { ui.started = true; ui.focusTitle = true; render(); top(); };
    const begin = (mode) => { st.mode = mode; ui.started = true; ui.step = "A"; ui.focusTitle = true; render(); top(); };
    const sq = root.querySelector("#start-quick"), sf = root.querySelector("#start-full");
    if (sq) sq.onclick = () => begin("quick");
    if (sf) sf.onclick = () => begin("full");
    const md2 = root.querySelector("#more-detail");
    if (md2) md2.onclick = () => {
      st.mode = "full"; ui.full = false;
      const all = stepList(), first = all.find((sec) => sec !== "R" && questionsLeft([sec]) > 0);
      ui.step = first || "A"; ui.started = true; ui.focusTitle = true; ui.flash = "You're now on the full questionnaire. Your answers so far are kept."; render(); top();
    };
    root.querySelectorAll("[data-sample]").forEach((b) => b.onclick = () => { ui.sample = b.dataset.sample === "pick" ? "pick" : +b.dataset.sample; ui.focusTitle = true; render(); top(); });
    const sb = root.querySelector("#sample-back");
    if (sb) sb.onclick = () => { ui.sample = null; ui.focusTitle = true; render(); top(); };
    const fr = root.querySelector("#sample-frame");
    if (fr) mountSample(fr);
    const rg = root.querySelector("#resume-go");
    if (rg) rg.onclick = () => { const p = ui.resume.plan; ui.resume = null; applyPlan(p); render(); top(); };
    const rn = root.querySelector("#resume-new");
    if (rn) rn.onclick = () => window.BS_confirmReset(() => { clearSaved(); ui.resume = null; ui.started = false; ui.step = "A"; ui.focusTitle = true; render(); top(); });
    const sp = root.querySelector("#save-plan");
    if (sp) sp.onclick = savePlanFile;
    root.querySelectorAll("#load-plan").forEach((b) => b.onclick = loadPlanFile);
    const sc = root.querySelector("#scen");
    if (sc) sc.onchange = (e) => { if (e.target.value !== "") { loadScenario(+e.target.value); ui.counts = null; if (curTab !== "start") T.setTab("start"); else render(); } };
    const rs = root.querySelector("#reset");
    if (rs) rs.onclick = () => window.BS_confirmReset(() => {
      st.a = {}; st.u = []; st.routes = {}; st.t = {}; st.cover = {}; st.mode = "full"; clearSaved(); ui.started = false; ui.ack = false; ui.ackErr = false; ui.bookUrl = null; ui.step = "A"; ui.structMode = null; ui.b2 = null; ui.g24 = null; ui.hook24 = null; ui.toolDraft = {}; ui.openTool = null; ui.toolAuto = true; ui.toolEdit = {}; ui.toolSkip = {}; ui.counts = null; ui.focusTitle = true; render(); top();
    });
    const sm = root.querySelector("details.side-m");
    if (sm) sm.ontoggle = () => { ui.sideOpen = sm.open; };
    const needAck = (go) => {
      if (ui.ack) return go();
      ui.ackErr = true; render();
      const a = container.querySelector("#ack"); if (a) { a.scrollIntoView({ block: "center" }); a.focus({ preventScroll: true }); }
    };
    const ack = root.querySelector("#ack");
    if (ack) ack.onchange = () => { ui.ack = ack.checked; if (ui.ack) { ui.ackErr = false; const e = root.querySelector("#ack-err"); if (e) e.remove(); } };
    const mk = root.querySelector("#make-book");
    if (mk) mk.onclick = () => needAck(() => { const r = window.BSBook.open(); const was = ui.bookUrl; ui.bookUrl = r.opened ? null : r.url; if (ui.bookUrl || was) render(); });
    root.querySelectorAll("[data-full]").forEach((b) => b.onclick = () => { const go = () => { ui.full = b.dataset.full === "1"; ui.focusTitle = true; render(); top(); }; if (b.dataset.full === "1") needAck(go); else go(); });
    root.querySelectorAll("[data-goto]").forEach((b) => b.onclick = () => { if (b.dataset.goto === "start" && ui.step === "R") ui.step = steps[0]; ui.started = true; ui.focusTitle = true; T.setTab(b.dataset.goto); });
    root.querySelectorAll("[data-step]").forEach((b) => b.onclick = () => { ui.step = b.dataset.step; ui.focusTitle = true; render(); top(); });
    const next = root.querySelector("#next"), back = root.querySelector("#back");
    const go = (d) => { const i = steps.indexOf(ui.step); ui.step = steps[Math.max(0, Math.min(steps.length - 1, i + d))]; ui.focusTitle = true; render(); top(); };
    if (next) next.onclick = () => go(1);
    if (back) back.onclick = () => go(-1);
    const body = root.querySelector("#stepbody");
    if (!body) return;
    const sec = ui.step;
    if (sec === "B") { bindStruct(body); bindToolForms(body); return; }
    if (sec === "I") {
      body.addEventListener("change", (e) => {
        readQuestions(body, "I");
        // Only the row the visitor actually changed becomes their own choice. The other rows keep
        // following the answer above, so changing that answer later still passes down to them.
        const m = /^r_(\d+)$/.exec(e.target.name || "");
        if (m) {
          if (e.target.value === st.a.default_route) delete st.routes[m[1]]; else st.routes[m[1]] = e.target.value;
        }
        render();
      });
      return;
    }
    if (sec === "T") {
      const act = (sel, fn) => body.querySelectorAll(sel).forEach((b) => b.onclick = () => { fn(b); ui.scrollTool = true; render(); });
      const decs = M.manual(st).items.filter((x) => x.kind === "dec" && x.id !== "3.2");
      const onward = (id) => { const n = nextTool(decs, id); ui.openTool = n; ui.toolAuto = false; };
      act("[data-open]", (b) => { ui.openTool = ui.openTool === b.dataset.open ? null : b.dataset.open; ui.toolAuto = false; });
      act("[data-toolclose]", () => { ui.openTool = null; ui.toolAuto = false; });
      act("[data-toolskip]", (b) => { ui.toolSkip[b.dataset.toolskip] = true; onward(b.dataset.toolskip); });
      act("[data-toolnext]", (b) => onward(b.dataset.toolnext));
      act("[data-tooledit]", (b) => { ui.toolEdit[b.dataset.tooledit] = true; });
      act("[data-toolback]", (b) => { ui.toolEdit[b.dataset.toolback] = false; delete ui.toolDraft[b.dataset.toolback]; });
      bindToolForms(body); if (T.mountCalcs) T.mountCalcs(body); return;
    }
    if (sec === "R") return;
    // A date box reports a change as soon as day, month and the first digit of the year are in.
    // Re-drawing the screen then would rebuild the box mid-typing and the year could never be
    // finished, so a date is saved without a re-draw. Nothing else on screen depends on it.
    body.addEventListener("input", (e) => { const k = /^cover_(\w+)$/.exec(e.target.name || ""); if (k) { st.cover[k[1]] = e.target.value; autoSave(); } });
    body.addEventListener("change", (e) => { if (/^cover_/.test(e.target.name || "")) return; const changed = readQuestions(body, sec); if (changed && e.target.type !== "date") render(); });
  }
  function bindToolForms(root) {
    root.querySelectorAll("form[data-tool]").forEach((f) => {
      const id = f.dataset.tool;
      f.addEventListener("change", () => { readToolForm(root, id); render(); });
    });
    root.querySelectorAll("[data-run]").forEach((b) => b.onclick = () => {
      const id = b.dataset.run; readToolForm(root, id);
      const r = M.applyTool(st, id, ui.toolDraft[id]);
      if (ui.step === "T") { ui.toolEdit[id] = false; delete ui.toolSkip[id]; ui.scrollTool = true; }
      if (id === "24.2" && r.structure_purpose_form !== "not_purpose_led") { /* structure already social_other */ }
      render();
    });
  }

  // Everything the printable manual (book.js) needs from this screen.
  function bookParts(s) {
    const S0 = s || st;
    const fonts = Array.from(document.querySelectorAll("style")).map((x) => (x.textContent.match(/@font-face\{[^}]*\}/g) || []).join("\n")).join("\n");
    const logo = document.querySelector("img.logo-dark"), src = document.getElementById("paged-src");
    return { m: M.manual(S0), st: S0, notAsked: notAsked(S0), D, M, GUIDES, md, variantText, nationHtml, calendarAppendix, figuresAppendix,
      toolTitle: (id) => (TOOL_PLAIN[id] || [])[0] || D.tool_titles[id] || id,
      fonts, logoDark: logo ? logo.src : "", pagedSrc: src ? src.textContent : "" };
  }

  window.MainUI = { render, st, ui, loadScenario, bookParts };
})();
