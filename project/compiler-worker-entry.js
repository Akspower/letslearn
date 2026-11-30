import Clang from "browsercc/dist/clang.js";
import LLD from "browsercc/dist/lld.js";
import { setUpSysroot } from "browsercc";
import { WASI, File, OpenFile, ConsoleStdout } from "@bjorn3/browser_wasi_shim";
const encode = new TextEncoder();
function decode(s) {
  const b = atob(s),
    r = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) r[i] = b.charCodeAt(i);
  return r;
}
self.onmessage = async ({ data }) => {
  const { source, stdin = "", standard = "c++17", assets } = data;
  let diagnostics = "",
    out = "",
    err = "";
  const report = (stage) => self.postMessage({ type: "stage", stage });
  const log = (line) => {
    diagnostics += line + "\n";
    if (diagnostics.length > 65536)
      throw new Error("Compiler diagnostics exceeded 64 KiB.");
  };
  try {
    if (typeof source !== "string" || source.length > 65536)
      throw new Error("Source must be smaller than 64 KiB.");
    if (!["c++17", "c++20"].includes(standard))
      throw new Error("Unsupported language mode.");
    report("Preparing compiler");
    const clangBytes = decode(assets.clang),
      lldBytes = decode(assets.lld),
      sysroot = decode(assets.sysroot);
    const cModule = await WebAssembly.compile(clangBytes),
      lModule = await WebAssembly.compile(lldBytes);
    const create = (Factory, module, program, print) =>
      Factory({
        thisProgram: program,
        printErr: print,
        print,
        instantiateWasm: (imports, callback) => {
          const instance = new WebAssembly.Instance(module, imports);
          callback(instance, module);
          return instance.exports;
        },
        noInitialRun: true,
      });
    const driver = await create(Clang, cModule, "clang++", log);
    driver.FS.writeFile("main.cpp", source);
    driver.FS.mkdirTree("/lib/wasm32-wasi");
    driver.FS.mkdirTree("/include/c++/v1");
    for (const f of ["crt1-command.o", "crt1-reactor.o"])
      driver.FS.writeFile("/lib/wasm32-wasi/" + f, new Uint8Array(0));
    const flags = [
      "-std=" + standard,
      "-O0",
      "-fno-exceptions",
      "-Wall",
      "-Wextra",
      "-Wl,--max-memory=67108864",
    ];
    const status = driver.callMain(["main.cpp", ...flags, "-###"]);
    if (status !== 0)
      throw new Error("Compiler driver failed.\n" + diagnostics);
    const lines = diagnostics.split("\n");
    const parse = (key) => {
      const line = lines.find((x) => x.includes(key));
      if (!line) throw new Error("Missing compiler invocation: " + key);
      const a = [...line.matchAll(/"([^"]*)"/g)].map((x) => x[1]).slice(1);
      return { args: a, output: a[a.indexOf("-o") + 1] };
    };
    const cc = parse("-cc1"),
      ld = parse("wasm-ld");
    const version =
      lines.find((x) => /clang version/i.test(x)) || "Clang / wasm32-wasi";
    diagnostics = "";
    report("Compiling C++");
    const compiler = await create(Clang, cModule, "clang++", log);
    compiler.FS.writeFile("main.cpp", source);
    setUpSysroot(compiler, sysroot.buffer);
    let exit = compiler.callMain(cc.args);
    if (exit !== 0) {
      self.postMessage({
        type: "result",
        ok: false,
        phase: "compile",
        diagnostics,
        version,
        exitCode: exit,
      });
      return;
    }
    const object = compiler.FS.readFile(cc.output, { encoding: "binary" });
    report("Linking program");
    const linker = await create(LLD, lModule, "wasm-ld", log);
    setUpSysroot(linker, sysroot.buffer);
    linker.FS.writeFile(cc.output, object);
    exit = linker.callMain(ld.args);
    if (exit !== 0) {
      self.postMessage({
        type: "result",
        ok: false,
        phase: "link",
        diagnostics,
        version,
        exitCode: exit,
      });
      return;
    }
    const binary = linker.FS.readFile(ld.output, { encoding: "binary" });
    const decoders = { out: new TextDecoder(), err: new TextDecoder() };
    const output = (which) => (bytes) => {
      const text = decoders[which].decode(bytes, { stream: true });
      if (which === "out") out += text;
      else err += text;
      if (out.length + err.length > 65536)
        throw new Error("Output exceeded 64 KiB.");
    };
    const wasi = new WASI(
      ["program"],
      [],
      [
        new OpenFile(new File(encode.encode(stdin.slice(0, 16384)))),
        new ConsoleStdout(output("out")),
        new ConsoleStdout(output("err")),
      ],
    );
    const program = await WebAssembly.instantiate(binary, {
      wasi_snapshot_preview1: wasi.wasiImport,
    });
    report("Running program");
    const t = performance.now();
    let code = wasi.start(program.instance);
    if (typeof code !== "number") code = 0;
    out += decoders.out.decode();
    err += decoders.err.decode();
    self.postMessage({
      type: "result",
      ok: code === 0,
      phase: "run",
      stdout: out,
      stderr: err,
      diagnostics,
      version,
      exitCode: code,
      executionMs: performance.now() - t,
    });
  } catch (e) {
    self.postMessage({
      type: "result",
      ok: false,
      phase: "runtime",
      stdout: out,
      stderr: err,
      diagnostics,
      error: String(e?.message || e),
    });
  }
};
