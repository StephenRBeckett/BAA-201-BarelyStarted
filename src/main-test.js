const fs = require("fs");
const M = require("./main.js");
const E = require("./engine2.js");
const rd = (f) => JSON.parse(fs.readFileSync(__dirname + "/" + f, "utf8"));
const tools = {}; let facts = {};
["slice-tools", "slice-tools-b", "slice-tools-c", "slice-tools-e", "slice-tools-f", "slice-tools-g", "slice-tools-h", "slice-tools-i"].forEach((f) => { const j = rd(f + ".json"); Object.assign(tools, j.tools); Object.assign(facts, j.facts); });
const data = rd("main-data.json"), cat = rd("main-cat.json");
M.init(data, cat, tools, facts);

function mk(a, opts) {
  const st = M.newState();
  Object.assign(st.a, a);
  opts = opts || {};
  st.u = opts.u || [];
  st.routes = opts.routes || {};
  return st;
}
const results = [];
const scen = [];
let curRuns = null;
const origApply = M.applyTool;
M.applyTool = function (st, id, a) { if (curRuns) curRuns.push({ id, a: JSON.parse(JSON.stringify(a)) }); return origApply(st, id, a); };
function check(name, st, expect, after) {
  let man, err = null, fails = [];
  const snap = { name, a: JSON.parse(JSON.stringify(st.a)), u: st.u.slice(), routes: Object.assign({}, st.routes) };
  curRuns = [];
  try { if (after) after(st); man = M.manual(st); } catch (e) { err = e; }
  snap.runs = curRuns; curRuns = null;
  snap.structure = st.a.structure; snap.structure_status = st.a.structure_status;
  if (/^T\d/.test(name)) scen.push(snap);
  if (err) { results.push({ name, pass: false, fails: ["CRASH " + err.stack.split("\n").slice(0, 3).join(" | ")] }); return; }
  const ids = new Set(man.ids);
  (expect.has || []).forEach((x) => { if (!ids.has(x)) fails.push("missing " + x); });
  (expect.not || []).forEach((x) => { if (ids.has(x)) fails.push("unexpected " + x); });
  (expect.sets || []).forEach((n) => { if (![...ids].some((i) => i.startsWith(n + ".")) && !man.items.some((i) => i.id === "hub" + n)) fails.push("set missing " + n); });
  (expect.notSets || []).forEach((n) => { if ([...ids].some((i) => i.startsWith(n + ".")) || man.items.some((i) => i.id === "hub" + n)) fails.push("set present " + n); });
  if (expect.provisional != null && man.provisional !== expect.provisional) fails.push("provisional=" + man.provisional);
  (expect.flags || []).forEach(([id, flag]) => { const it = man.items.find((i) => i.id === id); if (!it || !it.flags.includes(flag)) fails.push(id + " lacks flag " + flag); });
  if (expect.candidates) { const c = man.candidates.slice().sort().join(); if (c !== expect.candidates.slice().sort().join()) fails.push("candidates " + c); }
  if (expect.min && ids.size < expect.min) fails.push("only " + ids.size + " files");
  if (expect.check) { const m = expect.check(man, st); if (m) fails.push(m); }
  results.push({ name, pass: !fails.length, fails, n: ids.size });
}

const toolRun = (id, answers) => (st) => { M.applyTool(st, id, answers); };

// T1: solo freelance web designer, from home, sure of structure
check("T1 Freelance web designer", mk({ nation: ["eng"], start_route: "scratch", stage: "ready", income: "main", purpose_led: "no", offer: ["services"], sectors: ["none"], customers: ["consumers", "businesses"], reach: ["national"], places: ["home"], home_extent: "admin_only", home_visitors: false, owners: "solo", structure_status: "known", structure: "sole_trader", employ: "none", helpers: [], director_salary: "na", trade_abroad: [], funding_need: "none", prices_in_advance: true, holds_personal_data: true, marketing_messages: true, advertises_reviews: true, website_route: "builder", default_route: "A", buys_in: false, equipment_significant: false, vehicle: false },),
  { sets: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 22], notSets: [15, 16, 17, 18, 19, 20, 21, 23, 24], has: ["3.3", "11.3", "11.4", "11.5", "12.3"], not: ["3.1", "3.2", "3.4", "3.5", "3.6", "4.5", "22.3", "7.3"], provisional: false });

