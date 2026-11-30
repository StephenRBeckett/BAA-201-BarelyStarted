/* Stage 3: main questionnaire engine. Works in Node and the browser.
   State shape: { a: answers (and tool outputs), u: [variables the user marked "not sure"],
                  routes: {n: 'A'|'B'|'C'}, t: { toolId: { a: toolAnswers, r: result, out: [variables written] } } } */
(function (root) {
  "use strict";
  const E = typeof module !== "undefined" && module.exports ? require("./engine2.js") : root.Engine;
  const SENT = "__unsure__";
  const isUns = (v) => v === SENT || v === "not_sure" || v === "unsure";
  const FN_NAMES = ["eq", "in", "has", "any", "empty", "unsure", "true", "false", "undefined", "null"];
  let D = null, C = null, TOOLS = null, FACTS = {};
  let derivedDeps = {}, depCache = new Map(), overrideMap = {};

  function init(data, cat, tools, facts) {
    D = data; C = cat; TOOLS = tools; FACTS = facts || {};
    depCache = new Map(); derivedDeps = {}; overrideMap = {};
    Object.keys(D.derived).forEach((k) => { derivedDeps[k] = rawIds(D.derived[k]); });
    C.overrides.forEach((o) => { overrideMap[o[0]] = o[1]; });
  }

  function rawIds(expr) {
    const s = expr.replace(/'[^']*'/g, "");
    return (s.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []).filter((x) => !FN_NAMES.includes(x));
  }
  // base variables an expression depends on (derived names are expanded)
  function deps(expr) {
    if (depCache.has(expr)) return depCache.get(expr);
    const out = new Set();
    const walk = (names, seen) => names.forEach((n) => {
      if (derivedDeps[n]) { if (!seen.has(n)) { seen.add(n); walk(derivedDeps[n], seen); } } else out.add(n);
    });
    walk(rawIds(expr), new Set());
    const arr = Array.from(out);
    depCache.set(expr, arr);
    return arr;
  }

  const ev = (expr, S) => { try { return E.evalExpr(expr, S, { unsure: isUns }); } catch (e) { return false; } };

  // value evaluator for prefill expressions
  const vfns = {
    eq: (a, b) => a === b, inn: (a, l) => Array.isArray(l) && l.includes(a),
    has: (a, v) => (Array.isArray(a) ? a.includes(v) : a === v),
    any: (a, l) => (Array.isArray(a) ? a.some((x) => l.includes(x)) : l.includes(a)),
    empty: (a) => a == null || a === "" || a === SENT || (Array.isArray(a) && a.length === 0),
  };
  const vcache = new Map();
  function val(expr, S) {
    try {
      if (!vcache.has(expr)) vcache.set(expr, new Function("S", "with(S){return (" + expr.replace(/\bin\(/g, "inn(") + ")}"));
      const scope = new Proxy(Object.assign({}, vfns), {
        has: () => true,
        get: (t, k) => { if (typeof k === "symbol") return undefined; if (k in t) return t[k]; const v = S[k]; return v === SENT ? undefined : v; },
      });
      return vcache.get(expr)(scope);
    } catch (e) { return undefined; }
  }

  function newState() { return { a: {}, u: [], routes: {}, t: {} }; }

  // ---------- derive: answers + derived variables + routes + structure candidates ----------
  function derive(st) {
    const S = Object.assign({}, st.a);
    (st.u || []).forEach((v) => { if (S[v] === undefined || S[v] === null) S[v] = SENT; });
    const def = ["A", "B", "C"].includes(S.default_route) ? S.default_route : undefined;
    for (let n = 1; n <= 24; n++) S["route_" + n] = (st.routes && st.routes[n]) || def;
    if (S.stage === "trading_company" && !S.structure) { S.structure = "company"; S.structure_status = "known"; }
    Object.keys(D.derived).forEach((k) => { S[k] = !!ev(D.derived[k], S); });
    // structure candidates (undecided only)
    let cand = [];
    if (S.structure === "undecided") {
      cand = C.candidates.start.slice();
      if (S.purpose_body || S.purpose_led === "not_sure") cand.push("social_other");
      if (S.owners === "solo") cand = cand.filter((x) => x !== "partnership" && x !== "llp");
      if (S.owners === "multi") cand = cand.filter((x) => x !== "sole_trader");
      const q5 = st.t && st.t["3.2"] && st.t["3.2"].a && st.t["3.2"].a.q3_2_q5;
      if (q5 === "yes") cand = cand.filter((x) => !["sole_trader", "partnership", "llp"].includes(x));
      if (!cand.filter((x) => x !== "social_other").length) cand = C.candidates.start.concat(cand.includes("social_other") ? ["social_other"] : []);
    }
    S.structure_candidates = cand;
    return S;
  }

  // ---------- question visibility ----------
  function visibleQuestions(st, sec) {
    const S = derive(st);
    return D.questions.filter((q) => q.sec === sec && (!q.show || ev(q.show, S)));
  }

  // ---------- manual contents ----------
  function manual(st) {
    const S = derive(st);
    const undecided = S.structure === "undecided";
    const purposeOpen = S.purpose_body || S.purpose_led === "not_sure";
    const blocked = C.checkpoint_blocks.concat(purposeOpen ? C.checkpoint_blocks_purpose : []);
    const items = [];
    const unsureVars = (expr) => deps(expr).filter((v) => isUns(S[v]));
    C.sets.forEach((set) => {
      const whenOK = ev(set.w, S);
      const setItems = [];
      set.f.forEach((f, idx) => {
        const id = f[0], kind = f[1], i = f[2], title = f[3], pOv = f[4], sv = f[5];
        const base = whenOK && ev(i, S);
        const viaTool = overrideMap[id] ? ev(overrideMap[id], S) : false;
        const uv = unsureVars("(" + set.w + ") && (" + i + ")");
        let reason = base ? "matched" : viaTool ? "tool result" : uv.length ? "not sure" : null;
        if (!reason) return;
        const phase = pOv != null ? pOv : set.p;
        const flags = [];
        if (reason === "not sure") flags.push("Check whether this applies");
        if (undecided && ["3.1", "3.2"].includes(id)) flags.push("Do this first");
        if (S.structure === "undecided" && S.purpose_led === "not_sure" && ["24.1", "24.2"].includes(id)) flags.push("Do this first");
        if (undecided && blocked.includes(id)) flags.push("Structure needed");
        const variants = sv && undecided ? S.structure_candidates.slice() : null;
        setItems.push({ id, set: set.n, kind, title, phase, order: set.o, idx, reason, flags, variants, setTitle: set.t });
      });
      if (setItems.length || whenOK) items.push({ id: "hub" + set.n, set: set.n, kind: "hub", title: set.t, phase: set.p, order: set.o, idx: -1, reason: "set included", flags: [], setTitle: set.t });
      setItems.forEach((x) => items.push(x));
    });
    // hubs take the earliest phase of their files
    const hubPhase = {};
    items.filter((x) => x.kind !== "hub").forEach((x) => { hubPhase[x.set] = Math.min(hubPhase[x.set] == null ? 99 : hubPhase[x.set], x.phase); });
    items.forEach((x) => { if (x.kind === "hub" && hubPhase[x.set] != null) x.phase = hubPhase[x.set]; });
    if (undecided) items.push({ id: "G-STRUCT", set: 3, kind: "checkpoint", title: "Decide your legal structure", phase: 0, order: 0, idx: -2, reason: "structure undecided", flags: ["Checkpoint"], setTitle: "Legal structure" });
    items.sort((x, y) => x.phase - y.phase || x.order - y.order || x.idx - y.idx);
    const phases = C.phases.map((name, p) => ({ phase: p, name, items: items.filter((x) => x.phase === p) })).filter((p) => p.items.length);
    const files = items.filter((x) => x.kind === "how" || x.kind === "ov" || x.kind === "dec");
    const anyUns = (st.u && st.u.length) || Object.keys(S).some((k) => !D.derived[k] && k !== "structure_candidates" && isUns(S[k]));
    const banners = [];
    if (undecided) banners.push("Your structure is not decided yet. Do Guide 3 first. Steps below that depend on it show every option that could apply to you.");
    if (S.nation && Array.isArray(S.nation) && S.nation.some((n) => n !== "eng")) banners.push("Some guides are written mainly for England. Check the nation notes for " + S.nation.filter((n) => n !== "eng").join(", ").replace("wal", "Wales").replace("sco", "Scotland").replace("ni", "Northern Ireland") + ".");
    const blockers = [];
    const r19 = st.t && st.t["19.2"] && st.t["19.2"].r;
    if (r19 && r19.t_items) r19.t_items.filter((x) => x.type === "hard").forEach((x) => blockers.push({ from: "19.2", id: x.id, text: x.text }));
    const r14 = st.t && st.t["14.2"] && st.t["14.2"].r;
    if (r14 && r14.hard_no) r14.hard_no.forEach((x) => blockers.push({ from: "14.2", id: x.id || x, text: x.text || String(x) }));
    return { S, phases, items, files, provisional: !!(anyUns || undecided), banners, blockers, candidates: S.structure_candidates, ids: files.map((x) => x.id) };
  }

  // ---------- Route B tools: prefill, run, write back ----------
  const FMAP = { own_savings: "savings", overdraft_card: "bank_loan" };
  const COVERMAP = { contents_stock_equipment: ["property", "stock", "equipment"], buildings: ["property"], income_protection: ["personal_protection"], key_person: ["personal_protection"], motor: ["vehicle"] };
  const OUT = {
    "1.2": (r) => ({ viability_score: r.viability_score, viability_verdict: r.viability_verdict, gaps_1: r.viability_verdict === "ready_to_plan" ? [] : ["customers", "competitors", "pricing", "test"] }),
    "2.2": (r) => ({ plan_format: r.plan_format }),
    "4.3": (r) => ({ vat_result: r.vat_result, vat_tracking_needed: r.vat_tracking_needed }),
    "5.2": (r) => ({ licence_checklist: r.outputs || [] }),
    "6.5": (r) => ({ funding_ranking: r.ranked, funding_choices: Array.from(new Set([r.top, r.runner_up].concat(r.also || []).filter(Boolean).map((x) => FMAP[x] || x))) }),
    "7.2": (r) => {
      const set = new Set();
      (r.required || []).forEach((x) => (COVERMAP[x.cover] || [x.cover]).forEach((c) => set.add(c)));
      Object.keys(r.very_likely || {}).concat(Object.keys(r.worth_considering || {})).forEach((x) => (COVERMAP[x] || [x]).forEach((c) => set.add(c)));
      return { insurance_covers: Array.from(set) };
    },
    "9.2": (r) => ({ website_route: r.website_route, email_provider: r.email_provider }),
    "10.2": (r) => ({ marketing_channel_ranking: r.shortlist }),
    "11.2": (r) => {
      const codes = new Set();
      ["must", "strongly_recommended", "consider_later"].forEach((k) => (r[k] || []).forEach((x) => x.output_code && codes.add(x.output_code)));
      return { paperwork_list: Array.from(codes) };
    },
    "12.2": (r) => ({ compliance_areas: r.outputs || [] }),
    "14.2": (r) => ({ launch_status: r.launch_status, launch_style: r.launch_style }),
    "15.2": (r) => {
      const rs = r.routes || (r.route ? [r.route] : []);
      if (!rs.length) return {};
      const own = rs.includes("own_shop"), mk = rs.some((x) => x !== "own_shop");
      return { online_sales: own && mk ? "both" : own ? "own_shop" : "marketplaces", platform_choice: rs };
    },
    "16.2": (r) => ({ help_type: r.help_type, hire_now: r.hire_now }),
    "17.2": (r) => ({ premises_type: r.premises_type }),
    "18.2": (r) => ({ sourcing_model: r.sourcing_model, holds_stock: ["make", "buy_hold", "do_own_fulfilment"].includes(r.sourcing_model) ? "yes" : r.sourcing_model ? "supplier_ships" : undefined }),
    "19.2": (r) => ({ regulator_list: (r.sectors || []).map((s) => s.regulator), do_not_trade_until: (r.t_items || []).filter((x) => x.type === "hard").map((x) => x.id) }),
    "20.2": (r) => ({ agreement_type: r.agreement_type }),
    "21.2": (r) => ({ trade_rules_apply: r.applies || [], customs_method: r.customs_method }),
    "22.2": (r) => ({ home_rating: r.home_rating }),
    "23.2": (r) => {
      const top = r.top_two && r.top_two[0];
      const m = { buy_assets: "buy_business", buy_shares: "buy_business" };
      const o = { start_route_ranking: r.top_two, deal_structure: r.deal_structure };
      if (top) o.start_route = m[top] || top;
      return o;
    },
    "24.2": (r) => {
      const f = r.structure_purpose_form;
      const o = { needs_trading_arm: r.needs_trading_arm, r11_suggestion_shown: !!r.r11_suggestion_shown, wants_charity_status: r.q3_effective };
      if (f === "not_purpose_led") { o.purpose_led = "no"; o.structure_purpose_form = undefined; }
      else o.structure_purpose_form = f;
      return o;
    },
  };

  function toolIdFor(n) { return D.tool_titles[String(n)]; }
  function prefill(toolId, st) {
    const S = derive(st), pf = (D.prefill || {})[toolId] || {}, out = {};
    Object.keys(pf).forEach((q) => {
      const v = val(pf[q], S);
      if (v !== undefined && v !== null && !(typeof v === "number" && isNaN(v)) && !(Array.isArray(v) && !v.length)) out[q] = v;
    });
    return out;
  }
  function runTool(toolId, answers) {
    const t = TOOLS[toolId];
    const legacy = { "1.2": "run12", "3.2": "run32", "10.2": "run102", "11.2": "run112", "15.2": "run152", "17.2": "run172", "18.2": "run182" };
    if (legacy[toolId]) return toolId === "11.2" ? E.run112(t, answers, FACTS) : E[legacy[toolId]](t, answers);
    return E.runTool(toolId, t, answers);
  }
  // run a tool with its stored answers and write its outputs back into the state
  function applyTool(st, toolId, answers) {
    const prev = st.t[toolId];
    if (prev && prev.out) prev.out.forEach((v) => { delete st.a[v]; });
    const r = runTool(toolId, answers);
    const out = OUT[toolId] ? OUT[toolId](r) : {};
    const written = [];
    Object.keys(out).forEach((k) => {
      if (out[k] === undefined) delete st.a[k]; else st.a[k] = out[k];
      written.push(k);
      st.u = (st.u || []).filter((x) => x !== k);
    });
    st.t[toolId] = { a: answers, r, out: written };
    return r;
  }

  // ---------- structure flow helpers ----------
  function structureChecks(st, choice) {
    const S = derive(st), notes = [];
    if (S.owners === "solo" && ["partnership", "llp"].includes(choice)) notes.push({ t: "warn", x: "You said you are the only owner. A partnership or LLP needs at least two people. Choose again, or change the owners answer." });
    if (S.owners === "multi" && choice === "sole_trader") notes.push({ t: "warn", x: "You said there is more than one owner. A sole trader has only one owner. See the other options, or explain how the others take part (employee, lender, supplier)." });
    if (S.stage === "trading_sole" && choice === "company") notes.push({ t: "note", x: "You are already trading as a sole trader: see the 'Switching from sole trader' section of Guide 3.6." });
    if (has(S.sectors, "regulated_profession")) notes.push({ t: "flag", x: "Check your professional body's rules on which structures are allowed." });
    if (choice === "llp") notes.push({ t: "warn", x: "LLP members are usually taxed as self-employed, but a member can be taxed as an employee (PAYE and employer National Insurance) if all three salaried member tests are met. Test each member before you rely on self-employed treatment (Guides 20.6 and 3.5)." });
    if (S.purpose_led === "yes" && choice && !["social_other", "undecided"].includes(choice)) notes.push({ t: "note", x: "You said the organisation is purpose-led but chose an ordinary business structure. Do you want to look at Guide 24 first? A company can still have a social mission; this is a prompt, not a block." });
    return notes;
  }
  function has(a, v) { return Array.isArray(a) ? a.includes(v) : a === v; }

  function setStructure(st, choice, status) {
    st.a.structure = choice;
    st.a.structure_status = status || (choice === "undecided" ? "undecided" : "known");
    if (choice === "social_other") st.a.purpose_led = "yes";
    st.u = (st.u || []).filter((x) => x !== "structure");
  }

  const api = { init, newState, derive, visibleQuestions, manual, prefill, runTool, applyTool, structureChecks, setStructure, deps, isUns, SENT, toolIdFor, val, OUT };
  Object.assign(E, { Main: api });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Main = api;
})(typeof window !== "undefined" ? window : this);
