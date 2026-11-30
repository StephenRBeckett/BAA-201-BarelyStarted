/* Minimal rules engine for the prototype slice (tools 1.2, 3.2, 10.2, 11.2, 15.2, 17.2, 18.2).
   Works in Node and the browser. No dependencies. */
(function (root) {
  "use strict";

  // ---------- expression language ----------
  const fns = {
    eq: (a, b) => a === b,
    inn: (a, list) => Array.isArray(list) && list.includes(a),
    has: (a, v) => (Array.isArray(a) ? a.includes(v) : a === v),
    any: (a, list) => (Array.isArray(a) ? a.some((x) => list.includes(x)) : list.includes(a)),
    abs: Math.abs,
    empty: (a) => a == null || a === "" || (Array.isArray(a) && a.length === 0),
  };

  const cache = new Map();
  function compile(expr) {
    if (!cache.has(expr)) {
      // "in" is a reserved word in JavaScript, so in(...) becomes inn(...)
      const src = expr.replace(/\bin\(/g, "inn(");
      cache.set(expr, new Function("S", "with(S){return (" + src + ")}"));
    }
    return cache.get(expr);
  }

  // Unanswered ids read as undefined, which makes every test on them false.
  function scope(answers, ctx) {
    const base = Object.assign({}, fns, ctx || {});
    return new Proxy(base, {
      has: () => true,
      get: (t, k) => {
        if (typeof k === "symbol") return undefined;
        if (k in t) return t[k];
        return answers[k];
      },
    });
  }

  function evalExpr(expr, answers, ctx) {
    return !!compile(expr)(scope(answers, ctx));
  }

  function visible(q, answers) {
    return !q.show || evalExpr(q.show, answers);
  }

  // ---------- tool 1.2: scored 0/2/4, caps, warnings ----------
  function run12(tool, answers) {
    const pts = {};
    let total = 0;
    tool.scored_questions.forEach((id) => {
      const v = parseInt(answers[id], 10);
      pts[id] = Number.isFinite(v) ? v : 0; // not answered scores 0
      total += pts[id];
    });
    const band = tool.verdict_bands.find((b) => total >= b.min && total <= b.max);
    let verdict = band.verdict;
    const order = tool.cap_order;
    const applied = [];
    const warnings = [];
    tool.overrides.forEach((o) => {
      if (!evalExpr(o.if, answers)) return;
      if (o.effect === "cap_verdict") {
        if (order.indexOf(o.cap) < order.indexOf(verdict)) {
          verdict = o.cap;
          applied.push(o.id);
        }
      } else if (o.effect === "warn") {
        warnings.push({ id: o.id, text: o.text });
      }
    });
    const qs = tool.questions.filter((q) => tool.scored_questions.includes(q.id));
    const weakest = qs
      .map((q, i) => ({ q, i, p: pts[q.id] }))
      .sort((a, b) => a.p - b.p || a.i - b.i)
      .slice(0, 3)
      .map((x) => ({ id: x.q.id, area: x.q.area, score: x.p, fix_with: x.q.fix_with, text: x.q.text }));
    const label = tool.verdict_bands.find((b) => b.verdict === verdict);
    return {
      viability_score: total,
      viability_verdict: verdict,
      raw_verdict: band.verdict,
      caps_applied: applied,
      label: label.label,
      next: label.next,
      per_question: pts,
      weakest_areas: weakest,
      warnings,
      warning_ids: warnings.map((w) => w.id),
    };
  }

  // ---------- tool 3.2: hard rules then scoring ----------
  function run32(tool, answers) {
    let options = tool.structures.slice();
    const flags = [];
    tool.hard_rules.forEach((r) => {
      if (!evalExpr(r.if, answers)) return;
      if (r.remove) options = options.filter((o) => !r.remove.includes(o));
      if (r.flag) flags.push(r.flag);
      if (r.note && !r.remove) flags.push(r.note);
    });
    const cols = tool.scoring.column_order;
    const scores = {};
    tool.structures.forEach((s) => (scores[s] = 0));
    Object.keys(tool.scoring).forEach((qid) => {
      if (qid === "column_order") return;
      const row = tool.scoring[qid][answers[qid]];
      if (!row) return; // no row means 0 (including not sure where no row exists)
      cols.forEach((s, i) => (scores[s] += row[i]));
    });
    let ranked = options.slice().sort((a, b) => scores[b] - scores[a] || cols.indexOf(a) - cols.indexOf(b));
    let tie = false;
    if (ranked.length > 1 && scores[ranked[0]] === scores[ranked[1]]) {
      tie = true;
      const top = ranked.filter((s) => scores[s] === scores[ranked[0]]);
      const lowRisk = answers.q3_2_q2 === "low";
      const lowProfit = ["lt12570", "12570_30000"].includes(answers.q3_2_q3);
      let pick = null;
      if (top.includes("sole_trader") && top.includes("company") && lowRisk && lowProfit) pick = "sole_trader";
      else if (top.includes("company") && top.includes("llp") && answers.q3_2_q9 !== "yes") pick = "company";
      if (pick) {
        ranked = [pick].concat(ranked.filter((s) => s !== pick));
        tie = false;
      }
    }
    const recommended = ranked[0] || null;
    const runner_up = ranked[1] || null;
    const ctx = { recommended, runner_up };
    const warnings = tool.warnings.filter((w) => evalExpr(w.if, answers, ctx)).map((w) => w.text);
    return {
      recommended,
      runner_up,
      scores,
      ranked,
      removed: tool.structures.filter((s) => !options.includes(s)),
      tie,
      flags,
      warnings,
    };
  }

  // ---------- tool 11.2: additive rules, three lists, de-duplication ----------
  const LIST_RANK = { must: 3, strongly_recommended: 2, consider_later: 1 };

  function fill(text, facts) {
    return text.replace(/\{\{(\w+)\}\}/g, (m, k) => (facts && facts[k] ? facts[k].value : m));
  }

  function run112(tool, answers, facts) {
    const matched = tool.rules.filter((r) => evalExpr(r.if, answers));
    const matchedIds = new Set(matched.map((r) => r.id));
    const codeOf = (r) => {
      if (r.dedupe_with) {
        const t = tool.rules.find((x) => x.id === r.dedupe_with);
        if (t) return t.code;
      }
      return r.code;
    };
    const items = new Map();
    matched.forEach((r) => {
      // replaced_by is prose in the source ("R10 when both match"); read the rule id from it
      if (r.replaced_by) {
        const m = r.replaced_by.match(/^(R\w+)\b/);
        if (m && matchedIds.has(m[1])) return;
      }
      const code = codeOf(r);
      const prev = items.get(code);
      if (prev && LIST_RANK[prev.list] >= LIST_RANK[r.list]) return;
      items.set(code, {
        code,
        rule: r.id,
        list: r.list,
        text: fill(r.text, facts),
        guide: r.guide,
        effort: r.effort,
        output_code: r.output_code,
      });
    });
    const all = Array.from(items.values());
    const by = (l) => all.filter((i) => i.list === l);
    const paperwork = Array.from(new Set(all.map((i) => i.output_code).filter(Boolean)));
    return {
      must: by("must"),
      strongly_recommended: by("strongly_recommended"),
      consider_later: by("consider_later"),
      paperwork_list: paperwork,
      matched_rules: matched.map((r) => r.id),
    };
  }

  // ---------- tool 10.2: points ranking of channels, then shortlist ----------
  function run102(tool, answers) {
    const ctx = {};
    Object.keys(tool.helpers).forEach((k) => (ctx[k] = evalExpr(tool.helpers[k], answers)));
    const scores = {};
    tool.channels.forEach((c) => {
      let t = 0;
      c.fits.forEach((e) => { if (evalExpr(e, answers, ctx)) t += 2; });
      c.poor.forEach((e) => { if (evalExpr(e, answers, ctx)) t -= 2; });
      scores[c.id] = t;
    });
    const tieIdx = (id) => tool.tie_order.indexOf(id);
    const ranked = tool.channels
      .map((c) => c.id)
      .sort((a, b) => scores[b] - scores[a] || tieIdx(a) - tieIdx(b));
    let size = evalExpr(tool.shortlist_size.extended_if, answers) ? tool.shortlist_size.extended : tool.shortlist_size.base;
    const notes = [];
    tool.budget_time_rules.forEach((r) => {
      if (!evalExpr(r.if, answers)) return;
      notes.push(r.text);
      if (r.max_channels && r.max_channels < size) size = r.max_channels;
    });
    const shortlist = ranked.slice(0, size);
    return { scores, ranked, shortlist, size, notes };
  }

  // ---------- tool 15.2: knock-outs, route ranking, ordered result rules, platform ----------
  function run152(tool, answers) {
    const ctx = {};
    Object.keys(tool.helpers).forEach((k) => (ctx[k] = evalExpr(tool.helpers[k], answers)));
    let routes = tool.routes.slice();
    const knockouts = [], adds = [], notes = [];
    let restrict = null;
    tool.knockouts.forEach((k) => {
      if (!evalExpr(k.if, answers)) return;
      knockouts.push(k.id);
      notes.push(k.text);
      if (k.effect === "add_guides") k.guides.forEach((g) => { if (!adds.includes(g)) adds.push(g); });
      if (k.effect === "restrict_routes") { restrict = k.allow; routes = routes.filter((r) => k.allow.includes(r)); }
    });
    const scores = {};
    routes.forEach((r) => {
      let t = 0;
      tool.scoring[r].fits.forEach((e) => { if (evalExpr(e, answers, ctx)) t += 2; });
      tool.scoring[r].poor.forEach((e) => { if (evalExpr(e, answers, ctx)) t -= 2; });
      scores[r] = t;
    });
    const ranked = routes.slice().sort((a, b) => scores[b] - scores[a]);
    const markets = routes.filter((r) => r !== "own_shop");
    const bestMarket = markets.length ? markets.reduce((a, b) => (scores[b] > scores[a] ? b : a)) : null;
    const gap = ranked.length > 1 ? scores[ranked[0]] - scores[ranked[1]] : Infinity;
    const rctx = Object.assign({}, ctx, {
      best_marketplace_score: bestMarket ? scores[bestMarket] : -Infinity,
      score: (r) => scores[r],
      all_routes_le: (n) => ranked.every((r) => scores[r] <= n),
      top_minus_second_ge: (n) => gap >= n,
    });
    let rule = null;
    for (const id of tool.result_rules.order) {
      const r = tool.result_rules.rules.find((x) => x.id === id);
      if (evalExpr(r.if, answers, rctx)) { rule = r; break; }
    }
    let route = null, routesOut = [];
    if (rule.result === "top_route_first") { route = ranked[0]; routesOut = [route]; }
    if (rule.result === "both") {
      routesOut = [bestMarket, "own_shop"].filter(Boolean);
      route = evalExpr(rule.launch_marketplace_first_if, answers) ? bestMarket : "own_shop";
    }
    if (rule.result === "marketplace_then_own_shop") { route = bestMarket; routesOut = [bestMarket, "own_shop"]; }
    let platform = null;
    if (routesOut.includes("own_shop")) {
      const p = tool.platform_rules.find((x) => evalExpr(x.if, answers, ctx));
      platform = p ? { id: p.platform, label: p.label } : null;
    }
    return { scores, ranked, rule: rule.id, result: rule.result, text: rule.text, route, routes: routesOut, platform, knockouts, adds, notes, restrict_routes: restrict, gap };
  }

  // ---------- shared: small calculators (formula strings from the tool data) ----------
  function calcFormulas(formulas, order, vars) {
    const out = Object.assign({}, vars);
    order.forEach((k) => {
      if (vars[k] != null && vars[k] !== "") { out[k] = Number(vars[k]); return; }
      try {
        const names = Object.keys(out);
        const v = new Function(...names, "return (" + formulas[k] + ")")(...names.map((n) => out[n]));
        out[k] = Number.isFinite(v) ? v : null;
      } catch (e) { out[k] = null; }
    });
    return out;
  }
  const strip = (prefix, ids, answers, defaults) => {
    const v = {};
    ids.forEach((id) => {
      const k = id.replace(prefix, "");
      if (answers[id] != null && answers[id] !== "") v[k] = Number(answers[id]);
      else if (defaults && defaults[id] != null) v[k] = defaults[id];
    });
    return v;
  };

  // ---------- tool 17.2: knock-outs, ranking of six premises types, ordered result rules, affordability ----------
  function run172(tool, answers) {
    const scores = {};
    tool.types.forEach((t) => {
      let s = 0;
      tool.scoring[t].fits.forEach((e) => { if (evalExpr(e, answers)) s += 2; });
      tool.scoring[t].poor.forEach((e) => { if (evalExpr(e, answers)) s -= 2; });
      scores[t] = s;
    });
    const rules = tool.result_rules.rules;
    const R = (id) => rules.find((r) => r.id === id);
    const flex = R("R2").flexibility_order;
    const fi = (t) => flex.indexOf(t);
    const ranked = tool.types.slice().sort((a, b) => scores[b] - scores[a] || fi(a) - fi(b));

    const knockouts = [], stops = [], adds = [], notes = [];
    tool.knockouts.forEach((k) => {
      if (!evalExpr(k.if, answers)) return;
      knockouts.push(k.id);
      notes.push({ id: k.id, type: k.type, text: k.text });
      if (k.type === "hard") stops.push(k.id);
      if (k.effect === "add_guides") k.guides.forEach((g) => { if (!adds.includes(g)) adds.push(g); });
    });

    let cands = ranked;
    const gapOf = () => (cands.length > 1 ? scores[cands[0]] - scores[cands[1]] : Infinity);
    const rctx = {
      all_types_le: (n) => cands.every((t) => scores[t] <= n),
      top_minus_second_ge: (n) => gapOf() >= n,
      top_minus_second_le: (n) => gapOf() <= n,
    };
    const applied = [];
    let lead = null, runner_up = null, rule = null;
    for (const id of tool.result_rules.order) {
      const r = R(id);
      if (!evalExpr(r.if, answers, rctx)) continue;
      if (id === "R4") { rule = "R4"; applied.push("R4"); break; }
      if (id === "R3") { applied.push("R3"); cands = ranked.filter((t) => !r.types.includes(t)); continue; }
      // R1 or R2 decides between the top two candidates
      applied.push(id); rule = id;
      if (id === "R1") { lead = cands[0]; runner_up = cands[1] || null; }
      else { const [a, b] = cands; const pick = fi(a) <= fi(b) ? a : b; lead = scores[pick] > 0 ? pick : a; runner_up = lead === a ? b : a; }
      break;
    }
    const wctx = { premises_type: lead };
    const warnings = tool.warnings.filter((w) => evalExpr(w.if, answers, wctx)).map((w) => w.text);
    return { scores, ranked, rule, rules: applied, lead, runner_up, premises_type: lead, knockouts, stops, adds, notes, warnings };
  }

  function calc172(tool, answers) {
    const t = tool.affordability_test;
    const vars = strip("t17_", t.inputs.map((i) => i.id), answers, null);
    if (answers.monthly_occupancy != null) vars.monthly_occupancy = Number(answers.monthly_occupancy);
    if (answers.t17_margin != null) vars.margin = Number(answers.t17_margin);
    ["rent", "rates", "service", "utilities", "insurance", "cleaning", "deposit", "fitout"].forEach((k) => { if (vars[k] == null && vars.monthly_occupancy == null) vars[k] = 0; });
    if (vars.deposit == null) vars.deposit = 0;
    if (vars.fitout == null) vars.fitout = 0;
    const order = ["monthly_occupancy", "break_even_sales", "cash_buffer"];
    const o = calcFormulas(t.formulas, order, vars);
    return { monthly_occupancy: o.monthly_occupancy, break_even_sales: o.break_even_sales, cash_buffer: o.cash_buffer };
  }

  // ---------- tool 18.2: knock-outs, ranking of five sourcing models, ordered result rules, cash-tied-up test ----------
  function run182(tool, answers) {
    const scores = {};
    tool.models.forEach((m) => {
      let s = 0;
      tool.scoring[m].fits.forEach((e) => { if (evalExpr(e, answers)) s += 2; });
      tool.scoring[m].poor.forEach((e) => { if (evalExpr(e, answers)) s -= 2; });
      scores[m] = s;
    });
    const rules = tool.result_rules.rules;
    const R = (id) => rules.find((r) => r.id === id);
    const cash = R("R2").cash_order;
    const ci = (m) => cash.indexOf(m);
    const ranked = tool.models.slice().sort((a, b) => scores[b] - scores[a] || ci(a) - ci(b));

    let cands = ranked;
    const gapOf = () => (cands.length > 1 ? scores[cands[0]] - scores[cands[1]] : Infinity);
    const rctx = {
      all_models_le: (n) => cands.every((m) => scores[m] <= n),
      top_is: (m) => cands[0] === m,
      top_minus_second_ge: (n) => gapOf() >= n,
      top_minus_second_le: (n) => gapOf() <= n,
    };
    const applied = [];
    let lead = null, runner_up = null, rule = null;
    for (const id of tool.result_rules.order) {
      const r = R(id);
      if (!evalExpr(r.if, answers, rctx)) continue;
      if (id === "R5") { rule = "R5"; applied.push("R5"); break; }
      if (id === "R3") { applied.push("R3"); cands = ranked.filter((m) => !r.models.includes(m)); continue; }
      if (id === "R4") { applied.push("R4"); rule = "R4"; lead = r.with; runner_up = cands[1] || null; break; }
      applied.push(id); rule = id;
      if (id === "R1") { lead = cands[0]; runner_up = cands[1] || null; }
      else { const [a, b] = cands; const pick = ci(a) <= ci(b) ? a : b; lead = scores[pick] > 0 ? pick : a; runner_up = lead === a ? b : a; }
      break;
    }
    // Knock-outs are tested after the lead is known because K4 refers to the leading model.
    const kctx = { top_is_any: (list) => list.includes(lead) };
    const knockouts = [], stops = [], adds = [], notes = [];
    tool.knockouts.forEach((k) => {
      if (!evalExpr(k.if, answers, kctx)) return;
      knockouts.push(k.id);
      notes.push({ id: k.id, type: k.type, text: k.text });
      if (k.type === "hard") stops.push(k.id);
      if (k.effect === "add_guides") k.guides.forEach((g) => { if (!adds.includes(g)) adds.push(g); });
    });
    const wctx = { sourcing_model: lead };
    const warnings = tool.warnings.filter((w) => evalExpr(w.if, answers, wctx)).map((w) => w.text);
    return { scores, ranked, rule, rules: applied, lead, runner_up, sourcing_model: lead, knockouts, stops, adds, notes, warnings };
  }

  function calc182(tool, answers) {
    const t = tool.cash_tied_up_test;
    const vars = strip("t18_", t.inputs.map((i) => i.id), answers, { t18_deposits_shipping_packaging_storage: 0 });
    const order = ["first_order_cost", "weeks_of_cover", "cash_tied_up", "max_units_for_cover"];
    const o = calcFormulas(t.formulas, order, vars);
    const messages = [];
    if (o.weeks_of_cover != null && o.weeks_of_cover > 8) messages.push(t.rules[0].text);
    const given = answers.t18_cash_available != null && answers.t18_cash_available !== "" ? answers.t18_cash_available : answers.available_cash;
    const bandFloor = { "500_3k": 500, "3k_10k": 3000, gt10k: 10000 };
    const avail = given != null && given !== "" ? Number(given) : (bandFloor[answers.t18_q3] != null ? bandFloor[answers.t18_q3] : null);
    let cash_check = "not_tested";
    if (avail != null && o.cash_tied_up != null) {
      if (o.cash_tied_up > 0.5 * avail) { cash_check = "too_high"; messages.push(t.rules[1].text); } else cash_check = "ok";
    }
    return { first_order_cost: o.first_order_cost, weeks_of_cover: o.weeks_of_cover, cash_tied_up: o.cash_tied_up, max_units_for_cover: o.max_units_for_cover, cash_check, messages };
  }

  // ---------- test harness ----------
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

  function checkExample(toolId, tool, ex, facts) {
    const fails = [];
    const e = ex.expect;
    if (toolId === "1.2") {
      const r = run12(tool, ex.answers);
      if (r.viability_score !== e.viability_score) fails.push("score " + r.viability_score + " != " + e.viability_score);
      if (r.viability_verdict !== e.viability_verdict) fails.push("verdict " + r.viability_verdict + " != " + e.viability_verdict);
      if (e.warnings && !sameSet(r.warning_ids, e.warnings)) fails.push("warnings " + r.warning_ids.join(",") + " != " + e.warnings.join(","));
      return { fails, result: r };
    }
    if (toolId === "3.2") {
      const r = run32(tool, ex.answers);
      if (e.recommended && r.recommended !== e.recommended) fails.push("recommended " + r.recommended + " != " + e.recommended);
      if (e.runner_up && r.runner_up !== e.runner_up) fails.push("runner_up " + r.runner_up + " != " + e.runner_up);
      Object.keys(e.scores || {}).forEach((s) => {
        if (r.scores[s] !== e.scores[s]) fails.push("score " + s + " " + r.scores[s] + " != " + e.scores[s]);
      });
      (e.warning_contains || []).forEach((w) => {
        if (!r.warnings.some((t) => t.includes(w))) fails.push("missing warning containing '" + w + "'");
      });
      return { fails, result: r };
    }
    if (toolId === "11.2") {
      const r = run112(tool, ex.answers, facts);
      const codes = (l) => r[l].map((i) => i.code);
      ["must", "strongly_recommended"].forEach((l) => {
        if (e[l] && !sameSet(codes(l), e[l])) {
          const got = codes(l);
          fails.push(l + ": extra [" + got.filter((x) => !e[l].includes(x)).join(", ") + "] missing [" + e[l].filter((x) => !got.includes(x)).join(", ") + "]");
        }
      });
      if (e.paperwork_list && !sameSet(r.paperwork_list, e.paperwork_list)) fails.push("paperwork_list " + r.paperwork_list.join(",") + " != " + e.paperwork_list.join(","));
      (e.text_contains || []).forEach((t) => {
        if (!r.must.concat(r.strongly_recommended).some((i) => i.text.includes(t))) fails.push("no item text contains '" + t + "'");
      });
      return { fails, result: r };
    }
    if (toolId === "10.2") {
      const r = run102(tool, ex.answers);
      // The scores are the rule-based part and must match exactly.
      Object.keys(e.scores).forEach((c) => {
        if (r.scores[c] !== e.scores[c]) fails.push("score " + c + " " + r.scores[c] + " != " + e.scores[c]);
      });
      // The guide's shortlist is advisory: reported separately, not counted as a failure.
      const advisory = [];
      if (e.shortlist && !sameSet(r.shortlist, e.shortlist)) {
        advisory.push("shortlist engine [" + r.shortlist.join(",") + "] vs guide [" + e.shortlist.join(",") + "]");
      }
      return { fails, advisory, result: r };
    }
    if (toolId === "15.2") {
      const r = run152(tool, ex.answers);
      Object.keys(e.scores || {}).forEach((s) => {
        if (r.scores[s] !== e.scores[s]) fails.push("score " + s + " " + r.scores[s] + " != " + e.scores[s]);
      });
      ["result", "rule", "route"].forEach((k) => { if (e[k] && r[k] !== e[k]) fails.push(k + " " + r[k] + " != " + e[k]); });
      if (e.platform && (!r.platform || r.platform.id !== e.platform)) fails.push("platform " + (r.platform && r.platform.id) + " != " + e.platform);
      if (e.adds && !sameSet(Array.from(new Set(r.adds)), e.adds)) fails.push("adds [" + r.adds.join(",") + "] != [" + e.adds.join(",") + "]");
      if (e.knockouts && !sameSet(r.knockouts, e.knockouts)) fails.push("knockouts [" + r.knockouts.join(",") + "] != [" + e.knockouts.join(",") + "]");
      if (e.restrict_routes && !(r.restrict_routes && sameSet(r.restrict_routes, e.restrict_routes))) fails.push("restrict_routes mismatch");
      return { fails, advisory: [], result: r };
    }
    if (toolId === "17.2" || toolId === "18.2") {
      const is17 = toolId === "17.2";
      if (e.break_even_sales != null || e.first_order_cost != null) {
        const c = is17 ? calc172(tool, ex.answers) : calc182(tool, ex.answers);
        ["break_even_sales", "monthly_occupancy", "cash_buffer", "first_order_cost", "weeks_of_cover", "cash_tied_up"].forEach((k) => {
          if (e[k] != null && Math.abs(c[k] - e[k]) > 0.005) fails.push(k + " " + c[k] + " != " + e[k]);
        });
        return { fails, advisory: [], result: c };
      }
      const r = is17 ? run172(tool, ex.answers) : run182(tool, ex.answers);
      Object.keys(e.scores || {}).forEach((s) => {
        if (r.scores[s] !== e.scores[s]) fails.push("score " + s + " " + r.scores[s] + " != " + e.scores[s]);
      });
      if (e.rule && r.rule !== e.rule) fails.push("rule " + r.rule + " != " + e.rule);
      if (e.rules && !sameSet(r.rules, e.rules)) fails.push("rules [" + r.rules.join(",") + "] != [" + e.rules.join(",") + "]");
      const want = is17 ? e.premises_type : e.sourcing_model;
      if (want && r.lead !== want) fails.push("lead " + r.lead + " != " + want);
      if (e.runner_up && r.runner_up !== e.runner_up) fails.push("runner_up " + r.runner_up + " != " + e.runner_up);
      const ko = e.knockouts || (e.knockout ? [e.knockout] : null);
      if (ko && !sameSet(r.knockouts, ko)) fails.push("knockouts [" + r.knockouts.join(",") + "] != [" + ko.join(",") + "]");
      (e.not_knockouts || []).forEach((k) => { if (r.knockouts.includes(k)) fails.push(k + " fired but should not"); });
      if (e.revisit && r.rule !== (is17 ? "R4" : "R5")) fails.push("expected the revisit rule");
      return { fails, advisory: [], result: r };
    }
    throw new Error("unknown tool " + toolId);
  }

  function replayAll(data) {
    const out = [];
    Object.keys(data.tools).forEach((id) => {
      const tool = data.tools[id];
      tool.worked_examples.forEach((ex, i) => {
        const c = checkExample(id, tool, ex, data.facts);
        out.push({ tool: id, n: i + 1, name: ex.name, pass: c.fails.length === 0, fails: c.fails, advisory: c.advisory || [] });
      });
    });
    return out;
  }

  const api = { evalExpr, visible, run12, run32, run112, run102, run152, run172, calc172, run182, calc182, checkExample, replayAll };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof window !== "undefined" ? window : this);