// T2: two friends, café with lease, undecided on structure
check("T2 Café, two friends, structure undecided", mk({ nation: ["eng"], start_route: "scratch", stage: "ready", income: "main", purpose_led: "no", offer: ["goods", "services"], sectors: ["food_drink", "alcohol_entertainment"], customers: ["consumers"], reach: ["local"], places: ["premises"], premises_status: "looking", premises_tenure: "rent", site_visitors: true, online_sales: "none", owners: "multi", owner_count: "2", owner_abroad_or_entity: false, structure_status: "undecided", structure: "undecided", employ: "now", helpers: [], holds_stock: "yes", goods_origin: ["bought_uk"], trade_abroad: [], regulated_goods: ["food"], default_route: "A", funding_need: "none", buys_in: true, equipment_significant: true, vehicle: false }),
  { sets: [17, 19, 20], has: ["3.1", "3.2", "3.4", "3.5", "3.6", "19.3", "5.4", "5.5", "7.3", "20.5", "20.6", "17.4"], not: ["3.3"], candidates: ["partnership", "llp", "company"], provisional: true, flags: [["3.1", "Do this first"], ["3.2", "Do this first"], ["4.4", "Structure needed"], ["6.1", "Structure needed"]], check: (m) => (m.items.some((i) => i.id === "G-STRUCT") ? null : "no G-STRUCT checkpoint") });

// T3: online homeware seller importing from China, Etsy and own shop, spare room
check("T3 Online homeware importer", mk({ nation: ["eng"], start_route: "scratch", stage: "ready", income: "main", purpose_led: "no", offer: ["goods"], sectors: ["none"], customers: ["consumers"], reach: ["national"], places: ["home", "online"], home_extent: "all", tenure: "owned_mortgage", home_visitors: false, online_sales: "both", owners: "solo", structure_status: "known", structure: "sole_trader", employ: "none", helpers: [], holds_stock: "yes", goods_origin: ["bought_overseas"], trade_abroad: ["import"], regulated_goods: ["none"], default_route: "A", funding_need: "none", website_route: "builder" }),
  { sets: [15, 18, 21, 22], has: ["15.3", "15.6", "15.5", "21.3", "21.4", "21.5", "21.8", "22.3", "18.5", "12.6"], not: ["21.6", "17.3", "19.3", "23.6", "24.3"] });

// T4: buying a local cleaning company (shares), five staff
check("T4 Buying a cleaning company", mk({ nation: ["eng"], start_route: "buy_business", stage: "ready", income: "main", purpose_led: "no", offer: ["services"], sectors: ["none"], customers: ["consumers", "businesses"], reach: ["local"], places: ["customer_sites"], owners: "solo", structure_status: "known", structure: "company", employ: "now", helpers: [], director_salary: "yes", trade_abroad: [], holds_personal_data: true, default_route: "A", funding_need: "some", funding_choices: ["bank_loan"] }),
  { sets: [16, 23, 12, 4], has: ["23.6", "23.7", "16.7", "4.5", "12.3", "3.6", "16.3", "16.5", "1.3", "6.6"], not: ["23.5", "3.3"] });

// T5: plumber, one employee, CIS subcontractor, van
check("T5 Plumber with van", mk({ nation: ["eng"], start_route: "scratch", stage: "ready", income: "main", purpose_led: "no", offer: ["services"], sectors: ["construction_trades"], customers: ["consumers"], reach: ["local"], places: ["customer_sites", "vehicle"], owners: "solo", structure_status: "known", structure: "sole_trader", employ: "now", helpers: ["contractors"], trade_abroad: [], default_route: "A", vehicle: true, equipment_significant: true, funding_need: "none" }),
  { sets: [16, 19], has: ["19.7", "16.3", "16.8", "4.5", "7.3", "7.5", "5.6", "17.7"], not: ["19.3", "19.4", "3.6"] });

