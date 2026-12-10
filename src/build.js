const fs = require("fs");
const p = (f) => fs.readFileSync(__dirname + "/" + f, "utf8");
let html = p("template.html");

// Brand assets and version are built into the page so it makes no outside requests.
const root = __dirname + "/../";
const b64 = (f) => fs.readFileSync(root + f).toString("base64");
const face = (family, weight, file) => `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${b64("node_modules/@fontsource/" + file)}) format("woff2")}`;
const fonts = [400, 500, 600, 700].map((w) => face("Rajdhani", w, `rajdhani/files/rajdhani-latin-${w}-normal.woff2`))
  .concat(face("Share Tech Mono", 400, "share-tech-mono/files/share-tech-mono-latin-400-normal.woff2")).join("\n");
const logo = (f) => "data:image/svg+xml;base64," + b64("brand/logos/" + f);
const version = JSON.parse(fs.readFileSync(root + "package.json", "utf8")).version;
html = html.replace("/*FONTS*/", () => fonts)
  .split("%%LOGO_DARK%%").join(logo("BA_Logo_Dark_outlined_transparent.svg"))
  .split("%%LOGO_LIGHT%%").join(logo("BA_Logo_Light_outlined_transparent.svg"))
  .split("%%VERSION%%").join(version);
html = html.replace("/*ENGINE*/", () => p("engine.js")).replace("/*ENGINE2*/", () => p("engine2.js")).replace("/*MAINJS*/", () => p("main.js")).replace("/*MAINUI*/", () => p("main-ui.js")).replace("/*BOOK*/", () => p("book.js")).replace("/*PAGEDJS*/", () => fs.readFileSync(root + "node_modules/pagedjs/dist/paged.min.js", "utf8").split("</" + "script").join("<\\/" + "script")).replace("/*GUIDES*/", () => JSON.stringify(Object.fromEntries(require("fs").readdirSync(__dirname + "/../guides").filter((f) => f.endsWith(".md")).map((f) => [f.slice(0, -3), require("fs").readFileSync(__dirname + "/../guides/" + f, "utf8")])))).replace("/*MAIN*/", () => JSON.stringify({ data: JSON.parse(p("main-data.json")), cat: JSON.parse(p("main-cat.json")), scenarios: JSON.parse(p("main-scenarios.json")) })).replace("/*DATA*/", () => JSON.stringify((() => { const a = JSON.parse(p("slice-tools.json")), c = JSON.parse(p("slice-tools-b.json")), d = JSON.parse(p("slice-tools-c.json")); let facts = Object.assign({}, a.facts), tl = Object.assign({}, a.tools, c.tools, d.tools); ["e","f","g","h","i"].forEach((x) => { const j = JSON.parse(p("slice-tools-" + x + ".json")); Object.assign(facts, j.facts); Object.assign(tl, j.tools); }); return { facts, tools: tl }; })()));
fs.mkdirSync(__dirname + "/../dist", { recursive: true });
fs.writeFileSync(__dirname + "/../dist/index.html", html);
console.log("built index.html", html.length, "bytes");
