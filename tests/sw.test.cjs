const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const scope = "https://example.test/readings1/";
const prefix = "lectures-dec26:/readings1/:";
const handlers = {};
const stored = new Map();
const deleted = [];
const fetched = [];

const caches = {
  async open(name) {
    if (!stored.has(name)) stored.set(name, new Map());
    const cache = stored.get(name);
    return {
      async addAll(requests) {
        for (const request of requests) cache.set(request.url, "cached:" + request.url);
      },
      async match(request) {
        return cache.get(typeof request === "string" ? request : request.url);
      }
    };
  },
  async keys() { return [...stored.keys()]; },
  async delete(name) { deleted.push(name); return stored.delete(name); }
};

const self = {
  registration: { scope },
  clients: { claim: async () => {} },
  addEventListener: (event, handler) => { handlers[event] = handler; }
};

vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8"), {
  self, caches, URL, Request,
  fetch: async request => { fetched.push(request.url); return "network:" + request.url; }
});

async function lifecycle(name) {
  let promise;
  handlers[name]({ waitUntil: value => { promise = value; } });
  await promise;
}
function request(url, mode = "cors", method = "GET") {
  let result;
  handlers.fetch({ request: { url, mode, method }, respondWith: value => { result = value; } });
  return result;
}

(async () => {
  stored.set("unrelated-app-cache", new Map());
  stored.set("lectures-v4", new Map());
  stored.set(prefix + "old", new Map());
  await lifecycle("install");
  assert.equal(stored.get(prefix + "v5.3.1").size, 8);
  await lifecycle("activate");
  assert.deepEqual(deleted, [prefix + "old"]);
  assert.ok(stored.has("unrelated-app-cache"));
  assert.ok(stored.has("lectures-v4"));

  assert.equal(await request(scope, "navigate"), "cached:" + scope + "index.html");
  assert.equal(await request(scope + "index.html?x=1", "navigate"), "cached:" + scope + "index.html");
  assert.equal(await request(scope + "styles.css"), "cached:" + scope + "styles.css");
  assert.equal(await request(scope + "data.js"), "cached:" + scope + "data.js");
  assert.equal(await request(scope + "assets/hero-paris.webp"), "cached:" + scope + "assets/hero-paris.webp");
  assert.equal(request(scope + "absent.pdf"), undefined);
  assert.equal(request("https://external.test/font.woff2"), undefined);
  assert.equal(request(scope + "app.js", "cors", "POST"), undefined);

  // A missing shell response may fetch that asset; it is never replaced with HTML.
  stored.get(prefix + "v5.3.1").delete(scope + "app.js");
  assert.equal(await request(scope + "app.js"), "network:" + scope + "app.js");
  assert.deepEqual(fetched, [scope + "app.js"]);
  console.log("Service worker tests passed: shell, navigation, scoped eviction, asset fallback.");
})().catch(err => { console.error(err); process.exitCode = 1; });