// T6: child-minder at home
check("T6 Childminder at home", mk({ nation: ["eng"], start_route: "scratch", stage: "ready", income: "main", purpose_led: "no", offer: ["services"], sectors: ["childcare_education"], customers: ["consumers"], reach: ["local"], places: ["home"], home_extent: "all", tenure: "owned_mortgage", home_visitors: true, site_visitors: true, owners: "solo", structure_status: "known", structure: "sole_trader", employ: "none", helpers: [], trade_abroad: [], holds_personal_data: true, default_route: "A", funding_need: "none" }),
  { sets: [19, 22], has: ["19.4", "22.3", "22.4", "12.3", "12.4"], not: ["4.5", "16.3", "19.3", "7.3"] });

// T6b: same, but run tool 22.2 and 19.2 with the prefilled answers (tool integration)
check("T6b Childminder: tools run and feed back", mk({ nation: ["eng"], start_route: "scratch", stage: "ready", income: "main", purpose_led: "no", offer: ["services"], sectors: ["childcare_education"], customers: ["consumers"], reach: ["local"], places: ["home"], home_extent: "all", tenure: "owned_mortgage", home_visitors: true, site_visitors: true, owners: "solo", structure_status: "known", structure: "sole_trader", employ: "none", helpers: [], trade_abroad: [], holds_personal_data: true, default_route: "B", funding_need: "none" }),
  { has: ["19.2", "22.2", "19.4", "22.3"], check: (m, st) => (st.a.home_rating && st.a.regulator_list && st.a.regulator_list.includes("ofsted_or_equivalent") ? null : "tool outputs missing: " + JSON.stringify([st.a.home_rating, st.a.regulator_list])) },
  (st) => { ["19.2", "22.2"].forEach((id) => { const a = M.prefill(id, st); M.applyTool(st, id, a); }); });

// T7: everything "not sure"
(function () {
  const st = mk({ nation: ["eng"], start_route: "not_sure", stage: "idea", employ: "not_sure", default_route: "C", structure: "undecided", structure_status: "undecided" });
  data.questions.forEach((q) => { if (q.ns === false || q.type === "flow" || q.type === "per_decision" || q.type === "date") return; st.u.push(q.sets); });
  check("T7 Everything not sure", st, { provisional: true, min: 120, has: ["24.1", "24.2", "23.2", "16.2", "17.2", "18.2", "3.3", "3.4", "3.5", "3.6", "9.2", "1.1", "2.1"], flags: [["24.1", "Check whether this applies"]] });
})();

// T8: community group, village shop, wants charity status, volunteers plus one paid manager
check("T8 Village shop charity", mk({ nation: ["eng"], start_route: "scratch", stage: "researching", income: "main", purpose_led: "yes", structure_status: "known", structure: "social_other", offer: ["goods"], sectors: ["food_drink"], customers: ["consumers"], reach: ["local"], places: ["premises"], premises_status: "looking", premises_tenure: "rent", site_visitors: true, owners: "multi", owner_count: "3", employ: "now", helpers: ["unpaid_family"], online_sales: "none", holds_stock: "yes", trade_abroad: [], regulated_goods: ["food"], default_route: "B", funding_need: "some" }),
  { sets: [24, 16, 17], has: ["24.6", "24.7", "24.8", "24.4", "24.2", "16.8", "17.4", "19.3"], not: ["3.3", "3.4", "3.5", "3.6", "24.3", "24.5"] },
  (st) => { M.applyTool(st, "24.2", { t24_q1: "A", t24_q2: "ew", t24_q3: "yes", t24_q4: "donations_grants", t24_q5: "none", t24_q6: "board", t24_q7: "staff", t24_q8: "40k_250k", t24_q9: "new", t24_q10: true }); });

// T9: founder unsure whether social enterprise; undecided on structure
check("T9 Unsure social enterprise", mk({ nation: ["eng"], start_route: "scratch", stage: "researching", income: "main", purpose_led: "not_sure", structure_status: "undecided", structure: "undecided", offer: ["services"], sectors: ["none"], customers: ["consumers"], reach: ["local"], places: ["online"], owners: "solo", employ: "none", helpers: [], trade_abroad: [], default_route: "A", funding_need: "none" }, { u: ["purpose_led"] }),
  { has: ["24.1", "24.2", "3.1", "3.2", "24.3", "24.4", "24.5", "24.6"], flags: [["24.1", "Do this first"], ["24.3", "Check whether this applies"]], candidates: ["sole_trader", "partnership", "llp", "company", "social_other"].filter((x) => x !== "partnership" && x !== "llp") });

