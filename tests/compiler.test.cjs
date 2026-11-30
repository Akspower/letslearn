// Runs the shipped worker under Node's worker_threads. This does not replace browser QA.
const { Worker } = require("node:worker_threads");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of [
  "compiler-worker-source.js",
  "compiler-clang.js",
  "compiler-lld.js",
  "compiler-sysroot.js",
])
  vm.runInContext(fs.readFileSync(path.join(root, "assets", f), "utf8"), ctx);
const boot = `const {parentPort}=require('node:worker_threads');globalThis.self=globalThis;globalThis.WorkerGlobalScope=function(){};self.location={href:'blob:compiler'};self.postMessage=m=>parentPort.postMessage(m);parentPort.on('message',data=>self.onmessage({data}));`;
function run(source, stdin = "", standard = "c++17") {
  return new Promise((resolve, reject) => {
    const worker = new Worker(boot + ctx.window.STUDIO_WORKER_SOURCE, {
      eval: true,
    });
    const timer = setTimeout(() => {
      worker.terminate();
      reject(Error("Compiler test timeout"));
    }, 60000);
    worker.on("error", (e) => {
      clearTimeout(timer);
      worker.terminate();
      reject(e);
    });
    worker.on("message", (m) => {
      if (m.type === "result") {
        clearTimeout(timer);
        worker.terminate();
        resolve(m);
      }
    });
    worker.postMessage({
      source,
      stdin,
      standard,
      assets: ctx.window.STUDIO_COMPILER_ASSETS,
    });
  });
}
(async () => {
  const results = [];
  const expected = {
    "frame_ownership.cpp":
      /acquire frame 7\ninspect frame 7\nconsume frame 7\nrelease frame 7\nsource empty: true/,
    "camera_fov.cpp":
      /horizontal FOV: 77.32 deg\nwidth on forward plane: 16.00 m/,
    "pipeline_queue.cpp":
      /completed: 136\ndropped: 44\np95 frame age: 153.00 ms/,
    "tiny_network.cpp": /after one SGD step, w: 0.521875 b: 0.087500/,
  };
  for (const [name, output] of Object.entries(expected)) {
    const r = await run(
      fs.readFileSync(path.join(root, "examples", name), "utf8"),
    );
    assert.equal(r.ok, true, JSON.stringify(r));
    assert.match(r.stdout, output);
    results.push({ name, passed: true, stdout: r.stdout, version: r.version });
    console.log("PASS", name);
  }
  let r = await run(
    "#include <iostream>\n#include <vector>\n#include <numeric>\nint main(){int n;std::cin>>n;std::vector<int> v{n,2,3};std::cout<<std::accumulate(v.begin(),v.end(),0);}",
    "37",
    "c++20",
  );
  assert.equal(r.ok, true);
  assert.equal(r.stdout, "42");
  results.push({ name: "C++20 editable code with stdin", passed: true });
  r = await run("int main(){missing_symbol();}");
  assert.equal(r.ok, false);
  assert.equal(r.phase, "compile");
  assert.match(r.diagnostics, /undeclared identifier/);
  results.push({ name: "real compiler diagnostic", passed: true });
  r = await run(
    "#include <cstdio>\nint main(){const unsigned char s[]={0xe2,0x82,0xac};for(auto c:s){putchar(c);fflush(stdout);}}",
  );
  assert.equal(r.stdout, "€");
  results.push({ name: "UTF-8 split across writes", passed: true });
  r = await run(
    "#include <cstdio>\nint main(){for(int i=0;i<70000;++i)putchar(65);}",
  );
  assert.equal(r.ok, false);
  assert.match(r.error, /Output exceeded/);
  results.push({ name: "output limit", passed: true });
  console.log(JSON.stringify({ passed: results.length, results }, null, 2));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
