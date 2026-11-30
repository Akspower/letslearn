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
module.exports = { run };
if (require.main === module) (async () => {
  const results = [];
  const suite = process.argv[2] || "cpp";
  assert.ok(["cpp", "gpu", "move", "vision", "training", "optimization", "ownership", "construct", "functions", "containers", "algorithms", "windows", "selection", "batch20", "dp", "batch25", "batch28", "batch31", "batch34", "gapfix", "toolchain", "advanced", "ai-review", "ai-foundations", "ai-mechanics", "ai-stability", "ai-architecture", "ai-models", "ai-training", "ai-deployment", "cv-foundations", "cv-motion", "cv-closure", "math", "camera-foundations", "camera-closure", "system-design", "linux-foundations", "linux-embedded", "platforms-robotics", "tools-foundations", "tools-closure", "gpu-foundations", "gpu-openapi", "gpu-closure", "video-foundations", "video-closure", "testing-foundations", "testing-closure"].includes(suite));
  const fixtures = JSON.parse(
    fs.readFileSync(path.join(root, `project/${suite}-fixtures.json`), "utf8"),
  );
  const requestedId=process.argv[3];
  const selected=requestedId?fixtures.filter(f=>f.id===requestedId):fixtures;
  assert.ok(selected.length,"No matching compiler fixture");
  for (const f of selected) {
    const r = await run(
      fs.readFileSync(path.join(root, "examples", f.file), "utf8"),
      "",
      f.standard || "c++17",
    );
    assert.equal(r.ok, true, JSON.stringify(r));
    if (f.outputs) assert.ok(f.outputs.includes(r.stdout), JSON.stringify(r));
    else assert.equal(r.stdout, f.output);
    results.push({
      name: f.id,
      passed: true,
      version: r.version,
      observed_stdout: r.stdout,
    });
    console.log("PASS", f.id);
  }
  for (const [name, source, phase] of ["vision", "training", "optimization", "ownership", "construct", "functions", "containers", "algorithms", "windows", "selection", "batch20", "dp", "batch25", "batch28", "batch31", "batch34", "gapfix", "toolchain", "advanced", "ai-review", "ai-foundations", "ai-mechanics", "ai-stability", "ai-architecture", "ai-models", "ai-training", "ai-deployment", "cv-foundations", "cv-motion", "cv-closure", "math", "camera-foundations", "camera-closure", "system-design", "linux-foundations", "linux-embedded", "platforms-robotics", "tools-foundations", "tools-closure", "gpu-foundations", "gpu-openapi", "gpu-closure", "video-foundations", "video-closure", "testing-foundations", "testing-closure"].includes(suite)
    ? []
    : suite === "move"
      ? JSON.parse(
          fs.readFileSync(
            path.join(root, "project/move-rejections.json"),
            "utf8",
          ),
        )
      : suite === "gpu"
        ? [
            [
              "write through const pointee",
              "int main(){int n=1;const int* p=&n;*p=2;}",
              "compile",
            ],
            [
              "reseat const pointer",
              "int main(){int a=1,b=2;int* const p=&a;p=&b;}",
              "compile",
            ],
            [
              "matrix is not int double pointer",
              "int main(){int a[2][3]{};int** p=a;(void)p;}",
              "compile",
            ],
            [
              "span needs C++20",
              "#include <span>\nint main(){int a[2]{};std::span<int> s(a);}",
              "compile",
            ],
          ]
        : [
            [
              "wrong override",
              "struct B{virtual void f() const{}};struct D:B{void f() override{}};int main(){}",
              "compile",
            ],
            [
              "abstract object",
              "struct B{virtual void f()=0;};int main(){B b;}",
              "compile",
            ],
            [
              "missing pure destructor",
              "struct B{virtual ~B()=0;};struct D:B{};int main(){D d;}",
              "link",
            ],
          ]) {
    const r = await run(source);
    assert.equal(r.ok, false);
    assert.equal(r.phase, phase);
    results.push({ name, passed: true, phase });
    console.log("PASS", name);
  }
  fs.writeFileSync(
    path.join(root, `project/${suite}${requestedId ? "-focused" : ""}-compiler-results.json`),
    JSON.stringify({ passed: results.length, results }, null, 2),
  );
  console.log("PASS", results.length, "shipped compiler checks");
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
