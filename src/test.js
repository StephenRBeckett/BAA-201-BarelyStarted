const fs = require("fs");
const path = require("path");
const E = require("./engine2.js");

const load = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, f), "utf8"));
let data;
try {
  const a = load("slice-tools.json");
  const b = load("slice-tools-b.json");
  const c = load("slice-tools-c.json");
  const extra = ["slice-tools-e.json","slice-tools-f.json","slice-tools-g.json","slice-tools-h.json","slice-tools-i.json"].filter((f)=>fs.existsSync(path.join(__dirname,f))).map(load);
  data = { facts: Object.assign({}, a.facts, ...extra.map((x)=>x.facts||{})), tools: Object.assign({}, a.tools, b.tools, c.tools, ...extra.map((x)=>x.tools)) };
  console.log("JSON parse: OK (" + Object.keys(data.tools).join(", ") + ")");
} catch (e) {
  console.log("JSON parse: FAILED", e.message);
  process.exit(1);
}

const exprs = [];
const walk = (o) => {
  if (Array.isArray(o)) o.forEach((x) => (typeof x === "string" ? null : walk(x)));
  else if (o && typeof o === "object") {
    Object.keys(o).forEach((k) => {
      if ((k === "if" || k === "show" || k === "extended_if" || k === "launch_marketplace_first_if") && typeof o[k] === "string") exprs.push(o[k]);
      if ((k === "fits" || k === "poor") && Array.isArray(o[k])) o[k].forEach((s) => exprs.push(s));
      if (k === "if" && typeof o[k] === "string" && o[k] === "true") exprs.pop();
      if (k === "helpers" && o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) Object.values(o[k]).forEach((s) => typeof s === "string" && exprs.push(s));
      walk(o[k]);
    });
  }
};
walk(data.tools);
const probe = { count_true: (l) => 0, matched: () => false, any_matched: () => false, any_fail: () => false, all_types_le: () => false, all_models_le: () => false, top_minus_second_le: () => false, top_is: () => false, top_is_any: () => false, premises_type: null, sourcing_model: null, all_routes_le: () => false, top_minus_second_ge: () => false, score: () => 0, best_marketplace_score: 0, recommended: null, runner_up: null, local: false, consumers: false, businesses: false, over50: false, over500: false, under500: false, spend200plus: false };
let bad = 0;
exprs.forEach((x) => {
  try { E.evalExpr(x, {}, probe); } catch (e) { bad++; console.log("BAD EXPRESSION:", x, e.message); }
});
console.log("Expressions compiled: " + (exprs.length - bad) + " of " + exprs.length);

const res = E.replayAll2(data);
let adv = 0;
res.forEach((r) => {
  console.log((r.pass ? "PASS " : "FAIL ") + r.tool + " #" + r.n + " " + r.name + (r.pass ? "" : "  -> " + r.fails.join("; ")));
  r.advisory.forEach((a) => { adv++; console.log("     advisory: " + a); });
});
const failed = res.filter((r) => !r.pass).length;
console.log("\n" + (res.length - failed) + " of " + res.length + " worked examples reproduce" + (adv ? "; " + adv + " advisory shortlist differences (10.2)." : "."));
process.exit(failed || bad ? 1 : 0);
