const fs = require("fs");
const p = (f) => fs.readFileSync(__dirname + "/" + f, "utf8");
let html = p("template.html");
html = html.replace("/*ENGINE*/", () => p("engine.js")).replace("/*ENGINE2*/", () => p("engine2.js")).replace("/*MAINJS*/", () => p("main.js")).replace("/*MAINUI*/", () => p("main-ui.js")).replace("/*GUIDES*/", () => JSON.stringify(Object.fromEntries(require("fs").readdirSync(__dirname + "/../guides").filter((f) => f.endsWith(".md")).map((f) => [f.slice(0, -3), require("fs").readFileSync(__dirname + "/../guides/" + f, "utf8")])))).replace("/*MAIN*/", () => JSON.stringify({ data: JSON.parse(p("main-data.json")), cat: JSON.parse(p("main-cat.json")), scenarios: JSON.parse(p("main-scenarios.json")) })).replace("/*DATA*/", () => JSON.stringify((() => { const a = JSON.parse(p("slice-tools.json")), c = JSON.parse(p("slice-tools-b.json")), d = JSON.parse(p("slice-tools-c.json")); let facts = Object.assign({}, a.facts), tl = Object.assign({}, a.tools, c.tools, d.tools); ["e","f","g","h","i"].forEach((x) => { const j = JSON.parse(p("slice-tools-" + x + ".json")); Object.assign(facts, j.facts); Object.assign(tl, j.tools); }); return { facts, tools: tl }; })()));
fs.mkdirSync(__dirname + "/../dist", { recursive: true });
fs.writeFileSync(__dirname + "/../dist/index.html", html);
console.log("built index.html", html.length, "bytes");
