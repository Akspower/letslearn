# System Design companion

The subject contains five lessons across four planned topic groups: the original queueing lesson plus four new contract/design companions. Teaching acceptance covers the declared ARCH-01–04 scopes, not every possible system-design specialization.

Run from the project root:

```sh
python3 native/system-design/verify.py
python3 project/system-design/build.py
node tests/cpp-compiler.test.cjs system-design
node project/system-design/accept.cjs
npm test
node project/review/load.cjs
node project/review/write_report.cjs
```

The native verifier uses Python's standard library and g++ for a separate native C++ exception-unwinding probe. The four in-page examples use explicit error results because the bundled compiler disables C++ exceptions. It executes a real bounded thread queue and pipe-connected subprocess, including malformed/oversized requests, schema mismatch, injected nonzero exit and a 0.2-second timeout. `subprocess.run` handles kill/wait on timeout; this exercises host cleanup, not GPU quiescence or hard real-time scheduling. The worker handles one bounded message and exits; it is not a production streaming protocol or network server.

The builder compiles the four new examples with g++ C++17, warnings treated as errors, and records stdout and source hashes. The shipped Clang/Wasm compiler is also exercised under Node. Browser panels separately implement deterministic models; they do not launch host processes or execute a real device fence.

Read [the complete design exercise](BLUEPRINT.md) for requirements, budgets, API boundaries, failure/recovery cases, lifecycle order and interview reasoning. Each lesson supplies an analogy with limits, quick recall, detailed mechanisms, an editable C++ example, a worked exercise and revision cards.

Evidence is in `project/system-design/`: source-bound native results, compiler fixtures/results, the integrated test log and per-topic acceptance notes. Original queueing and earlier subject evidence is retained. Browser/layout, direct-file/offline and release checks remain deferred by the requested delivery policy. No target-board, GPU, cloud deployment, road-performance or measured production-incident claim is made.
