#!/usr/bin/env node
// CampusKart · self-check for every week.
//
//   node tools/check.js <week>              e.g.  node tools/check.js 4
//   node tools/check.js 13 <api-url> [<client-url>]
//
// Run it from the repo folder (the one with README.md). It needs Node 22, nothing else.
// A green ✓ means the check passed. A red ✗ tells you what it expected and what it got.
// It is a quick self-check, not your grade: your faculty still looks at the app running live.

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const WEEK = Number(args[0]);
let API = "http://localhost:5000";

// ---------- printing ----------
const useColour = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, text) => (useColour ? "\x1b[" + code + "m" + text + "\x1b[0m" : text);
const green = (t) => paint("32", t);
const red = (t) => paint("31", t);
const grey = (t) => paint("90", t);
const bold = (t) => paint("1", t);
const yellow = (t) => paint("33", t);

let passed = 0;
let failed = 0;
const byOwner = {};

function result(owner, label, ok, detail) {
  byOwner[owner] = byOwner[owner] || { passed: 0, failed: 0 };
  if (ok) {
    passed++;
    byOwner[owner].passed++;
    console.log("  " + green("✓") + " " + grey("[" + owner + "]") + " " + label);
  } else {
    failed++;
    byOwner[owner].failed++;
    console.log("  " + red("✗") + " " + grey("[" + owner + "]") + " " + label);
    if (detail) console.log("      " + yellow("→ " + detail));
  }
}

// Runs one check. fn returns true, or a string explaining what went wrong.
async function check(owner, label, fn) {
  try {
    const outcome = await fn();
    if (outcome === true) result(owner, label, true);
    else result(owner, label, false, typeof outcome === "string" ? outcome : "not yet");
  } catch (error) {
    if (error && error.serverDown) throw error;
    result(owner, label, false, error && error.message ? error.message : String(error));
  }
}

function byEye(text) {
  console.log("  " + grey("☐ [check by eye] " + text));
}

function section(title) {
  console.log("\n" + bold(title));
}

// ---------- files ----------
function file(rel) {
  return path.join(ROOT, rel);
}

function exists(rel) {
  return fs.existsSync(file(rel));
}

function read(rel) {
  return exists(rel) ? fs.readFileSync(file(rel), "utf8") : "";
}

// Removes comments so TODO notes in the starter files don't count as your code.
function code(rel) {
  let text = read(rel);
  text = text.replace(/<!--[\s\S]*?-->/g, "");
  text = text.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, "");
  text = text.replace(/\/\*[\s\S]*?\*\//g, "");
  text = text.replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
  return text;
}

function count(text, regex) {
  const matches = text.match(new RegExp(regex.source, regex.flags.includes("g") ? regex.flags : regex.flags + "g"));
  return matches ? matches.length : 0;
}

function needFile(rel) {
  return exists(rel) ? true : "missing file " + rel;
}

function has(rel, regex, what) {
  if (!exists(rel)) return "missing file " + rel;
  return regex.test(code(rel)) ? true : rel + ": " + what;
}

function filesIn(rel, ext) {
  if (!exists(rel)) return [];
  return fs.readdirSync(file(rel)).filter((name) => ext.some((e) => name.toLowerCase().endsWith(e)));
}

function git(argsList) {
  const out = spawnSync("git", argsList, { cwd: ROOT, encoding: "utf8" });
  return { ok: out.status === 0, text: (out.stdout || "").trim() };
}

function buildClient() {
  if (!exists("client/node_modules")) return "run npm install in client/ first";
  const out = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", ["run", "build"], {
    cwd: file("client"),
    encoding: "utf8",
    shell: process.platform === "win32"
  });
  if (out.status === 0) return true;
  const lines = ((out.stdout || "") + (out.stderr || "")).split("\n").filter((l) => /error/i.test(l));
  return "npm run build failed: " + (lines[0] || "see the error with npm run build in client/").trim();
}

// ---------- HTTP ----------
async function http(method, urlPath, options = {}) {
  const headers = Object.assign({}, options.headers || {});
  if (options.user) headers["x-user-id"] = options.user;
  if (options.token) headers.Authorization = "Bearer " + options.token;
  let body;
  if (options.raw !== undefined) {
    headers["Content-Type"] = "application/json";
    body = options.raw;
  } else if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }
  let response;
  try {
    response = await fetch((options.base || API) + urlPath, { method, headers, body });
  } catch (error) {
    const down = new Error("Can't reach " + (options.base || API));
    down.serverDown = true;
    throw down;
  }
  const text = await response.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return { status: response.status, json, text, headers: response.headers };
}

const get = (p, o) => http("GET", p, o);
const post = (p, body, o = {}) => http("POST", p, Object.assign({ body }, o));
const put = (p, body, o = {}) => http("PUT", p, Object.assign({ body }, o));
const del = (p, o) => http("DELETE", p, o);

function expectStatus(reply, wanted) {
  const list = Array.isArray(wanted) ? wanted : [wanted];
  if (list.includes(reply.status)) return true;
  const missing = reply.text && reply.text.match(/Cannot (GET|POST|PUT|DELETE) ([^<\s]+)/);
  if (reply.status === 404 && missing) return "the route " + missing[1] + " " + missing[2] + " doesn't exist yet";
  const msg = reply.json && reply.json.message ? " (" + reply.json.message + ")" : "";
  return "expected " + list.join(" or ") + ", got " + reply.status + msg;
}

function listOf(reply) {
  if (Array.isArray(reply.json)) return reply.json;
  if (reply.json && Array.isArray(reply.json.products)) return reply.json.products;
  if (reply.json && Array.isArray(reply.json.orders)) return reply.json.orders;
  return null;
}

function expectCount(reply, n) {
  if (reply.status !== 200) return expectStatus(reply, 200);
  const list = listOf(reply);
  if (!list) return "expected a list, got " + reply.text.slice(0, 80);
  return list.length === n ? true : "expected " + n + ", got " + list.length;
}

async function serverUp() {
  try {
    const reply = await get("/api/health");
    return reply.status === 200;
  } catch {
    return false;
  }
}

const SAMPLE_ADDRESS = { name: "Priya", phone: "9876500001", line: "Girls Hostel, Block B, Room 214" };
const SAMPLE_ITEMS = [
  { productId: "p01", qty: 2 },
  { productId: "p03", qty: 1 }
];

async function login(email, password) {
  const reply = await post("/api/auth/login", { email, password });
  return reply.json && reply.json.token ? reply.json.token : null;
}

// =====================================================================
// The weeks
// =====================================================================
const WEEKS = {};

// ---------- Week 0: setup ----------
WEEKS[0] = {
  title: "Setup",
  start: "your cloned squad repo, opened in VS Code",
  async run() {
    section("Your laptop");
    await check("all", "Node.js 22 or newer", () => {
      const major = Number(process.versions.node.split(".")[0]);
      return major >= 22 ? true : "you have Node " + process.versions.node + ": install Node 22 LTS from nodejs.org";
    });
    await check("all", "Git is installed", () => (git(["--version"]).ok ? true : "install Git from git-scm.com"));
    byEye("Optional until Week 4: if Node.js isn't installed yet, use the browser checks in each week's README");

    section("Your squad repo");
    await check("all", "This folder is a Git repo with a GitHub remote", () => {
      const g = git(["remote", "get-url", "origin"]);
      return g.ok && g.text ? true : "clone your squad repo from GitHub (don't download the zip)";
    });
    await check("all", "The repo is named like wad-a01-campuskart", () => {
      const g = git(["remote", "get-url", "origin"]);
      return /wad-[a-z]\d{2}-campuskart(\.git)?$/i.test(g.text) ? true : "the repo is " + (g.text || "unknown") + ": rename it on GitHub to your squad name";
    });
    await check("all", "docs/team-and-features.md has your squad and names", () => {
      const doc = read("docs/team-and-features.md");
      if (/\*\*Squad ID:\*\*\s*_+/.test(doc)) return "fill in Section, Squad ID and repo name";
      const cell = (l) => l.split("|")[2].trim();
      const three = doc.split("\n").filter((l) => /^\| F[123] ·/.test(l));
      const two = doc.split("\n").filter((l) => /^\| Member [12]/.test(l));
      if (two.length && two.every((l) => cell(l) !== "")) return true;
      const empty = three.filter((l) => cell(l) === "");
      return empty.length ? "add the owner's name for " + empty.map((l) => l.split("|")[1].trim()).join(", ") : true;
    });
    byEye("GitHub → Settings → Collaborators: your teammates and bhapra are invited");
  }
};