// Extras
check("X1 Not trading yet, structure decided via 3.2 tool then accepted", mk({ nation: ["eng"], start_route: "scratch", stage: "ready", owners: "solo", default_route: "A" }), { has: ["3.3"], not: ["3.1", "3.6"] }, (st) => { const r = M.applyTool(st, "3.2", { q3_2_q1: "just_me", q3_2_q2: "low", q3_2_q3: "12570_30000", q3_2_q4: "most", q3_2_q6: "no", q3_2_q7: "simplest", q3_2_q8: "not" }); M.setStructure(st, r.recommended, "known"); });
check("X2 Already a company: structure skipped", mk({ nation: ["eng"], stage: "trading_company", owners: "solo", default_route: "A" }), { has: ["3.6"], not: ["3.1", "3.2", "3.3"] });
check("X3 Sole trader moving to company shows 3.6", mk({ nation: ["eng"], stage: "trading_sole", owners: "solo", structure: "company", structure_status: "known", default_route: "A" }), { has: ["3.6"] });
check("X4 Red home rating switches on Guide 17", mk({ nation: ["eng"], places: ["home"], home_extent: "all", default_route: "A", owners: "solo", structure: "sole_trader", structure_status: "known" }), { sets: [17], has: ["17.3", "17.5"] }, (st) => { st.a.home_rating = "red"; });
check("X5 Route C adds overviews", mk({ nation: ["eng"], places: ["online"], offer: ["goods"], default_route: "C", owners: "solo", structure: "sole_trader", structure_status: "known" }), { has: ["1.1", "4.2", "5.1", "7.1", "8.1", "9.1"], not: ["1.2", "4.3"] });
check("X6 Route B adds decision tools", mk({ nation: ["eng"], default_route: "B", owners: "solo", structure: "sole_trader", structure_status: "known", offer: ["services"] }), { has: ["1.2", "2.2", "4.3", "5.2", "7.2", "8.2", "11.2", "12.2", "13.2", "14.2"], not: ["1.1", "4.2"] });
check("X7 Per-decision override beats default", mk({ nation: ["eng"], default_route: "A", owners: "solo", structure: "sole_trader", structure_status: "known" }, { routes: { 7: "B" } }), { has: ["7.2"], not: ["7.1", "4.3"] });
check("X8 Prefill works: 3.2 from owners", mk({ nation: ["eng"], owners: "solo", stage: "trading_sole", sectors: ["none"] }), { check: (m, st) => { const p = M.prefill("3.2", st); return p.q3_2_q1 === "just_me" && p.q3_2_q10 === "sole" && p.q3_2_q9 === "no" ? null : "prefill " + JSON.stringify(p); } });
check("X9 5.2 prefill", mk({ nation: ["eng"], places: ["home", "customer_sites"], sectors: ["food_drink"], regulated_goods: ["food"] }), { check: (m, st) => { const p = M.prefill("5.2", st); return p.t5_q1 === "eng" && p.t5_q4 === true && p.t5_q3.includes("customer") ? null : "prefill " + JSON.stringify(p); } });
check("X10 Unsure on one variable only adds files that read it", mk({ nation: ["eng"], default_route: "A", owners: "solo", structure: "sole_trader", structure_status: "known", offer: ["services"], places: ["home"], home_extent: "admin_only", sectors: ["none"], trade_abroad: [], employ: "none" }, { u: ["helpers"] }), { has: ["16.8", "7.3"], not: ["21.3", "23.6"], provisional: true });

let pass = 0;
results.forEach((r) => { if (r.pass) pass++; console.log((r.pass ? "PASS " : "FAIL ") + r.name + (r.n ? " (" + r.n + " files)" : "") + (r.fails.length ? "  -> " + r.fails.join("; ") : "")); });
console.log(pass + " of " + results.length + " scenarios pass");

fs.writeFileSync(__dirname + "/main-scenarios.json", JSON.stringify(scen.map((s) => ({ name: s.name, a: s.a, u: s.u, routes: s.routes, runs: s.runs }))));
console.log("wrote", scen.length, "scenarios");
