/* Stage 2 engine: the remaining 17 tools (2.2, 4.3, 5.2, 6.5, 7.2, 8.2, 9.2, 12.2, 13.2, 14.2, 16.2, 19.2, 20.2, 21.2, 22.2, 23.2, 24.2).
   Extends the stage 1 engine. Works in Node and the browser. */
(function (root) {
  "use strict";
  const E = typeof module !== "undefined" && module.exports ? require("./engine.js") : root.Engine;
  const ev = E.evalExpr;
  const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  const incl = (got, want) => want.every((x) => got.includes(x));
  const uniq = (a) => Array.from(new Set(a));
  const num = (x) => (x == null || x === "" ? null : Number(x));
  const mfns = (matched) => ({
    matched: (id) => matched.has(id),
    any_matched: (l) => l.some((x) => matched.has(x)),
    count_true: (l) => l.filter(Boolean).length,
    any_fail: (l) => l.some((id) => scopeAns && scopeAns[id] === "fail"),
  });
  let scopeAns = null;

  // Hidden questions take their stated default (for example 19.2 Q4), so "unanswered" never leaks into rules.
  function prep(tool, answers) {
    const a = Object.assign({}, answers);
    (tool.questions || []).forEach((q) => {
      if (q.default_if_hidden != null && q.show && !ev(q.show, a) && a[q.id] == null) a[q.id] = q.default_if_hidden;
    });
    scopeAns = a;
    return a;
  }

  function koRun(list, a, ctx) {
    const fired = [], notes = [], adds = [], stops = [];
    (list || []).forEach((k) => {
      if (!ev(k.if, a, ctx)) return;
      fired.push(k.id);
      notes.push({ id: k.id, type: k.type, text: k.text });
      if (k.type === "hard") stops.push(k.id);
      (k.guides || []).forEach((g) => { if (!adds.includes(g)) adds.push(g); });
    });
    return { fired, notes, adds, stops };
  }

  // ---------- 2.2 plan type: raise_to ----------
  function run22(tool, answers) {
    const a = Object.assign({}, answers);
    if (a.t2_q2 === "not_sure") a.t2_q2 = "5k_25k";
    ["t2_q4", "t2_q5"].forEach((k) => { if (a[k] === "not_sure") a[k] = "yes"; });
    const lv = tool.levels;
    let level = tool.start_level;
    const why = [], flags = [];
    tool.rules.forEach((r) => {
      if (!ev(r.if, a)) return;
      if (r.raise_to) { if (lv.indexOf(r.raise_to) > lv.indexOf(level)) level = r.raise_to; why.push(r.id); }
      if (r.effect) flags.push({ id: r.id, effect: r.effect, note: r.note });
    });
    const extra = tool.extra_sections.filter((x) => ev(x.if, a));
    return { plan_format: level, matched: why, extra, sections: extra.map((x) => x.section), provisional: flags.some((f) => f.effect === "plan_provisional"), flags, reviewer: tool.reviewers[level] };
  }

  // ---------- 4.3 VAT ----------
  function run43(tool, a) {
    const hard = tool.hard_rules.find((r) => ev(r.if, a));
    let result, score = null, rule = null, text = "";
    if (hard) { result = hard.result; rule = hard.id; text = hard.text || hard.warn || ""; }
    else {
      score = 0;
      tool.scoring_rows.forEach((r) => { if (ev(r.if, a)) score += r.points; });
      const b = tool.bands.find((x) => (x.min == null || score >= x.min) && (x.max == null || score <= x.max));
      result = b.result;
    }
    const ctx = { vat_result: result };
    const warnings = tool.warnings.filter((w) => ev(w.if, a, ctx)).map((w) => w.text);
    return { vat_result: result, rule, score, text, warnings, vat_tracking_needed: ["monitor", "borderline", "likely_compulsory_soon"].includes(result) };
  }

  // ---------- 5.2 and 12.2: additive lists ----------
  function runLists(tool, answers) {
    const a = prep(tool, answers);
    const lists = {}, matched = [], outputs = [];
    tool.list_names.forEach((l) => (lists[l] = []));
    tool.rules.forEach((r) => {
      if (!ev(r.if, a)) return;
      matched.push(r.id);
      (r.items || []).forEach((it) => {
        let text = it.text;
        if (it.detail) { const sel = [].concat(a.t5_q9 || []).filter((x) => it.detail[x]); if (sel.length) text += ": " + sel.map((x) => it.detail[x]).join("; "); }
        lists[r.list].push({ code: it.code, text, guide: it.guide, effort: it.effort, lead_time: it.lead_time, rule: r.id });
      });
      if (r.also) lists[r.also.list].push({ code: r.also.code, text: r.also.text, guide: r.also.guide, effort: r.also.effort, rule: r.id });
      if (r.output_code) r.output_code.split(",").forEach((c) => outputs.push(c.trim()));
    });
    const notYet = (tool.not_likely_yet || []).filter((n) => ev(n.shown_if, a)).map((n) => ({ code: n.area, text: n.trigger }));
    let suggest = null;
    if (tool.suggest_tool && ev(tool.suggest_tool.if, a, { count_true: (l) => l.filter(Boolean).length })) suggest = tool.suggest_tool;
    return { lists, matched, outputs: uniq(outputs), not_likely_yet: notYet, suggest };
  }
  const codes = (l) => l.map((i) => i.code);

  // ---------- 6.5 funding ----------
  function run65(tool, a) {
    const h1 = tool.hard_rules.find((r) => r.id === "H1");
    if (ev(h1.if, a)) return { stop: true, text: h1.text, ranked: [], scores: {}, removed: {}, marked: {} };
    const removed = {}, marked = {};
    tool.hard_rules.forEach((r) => {
      if (r.id === "H1" || !ev(r.if, a)) return;
      (r.remove || []).forEach((o) => (removed[o] = r.id));
      (r.mark || []).forEach((m) => m.options.forEach((o) => (marked[o] = { as: m.as, rule: r.id })));
    });
    const cols = tool.scoring.column_order;
    const scores = {};
    cols.forEach((c) => (scores[c] = 0));
    Object.keys(tool.scoring.rows).forEach((k) => {
      const [qid, val] = k.split("=");
      if (a[qid] === val) tool.scoring.rows[k].forEach((p, i) => (scores[cols[i]] += p));
    });
    const tie = tool.scoring.tie_break;
    const ranked = cols.filter((c) => !removed[c]).sort((x, y) => scores[y] - scores[x] || tie.indexOf(x) - tie.indexOf(y));
    const ctx = { top_option: ranked[0], top_or_runner_up: [ranked[0], ranked[1]], shown_options: ranked.slice(0, 4), any_option_shown: ranked.length > 0 };
    return { stop: false, scores, ranked, top: ranked[0], runner_up: ranked[1], also: ranked.slice(2, 4), removed, marked, tied_top: ranked.length > 1 && scores[ranked[0]] === scores[ranked[1]] };
  }

  // ---------- 7.2 insurance ----------
  function run72(tool, answers) {
    const a = Object.assign({}, answers);
    const required = [], notes = [];
    tool.hard_rules.forEach((r) => {
      if (!ev(r.if, a)) return;
      if (r.list === "required") {
        if (r.id === "H4") [].concat(a.t7_q12_list || []).forEach((c) => required.push({ cover: c, why: r.id }));
        else required.push({ cover: r.cover, why: r.id, guide: r.guide });
      } else notes.push({ id: r.id, text: r.text });
    });
    const pts = {};
    tool.covers.forEach((c) => (pts[c] = 0));
    tool.scoring_rows.forEach((r) => { if (ev(r.if, a)) Object.keys(r.points).forEach((c) => (pts[c] += r.points[c])); });
    const t = tool.thresholds;
    const very = {}, worth = {}, none = [];
    tool.covers.forEach((c) => { if (pts[c] >= t.very) very[c] = pts[c]; else if (pts[c] >= t.worth) worth[c] = pts[c]; else none.push(c); });
    const warnings = tool.warnings.filter((w) => ev(w.if, a)).map((w) => w.text);
    return { required, notes, points: pts, very_likely: very, worth_considering: worth, not_needed_yet: none, warnings };
  }

  // ---------- 8.2 names and logo ----------
  function run82(tool, answers) {
    const a = Object.assign({}, answers);
    scopeAns = a;
    const ctx = mfns(new Set());
    const fails = tool.knockout_ids.filter((k) => a[k] === "fail");
    const unsure = tool.knockout_ids.filter((k) => a[k] === "unsure");
    const fatal = ["t8_k1", "t8_k2", "t8_k3", "t8_k4", "t8_k7"];
    const unusable = fails.some((k) => fatal.includes(k));
    const answered = tool.score_ids.filter((s) => a[s] != null);
    let score = null, verdict = null, label = null;
    const warnings = [], notes = [];
    if (answered.length) {
      score = 0;
      tool.score_ids.forEach((s) => {
        let v = parseInt(a[s], 10); if (!Number.isFinite(v)) v = 0;
        if (s === "t8_s6" && a.t8_k5 === "fail") v = 0;
        if (s === "t8_s7" && a.t8_k6 === "fail") v = 0;
        score += v;
      });
      const b = tool.verdict_bands.find((x) => score >= x.min && score <= x.max);
      verdict = b.verdict; label = b.label;
      tool.overrides.forEach((o) => { if (o.effect === "warn" && ev(o.if, a, ctx)) warnings.push(o.id); if (o.effect === "note" && ev(o.if, a, ctx)) notes.push(o.text); });
    }
    let logo = null, logoText = null, logoAddOn = null;
    if (["t8_l1", "t8_l2", "t8_l3", "t8_l4"].some((k) => a[k] != null)) {
      const r = tool.logo_rules.find((x) => ev(x.if, a));
      logo = r.route; logoText = r.text;
      if (a.t8_l3 === true) logoAddOn = tool.logo_add_on;
    }
    return { score, verdict, label, name_unusable: unusable, fails, unsure, warnings, notes, logo_route: logo, logo_text: logoText, logo_add_on: logoAddOn };
  }

  // ---------- 9.2 website and email ----------
  function run92(tool, a) {
    const w = tool.website_rules.find((r) => ev(r.if, a));
    const matched = new Set([w.id]);
    const ctx = mfns(matched);
    let route = w.route, detail = w.label, overrideId = null;
    const extras = [], warns = [];
    tool.website_overrides.forEach((o) => {
      if (!ev(o.if, a, ctx)) return;
      if (o.effect === "downgrade") { overrideId = o.id; route = o.set_route; detail = o.to; }
      else if (o.effect === "warn") warns.push(o.text);
      else if (o.effect === "add") extras.push({ id: o.id, text: o.text, guide: o.guide });
    });
    let e = tool.email_rules.find((r) => ev(r.if, a));
    let provider, elabel, erule = null;
    if (e) { provider = e.provider; elabel = e.label; erule = e.id; }
    else if (a.t9_q8 === "google") { provider = "google_workspace"; elabel = "Google Workspace"; erule = "fallback"; }
    else if (a.t9_q8 === "microsoft") { provider = "microsoft_365"; elabel = "Microsoft 365"; erule = "fallback"; }
    else { provider = null; elabel = "Answer the email questions to see a recommendation"; }
    return { website_rule: w.id, website_route: route, website_detail: detail, override: overrideId, extras, extra_ids: extras.map((x) => x.id), warns, email_rule: erule, email_provider: provider, email_label: elabel };
  }

  // ---------- 13.2 operations: additive timed rules ----------
  function run132(tool, a) {
    const rules = tool.rules.filter((r) => ev(r.if, a));
    const ids = rules.map((r) => r.id);
    const overrides = tool.overrides.filter((o) => ev(o.if, a));
    const raised = new Set(overrides.filter((o) => o.effect === "raise_to_now").map((o) => o.id));
    const groups = { now: [], soon: [], later: [] };
    rules.forEach((r) => groups[r.timing].push(r));
    const notYet = tool.rules.filter((r) => !ids.includes(r.id)).map((r) => ({ id: r.id, name: r.name, trigger: r.trigger }));
    return { rules: ids, matched: rules, overrides: overrides.map((o) => o.id), override_items: overrides, groups, not_yet: notYet };
  }

  // ---------- 14.2 launch ----------
  function run142(tool, a) {
    const checks = tool.checks;
    const hard_no = [], soft_no = [];
    checks.forEach((c) => { if (a[c.id] === "no") (c.type === "hard" ? hard_no : soft_no).push(c.id); });
    const status = hard_no.length ? "not_yet" : soft_no.length ? "ready_with_warnings" : "ready";
    const s2 = tool.stage2.find((r) => ev(r.if, a));
    let style = s2.style, label = s2.label, downgraded = false;
    if (soft_no.length && ["timed_full", "full"].includes(style)) { style = "phased"; label = "Phased launch"; downgraded = true; }
    const notes = [];
    if (a.t14_fixed_costs === true) notes.push(tool.fixed_cost_note);
    return { launch_status: status, blockers: hard_no.concat(soft_no), hard_no, soft_no, launch_style: style, launch_style_text: label, style_rule: s2.id, style_text: s2.text, downgraded, launch_style_label: status === "not_yet" ? "Your plan for when your blockers are cleared" : "Your launch style", notes };
  }

  // ---------- 16.2 people ----------
  function calc162(tool, a) {
    const c = tool.constants;
    const salary = num(a.t16_salary), other = num(a.t16_other_costs) || 0;
    if (salary == null) return null;
    const ni = Math.max(0, c.employer_ni_rate * (salary - c.employer_ni_threshold));
    const used = a.t16_claim_allowance === "yes" ? Math.min(ni, c.employment_allowance) : 0;
    const niAfter = ni - used;
    const pension = salary > c.pension_trigger ? c.pension_rate * (Math.min(salary, c.pension_upper) - c.pension_lower) : 0;
    const total = salary + niAfter + pension + other;
    const gain = num(a.t16_expected_gain);
    return { employer_ni: ni, employer_pension: pension, total_cost: total, cash_buffer: (total / 12) * 3, min_wage_check: 37.5 * 52 * c.min_wage_21plus, affordability: gain == null ? null : gain >= 1.5 * total ? "pass" : "fail" };
  }
  function run162(tool, a) {
    const ko = koRun(tool.knockouts, a);
    const t = tool.type_rules.find((r) => ev(r.if, a));
    let help = t.help_type;
    if (["T6", "T7"].includes(t.id)) help = a.t16_q3 === "yes" ? "employee" : a.t16_q3 === "no" ? "contractor" : "employee_or_contractor";
    const overrides = [];
    const ov = (id) => tool.status_overrides.find((o) => o.id === id);
    if (ev(ov("SO3").if, a)) { help = "employee"; overrides.push("SO3"); }
    const ctx = { help_type: help };
    tool.status_overrides.forEach((o) => { if (o.id !== "SO3" && ev(o.if, a, ctx)) overrides.push(o.id); });
    let hire = ko.fired.includes("K1") ? "no" : ko.fired.includes("K2") ? "yes_with_buffer" : "yes";
    return { help_type: help, rule: t.id, label: t.label, guides: t.guides, knockouts: ko.fired, notes: ko.notes, adds: ko.adds, overrides, override_items: tool.status_overrides.filter((o) => overrides.includes(o.id)), hire_now: hire, calc: calc162(tool, a) };
  }

  // ---------- 19.2 regulated sectors ----------
  function run192(tool, answers) {
    const a = prep(tool, answers);
    const matched = new Set();
    const ctx = mfns(matched);
    const sectors = [];
    tool.sector_rules.forEach((r) => { if (ev(r.if, a, ctx)) { matched.add(r.id); sectors.push(r); } });
    const t = tool.t_rules.filter((r) => ev(r.if, a, ctx));
    t.sort((x, y) => (x.type === "hard" ? 0 : 1) - (y.type === "hard" ? 0 : 1));
    const overrides = tool.overrides.filter((o) => ev(o.if, a, ctx));
    return { matched: sectors.map((s) => s.id), sectors, t_rules: t.map((x) => x.id), t_items: t, overrides: overrides.map((o) => o.id), override_items: overrides };
  }

  // ---------- 20.2 partners ----------
  function split202(tool, owners, weights) {
    const w = weights || tool.worksheet.weights;
    const scores = {};
    let total = 0;
    Object.keys(owners).forEach((n) => { scores[n] = Object.keys(w).reduce((s, k) => s + w[k] * (owners[n][k] || 0), 0); total += scores[n]; });
    const shares = {};
    Object.keys(scores).forEach((n) => (shares[n] = total ? scores[n] / total : 0));
    return { scores, shares };
  }
  function run202(tool, a) {
    const ko = koRun(tool.knockouts, a);
    const ag = tool.agreement_rules.find((r) => ev(r.if, a));
    const addOns = tool.add_ons.filter((c) => ev(c.if, a));
    return { agreement_type: ag ? ag.agreement_type : null, agreement_text: ag ? ag.text : "Answer the structure question to see the agreement", rule: ag ? ag.id : null, knockouts: ko.fired, notes: ko.notes, adds: ko.adds, stops: ko.stops, add_ons: addOns.map((c) => c.id), add_on_items: addOns };
  }

  // ---------- 21.2 import and export ----------
  function run212(tool, a) {
    const ko = koRun(tool.knockouts, a);
    const applies = tool.applies.filter((r) => ev(r.if, a));
    const h = tool.handling.find((r) => ev(r.if, a));
    return { knockouts: ko.fired, notes: ko.notes, stops: ko.stops, applies: applies.map((r) => r.id), apply_items: applies, customs_method: h.customs_method, customs_text: h.text, handling_rule: h.id };
  }

  // ---------- 22.2 home business ----------
  function run222(tool, a) {
    const ko = koRun(tool.knockouts, a);
    const matched = new Set(ko.fired);
    const ctx = mfns(matched);
    const rating = tool.rating_rules.find((r) => ev(r.if, a, ctx));
    const applies = tool.applies.filter((r) => ev(r.if, a));
    return { knockouts: ko.fired, notes: ko.notes, stops: ko.stops, home_rating: rating.home_rating, rating_rule: rating.id, rating_text: rating.text, applies: applies.map((r) => r.id), apply_items: applies, move_out: tool.move_out_triggers };
  }

  // ---------- 23.2 franchise or buy ----------
  function calc232(tool, a) {
    const price = num(a.t23_price) || 0, startup = num(a.t23_startup) || 0, fees = num(a.t23_fees) || 0, wc = num(a.t23_working_capital) || 0;
    const own = num(a.t23_own_cash);
    const out = {};
    const need = price + startup + fees + wc;
    if (a.t23_price != null || a.t23_working_capital != null) out.total_need = need;
    if (own != null && need > 0) out.own_cash_share = own / need;
    const fp = num(a.t23_fee_pct), cp = num(a.t23_cost_pct);
    if (fp != null && cp != null) out.fee_test = fp / (100 - cp);
    const np = num(a.t23_normalised_profit);
    if (np && a.t23_price != null) out.earnings_multiple = price / np;
    const lr = num(a.t23_loan_repayments);
    if (np && lr) out.debt_cover = np / lr;
    const oe = num(a.t23_owner_earnings);
    if (own != null && oe) out.payback_years = own / oe;
    return out;
  }
  function run232(tool, answers) {
    const a = prep(tool, answers);
    const ctx = { low_cost_home_franchise: false };
    const scores = {};
    tool.routes.forEach((r) => {
      let s = 0;
      tool.scoring[r].fits.forEach((e) => { if (ev(e, a, ctx)) s += 2; });
      tool.scoring[r].poor.forEach((e) => { if (ev(e, a, ctx)) s -= 2; });
      scores[r] = s;
    });
    const q9 = a.t23_q9;
    const f = tool.route_filter;
    let shown;
    if (Array.isArray(f[q9])) shown = f[q9].slice();
    else shown = f.not_yet.always.slice().concat(f.not_yet.optional.filter((r) => scores[r] >= f.not_yet.min_score));
    if (a.t23_q10 === "sole_partnership") shown = shown.filter((r) => r !== "buy_shares");
    const ranked = tool.routes.filter((r) => shown.includes(r)).sort((x, y) => scores[y] - scores[x]);
    const ko = koRun(tool.knockouts, a);
    let deal = null, dealRule = null, dealText = null;
    if (ev(tool.deal_applies_if, a)) {
      const d = tool.deal_rules.find((r) => ev(r.if, a));
      if (d) { deal = d.deal_structure; dealRule = d.id; dealText = d.text; }
      else if (a.t23_q10 === "company") { deal = "ask_adviser"; dealRule = "none"; dealText = tool.deal_fallback; }
    }
    const conflict = ev("eq(t23_q10,'company') && (eq(t23_seller_keeps_assets,true) || eq(t23_big_liabilities,true)) && eq(t23_contracts_tied_to_company,true)", a);
    const top2 = ranked.slice(0, 2);
    const closeTop = ranked.length > 1 && scores[ranked[0]] - scores[ranked[1]] <= 2;
    return { scores, routes_shown: ranked, top_two: top2, close: closeTop, knockouts: ko.fired, notes: ko.notes, stops: ko.stops, adds: ko.adds, deal_structure: deal, deal_rule: dealRule, deal_text: dealText, deal_conflict: conflict, calc: calc232(tool, a) };
  }

  // ---------- 24.2 purpose-led ----------
  function run242(tool, a0) {
    const a = Object.assign({}, a0);
    const ko = koRun(tool.knockouts, a);
    let q3 = a.t24_q3;
    if (ko.fired.includes("K7")) q3 = "no";
    const base = Object.assign({}, a, { t24_q3_eff: q3 });
    const chain = [];
    let form = null, ruleId = null, text = null, guide = null, r11 = false;
    for (const id of tool.evaluation_order) {
      const r = tool.rules.find((x) => x.id === id);
      const m = new Set(ko.fired);
      const ctx = mfns(m);
      if (id === "R11") {
        if (!ev(r.if, base, ctx)) continue;
        chain.push("R11");
        r11 = a.t24_q3 === "no";
        base.t24_q3_eff = "yes";
        continue;
      }
      if (!ev(r.if, base, ctx)) continue;
      chain.push(id); form = r.structure_purpose_form; ruleId = id; text = r.text; guide = r.guide;
      break;
    }
    const ctx2 = { structure_purpose_form: form };
    const applies = tool.applies.filter((r) => ev(r.if, base, ctx2));
    const alts = tool.alternatives.filter((r) => ev(r.if, base, ctx2)).map((r) => r.id);
    if (r11) alts.push("ALT_R11_DECLINED");
    return { structure_purpose_form: form, rule: ruleId, rules: chain, text, guide, knockouts: ko.fired, notes: ko.notes, stops: ko.stops, q3_effective: base.t24_q3_eff, r11_suggestion_shown: r11, applies: applies.map((r) => r.id), apply_items: applies, alternatives: alts, alt_items: tool.alternatives.filter((x) => alts.includes(x.id)), needs_trading_arm: alts.includes("ALT2") };
  }

  // ---------- registry ----------
  const RUN = { "2.2": run22, "4.3": run43, "5.2": runLists, "6.5": run65, "7.2": run72, "8.2": run82, "9.2": run92, "12.2": runLists, "13.2": run132, "14.2": run142, "16.2": run162, "19.2": run192, "20.2": run202, "21.2": run212, "22.2": run222, "23.2": run232, "24.2": run242 };
  function runTool(id, tool, answers) {
    const a = id === "5.2" || id === "12.2" || id === "19.2" || id === "23.2" ? answers : answers;
    return RUN[id](tool, a);
  }

  // ---------- replay of worked examples ----------
  function checkExample2(id, tool, ex) {
    const e = ex.expect, fails = [];
    const eqv = (name, got, want) => { if (want !== undefined && got !== want) fails.push(name + " " + JSON.stringify(got) + " != " + JSON.stringify(want)); };
    const setEq = (name, got, want) => { if (want && !same(uniq(got), want)) fails.push(name + " [" + got.join(",") + "] != [" + want.join(",") + "]"); };
    const sub = (name, got, want) => { if (want && !incl(got, want)) fails.push(name + " missing [" + want.filter((x) => !got.includes(x)).join(",") + "] in [" + got.join(",") + "]"); };
    const scores = (got, want) => Object.keys(want || {}).forEach((k) => { if (got[k] !== want[k]) fails.push("score " + k + " " + got[k] + " != " + want[k]); });
    const close = (name, got, want, tol) => { if (want !== undefined && (got == null || Math.abs(got - want) > (tol || 0.005))) fails.push(name + " " + got + " != " + want); };
    let r;
    switch (id) {
      case "2.2": r = run22(tool, ex.answers); eqv("plan_format", r.plan_format, e.plan_format); sub("sections", r.sections, e.sections_include); eqv("reviewer", r.plan_format, e.reviewer); break;
      case "4.3": r = run43(tool, ex.answers); eqv("vat_result", r.vat_result, e.vat_result); eqv("score", r.score, e.score); break;
      case "5.2": r = runLists(tool, ex.answers); setEq("required", codes(r.lists.required), e.required); setEq("likely", codes(r.lists.likely), e.likely); sub("quick_check", codes(r.lists.quick_check), e.quick_check); setEq("licence_checklist", r.outputs, e.licence_checklist); break;
      case "12.2": r = runLists(tool, ex.answers); setEq("applies", codes(r.lists.applies), e.applies); sub("check", codes(r.lists.check), e.check); setEq("output", r.outputs, e.output); break;
      case "6.5": r = run65(tool, ex.answers); eqv("top", r.top, e.top); eqv("runner_up", r.runner_up, e.runner_up); scores(r.scores, e.scores); sub("also", r.also, e.also_worth_considering); break;
      case "7.2": {
        r = run72(tool, ex.answers);
        setEq("required", r.required.map((x) => x.cover), e.required);
        if (e.very_likely) { setEq("very_likely", Object.keys(r.very_likely), Object.keys(e.very_likely)); scores(r.very_likely, e.very_likely); }
        if (e.worth_considering) { setEq("worth_considering", Object.keys(r.worth_considering), Object.keys(e.worth_considering)); scores(r.worth_considering, e.worth_considering); }
        break;
      }
      case "8.2": r = run82(tool, ex.answers); eqv("score", r.score, e.score); eqv("verdict", r.verdict, e.verdict); setEq("warnings", r.warnings, e.warnings); if (e.name_unusable) eqv("name_unusable", r.name_unusable, true); eqv("logo_route", r.logo_route, e.logo_route); break;
      case "9.2": r = run92(tool, ex.answers); eqv("website_rule", r.website_rule, e.website_rule); eqv("website_route", r.website_route, e.website_route); eqv("email_rule", r.email_rule, e.email_rule); eqv("email_provider", r.email_provider, e.email_provider); sub("extras", r.extra_ids, e.extras_include); eqv("override", r.override, e.override); if (e.website_detail_includes && !r.website_detail.includes(e.website_detail_includes)) fails.push("website_detail lacks '" + e.website_detail_includes + "'"); break;
      case "13.2": r = run132(tool, ex.answers); setEq("rules", r.rules, e.rules); setEq("overrides", r.overrides, e.overrides); break;
      case "14.2": r = run142(tool, ex.answers); eqv("launch_status", r.launch_status, e.launch_status); eqv("launch_style", r.launch_style, e.launch_style); eqv("launch_style_label", r.launch_style_label, e.launch_style_label); setEq("blockers", r.blockers, e.blockers); break;
      case "16.2": {
        if (e.employer_ni != null) { const c = calc162(tool, ex.answers); r = c; ["employer_ni", "employer_pension", "total_cost", "min_wage_check"].forEach((k) => close(k, c[k], e[k])); break; }
        r = run162(tool, ex.answers); eqv("help_type", r.help_type, e.help_type); eqv("rule", r.rule, e.rule); setEq("knockouts", r.knockouts, e.knockouts); sub("adds", r.adds, e.adds); sub("overrides", r.overrides, e.overrides); sub("warn", r.knockouts, e.warn); break;
      }
      case "19.2": r = run192(tool, ex.answers); setEq("matched", r.matched, e.matched); setEq("t_rules", r.t_rules, e.t_rules); if (e.not) e.not.forEach((n) => { if (r.t_rules.includes(n)) fails.push(n + " fired but should not"); }); sub("overrides", r.overrides, e.overrides); break;
      case "20.2": {
        if (e.A_score != null) { const s = split202(tool, tool.worksheet.test.owners); close("A_score", s.scores.A, e.A_score); close("B_score", s.scores.B, e.B_score); close("A_share", s.shares.A, e.A_share, 0.01); close("B_share", s.shares.B, e.B_share, 0.01); r = s; break; }
        r = run202(tool, ex.answers); eqv("agreement_type", r.agreement_type, e.agreement_type); setEq("knockouts", r.knockouts, e.knockouts); setEq("add_ons", r.add_ons, e.add_ons); break;
      }
      case "21.2": r = run212(tool, ex.answers); setEq("applies", r.applies, e.applies); setEq("knockouts", r.knockouts, e.knockouts); eqv("customs_method", r.customs_method, e.customs_method); break;
      case "22.2": {
        r = run222(tool, ex.answers); setEq("knockouts", r.knockouts, e.knockouts); eqv("home_rating", r.home_rating, e.home_rating); eqv("rule", r.rating_rule, e.rule); setEq("applies", r.applies, e.applies);
        if (e.red_variant) { const r2 = run222(tool, Object.assign({}, ex.answers, e.red_variant.answers)); eqv("red_variant rating", r2.home_rating, e.red_variant.home_rating); eqv("red_variant rule", r2.rating_rule, e.red_variant.rule); }
        break;
      }
      case "23.2": {
        if (e.fee_test != null) { r = calc232(tool, ex.answers); close("fee_test", r.fee_test, e.fee_test); break; }
        r = run232(tool, ex.answers); setEq("routes_shown", r.routes_shown, e.routes_shown); scores(r.scores, e.scores);
        if (e.top_two && JSON.stringify(r.top_two) !== JSON.stringify(e.top_two)) fails.push("top_two " + r.top_two.join(",") + " != " + e.top_two.join(","));
        setEq("knockouts", r.knockouts, e.knockouts); eqv("deal_structure", r.deal_structure, e.deal_structure); eqv("deal_rule", r.deal_rule, e.rule); break;
      }
      case "24.2": r = run242(tool, ex.answers); eqv("structure_purpose_form", r.structure_purpose_form, e.structure_purpose_form); eqv("rule", r.rule, e.rule); if (e.rules) { if (JSON.stringify(r.rules) !== JSON.stringify(e.rules)) fails.push("rules " + r.rules.join(",") + " != " + e.rules.join(",")); } setEq("knockouts", r.knockouts, e.knockouts); setEq("applies", r.applies, e.applies); eqv("r11_suggestion_shown", e.r11_suggestion_shown ? r.r11_suggestion_shown : undefined, e.r11_suggestion_shown ? true : undefined); sub("alternatives", r.alternatives, e.alternatives); break;
      default: throw new Error("unknown tool " + id);
    }
    return { fails, result: r };
  }

  function replayAll2(data) {
    const out = [];
    Object.keys(data.tools).forEach((id) => {
      const tool = data.tools[id];
      tool.worked_examples.forEach((ex, i) => {
        let c;
        try { c = RUN[id] ? checkExample2(id, tool, ex) : E.checkExample(id, tool, ex, data.facts); } catch (err) { c = { fails: ["error: " + err.message] }; }
        out.push({ tool: id, n: i + 1, name: ex.name, pass: c.fails.length === 0, fails: c.fails, advisory: c.advisory || [] });
      });
    });
    return out;
  }

  const api = { run22, run43, runLists, run65, run72, run82, run92, run132, run142, run162, calc162, run192, run202, split202, run212, run222, run232, calc232, run242, RUN, runTool, checkExample2, replayAll2, prep, codes };
  Object.assign(E, api);
  if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : this);