// ---------- Week 1 ----------
WEEKS[1] = {
  title: "Four responsive pages",
  start: "your four pages in web/",
  async run() {
    section("Home page (together)");
    await check("all", "index.html has the four category tiles", () => {
      const html = code("web/index.html");
      const missing = ["Stationery", "Books", "Gadgets", "Merchandise"].filter((c) => !html.includes(c));
      return missing.length === 0 ? true : "missing: " + missing.join(", ");
    });
    await check("all", "index.html has a Shop now button to products.html", () =>
      has("web/index.html", /href="products\.html"[^>]*>\s*Shop now|Shop now/i, "add a Shop now button"));
    await check("all", "Every page links to all four pages", () => {
      const pages = ["index.html", "products.html", "cart.html", "orders.html"];
      for (const page of pages) {
        const html = code("web/" + page);
        if (!html) return "missing web/" + page;
        const missing = pages.filter((p) => !html.includes('href="' + p + '"'));
        if (missing.length) return page + " has no link to " + missing.join(", ");
      }
      return true;
    });

    section("F1 · Catalogue · products.html");
    await check("F1", "A search box and a category dropdown with 5 options", () => {
      const html = code("web/products.html");
      if (!/<input[^>]*(type="search"|type="text")/i.test(html)) return "add a search <input>";
      const select = html.match(/<select[\s\S]*?<\/select>/i);
      if (!select) return "add a category <select>";
      const options = count(select[0], /<option/i);
      return options >= 5 ? true : "the dropdown has " + options + " options, needs 5";
    });
    await check("F1", "At least 8 product cards, each with Add to cart", () => {
      const html = code("web/products.html");
      const buttons = count(html, /Add to cart/i);
      const images = count(html, /<img[^>]+images\/p\d\d\.svg/i);
      if (images < 8) return "found " + images + " product pictures, need 8";
      return buttons >= 8 ? true : "found " + buttons + " Add to cart buttons, need 8";
    });
    await check("F1", "CSS Grid with a media query (4 per row on a laptop)", () => {
      const css = code("web/css/style.css") + code("web/products.html");
      if (!/display\s*:\s*grid/i.test(css)) return "use display: grid for the product cards";
      if (!/@media/i.test(css)) return "add a @media rule for the laptop layout";
      return /repeat\(\s*4|1fr\s+1fr\s+1fr\s+1fr/i.test(css) ? true : "make 4 columns on a laptop";
    });
    await check("F1", "Flexbox for the search row", () =>
      /display\s*:\s*flex|class="[^"]*d-flex/i.test(code("web/css/style.css") + code("web/products.html"))
        ? true
        : "use Flexbox (display: flex or Bootstrap d-flex) for the search row");

    section("F2 · Cart & Checkout · cart.html");
    await check("F2", "Two cart rows with Remove buttons", () => {
      const html = code("web/cart.html");
      if (!/Long Notebook/i.test(html) || !/Gel Pens/i.test(html)) return "add the 2 typed-in items";
      return count(html, /Remove/) >= 2 ? true : "each row needs a Remove button";
    });
    await check("F2", "The bill: Items ₹180, Delivery ₹40, Total ₹220", () => {
      const html = code("web/cart.html");
      const missing = ["180", "40", "220"].filter((n) => !html.includes(n));
      return missing.length ? "missing amounts: ₹" + missing.join(", ₹") : true;
    });
    await check("F2", "Checkout form: name, mobile, address, Place order", () => {
      const html = code("web/cart.html");
      const fields = count(html, /<input|<textarea/i);
      if (fields < 3) return "found " + fields + " form fields, need 3";
      if (!/Place order/i.test(html)) return "add a Place order button";
      return /Cash on delivery/i.test(html) ? true : 'add the line "Payment: Cash on delivery"';
    });

    section("F3 · Orders · orders.html");
    await check("F3", "Four filter buttons", () => {
      const html = code("web/orders.html");
      const missing = ["All", "Placed", "Shipped", "Delivered"].filter((w) => !new RegExp(">\\s*" + w + "\\s*<").test(html));
      return missing.length ? "missing buttons: " + missing.join(", ") : true;
    });
    await check("F3", "Priya's three orders", () => {
      const html = code("web/orders.html");
      const missing = ["CK-1007", "CK-1004", "CK-1001"].filter((id) => !html.includes(id));
      return missing.length ? "missing: " + missing.join(", ") : true;
    });
    await check("F3", "A coloured badge for each status", () =>
      count(code("web/orders.html"), /badge/) >= 3 ? true : "add a badge to each order card");

    section("Check by eye (F12 → phone icon → width 360)");
    byEye("At 360 px nothing scrolls sideways and the navbar folds into ☰");
    byEye("Products: 1 card per row on a phone, 4 on a laptop");
  }
};

// ---------- Week 2 ----------
// Loads data.js + cart.js in a sandbox with a fake browser, then tests addToCart.
function runCartSandbox() {
  const vm = require("vm");
  const store = {};
  const fake = new Proxy(function () {}, {
    get: (target, key) => (key === Symbol.toPrimitive ? () => "" : key === "length" ? 0 : fake),
    apply: () => fake,
    set: () => true,
    construct: () => fake
  });
  const sandbox = {
    console: { log() {}, error() {}, warn() {} },
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
      clear: () => { for (const k of Object.keys(store)) delete store[k]; }
    },
    document: fake,
    window: fake,
    bootstrap: fake,
    alert() {},
    fetch: () => new Promise(() => {}),
    setTimeout() {},
    JSON
  };
  vm.createContext(sandbox);
  vm.runInContext(read("web/js/data.js"), sandbox, { timeout: 2000 });
  vm.runInContext(read("web/js/cart.js"), sandbox, { timeout: 2000 });
  return { sandbox, store };
}

WEEKS[2] = {
  title: "Pages that react",
  start: "the supplied data.js and your three script files",
  async run() {
    section("Together");
    for (const [page, own] of [["products.html", ["catalogue.js", "cart.js"]], ["cart.html", ["cart.js"]], ["orders.html", ["orders.js"]]]) {
      await check("all", page + " loads data.js and " + own.join(" + "), () => {
        const html = code("web/" + page);
        const missing = ["js/data.js"].concat(own.map((f) => "js/" + f)).filter((src) => !html.includes('src="' + src + '"'));
        return missing.length ? "add <script src=\"" + missing[0] + "\"></script>" : true;
      });
    }

    section("F1 · Catalogue · js/catalogue.js");
    await check("F1", "Cards are drawn from PRODUCTS with a loop", () => {
      const js = code("web/js/catalogue.js");
      if (!/PRODUCTS/.test(js)) return "use the PRODUCTS list from data.js";
      return /for\s*\(/.test(js) ? true : "use a for loop";
    });
    await check("F1", "Search reacts while typing, category reacts on change", () => {
      const js = code("web/js/catalogue.js") + code("web/products.html");
      if (!/["']input["']|oninput/.test(js)) return 'listen for the "input" event on the search box';
      return /["']change["']|onchange/.test(js) ? true : 'listen for the "change" event on the dropdown';
    });
    await check("F1", "Add to cart buttons call addToCart", () =>
      /addToCart\s*\(/.test(code("web/js/catalogue.js")) ? true : "each button must call addToCart(productId)");

    section("F2 · Cart & Checkout · js/cart.js");
    await check("F2", "addToCart remembers the cart in localStorage", () => {
      const { sandbox, store } = runCartSandbox();
      if (typeof sandbox.addToCart !== "function") return "write function addToCart(productId)";
      sandbox.localStorage.clear();
      sandbox.addToCart("p01");
      sandbox.addToCart("p01");
      sandbox.addToCart("p03");
      const cart = JSON.parse(store.cart || "null");
      if (!Array.isArray(cart)) return 'save the cart as a list under the key "cart"';
      const p01 = cart.find((i) => i.productId === "p01");
      if (!p01 || p01.qty !== 2) return "two clicks on p01 should give qty 2";
      return cart.length === 2 ? true : "expected 2 rows, got " + cart.length;
    });
    await check("F2", "Clicking Add to cart 7 times stops at quantity 5", () => {
      const { sandbox, store } = runCartSandbox();
      if (typeof sandbox.addToCart !== "function") return "write function addToCart(productId)";
      sandbox.localStorage.clear();
      for (let i = 0; i < 7; i++) sandbox.addToCart("p04");
      const cart = JSON.parse(store.cart || "[]");
      const rows = cart.filter((item) => item.productId === "p04");
      if (rows.length !== 1) return "expected one row, got " + rows.length;
      return rows[0].qty === 5 ? true : "expected qty 5, got " + rows[0].qty;
    });
    await check("F2", "Mobile number must be 10 digits", () =>
      /\{10\}|length\s*(!==|===|!=|==)\s*10|10\s*(!==|===)\s*\w+\.length/.test(code("web/js/cart.js"))
        ? true
        : "check the mobile number has exactly 10 digits");
    await check("F2", "Order placed opens a Bootstrap modal", () =>
      /modal/i.test(code("web/js/cart.js") + code("web/cart.html")) ? true : "add the Order placed modal");

    section("F3 · Orders · js/orders.js");
    await check("F3", "Orders are drawn from ORDERS for Priya (u1)", () => {
      const js = code("web/js/orders.js");
      if (!/ORDERS/.test(js)) return "use the ORDERS list from data.js";
      return /u1|CURRENT_USER/.test(js) ? true : 'keep only userId "u1"';
    });
    await check("F3", "View details uses a Bootstrap collapse", () =>
      /collapse/.test(code("web/js/orders.js") + code("web/orders.html")) ? true : "use a Bootstrap collapse for the details");
    await check("F3", "Status filter and a hover transition", () => {
      const filters = /placed/i.test(code("web/js/orders.js")) || /onclick=["'][^"']*placed/i.test(code("web/orders.html"));
      if (!filters) return "make the filter buttons show only orders with that status";
      return /transition/.test(code("web/css/style.css") + code("web/orders.html")) ? true : "add a small CSS transition on hover";
    });

    section("Check by eye (Live Server, empty cart)");
    byEye('Search "note" shows 3; Gadgets shows 6');
    byEye("2 notebooks + 1 pens = ₹220; + Wired Earphones = ₹519; + Sticky Notes = ₹559, free delivery");
    byEye("The cart survives a refresh; mobile 12345 shows an error; Placed shows only CK-1007");
  }
};

// ---------- Week 3 ----------
WEEKS[3] = {
  title: "Data loaded with fetch",
  start: "the JSON files, opened with Live Server",
  async run() {
    section("Together");
    await check("all", "Pages no longer load data.js", () => {
      const using = ["products.html", "cart.html", "orders.html"].filter((p) => code("web/" + p).includes("js/data.js"));
      return using.length ? "remove data.js from " + using.join(", ") : true;
    });

    const modern = async (owner, rel) => {
      await check(owner, rel + " uses fetch with async/await", () => {
        const js = code(rel);
        if (!/fetch\s*\(/.test(js)) return "load the JSON with fetch";
        return /async[\s\S]*await/.test(js) ? true : "use async and await";
      });
      await check(owner, rel + " uses an arrow function, destructuring and a template literal", () => {
        const js = code(rel);
        if (!/=>/.test(js)) return "use an arrow function";
        if (!/(const|let|var)\s*[{[]|\(\s*\{[^)]*\}\s*\)\s*=>/.test(js)) return "use destructuring, e.g. const { name, price } = product";
        return /`[^`]*\$\{/.test(js) ? true : "use a template literal with ${...}";
      });
    };

    section("F1 · Catalogue");
    await modern("F1", "web/js/catalogue.js");
    await check("F1", "A loading spinner and a Try again button", () => {
      const text = code("web/js/catalogue.js") + code("web/products.html");
      if (!/spinner/i.test(text)) return "show a spinner while loading";
      return /Try again/i.test(text) ? true : "show a Try again button when loading fails";
    });

    section("F2 · Cart & Checkout");
    await modern("F2", "web/js/cart.js");
    await check("F2", "New items are added with spread", () =>
      /\[\s*\.\.\.\s*\w+/.test(code("web/js/cart.js")) ? true : "add items with [...cart, newItem]");

    section("F3 · Orders");
    await modern("F3", "web/js/orders.js");
    await check("F3", "Orders sorted newest first with a spinner", () => {
      const text = code("web/js/orders.js") + code("web/orders.html");
      if (!/\.sort\s*\(/.test(text)) return "sort the orders newest first";
      return /spinner/i.test(text) ? true : "show a spinner while loading";
    });

    section("Check by eye");
    byEye("Rename products.json: the error and Try again show (then rename it back!)");
    byEye("2 Long Notebooks + 1 Gel Pens still total ₹220");
  }
};

// ---------- Week 4 ----------
WEEKS[4] = {
  api: true,
  title: "My first API",
  start: "a freshly restarted server (the arrays reset): cd server, npm run dev",
  async run() {
    section("Together");
    await check("all", "GET /api/health answers ok", async () => {
      const r = await get("/api/health");
      return r.status === 200 && r.json && r.json.status === "ok" ? true : expectStatus(r, 200);
    });

    section("F1 · Catalogue · routes/products.js");
    await check("F1", "GET /api/products gives 24", async () => expectCount(await get("/api/products"), 24));
    await check("F1", "?category=BOOKS gives 6", async () => expectCount(await get("/api/products?category=BOOKS"), 6));
    await check("F1", "GET /api/products/p04 gives the calculator", async () => {
      const r = await get("/api/products/p04");
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json && r.json.name === "Scientific Calculator" ? true : "wrong product: " + r.text.slice(0, 60);
    });
    await check("F1", "GET /api/products/p99 gives 404", async () => expectStatus(await get("/api/products/p99"), 404));
    let newId = null;
    await check("F1", "POST /api/products adds a product (201)", async () => {
      const r = await post("/api/products", { name: "Steel Ruler 30 cm", category: "STATIONERY", price: 35, stock: 40 });
      if (r.status !== 201) return expectStatus(r, 201);
      newId = r.json && r.json._id;
      return newId === "p25" ? true : "the new product should get _id p25, got " + newId;
    });
    await check("F1", "PUT /api/products/:id changes it", async () => {
      if (!newId) return "needs the POST above to work first";
      const r = await put("/api/products/" + newId, { price: 40 });
      if (r.status !== 200) return expectStatus(r, 200);
      const again = await get("/api/products/" + newId);
      return again.json && again.json.price === 40 ? true : "price is still " + (again.json && again.json.price);
    });
    await check("F1", "DELETE /api/products/:id removes it", async () => {
      if (!newId) return "needs the POST above to work first";
      const r = await del("/api/products/" + newId);
      if (![200, 204].includes(r.status)) return expectStatus(r, [200, 204]);
      return expectStatus(await get("/api/products/" + newId), 404);
    });

    section("F2 · Cart & Checkout · routes/checkout.js");
    let order = null;
    await check("F2", "POST /api/orders with the sample order gives 201", async () => {
      const r = await post("/api/orders", { userId: "u1", items: SAMPLE_ITEMS, address: SAMPLE_ADDRESS });
      order = r.json;
      return expectStatus(r, 201);
    });
    await check("F2", "The server works out the bill: 180 + 40 = 220", () => {
      if (!order) return "needs the order above";
      const { itemsTotal, deliveryFee, total } = order;
      return itemsTotal === 180 && deliveryFee === 40 && total === 220
        ? true
        : "got itemsTotal " + itemsTotal + ", deliveryFee " + deliveryFee + ", total " + total;
    });
    await check("F2", "The new order is CK-1011 and PLACED", () => {
      if (!order) return "needs the order above";
      if (order._id !== "CK-1011") return "expected _id CK-1011, got " + order._id;
      return order.status === "PLACED" ? true : "expected status PLACED, got " + order.status;
    });
    await check("F2", "The server ignores a price sent by the browser", async () => {
      const r = await post("/api/orders", {
        userId: "u2",
        items: [{ productId: "p01", qty: 1, price: 1 }],
        address: SAMPLE_ADDRESS
      });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.itemsTotal === 65 ? true : "1 notebook must cost 65, got " + r.json.itemsTotal;
    });

    section("F3 · Orders · routes/orders.js");
    await check("F3", "Priya (?userId=u1) now has 4 orders, newest CK-1011", async () => {
      const r = await get("/api/orders?userId=u1");
      const ok = expectCount(r, 4);
      if (ok !== true) return ok;
      return r.json[0]._id === "CK-1011" ? true : "newest first: expected CK-1011 first, got " + r.json[0]._id;
    });
    await check("F3", "PUT /api/orders/CK-1009/status moves it to SHIPPED", async () => {
      const r = await put("/api/orders/CK-1009/status", {});
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json && r.json.status === "SHIPPED" ? true : "expected SHIPPED, got " + (r.json && r.json.status);
    });
    await check("F3", "A delivered order (CK-1001) can't move: 409", async () =>
      expectStatus(await put("/api/orders/CK-1001/status", {}), 409));
    await check("F3", "An unknown order gives 404", async () => expectStatus(await put("/api/orders/CK-9999/status", {}), 404));

    section("Swagger and Postman");
    await check("all", "Swagger lists all 8 endpoints", () => {
      delete require.cache[file("server/docs/openapi.js")];
      const spec = require(file("server/docs/openapi.js"));
      let n = 0;
      for (const [p, ops] of Object.entries(spec.paths || {})) {
        if (p === "/api/health") continue;
        n += Object.keys(ops).filter((m) => ["get", "post", "put", "delete"].includes(m)).length;
      }
      return n >= 8 ? true : "server/docs/openapi.js describes " + n + " of 8 endpoints";
    });
    await check("all", "Postman collections are saved in postman/", () => {
      const n = filesIn("postman", [".json"]).length;
      return n >= 1 ? true : "export your Postman collection into postman/ (one each)";
    });
  }
};

// ---------- Week 5 ----------
WEEKS[5] = {
  api: true,
  title: "An API that checks every request",
  start: "a freshly restarted server (the arrays reset)",
  async run() {
    section("Together · demoAuth and requireAdmin");
    await check("all", "Products stay public (no header needed)", async () => expectStatus(await get("/api/products"), 200));
    await check("all", "No x-user-id header → 401", async () => expectStatus(await get("/api/orders"), 401));
    await check("all", "An unknown user (u99) → 401", async () => expectStatus(await get("/api/orders", { user: "u99" }), 401));

    section("F3 · Orders · logger and who sees what");
    await check("F3", "Priya (u1) sees only her 3 orders", async () => expectCount(await get("/api/orders", { user: "u1" }), 3));
    await check("F3", "The admin (u5) sees all 10", async () => expectCount(await get("/api/orders", { user: "u5" }), 10));
    await check("F3", "The admin with ?status=PLACED sees 3", async () =>
      expectCount(await get("/api/orders?status=PLACED", { user: "u5" }), 3));
    await check("F3", "Priya can't change an order's status → 403", async () =>
      expectStatus(await put("/api/orders/CK-1009/status", {}, { user: "u1" }), 403));
    await check("F3", "The admin can → 200", async () =>
      expectStatus(await put("/api/orders/CK-1009/status", {}, { user: "u5" }), 200));
    await check("F3", "logger is switched on in server.js", () =>
      has("server/server.js", /middleware\/logger/, "uncomment the logger line"));
    byEye("Every request prints one line in the server terminal: time, method, address, user");

    section("F1 · Catalogue · validateProduct");
    const good = { name: "Steel Ruler 30 cm", category: "STATIONERY", price: 35, stock: 40 };
    await check("F1", "Priya (u1) adding a product → 403", async () =>
      expectStatus(await post("/api/products", good, { user: "u1" }), 403));
    await check("F1", "Price 49.5 → 400", async () =>
      expectStatus(await post("/api/products", { ...good, price: 49.5 }, { user: "u5" }), 400));
    await check("F1", 'Name "ab" → 400', async () =>
      expectStatus(await post("/api/products", { ...good, name: "ab" }, { user: "u5" }), 400));
    await check("F1", 'Category "FOOD" → 400', async () =>
      expectStatus(await post("/api/products", { ...good, category: "FOOD" }, { user: "u5" }), 400));
    await check("F1", "Stock −1 → 400", async () =>
      expectStatus(await post("/api/products", { ...good, stock: -1 }, { user: "u5" }), 400));
    await check("F1", "Good data from the admin → 201", async () =>
      expectStatus(await post("/api/products", good, { user: "u5" }), 201));

    section("F2 · Cart & Checkout · validateOrder and errorHandler");
    const order = (items, address = SAMPLE_ADDRESS) => post("/api/orders", { items, address }, { user: "u1" });
    await check("F2", "Quantity 6 → 400", async () => expectStatus(await order([{ productId: "p01", qty: 6 }]), 400));
    await check("F2", "Quantity 0 → 400", async () => expectStatus(await order([{ productId: "p01", qty: 0 }]), 400));
    await check("F2", "p01 listed twice → 400", async () =>
      expectStatus(await order([{ productId: "p01", qty: 1 }, { productId: "p01", qty: 1 }]), 400));
    await check("F2", "An empty cart → 400", async () => expectStatus(await order([]), 400));
    await check("F2", "Mobile 12345 → 400", async () =>
      expectStatus(await order(SAMPLE_ITEMS, { ...SAMPLE_ADDRESS, phone: "12345" }), 400));
    await check("F2", "The order's user comes from req.user, not the body", async () => {
      const r = await post("/api/orders", { userId: "u2", items: SAMPLE_ITEMS, address: SAMPLE_ADDRESS }, { user: "u1" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.userId === "u1" ? true : "the order belongs to " + r.json.userId + ", should be u1 (from x-user-id)";
    });
    await check("F2", "Broken JSON gets a JSON reply, not an HTML page", async () => {
      const r = await http("POST", "/api/orders", { raw: "{ broken", user: "u1" });
      const type = r.headers.get("content-type") || "";
      return type.includes("application/json") ? true : "got " + type + " — switch on errorHandler (last, in server.js)";
    });
  }
};

// ---------- Week 6 ----------
function loadEnv() {
  const env = {};
  for (const line of read("server/.env").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m) env[m[1]] = m[2];
  }
  return env;
}

WEEKS[6] = {
  title: "A real database",
  start: "an empty campuskart database, then npm run seed (in server/)",
  async run() {
    section("Together");
    await check("all", "server/.env exists with MONGODB_URI", () =>
      loadEnv().MONGODB_URI ? true : "copy server/.env.example to server/.env");
    await check("all", "Mongoose is installed", () => (exists("server/node_modules/mongoose") ? true : "run npm install in server/"));
    if (!exists("server/node_modules/mongoose") || !loadEnv().MONGODB_URI) return;

    const mongoose = require(file("server/node_modules/mongoose"));
    try {
      await mongoose.connect(loadEnv().MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
    } catch (error) {
      result("all", "Connect to MongoDB", false, "is MongoDB running? " + error.message);
      return;
    }
    const model = (name) => {
      try {
        return require(file("server/models/" + name + ".js"));
      } catch (error) {
        return null;
      }
    };
    const Product = model("Product");
    const User = model("User");
    const Order = model("Order");
    const indexes = async (M) => (M ? (await M.collection.indexes()).map((i) => i) : []);

    section("F1 · Catalogue · models/Product.js");
    await check("F1", "24 products in the database", async () => {
      if (!Product) return "models/Product.js has an error";
      const n = await Product.countDocuments();
      return n === 24 ? true : "found " + n + " — fill GAP 1 in seed.js and run npm run seed";
    });
    await check("F1", "The schema refuses stock −3", async () => {
      if (!Product) return "models/Product.js has an error";
      try {
        await new Product({ _id: "pX", name: "Test", category: "BOOKS", price: 10, stock: -3 }).validate();
        return "stock −3 was accepted: add min: 0";
      } catch {
        return true;
      }
    });
    await check("F1", "The schema refuses a category that isn't one of the four", async () => {
      if (!Product) return "models/Product.js has an error";
      try {
        await new Product({ _id: "pX", name: "Test", category: "FOOD", price: 10, stock: 1 }).validate();
        return 'category "FOOD" was accepted: add enum';
      } catch {
        return true;
      }
    });
    await check("F1", "An index on category", async () =>
      (await indexes(Product)).some((i) => i.key.category === 1) ? true : "add productSchema.index({ category: 1 })");
    await check("F1", "scripts/try-products.js exists", () => needFile("server/scripts/try-products.js"));

    section("F2 · Cart & Checkout · models/User.js");
    await check("F2", "5 users in the database", async () => {
      if (!User) return "models/User.js has an error";
      const n = await User.countDocuments();
      return n === 5 ? true : "found " + n + " — fill GAP 2 in seed.js and run npm run seed";
    });
    await check("F2", "Email is unique (a duplicate fails)", async () => {
      if (!User) return "models/User.js has an error";
      const unique = (await indexes(User)).some((i) => i.key.email === 1 && i.unique);
      if (!unique) return "add unique: true to email, then run npm run seed again";
      try {
        await User.create({ _id: "uCheck", name: "Copy", email: "priya@campuskart.test", role: "SHOPPER" });
        await User.deleteOne({ _id: "uCheck" });
        return "a second priya@campuskart.test was saved";
      } catch {
        return true;
      }
    });
    await check("F2", "Role must be SHOPPER or ADMIN", async () => {
      if (!User) return "models/User.js has an error";
      try {
        await new User({ _id: "uX", name: "Test", email: "x@y.z", role: "BOSS" }).validate();
        return 'role "BOSS" was accepted: add enum';
      } catch {
        return true;
      }
    });
    await check("F2", "scripts/try-users.js exists", () => needFile("server/scripts/try-users.js"));

    section("F3 · Orders · models/Order.js");
    await check("F3", "10 orders in the database", async () => {
      if (!Order) return "models/Order.js has an error";
      const n = await Order.countDocuments();
      return n === 10 ? true : "found " + n + " — fill GAP 3 in seed.js and run npm run seed";
    });
    await check("F3", 'Status must be PLACED, SHIPPED or DELIVERED', async () => {
      if (!Order) return "models/Order.js has an error";
      try {
        await new Order({ _id: "CK-X", userId: "u1", status: "LOST", items: [], itemsTotal: 0, deliveryFee: 0, total: 0 }).validate();
        return 'status "LOST" was accepted: add enum';
      } catch {
        return true;
      }
    });
    await check("F3", "An index on userId", async () =>
      (await indexes(Order)).some((i) => i.key.userId === 1) ? true : "add orderSchema.index({ userId: 1 })");
    await check("F3", "scripts/try-orders.js exists", () => needFile("server/scripts/try-orders.js"));

    await mongoose.disconnect();
    byEye("Run npm run seed twice: still 24, 5 and 10");
  }
};

// ---------- Week 7 ----------
WEEKS[7] = {
  api: true,
  title: "API meets database",
  start: "npm run seed, then a running server",
  async run() {
    section("Together");
    await check("all", "server.js connects to MongoDB", () =>
      has("server/server.js", /connectDB\s*\(/, "uncomment the connectDB line"));
    await check("all", "Routes use the models, not the arrays", () => {
      const using = ["products", "checkout", "orders"].filter((r) => /require\(["']\.\.\/data\//.test(code("server/routes/" + r + ".js")));
      return using.length ? "still using arrays in routes/" + using.join(".js, routes/") + ".js" : true;
    });
    await check("all", "demoAuth finds users in MongoDB", () =>
      has("server/middleware/demoAuth.js", /findById|findOne/, "use User.findById"));

    section("F1 · Catalogue");
    await check("F1", "?search=note gives 3", async () => expectCount(await get("/api/products?search=note"), 3));
    await check("F1", "?search=NOTE ignores capitals", async () => expectCount(await get("/api/products?search=NOTE"), 3));
    await check("F1", "?category=GADGETS gives 6", async () => expectCount(await get("/api/products?category=GADGETS"), 6));
    await check("F1", "A new product gets the next id, p25", async () => {
      const r = await post("/api/products", { name: "Steel Ruler 30 cm", category: "STATIONERY", price: 35, stock: 40 }, { user: "u5" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json._id === "p25" ? true : "expected p25, got " + r.json._id + " (run npm run seed first)";
    });
    await check("F1", "It is in the database (GET /api/products/p25)", async () => expectStatus(await get("/api/products/p25"), 200));
    await check("F1", "An unknown id is a 404, not a crash", async () => expectStatus(await get("/api/products/p99"), 404));

    section("F2 · Cart & Checkout");
    const buy = (items) => post("/api/orders", { items, address: SAMPLE_ADDRESS }, { user: "u1" });
    const stockOf = async (id) => {
      const r = await get("/api/products/" + id);
      return r.json ? r.json.stock : undefined;
    };
    await check("F2", "3 × p04 → 409 Only 2 left of Scientific Calculator", async () => {
      const r = await buy([{ productId: "p04", qty: 3 }]);
      if (r.status !== 409) return expectStatus(r, 409);
      return /Only 2 left of Scientific Calculator/.test(r.json && r.json.message) ? true : 'message should be "Only 2 left of Scientific Calculator"';
    });
    await check("F2", "…and the stock is still 2", async () => {
      const s = await stockOf("p04");
      return s === 2 ? true : "stock is " + s;
    });
    await check("F2", "A mixed order where one item fails changes nothing", async () => {
      const before = await stockOf("p01");
      const r = await buy([{ productId: "p01", qty: 1 }, { productId: "p09", qty: 1 }]);
      if (r.status !== 409) return "p09 is out of stock: " + expectStatus(r, 409);
      const after = await stockOf("p01");
      return before === after ? true : "p01 stock changed from " + before + " to " + after + ": check every item first";
    });
    await check("F2", "1 × p04 → 201 and the stock becomes 1", async () => {
      const r = await buy([{ productId: "p04", qty: 1 }]);
      if (r.status !== 201) return expectStatus(r, 201);
      const s = await stockOf("p04");
      return s === 1 ? true : "stock is " + s + ", expected 1";
    });
    await check("F2", "Unknown product p99 → 400", async () => expectStatus(await buy([{ productId: "p99", qty: 1 }]), 400));

    section("F3 · Orders");
    await check("F3", "Priya's orders come newest first", async () => {
      const r = await get("/api/orders", { user: "u1" });
      const list = listOf(r);
      if (!list) return expectStatus(r, 200);
      const dates = list.map((o) => new Date(o.createdAt).getTime());
      return dates.every((d, i) => i === 0 || dates[i - 1] >= d) ? true : "sort with { createdAt: -1 }";
    });
    await check("F3", "CK-1009 → SHIPPED (saved in MongoDB)", async () => {
      const r = await put("/api/orders/CK-1009/status", {}, { user: "u5" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.status === "SHIPPED" ? true : "got " + r.json.status;
    });
    await check("F3", "CK-1001 (Delivered) → 409", async () => expectStatus(await put("/api/orders/CK-1001/status", {}, { user: "u5" }), 409));
    byEye("Restart the server: p25 and CK-1009 SHIPPED are still there");
  }
};

// ---------- Week 8 ----------
WEEKS[8] = {
  title: "Hello, React",
  start: "the supplied client/ app (npm install in client/ first)",
  async run() {
    section("Together");
    await check("all", "The React app builds", () => buildClient());

    section("F1 · Catalogue");
    await check("F1", "ProductCard shows a product from its props", () =>
      has("client/src/components/ProductCard.jsx", /props\.product|\{\s*product\s*\}/, "read the product from props"));
    await check("F1", "ProductsPage loads the JSON in useEffect", () => {
      const js = code("client/src/pages/ProductsPage.jsx");
      if (!/useEffect/.test(js)) return "use useEffect";
      return /fetch\s*\(\s*["'`]\/data\/products\.json|api\s*\(/.test(js) ? true : 'fetch("/data/products.json") inside useEffect';
    });
    await check("F1", "The search keeps only matching cards", () =>
      has("client/src/pages/ProductsPage.jsx", /\.filter\s*\(/, "filter the products by searchText"));

    section("F2 · Cart & Checkout");
    await check("F2", "CartItem has a quantity dropdown (1 to 5)", () =>
      has("client/src/components/CartItem.jsx", /<select/, "add a <select> for the quantity"));
    await check("F2", "CheckoutForm has three controlled inputs", () => {
      const js = code("client/src/components/CheckoutForm.jsx");
      return count(js, /value=\{/) >= 3 ? true : "found " + count(js, /value=\{/) + " controlled inputs, need 3";
    });
    await check("F2", "CartPage works out the bill", () => {
      const js = code("client/src/pages/CartPage.jsx");
      if (/const itemsTotal\s*=\s*0\s*;/.test(js)) return "itemsTotal is still 0: add up price × qty";
      return /reduce|for\s*\(|forEach/.test(js) ? true : "add up price × qty for every item";
    });

    section("F3 · Orders");
    await check("F3", "StatusBadge is used inside OrderCard", () =>
      has("client/src/components/OrderCard.jsx", /<StatusBadge/, "use <StatusBadge /> inside OrderCard"));
    await check("F3", "OrderCard lists the items when open", () =>
      has("client/src/components/OrderCard.jsx", /items\.map\s*\(/, "show order.items with .map"));
    await check("F3", "OrdersPage loads the orders in useEffect", () =>
      has("client/src/pages/OrdersPage.jsx", /fetch\s*\(|api\s*\(/, "load /data/orders.json in useEffect"));

    section("All");
    await check("all", "Every list item has a key", () => {
      const dir = file("client/src");
      const missing = [];
      const walk = (d) => {
        for (const name of fs.readdirSync(d)) {
          const p = path.join(d, name);
          if (fs.statSync(p).isDirectory()) walk(p);
          else if (name.endsWith(".jsx")) {
            const js = code(path.relative(ROOT, p));
            const maps = js.split(/\.map\s*\(/).slice(1);
            if (maps.some((part) => !/key=\{/.test(part.slice(0, 400)))) missing.push(name);
          }
        }
      };
      walk(dir);
      return missing.length ? "add key={...} in " + missing.join(", ") : true;
    });
    byEye('localhost:5173: search "note" shows 3 cards; the cart totals ₹220; no warnings in the console');
  }
};

// ---------- Week 9 ----------
WEEKS[9] = {
  title: "Pages, addresses and a shared cart",
  start: "the client app",
  async run() {
    section("Together");
    await check("all", "react-router-dom is installed", () =>
      /react-router-dom/.test(read("client/package.json")) ? true : "npm install react-router-dom in client/");
    await check("all", "App.jsx has the routes and a Layout with <Outlet />", () => {
      const js = code("client/src/App.jsx");
      if (!/<Routes/.test(js)) return "write <Routes> in App.jsx";
      if (!/products\/:productId/.test(js)) return 'add the route "products/:productId"';
      return /<Outlet/.test(js + code("client/src/components/Layout.jsx")) ? true : "add a Layout with <Outlet />";
    });
    await check("all", "The React app builds", () => buildClient());

    section("F1 · Catalogue");
    await check("F1", "ProductDetailsPage reads the id with useParams", () =>
      has("client/src/pages/ProductDetailsPage.jsx", /useParams\s*\(/, "use useParams()"));
    await check("F1", 'It shows "Product not found"', () =>
      has("client/src/pages/ProductDetailsPage.jsx", /Product not found/, 'show "Product not found"'));
    await check("F1", "Each ProductCard links to its details page", () =>
      has("client/src/components/ProductCard.jsx", /<Link[^>]*to=/, "wrap the card name in <Link to=...>"));

    section("F2 · Cart & Checkout");
    await check("F2", "CartContext saves the cart in localStorage", () =>
      has("client/src/context/CartContext.jsx", /localStorage\.setItem/, "save the cart in localStorage"));
    await check("F2", "addToCart is written", () => {
      const js = code("client/src/context/CartContext.jsx");
      const body = js.split(/function addToCart/)[1] || "";
      return /setCart/.test(body.split(/function /)[0]) ? true : "fill in addToCart (use setCart)";
    });
    await check("F2", "The app is wrapped in <CartProvider>", () =>
      /<CartProvider/.test(code("client/src/main.jsx") + code("client/src/App.jsx")) ? true : "wrap <App /> in <CartProvider> in main.jsx");
    await check("F2", "The Navbar shows the cart count", () =>
      has("client/src/components/Navbar.jsx", /useCart\s*\(|CartContext/, "read the cart in Navbar with useCart()"));

    section("F3 · Orders");
    await check("F3", "AdminLayout has a sidebar and <Outlet />", () =>
      has("client/src/pages/AdminLayout.jsx", /<Outlet/, "add <Outlet />"));
    await check("F3", "/admin/orders is a nested route", () =>
      /path=["']admin["'][\s\S]*path=["']orders["']/.test(code("client/src/App.jsx")) ? true : 'nest <Route path="orders"> inside <Route path="admin">');
    await check("F3", "AdminOrdersPage shows a table with a status filter", () => {
      const js = code("client/src/pages/AdminOrdersPage.jsx");
      if (!/<table/.test(js)) return "show the orders in a <table>";
      return /<select|PLACED/.test(js) ? true : "add a status filter";
    });
    byEye("/products/p04 works after a refresh; /products/p99 says Product not found; the cart count shows on every page");
  }
};

// ---------- Week 10 ----------
WEEKS[10] = {
  api: true,
  title: "React meets your API",
  start: "npm run seed, then the server running",
  async run() {
    section("Together");
    await check("all", "CORS lets the React app (5173) read replies", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5173" } });
      const allow = r.headers.get("access-control-allow-origin");
      return allow === "http://localhost:5173" || allow === "*" ? true : "no CORS header: npm install cors and uncomment the cors lines in server.js";
    });
    await check("all", "Pages use api.js instead of /data/*.json", () => {
      const pages = ["ProductsPage", "CartPage", "OrdersPage", "AdminOrdersPage", "AdminProductsPage"];
      const missing = pages.filter((p) => !/api\s*\(/.test(code("client/src/pages/" + p + ".jsx")));
      return missing.length ? "not using api() yet: " + missing.join(", ") : true;
    });

    section("F1 · Catalogue · 8 per page");
    const page = async (q) => {
      const r = await get("/api/products?" + q);
      if (r.status !== 200) return { error: expectStatus(r, 200) };
      if (!r.json || !Array.isArray(r.json.products)) return { error: "with ?page= reply { products, page, totalPages }" };
      return r.json;
    };
    await check("F1", "?page=1 gives 8 products and totalPages 3", async () => {
      const j = await page("page=1");
      if (j.error) return j.error;
      return j.products.length === 8 && j.totalPages === 3 ? true : "got " + j.products.length + " products, totalPages " + j.totalPages;
    });
    await check("F1", "?page=3 gives the last 8", async () => {
      const j = await page("page=3");
      if (j.error) return j.error;
      return j.products.length === 8 ? true : "got " + j.products.length;
    });
    await check("F1", "?category=GADGETS&page=1 gives 6 and totalPages 1", async () => {
      const j = await page("category=GADGETS&page=1");
      if (j.error) return j.error;
      return j.products.length === 6 && j.totalPages === 1 ? true : "got " + j.products.length + ", totalPages " + j.totalPages;
    });
    await check("F1", "Without ?page the full list still works (24)", async () => expectCount(await get("/api/products"), 24));
    await check("F1", "The supplied Pager is used", () => has("client/src/pages/ProductsPage.jsx", /<Pager/, "use <Pager />"));
    await check("F1", "Admin can add and delete from React", () => {
      const js = code("client/src/pages/AdminProductsPage.jsx");
      if (!/method:\s*["']POST/.test(js)) return "send POST /api/products from the Add product form";
      return /method:\s*["']DELETE/.test(js) ? true : "send DELETE from the Delete button";
    });

    section("F2 · Cart & Checkout");
    await check("F2", "Priya's order of 2 notebooks + 1 pens → CK-1011 for ₹220", async () => {
      const r = await post("/api/orders", { items: SAMPLE_ITEMS, address: SAMPLE_ADDRESS }, { user: "u1" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json._id === "CK-1011" && r.json.total === 220 ? true : "got " + r.json._id + " for ₹" + r.json.total + " (run npm run seed first)";
    });
    await check("F2", "3 calculators → the server's message reaches React", async () => {
      const r = await post("/api/orders", { items: [{ productId: "p04", qty: 3 }], address: SAMPLE_ADDRESS }, { user: "u1" });
      return r.status === 409 && /Only 2 left/.test(r.json && r.json.message) ? true : expectStatus(r, 409);
    });
    await check("F2", "CartPage shows the server's message and clears the cart on success", () => {
      const js = code("client/src/pages/CartPage.jsx");
      if (!/catch\s*\(/.test(js)) return "catch the error from api() and show error.message";
      return /clearCart\s*\(/.test(js) ? true : "call clearCart() after a 201";
    });

    section("F3 · Orders");
    await check("F3", "Admin: Placed shows 4 orders", async () =>
      expectCount(await get("/api/orders?status=PLACED", { user: "u5" }), 4));
    await check("F3", "CK-1011 → Shipped → Delivered", async () => {
      const a = await put("/api/orders/CK-1011/status", {}, { user: "u5" });
      if (a.status !== 200 || a.json.status !== "SHIPPED") return "first step: " + expectStatus(a, 200);
      const b = await put("/api/orders/CK-1011/status", {}, { user: "u5" });
      return b.status === 200 && b.json.status === "DELIVERED" ? true : "second step: " + expectStatus(b, 200);
    });
    await check("F3", "AdminOrdersPage calls PUT for Mark Shipped / Delivered", () =>
      has("client/src/pages/AdminOrdersPage.jsx", /method:\s*["']PUT/, "call api(..., { method: \"PUT\" })"));
    byEye("Stop the server: pages show an error with Try again, not a blank page");
  }
};

// ---------- Week 11 ----------
WEEKS[11] = {
  api: true,
  title: "Real accounts: signup and login",
  start: "npm run seed (demo users get the password Campus@123), then the server running",
  async run() {
    const meera = { name: "Meera", email: "meera@campuskart.test", password: "Meera@2026" };

    section("F2 · Cart & Checkout · signup");
    await check("F2", "Sign up Meera → 201", async () => {
      const r = await post("/api/auth/signup", meera);
      if (r.status === 409) return "Meera already exists: run npm run seed, then check again";
      return expectStatus(r, 201);
    });
    await check("F2", "The same email again → 409", async () => expectStatus(await post("/api/auth/signup", meera), 409));
    await check("F2", 'Password "12345" → 400', async () =>
      expectStatus(await post("/api/auth/signup", { name: "Ravi", email: "ravi@campuskart.test", password: "12345" }), 400));
    await check("F2", 'Password "abcdefgh" (no number) → 400', async () =>
      expectStatus(await post("/api/auth/signup", { name: "Ravi", email: "ravi@campuskart.test", password: "abcdefgh" }), 400));
    await check("F2", "Nobody can sign up as ADMIN", async () => {
      const r = await post("/api/auth/signup", { name: "Sneaky", email: "sneaky" + Date.now() + "@campuskart.test", password: "Sneaky@2026", role: "ADMIN" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.role === "SHOPPER" || r.json.role === undefined ? true : "the role must always be SHOPPER";
    });

    section("F1 · Catalogue · login");
    let priya = null;
    let admin = null;
    await check("F1", "Meera can log in and gets a token", async () => {
      const r = await post("/api/auth/login", { email: meera.email, password: meera.password });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json && r.json.token && r.json.role === "SHOPPER" ? true : "reply { token, name, role }";
    });
    await check("F1", "Priya logs in with Campus@123", async () => {
      priya = await login("priya@campuskart.test", "Campus@123");
      return priya ? true : "no token: is withDemoPasswords used in seed.js?";
    });
    await check("F1", "The admin logs in and the role is ADMIN", async () => {
      const r = await post("/api/auth/login", { email: "admin@campuskart.test", password: "Campus@123" });
      admin = r.json && r.json.token;
      return r.json && r.json.role === "ADMIN" ? true : expectStatus(r, 200);
    });
    await check("F1", "Wrong password and unknown email get the same 401", async () => {
      const a = await post("/api/auth/login", { email: "priya@campuskart.test", password: "Wrong@123" });
      const b = await post("/api/auth/login", { email: "nobody@campuskart.test", password: "Wrong@123" });
      if (a.status !== 401 || b.status !== 401) return "expected 401 and 401, got " + a.status + " and " + b.status;
      return a.json && b.json && a.json.message === b.json.message ? true : "use one message for both";
    });

    section("F3 · Orders · requireAuth and requireRole");
    await check("F3", "Products stay public", async () => expectStatus(await get("/api/products"), 200));
    await check("F3", "No token → 401", async () => expectStatus(await get("/api/orders"), 401));
    await check("F3", "A fake token → 401", async () => expectStatus(await get("/api/orders", { token: "not.a.token" }), 401));
    await check("F3", "The old x-user-id header no longer works → 401", async () =>
      expectStatus(await get("/api/orders", { user: "u5" }), 401));
    await check("F3", "Priya's token sees her 3 orders", async () =>
      priya ? expectCount(await get("/api/orders", { token: priya }), 3) : "needs Priya's login above");
    await check("F3", "Priya's token adding a product → 403", async () =>
      priya
        ? expectStatus(await post("/api/products", { name: "Steel Ruler 30 cm", category: "STATIONERY", price: 35, stock: 40 }, { token: priya }), 403)
        : "needs Priya's login above");
    await check("F3", "The admin's token sees all orders", async () => {
      if (!admin) return "needs the admin login above";
      const r = await get("/api/orders", { token: admin });
      const list = listOf(r);
      return list && list.length >= 10 ? true : expectStatus(r, 200);
    });
    await check("F3", "Placing an order needs a token and uses it", async () => {
      if (!priya) return "needs Priya's login above";
      const r = await post("/api/orders", { items: SAMPLE_ITEMS, address: SAMPLE_ADDRESS }, { token: priya });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.userId === "u1" ? true : "the order should belong to u1";
    });

    section("React");
    await check("F1", "LoginPage calls /api/auth/login", () => has("client/src/pages/LoginPage.jsx", /\/api\/auth\/login/, "call the login API"));
    await check("F2", "SignupPage calls /api/auth/signup", () => has("client/src/pages/SignupPage.jsx", /\/api\/auth\/signup/, "call the signup API"));
    await check("F3", "ProtectedRoute sends guests to Login", () =>
      has("client/src/components/ProtectedRoute.jsx", /<Navigate/, "return <Navigate to=\"/login\" /> for guests"));
    await check("all", '"Viewing as" is gone', () =>
      /<ViewingAs/.test(code("client/src/components/Navbar.jsx")) ? "remove <ViewingAs /> from the Navbar" : true);
    byEye("In Compass, Meera has a passwordHash starting $2b$10$");
  }
};

// ---------- Week 12 ----------
WEEKS[12] = {
  api: true,
  title: "A security check-up",
  start: "npm run seed; API on 5000",
  async run() {
    section("F1 · Catalogue · injection and XSS");
    await check("F1", 'Login with { "$ne": "" } as the email → 400', async () =>
      expectStatus(await post("/api/auth/login", { email: { $ne: "" }, password: "x" }), 400));
    await check("F1", "Login with a list as the email → 400", async () =>
      expectStatus(await post("/api/auth/login", { email: ["priya@campuskart.test"], password: "Campus@123" }), 400));
    await check("F1", "Product fields of the wrong type → 400", async () => {
      const admin = await login("admin@campuskart.test", "Campus@123");
      if (!admin) return "admin login failed";
      return expectStatus(await post("/api/products", { name: { $gt: "" }, category: "BOOKS", price: "10", stock: 1 }, { token: admin }), 400);
    });
    await check("F1", "No dangerouslySetInnerHTML in React (XSS)", () => {
      const hits = [];
      const walk = (d) => {
        for (const name of fs.readdirSync(d)) {
          const p = path.join(d, name);
          if (fs.statSync(p).isDirectory()) walk(p);
          else if (/dangerouslySetInnerHTML/.test(fs.readFileSync(p, "utf8"))) hits.push(name);
        }
      };
      if (exists("client/src")) walk(file("client/src"));
      return hits.length ? "remove dangerouslySetInnerHTML from " + hits.join(", ") : true;
    });

    section("F2 · Cart & Checkout · passwords");
    await check("F2", "Signup and login replies never contain passwordHash", async () => {
      const s = await post("/api/auth/signup", { name: "Zoya", email: "zoya" + Date.now() + "@campuskart.test", password: "Zoya@2026" });
      const l = await post("/api/auth/login", { email: "priya@campuskart.test", password: "Campus@123" });
      if (/passwordHash/.test(s.text)) return "the signup reply contains passwordHash";
      return /passwordHash/.test(l.text) ? "the login reply contains passwordHash" : true;
    });
    await check("F2", "No other reply contains passwordHash", async () => {
      const admin = await login("admin@campuskart.test", "Campus@123");
      const replies = [await get("/api/orders", { token: admin }), await get("/api/products")];
      return replies.some((r) => /passwordHash/.test(r.text)) ? "a reply contains passwordHash" : true;
    });
    await check("F2", 'Weak password "12345" → 400', async () =>
      expectStatus(await post("/api/auth/signup", { name: "Ravi", email: "ravi12@campuskart.test", password: "12345" }), 400));

    section("F3 · Orders · CORS and secrets");
    await check("F3", "Your React app (5173) is allowed", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5173" } });
      return r.headers.get("access-control-allow-origin") === "http://localhost:5173" ? true : "set cors({ origin: process.env.CLIENT_ORIGIN })";
    });
    await check("F3", "Another site (5500) is not allowed", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5500" } });
      const allow = r.headers.get("access-control-allow-origin");
      return allow === "*" || allow === "http://localhost:5500" ? "CORS allows every site: use CLIENT_ORIGIN only" : true;
    });
    await check("F3", "Every admin route refuses Priya (403)", async () => {
      const priya = await login("priya@campuskart.test", "Campus@123");
      if (!priya) return "Priya's login failed";
      const tries = [
        await post("/api/products", { name: "Steel Ruler 30 cm", category: "STATIONERY", price: 35, stock: 40 }, { token: priya }),
        await put("/api/products/p01", { price: 1 }, { token: priya }),
        await del("/api/products/p01", { token: priya }),
        await put("/api/orders/CK-1009/status", {}, { token: priya })
      ];
      const bad = tries.filter((r) => r.status !== 403);
      return bad.length ? bad.length + " admin route(s) did not reply 403" : true;
    });
    await check("F3", "server/.env is not in Git", () => {
      const g = git(["ls-files", "server/.env", ".env"]);
      if (!g.ok) return "is this folder a Git repository?";
      return g.text ? ".env is committed: git rm --cached server/.env, then commit" : true;
    });
    await check("F3", "No real JWT_SECRET is in the repository", () => {
      const g = git(["grep", "-n", "-E", "JWT_SECRET\\s*=\\s*\\S", "--", ".", ":!*.md", ":!tools/"]);
      return g.text ? "found: " + g.text.split("\n")[0] : true;
    });

    section("Proofs");
    await check("all", "Six proof screenshots in docs/screenshots/", () => {
      const n = filesIn("docs/screenshots", [".png", ".jpg", ".jpeg"]).filter((f) => /w12/i.test(f)).length;
      return n >= 6 ? true : "found " + n + " w12-… screenshots, need 6";
    });
  }
};

// ---------- Week 13 ----------
WEEKS[13] = {
  api: true,
  title: "Going live",
  start: "a freshly seeded Atlas database and your live addresses",
  usage: "node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app",
  async run() {
    const client = args[2];
    section("F1 · Catalogue · Docker");
    await check("F1", "server/Dockerfile uses Node 22 and npm start", () => {
      const d = read("server/Dockerfile");
      if (!d) return "write server/Dockerfile";
      if (!/FROM\s+node:22/i.test(d)) return "start with FROM node:22-alpine";
      return /npm/.test(d) && /EXPOSE\s+5000/.test(d) ? true : "install with npm and EXPOSE 5000";
    });
    await check("F1", ".dockerignore keeps out node_modules and .env", () => {
      const d = read("server/.dockerignore");
      if (!d) return "write server/.dockerignore";
      return /node_modules/.test(d) && /\.env/.test(d) ? true : "list node_modules and .env";
    });

    section("F3 · Orders · the live API");
    await check("F3", "The live API answers /api/health over HTTPS", async () => {
      if (!/^https:\/\//.test(API)) return "give the https:// address of your API";
      const r = await get("/api/health");
      return r.status === 200 ? true : expectStatus(r, 200);
    });
    await check("F3", "The live database has the products", async () => {
      const r = await get("/api/products");
      const list = listOf(r);
      return list && list.length >= 8 ? true : expectStatus(r, 200);
    });
    await check("F3", "The live admin password is NOT Campus@123", async () => {
      const r = await post("/api/auth/login", { email: "admin@campuskart.test", password: "Campus@123" });
      return r.status === 401 ? true : "anyone can log in as admin with Campus@123: set ADMIN_PASSWORD and seed again";
    });
    await check("F3", "The live shopper password is NOT Campus@123", async () => {
      const r = await post("/api/auth/login", { email: "priya@campuskart.test", password: "Campus@123" });
      return r.status === 401 ? true : "anyone can log in as Priya with Campus@123: set DEMO_SHOPPER_PASSWORD and seed again";
    });

    section("F2 · Cart & Checkout · the live client");
    if (!client) {
      result("F2", "The live React app", false, "add your Vercel address: " + this.usage);
    } else {
      await check("F2", "The live React app opens", async () => {
        const r = await get("/", { base: client });
        return r.status === 200 && /id="root"/.test(r.text) ? true : expectStatus(r, 200);
      });
      await check("F2", "Page addresses work after a refresh (/products)", async () => {
        const r = await get("/products", { base: client });
        return r.status === 200 ? true : "keep client/vercel.json: " + expectStatus(r, 200);
      });
      await check("F3", "CORS allows your live React app", async () => {
        const r = await get("/api/health", { headers: { Origin: client.replace(/\/$/, "") } });
        return r.headers.get("access-control-allow-origin") === client.replace(/\/$/, "") ? true : "set CLIENT_ORIGIN on Render to " + client;
      });
    }

    section("All");
    await check("all", "CI pipeline is in the repo", () => needFile(".github/workflows/ci.yml"));
    await check("all", "package-lock.json files are committed (npm ci needs them)", () => {
      const g = git(["ls-files", "server/package-lock.json", "client/package-lock.json"]);
      if (!g.ok) return "is this folder a Git repository?";
      const missing = ["server/package-lock.json", "client/package-lock.json"].filter((f) => !g.text.includes(f));
      return missing.length ? "commit " + missing.join(" and ") + " (run npm install there first)" : true;
    });
    await check("all", "The README has your live links", () => {
      const readme = read("README.md");
      const host = API.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      return readme.includes(host) ? true : "add " + API + " (and your Vercel address) to README.md";
    });
    byEye("GitHub → Actions: the latest run is green");
    byEye("On a phone: a new shopper signs up and orders; the admin marks it Delivered");
  }
};

// ---------- Week 14 ----------
WEEKS[14] = {
  title: "Demo day",
  start: "your finished repository",
  async run() {
    section("Submit");
    await check("all", "The repo is tagged v1.0", () => {
      const g = git(["tag", "-l", "v1.0"]);
      return g.text === "v1.0" ? true : "git tag v1.0, then git push --tags";
    });
    await check("all", "README has live links", () => (/https:\/\/\S+/.test(read("README.md")) ? true : "add your live links"));
    await check("all", "README is rewritten for your app (not the template's)", () =>
      /Start here \(Week 1/.test(read("README.md"))
        ? "replace the template README: what CampusKart does, live links, screenshots, how to run, who built what, known limits"
        : true);
    await check("all", "README never shows admin details or online passwords", () => {
      const readme = read("README.md");
      if (/admin@campuskart\.test/.test(readme)) return "remove the admin account from README.md";
      return /PASSWORD\s*[=:]\s*\S/.test(readme) ? "remove the password values from README.md" : true;
    });
    await check("all", "milestones.md is filled for 14 weeks", () => {
      const rows = read("docs/milestones.md").split("\n").filter((l) => /^\|\s*\d+\s*\|/.test(l));
      const filled = rows.filter((l) => l.split("|").slice(3, -1).some((c) => c.trim().length > 0)).length;
      return filled >= 14 ? true : filled + " of 14 weeks filled";
    });
    await check("all", "Postman collections in postman/", () =>
      filesIn("postman", [".json"]).length >= 2 ? true : "export each member's collection");
    await check("all", "Screenshots in docs/screenshots/", () => {
      const n = filesIn("docs/screenshots", [".png", ".jpg", ".jpeg"]).length;
      return n >= 14 ? true : "found " + n + ", expected one per week at least";
    });
    byEye("Live site open 15 minutes early, logged in once in each window, backup recording ready");
  }
};

// =====================================================================
async function main() {
  const week = args[0] === undefined ? null : WEEKS[WEEK];
  if (!week) {
    console.log("Usage: node tools/check.js <week 0-14>      (0 = setup)");
    console.log("       node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app");
    process.exit(1);
  }
  if (WEEK === 13) {
    if (!args[1]) {
      console.log("Usage: " + week.usage);
      process.exit(1);
    }
    API = args[1].replace(/\/$/, "");
  } else if (args[1]) {
    API = args[1].replace(/\/$/, "");
  }

  console.log(bold("\nCampusKart · Week " + WEEK + " · " + week.title));
  console.log(grey("Start from: " + week.start));

  if (week.api && !(await serverUp())) {
    console.log(red("\n✗ The API is not answering at " + API + "/api/health"));
    console.log(yellow("  → Start it: open a terminal in server/ and run npm run dev"));
    process.exit(1);
  }

  try {
    await week.run.call(week);
  } catch (error) {
    if (error.serverDown) {
      console.log(red("\n✗ " + error.message + " (did the server crash? look at its terminal)"));
      failed++;
    } else {
      throw error;
    }
  }

  console.log("");
  const owners = Object.keys(byOwner).map((o) => o + " " + byOwner[o].passed + "/" + (byOwner[o].passed + byOwner[o].failed));
  console.log(grey(owners.join(" · ")));
  if (failed === 0) {
    console.log(green(bold("All " + passed + " checks passed.")) + " Commit and push, then show your faculty.");
    console.log(grey("A pass is a good sign, not your grade: the live demo and your viva show that you understand your code."));
  } else {
    console.log(bold(passed + " passed, " + failed + " to fix.") + " Fix the ✗ lines, then run the check again.");
  }
  process.exit(failed === 0 ? 0 : 1);
}

main();
