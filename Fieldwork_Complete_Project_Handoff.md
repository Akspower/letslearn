# Fieldwork — complete project handoff and continuation contract

## Active delivery policy

Use [FAST_DELIVERY.md](project/FAST_DELIVERY.md): connected batches, focused checks of changed behavior, reuse earlier evidence, defer broad release audits. This overrides older process-heavy instructions; all 14 subjects remain in scope.


**Purpose:** continue this exact learning website in Antigravity or another coding environment without access to the original chat or subscription.

**Status authority:** PROJECT_STATUS.md and project/site-review/AUDIT.md contain the current reviewed state. Historical checkpoint sections below preserve context; they do not override current counts.

## 1. Read this first

You need **both this Markdown guide and the complete website ZIP**. Markdown explains the project but does not contain the 126 MB compiler payload or all source files. Extract the ZIP and open its `Fieldwork_Engineering_Studio` directory as the workspace. This same guide is included there as `CONTINUE_PROJECT.md`. All paths below are relative to that extracted project root unless explicitly stated otherwise. No old `/workspace/scratch/...` path is required on the new computer.

The existing master plan is `project/MASTER_PLAN.md`. It contains extensive curriculum requirements and historical checkpoint entries. This handoff supplies the current status, while its detailed curriculum requirements remain binding. The current progress tracker, accepted evidence and actual source files take precedence over historical completion numbers.

Do not rebuild a different website from scratch. Preserve existing code, branding, navigation, compiler assets, accepted lessons and learner-storage compatibility. Extend the same integrated product. If actual defects are found, fix and document them; an earlier acceptance label is not permission to retain an error.

## 2. Current checkpoint

**Networks & protocols is complete at 14/14.** All 14 subjects have completed their planned teaching scope. The website has 278 published lessons and 234/234 accepted topic groups.

The internal checklist stands at 957/968 (98.9%). Curriculum 936/936, working features 16/20, final validation 5/12.

Begin with F17, native project profiles. Continue with F18 explanatory media and transcripts, F19 glossary and bookmarks, and F20 prerequisite connections. As evidence becomes available, close the outstanding release checks. Keep learner progress and project completion separate.

| Subject | Lessons | Accepted / planned | Remaining |
| --- | --- | --- | --- |
| C++ & algorithms | 40 | 34/34 | 0 |
| Linux & architecture | 21 | 21/21 | 0 |
| Engineering mathematics | 6 | 6/6 | 0 |
| Cameras, sensors & ISP | 15 | 14/14 | 0 |
| Computer vision & perception | 13 | 13/13 | 0 |
| AI & deep learning | 70 | 36/36 | 0 |
| GPU computing & graphics | 26 | 24/24 | 0 |
| Embedded boards | 6 | 6/6 | 0 |
| ROS & simulation | 7 | 7/7 | 0 |
| Networks & protocols | 14 | 14/14 | 0 |
| Video & GStreamer | 10 | 10/10 | 0 |
| Testing & validation | 19 | 19/19 | 0 |
| Tools, Python & data | 26 | 26/26 | 0 |
| System design | 5 | 4/4 | 0 |

[Verified network topics](project/networks-foundations/AUDIT.md) · [Resume in Antigravity](ANTIGRAVITY_START_HERE.md)

## 3. Authority and conflict resolution

Read in this order:

1. The user's newest explicit instruction.
2. `CONTINUE_PROJECT.md` for the current handoff and workflow.
3. `assets/coverage.js`, interpreted with `assets/curriculum.js`, for stable topic IDs, scope, subject mapping and verification goals.
4. `assets/progress.js` for live accepted gates, feature checks and release checks.
5. `project/CPP_ACCEPTANCE.md`, `project/cpp-acceptance.json`, `project/CPP_BROWSER_FINAL.md` and the referenced test records for accepted C++ evidence.
6. `project/PROGRESS.md`, `project/SUBJECT_STATUS.md`, `project/NEXT_STEPS.md` for current summaries.
7. `project/MASTER_PLAN.md` for the retained detailed requirements. Its old counts are historical; they do not override the live tracker.
8. Older `*_REVIEW.md`, `CPP_MILESTONE34_AUDIT.md` and checkpoint sections as historical evidence only.

Current C++ acceptance covers the stated 34-topic curriculum. It is not a claim that every C++ standard clause, specialized library or platform implementation is exhaustively taught. All other subjects retain their original planned breadth and depth. Review source explanations, tests and scope together before making new acceptance decisions.

### Fixed progress arithmetic

- 234 topic groups × 4 content gates = 936 content checks.
- 20 product-feature checks and 12 final release checks.
- Total = 968. Do not silently change this denominator to make progress look faster.
- If a legitimate new scope item is needed, record a baseline change, rationale and old/new denominator explicitly.
- Preserve separate meanings: authored, implemented, tested, reviewed/accepted, released, and read/mastered by a learner.

## 4. Product goal and teaching style

Build one durable, coherent engineering learning workspace. Center it on deep C++, embedded Linux, camera/CV/perception, AI deployment and optimization. Connect topics through a real pipeline: sensing → timestamps/transport → ownership/memory → preprocessing → inference → tracking/fusion → decision/rendering → observability/testing.

The user's practical context includes C++17, Jetson AGX Orin, four-camera surround view, V4L2, DMA-BUF/NVBUF, EGL/CUDA, UYVY/RGB, TensorRT/ONNX, DMS, frame synchronization and profiling. Use these as motivating examples while teaching prerequisites. The website itself must remain general-purpose, open-source-friendly and usable by other learners; do not embed personal employment details in public lessons.

Teach with short, simple technical English and useful analogies. State where an analogy stops matching the mechanism. Concise revision and detailed understanding must coexist in the same lesson. Avoid a giant unstructured library of links, copied PDFs, jargon lists or repeated chapter introductions.

### Every substantial lesson must contain

1. **Quick recall:** rule, key distinction, trap and concise interview answer.
2. **Intuition:** a concrete analogy and a visual when it clarifies the mechanism.
3. **Mechanism:** precise definitions, inputs/outputs, ownership/state/data flow, assumptions and limits.
4. **Worked example:** complete small program or numerical example with explainable intermediate steps.
5. **Experiment:** change an input/code parameter and observe actual recomputed behavior; reset/stop where relevant.
6. **Real-world connection:** camera, GPU, inference, robotics or systems problem.
7. **Failure diagnosis:** symptom → candidate cause → discriminating check → repair → regression.
8. **Deeper details:** relevant ABI, math, algorithmic complexity, memory ordering or hardware conditions.
9. **Practice:** predict, implement, diagnose and justify a design.
10. **Revision/interview:** recall card, self-check, follow-up and misconception.
11. **Evidence:** primary sources, standard/tool/target, actual test mode, outcomes and limitations.

### Four content acceptance gates

- Full stated topic scope explained with intuition and accurate mechanisms.
- Worked example and useful visual/experiment integrated.
- Failure cases, practice, revision and interview reasoning included.
- Sources and executable/numerical claims checked, with limits stated.

Do not award all four because a paragraph, heading or code file exists. One topic may span multiple lessons. Keep the evidence mapping explicit.

## 5. Subject-specific depth rules

| Area | Required treatment |
|---|---|
| C++/algorithms | Preserve semantic classification, complete source, expected output conditions, lifetime diagrams, invariants, complexity and failure/negative cases. C++17 baseline; C++20/23 explicitly identified. |
| AI/ML/DL | Connect learning objective, data, tensor shapes, forward computation, loss, gradient, update, evaluation and deployment. Derive small numeric examples; verify derivatives and shape arithmetic. Explain alternatives and failure modes rather than listing model names. |
| CV/perception | Explain geometry, coordinates, units, calibration, assumptions, noise, tracking/fusion, confidence and real-world failure cases. Link preprocessing/postprocessing to model outputs and camera geometry. |
| Mathematics | Define symbols and units, derive formulas, substitute numbers, vary one input, explain numerical stability and a case where the model fails. |
| Cameras/sensors/ISP | Separate physical measurement, optics, sensor timing, Bayer/color processing, transport and memory layout. State sensor-model assumptions and real calibration limits. |
| Linux/OS/COA/ARM | Connect source → instructions → CPU/cache/MMU → process/syscall → kernel/device. Teach safe small programs, resource cleanup, concurrency and observability. |
| GPU/graphics | CUDA, OpenCL, OpenGL, GLES/EGL and Vulkan need their own coherent sequences. Separate compute, graphics, synchronization and interop. Never call a browser arithmetic model a device test. |
| Boards | Record exact board, carrier, BSP/SDK, OS, compiler, architecture, accelerators and vendor documentation. Verify the Qualcomm board identity instead of silently assuming similarly named products are equivalent. |
| ROS/simulation | Explain graph, messages, timing, transforms, QoS, lifecycle and simulation assumptions. Identify version/platform requirements and distinguish simulation from vehicle validation. |
| Protocols/networking | Cover frame/message structure, addressing, arbitration/transport, ordering, timing, errors, debugging tools and end-to-end use cases. |
| GStreamer/video | Teach caps, formats, timestamps, buffer ownership, queues/backpressure, plugins, capture/encode/decode and measurable end-to-end latency. |
| Testing/V&V | Distinguish verification, validation, independent V&V, unit/integration/system, SIL/HIL, coverage, fault injection, UDS and tool-specific capabilities. Never imply a tool run proves functional safety compliance. |
| Shell/Python/data/cloud | Teach engineering automation, quoting/error handling, environments, reproducibility, safe file handling, data provenance and minimal useful cloud workflows. |
| Architecture/system design | Require ownership, interfaces, scheduling, capacity/latency budgets, failure recovery, shutdown and testability. Compare alternatives using a concrete workload. |

The full topic and leaf-concept checklist is included in Appendices A and E. Those are the scope contract, not optional inspiration.

## 6. UI and learning navigation contract

- Preserve the Fieldwork design and **subject → topic → lesson** hierarchy.
- Keep current location visible through highlighting, breadcrumbs, prerequisites and same-subject navigation.
- Show basics before advanced material; the corrected C++ sequence follows topic order, not authoring order.
- Quick recall / Understand / Go deeper are depth controls for the same concept. Reading should not require jumping between separate applications.
- On narrow screens show explanation before lab, then code. Keep code/table scrolling contained; no page-level overflow.
- Maintain light/dark/system theme, legible contrast, adjustable text, keyboard focus, accessible control labels and mobile drawer behavior.
- Preserve search, revision cards, self-checks, notes, source editing, reset/download and state export/import.
- Distinguish a supplied conceptual trace from actual compiled output. Editing arbitrary code must not make a fixed animation pretend to be a debugger.
- Prefer purposeful interactive diagrams/canvas/SVG for exact mechanisms. Video/GIF is useful only when motion explains something; provide captions/static fallback. Do not substitute decorative imagery for exact geometry or data.
- Public content is timeless. Compiler/SDK/standard versions belong wherever correctness depends on them; calendar-based learning schedules are not required.

## 7. Architecture and files to edit

This is a **buildless static application**, not a React/Vite project. Do not introduce a framework rewrite, server dependency or required account/API key merely for convenience. It should remain suitable for later static hosting such as a GitHub Pages repository subpath.

| Location | Responsibility / editing rule |
|---|---|
| `index.html` | Entry point and ordered classic-script loading. Content extensions must load after their dependencies and before app startup. |
| `assets/app.js` | Rendering, routes, subject sequence, controls, editor/worker orchestration and learner state. Preserve established route IDs. |
| `assets/styles.css` | Responsive layouts, typography, themes and component styling. Check desktop and narrow viewports after changes. |
| `assets/content.js` and `assets/content-*.js` | Lesson records and extensions. Extend existing canonical lessons instead of duplicating explanations under new IDs. |
| `assets/coverage.js` | Stable topic IDs, detailed scope and verification goals. |
| `assets/curriculum.js` | Subject catalog, topic titles and lesson/topic mappings. Source plan prefixes and UI subjects are not identical taxonomies; use the actual mapping. |
| `assets/progress.js` | Accepted gates and progress math; do not promote topics without evidence. |
| `assets/engine.js`, `gpu-engine.js`, `vision-engine.js`, `training-engine.js`, `optimization-engine.js` | Shared numerical/simulation engines. New related lessons should reuse coherent engines rather than fork inconsistent formulas. |
| `assets/compiler-*.js` | Large packaged compiler/linker/sysroot payload and worker source. Preserve unchanged unless deliberately upgrading the toolchain with full verification. |
| `examples/*.cpp` | Complete editable source matching the lesson/scenario code exactly. |
| `native/` | Real native labs outside browser capability: ownership, concurrency, construction, errors, toolchain, acceptance, advanced and GPU projects. |
| `tests/` | Automated numerical/content/runtime tests and responsive browser harness. |
| `project/*-fixtures.json` | Expected compiler outputs, supported standards or permitted output sets. Update only for justified behavior changes. |
| `project/*results.json`, audits | Recorded evidence. Distinguish retained earlier executions from newly rerun tests. |
| `COMPILER.md`, `THIRD_PARTY_NOTICES.md`, `licenses/` | Runtime constraints, pinned third-party details and required notices. |
| `project/MASTER_PLAN.md` | Full retained plan, including historical checkpoints. |
| `CONTINUE_PROJECT.md` | Current portable handoff: keep it updated after substantial changes. |

### Content shape

Read a neighboring real record before authoring. Typical fields:

```javascript
{
  id: "stable-lesson-id", subject: "ai", topic: "AI-xx",
  title: "A concrete concept", subtitle: "What the learner will understand",
  file: "example.cpp", code: "complete source matching examples/example.cpp",
  quick: "<p>Short recall</p>",
  understand: "<p>Intuition and mechanism</p>",
  deep: "<h3>Worked details</h3><p>...</p>",
  prerequisites: ["existing-lesson-id"],
  quiz: {q: "...", options: ["...", "..."], answer: 0, why: "..."},
  cards: [["Question", "Reasoned answer"]],
  sources: [["Primary source title", "https://..."]],
  scenarios: [{
    id: "stable-case-id", title: "Case", file: "case.cpp", code: "...",
    standard: "c++20", output: "expected reference output\n",
    note: "Assumptions and limitations",
    steps: [{label: "Phase", detail: "Explanation"}],
    frames: [{expression: "State", objects: [{name: "Object", detail: "Meaning"}]}]
  }]
}
```

This is a schema sketch, not a ready lesson. Existing lab-specific records can differ. `output` is checked reference output; the Run button must display real execution. Escape inserted text, preserve meaningful source code characters and never allow undefined headings from a mismatched lab fallback.

### Learner-state compatibility

Local storage uses `fieldwork.v1`, schema 1. Preserve notes, read markers, review-card ratings, saved source, language standards, theme/font and location. Input imports are validated and size-limited. Unknown data must not become executable content. Backups are essential because browser storage is not durable across every origin/profile. A schema change requires a migration and recovery test; do not silently reset existing study data.

### Generators and historical scripts

Do not blindly rerun `build_cpp_scope.py`, `build_cpp_closure.py` or old content generators over improved integrated files. Some were one-time authoring helpers; manual integration was added afterward. `build_cpp_closure.py` intentionally writes a generated candidate rather than overwriting the integrated module. Compare outputs first. Audit-generation scripts are documentation helpers, not authorities that can award completion automatically.

## 8. What the browser compiler actually does

The packaged toolchain is Clang/LLD 20.1.2 through browsercc 0.1.1, with a WASI adapter. Full versions, integrity details and restrictions are in `COMPILER.md` and `project/toolchain-manifest.json`.

- Target: wasm32-wasi. C++17 and C++20 modes.
- Flags include `-O0 -fno-exceptions -Wall -Wextra`; programs run in a worker.
- No native threads, exceptions, Linux syscalls, camera/board I/O or CUDA/OpenCL/OpenGL execution.
- C++23 expected and thread/exception/coroutine labs are native where explicitly documented.
- Source: 65,536 JavaScript string code units; stdin: 16,384; output and diagnostics each limited to 65,536.
- Compile/link timer: 60 seconds after assets load. Execution timeout: 3 seconds. Program linear-memory cap: 64 MiB; compiler memory is additional.
- Input is supplied before execution. This is not an interactive shell accepting later keystrokes during a blocked read.
- Stop terminates the worker. Fixed teaching traces are independent of arbitrary edited code.
- Do not confuse browser timings/ABI/layout with native x86-64, Apple Silicon, Jetson or Qualcomm behavior.

Preserve the three local compiler payload files and notices. A Markdown-only export or omitted compiler asset is not the same deliverable.

## 9. Verification workflow and exact commands

Run commands from the extracted project root. Install only the tools required for the work being done. Core Node tests use built-in Node modules; the app does not need npm dependencies just to be opened.

### Baseline and targeted test commands

```sh
node --test tests/*.test.cjs
python3 project/check_cpp_examples.py
python3 native/acceptance/check.py
python3 native/advanced/check.py
node tests/cpp-compiler.test.cjs advanced
```

| Command / record | Purpose and interpretation |
|---|---|
| `node --test tests/*.test.cjs` | Full current Node suite: recorded 41 passing tests. Includes numerical contracts, curriculum integrity and packaged assets. |
| `python3 project/check_cpp_examples.py` | Generates current C++ inventory, compiles expected-output cases with host c++, and requires no uncovered browser source. Recorded 93 cases / 54 sources. |
| `python3 native/acceptance/check.py` | Four positive C++17/20 Debug/Release builds; nine expected compilation rejections; one deliberately broken DP mutation that must fail. |
| `python3 native/advanced/check.py` | SPSC/pool/coroutine contracts, C++23 expected and KD-tree oracle. Requires matching native compiler/library features. |
| `node tests/cpp-compiler.test.cjs advanced` | Packaged worker/compiler under Node: template/library scenarios plus timestamp matching in both standards. Not a substitute for browser QA. |
| `python3 native/exercises/check.py` | Bounded queue, immutable snapshot and constrained-area positive/negative cases. |
| `python3 native/advanced/compiler_experiments.py` | GCC preprocessing/assembly/symbols, LTO, PGO train/use and vectorizer evidence; not a speedup claim. |
| `python3 native/advanced/workload_check.py` | Counter/allocation/layout checks and bounded host timing observations. |
| `python3 native/toolchain/check.py` | Read its prerequisites first. Retained evidence includes actual CMake Debug/Release/CTest/install/moved-prefix consumers and C linkage. |

`npm test` currently names a subset explicitly. Use the full `node --test tests/*.test.cjs` command when a full Node pass is intended. Do not call a subset a full suite.

Other compiler suites are selected by the existing runner and their corresponding `project/*-fixtures.json`. Appendix D lists fixtures and expected output. Add a suite to the runner's allowed names before invoking a new one. Do not use a passed CPU model as evidence of native GPU execution.

### Test categories that every new substantial topic needs

| Category | Required example |
|---|---|
| Valid behavior | A deterministic small worked case with explained expected result. |
| Boundary | Empty/singleton/extreme/zero shape or appropriate edge of the declared domain. |
| Invalid input | Reject malformed shapes, unsupported configuration or invalid value ranges explicitly. |
| Numerical | Independent reference, finite differences where differentiable, stable arithmetic and tolerances justified by scale. |
| Differential/property | Compare with a simpler oracle; state invariant and allowed input domain. |
| Failure/lifetime | Cleanup, ownership, cancellation and shutdown paths as applicable. |
| Regression | Reproduce the original defect; show the fix addresses its invariant. A deliberate mutation is useful when warranted. |
| Browser integration | Real lesson renders; lab controls and actual output work; reset/stop/diagnostics and saved state remain correct where affected. |
| Responsive/accessibility | Narrow and desktop layouts, keyboard/focus/labels, text zoom and no clipped formulas or page overflow. |
| Native/device | Record compiler, flags, target and hardware. Mark unexecuted hardware work explicitly. |

Undefined behavior has no portable expected runtime output. Ill-formed examples should be tested for compilation rejection, not executed. Unspecified valid outputs may require an allowed set. Release checks must not disappear under NDEBUG when they protect acceptance logic.

### AI numerical checks specifically

- Shape/stride/layout arithmetic and batch/channel/group conventions.
- Stable logits/softmax/log-sum-exp, loss reduction and ignored-label handling.
- Gradient finite differences away from nondifferentiable points; explicit tie/subgradient policy where relevant.
- Pooling borders and denominators; resize sampling coordinates; letterbox forward/inverse transforms.
- Optimizer state, step indexing, bias correction, epsilon placement, weight-decay conventions and schedules.
- Known tiny examples and failure cases, not merely a training-loss graph that looks plausible.
- Training versus inference behavior for normalization, dropout and preprocessing.
- Evaluation splits, leakage, class imbalance, calibration and metric definition.
- Export/runtime parity and precision tolerances; name actual model/operator/runtime/target when tested.

### Browser checks in a new environment

Use the browser tools supported by that environment. A simple local HTTP preview can be started on the user's machine with `python3 -m http.server 8000 --bind 127.0.0.1` from the project root; open the printed/local address. Do not assume any former cloud preview URL exists. For later hosting, test relative paths under a repository subpath.

Direct-file opening and the study workflows have been verified in Chrome and Firefox. See the current whole-site audit. This is not a reason to postpone AI content. Preserve the intended standalone architecture while doing permitted HTTP preview checks.

## 10. Historical AI/ML/DL work order

The live AI subject has **36 planned groups, 10 lessons and 3 accepted groups**. Accepted IDs are AI-01, AI-18 and AI-19. Inspect those IDs and their existing code rather than guessing what they mean from an old prose taxonomy. Appendix A lists every exact group and Appendix B every current lesson.

Start with this sequence:

1. Read all 10 current AI lesson records and the existing training/optimization/vision engines and tests. Produce a gap matrix against all 36 groups and the detailed leaf checklist in Appendix E.
2. Preserve the existing tested tensor/convolution/pooling/resampling/activation/loss/optimizer material. Connect prerequisites and unify conventions before adding more formulas.
3. Build coherent blocks: learning/data/evaluation foundations; differentiable computation and training; regularization/normalization; CNN backbone/neck/head and FPN/PAN/detection details; segmentation; attention/ViT; temporal models; training-debugging and evaluation; export/quantization/compression/deployment.
4. Cover supervised, unsupervised, semi/self-supervised and reinforcement learning at their planned depths. Keep voice/LLM/GenAI compact and connected; do not let them displace CV/perception depth.
5. Add actual reusable numerical engines and small editable examples where meaningful. Do not fake a PyTorch/CUDA runtime in the browser. Native Python/framework labs need declared environments and reproducible scripts.
6. Test each connected block, then review all four gates for the affected topic groups. Update accepted IDs only after the scope and evidence actually close.
7. Finish the 36-group AI audit before moving to the 13-group CV/perception subject. Keep one integrated website and checkpoint substantial progress.

No need to ask for confirmation for ordinary continuation, reversible edits or the already-authorized next subjects. Ask only for genuinely missing decisions/credentials or consequential actions required by the new environment's policies. Do not claim to keep working after the agent turn has ended.

## 11. Board, tool, source and research discipline

Board tracks: NVIDIA Jetson AGX Orin; the user's Qualcomm IQ-9075 EVK reference (confirm exact official product/carrier identity); Renesas R-Car V4H. Teach architectural relationships, memory/accelerator paths, deployment, debugging, measurement and system integration. Never invent SDK/BSP paths or availability. Host Mac/Linux work, browser models and real boards have different capabilities.

For tools, teach a job: problem → setup → command/configuration → useful output → interpretation → repair → regression. This includes compiler/build tools, cppcheck, Valgrind, sanitizers, GDB/Nsight, VectorCAST, UDS tooling, instrumentation and simulation. Licensing/access requirements must be identified rather than assumed away.

Use primary sources for technical verification: standards drafts, official API/vendor docs and original papers. Record version-sensitive limitations. Research summaries should explain problem, contribution, assumptions, small example, failure case and engineering relevance—not become a pile of paper links. The project uses original explanations/examples; reference books are inspiration, not text to copy wholesale. Preserve MIT original-content licensing and all third-party component notices.

## 12. Saving, Git and portable continuation

- Keep all source, examples, compiler payloads, notices and audit files together.
- If a Git repository already exists, preserve its history/remotes. Otherwise the user may initialize a local repository and commit the imported baseline. Never force-push or publish automatically merely because continuation was requested.
- Use meaningful commits after coherent working changes. Add a short record of changed topics, tests and remaining work.
- Save `CONTINUE_PROJECT.md`, `project/PROGRESS.md`, `project/NEXT_STEPS.md`, `project/SUBJECT_STATUS.md` and relevant evidence with each milestone.
- This handoff must be refreshed after progress changes. `project/export_handoff.cjs` can regenerate `handoff-snapshot.json` from the integrated scripts. Read `project/build_handoff.py` before using it: it prefers the portable `project/MASTER_PLAN.md`, regenerates this guide and status files from the refreshed snapshot, and also writes a standalone copy into an `output/` directory beside the project. Update its narrative/test counts when milestones change; a generator cannot decide acceptance.
- Do not depend on ChatGPT Library IDs, hidden scratch folders or a previous agent's RAM. The extracted ZIP is the portable source of truth.
- Keep large binary payloads in mind if later using Git/GitHub. Check the host's current file-size/hosting rules rather than deleting payloads silently or promising unsupported deployment. Publishing remains a separate task.
- Back up learner notes through the app export; copying source files does not automatically copy browser-local learner state.

### Required milestone report

```text
Changed:
- Topic IDs and precise subtopics completed or repaired.
Evidence:
- Exact commands, targets, results, fixtures and browser observations.
Progress:
- Topic gates before/after, fixed-denominator totals, unchanged incomplete subjects.
Limits:
- Unexecuted device/runtime paths, deferred checks, known defects.
Next:
- The next concrete connected block and files to start from.
```

## 13. Copy-paste starter prompt for Antigravity

> Continue this existing Fieldwork Engineering Studio project. Read CONTINUE_PROJECT.md, project/PROGRESS.md, project/NEXT_STEPS.md, project/MASTER_PLAN.md and the actual coverage/progress scripts first. C++ and algorithms have a recorded 34/34 planned-topic acceptance; preserve and verify that work rather than restarting it. Offline verification is explicitly deferred and is not a blocker. Next complete AI/ML/DL, then CV/perception, then the remaining subjects. Audit the 10 existing AI lessons against all 36 AI groups and the detailed leaf checklist, fill gaps with clear analogies, precise mechanisms, original worked examples, real interactive experiments, complete code, failure cases, revision/interview questions and primary-source evidence. Keep the buildless static architecture, subject/topic/lesson navigation, dark/light responsive UI, local compiler and learner-state compatibility. Do not fake code execution or device results, count headings as completed, silently shrink scope or change the progress denominator. Work in substantial connected blocks, test meaningful behavior, maintain the evidence ledger and save one integrated project. Proceed without routine confirmation questions; report genuine blockers honestly. Follow your environment's tool/security rules.

## 14. Full current topic register

Appendix A is generated from the live integrated scripts, not inferred from the old plan. Its scope text lists required subtopics; detailed expansion follows in Appendix E. Gate notation is four digits in the same order as Section 4: `1111` accepted, `0000` not accepted. A topic with lessons but `0000` is partial, not empty or automatically complete.

## Appendix A — all 234 topics, subtopic scope and verification goals

### C++ & algorithms

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| CPP-01 — From source to executable | Source, translation units, preprocessing, compiling, assembling, linking, loading | Break and repair compile versus link errors; inspect artifacts | 1111 | build-boundary |
| CPP-02 — Bits, conversions and overflow | Binary/hex, signedness, promotions, conversions, overflow, bit operations | Predict types as well as values; decode a sensor field | 1111 | sensor-bits |
| CPP-03 — Types and initialization | Fundamental types, qualifiers, initialization, narrowing, auto, decltype | Compare initialization forms and deduced types | 1111 | initialization-types |
| CPP-04 — Scope, storage and lifetime | Scope, names, linkage, storage duration and lifetime | Trace which objects exist at each point | 1111 | lifetime |
| CPP-05 — Pointers, references and arrays | Pointers, references, arrays, decay, spans and const combinations | Draw ownership/aliasing; distinguish a pointer from its pointee | 1111 | buffer-layout |
| CPP-06 — Expressions and value categories | Expressions, sequencing, evaluation order and value categories | Classify lvalues/xvalues/prvalues; reject invalid output questions | 1111 | value-categories |
| CPP-07 — Functions, overloads and lambdas | Functions, overload resolution, conversions, defaults and lambdas | Explain which overload wins and what a capture owns | 1111 | function-choices |
| CPP-08 — Class invariants and construction | Classes, access, invariants, construction, delegation and destruction | Trace member/base initialization and cleanup on failure | 1111 | member-construction |
| CPP-09 — Copy, move and elision | Copy/move operations, rule of zero/five, elision and noexcept | Instrument copies/moves; explain that std::move is a cast | 1111 | copy-move |
| CPP-10 — RAII and ownership | RAII, unique/shared/weak ownership, custom deleters and cycles | Implement an fd wrapper and a frame-buffer owner | 1111 | ownership, ownership-handles |
| CPP-11 — Allocation, layout and alignment | Allocation, alignment, object representation, padding and pools | Inspect layout without treating one layout as universal | 1111 | aligned-lifetime |
| CPP-12 — Inheritance and virtual dispatch | Inheritance, overriding/hiding, dynamic dispatch and slicing | Modify virtual qualifiers and pointer/reference use | 1111 | dispatch |
| CPP-13 — Destruction and abstract classes | Virtual destruction, pure virtual functions, abstract types and constructor dispatch | Predict legal traces; detect unsafe deletion patterns | 1111 | construction |
| CPP-14 — Multiple inheritance and ABI | Multiple/virtual inheritance, casts, RTTI and typical ABI structures | Explain adjustments; label vptr/vtable visualizations as ABI models | 1111 | multiple-inheritance |
| CPP-15 — Errors and exception guarantees | Error handling, exceptions, stack unwinding and guarantees | Test partial construction and strong/basic guarantees | 1111 | validate-commit |
| CPP-16 — Templates and deduction | Templates, deduction, specialization, dependent names and instantiation | Read a diagnostic from cause to template context | 1111 | template-forward |
| CPP-17 — Constraints and compile-time code | SFINAE, constraints/concepts, traits, constexpr and consteval | Express requirements without accidental overload ambiguity | 1111 | constexpr-traits |
| CPP-18 — Containers and invalidation | Vector/string/deque/list/associative containers and invalidation | Trigger then fix a dangling reference; measure allocations | 1111 | vector-lifetime |
| CPP-19 — Iterators, algorithms and ranges | Iterators, algorithms, comparators, ranges and views | Contrast lazy evaluation with materialization and lifetime hazards | 1111 | iterator-erase |
| CPP-20 — Utility types and views | Optional, variant, expected, span, string_view, chrono and utility types | Model missing data and time units explicitly | 1111 | optional-view |
| CPP-21 — Threads and cancellation | Threads, jthread, cancellation, mutexes, condition variables and deadlock | Build and stop a producer-consumer pipeline correctly | 1111 | queue-shutdown |
| CPP-22 — Atomics and memory ordering | Atomics, happens-before, acquire/release, relaxed order and fences | Explain a bounded SPSC queue before measuring it | 1111 | atomic-publication |
| CPP-23 — Contention and reclamation | False sharing, contention, lock-free progress and reclamation | Distinguish thread safety from scalability and lifetime safety | 1111 | contention-reclamation |
| CPP-24 — Asynchronous C++ | Futures, async, thread pools, executors and coroutines | Trace suspension, cancellation and ownership across asynchronous work | 1111 | async-ownership |
| CPP-25 — Symbols, linkage and ABI | ODR, symbols, ELF, static/shared libraries, ABI and C interoperability | Diagnose unresolved symbols and ABI mismatches | 1111 | c-linkage |
| CPP-26 — Compiler optimization | Optimizer model, inlining, vectorization, LTO/PGO and assembly | Explain generated code with exact build settings | 1111 | optimizer-contract |
| CPP-27 — CMake and cross-compilation | CMake targets, dependency boundaries, cross compilation and packaging | Build portable host logic with board-specific adapters | 1111 | build-targets |
| CPP-28 — API design and patterns | Design patterns, API design and testability | Compare strategy, adapter, factory, observer and state designs in a camera service | 1111 | strategy-pipeline |
| CPP-29 — Data-oriented performance | High-performance C++: layouts, allocation policy and data-oriented design | Compare AoS/SoA and pooling with workload-specific evidence | 1111 | layout-compare |
| CPP-30 — Review, refactor and debug | Code review, refactoring, debugging and output prediction | Diagnose a realistic bug; provide a minimal regression | 1111 | review-regression |
| DSA-01 — Arrays, maps and windows | Complexity, arrays/strings, hash maps, two pointers, sliding windows, sorting and binary search | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | search-boundary, timestamp-window, detection-reduce |
| DSA-02 — Queues, heaps and intervals | Ring buffers, heaps/top-k, interval merging, timestamp matching and bounded resources | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | bounded-ring, top-k-selection, merge-intervals |
| DSA-03 — Trees and graphs | Trees, spatial structures, BFS/DFS, dependency ordering, grid paths and cache tradeoffs | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | bfs-distances, dependency-order |
| DSA-04 — Recursion and dynamic programming | Recursion, memoization/tabulation, bit manipulation, correctness arguments and interview exercises | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | dp-paths |

### Linux & architecture

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| SYSX-01 — Logic gates and CPU datapaths | Gates/Boolean logic, combinational/sequential logic, registers/ALU/control/datapath, binary/hex/signed representations, fixed/floating point and endianness | Trace an instruction and decode a packed sensor value | 1111 | bits-gates-and-datapaths |
| SYSX-02 — ISA versus microarchitecture, load/store, addressing modes | ISA versus microarchitecture, load/store, addressing modes, instruction formats, pipelines/hazards, forwarding, branch prediction, speculative/out-of-order execution and retirement | Relate simple C/assembly to a clearly labeled pipeline model | 1111 | instructions-and-pipeline-hazards |
| SYSX-03 — Cache lines, misses and write policies | Cache levels/lines/associativity/replacement, write policies, misses, false sharing, coherency versus consistency, bandwidth/latency and DRAM basics | Compare access patterns with a cache model and a real benchmark | 1111 | cache-lines-and-access-patterns |
| SYSX-04 — Virtual memory and device addresses | Physical/virtual/DMA addresses, MMU/page tables/TLB, page faults, IOMMU, huge pages, pinned/managed/shared/unified memory and cache maintenance | Map a buffer's ownership and address spaces without equating pointer values | 1111 | addresses-translation-and-dma |
| SYSX-05 — Arm profiles, registers and exception levels | ARM A/R/M profiles, AArch64 registers/calling convention, privilege levels/exceptions, interrupt-controller concepts, barriers/weak ordering, NEON and capability-dependent extensions | Read a simple assembly function and identify ABI and ordering assumptions | 1111 | arm-abi-and-ordering |
| SYSX-06 — Processors and accelerators on a chip | MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/accelerator roles, interconnect/DMA, clocks/reset/PMIC, power domains, thermal/DVFS and real-time constraints | Explain a complete camera-to-accelerator path on a documented board | 1111 | soc-camera-to-accelerator |
| SYSX-07 — Processes, threads and scheduling | Processes/threads/tasks, scheduling/preemption, priorities, interrupts, context/mode switch, starvation, priority inversion, deadlock and RTOS concepts | Simulate scheduling, then measure a relevant native workload | 1111 | tasks-scheduling-and-inversion |
| SYSX-08 — Memory protection, allocation/fragmentation, paging | Memory protection, allocation/fragmentation, paging, copy-on-write, virtual mappings, filesystems/VFS, descriptors/open-file descriptions, buffering/page cache and I/O | Trace fork/exec and file/mapping behavior with explicit ownership | 1111 | process-memory-and-open-files |
| SYSX-09 — POSIX calls, errno, EINTR/partial I/O | POSIX calls, errno, EINTR/partial I/O, blocking/nonblocking, poll/epoll, signals/masks/async-signal safety, wait/zombies, timerfd/eventfd and IPC | Build a bounded process/IPC example with correct cleanup and failure handling | 1111 | syscalls-readiness-and-partial-io |
| SYSX-10 — Interprocess communication | Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores, Unix sockets/fd passing, network sockets, serialization and backpressure | Compare mechanisms with the same payload and observable timing/ownership | 1111 | ipc-messages-and-shared-buffers |
| SYSX-11 — Shell expansion, pipes and redirection | Shell tokens/quoting/expansion, env/PATH, redirection/pipelines, exit codes, jobs/signals, Bash arrays/functions/getopts/traps and robust scripts | Verify a diagnostics script against filenames with spaces and injected failures | 1111 | diagnostics-script-contracts |
| SYSX-12 — Boot flow and device trees | Boot ROM/bootloader/kernel/init, device tree/overlays, firmware, rootfs/initramfs, systemd, kernel config/build/modules and cross toolchains | Inspect a board boot log and match each step to its responsibility | 1111 | boot-to-userspace |
| SYSX-13 — Building embedded Linux images | Yocto recipes/layers/tasks/images, SDK/sysroot, Buildroot comparison, package dependencies, reproducible images and update/recovery concepts | Explain and reproduce a small versioned image or clearly documented host exercise | 1111 | reproducible-image-contracts |
| SYSX-14 — Kernel context/lifetime, uaccess, char devices/file operations | Kernel context/lifetime, uaccess, char devices/file operations, ioctl ABI, device model/buses/probe/remove, devm, sysfs/debugfs and error paths | Implement a small controlled driver exercise with valid cleanup and user ABI | 1111 | driver-lifetime-and-uapi |
| SYSX-15 — Kernel locking and interrupt contexts | Kernel mutex/spinlock/atomic/refcount/RCU concepts, IRQ/threaded IRQ/workqueues, sleeping versus atomic contexts, wait queues and teardown races | Identify a context violation and test teardown under activity | 1111 | kernel-context-and-teardown |
| SYSX-16 — DMA coherent/streaming APIs, scatter-gather, mapping lifetime | DMA coherent/streaming APIs, scatter-gather, mapping lifetime, DMA-BUF export/import, dma-fence/reservation, CPU access sync and IOMMU interaction | Document the entire sharing and completion contract; source-check target-specific behavior | 1111 | dma-sharing-and-completion |
| SYSX-17 — The Linux camera stack | Media controller/subdevices, V4L2 formats/controls/events, videobuf2 concepts, MMAP/USERPTR/DMA-BUF, planes/stride/timestamps and streaming lifecycle | Capture/replay with format checks, sequence accounting, timeouts and clean shutdown | 1111 | v4l2-buffer-lifecycle |
| SYSX-18 — Kernel/user observability: dmesg, journal, strace | Kernel/user observability: dmesg, journal, strace, perf, ftrace, tracepoints, eBPF context, lockdep/KASAN/KCSAN/kmemleak where appropriate | Use a symptom to choose the tool and explain what the evidence does and does not establish | 1111 | linux-evidence-and-diagnostics |
| SHELL-01 — Shell language foundations | Command lookup, PATH, quoting, expansion, arguments, environment, globs and POSIX/Bash distinctions | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | shell-words-and-expansion |
| SHELL-02 — Pipelines and jobs | Redirection, pipes, exit status, subshells, jobs, signals, permissions and GNU/BSD differences | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | pipelines-redirection-and-jobs |
| SHELL-03 — Reliable engineering scripts | Arrays/functions, loops, error handling, temporary files, traps, retries and repeatable build/log workflows | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | scripts-with-cleanup-and-bounds |

### Engineering mathematics

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| MATH-01 — Vectors and coordinate frames | Vectors, dot/cross products, bases, handedness, frame conventions and units | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | vectors-and-frames |
| MATH-02 — Matrices and transformations | Matrix multiplication, homogeneous transforms, rotations, quaternions, inverse and composition | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | matrices-and-poses |
| MATH-03 — Calculus and optimization | Derivatives, partial derivatives, Jacobians, gradients, least squares and constrained optimization intuition | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | derivatives-and-solvers |
| MATH-04 — Probability and estimation | Random variables, conditional probability, Bayes, covariance, uncertainty propagation and estimation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | probability-and-estimation |
| MATH-05 — Signals and numerical methods | Sampling, Fourier intuition, filters, discretization, floating point, conditioning and numerical differentiation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | sampling-and-numerics |
| MATH-06 — Geometry for vision | Projective geometry, epipolar constraints, triangulation, coordinate normalization and robust fitting | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | projective-geometry-and-fitting |

### Cameras, sensors & ISP

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| SEN-01 — Sensor classification | Sensor classification; physical quantity, transduction, transfer function, sensitivity, resolution, range, accuracy/precision, repeatability, bias, noise, drift, hysteresis, bandwidth and latency | Read a datasheet and build a units/uncertainty budget | 1111 | measurements-and-datasheets |
| SEN-02 — ADC/DAC concepts, quantization, analog conditioning | ADC/DAC concepts, quantization, analog conditioning, antialiasing, sampling rate versus bandwidth, calibration and clock/trigger synchronization | Distinguish measurement noise, quantization and aliasing with numerical examples | 1111 | conversion-and-sensor-clocks |
| SEN-03 — Image sensors and shutter timing | CMOS/CCD, photodiodes/readout, rolling/global shutter, Bayer/RGB-IR/mono, HDR, event cameras, thermal/NIR, optical filters and illumination | Choose camera properties for a declared scene and explain failure conditions | 1111 | photons-shutters-and-spectrum |
| SEN-04 — Camera projection and lens properties | Monocular/stereo/fisheye, lenses/projection models, FOV/DOF/MTF, distortion, intrinsics/extrinsics, calibration targets and reprojection error | Verify calibration/projection on known points and unseen images | 1111 | camera, optics-focus-and-calibration |
| SEN-05 — LiDAR, radar and ultrasonic ranging | LiDAR time-of-flight/scanning/returns/intensity, radar range/Doppler/angle, ultrasonic time-of-flight, structured-light/ToF depth | Compare range/resolution/occlusion/weather/interference tradeoffs under explicit assumptions | 1111 | range-return-and-doppler |
| SEN-06 — Inertial sensors and satellite positioning | Accelerometer/gyroscope/magnetometer, IMU biases/noise and integration drift, GNSS/RTK context, encoders, wheel odometry and time alignment | Propagate a small motion example with noise and show what another sensor can constrain | 1111 | inertial-motion-and-drift |
| SEN-07 — Sensors for machine health | Temperature/pressure/Hall/current/proximity/touch/force sensors, microphones and supporting machine-health measurements | Relate peripheral measurements to board diagnostics and embedded use cases | 1111 | supporting-sensors-and-health |
| SEN-08 — Sensor electrical interfaces, power/reset/clock, trigger polarity | Sensor electrical interfaces, power/reset/clock, trigger polarity, grounding/levels, cable/link budget, EMI context and environmental constraints | Trace a bring-up failure from measurement to driver/application symptom | 1111 | sensor-links-and-bringup |
| SEN-09 — Measuring sensor and lens performance | Sensor characterization: noise/dark/flat-field images, color charts, distortion/focus/MTF test concepts, synchronization and thermal drift | Produce a repeatable measurement protocol and label equipment-limited conclusions | 1111 | characterize-before-tuning |
| SEN-10 — Calibration and sensor fusion | Sensor fusion contracts: frame/unit/timestamp, calibration version, confidence/covariance, validity, missing data and degraded behavior | Validate a mixed-sensor message schema and fault-replay dataset | 1111 | sensor-message-contracts |
| ISP-01 — Raw sensing and corrections | Black level, defects, lens shading, linearity, Bayer/RGB-IR and raw packing | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | raw-packing-and-corrections |
| ISP-02 — Color and tone | Demosaicing, white balance, color matrices, gamma, tone maps, HDR and color spaces | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | color-tone-and-hdr |
| ISP-03 — Image quality tradeoffs | Denoising, sharpening, temporal processing, motion artefacts and quality measurement | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | image-quality-and-temporal-tradeoffs |
| ISP-04 — Formats and tensors | UYVY/NV12/RGB, planes, pitch/stride, chroma subsampling, range, normalization and NCHW/NHWC | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | pixel-formats |

### Computer vision & perception

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| CV-01 — Pixels, filters and borders | Image coordinates, channels, convolution/correlation, kernels, borders and separable filtering | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | pixel-neighborhoods |
| CV-02 — Edges and morphology | Gradients, Sobel/Canny, thresholds, erosion/dilation, opening/closing and connected components | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | edges-and-regions |
| CV-03 — Features and matching | Harris, FAST, ORB, SIFT concepts, descriptors, distance tests, matching and RANSAC | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | features-and-consensus |
| CV-04 — Image transforms | Affine/projective transforms, homography, inverse mapping, interpolation and coordinate conventions | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | inverse-image-maps |
| CV-05 — Optical flow and motion | Brightness assumptions, Lucas-Kanade, pyramids, dense flow, motion limits and validation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | motion-and-flow |
| CV-06 — Stereo and depth | Rectification, disparity, triangulation, uncertainty, occlusion and metric depth | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | stereo-and-depth |
| CV-07 — Calibration and surround view | Camera calibration, distortion correction, bird-eye/bowl projection, seam selection, exposure and blending | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | calibration-and-surround |
| CV-08 — Spatial data and registration | Point clouds, voxel/pillar/range representations, clustering, ground removal, ICP and 3D boxes | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | clouds-and-registration |
| PER-01 — Detection pipeline contracts | Preprocess, version-specific YOLO graph/head/assignment/loss, decoding, letterbox inversion and NMS | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | detection-pipeline-contract |
| PER-02 — Tracking and association | Kalman/EKF/UKF, gating, assignment, track lifecycle, occlusion, ID switches and tracking metrics | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | tracking-and-association |
| PER-03 — Sensor fusion | Early/mid/late fusion, calibration/time alignment, frames, covariance, missing sensors and uncertainty | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | fusion-with-uncertainty |
| PER-04 — Driver monitoring | Face/identity, landmarks, head pose/gaze, blink/eye closure, phone use, temporal logic and evaluation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | driver-state-over-time |
| PER-05 — Scene understanding | Semantic/instance/panoptic segmentation, occupancy, 3D perception, multi-task outputs and real-world failure analysis | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | scene-labels-and-space |

### AI & deep learning

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| AI-01 — Tensor shape and storage | Scalars/vectors/matrices/tensors; batch/channel/spatial/time axes; shape/rank/size; dtype/device; contiguous storage; strides; views/reshape/transpose; broadcasting; NCHW/NHWC | Inspect storage and shape changes; detect an incorrect broadcast and an unintended copy | 1111 | tensor-layout |
| AI-02 — Learning tasks and terminology | Features/labels/parameters/hyperparameters; train/validation/test; epoch/batch/iteration; task versus architecture versus training method | Follow one sample through a complete miniature training/inference workflow | 1111 | ml-learning-setup, epoch-accumulation |
| AI-03 — Probability for learning | Probability, likelihood/log-likelihood, Bayes, expectation/variance/covariance, entropy/cross-entropy/KL, sampling distributions | Compute a tiny likelihood and loss numerically; declare dimensions and conventions | 1111 | probability-learning, probability-uncertainty |
| AI-04 — Datasets and annotation | Data collection, annotation formats, label ambiguity, imbalance, missing/corrupt data, dataset statistics, leakage, group/time splits, stratification, cross-validation | Detect duplicate scenes/subjects across splits and document a repaired split | 1111 | dataset-integrity, annotation-audit |
| AI-05 — Sampling and imbalance | Dataset samplers, shuffling, weighting, replacement, mini-batches, collate, variable shapes, padding, loader workers and prefetch | Compare sampling frequencies and throughput without changing the declared evaluation set | 1111 | sampling-batches, sampler-verification |
| AI-06 — Preprocessing and augmentation | Standardization/normalization, color order/range, resize/letterbox, geometric and photometric augmentation, mixup/CutMix/mosaic concepts, augmentation-label consistency | Transform images and annotations together; demonstrate a coordinate mismatch | 1111 | letterbox-alignment, augmentation-contracts |
| AI-07 — Classical machine learning | Linear/logistic regression, kNN, SVM/kernels, decision trees, forests/boosting, k-means/DBSCAN, PCA, model assumptions and bias/variance | Compare appropriate baseline models on a small controlled problem | 1111 | classical-baselines, classical-model-comparison |
| AI-08 — Neurons and network arithmetic | Neuron, weights/bias, affine transform, linear/dense layers, nonlinear composition, forward graph and parameter sharing | Hand-calculate a tiny network and reproduce it in code | 1111 | network, shared-parameter-network |
| AI-09 — Gradients and autodiff | Derivative/partial derivative, gradient/Jacobian, chain rule, computational graphs, reverse-mode autodiff, gradient accumulation, leaf tensors, detach and no-grad contexts | Trace each derivative; compare finite differences away from nondifferentiable points | 1111 | backprop, autodiff-paths |
| AI-10 — Backpropagation and gradient failures | Backpropagation through affine/activation/convolution/pooling/branches; vanishing/exploding gradients; zero gradients; nonfinite values; gradient clipping | Inspect layerwise gradient norms and debug a disconnected graph | 1111 | gradient-debugging, gradient-route-audit |
| AI-11 — Activation functions | Sigmoid, tanh, ReLU, LeakyReLU, PReLU, ELU/SELU, GELU, SiLU/Swish, Mish, softplus, hard variants; softmax/log-softmax as appropriate output/normalization operations | Plot values/derivatives; show saturation and dead-unit behavior; compare deployment cost and supported operators | 1111 | activations, activation-contracts |
| AI-12 — Loss functions | MSE/MAE/Huber; BCE and logits variants; cross-entropy/NLL; class weights, label smoothing, focal; Dice; IoU-family losses; contrastive/triplet/angular-margin objectives | Match loss to target encoding and output; verify tiny numeric cases and avoid duplicated activation | 1111 | classification-loss, regression-loss, loss-contract-audit |
| AI-13 — Optimization algorithms | Batch/stochastic/mini-batch gradient descent; momentum; Nesterov; Adagrad; RMSprop; Adam; AdamW; L-BFGS context; optimizer state, bias correction and epsilon | Step through several scalar/vector updates; compare parameter and state trajectories with the reference implementation | 1111 | optimizers, optimizer-state-audit |
| AI-14 — Learning rates and schedules | Learning rate, parameter groups, weight decay versus loss regularization, warm-up, step/exponential/cosine schedules, plateau scheduling, OneCycle, restarts, EMA/SWA | Plot actual learning rates and updates; test checkpoint/resume including optimizer and scheduler state | 1111 | learning-rate, scheduler-replay |
| AI-15 — Initialization and numerical stability | Initialization, symmetry breaking, Xavier/He concepts, distribution scale, seed control and reproducibility limits | Compare activation/gradient distributions across depth and initialization choices | 1111 | weight-init, initialization-depth |
| AI-16 — Normalization layers | BatchNorm, LayerNorm, GroupNorm, InstanceNorm, RMSNorm; normalization axes; running statistics; affine parameters; train/eval differences; folding where valid | Normalize a small tensor manually; demonstrate a wrong-axis and wrong-mode bug | 1111 | normalization, normalization-axes |
| AI-17 — Regularization and generalization | Overfit/underfit, capacity, L1/L2 concepts, dropout/drop-path, early stopping, augmentation and transfer learning/frozen layers | Overfit a tiny dataset deliberately, then investigate a realistic generalization gap | 1111 | regularization, generalization-experiment |
| AI-18 — Convolution and receptive fields | Convolution versus correlation; 1D/2D/3D; channels/filter banks; stride/padding/dilation; grouped/depthwise/pointwise/separable convolution; receptive field | Animate each multiply-accumulate; verify output dimensions and parameter/MAC counts | 1111 | convolution |
| AI-19 — Pooling and gradient routing | Max/average/global/adaptive pooling, min pooling as a comparison operation, indices/unpooling, Lp/stochastic pooling concepts; strided convolution comparison | Compute values and backward routing on a tiny grid; inspect ties/padding and information loss | 1111 | pooling |
| AI-20 — Sampling and resizing | Signal sampling/Nyquist/aliasing; image downsampling/upsampling; nearest/bilinear/bicubic/area; antialiasing; transposed convolution; resize-convolution; pixel shuffle; coordinate conventions | Resize a checkerboard and a known coordinate grid; inspect artifacts and alignment | 1111 | resampling, resize-contracts |
| AI-21 — Skip connections and feature fusion | Residual/additive and concatenative skips; bottlenecks; inception branches; squeeze-excitation/channel/spatial attention; feature reuse; CSP-style blocks; SPP/SPPF concepts | Trace shapes and merge operations; compare ablations rather than attributing gains to names | 1111 | residual-blocks, block-ablation |
| AI-22 — Backbones, necks and heads | Backbone, stem/stages, neck, head, encoder/decoder; resolution/semantic/detail tradeoffs; feature taps and multi-task heads | Color-code and inspect a small network graph with shapes, strides and activation sizes | 1111 | network-anatomy, tiny-perception-graph |
| AI-23 — Feature pyramids: FPN and PAN | Image pyramids versus feature pyramids; FPN top-down/lateral construction; PAN/PANet bottom-up path augmentation; BiFPN-style weighted fusion; add versus concat; scale selection | Build small multi-scale tensors; verify resize alignment, channel matching and connection direction | 1111 | feature-pyramids, pyramid-paths |
| AI-24 — Detector head design | Coupled/decoupled detector heads; class/box/objectness/quality branches where applicable; anchor-based/free formulations; box parameterizations; target assignment; sample matching; distributional box regression | Decode a tiny declared detector head and map boxes back to original image coordinates | 1111 | anchor-decode, detector-contracts |
| AI-25 — Detection and postprocessing | One/two-stage detection; proposals; RoI pooling/align; NMS/soft-NMS; top-k; class-aware/agnostic processing; set prediction/matching; version-specific YOLO designs | Compare duplicate suppression and matching with edge cases; state which architecture needs which operation | 1111 | nms-suppression, detection-operators |
| AI-26 — Segmentation architectures | Segmentation encoders/decoders, U-Net skip paths, FCN/DeepLab-style ideas, instance/panoptic outputs, depth/pose/keypoint heads, multi-task loss weighting | Verify mask sizes, interpolation, task labels and metric definitions | 1111 | segmentation-unet, dense-task-heads |
| AI-27 — CNN architecture families | LeNet/AlexNet/VGG/Inception/ResNet/DenseNet; MobileNet/ShuffleNet/EfficientNet; ConvNeXt; FCN/U-Net/DeepLab; representative detector families | Architecture cards explain the actual block change, training setup, cost and failure conditions; no “best network” ranking | 1111 | cnn-families, cnn-family-contracts |
| AI-28 — Attention and vision transformers | Tokens/patch embedding, positional encodings, Q/K/V, scaled dot-product attention, softmax axis, multi-head attention, residual/MLP/norm order, masks, ViT/hierarchical-window designs | Calculate tiny attention matrices; test tensor layouts, masking and memory scaling | 1111 | vision-attention, attention-contracts |
| AI-29 — Temporal models | RNN/LSTM/GRU, temporal convolutions, temporal attention, frame sampling, state/reset, temporal leakage, DMS smoothing/hysteresis | Compare framewise and sequence decisions on an annotated miniature sequence | 1111 | temporal-smoothing, sequence-state |
| AI-30 — Training-loop engineering | Training-loop order, zeroing versus accumulating gradients, mixed precision/loss scaling, gradient accumulation, validation, checkpoints, freezing/fine-tuning, distributed-training concepts | Train a tiny task, interrupt/resume correctly, inspect NaN failure and reproducibility limits | 1111 | training-resume, checkpoint-replay |
| AI-31 — Metrics and calibration | Accuracy/precision/recall/F1, confusion matrix, ROC/PR, AP/mAP, IoU/Dice, class/size/slice metrics, tracking IDs and metrics, calibration/reliability, uncertainty, confidence intervals | Calculate metrics by hand on a tiny dataset, then compare a reference evaluator and threshold sweeps | 1111 | precision-recall-map, reference-evaluation |
| AI-32 — Semi-supervised and self-supervised learning | Semi/self-supervision, pseudo-labeling, consistency, contrastive/masked pretraining, active learning/domain adaptation; RL state/action/reward/policy/value and exploration | Compare labeled/unlabeled roles; identify pseudo-label feedback errors and simulation assumptions | 1111 | learning-without-labels, learning-signal-lab |
| AI-33 — Export and inference parity | Export/eval parity, ONNX/opsets, shape inference, graph partitioning, CPU fallback, layout conversion, constant folding, operator fusion, backend/plugin support | Compare intermediate tensors before/after export; localize the first divergence | 1111 | onnx-export-parity, runtime-parity |
| AI-34 — Precision and quantization | FP32/TF32/FP16/BF16/INT8 concepts as supported; quantization ranges, scales/zero points, symmetric/asymmetric, per-tensor/per-channel, PTQ/QAT, calibration, clipping/rounding | Quantize a small tensor, measure error and then evaluate task-level accuracy on representative data | 1111 | quantization-int8, quantization-evidence |
| AI-35 — Compression and deployment | Pruning, sparsity, distillation, low-rank ideas, compiler/kernel selection, memory planning, batch/dynamic shapes, latency versus throughput | Measure an optimization including conversion/postprocess overhead and any accuracy change | 1111 | knowledge-distillation, compression-measurements |
| AI-36 — Voice and generative AI | Voice/ASR/TTS and LLM/VLM compact track: spectrogram/tokenization/embedding, encoder-decoder, prefill/decode/KV cache, sampling/temperature/top-k/top-p, RAG/fine-tuning and evaluation | Explain generation sampling separately from image/data sampling; inspect a bounded illustrative workflow | 1111 | voice-generative, voice-token-workflows |

### GPU computing & graphics

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| GPUX-01 — GPU architecture and execution | CPU versus GPU design, SIMD/SIMT, compute units/SMs, lanes/warps/subgroups, issue/latency hiding, occupancy, registers, caches, memory partitions, integrated/discrete paths | Draw data/execution flow; distinguish conceptual diagrams from actual measured hardware | 1111 | gpu-residency-and-latency |
| GPUX-02 — CUDA launches and indexing | CUDA host/device split, runtime/driver APIs, contexts, launch syntax, grid/block/thread indices, 1D/2D/3D domains, boundary handling, build/architecture targets | Compile and test vector/image kernels on uneven dimensions | 1111 | gpu-indexing, cuda-domains-and-build-contract |
| GPUX-03 — CUDA memory and allocation | CUDA global/shared/local/constant/texture memory, registers/spills, allocation/pitch, pinned/pageable, mapped/managed/UVA, migration/coherency and integrated-GPU caveats | Compare allocation/access paths with correctness and transfer accounting | 1111 | cuda-memory-paths-and-pitch |
| GPUX-04 — CUDA access patterns and collectives | CUDA coalescing, shared-memory bank conflicts, tiling, divergence, warp collectives, atomics, memory ordering and block/grid synchronization limits | Validate reduction/scan/stencil kernels against CPU references; inject synchronization faults | 1111 | cuda-access-and-collectives |
| GPUX-05 — CUDA streams, events and graphs | CUDA streams/events, dependencies, default-stream modes, overlap, async copies, memory pools, graph capture/instantiation/replay and host callbacks where supported | Plot the actual timeline and compare end-to-end time with device-event time | 1111 | cuda-stream-dependency-timeline |
| GPUX-06 — CUDA math libraries and throughput | CUDA tensor/matrix operations and precision, cuBLAS/cuDNN/CUB/Thrust roles, custom versus library kernels, occupancy versus useful throughput, roofline | Compare a small custom operation with an appropriate library and explain the result | 1111 | cuda-libraries-and-roofline |
| GPUX-07 — CUDA compilation and profiling | CUDA compilation/PTX/SASS, register/resource reports, CUDA-GDB, Compute Sanitizer modes, Nsight Systems/Compute and profiling perturbation | Repair an out-of-bounds/race example and investigate one measured bottleneck | 1111 | cuda-toolchain-evidence |
| GPUX-08 — OpenCL devices and kernels | OpenCL discovery/capabilities, platforms/devices, contexts, queues, source/IL programs, build logs, kernels/arguments, NDRange and local/global sizes | Build and run a real minimal program; preserve and explain compiler diagnostics | 1111 | opencl-discovery-to-kernel |
| GPUX-09 — OpenCL buffers and sharing | OpenCL address spaces, buffers/images/samplers, transfers/map-unmap, reference counts/lifetimes, alignment, host allocation flags and supported SVM capabilities | Verify memory transitions and reject assumptions that host-pointer flags guarantee zero-copy | 1111 | opencl-memory-ownership |
| GPUX-10 — OpenCL queues and synchronization | OpenCL in-order/out-of-order queues, event wait lists, profiling, flush/finish, barriers, atomics, memory scopes, subgroups and version-dependent features | Construct an explicit dependency graph; compare legal scheduling and measured timing | 1111 | gpu-handoff, opencl-events-and-clock |
| GPUX-11 — OpenCL optimization and portability | OpenCL local-memory tiling, vector operations, image filters/reduction, native-math accuracy, build options, binary caches and cross-device portability | Match a CPU reference and record device-specific support/performance | 1111 | opencl-portable-optimization |
| GPUX-12 — OpenGL state and drawing | OpenGL context/state, core versus legacy concepts, object lifetime, VAO/VBO/EBO, attributes/uniforms, shaders/linking, drawing and coordinate spaces | Render a textured geometry example with a visible transform chain | 1111 | opengl-state-to-pixels |
| GPUX-13 — OpenGL images and framebuffers | OpenGL textures/formats, samplers, filtering/mipmaps, pixel alignment, framebuffer attachments, depth/stencil/blending, sRGB, clipping/culling and offscreen render | Diagnose flipped images, color mistakes, incomplete FBOs and incorrect stride | 1111 | gl-images-and-framebuffers |
| GPUX-14 — OpenGL streaming and compute | OpenGL buffer updates, mapping/PBOs, sync objects, readback stalls, multiple contexts, thread affinity, compute shaders/SSBOs where supported | Compare update/readback paths and locate a stall in a capture | 1111 | gl-streaming-and-compute |
| GPUX-15 — OpenGL ES and mobile GPUs | GLES versions/features, GLSL ES precision/qualifiers, extension queries, mobile/tile-based rendering considerations, texture formats, compute support where available | Port an appropriate example while documenting differences and numerical/image changes | 1111 | gles-mobile-contracts |
| GPUX-16 — EGL and display interoperability | EGL displays/configs/contexts/surfaces, window/pbuffer/surfaceless capability, EGLImage, fence sync, DMA-BUF import attributes/modifiers and supported interop | Explain handle ownership and synchronize a documented camera-to-render path | 1111 | egl-images-and-ownership |
| GPUX-17 — Vulkan devices and commands | Vulkan instance/devices, queues/families, extensions/features, validation layers, object lifetime, command pools/buffers and submission | Build a minimal verified compute or draw application with clean validation output | 1111 | vulkan-device-and-command-contract |
| GPUX-18 — Vulkan memory and images | Vulkan memory heaps/types, host-visible/coherent/device-local, buffers/images, requirements, binding/suballocation, staging, mapping, flush/invalidate, tiling and layouts | Move known data across a declared path and validate host/device visibility | 1111 | vulkan-memory-and-image-contract |
| GPUX-19 — Vulkan shaders and pipelines | Vulkan shader/SPIR-V workflow, descriptor sets/layouts, push constants, specialization constants, graphics/compute pipelines, render passes/dynamic rendering where supported | Bind resources correctly and debug a deliberate descriptor/format mismatch | 1111 | vulkan-shaders-and-bindings |
| GPUX-20 — Vulkan synchronization | Vulkan execution versus memory dependencies, stages/access masks, barriers, image transitions, events, binary/timeline semaphores, fences and queue-family ownership | Repair a compute-write-to-read dependency; validation plus output correctness are both required | 1111 | vulkan-dependencies-and-visibility |
| GPUX-21 — Vulkan presentation and timing | Vulkan swapchain/acquire/present, frames in flight, resize/recreation, offscreen processing, compute-to-render and timestamp queries | Handle resizing and multiple frames without premature resource reuse | 1111 | vulkan-frames-and-presentation |
| GPUX-22 — Vulkan performance and portability | Vulkan pipeline caches, allocation/descriptor strategy, command reuse, synchronization tuning, portability and feature negotiation | Profile a concrete workload; do not equate explicit control with automatic speedup | 1111 | vulkan-performance-and-portability |
| GPUX-23 — Cross-API memory and completion | Cross-API external memory/semaphores, DMA-BUF/EGL/CUDA/OpenCL/graphics interoperability, format/modifier agreement, ownership and completion | Produce a per-boundary compatibility matrix and copy/synchronization evidence | 1111 | cross-api-memory-and-fences |
| GPUX-24 — HPC scaling and efficiency | HPC arithmetic intensity, Amdahl/Gustafson, roofline, cache/NUMA, vectorization, batching, multi-GPU/distributed context and power efficiency | Report a benchmark with measurement boundaries, accuracy and hardware/software configuration | 1111 | hpc-scaling-and-efficiency |

### Embedded boards

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| BOARD-01 — Jetson hardware and bring-up | AGX Orin CPU/GPU/DLA/ISP/memory, carrier, boot, power, storage and documented capabilities | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | orin-platform-contract |
| BOARD-02 — Jetson camera and inference | JetPack/BSP compatibility, V4L2/Argus paths, DMA-BUF/EGL/CUDA, TensorRT, profiling and thermal validation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | orin-camera-to-inference |
| BOARD-03 — Qualcomm identity and architecture | Confirm exact IQ-9075 EVK/SoC/carrier identity, CPU/GPU/DSP/NPU/ISP roles, BSP and documentation access | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | iq9075-identity-and-engines |
| BOARD-04 — Qualcomm deployment workflow | Supported camera/runtime/QAIRT-QNN paths, formats, operator support, tools, build and target evidence | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | qualcomm-inference-contract |
| BOARD-05 — Renesas R-Car V4H architecture | CPU/accelerators/ISP/memory, board/carrier, BSP/toolchain, supported camera and documented interfaces | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | v4h-hardware-responsibilities |
| BOARD-06 — Renesas deployment workflow | Supported DNN runtime/compiler, graph conversion, preprocessing, profiling, recovery and target evidence | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | v4h-graph-to-target |

### ROS & simulation

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| ROS-01 — Nodes and communication | ROS 1 context, ROS 2 nodes/discovery, topics/services/actions, parameters and launch | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | ros-communication-contracts |
| ROS-02 — Frames and robot description | TF2, timestamps, coordinate conventions, URDF, sensor messages and calibration | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | ros-frames-and-time |
| ROS-03 — Execution and QoS | Executors, callback groups, lifecycle, composition, DDS QoS and qualified zero-copy claims | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | ros-qos-and-execution |
| ROS-04 — Observe, record and replay | RViz, rosbag/MCAP, C++ integration, logging, tracing, replay and reproducible testing | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | ros-record-replay-evidence |
| SIM-01 — Simulation foundations | Ground truth, models, synchronization, determinism, replay, domain randomization and sim-to-real gaps | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | simulation-truth-and-step |
| SIM-02 — Robot and driving simulators | Gazebo, CARLA, scenarios, virtual sensors, ROS integration and metric evaluation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | gazebo-carla-frame-contract |
| SIM-03 — NVIDIA and vehicle simulation | Isaac Sim/ROS/Lab roles, requirements, workflows; MATLAB/Simulink/CarSim context and licensed boundaries | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | isaac-and-vehicle-workflows |

### Networks & protocols

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| NET-01 — Network layers and encapsulation | Layering/encapsulation, frames/packets/segments, MAC versus IP, MTU, throughput/goodput/latency/jitter/loss, bandwidth-delay product and queues | Follow one payload through headers and estimate end-to-end timing | 1111 | net-wire-budget |
| NET-02 — Ethernet switching and IP routing | Ethernet PHY/MAC, switching, broadcast/multicast, VLANs, ARP/neighbor discovery, IPv4/IPv6, CIDR/subnets, routing, NAT, DHCP and DNS | Diagnose a controlled connectivity failure using addresses, routes and captures | 1111 | net-next-hop |
| NET-03 — TCP streams and UDP datagrams | UDP datagrams versus TCP byte streams, handshake/close, sequence/acknowledgment, retransmission, flow/congestion control, socket buffering, framing and partial I/O | Implement a small client/server pair that handles split/coalesced reads and disconnects | 1111 | net-stream-framing |
| NET-04 — Sockets and nonblocking I/O | Socket lifecycle/options, nonblocking connect/I/O, poll/epoll, timeouts/retries, endian conversion, serialization, checksums, CRC and protocol versioning | Test malformed/truncated messages, bounded buffers and orderly resource cleanup | 1111 | net-socket-record |
| NET-05 — HTTP, WebSocket and MQTT | HTTP/REST, TLS/certificates concepts, WebSockets, MQTT QoS/retained/session behavior, pub-sub versus request-response and reconnect policies | Stream synthetic telemetry with duplicates/drop/reconnect and declared delivery semantics | 1111 | net-telemetry-events |
| NET-06 — Video with RTP, RTCP and RTSP | RTP/RTCP/RTSP, codec payloads, packetization, timestamps, jitter buffers, buffering versus latency and network-video synchronization | Correlate capture timestamps, packet timing and decoded frame age | 1111 | net-video-playout |
| NET-07 — UART, SPI and I²C | UART framing/baud/parity/voltage, SPI modes/chip select, I2C addressing/pull-ups/ACK/clock stretching, GPIO/interrupts and logic levels | Decode a trace and diagnose framing, clock or missing-ACK failures | 1111 | net-serial-traces |
| NET-08 — CAN, CAN FD and LIN | CAN/CAN FD identifiers/arbitration, bit timing, stuffing, ACK/error frames, bus states/termination, acceptance filters, signals/DBC concepts and LIN context | Parse/replay a known trace; calculate an explicitly assumed load budget | 1111 | net-can-filter |
| NET-09 — UDS diagnostics and ISO-TP | UDS sessions/services, DTCs, positive/negative responses, timing, addressing, ISO-TP segmentation/flow control, DoIP and OBD context | Exercise a simulated diagnostic state machine including timeout and negative-response handling | 1111 | net-uds-reply |
| NET-10 — Automotive Ethernet and service discovery | Automotive Ethernet, SOME/IP/service discovery, DDS discovery/QoS, ROS 2 transport relationship, PTP clock synchronization and TSN concepts | Separate clock alignment, delivery reliability and application freshness in a design exercise | 1111 | net-service-age |
| NET-11 — Camera data and control over MIPI | MIPI CSI-2 packet/virtual-channel/lane concepts, D-PHY/C-PHY awareness, I2C/CCI control, GMSL/FPD-Link SerDes and trigger/frame synchronization | Diagnose missing frames using sensor, link and receiver evidence | 1111 | net-csi-counters |
| NET-12 — USB, PCIe and I²S | USB enumeration/endpoints/transfer types/UVC, PCIe lanes/link/enumeration/BAR/DMA/MSI concepts, I2S/audio basics, Wi-Fi/BLE roles | Explain how the selected peripheral becomes usable by an application and which layer failed | 1111 | net-io-boundary |
| NET-13 — Clock alignment and capture timestamps | Time domains, hardware/software timestamps, clock offset/drift, transport delay, buffering, packet/frame sequence and freshness | Align two streams and show why arrival order alone does not establish capture synchronization | 1111 | net-clock-pairs |
| NET-14 — Capturing and diagnosing network traffic | Wireshark/tshark, tcpdump, ip/ss/ethtool, ping/traceroute concepts, iperf, controlled loss/delay, SocketCAN/can-utils and protocol decoders | Choose the shortest diagnostic sequence that distinguishes two plausible causes | 1111 | net-trace-diagnosis |

### Video & GStreamer

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| GST-01 — GStreamer object model, elements/bins/pipelines, pads | GStreamer object model, elements/bins/pipelines, pads, links, static/request/sometimes pads, plugins, properties, signals and reference ownership | Construct a pipeline and trace every owned/reference-counted object | 1111 | gst-objects-pads-and-ownership |
| GST-02 — Caps, features, negotiation versus allocation | Caps, features, negotiation versus allocation, capsfilters, transforms, dynamic pads, format/range/framerate/resolution mismatch and renegotiation | Diagnose “not negotiated” with actual negotiated caps and a minimal reproduction | 1111 | gst-caps-and-negotiation |
| GST-03 — Pipeline states and preroll | NULL/READY/PAUSED/PLAYING, preroll, live sources, bus/messages/errors/EOS, state transitions and main-loop integration | Implement start/pause/resume/error/EOS/stop correctly in a C/C++ application | 1111 | gst-states-bus-and-shutdown |
| GST-04 — Buffers, samples and memory ownership | GstBuffer/GstMemory/GstSample/GstMeta, mapping, writability, refcounts, allocators, buffer pools and allocation queries | Trace allocation/copy/ownership; account for buffer reuse and CPU mappings | 1111 | gst-buffers-memory-and-pools |
| GST-05 — Clocks, timestamps and synchronization | PTS/DTS/duration, clocks/base time/running time/segments, synchronization, latency queries, QoS, jitter and timestamp provenance | Explain a late frame and distinguish capture, pipeline and display timing | 1111 | gst-clocks-segments-and-latency |
| GST-06 — queue/multiqueue/tee, streaming threads, blocking | queue/multiqueue/tee, streaming threads, blocking, leaky/drop behavior, backpressure, pad probes, dynamic pipeline changes and shutdown | Slow one branch and observe effects; repair an accumulating-latency or deadlock case | 1111 | gst-queues-backpressure-and-probes |
| GST-07 — appsrc/appsink, callbacks/pull modes, timestamps | appsrc/appsink, callbacks/pull modes, timestamps, caps, blocking/queue limits and C++/OpenCV ownership integration | Pass images both ways with bounded latency and correct lifetime | 1111 | gst-appsrc-appsink-cpp-bridge |
| GST-08 — Hardware codecs and shared video buffers | Hardware codecs/plugins, DMA-BUF/capability-specific memory, GPU/ISP transforms, zero-copy evidence, pitch/planes and supported display/inference interoperability | Identify copies and sync boundaries rather than inferring zero-copy from a pipeline string | 1111 | gst-hardware-memory-paths |
| GST-09 — Codecs, keyframes and containers | Video encode/decode/parser/container roles, intra/inter frames, GOP/keyframes, latency/buffering, RTP/RTCP/RTSP and jitter buffers | Compare local/replayed network video with deliberate packet delay/loss | 1111 | gst-codecs-rtp-and-jitter |
| GST-10 — gst-inspect, gst-launch, GST_DEBUG categories | gst-inspect, gst-launch, GST_DEBUG categories, DOT graphs, tracers, latency/leak analysis, minimal custom transform plugin and packaging | Repair a negotiation/lifetime/timing fault; explain when a plugin is preferable to application callbacks | 1111 | gst-debugging-and-custom-transform |

### Testing & validation

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| VFY-01 — Requirements, acceptance criteria, traceability | Requirements, acceptance criteria, traceability, verification versus validation, independent V&V, assumptions and test oracles | Map one system requirement through design, test, result and unresolved limits | 1111 | vfy-requirements-and-oracles |
| VFY-02 — From unit tests to system tests | Unit/component/integration/system/end-to-end; host versus target; mocks/stubs/fakes; deterministic fixtures | Test a camera/model boundary with both a fake and an available real implementation | 1111 | vfy-levels-and-test-doubles |
| VFY-03 — Equivalence partitions, boundaries, negative cases | Equivalence partitions, boundaries, negative cases, state transitions, decision tables, combinatorial and property/metamorphic tests | Explain why a chosen case can reveal a specific class of defect | 1111 | vfy-test-design |
| VFY-04 — Static analysis, compiler warnings, coding rules | Static analysis, compiler warnings, coding rules, runtime sanitizers, leak/race/use-after-free/overflow diagnostics | Diagnose representative defects while documenting false-positive/coverage limitations | 1111 | vfy-static-and-runtime-tools |
| VFY-05 — Coverage and mutation testing | Statement/branch/condition/MC/DC, mutation testing, coverage exclusions and unreachable code | Demonstrate that high coverage can coexist with a wrong assertion or missing requirement | 1111 | vfy-coverage-and-mutation |
| VFY-06 — Fuzzing, malformed inputs, protocol parser robustness | Fuzzing, malformed inputs, protocol parser robustness, bounded resources and recovery | Minimize one failing input and add a focused regression | 1111 | vfy-fuzzing-and-recovery |
| VFY-07 — Testing numerical operators and gradients | Math/operator testing: shapes/dtypes/strides, padding/borders, gradients, tolerances, overflow/underflow/NaNs | Compare against independent small references; handle nondifferentiability and floating-point uncertainty explicitly | 1111 | vfy-operator-numerics |
| VFY-08 — Testing activations, losses and optimizers | Activation/loss/optimizer tests: values/derivatives, update state, zero gradients, accumulation, parameter freezing and resume | Hand-calculated cases plus framework comparison with the declared configuration | 1111 | vfy-loss-and-optimizer-state |
| VFY-09 — Diagnosing a training run | Network tests: one-batch overfit, label shuffle sanity check, gradient/activation inspection, train/eval and checkpoint round-trip | Identify a broken training pipeline before spending a large training budget | 1111 | vfy-training-sanity |
| VFY-10 — Dataset splits and model evaluation | Dataset/model evaluation: leakage/annotation audits, class/condition slices, threshold sweeps, calibration, robustness/OOD and confidence intervals | Retain split identities, metric definition and uncertainty rather than one headline accuracy | 1111 | vfy-drive-splits |
| VFY-11 — Checking inference backends against a reference | Export/quantization/backend parity, unsupported-operator fallback, intermediate activations, preprocessing/postprocessing and dynamic shapes | Localize the first mismatch and compare task-level accuracy as well as tensor error | 1111 | vfy-backend-parity |
| VFY-12 — GPU/graphics: indexing, synchronization, races | GPU/graphics: indexing, synchronization, races, precision, resource lifetime, barriers/layouts, image comparisons and validation layers | Require correct output plus available diagnostic checks; a clean tool report alone is insufficient | 1111 | vfy-gpu-oracles |
| VFY-13 — Camera and media integrity | Camera/media: sequence/timestamp continuity, colors/stride/planes, synchronization, black/corrupt frames, disconnect/reconnect and EOS | Reproduce the fault with traceable input and verify recovery/shutdown | 1111 | vfy-camera-recovery |
| VFY-14 — Measuring latency and throughput | Timing/performance: warm-up, device versus wall time, p50/p95/p99, throughput/frame age, jitter, allocations/copies, CPU/GPU load | Preserve workload/configuration and compare distributions, not a single fastest measurement | 1111 | vfy-frame-age |
| VFY-15 — Stress, soak and resource limits | Stress/load/soak/thermal/power, resource exhaustion, storage/network delays, clock variation and repeated start/stop | Observe bounded memory, latency, recovery and degradation under the declared scenario | 1111 | vfy-bounded-stress |
| VFY-16 — Simulation, fault injection and replay | MIL/SIL/PIL/HIL/VIL, fault injection, replay, scenario coverage, simulated versus measured signals | State exactly which component is real and which requirement the setup can support | 1111 | vfy-replay-boundaries |
| VFY-17 — Safety analysis and diagnostic coverage | Functional safety/SOTIF/process context, FMEA/FTA, diagnostic coverage concepts, tool qualification and independent review | Explain educational evidence versus a product's actual safety/certification process | 1111 | vfy-safety-evidence |
| VFY-18 — Statistical reasoning: repeated trials, variability, uncertainty | Statistical reasoning: repeated trials, variability, uncertainty, bootstrapping where appropriate, hypothesis-test assumptions and multiple-comparison caution | Avoid claiming a gain from noise or data leakage; report assumptions and effect size | 1111 | vfy-paired-statistics |
| VFY-19 — Testing an interactive learning lab | Website/lab correctness: navigation, keyboard/zoom/theme, offline assets, storage failures, Stop/Reset, stale run output and source integrity | Confirm the lesson interface and numerical/code outputs remain usable and truthful | 1111 | vfy-workbench-truth |

### Tools, Python & data

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| DEV-01 — Measuring voltage, current and temperature | Digital multimeter, bench power supply, current/power analyzer and thermal measurement | Choose a measurement, understand units/bandwidth/limitations and distinguish power problems from software symptoms | 1111 | measure-power-before-blame |
| DEV-02 — Oscilloscope, logic analyzer and protocol decoding | Oscilloscope, logic analyzer and protocol decoding | Select relevant timing/trigger/sample settings; interpret reset, clock, UART/I2C/SPI or synchronization traces | 1111 | sample-trigger-decode |
| DEV-03 — UART console, USB serial, JTAG/SWD probe | UART console, USB serial, JTAG/SWD probe, OpenOCD/vendor debugger, flash/recovery tools | Distinguish console, debug and programming paths; explain recovery before changing a target | 1111 | console-debug-recovery |
| DEV-04 — Camera test charts, controlled illumination, calibration rigs | Camera test charts, controlled illumination, calibration rigs, capture/SerDes/interface tools | Build a repeatable optical/acquisition experiment and document fixtures/calibration | 1111 | repeatable-camera-bench |
| DEV-05 — Host and target development machines | Host Mac, Linux workstation/VM, embedded development board and remote target | Know where portable code, Linux APIs, GPU kernels, cross compilation and target measurement can actually run | 1111 | choose-the-execution-host |
| DEV-06 — NVIDIA GPU workstation, edge GPU/NPU board and simulator machine | NVIDIA GPU workstation, edge GPU/NPU board and simulator machine | Separate host compute, deployment target and simulator requirements; record the hardware/software capability matrix | 1111 | compute-target-capability-matrix |
| DEV-07 — Simulation benches and sensor replay | SIL/HIL/PIL benches, signal injection/DAQ and sensor replay rigs | Identify what is simulated, what is real, where timestamps originate and which requirements the setup can test | 1111 | sil-pil-hil-boundaries |
| DEV-08 — Robot/vehicle test setups and simulation environments | Robot/vehicle test setups and simulation environments | Link coordinate frames, sensors, actuators, control loops, recording and evaluation without implying a toy simulation validates a real vehicle | 1111 | robot-bench-observation-contract |
| TOOL-01 — Compilers, build systems and cross-toolchains | GCC/Clang, CMake/Ninja/Make, cross-toolchains/sysroots, pkg-config, Git and CI | Configure/build/test/package a small host/target project; diagnose compile/link/ABI/dependency failures | 1111 | build-targets-and-artifacts |
| TOOL-02 — Debugging executables and core dumps | GDB/LLDB, core dumps, addr2line/nm/readelf/objdump, sanitizers, cppcheck/clang-tidy and Valgrind where supported | Move from symptom to minimal reproducer, diagnostic evidence, fix and regression test | 1111 | debug-with-evidence |
| TOOL-03 — Profiling Linux workloads | perf/ftrace/LTTng/eBPF context, scheduler/I/O/memory tools and flame graphs | Measure a real bottleneck and explain sampling/instrumentation limitations | 1111 | profile-the-bottleneck |
| TOOL-04 — Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer | Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer, RenderDoc and Vulkan validation layers where supported | Inspect CPU/GPU overlap, shaders/resources, incorrect synchronization and kernel correctness | 1111 | gpu-tools-by-question |
| TOOL-05 — Inspecting camera and video pipelines | v4l2-ctl/media-ctl/v4l2-compliance, GStreamer inspection/debug/tracers, FFmpeg/ffprobe and OpenCV | Inspect a camera/video pipeline at format, allocation, timing, codec and image levels | 1111 | camera-video-toolchain |
| TOOL-06 — PyTorch, NumPy, ONNX tools | PyTorch, NumPy, ONNX tools, graph viewers such as Netron, model evaluators and experiment tracking | Inspect tensors/graphs, compare checkpoints, reproduce training and isolate conversion errors | 1111 | inspect-models-before-deploying |
| TOOL-07 — TensorRT and supported NVIDIA SDK tools | TensorRT and supported NVIDIA SDK tools; QAIRT/QNN tools; Renesas DNN/RoX tools | Convert, deploy, profile and validate a model with the exact SDK/BSP support recorded | 1111 | vendor-inference-evidence-chain |
| TOOL-08 — Capturing Ethernet and CAN traffic | Wireshark/tshark/tcpdump, SocketCAN/can-utils, CANoe/CANalyzer and related licensed tools where available | Decode traffic, reproduce a network/bus fault and distinguish protocol from application errors | 1111 | protocol-tools-by-layer |
| TOOL-09 — GoogleTest/Catch2/CTest, pytest, coverage tools | GoogleTest/Catch2/CTest, pytest, coverage tools, fuzz/property tools, VectorCAST, static-analysis/safety tools | Connect a requirement to an executable test, result, coverage and limitation | 1111 | requirements-to-test-evidence |
| TOOL-10 — ROS 2 and vehicle simulation tools | ROS 2 CLI/launch/TF/RViz/bags, Gazebo, CARLA, Isaac Sim/ROS/Lab, MATLAB/Simulink/CarSim where applicable | Build one bounded reproducible scenario and explain what each tool owns | 1111 | simulation-tools-one-scenario |
| TOOL-11 — Reproducible environments and artifacts | Docker/containers, package/environment management, artifact/dataset tracking, local object-storage exercises and basic cloud tooling | Reproduce an environment and move versioned artifacts without embedding secrets in the website | 1111 | reproducible-environment-artifacts |
| TOOL-12 — Vendor board provisioning, BSP/kernel build, tracing/profiling | Vendor board provisioning, BSP/kernel build, tracing/profiling, firmware update and recovery tools | Follow the documented board version, preserve recovery options and collect diagnostic evidence | 1111 | board-update-recovery-evidence |
| DATA-01 — Dataset and artifact handling | Record/replay formats, metadata, checksums, versions, compression and reproducibility | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | datasets-you-can-replay |
| DATA-02 — Small cloud workflows | Object storage, upload retries, authentication, permissions, costs, retention and local substitutes | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | local-object-store-contract |
| DATA-03 — Service and delivery basics | REST, telemetry, containers, CI, deployment observability and secrets separation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | services-observable-by-contract |
| PY-01 — Python for engineering | Types, iteration, functions, exceptions, files, environments, typing and small reliable scripts | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | python-contracts-not-glue |
| PY-02 — Numerical data work | NumPy shapes/strides, broadcasting, dtype, vectorization, OpenCV and fixture generation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | numpy-layout-before-speed |
| PY-03 — Automation and testing | Subprocesses, argparse, logs, pytest, artifacts, performance boundaries and C++ integration | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | bounded-python-automation |

### System design

| ID / title | Required scope / subtopics | Verification goal | Gates | Current lessons |
|---|---|---|---|---|
| ARCH-01 — Pipeline budgets and ownership | Control/data planes, frame IDs, bounded queues, backpressure, cancellation and latency/memory/power budgets | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | pipeline, pipeline-contracts-and-budgets |
| ARCH-02 — Component and API design | RAII, state/strategy/adapter/factory/observer patterns, dependency injection and testable interfaces | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | components-with-testable-contracts |
| ARCH-03 — Concurrency and service boundaries | Threads/event loops/processes, IPC, shared memory, configuration and failure isolation | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | concurrency-and-service-contracts |
| ARCH-04 — Reliability and observability | Metrics/traces/logs, watchdogs, degradation, startup/shutdown, recovery and production case studies | Explain the complete scope; supply a worked example, a failure case, revision checks and evidence appropriate to the execution environment. | 1111 | reliability-and-observable-recovery |

## Appendix B — all published lessons and executable cases

### C++ & algorithms

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| ownership — A frame has one owner. | CPP-10 | examples/frame_ownership.cpp | Visual lab | None | 5 |
| lifetime — A name, a place, a lifetime. | CPP-04 | examples/scope_lifetime.cpp | scope_lifetime.cpp, static_duration.cpp | ownership | 3 |
| dispatch — Which function actually runs? | CPP-12 | examples/virtual_dispatch.cpp | virtual_dispatch.cpp, hidden_overload.cpp, virtual_defaults.cpp | lifetime | 3 |
| construction — Watch an object take shape. | CPP-13 | examples/construction_dispatch.cpp | construction_dispatch.cpp, abstract_interface.cpp | dispatch | 3 |
| buffer-layout — A pointer is not an image. | CPP-05 | examples/buffer_layout.cpp | Visual lab | ownership, lifetime | 5 |
| value-categories — Classify the expression first. | CPP-06 | examples/value_categories.cpp | value_categories.cpp, sequencing_defined.cpp, argument_order.cpp | lifetime, buffer-layout | 5 |
| copy-move — A cast offers. An operation transfers. | CPP-09 | examples/copy_move_trace.cpp | copy_move_trace.cpp, elision_required.cpp, move_if_noexcept.cpp | value-categories, ownership | 7 |
| ownership-handles — A pointer is not a lifetime guarantee. | CPP-10 | examples/ownership_handles.cpp | ownership_handles.cpp, frame_pool.cpp | ownership, copy-move | 5 |
| member-construction — Members exist before the constructor body. | CPP-08 | examples/member_construction.cpp | member_construction.cpp, image_invariant.cpp | lifetime, ownership-handles | 7 |
| function-choices — Which function wins—and what does the callback keep? | CPP-07 | examples/function_choices.cpp | function_choices.cpp | value-categories, ownership-handles | 7 |
| vector-lifetime — Storage is not a live element | CPP-18 | examples/vector_lifetime.cpp | vector_lifetime.cpp | ownership-handles | 7 |
| search-boundary — Search for a boundary, not a lucky match | DSA-01 | examples/search_boundary.cpp | search_boundary.cpp, equal_range_count.cpp | vector-lifetime | 7 |
| timestamp-window — A window moves; its work does not restart | DSA-01 | examples/window_counts.cpp | window_counts.cpp | search-boundary | 4 |
| bounded-ring — A queue needs an overload policy | DSA-02 | examples/bounded_ring.cpp | bounded_ring.cpp | vector-lifetime | 6 |
| detection-reduce — One winner per ID needs a tie policy | DSA-01 | examples/detection_reduce.cpp | detection_reduce.cpp | vector-lifetime | 4 |
| top-k-selection — Keep the strongest candidates with a small heap | DSA-02 | examples/top_k.cpp | top_k.cpp | vector-lifetime | 4 |
| template-forward — Deduce the type before forwarding | CPP-16 | examples/template_forward.cpp | template_forward.cpp, template_contracts.cpp | value-categories | 6 |
| optional-view — Missing data and borrowed data are different | CPP-20 | examples/optional_view.cpp | optional_view.cpp | vector-lifetime | 6 |
| merge-intervals — Merge ranges with one explicit boundary rule | DSA-02 | examples/merge_intervals.cpp | merge_intervals.cpp, timestamp_matching.cpp | vector-lifetime | 4 |
| bfs-distances — Explore a graph one distance layer at a time | DSA-03 | examples/bfs_distances.cpp | bfs_distances.cpp | vector-lifetime | 6 |
| dp-paths — Remember a subproblem instead of solving it again | DSA-04 | examples/dp_paths.cpp | dp_paths.cpp | bfs-distances | 6 |
| dependency-order — A runnable stage has no unfinished prerequisites | DSA-03 | examples/dependency_order.cpp | dependency_order.cpp | bfs-distances | 4 |
| sensor-bits — Decode bits without guessing signedness | CPP-02 | examples/sensor_bits.cpp | sensor_bits.cpp | value-categories | 6 |
| initialization-types — Initialization syntax can select a different operation | CPP-03 | examples/initialization_types.cpp | initialization_types.cpp | value-categories | 6 |
| constexpr-traits — Compile-time capability is not a runtime promise | CPP-17 | examples/constexpr_traits.cpp | constexpr_traits.cpp | value-categories | 6 |
| iterator-erase — Logical removal is not container erasure | CPP-19 | examples/iterator_erase.cpp | iterator_erase.cpp, library_contracts.cpp | vector-lifetime | 6 |
| strategy-pipeline — Separate the decision from its replaceable mechanism | CPP-28 | examples/strategy_pipeline.cpp | strategy_pipeline.cpp | vector-lifetime | 6 |
| layout-compare — Choose data layout for the fields you actually read | CPP-29 | examples/layout_compare.cpp | layout_compare.cpp | vector-lifetime | 6 |
| validate-commit — Prepare a valid replacement before committing | CPP-15 | examples/validate_commit.cpp | validate_commit.cpp | member-construction | 6 |
| aligned-lifetime — Allocated bytes are not automatically a live object | CPP-11 | examples/aligned_lifetime.cpp | aligned_lifetime.cpp | member-construction | 6 |
| build-boundary — Compilation checks a unit; linking joins definitions | CPP-01 | examples/build_boundary.cpp | build_boundary.cpp | member-construction | 6 |
| queue-shutdown — Wake for a condition, then drain before shutdown | CPP-21 | examples/queue_shutdown_model.cpp | queue_shutdown_model.cpp | ownership-handles | 6 |
| atomic-publication — An atomic flag must publish the payload | CPP-22 | examples/publication_model.cpp | publication_model.cpp | ownership-handles | 6 |
| async-ownership — A result handle is not a cancellation protocol | CPP-24 | examples/async_owner_model.cpp | async_owner_model.cpp | ownership-handles | 6 |
| multiple-inheritance — One complete object can expose several base interfaces | CPP-14 | examples/multiple_inheritance.cpp | multiple_inheritance.cpp | construction | 6 |
| review-regression — Turn a plausible image bug into a small regression | CPP-30 | examples/review_regression.cpp | review_regression.cpp | buffer-layout | 6 |
| c-linkage — A shared symbol name is only one part of an ABI | CPP-25 | examples/c_linkage.cpp | c_linkage.cpp | build-boundary | 5 |
| build-targets — Build a dependency graph instead of a pile of flags | CPP-27 | examples/build_target_model.cpp | build_target_model.cpp | build-boundary | 5 |
| optimizer-contract — Optimization preserves behavior, not your preferred instruction sequence | CPP-26 | examples/optimizer_contract.cpp | optimizer_contract.cpp | build-boundary | 5 |
| contention-reclamation — Race freedom, scalability and lifetime safety are different tests | CPP-23 | examples/contention_model.cpp | contention_model.cpp | build-boundary | 5 |

### Linux & architecture

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| bits-gates-and-datapaths — The same bits can describe different values. | SYSX-01 | examples/bits_gates_and_datapaths.cpp | bits_gates_and_datapaths.cpp | None | 4 |
| instructions-and-pipeline-hazards — An instruction set does not specify execution speed. | SYSX-02 | examples/instructions_and_pipeline_hazards.cpp | instructions_and_pipeline_hazards.cpp | bits-gates-and-datapaths | 4 |
| cache-lines-and-access-patterns — Nearby data and conflicting addresses stress caches differently. | SYSX-03 | examples/cache_lines_and_access_patterns.cpp | cache_lines_and_access_patterns.cpp | instructions-and-pipeline-hazards | 4 |
| addresses-translation-and-dma — A pointer is an address in one particular space. | SYSX-04 | examples/addresses_translation_and_dma.cpp | addresses_translation_and_dma.cpp | cache-lines-and-access-patterns | 4 |
| arm-abi-and-ordering — AArch64 registers obey an interface contract. | SYSX-05 | examples/arm_abi_and_ordering.cpp | arm_abi_and_ordering.cpp | addresses-translation-and-dma | 4 |
| soc-camera-to-accelerator — A SoC is a team of engines sharing constraints. | SYSX-06 | examples/soc_camera_to_accelerator.cpp | soc_camera_to_accelerator.cpp | arm-abi-and-ordering | 4 |
| tasks-scheduling-and-inversion — Runnable does not mean running now. | SYSX-07 | examples/tasks_scheduling_and_inversion.cpp | tasks_scheduling_and_inversion.cpp | instructions-and-pipeline-hazards | 4 |
| process-memory-and-open-files — A copied descriptor can still share an offset. | SYSX-08 | examples/process_memory_and_open_files.cpp | process_memory_and_open_files.cpp | addresses-translation-and-dma | 4 |
| syscalls-readiness-and-partial-io — Readiness is permission to try, not a completed message. | SYSX-09 | examples/syscalls_readiness_and_partial_io.cpp | syscalls_readiness_and_partial_io.cpp | process-memory-and-open-files | 4 |
| ipc-messages-and-shared-buffers — Choose IPC by its contract, not its name. | SYSX-10 | examples/ipc_messages_and_shared_buffers.cpp | ipc_messages_and_shared_buffers.cpp | syscalls-readiness-and-partial-io | 4 |
| diagnostics-script-contracts — A useful diagnostics script preserves failures and filenames. | SYSX-11 | examples/diagnostics_script_contracts.cpp | diagnostics_script_contracts.cpp | syscalls-readiness-and-partial-io | 4 |
| shell-words-and-expansion — Quote values so they remain the arguments you intended. | SHELL-01 | examples/shell_words_and_expansion.cpp | shell_words_and_expansion.cpp | None | 4 |
| pipelines-redirection-and-jobs — Redirection order changes where output goes. | SHELL-02 | examples/pipelines_redirection_and_jobs.cpp | pipelines_redirection_and_jobs.cpp | shell-words-and-expansion | 4 |
| scripts-with-cleanup-and-bounds — A robust script makes its failure path predictable. | SHELL-03 | examples/scripts_with_cleanup_and_bounds.cpp | scripts_with_cleanup_and_bounds.cpp | pipelines-redirection-and-jobs | 4 |
| boot-to-userspace — Follow a boot across responsibility boundaries. | SYSX-12 | examples/boot_to_userspace.cpp | boot_to_userspace.cpp | soc-camera-to-accelerator | 4 |
| reproducible-image-contracts — An image is the result of declared inputs. | SYSX-13 | examples/reproducible_image_contracts.cpp | reproducible_image_contracts.cpp | boot-to-userspace | 4 |
| driver-lifetime-and-uapi — A driver interface must survive errors and open handles. | SYSX-14 | examples/driver_lifetime_and_uapi.cpp | driver_lifetime_and_uapi.cpp | process-memory-and-open-files | 4 |
| kernel-context-and-teardown — Stop new work before waiting for old work. | SYSX-15 | examples/kernel_context_and_teardown.cpp | kernel_context_and_teardown.cpp | tasks-scheduling-and-inversion | 4 |
| dma-sharing-and-completion — A shared buffer needs an ownership and completion contract. | SYSX-16 | examples/dma_sharing_and_completion.cpp | dma_sharing_and_completion.cpp | addresses-translation-and-dma | 4 |
| v4l2-buffer-lifecycle — A frame is pixels plus layout, time and a lease. | SYSX-17 | examples/v4l2_buffer_lifecycle.cpp | v4l2_buffer_lifecycle.cpp | dma-sharing-and-completion | 4 |
| linux-evidence-and-diagnostics — Choose the tool from the question you need answered. | SYSX-18 | examples/linux_evidence_and_diagnostics.cpp | linux_evidence_and_diagnostics.cpp | v4l2-buffer-lifecycle | 4 |

### Engineering mathematics

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| vectors-and-frames — A vector needs a basis before its numbers mean anything. | MATH-01 | examples/vectors_and_frames.cpp | vectors_and_frames.cpp | None | 4 |
| matrices-and-poses — The order of transformations changes the physical result. | MATH-02 | examples/matrices_and_poses.cpp | matrices_and_poses.cpp | vectors-and-frames | 4 |
| derivatives-and-solvers — A derivative predicts a local change; an optimizer chooses a step. | MATH-03 | examples/derivatives_and_solvers.cpp | derivatives_and_solvers.cpp | matrices-and-poses | 4 |
| probability-and-estimation — Confidence needs a model, a base rate and an uncertainty budget. | MATH-04 | examples/probability_and_estimation.cpp | probability_and_estimation.cpp | derivatives-and-solvers | 4 |
| sampling-and-numerics — Sampling can hide information; arithmetic can hide error. | MATH-05 | examples/sampling_and_numerics.cpp | sampling_and_numerics.cpp | derivatives-and-solvers | 4 |
| projective-geometry-and-fitting — An image point is a ray until geometry provides depth. | MATH-06 | examples/projective_geometry_and_fitting.cpp | projective_geometry_and_fitting.cpp | matrices-and-poses | 4 |

### Cameras, sensors & ISP

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| camera — Focal length changes your view. | SEN-04 | examples/camera_fov.cpp | Visual lab | None | 3 |
| pixel-formats — The bytes need a contract. | ISP-04 | examples/pixel_formats.cpp | Visual lab | buffer-layout, gpu-handoff | 5 |
| measurements-and-datasheets — A sensor reports a measurement, not unquestionable truth. | SEN-01 | examples/measurements_and_datasheets.cpp | measurements_and_datasheets.cpp | probability-and-estimation | 4 |
| conversion-and-sensor-clocks — The ADC digitizes a conditioned signal at a particular instant. | SEN-02 | examples/conversion_and_sensor_clocks.cpp | conversion_and_sensor_clocks.cpp | sampling-and-numerics | 4 |
| photons-shutters-and-spectrum — Exposure collects photons; readout decides when each pixel was seen. | SEN-03 | examples/photons_shutters_and_spectrum.cpp | photons_shutters_and_spectrum.cpp | conversion-and-sensor-clocks | 4 |
| optics-focus-and-calibration — A wide image is useful only when its geometry and detail are trustworthy. | SEN-04 | examples/optics_focus_and_calibration.cpp | optics_focus_and_calibration.cpp | camera | 4 |
| range-return-and-doppler — Range sensors measure different evidence about the same scene. | SEN-05 | examples/range_return_and_doppler.cpp | range_return_and_doppler.cpp | projective-geometry-and-fitting | 4 |
| inertial-motion-and-drift — Integrating a small sensor bias can create a large motion error. | SEN-06 | examples/inertial_motion_and_drift.cpp | inertial_motion_and_drift.cpp | fusion-with-uncertainty | 4 |
| supporting-sensors-and-health — Small supporting sensors often explain a large system failure. | SEN-07 | examples/supporting_sensors_and_health.cpp | supporting_sensors_and_health.cpp | measurements-and-datasheets | 4 |
| sensor-links-and-bringup — A visible device address does not prove a working image path. | SEN-08 | examples/sensor_links_and_bringup.cpp | sensor_links_and_bringup.cpp | conversion-and-sensor-clocks | 4 |
| characterize-before-tuning — Measure repeatably before deciding that an image is better. | SEN-09 | examples/characterize_before_tuning.cpp | characterize_before_tuning.cpp | photons-shutters-and-spectrum | 4 |
| sensor-message-contracts — A measurement is usable only when its metadata is consistent. | SEN-10 | examples/sensor_message_contracts.cpp | sensor_message_contracts.cpp | fusion-with-uncertainty | 4 |
| raw-packing-and-corrections — Correct RAW samples before asking them to represent color. | ISP-01 | examples/raw_packing_and_corrections.cpp | raw_packing_and_corrections.cpp | pixel-formats | 4 |
| color-tone-and-hdr — Color values need both a color space and a transfer function. | ISP-02 | examples/color_tone_and_hdr.cpp | color_tone_and_hdr.cpp | raw-packing-and-corrections | 4 |
| image-quality-and-temporal-tradeoffs — A cleaner-looking image can hide motion or erase useful detail. | ISP-03 | examples/image_quality_and_temporal_tradeoffs.cpp | image_quality_and_temporal_tradeoffs.cpp | color-tone-and-hdr | 4 |

### Computer vision & perception

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| pixel-neighborhoods — A pixel gets meaning from its neighbors. | CV-01 | examples/pixel_neighborhoods.cpp | pixel_neighborhoods.cpp | None | 4 |
| edges-and-regions — An edge and an object are different things. | CV-02 | examples/edges_and_regions.cpp | edges_and_regions.cpp | pixel-neighborhoods | 4 |
| features-and-consensus — A similar patch is only a candidate match. | CV-03 | examples/features_and_consensus.cpp | features_and_consensus.cpp | edges-and-regions | 4 |
| inverse-image-maps — Move the coordinates before sampling the image. | CV-04 | examples/inverse_image_maps.cpp | inverse_image_maps.cpp | pixel-neighborhoods | 4 |
| motion-and-flow — Motion is inferred from changing measurements. | CV-05 | examples/motion_and_flow.cpp | motion_and_flow.cpp | features-and-consensus | 4 |
| stereo-and-depth — A small disparity error can become a large depth error. | CV-06 | examples/stereo_and_depth.cpp | stereo_and_depth.cpp | inverse-image-maps | 4 |
| calibration-and-surround — A seamless picture begins with consistent geometry. | CV-07 | examples/calibration_and_surround.cpp | calibration_and_surround.cpp | inverse-image-maps | 4 |
| clouds-and-registration — A point cloud needs a frame before it needs an algorithm. | CV-08 | examples/clouds_and_registration.cpp | clouds_and_registration.cpp | features-and-consensus | 4 |
| detection-pipeline-contract — A detector is a chain of coordinate and score contracts. | PER-01 | examples/detection_pipeline_contract.cpp | detection_pipeline_contract.cpp | detector-contracts | 4 |
| tracking-and-association — A track is a hypothesis that survives imperfect measurements. | PER-02 | examples/tracking_and_association.cpp | tracking_and_association.cpp | motion-and-flow | 4 |
| fusion-with-uncertainty — Agree on time and space before combining sensors. | PER-03 | examples/fusion_with_uncertainty.cpp | fusion_with_uncertainty.cpp | tracking-and-association | 4 |
| driver-state-over-time — A driver state needs a sequence, not a single confident frame. | PER-04 | examples/driver_state_over_time.cpp | driver_state_over_time.cpp | tracking-and-association | 4 |
| scene-labels-and-space — A scene representation must say what is known and where. | PER-05 | examples/scene_labels_and_space.cpp | scene_labels_and_space.cpp | detection-pipeline-contract | 4 |

### AI & deep learning

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| network — See inside a tiny neural network. | AI-08 | examples/tiny_network.cpp | Visual lab | None | 3 |
| tensor-layout — Shape is not storage. | AI-01 | examples/tensor_layout.cpp | Visual lab | pixel-formats | 6 |
| convolution — A filter is a repeated calculation. | AI-18 | examples/convolution.cpp | Visual lab | tensor-layout, network | 6 |
| pooling — Choose what survives a window. | AI-19 | examples/pooling.cpp | Visual lab | convolution | 6 |
| resampling — Fewer pixels can tell a different story. | AI-20 | examples/resampling.cpp | Visual lab | pooling, camera | 5 |
| activations — A small slope can stop learning. | AI-11 | examples/activations.cpp | Visual lab | convolution | 5 |
| classification-loss — A confident mistake needs a clear signal. | AI-12 | examples/classification_loss.cpp | Visual lab | activations | 5 |
| optimizers — The gradient is only the beginning. | AI-13 | examples/optimizer_steps.cpp | Visual lab | classification-loss | 5 |
| regression-loss — How much should one outlier matter? | AI-12 | examples/regression_losses.cpp | Visual lab | classification-loss | 5 |
| learning-rate — Which learning rate did this update use? | AI-14 | examples/learning_rate.cpp | Visual lab | optimizers | 5 |
| backprop — Gradients flow backward through a computational graph. | AI-09 | examples/backprop.cpp | backprop.cpp | activations, classification-loss | 7 |
| normalization — Normalization stabilizes activations across the network. | AI-16 | examples/normalization.cpp | normalization.cpp | activations, convolution | 7 |
| regularization — Regularization changes what the model is encouraged to fit. | AI-17 | examples/regularization.cpp | regularization.cpp | classification-loss, optimizers | 7 |
| ml-learning-setup — Data, parameters and loss in one loop. | AI-02 | examples/ml_workflow.cpp | ml_workflow.cpp | None | 6 |
| weight-init — Variance must survive depth. | AI-15 | examples/weight_init.cpp | weight_init.cpp | activations, backprop | 6 |
| residual-blocks — Skip connections create a gradient highway. | AI-21 | examples/residual_blocks.cpp | residual_blocks.cpp | convolution, backprop | 6 |
| feature-pyramids — Multi-scale features fuse detail with semantics. | AI-23 | examples/feature_pyramids.cpp | feature_pyramids.cpp | network-anatomy, residual-blocks, resampling | 6 |
| anchor-decode — Detector heads predict bounding box offsets. | AI-24 | examples/anchor_decode.cpp | anchor_decode.cpp | feature-pyramids | 6 |
| nms-suppression — Non-Maximum Suppression filters duplicate boxes. | AI-25 | examples/nms_suppression.cpp | nms_suppression.cpp | anchor-decode | 6 |
| segmentation-unet — Pixel masks fuse contracting and expanding paths. | AI-26 | examples/segmentation_unet.cpp | segmentation_unet.cpp | residual-blocks, feature-pyramids | 6 |
| vision-attention — Self-attention routes global context across tokens. | AI-28 | examples/vision_attention.cpp | vision_attention.cpp | residual-blocks, normalization | 6 |
| quantization-int8 — Quantization maps FP32 tensors to INT8. | AI-34 | examples/quantization_int8.cpp | quantization_int8.cpp | normalization, residual-blocks | 6 |
| onnx-export-parity — Verify deployment parity after graph transformations. | AI-33 | examples/onnx_parity.cpp | onnx_parity.cpp | normalization, tensor-layout | 6 |
| letterbox-alignment — Image and bounding box coordinates transform together. | AI-06 | examples/letterbox_alignment.cpp | letterbox_alignment.cpp | tensor-layout, dataset-integrity | 6 |
| precision-recall-map — Average Precision integrates the PR curve. | AI-31 | examples/eval_metrics.cpp | eval_metrics.cpp | nms-suppression | 6 |
| temporal-smoothing — Temporal filters reject single-frame flicker. | AI-29 | examples/temporal_smoothing.cpp | temporal_smoothing.cpp | classification-loss | 6 |
| knowledge-distillation — Compact students inherit dark knowledge from teachers. | AI-35 | examples/distillation.cpp | distillation.cpp | classification-loss, quantization-int8 | 6 |
| probability-learning — Probability separates a likely signal from a likely event. | AI-03 | examples/probability_learning.cpp | probability_learning.cpp | ml-learning-setup | 4 |
| dataset-integrity — A clean split is part of the model. | AI-04 | examples/dataset_integrity.cpp | dataset_integrity.cpp | ml-learning-setup | 4 |
| sampling-batches — The sampler decides which mistakes the model sees. | AI-05 | examples/sampling_batches.cpp | sampling_batches.cpp | dataset-integrity | 4 |
| classical-baselines — Choose a baseline by its assumptions. | AI-07 | examples/classical_baselines.cpp | classical_baselines.cpp | dataset-integrity, probability-learning | 4 |
| gradient-debugging — At a branch, gradients add. At a dead gate, they stop. | AI-10 | examples/gradient_debugging.cpp | gradient_debugging.cpp | backprop, convolution, pooling | 4 |
| network-anatomy — A network is a chain of tensor contracts. | AI-22 | examples/network_anatomy.cpp | network_anatomy.cpp | tensor-layout, convolution | 4 |
| cnn-families — Read architecture names as changes to a block. | AI-27 | examples/cnn_families.cpp | cnn_families.cpp | network-anatomy, residual-blocks | 4 |
| training-resume — A checkpoint must remember how the next update is computed. | AI-30 | examples/training_resume.cpp | training_resume.cpp | optimizers, gradient-debugging | 4 |
| learning-without-labels — Unlabeled does not mean target-free. | AI-32 | examples/learning_without_labels.cpp | learning_without_labels.cpp | probability-learning, classification-loss | 4 |
| voice-generative — Generation is repeated conditional prediction. | AI-36 | examples/voice_generative.cpp | voice_generative.cpp | vision-attention, probability-learning | 4 |
| epoch-accumulation — An epoch ends when the tail is handled. | AI-02 | examples/epoch_accumulation.cpp | epoch_accumulation.cpp | ml-learning-setup | 3 |
| probability-uncertainty — Correlated frames are not independent evidence. | AI-03 | examples/probability_uncertainty.cpp | probability_uncertainty.cpp | probability-learning | 3 |
| annotation-audit — Audit the manifest before training the model. | AI-04 | examples/annotation_audit.cpp | annotation_audit.cpp | dataset-integrity | 3 |
| sampler-verification — Measure what your sampler and loader really do. | AI-05 | examples/sampler_verification.cpp | sampler_verification.cpp | sampling-batches | 3 |
| augmentation-contracts — An image transform is also a label transform. | AI-06 | examples/augmentation_contracts.cpp | augmentation_contracts.cpp | letterbox-alignment | 3 |
| classical-model-comparison — Compare inductive biases on the same data. | AI-07 | examples/classical_model_comparison.cpp | classical_model_comparison.cpp | classical-baselines | 3 |
| shared-parameter-network — A shared weight receives every contribution. | AI-08 | examples/shared_parameter_network.cpp | shared_parameter_network.cpp | network | 3 |
| autodiff-paths — A shared node receives every backward contribution. | AI-09 | examples/autodiff_paths.cpp | autodiff_paths.cpp | backprop | 3 |
| gradient-route-audit — Follow every route before blaming the optimizer. | AI-10 | examples/gradient_route_audit.cpp | gradient_route_audit.cpp | gradient-debugging | 3 |
| activation-contracts — Choose the value, the slope and the deployment contract. | AI-11 | examples/activation_contracts.cpp | activation_contracts.cpp | activations | 3 |
| loss-contract-audit — A loss includes its targets, reduction and edge policy. | AI-12 | examples/loss_contract_audit.cpp | loss_contract_audit.cpp | classification-loss | 3 |
| optimizer-state-audit — The next update depends on what the optimizer remembers. | AI-13 | examples/optimizer_state_audit.cpp | optimizer_state_audit.cpp | optimizers | 3 |
| scheduler-replay — Record the rate used by the update, not the next rate. | AI-14 | examples/scheduler_replay.cpp | scheduler_replay.cpp | learning-rate | 3 |
| initialization-depth — Preserve a signal without making every neuron identical. | AI-15 | examples/initialization_depth.cpp | initialization_depth.cpp | weight-init | 3 |
| normalization-axes — Circle the values that share one statistic. | AI-16 | examples/normalization_axes.cpp | normalization_axes.cpp | normalization | 3 |
| generalization-experiment — A smaller training error can hide a worse model. | AI-17 | examples/generalization_experiment.cpp | generalization_experiment.cpp | regularization | 3 |
| resize-contracts — The pixel grid is part of the model. | AI-20 | examples/resize_contracts.cpp | resize_contracts.cpp | resampling | 3 |
| block-ablation — A shortcut changes information and derivatives. | AI-21 | examples/block_ablation.cpp | block_ablation.cpp | residual-blocks | 3 |
| tiny-perception-graph — Follow one image through every interface. | AI-22 | examples/tiny_perception_graph.cpp | tiny_perception_graph.cpp | network-anatomy | 3 |
| pyramid-paths — Fusion needs direction, shape and coordinates. | AI-23 | examples/pyramid_paths.cpp | pyramid_paths.cpp | feature-pyramids | 3 |
| detector-contracts — A box head needs a decoding and matching contract. | AI-24 | examples/detector_contracts.cpp | detector_contracts.cpp | anchor-decode | 3 |
| detection-operators — Separate prediction, matching and suppression. | AI-25 | examples/detection_operators.cpp | detection_operators.cpp | nms-suppression | 3 |
| dense-task-heads — A dense output needs a target and a unit. | AI-26 | examples/dense_task_heads.cpp | dense_task_heads.cpp | segmentation-unet | 3 |
| cnn-family-contracts — Compare architecture mechanisms before model names. | AI-27 | examples/cnn_family_contracts.cpp | cnn_family_contracts.cpp | cnn-families | 3 |
| attention-contracts — Attention is a weighted sum with strict axes and masks. | AI-28 | examples/attention_contracts.cpp | attention_contracts.cpp | vision-attention | 3 |
| sequence-state — A sequence model includes its state and clock. | AI-29 | examples/sequence_state.cpp | sequence_state.cpp | temporal-smoothing | 3 |
| checkpoint-replay — Resume the process, not just the weights. | AI-30 | examples/checkpoint_replay.cpp | checkpoint_replay.cpp | training-resume | 3 |
| reference-evaluation — A metric is an algorithm with policies. | AI-31 | examples/reference_evaluation.cpp | reference_evaluation.cpp | precision-recall-map | 3 |
| learning-signal-lab — Unlabeled learning still needs a signal and an audit. | AI-32 | examples/learning_signal_lab.cpp | learning_signal_lab.cpp | learning-without-labels | 3 |
| runtime-parity — Export is a translation that must preserve meaning. | AI-33 | examples/runtime_parity.cpp | runtime_parity.cpp | onnx-export-parity | 3 |
| quantization-evidence — Quantization trades numerical range and resolution. | AI-34 | examples/quantization_evidence.cpp | quantization_evidence.cpp | quantization-int8 | 3 |
| compression-measurements — A smaller model must earn its deployment benefit. | AI-35 | examples/compression_measurements.cpp | compression_measurements.cpp | knowledge-distillation | 3 |
| voice-token-workflows — Trace audio, tokens, memory and evidence separately. | AI-36 | examples/voice_token_workflows.cpp | voice_token_workflows.cpp | voice-generative | 3 |

### GPU computing & graphics

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| gpu-indexing — One element. One responsible thread. | GPUX-02 | examples/gpu_index_model.cpp | Visual lab | buffer-layout | 4 |
| gpu-handoff — Submitted does not mean finished. | GPUX-10 | examples/handoff_model.cpp | Visual lab | ownership, gpu-indexing | 5 |
| gpu-residency-and-latency — GPU architecture: keep useful work ready | GPUX-01 | examples/gpu_residency_and_latency.cpp | gpu_residency_and_latency.cpp | compute-target-capability-matrix | 4 |
| cuda-domains-and-build-contract — CUDA launches across uneven domains | GPUX-02 | examples/cuda_domains_and_build_contract.cpp | cuda_domains_and_build_contract.cpp | gpu-indexing | 4 |
| cuda-memory-paths-and-pitch — CUDA memory: location, visibility and lifetime | GPUX-03 | examples/cuda_memory_paths_and_pitch.cpp | cuda_memory_paths_and_pitch.cpp | cuda-domains-and-build-contract | 4 |
| cuda-access-and-collectives — CUDA access patterns and cooperative work | GPUX-04 | examples/cuda_access_and_collectives.cpp | cuda_access_and_collectives.cpp | cuda-memory-paths-and-pitch | 4 |
| cuda-stream-dependency-timeline — CUDA streams: order before overlap | GPUX-05 | examples/cuda_stream_dependency_timeline.cpp | cuda_stream_dependency_timeline.cpp | cuda-access-and-collectives | 4 |
| cuda-libraries-and-roofline — Choose libraries, then measure useful throughput | GPUX-06 | examples/cuda_libraries_and_roofline.cpp | cuda_libraries_and_roofline.cpp | cuda-stream-dependency-timeline | 4 |
| cuda-toolchain-evidence — CUDA toolchain: follow evidence to the bottleneck | GPUX-07 | examples/cuda_toolchain_evidence.cpp | cuda_toolchain_evidence.cpp | cuda-libraries-and-roofline | 4 |
| opencl-discovery-to-kernel — OpenCL: discover, build, launch, verify | GPUX-08 | examples/opencl_discovery_to_kernel.cpp | opencl_discovery_to_kernel.cpp | cuda-domains-and-build-contract | 4 |
| opencl-memory-ownership — OpenCL memory: ownership before zero-copy | GPUX-09 | examples/opencl_memory_ownership.cpp | opencl_memory_ownership.cpp | opencl-discovery-to-kernel | 4 |
| opencl-events-and-clock — OpenCL queues: explicit edges and measured intervals | GPUX-10 | examples/opencl_events_and_clock.cpp | opencl_events_and_clock.cpp | gpu-handoff | 4 |
| opencl-portable-optimization — OpenCL optimization with a correctness anchor | GPUX-11 | examples/opencl_portable_optimization.cpp | opencl_portable_optimization.cpp | opencl-events-and-clock | 4 |
| opengl-state-to-pixels — OpenGL: from state and vertices to pixels | GPUX-12 | examples/opengl_state_to_pixels.cpp | opengl_state_to_pixels.cpp | opencl-portable-optimization | 4 |
| gl-images-and-framebuffers — Pixels need a storage contract | GPUX-13 | examples/gl_images_and_framebuffers.cpp | gl_images_and_framebuffers.cpp | opengl-state-to-pixels | 3 |
| gl-streaming-and-compute — Keep buffers moving without reusing them early | GPUX-14 | examples/gl_streaming_and_compute.cpp | gl_streaming_and_compute.cpp | gl-images-and-framebuffers | 3 |
| gles-mobile-contracts — Port the contract, not just the shader text | GPUX-15 | examples/gles_mobile_contracts.cpp | gles_mobile_contracts.cpp | gl-streaming-and-compute | 3 |
| egl-images-and-ownership — Connect rendering to surfaces and camera buffers | GPUX-16 | examples/egl_images_and_ownership.cpp | egl_images_and_ownership.cpp | gles-mobile-contracts | 3 |
| vulkan-device-and-command-contract — Make Vulkan ownership explicit | GPUX-17 | examples/vulkan_device_and_command_contract.cpp | vulkan_device_and_command_contract.cpp | egl-images-and-ownership | 3 |
| vulkan-memory-and-image-contract — Separate resource handles from memory | GPUX-18 | examples/vulkan_memory_and_image_contract.cpp | vulkan_memory_and_image_contract.cpp | vulkan-device-and-command-contract | 3 |
| vulkan-shaders-and-bindings — Make shader and host agree byte for byte | GPUX-19 | examples/vulkan_shaders_and_bindings.cpp | vulkan_shaders_and_bindings.cpp | vulkan-memory-and-image-contract | 3 |
| vulkan-dependencies-and-visibility — Describe the exact producer and consumer | GPUX-20 | examples/vulkan_dependencies_and_visibility.cpp | vulkan_dependencies_and_visibility.cpp | vulkan-shaders-and-bindings | 3 |
| vulkan-frames-and-presentation — A frame slot is not a swapchain image | GPUX-21 | examples/vulkan_frames_and_presentation.cpp | vulkan_frames_and_presentation.cpp | vulkan-dependencies-and-visibility | 3 |
| vulkan-performance-and-portability — Tune a measured bottleneck | GPUX-22 | examples/vulkan_performance_and_portability.cpp | vulkan_performance_and_portability.cpp | vulkan-frames-and-presentation | 3 |
| cross-api-memory-and-fences — Zero-copy needs four contracts | GPUX-23 | examples/cross_api_memory_and_fences.cpp | cross_api_memory_and_fences.cpp | vulkan-performance-and-portability | 3 |
| hpc-scaling-and-efficiency — Scale useful work, not just device count | GPUX-24 | examples/hpc_scaling_and_efficiency.cpp | hpc_scaling_and_efficiency.cpp | cross-api-memory-and-fences | 3 |

### Embedded boards

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| orin-platform-contract — Know the board before you bring it up. | BOARD-01 | examples/orin_platform_contract.cpp | orin_platform_contract.cpp | boot-to-userspace | 4 |
| orin-camera-to-inference — Keep camera buffers alive until inference is finished. | BOARD-02 | examples/orin_camera_to_inference.cpp | orin_camera_to_inference.cpp | dma-sharing-and-completion | 4 |
| iq9075-identity-and-engines — Identify IQ-9075 before selecting a runtime. | BOARD-03 | examples/iq9075_identity_and_engines.cpp | iq9075_identity_and_engines.cpp | orin-platform-contract | 4 |
| qualcomm-inference-contract — Deploy a tensor contract, not just a model file. | BOARD-04 | examples/qualcomm_inference_contract.cpp | qualcomm_inference_contract.cpp | iq9075-identity-and-engines | 4 |
| v4h-hardware-responsibilities — Separate perception compute from safety responsibilities. | BOARD-05 | examples/v4h_hardware_responsibilities.cpp | v4h_hardware_responsibilities.cpp | orin-platform-contract | 4 |
| v4h-graph-to-target — Treat compilation as a graph-to-hardware mapping. | BOARD-06 | examples/v4h_graph_to_target.cpp | v4h_graph_to_target.cpp | v4h-hardware-responsibilities | 4 |

### ROS & simulation

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| ros-communication-contracts — Choose a topic, service or action by behavior. | ROS-01 | examples/ros_communication_contracts.cpp | ros_communication_contracts.cpp | process-memory-and-open-files | 4 |
| ros-frames-and-time — Transform a point at the time it was measured. | ROS-02 | examples/ros_frames_and_time.cpp | ros_frames_and_time.cpp | matrices-and-poses | 4 |
| ros-qos-and-execution — Match delivery requirements and callback execution. | ROS-03 | examples/ros_qos_and_execution.cpp | ros_qos_and_execution.cpp | kernel-context-and-teardown | 4 |
| ros-record-replay-evidence — A bag is evidence only with its recording contract. | ROS-04 | examples/ros_record_replay_evidence.cpp | ros_record_replay_evidence.cpp | ros-qos-and-execution | 4 |
| simulation-truth-and-step — Separate the world state from the sensor observation. | SIM-01 | examples/simulation_truth_and_step.cpp | simulation_truth_and_step.cpp | probability-and-estimation | 4 |
| gazebo-carla-frame-contract — Match sensor frames to the world tick. | SIM-02 | examples/gazebo_carla_frame_contract.cpp | gazebo_carla_frame_contract.cpp | simulation-truth-and-step | 4 |
| isaac-and-vehicle-workflows — Choose the simulator for the question you need answered. | SIM-03 | examples/isaac_and_vehicle_workflows.cpp | isaac_and_vehicle_workflows.cpp | gazebo-carla-frame-contract | 4 |

### Networks & protocols

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| net-wire-budget — Where do the bytes and microseconds go? | NET-01 | examples/net_wire_budget.cpp | Visual lab | None | 4 |
| net-next-hop — Who should the camera ARP for? | NET-02 | examples/net_next_hop.cpp | Visual lab | net-wire-budget | 4 |
| net-stream-framing — Why did one TCP read return half a message? | NET-03 | examples/net_stream_frames.cpp | Visual lab | net-next-hop | 4 |
| net-socket-record — Can this socket record be trusted to parse? | NET-04 | examples/net_record_crc.cpp | Visual lab | net-stream-framing | 4 |
| net-telemetry-events — Did the logger receive a new event or an old state? | NET-05 | examples/net_telemetry_delivery.cpp | Visual lab | net-stream-framing | 4 |
| net-video-playout — Can this video frame still make its display time? | NET-06 | examples/net_video_playout.cpp | Visual lab | net-wire-budget, net-stream-framing | 4 |
| net-serial-traces — Read a serial trace one sampling edge at a time | NET-07 | examples/net_serial_trace.cpp | Visual lab | None | 4 |
| net-can-filter — Which CAN frame wins the bus? | NET-08 | examples/net_can_filter.cpp | Visual lab | net-serial-traces | 4 |
| net-uds-reply — Is the diagnostic reply pending, negative or incomplete? | NET-09 | examples/net_uds_reply.cpp | Visual lab | net-can-filter, net-socket-record | 4 |
| net-service-age — A reliable vehicle service can still deliver stale data | NET-10 | examples/net_service_age.cpp | Visual lab | net-next-hop, net-telemetry-events, net-video-playout | 4 |
| net-csi-counters — A camera answers over I²C. Where did its frames go? | NET-11 | examples/net_csi_counters.cpp | Visual lab | net-serial-traces | 4 |
| net-io-boundary — The peripheral is listed. Can the application use it? | NET-12 | examples/net_io_boundary.cpp | Visual lab | net-serial-traces, net-next-hop | 4 |
| net-clock-pairs — Did the two cameras expose at the same time? | NET-13 | examples/net_clock_pairs.cpp | Visual lab | net-video-playout, net-csi-counters | 4 |
| net-trace-diagnosis — The dashboard missed two packets. Where did they disappear? | NET-14 | examples/net_trace_diagnosis.cpp | Visual lab | net-next-hop, net-can-filter, net-clock-pairs | 4 |

### Video & GStreamer

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| gst-objects-pads-and-ownership — Build a pipeline you can account for | GST-01 | examples/gst_objects_pads_and_ownership.cpp | gst_objects_pads_and_ownership.cpp | cross-api-memory-and-fences | 4 |
| gst-caps-and-negotiation — Negotiate a format; do not rename its bytes | GST-02 | examples/gst_caps_and_negotiation.cpp | gst_caps_and_negotiation.cpp | gst-objects-pads-and-ownership | 4 |
| gst-states-bus-and-shutdown — Start, pause and stop without losing errors | GST-03 | examples/gst_states_bus_and_shutdown.cpp | gst_states_bus_and_shutdown.cpp | gst-caps-and-negotiation | 4 |
| gst-buffers-memory-and-pools — A buffer wrapper is not its pixel allocation | GST-04 | examples/gst_buffers_memory_and_pools.cpp | gst_buffers_memory_and_pools.cpp | gst-states-bus-and-shutdown | 4 |
| gst-clocks-segments-and-latency — Explain when a frame is late | GST-05 | examples/gst_clocks_segments_and_latency.cpp | gst_clocks_segments_and_latency.cpp | gst-buffers-memory-and-pools | 4 |
| gst-queues-backpressure-and-probes — Bound frame age at every branch | GST-06 | examples/gst_queues_backpressure_and_probes.cpp | gst_queues_backpressure_and_probes.cpp | gst-clocks-segments-and-latency | 4 |
| gst-appsrc-appsink-cpp-bridge — Pass images across the application boundary safely | GST-07 | examples/gst_appsrc_appsink_cpp_bridge.cpp | gst_appsrc_appsink_cpp_bridge.cpp | gst-queues-backpressure-and-probes | 4 |
| gst-hardware-memory-paths — Prove each hardware-memory boundary | GST-08 | examples/gst_hardware_memory_paths.cpp | gst_hardware_memory_paths.cpp | gst-appsrc-appsink-cpp-bridge | 4 |
| gst-codecs-rtp-and-jitter — Keep codec, container and transport separate | GST-09 | examples/gst_codecs_rtp_and_jitter.cpp | gst_codecs_rtp_and_jitter.cpp | gst-hardware-memory-paths | 4 |
| gst-debugging-and-custom-transform — Turn a pipeline mystery into a small failing case | GST-10 | examples/gst_debugging_and_custom_transform.cpp | gst_debugging_and_custom_transform.cpp | gst-codecs-rtp-and-jitter | 4 |

### Testing & validation

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| vfy-requirements-and-oracles — Turn a requirement into evidence | VFY-01 | examples/vfy_requirements_and_oracles.cpp | vfy_requirements_and_oracles.cpp | None | 4 |
| vfy-levels-and-test-doubles — Choose the right test boundary | VFY-02 | examples/vfy_levels_and_test_doubles.cpp | vfy_levels_and_test_doubles.cpp | vfy-requirements-and-oracles | 3 |
| vfy-test-design — Design cases that expose defects | VFY-03 | examples/vfy_test_design.cpp | vfy_test_design.cpp | vfy-levels-and-test-doubles | 4 |
| vfy-static-and-runtime-tools — Read diagnostics without overclaiming | VFY-04 | examples/vfy_static_and_runtime_tools.cpp | vfy_static_and_runtime_tools.cpp | vfy-test-design | 4 |
| vfy-coverage-and-mutation — Coverage asks where; assertions ask whether | VFY-05 | examples/vfy_coverage_and_mutation.cpp | vfy_coverage_and_mutation.cpp | vfy-static-and-runtime-tools | 3 |
| vfy-fuzzing-and-recovery — Break a parser, then keep the smallest failure | VFY-06 | examples/vfy_fuzzing_and_recovery.cpp | vfy_fuzzing_and_recovery.cpp | vfy-coverage-and-mutation | 3 |
| vfy-operator-numerics — Test the tensor before the network | VFY-07 | examples/vfy_operator_numerics.cpp | vfy_operator_numerics.cpp | vfy-fuzzing-and-recovery | 3 |
| vfy-loss-and-optimizer-state — Test updates, not just decreasing loss | VFY-08 | examples/vfy_loss_and_optimizer_state.cpp | vfy_loss_and_optimizer_state.cpp | vfy-operator-numerics | 3 |
| vfy-training-sanity — Prove the training loop can learn | VFY-09 | examples/vfy_training_sanity.cpp | vfy_training_sanity.cpp | vfy-loss-and-optimizer-state | 4 |
| vfy-drive-splits — Evaluate a detector one drive at a time | VFY-10 | examples/vfy_drive_splits.cpp | vfy_drive_splits.cpp | vfy-training-sanity | 3 |
| vfy-backend-parity — Find the first tensor that disagrees | VFY-11 | examples/vfy_backend_parity.cpp | vfy_backend_parity.cpp | vfy-drive-splits | 3 |
| vfy-gpu-oracles — Check the tail of a GPU dispatch | VFY-12 | examples/vfy_gpu_oracles.cpp | vfy_gpu_oracles.cpp | vfy-backend-parity | 3 |
| vfy-camera-recovery — Follow one damaged frame through recovery | VFY-13 | examples/vfy_camera_recovery.cpp | vfy_camera_recovery.cpp | vfy-gpu-oracles | 3 |
| vfy-frame-age — Measure the age of the result | VFY-14 | examples/vfy_frame_age.cpp | vfy_frame_age.cpp | vfy-camera-recovery | 3 |
| vfy-bounded-stress — Stress a stream without losing the accounting | VFY-15 | examples/vfy_bounded_stress.cpp | vfy_bounded_stress.cpp | vfy-frame-age | 3 |
| vfy-replay-boundaries — Draw the boundary around the simulator | VFY-16 | examples/vfy_replay_boundaries.cpp | vfy_replay_boundaries.cpp | vfy-bounded-stress | 3 |
| vfy-safety-evidence — Separate a fault from a performance limit | VFY-17 | examples/vfy_safety_evidence.cpp | vfy_safety_evidence.cpp | vfy-replay-boundaries | 3 |
| vfy-paired-statistics — Decide whether a speedup survives noise | VFY-18 | examples/vfy_paired_statistics.cpp | vfy_paired_statistics.cpp | vfy-safety-evidence | 3 |
| vfy-workbench-truth — Make a learning lab tell the truth | VFY-19 | examples/vfy_workbench_truth.cpp | vfy_workbench_truth.cpp | vfy-paired-statistics | 3 |

### Tools, Python & data

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| measure-power-before-blame — A reset can begin in the power rail. | DEV-01 | examples/measure_power_before_blame.cpp | measure_power_before_blame.cpp | orin-platform-contract | 4 |
| sample-trigger-decode — See the waveform before trusting the decoded byte. | DEV-02 | examples/sample_trigger_decode.cpp | sample_trigger_decode.cpp | sampling-and-numerics | 4 |
| console-debug-recovery — Keep console, debug access and recovery separate. | DEV-03 | examples/console_debug_recovery.cpp | console_debug_recovery.cpp | boot-to-userspace | 4 |
| repeatable-camera-bench — Build a camera experiment you can reproduce. | DEV-04 | examples/repeatable_camera_bench.cpp | repeatable_camera_bench.cpp | soc-camera-to-accelerator | 4 |
| choose-the-execution-host — Name the machine that actually runs each step. | DEV-05 | examples/choose_the_execution_host.cpp | choose_the_execution_host.cpp | reproducible-image-contracts | 4 |
| compute-target-capability-matrix — Separate GPU development, edge deployment and simulation. | DEV-06 | examples/compute_target_capability_matrix.cpp | compute_target_capability_matrix.cpp | isaac-and-vehicle-workflows | 4 |
| sil-pil-hil-boundaries — Name what is real in the test loop. | DEV-07 | examples/sil_pil_hil_boundaries.cpp | sil_pil_hil_boundaries.cpp | simulation-truth-and-step | 4 |
| robot-bench-observation-contract — Connect frames, control, recording and evaluation. | DEV-08 | examples/robot_bench_observation_contract.cpp | robot_bench_observation_contract.cpp | ros-frames-and-time | 4 |
| build-targets-and-artifacts — Treat the build as a dependency graph. | TOOL-01 | examples/build_targets_and_artifacts.cpp | build_targets_and_artifacts.cpp | reproducible-image-contracts | 4 |
| debug-with-evidence — Turn a crash into a small, checked fix. | TOOL-02 | examples/debug_with_evidence.cpp | debug_with_evidence.cpp | driver-lifetime-and-uapi | 4 |
| profile-the-bottleneck — Measure the missing time before optimizing. | TOOL-03 | examples/profile_the_bottleneck.cpp | profile_the_bottleneck.cpp | linux-evidence-and-diagnostics | 4 |
| gpu-tools-by-question — Use a timeline, kernel profile or frame capture for the right question. | TOOL-04 | examples/gpu_tools_by_question.cpp | gpu_tools_by_question.cpp | dma-sharing-and-completion | 4 |
| camera-video-toolchain — Inspect video one boundary at a time. | TOOL-05 | examples/camera_video_toolchain.cpp | camera_video_toolchain.cpp | v4l2-buffer-lifecycle | 4 |
| python-contracts-not-glue — Python scripts with engineering contracts | PY-01 | examples/python_contracts_not_glue.cpp | python_contracts_not_glue.cpp | build-targets-and-artifacts | 4 |
| numpy-layout-before-speed — NumPy shapes, strides and image fixtures | PY-02 | examples/numpy_layout_before_speed.cpp | numpy_layout_before_speed.cpp | python-contracts-not-glue | 4 |
| bounded-python-automation — Automation with exits, timeouts and artifacts | PY-03 | examples/bounded_python_automation.cpp | bounded_python_automation.cpp | numpy-layout-before-speed | 4 |
| datasets-you-can-replay — Datasets and artifacts you can reproduce | DATA-01 | examples/datasets_you_can_replay.cpp | datasets_you_can_replay.cpp | bounded-python-automation | 4 |
| local-object-store-contract — Object storage without hidden side effects | DATA-02 | examples/local_object_store_contract.cpp | local_object_store_contract.cpp | datasets-you-can-replay | 4 |
| services-observable-by-contract — Small services with observable behavior | DATA-03 | examples/services_observable_by_contract.cpp | services_observable_by_contract.cpp | local-object-store-contract | 4 |
| inspect-models-before-deploying — Inspect models before deploying them | TOOL-06 | examples/inspect_models_before_deploying.cpp | inspect_models_before_deploying.cpp | numpy-layout-before-speed | 4 |
| vendor-inference-evidence-chain — Vendor inference tools and the evidence chain | TOOL-07 | examples/vendor_inference_evidence_chain.cpp | vendor_inference_evidence_chain.cpp | inspect-models-before-deploying | 4 |
| protocol-tools-by-layer — Protocol tools by layer and question | TOOL-08 | examples/protocol_tools_by_layer.cpp | protocol_tools_by_layer.cpp | services-observable-by-contract | 4 |
| requirements-to-test-evidence — From a requirement to test evidence | TOOL-09 | examples/requirements_to_test_evidence.cpp | requirements_to_test_evidence.cpp | bounded-python-automation | 4 |
| simulation-tools-one-scenario — One scenario across robotics and simulation tools | TOOL-10 | examples/simulation_tools_one_scenario.cpp | simulation_tools_one_scenario.cpp | robot-bench-observation-contract | 4 |
| reproducible-environment-artifacts — Reproducible environments and artifact movement | TOOL-11 | examples/reproducible_environment_artifacts.cpp | reproducible_environment_artifacts.cpp | local-object-store-contract | 4 |
| board-update-recovery-evidence — Board provisioning with a recovery plan | TOOL-12 | examples/board_update_recovery_evidence.cpp | board_update_recovery_evidence.cpp | vendor-inference-evidence-chain | 4 |

### System design

| Lesson | Group | Example | Additional scenarios | Prerequisites | Cards |
| --- | --- | --- | --- | --- | --- |
| pipeline — Fast frames can still arrive late. | ARCH-01 | examples/pipeline_queue.cpp | Visual lab | None | 3 |
| pipeline-contracts-and-budgets — A fast stage is only one part of a timely system. | ARCH-01 | examples/pipeline_contracts_and_budgets.cpp | pipeline_contracts_and_budgets.cpp | pipeline | 4 |
| components-with-testable-contracts — A useful interface makes ownership and failure obvious. | ARCH-02 | examples/components_with_testable_contracts.cpp | components_with_testable_contracts.cpp | pipeline-contracts-and-budgets | 4 |
| concurrency-and-service-contracts — A process boundary changes failure and ownership contracts. | ARCH-03 | examples/concurrency_and_service_contracts.cpp | concurrency_and_service_contracts.cpp | components-with-testable-contracts | 4 |
| reliability-and-observable-recovery — A running process can still be delivering unusable results. | ARCH-04 | examples/reliability_and_observable_recovery.cpp | reliability_and_observable_recovery.cpp | concurrency-and-service-contracts | 4 |

## Appendix C — product-feature and release gates

### Feature gates

| ID | Check | Status | Evidence or remaining scope |
| --- | --- | --- | --- |
| F01 | Subject → topic → lesson navigation | Checked | Hierarchy, breadcrumbs and same-subject next steps. |
| F02 | Search across the curriculum | Checked | Available lessons and planned topic scope are differentiated. |
| F03 | Short-to-deep explanations | Checked | Quick recall, understanding and deeper detail share one lesson. |
| F04 | Theme and reading controls | Checked | Light/dark/system and adjustable reading size. |
| F05 | Local notes and source edits | Checked | Validated storage with graceful storage-failure handling. |
| F06 | Export and import | Checked | Schema-checked backup restores learner notes and progress. |
| F07 | Real C++ compilation | Checked | Packaged Clang executes edited C++17/C++20 source. |
| F08 | Input and diagnostics | Checked | Standard input, real compiler diagnostics and bounded output. |
| F09 | Stop and timeouts | Checked | Worker termination, compile/run limits and recovery. |
| F10 | Download and reset code | Checked | Runnable sources can be exported; examples can be restored. |
| F11 | Interactive teaching models | Checked | Assumptions and distinction from compiled output are visible. |
| F12 | Revision and self-checks | Checked | Answers have explanations; self-ratings are not mastery claims. |
| F13 | Lesson orientation | Checked | Prerequisites, section links and subject outline are visible. |
| F14 | Keyboard navigation | Checked | Search, skip link, visible focus and mobile menu dismissal. |
| F15 | Responsive reading | Checked | Code/tables contain overflow; navigation works on narrow screens. |
| F16 | Auditable build progress | Checked | Counts derive from a versioned checklist; no placeholder credit. |
| F17 | Complete native project profiles | Open | All agreed board/GPU projects still require authoring. |
| F18 | Complete explanatory media | Open | The full visual/video/replay set and transcripts remain to be authored. |
| F19 | Glossary and bookmarks | Open | Cross-subject terminology and durable bookmarks remain planned. |
| F20 | Full prerequisite connections | Open | The complete curriculum still needs linked prerequisite review. |

### Whole-product release gates

| ID | Check | Status | Evidence or remaining scope |
| --- | --- | --- | --- |
| R01 | Full curriculum scope audit | Open | Pending whole-product acceptance. |
| R02 | Complete source and code audit | Open | Pending whole-product acceptance. |
| R03 | Offline file-opening on desktop Chrome | Checked | The extracted file opened offline in Google Chrome for Testing on Linux. All published routes and the study, compiler, media and recovery checks passed. See project/site-review/browser-chrome.json and workflows-chrome.json. |
| R04 | Offline file-opening in a second browser | Checked | The extracted file opened offline in Firefox on Linux. All published routes, input changes, video playback, the real compiler and backup restore passed. See project/site-review/browser-firefox.json and workflows-firefox.json. |
| R05 | Static-host repository-subpath check | Checked | A loopback server mounted the site at /courses/fieldwork/. All observed site requests stayed below the prefix. Refreshed lesson links, the compiler, the guide and the video passed. See project/site-review/surfaces.json. |
| R06 | Full keyboard and accessibility pass | Open | Pending whole-product acceptance. |
| R07 | Complete responsive and zoom matrix | Open | Pending whole-product acceptance. |
| R08 | Media and loading performance review | Checked | Cold home and first-compile timings, deferred compiler payload, local image decoding and full delivery of the bundled video are recorded in project/site-review/AUDIT.md. This review covers the media currently shipped. |
| R09 | Third-party attribution and source license audit | Open | Pending whole-product acceptance. |
| R10 | Backup migration and recovery check | Checked | Fresh-profile import restored the full exported study record, edits, cards and settings. Tests covered legacy backups over two MiB, malformed input and storage-write failure. See project/site-review/workflows-chrome.json and project/testing-closure/browser-results.json. |
| R11 | End-to-end project evidence review | Open | Pending whole-product acceptance. |
| R12 | Final archive and setup acceptance | Open | Pending whole-product acceptance. |

## Appendix D — test inventory and exact compiler fixtures

### Automated test files

- `tests/compiler.test.cjs`
- `tests/cpp-compiler.test.cjs`
- `tests/cpp-native.test.py`
- `tests/curriculum.test.cjs`
- `tests/engine.test.cjs`
- `tests/gpu-engine.test.cjs`
- `tests/gpu-native.test.py`
- `tests/move-native.test.py`
- `tests/offline-assets.test.cjs`
- `tests/optimization-engine.test.cjs`
- `tests/optimization-native.test.py`
- `tests/responsive.html`
- `tests/training-engine.test.cjs`
- `tests/vision-engine.test.cjs`
- `tests/vision-native.test.py`

### Expected output fixtures

These are reference expectations, not a new execution report. The corresponding result JSON records actual past runs. Some files appear in multiple suites/standards intentionally. A set of outputs represents accepted variation. `\n` denotes a newline. Read the full source before modifying expected results.

#### advanced-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| template-forward-advanced | examples/template_contracts.cpp | c++20 | "dependent 7 sfinae 1 2\ncapacity 4 square 25 generic 6\n" |
| iterator-erase-advanced | examples/library_contracts.cpp | c++20 | "result missing\nfiltered squares 20 span 20 view 42\nlist 7 first key 1 saved 10\nmilliseconds 1\n" |
| timestamp-matching-c++17 | examples/timestamp_matching.cpp | c++17 | "0 -> 4\n5 -> 6\n256 oracle comparisons; duplicates checked\n" |
| timestamp-matching-c++20 | examples/timestamp_matching.cpp | c++20 | "0 -> 4\n5 -> 6\n256 oracle comparisons; duplicates checked\n" |

#### algorithms-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| search-c++17 | examples/search_boundary.cpp | c++17 | "5 -> 0 value 10\n20 -> 1 value 20\n21 -> 3 value 40\n80 -> 5 end\nchecked 420 cases\n" |
| search-c++20 | examples/search_boundary.cpp | c++20 | "5 -> 0 value 10\n20 -> 1 value 20\n21 -> 3 value 40\n80 -> 5 end\nchecked 420 cases\n" |
| equal-range-c++17 | examples/equal_range_count.cpp | c++17 | "5 range [0,0) count 0\n20 range [1,4) count 3\n30 range [4,4) count 0\n50 range [5,5) count 0\nchecked 420 ranges\n" |
| equal-range-c++20 | examples/equal_range_count.cpp | c++20 | "5 range [0,0) count 0\n20 range [1,4) count 3\n30 range [4,4) count 0\n50 range [5,5) count 0\nchecked 420 ranges\n" |

#### batch20-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| template-forward-c++17 | examples/template_forward.cpp | c++17 | "mutable lvalue\nconst lvalue\nrvalue\nextent 3\n" |
| template-forward-c++20 | examples/template_forward.cpp | c++20 | "mutable lvalue\nconst lvalue\nrvalue\nextent 3\n" |
| optional-view-c++17 | examples/optional_view.cpp | c++17 | "[0] 0\n[255] 255\n[256] invalid\n[12x] invalid\n[] invalid\nCam\nchecked 1000 numbers\n" |
| optional-view-c++20 | examples/optional_view.cpp | c++20 | "[0] 0\n[255] 255\n[256] invalid\n[12x] invalid\n[] invalid\nCam\nchecked 1000 numbers\n" |
| merge-intervals-c++17 | examples/merge_intervals.cpp | c++17 | "[1,8) [10,12) \nchecked 3375 interval sets\n" |
| merge-intervals-c++20 | examples/merge_intervals.cpp | c++20 | "[1,8) [10,12) \nchecked 3375 interval sets\n" |
| bfs-distances-c++17 | examples/bfs_distances.cpp | c++17 | "0 1 1 2 -1 \nchecked 16384 graph sources\n" |
| bfs-distances-c++20 | examples/bfs_distances.cpp | c++20 | "0 1 1 2 -1 \nchecked 16384 graph sources\n" |

#### batch25-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| sensor-bits-c++17 | examples/sensor_bits.cpp | c++17 | "raw 3996 signed -100\nchecked 4096 signed fields\n" |
| sensor-bits-c++20 | examples/sensor_bits.cpp | c++20 | "raw 3996 signed -100\nchecked 4096 signed fields\n" |
| initialization-types-c++17 | examples/initialization_types.cpp | c++17 | "source 9 copy 8\nparen size 3 brace size 2\nzero 0\n" |
| initialization-types-c++20 | examples/initialization_types.cpp | c++20 | "source 9 copy 8\nparen size 3 brace size 2\nzero 0\n" |
| constexpr-traits-c++17 | examples/constexpr_traits.cpp | c++17 | "constant 49 runtime 9\nzero 1 text 0\n" |
| constexpr-traits-c++20 | examples/constexpr_traits.cpp | c++20 | "constant 49 runtime 9\nzero 1 text 0\n" |

#### batch28-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| iterator-erase-c++17 | examples/iterator_erase.cpp | c++17 | "size before erase 5 retained 3\n3 0 5 \nchecked 1093 filters\n" |
| iterator-erase-c++20 | examples/iterator_erase.cpp | c++20 | "size before erase 5 retained 3\n3 0 5 \nchecked 1093 filters\n" |
| strategy-pipeline-c++17 | examples/strategy_pipeline.cpp | c++17 | "accepted 1\nfake calls 1 frame 42\nchecked 5 thresholds\n" |
| strategy-pipeline-c++20 | examples/strategy_pipeline.cpp | c++20 | "accepted 1\nfake calls 1 frame 42\nchecked 5 thresholds\n" |
| layout-compare-c++17 | examples/layout_compare.cpp | c++17 | "AoS 6 SoA 6\nchecked 257 sizes\n" |
| layout-compare-c++20 | examples/layout_compare.cpp | c++20 | "AoS 6 SoA 6\nchecked 257 sizes\n" |

#### batch31-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| validate-commit-c++17 | examples/validate_commit.cpp | c++17 | "invalid accepted 0 width 640\nvalid accepted 1 width 1280\nchecked 25 updates\n" |
| validate-commit-c++20 | examples/validate_commit.cpp | c++20 | "invalid accepted 0 width 640\nvalid accepted 1 width 1280\nchecked 25 updates\n" |
| aligned-lifetime-c++17 | examples/aligned_lifetime.cpp | c++17 | "construct 7\ndestroy 7\nconstruct 9\ndestroy 9\ntwo lifetimes, one storage region\n" |
| aligned-lifetime-c++20 | examples/aligned_lifetime.cpp | c++20 | "construct 7\ndestroy 7\nconstruct 9\ndestroy 9\ntwo lifetimes, one storage region\n" |
| build-boundary-c++17 | examples/build_boundary.cpp | c++17 | "80\n" |
| build-boundary-c++20 | examples/build_boundary.cpp | c++20 | "80\n" |

#### batch34-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| queue-shutdown-c++17 | examples/queue_shutdown_model.cpp | c++17 | "7 8 drained 1\n" |
| queue-shutdown-c++20 | examples/queue_shutdown_model.cpp | c++20 | "7 8 drained 1\n" |
| atomic-publication-c++17 | examples/publication_model.cpp | c++17 | "write -> release -> observing acquire -> read\nlegal proof orderings 1\n" |
| atomic-publication-c++20 | examples/publication_model.cpp | c++20 | "write -> release -> observing acquire -> read\nlegal proof orderings 1\n" |
| async-ownership-c++17 | examples/async_owner_model.cpp | c++17 | "caller empty 1\ntask result 42\n" |
| async-ownership-c++20 | examples/async_owner_model.cpp | c++20 | "caller empty 1\ntask result 42\n" |

#### construct-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| members-c++17 | examples/member_construction.cpp | c++17 | "construct input\nconstruct output\nbody width 640\ndelegating body\ndevice body\ndestroy output\ndestroy input\n" |
| members-c++20 | examples/member_construction.cpp | c++20 | "construct input\nconstruct output\nbody width 640\ndelegating body\ndevice body\ndestroy output\ndestroy input\n" |
| invariant-c++17 | examples/image_invariant.cpp | c++17 | "extent 44 last pixel 41\ninvalid dimensions, pitch, allocation and overflow rejected\n" |
| invariant-c++20 | examples/image_invariant.cpp | c++20 | "extent 44 last pixel 41\ninvalid dimensions, pitch, allocation and overflow rejected\n" |

#### containers-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| containers-c++17 | examples/vector_lifetime.cpp | c++17 | "reserved, size 0\nstable first 10\nreacquired 10\n10 20 7 7 \nafter erase 20\ncleared size 0\n" |
| containers-c++20 | examples/vector_lifetime.cpp | c++20 | "reserved, size 0\nstable first 10\nreacquired 10\n10 20 7 7 \nafter erase 20\ncleared size 0\n" |

#### cpp-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| scope_lifetime | examples/scope_lifetime.cpp | c++17 | "+ frame 1\n+ frame 2\nborrow 2\n- frame 1\nstill owned 2\n- frame 2\nowner empty true\n" |
| static_duration | examples/static_duration.cpp | c++17 | "1 1\n1 2\n1 3\n" |
| virtual_dispatch | examples/virtual_dispatch.cpp | c++17 | "object Camera\npointer Camera\nreference Camera\nnonvirtual generic\nqualified Sensor\nvalue Sensor\nreference Camera\n" |
| hidden_overload | examples/hidden_overload.cpp | c++17 | "Hidden double\nBase int\nExposed double\n" |
| virtual_defaults | examples/virtual_defaults.cpp | c++17 | "Derived 1\nDerived 2\nDerived 7\n" |
| construction_dispatch | examples/construction_dispatch.cpp | c++17 | "Base ctor: Base\nmember ctor\nDerived ctor: Derived\nbody: Derived\nDerived dtor: Derived\nmember dtor\nBase dtor: Base\n" |
| abstract_interface | examples/abstract_interface.cpp | c++17 | "Processor ctor\nDetector ctor\ndetect\nDetector dtor\nProcessor dtor\n" |

#### dp-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| dp-paths-c++17 | examples/dp_paths.cpp | c++17 | "paths around center 2\nchecked 512 obstacle grids\n" |
| dp-paths-c++20 | examples/dp_paths.cpp | c++20 | "paths around center 2\nchecked 512 obstacle grids\n" |
| dependency-order-c++17 | examples/dependency_order.cpp | c++17 | "0 1 2 3 \ncycle accepted 0\nchecked 4096 dependency graphs\n" |
| dependency-order-c++20 | examples/dependency_order.cpp | c++20 | "0 1 2 3 \ncycle accepted 0\nchecked 4096 dependency graphs\n" |

#### functions-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| functions-c++17 | examples/function_choices.cpp | c++17 | "int\ndouble\ntext\nrepeat 7 times 2\nsnapshot 5 live 9\ncounter 1\ncounter 2\nsource empty 1 task 42\n" |
| functions-c++20 | examples/function_choices.cpp | c++20 | "int\ndouble\ntext\nrepeat 7 times 2\nsnapshot 5 live 9\ncounter 1\ncounter 2\nsource empty 1 task 42\n" |

#### gapfix-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| multiple-inheritance-c++17 | examples/multiple_inheritance.cpp | c++17 | "rig shared base 1\nfailed pointer cast is null\n" |
| multiple-inheritance-c++20 | examples/multiple_inheritance.cpp | c++20 | "rig shared base 1\nfailed pointer cast is null\n" |
| review-regression-c++17 | examples/review_regression.cpp | c++17 | "wrong packed offset 6 fixed 8\nchecked 1120 coordinates\n" |
| review-regression-c++20 | examples/review_regression.cpp | c++20 | "wrong packed offset 6 fixed 8\nchecked 1120 coordinates\n" |

#### gpu-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| buffer_cpp17 | examples/buffer_layout.cpp | c++17 | "alias 11 pointer 20\nconst views 11 11\narray extent 3\nsum 62\ndistance 3\nspan needs C++20\npitch 18 allocation 54\ncorrect byte 25 value 61\npacked byte 22 value 56\npadding intact true\n" |
| buffer_cpp20 | examples/buffer_layout.cpp | c++20 | "alias 11 pointer 20\nconst views 11 11\narray extent 3\nsum 62\ndistance 3\nspan tail 2 20\npitch 18 allocation 54\ncorrect byte 25 value 61\npacked byte 22 value 56\npadding intact true\n" |
| gpu_index_model | examples/gpu_index_model.cpp | c++17 | "groups 4 3 1\nactive 91 padded 53\ncovered once true\n" |
| handoff_model | examples/handoff_model.cpp | c++17 | "missing kernel 0-4 result complete 6 dependencies false\nwaited kernel 3-7 result complete 9 dependencies true\nat 2 host input reusable false device input reusable false host output ready false\nat 3 host input reusable true device input reusable false host output ready false\nat 7 host input reusable true device input reusable true host output ready false\nat 9 host input reusable true device input reusable true host output ready true\n" |

#### move-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| value_categories | examples/value_categories.cpp | c++17 | "frame: mutable lvalue\nfixed: const view\ntemporary: rvalue overload\nmove(frame): rvalue overload\nnamed Frame&&: mutable lvalue\nmove(named): rvalue overload\nmove(fixed): const view\nids unchanged 7 8 9\n" |
| sequencing_defined | examples/sequencing_defined.cpp | c++17 | "list 0 1 i 2\nshort circuit false i 2\ncomma 30 i 3\nassignment 9 0 9 index 1\n" |
| argument_order | examples/argument_order.cpp | c++17 | ["0 1\nafter 2\n", "1 0\nafter 2\n"] |
| copy_move_trace | examples/copy_move_trace.cpp | c++17 | "construct 7\ncopy 7\nmove 7\nstate -1 7 7\ncopy assign 7\nmove assign 7\nconstruct 9\ncopy 9\nconst source 9 target 9\ndestroy 9\ndestroy 9\ndestroy 7\ndestroy -1\ndestroy -1\n" |
| elision_required | examples/elision_required.cpp | c++17 | "construct 7\nready\ndestroy\n" |
| move_if_noexcept | examples/move_if_noexcept.cpp | c++17 | "nothrow false true\nRisky copy\nSafe move\nRisky move\n" |

#### optimization-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| optimizer_steps.cpp-c++17 | examples/optimizer_steps.cpp | c++17 | "1 old 4.000000 g 3.000000 m 0.300000 v 0.009000 decay 0.080000 new 3.820000\n2 old 3.820000 g 2.820000 m 0.552000 v 0.016943 decay 0.076400 new 3.643809\n3 old 3.643809 g 2.643809 m 0.761181 v 0.023916 decay 0.072876 new 3.471503\n4 old 3.471503 g 2.471503 m 0.932213 v 0.030001 decay 0.069430 new 3.303167\n5 old 3.303167 g 2.303167 m 1.069309 v 0.035275 decay 0.066063 new 3.138894\n" |
| optimizer_steps.cpp-c++20 | examples/optimizer_steps.cpp | c++20 | "1 old 4.000000 g 3.000000 m 0.300000 v 0.009000 decay 0.080000 new 3.820000\n2 old 3.820000 g 2.820000 m 0.552000 v 0.016943 decay 0.076400 new 3.643809\n3 old 3.643809 g 2.643809 m 0.761181 v 0.023916 decay 0.072876 new 3.471503\n4 old 3.471503 g 2.471503 m 0.932213 v 0.030001 decay 0.069430 new 3.303167\n5 old 3.303167 g 2.303167 m 1.069309 v 0.035275 decay 0.066063 new 3.138894\n" |
| regression_losses.cpp-c++17 | examples/regression_losses.cpp | c++17 | "residual 3.000000\nmse 9.000000 gradient 6.000000\nmae 3.000000 gradient convention 1.000000\nhuber 4.000000 gradient 2.000000\nsmoothl1 2.000000 gradient 1.000000\nhuber finite difference 2.000000\n" |
| regression_losses.cpp-c++20 | examples/regression_losses.cpp | c++20 | "residual 3.000000\nmse 9.000000 gradient 6.000000\nmae 3.000000 gradient convention 1.000000\nhuber 4.000000 gradient 2.000000\nsmoothl1 2.000000 gradient 1.000000\nhuber finite difference 2.000000\n" |
| learning_rate.cpp-c++17 | examples/learning_rate.cpp | c++17 | "0 rate 0.066667 before 4.000000 after 3.800000\n1 rate 0.133333 before 3.800000 after 3.426667\n2 rate 0.200000 before 3.426667 after 2.941333\n3 rate 0.200000 before 2.941333 after 2.553067\n4 rate 0.198098 before 2.553067 after 2.245408\n5 rate 0.192464 before 2.245408 after 2.005711\n6 rate 0.183315 before 2.005711 after 1.821349\n7 rate 0.171004 before 1.821349 after 1.680895\n8 rate 0.156001 before 1.680895 after 1.574675\n9 rate 0.138886 before 1.574675 after 1.494861\n10 rate 0.120314 before 1.494861 after 1.435322\n11 rate 0.101000 before 1.435322 after 1.391354\n12 rate 0.081686 before 1.391354 after 1.359386\n13 rate 0.063114 before 1.359386 after 1.336704\n14 rate 0.045999 before 1.336704 after 1.321216\n15 rate 0.030996 before 1.321216 after 1.311259\n16 rate 0.018685 before 1.311259 after 1.305444\n17 rate 0.009536 before 1.305444 after 1.302531\n18 rate 0.003902 before 1.302531 after 1.301350\n19 rate 0.002000 before 1.301350 after 1.300748\n" |
| learning_rate.cpp-c++20 | examples/learning_rate.cpp | c++20 | "0 rate 0.066667 before 4.000000 after 3.800000\n1 rate 0.133333 before 3.800000 after 3.426667\n2 rate 0.200000 before 3.426667 after 2.941333\n3 rate 0.200000 before 2.941333 after 2.553067\n4 rate 0.198098 before 2.553067 after 2.245408\n5 rate 0.192464 before 2.245408 after 2.005711\n6 rate 0.183315 before 2.005711 after 1.821349\n7 rate 0.171004 before 1.821349 after 1.680895\n8 rate 0.156001 before 1.680895 after 1.574675\n9 rate 0.138886 before 1.574675 after 1.494861\n10 rate 0.120314 before 1.494861 after 1.435322\n11 rate 0.101000 before 1.435322 after 1.391354\n12 rate 0.081686 before 1.391354 after 1.359386\n13 rate 0.063114 before 1.359386 after 1.336704\n14 rate 0.045999 before 1.336704 after 1.321216\n15 rate 0.030996 before 1.321216 after 1.311259\n16 rate 0.018685 before 1.311259 after 1.305444\n17 rate 0.009536 before 1.305444 after 1.302531\n18 rate 0.003902 before 1.302531 after 1.301350\n19 rate 0.002000 before 1.301350 after 1.300748\n" |

#### ownership-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| ownership-c++17 | examples/ownership_handles.cpp | c++17 | "acquire 7\nsource empty 1 borrow 7\nreturn 7\ndestroy 7\nacquire 8\nowners 2\nlocked 8\ndestroy 8\nexpired 1\nnode destroyed\nnode destroyed\n" |
| ownership-c++20 | examples/ownership_handles.cpp | c++20 | "acquire 7\nsource empty 1 borrow 7\nreturn 7\ndestroy 7\nacquire 8\nowners 2\nlocked 8\ndestroy 8\nexpired 1\nnode destroyed\nnode destroyed\n" |
| pool-c++17 | examples/frame_pool.cpp | c++17 | "slots 0 1 full -1\nreturns 3 all free\n" |
| pool-c++20 | examples/frame_pool.cpp | c++20 | "slots 0 1 full -1\nreturns 3 all free\n" |

#### selection-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| detection-reduce-c++17 | examples/detection_reduce.cpp | c++17 | "1 90 1\n2 95 2\nchecked 1365 reductions\n" |
| detection-reduce-c++20 | examples/detection_reduce.cpp | c++20 | "1 90 1\n2 95 2\nchecked 1365 reductions\n" |
| top-k-selection-c++17 | examples/top_k.cpp | c++17 | "9 9 8 \nchecked 8201 selections\n" |
| top-k-selection-c++20 | examples/top_k.cpp | c++20 | "9 9 8 \nchecked 8201 selections\n" |

#### toolchain-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| c-linkage-c++17 | examples/c_linkage.cpp | c++17 | "C linkage result 42\n" |
| c-linkage-c++20 | examples/c_linkage.cpp | c++20 | "C linkage result 42\n" |
| build-targets-c++17 | examples/build_target_model.cpp | c++17 | "host adapter -> core: 100\n" |
| build-targets-c++20 | examples/build_target_model.cpp | c++20 | "host adapter -> core: 100\n" |
| optimizer-contract-c++17 | examples/optimizer_contract.cpp | c++17 | "checked 1001 bounded sums\n" |
| optimizer-contract-c++20 | examples/optimizer_contract.cpp | c++20 | "checked 1001 bounded sums\n" |
| contention-reclamation-c++17 | examples/contention_model.cpp | c++17 | "result 4000 shared updates 4000 merge inputs 4\n" |
| contention-reclamation-c++20 | examples/contention_model.cpp | c++20 | "result 4000 shared updates 4000 merge inputs 4\n" |

#### training-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| activations-c++17 | examples/activations.cpp | c++17 | "sigmoid 0.119203 derivative 0.104994\ntanh -0.964028 derivative 0.070651\nrelu 0.000000 backward convention 0\nsilu -0.238406 derivative -0.090784\nsilu upstream 3.000000 input gradient -0.272353\nsilu finite difference -0.090784\nleakyrelu -0.200000 derivative convention 0.100000\nelu -0.864665 derivative 0.135335\nsoftplus 0.126928 derivative 0.119203\ngelu tanh approximation -0.045402 derivative -0.086099\nmish -0.252501 derivative -0.108355\n" |
| activations-c++20 | examples/activations.cpp | c++20 | "sigmoid 0.119203 derivative 0.104994\ntanh -0.964028 derivative 0.070651\nrelu 0.000000 backward convention 0\nsilu -0.238406 derivative -0.090784\nsilu upstream 3.000000 input gradient -0.272353\nsilu finite difference -0.090784\nleakyrelu -0.200000 derivative convention 0.100000\nelu -0.864665 derivative 0.135335\nsoftplus 0.126928 derivative 0.119203\ngelu tanh approximation -0.045402 derivative -0.086099\nmish -0.252501 derivative -0.108355\n" |
| classification_loss-c++17 | examples/classification_loss.cpp | c++17 | "binary probability 0.880797 loss 0.126928 gradient -0.119203\ncategorical loss 0.241311\nclass 0 probability 0.039113 gradient 0.039113\nclass 1 probability 0.785597 gradient -0.214403\nclass 2 probability 0.175290 gradient 0.175290\nwrong extreme binary loss 1000.000000\n" |
| classification_loss-c++20 | examples/classification_loss.cpp | c++20 | "binary probability 0.880797 loss 0.126928 gradient -0.119203\ncategorical loss 0.241311\nclass 0 probability 0.039113 gradient 0.039113\nclass 1 probability 0.785597 gradient -0.214403\nclass 2 probability 0.175290 gradient 0.175290\nwrong extreme binary loss 1000.000000\n" |

#### vision-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| pixel_formats | examples/pixel_formats.cpp | c++17 | "NV12 offsets 8 26 27\nYUV 100 90 180\nRGB 181 70 21\nshared chroma true\nUYVY luma 100 120\nbad plane rejected true\nbad coordinate rejected true\npadding unchanged true\n" |
| tensor_layout | examples/tensor_layout.cpp | c++17 | "source 3 destination 1\ncorrect 25 reshape-only 80\nnormalized -1.608\ntranspose(2,1) 5\nalias changed storage[1] 99\nchannel mean 0.400 wrong trailing mean 0.300\npermutation preserved values true\n" |
| convolution | examples/convolution.cpp | c++17 | "output 4 3 3\nweights 72 dense MACs 648\nfirst channel -5 8 5 -5 0 -5 5 -10 9\nother group unchanged true\nbad group rejected true\n" |
| pooling | examples/pooling.cpp | c++17 | "max 6 6 2 4\nindices 5 6 9 10\naverage -0.75 -0.50 -4.75 2.00\ncorner avg exclude -4.00 include -1.00\ncorner max -4.00 wrong zero-pad max 0\nselected max gradient index 5 value 1.00\nunpool original[0] -4.00 reconstructed[0] 0.00\nadaptive intervals [0,2) [1,3) [2,4)\n" |
| resampling | examples/resampling.cpp | c++17 | "nearest mean 0.000 area mean 0.500\nhalf-pixel source x 0.500\nresized 640 480 padding 0 80\nmodel box 100.000 130.000 300.000 280.000\noriginal box 100.000 50.000 300.000 200.000\n" |

#### windows-fixtures.json

| Case | Source | Standard | Expected output / allowed outputs |
|---|---|---|---|
| timestamp-window-c++17 | examples/window_counts.cpp | c++17 | "1 2 3 3 2 \nchecked 5465 windows\n" |
| timestamp-window-c++20 | examples/window_counts.cpp | c++20 | "1 2 3 3 2 \nchecked 5465 windows\n" |
| bounded-ring-c++17 | examples/bounded_ring.cpp | c++17 | "full accepts 0\npop 10\n20 30 40 \nchecked 49152 queue operations\n" |
| bounded-ring-c++20 | examples/bounded_ring.cpp | c++20 | "full accepts 0\npop 10\n20 30 40 \nchecked 49152 queue operations\n" |

### Native acceptance case outcomes

| Case | Mode / standard | Expected category | Recorded pass |
|---|---|---|---|
| contracts | debug / c++17 | Successful executable contract checks | True |
| contracts | release / c++17 | Successful executable contract checks | True |
| contracts | debug / c++20 | Successful executable contract checks | True |
| contracts | release / c++20 | Successful executable contract checks | True |
| ascending-DP-mutation | — / C++20 rejection or C++17 mutation | regression failure | True |
| narrowing | — / C++20 rejection or C++17 mutation | compile rejection | True |
| ambiguous_overload | — / C++20 rejection or C++17 mutation | compile rejection | True |
| explicit_conversion | — / C++20 rejection or C++17 mutation | compile rejection | True |
| copy_unique | — / C++20 rejection or C++17 mutation | compile rejection | True |
| missing_typename | — / C++20 rejection or C++17 mutation | compile rejection | True |
| partial_function_specialization | — / C++20 rejection or C++17 mutation | compile rejection | True |
| immediate_runtime | — / C++20 rejection or C++17 mutation | compile rejection | True |
| concept_rejection | — / C++20 rejection or C++17 mutation | compile rejection | True |
| ambiguous_base | — / C++20 rejection or C++17 mutation | compile rejection | True |

### Evidence and audit files

- `project/CPP_ACCEPTANCE.md`
- `project/CPP_BROWSER_FINAL.md`
- `project/advanced-compiler-results.json`
- `project/advanced-native-results.json`
- `project/algorithms-compiler-results.json`
- `project/all-cpp-native-review.json`
- `project/batch20-compiler-results.json`
- `project/batch25-compiler-results.json`
- `project/batch28-compiler-results.json`
- `project/batch31-compiler-results.json`
- `project/batch34-compiler-results.json`
- `project/build-native-results.json`
- `project/compiler-experiment-results.json`
- `project/compiler-test-results.json`
- `project/concurrency-native-results.json`
- `project/construct-compiler-results.json`
- `project/construction-native-results.json`
- `project/containers-compiler-results.json`
- `project/cpp-acceptance-results.json`
- `project/cpp-acceptance.json`
- `project/cpp-block-review-results.json`
- `project/cpp-compiler-results.json`
- `project/cpp-native-results.json`
- `project/deeper-exercise-results.json`
- `project/dp-compiler-results.json`
- `project/functions-compiler-results.json`
- `project/functions-rejection-results.json`
- `project/gapfix-compiler-results.json`
- `project/gapfix-native-results.json`
- `project/gpu-compiler-results.json`
- `project/gpu-native-results.json`
- `project/move-compiler-results.json`
- `project/move-native-results.json`
- `project/optimization-compiler-results.json`
- `project/optimizer-native-evidence.json`
- `project/ownership-compiler-results.json`
- `project/selection-compiler-results.json`
- `project/toolchain-compiler-results.json`
- `project/toolchain-gap-results.json`
- `project/toolchain-manifest.json`
- `project/training-compiler-results.json`
- `project/vision-compiler-results.json`
- `project/vision-native-results.json`
- `project/windows-compiler-results.json`
- `project/workload-evidence.json`

## Appendix E — retained detailed master-plan requirements

The following original requirements are retained to avoid losing fine-grained subject depth, board tracks, projects, research treatment and reference mappings. Earlier “proposed” implementation choices yield to the actual architecture described above. Historical scheduling/next-step notes do not override the current AI-first priority or the offline deferral. Original plan section numbers are preserved for cross-references.

## 1. Purpose and priorities

Build a durable personal engineering reference and interactive learning environment that connects C++, embedded Linux, camera systems, computer vision, perception, AI deployment and heterogeneous computing. It should help Aditya understand a concept from first principles, change a small example, inspect the outcome, diagnose a production failure, and revise the same topic before an interview.

The center of gravity is production C++ and embedded perception. Existing experience with Jetson, V4L2, DMA-BUF/EGL/CUDA, multi-camera surround view, DMS, TensorRT and testing supplies motivating examples. Coverage must still explain prerequisites rather than assume that practical familiarity means every underlying concept is clear.

The home Mac is useful for portable C++, mathematics, browser experiments and some host tools. Target Linux and board labs need their own environments. Access to Qualcomm and Renesas hardware is not assumed. Their exact board/carrier, BSP, SDK and documentation access will be recorded before runnable board-specific instructions are written.

### Depth priorities

| Depth | Areas | Intended outcome |
|---|---|---|
| Highest | C++ semantics and internals; ownership; concurrency; Linux/camera memory flow; CV/perception; inference optimization; GPU kernels | Explain the mechanism, implement it, debug it, measure it and defend a design choice |
| Substantial | Camera physics and ISP; embedded Linux/drivers; Jetson, IQ-9075 and R-Car V4H; graphics/compute interop; protocols; testing; system design | Build and troubleshoot realistic subsystems using documented platform constraints |
| Supporting | ROS 2; robotics mathematics; simulation; DSA; cloud/data handling | Connect surrounding systems without turning the site into unrelated courses |
| Compact but accurate | Voice pipelines; LLMs, VLMs and generative AI | Understand architecture, deployment costs and links to perception; avoid displacing the core tracks |

The 5–7-year usefulness goal means stable fundamentals, reproducible examples and maintainable version notes. It does not mean freezing today's SDK commands or claiming a finished encyclopedia of every technology.

## 2. Requirements that will govern the build

| ID | Requirement | Acceptance evidence |
|---|---|---|
| R01 | Open the core product by double-clicking index.html | Test the release through file URLs with network disabled; lessons, navigation, search and core visualizations work |
| R02 | Publish the same core later on GitHub Pages | Test a repository subpath, relative assets, hash routes and reloads; no required server application |
| R03 | Simple explanation plus real technical depth | Every substantial lesson has intuition, mechanism, assumptions, a worked example and failure cases |
| R04 | Immediate revision | Each completed lesson has a short recall card and a five-minute review; neither replaces the deep lesson |
| R05 | Editable code and honest output | Show real compiler output where supported; identify walkthroughs, simulations and recorded output explicitly |
| R06 | Strong C++ coverage | Use the chapter checklist in section 6 and a versioned compiler/standard matrix |
| R07 | Visual understanding | Use a diagram or interactive experiment where it explains behavior; include a static explanation/fallback |
| R08 | Coherent navigation | Persistent place in the path, breadcrumbs, prerequisites, previous/next and search; links preserve orientation |
| R09 | Day/night and responsive layouts | Light/dark/system modes, keyboard access, zoom checks, contained code/table scrolling |
| R10 | Real systems and board relevance | Connect concepts to the three board tracks and to end-to-end projects |
| R11 | Source reliability | Distinguish language guarantees, implementation behavior, measured observations and explanatory models |
| R12 | Reproducible examples | Retain source, dependency versions, compiler flags, test commands and evidence |
| R13 | No required account, API key or cloud bill | Core study experience is local; optional integrations are clearly separate |
| R14 | Continuity across sessions | Persist a project checkpoint, decisions, completed work, unresolved issues and the exact next task |
| R15 | Maintainability | Stable topic IDs, dependency links, source records, migrations and tested release packages |
| R16 | Breadth without empty placeholders | Mark planned material as planned; a topic is not complete because it has a card or a definition |
| R17 | Original teaching and reusable assets | Write fresh explanations and examples; record licenses for third-party code, media and datasets |
| R18 | Exportable personal state | Export/import notes, bookmarks and progress; browser storage is convenience, not the only copy |
| R19 | Explicit subtopic coverage | Map the leaf concepts in sections 24–29 to explanations, comparisons, examples and checks; a broad title does not establish completion |
| R20 | Independent GPU and multimedia depth | Provide full CUDA/OpenCL/GL/GLES/EGL/Vulkan and GStreamer sequences with supported native labs, not just API comparisons |

## 3. Initial reference review

The ten supplied PDFs total **663 physical pages**. Text was extracted from all ten; contents/opening sections and representative body sections were inspected. Three representative pages were also rendered to inspect presentation. This is a structural planning review, not a line-by-line technical audit or certification of all examples.

| Reference | Physical pages | Use in planning |
|---|---:|---|
| [CameraSystems_Handbook.pdf](https://chatgpt.com/library?file_id=libfile_cceba2eaece081918d0dbd5b3ee4654f&account_id=personal) | 196 | Camera pipeline, optics, sensor interfaces, kernel and platform coverage |
| [LiDAR_Object_Detection_Book.pdf](https://chatgpt.com/library?file_id=libfile_85e3fc12a8e08191a37075ade91f2fec&account_id=personal) | 66 | Point-cloud representations, detection, geometry and approachable visual explanation |
| [perception_book.pdf](https://chatgpt.com/library?file_id=libfile_e2b16d53105c8191ac64435aacd26e73&account_id=personal) | 105 | Cross-domain perception, DMS, tracking and deployment connections |
| [AIML 3.pdf](https://chatgpt.com/library?file_id=libfile_7697e099cad88191a3cc8c762543891b&account_id=personal) | 20 | AI/ML topic checklist and formula/revision patterns |
| [Computer Vision 2.pdf](https://chatgpt.com/library?file_id=libfile_240196ddc46c8191b868f0a99220a6a5&account_id=personal) | 21 | Optics, ISP, image processing and platform-related topic inventory |
| [CPP + EXTRA BOOK PART 2(1).pdf](https://chatgpt.com/library?file_id=libfile_26dec45202d08191a99d4d9fb6d1c06a&account_id=personal) | 93 | Modern library, concurrency, compiler/runtime and embedded C++ coverage |
| [CPP BOOK PART 1(1).pdf](https://chatgpt.com/library?file_id=libfile_80b383f4a64c8191aa6b2749cd167f61&account_id=personal) | 105 | C++ foundations, lifetime, object model and standard-library progression |
| [Embedded 4.pdf](https://chatgpt.com/library?file_id=libfile_ea0d57dac97881919c820edbf99d988d&account_id=personal) | 24 | Architecture, memory, boot, Linux and driver topic checklist |
| [Maths,Physics and camera 1.pdf](https://chatgpt.com/library?file_id=libfile_afa994a770b08191add26630afa1788c&account_id=personal) | 16 | Mathematics/physics prerequisites and intuition-first teaching |
| [Miscellaneous 5.pdf](https://chatgpt.com/library?file_id=libfile_5917c65e867c8191996ac4eefecb625d&account_id=personal) | 17 | DSA, graphics, GPU and systems connections |

### What should improve beyond the PDFs

- Convert broad, compressed reference coverage into prerequisite-aware lessons with observable experiments.
- Replace encoding damage, cramped examples and ambiguous diagrams with consistent typography and tested responsive components.
- Add a common vocabulary across camera geometry, tensor layouts, memory layouts, concurrency and deployment.
- Add diagnosis: symptoms, plausible causes, a discriminating measurement, the fix and a regression test.
- Verify technical details independently instead of copying assertions because they appear in a reference.
- Connect formulas to units, physical assumptions, valid ranges, a numerical example and a counterexample.
- Distinguish approximate educational timings from actual benchmark measurements.

One sampled issue illustrates the need for an audit: physical page 9 of C++ Part 1 labels `int8_t x = 127; x = x + 1;` simply as signed-overflow undefined behavior. The addition uses integer promotion, so the addition itself does not overflow int; conversion back to the narrow signed type is a separate, standard-version-sensitive question. The current C++ draft specifies integral conversion using congruence modulo the destination width. The new site must distinguish this from actual arithmetic overflow in `int`. This is an example of a correction needed, not a judgment on every page. See source S10.

### Intake method

The additional intake is recorded in section 20. For each new reference: record filename and page count; inspect structure and samples; map topics to existing IDs; record useful examples, gaps and questionable claims; then update the plan. Repeated coverage should improve one canonical lesson rather than create duplicate chapters. New books are reference inputs, not the limit of the curriculum.

## 4. One connected learning model

Use a recurring system: a vehicle or robot receives sensor measurements, transforms them, decides what they mean, and delivers a time-bounded result.

The journey is: physical scene → sensing and timestamps → transport → memory and ownership → preprocessing → inference/algorithms → tracking/fusion → application decision → output and observability. Reliability, timing and tests apply across the journey.

Examples return to the same ideas:

- A buffer lifetime bug connects RAII, asynchronous GPU execution, DMA-BUF ownership and corrupt frames.
- A wrong detection location connects letterboxing, coordinate transforms, tensor decoding and rendering.
- A stuttering display connects queue depth, backpressure, fences, synchronization and frame age.
- A low-light failure connects exposure, motion blur, ISP processing, dataset distribution and confidence calibration.
- A model port connects operator support, quantization, tensor layouts, compiler lowering and backend fallback.

Teach in clear English, with short familiar analogies. A small Hinglish intuition note can be useful when it clarifies an idea, but code, terms, units and mathematical notation remain consistent. Every analogy must state where it stops matching the real mechanism.

## 5. Lesson contract: short to deep, in the same place

Each substantial lesson has these parts. Small lessons can combine adjacent parts without padding.

| Layer | Contents | Reader's question |
|---|---|---|
| Recall | One sentence, key rule, formula or code pattern, common trap | What do I need to remember immediately? |
| Intuition | Concrete analogy and diagram | Why does this exist? |
| Mechanism | Precise definitions, state/data flow and assumptions | What actually happens? |
| Worked example | Tiny numbers or a complete small program | Can I follow every step? |
| Experiment | Editable code or sliders; reset, compare and stop | What changes when I change this? |
| Production connection | Camera, GPU, robotics or systems example | Where does this matter in my work? |
| Debugging | Deliberate fault, observed symptom, investigation and repair | How do I recognize and fix failure? |
| Deeper details | ABI, math derivation, complexity, memory order or hardware conditions | What does an experienced engineer need to know? |
| Practice | Prediction, implementation, diagnosis and design questions | Can I use it independently? |
| Interview | Concise answer, follow-ups, misconception and tradeoff | Can I explain it under pressure? |
| Evidence | Sources, versions, execution mode, validation date and limitations | What is guaranteed and what was observed? |

A formula card must include symbols and units, assumptions, a worked substitution, sensitivity to one input, a memory aid derived from the meaning, and a case where the formula does not apply. An example is focal length/FOV: the rectilinear model must not be silently applied to every fisheye projection.

A code card must include a complete executable example or explicitly identify an excerpt; compiler/standard/target; explanation of important lines; output conditions; modifications to try; tests; and a link to the relevant real system. Undefined behavior examples must say that there is no portable expected output. Unspecified ordering must not be taught as one guaranteed trace.

## 6. C++: the deepest curriculum

C++17 is the initial production baseline. C++20/23 additions get explicit badges and compiler/library support notes. Later standards are a maintained extension track, with availability verified before claims are made. Explain standard semantics separately from typical ABI implementation.

| Unit | Scope | Required experiment or engineering connection |
|---|---|---|
| CPP-01 | Source, translation units, preprocessing, compiling, assembling, linking, loading | Break and repair compile versus link errors; inspect artifacts |
| CPP-02 | Binary/hex, signedness, promotions, conversions, overflow, bit operations | Predict types as well as values; decode a sensor field |
| CPP-03 | Fundamental types, qualifiers, initialization, narrowing, auto, decltype | Compare initialization forms and deduced types |
| CPP-04 | Scope, names, linkage, storage duration and lifetime | Trace which objects exist at each point |
| CPP-05 | Pointers, references, arrays, decay, spans and const combinations | Draw ownership/aliasing; distinguish a pointer from its pointee |
| CPP-06 | Expressions, sequencing, evaluation order and value categories | Classify lvalues/xvalues/prvalues; reject invalid output questions |
| CPP-07 | Functions, overload resolution, conversions, defaults and lambdas | Explain which overload wins and what a capture owns |
| CPP-08 | Classes, access, invariants, construction, delegation and destruction | Trace member/base initialization and cleanup on failure |
| CPP-09 | Copy/move operations, rule of zero/five, elision and noexcept | Instrument copies/moves; explain that std::move is a cast |
| CPP-10 | RAII, unique/shared/weak ownership, custom deleters and cycles | Implement an fd wrapper and a frame-buffer owner |
| CPP-11 | Allocation, alignment, object representation, padding and pools | Inspect layout without treating one layout as universal |
| CPP-12 | Inheritance, overriding/hiding, dynamic dispatch and slicing | Modify virtual qualifiers and pointer/reference use |
| CPP-13 | Virtual destruction, pure virtual functions, abstract types and constructor dispatch | Predict legal traces; detect unsafe deletion patterns |
| CPP-14 | Multiple/virtual inheritance, casts, RTTI and typical ABI structures | Explain adjustments; label vptr/vtable visualizations as ABI models |
| CPP-15 | Error handling, exceptions, stack unwinding and guarantees | Test partial construction and strong/basic guarantees |
| CPP-16 | Templates, deduction, specialization, dependent names and instantiation | Read a diagnostic from cause to template context |
| CPP-17 | SFINAE, constraints/concepts, traits, constexpr and consteval | Express requirements without accidental overload ambiguity |
| CPP-18 | Vector/string/deque/list/associative containers and invalidation | Trigger then fix a dangling reference; measure allocations |
| CPP-19 | Iterators, algorithms, comparators, ranges and views | Contrast lazy evaluation with materialization and lifetime hazards |
| CPP-20 | Optional, variant, expected, span, string_view, chrono and utility types | Model missing data and time units explicitly |
| CPP-21 | Threads, jthread, cancellation, mutexes, condition variables and deadlock | Build and stop a producer-consumer pipeline correctly |
| CPP-22 | Atomics, happens-before, acquire/release, relaxed order and fences | Explain a bounded SPSC queue before measuring it |
| CPP-23 | False sharing, contention, lock-free progress and reclamation | Distinguish thread safety from scalability and lifetime safety |
| CPP-24 | Futures, async, thread pools, executors and coroutines | Trace suspension, cancellation and ownership across asynchronous work |
| CPP-25 | ODR, symbols, ELF, static/shared libraries, ABI and C interoperability | Diagnose unresolved symbols and ABI mismatches |
| CPP-26 | Optimizer model, inlining, vectorization, LTO/PGO and assembly | Explain generated code with exact build settings |
| CPP-27 | CMake targets, dependency boundaries, cross compilation and packaging | Build portable host logic with board-specific adapters |
| CPP-28 | Design patterns, API design and testability | Compare strategy, adapter, factory, observer and state designs in a camera service |
| CPP-29 | High-performance C++: layouts, allocation policy and data-oriented design | Compare AoS/SoA and pooling with workload-specific evidence |
| CPP-30 | Code review, refactoring, debugging and output prediction | Diagnose a realistic bug; provide a minimal regression |

Additional specialist lessons belong under these units: perfect forwarding, reference collapsing, initializer_list behavior, aggregate rules, friendship, ADL, name lookup, alignment-aware allocation, placement construction, strict aliasing, provenance/lifetime caveats, type erasure, CRTP, pImpl, polymorphic allocators, iterator categories, allocator propagation, exception ABI, static initialization order and shared-library boundaries. They must not disappear into one summary paragraph.

The object-model sequence deserves several separate lessons: ordinary base/derived objects; pointers/references; slicing; virtual and nonvirtual calls; construction/destruction; pure virtual/abstract behavior; stack/heap ownership; arrays; multiple inheritance; and undefined behavior. Each changes one variable at a time.

## 7. Connected curriculum beyond C++

These are curriculum groups, not promises that one short page can cover an entire group.

### SYS — computer architecture and embedded foundations

Binary representation, floating point, endianness, alignment, CPU pipelines, branches, out-of-order execution, SIMD/NEON, caches, coherency, virtual memory, MMU/TLB, IOMMU, DDR bandwidth, interrupts, timers, DMA, MMIO, barriers, power and thermal constraints. Differentiate MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/DLA and programmable versus fixed-function acceleration. Include basic electronics needed to reason about voltage levels, pull-ups, termination, clocks and reset.

Outcome: inspect a data path, estimate its memory traffic, and distinguish an address, a physical buffer, a mapping and ownership.

### LNX — Linux user space, kernel and embedded Linux

Processes/threads, file descriptors, syscalls, signals, virtual memory, mmap, blocking/nonblocking I/O, poll/epoll, eventfd/timerfd, pipes, Unix sockets, shared memory, permissions, scheduling, priority inversion and real-time constraints. Explain syscall versus function call, context switch versus mode switch and why averages are insufficient for deadlines.

Boot chain, device tree, kernel configuration/modules, driver probe/lifetime, platform and character drivers, sysfs/debugfs, DMA APIs, interrupts/workqueues, synchronization contexts, suspend/resume, clocks/regulators and error unwinding. Add Yocto/BitBake/Buildroot concepts, root filesystem, cross toolchains, systemd, tracing and firmware deployment. Separate upstream kernel behavior from vendor BSP behavior; historical mechanisms get an explicit historical label.

Outcome: build a small user-space acquisition tool, trace a failing syscall, then understand how a driver and device description enable it.

### MATH — engineering mathematics and numerical methods

Units, vectors, dot/cross products, matrices, basis changes, rank, determinants, eigenvectors/SVD, least squares, conditioning, derivatives, gradients, Jacobians/Hessians, chain rule, integration, optimization, probability/Bayes, distributions, covariance, entropy and uncertainty propagation. Sampling, aliasing, convolution/correlation, Fourier concepts and basic filtering.

Use image coordinates, calibration, pose, gradients, tracking and performance models as applications. Teach rotations, homogeneous transforms, quaternions and SE(3) with declared frame direction and conventions. Add numerical stability, float precision and accumulation error rather than relying on symbolic formulas alone.

### CAM — camera physics, optics and sensor families

Light, exposure, photodiodes, CMOS/CCD distinctions, sensor readout, rolling/global shutter, focal length, FOV, aperture, depth of field, diffraction, MTF, distortion, vignetting, chief ray angle, noise, SNR, saturation, HDR and dynamic range. Monocular/stereo/fisheye/RGB-IR/thermal/event/depth cameras; structured light and ToF depth principles.

Camera selection is a tradeoff involving illumination, motion, working distance, resolution, shutter, optics, interface, power and compute. Include calibration targets, intrinsics/extrinsics, reprojection error, fisheye models and uncertainty. Cover major sensor families relevant to embedded perception; do not claim an exhaustive catalog of every commercial sensor.

### ISP — image signal processing and color

RAW packing and bit depth; black-level and defect correction; lens shading; demosaicing; denoising; HDR merge; white balance; color correction; tone/gamma; sharpening; AE/AWB/AF control loops. Explain that actual stage order and available blocks vary by sensor and ISP.

RGB/BGR/YUV/YCbCr, UYVY/YUYV/NV12/I420, chroma subsampling and siting, range, color matrices, stride/pitch, planes and padding. Show how a valid buffer can still be misinterpreted. Connect ISP tuning and exposure to training/inference distribution shift.

### CAP — camera interfaces and acquisition pipelines

I2C/CCI control, MIPI CSI-2 and PHY concepts, virtual channels, GMSL/FPD-Link serializers/deserializers, synchronization/triggering and timestamps. Media controller graph, subdevices, V4L2 formats/controls, MMAP/USERPTR/DMA-BUF, import/export roles, allocator selection, buffer lifetime and fences. GStreamer caps negotiation, queues, timestamps, appsink/appsrc and plugin-induced copies.

Use the user's four-fisheye pipeline as a running example. Define buffer state transitions; track ownership and device completion; handle hot-unplug, timeout, partial stream failure and shutdown. Zero-copy claims require evidence at every boundary and do not imply zero processing or zero memory traffic.

### CV — classical computer vision

Image memory, neighborhood operations, convolution, interpolation, resizing, gradients, morphology, connected components, histograms/CLAHE, pyramids, corners, ORB/SIFT-style descriptors, matching, RANSAC, homography, optical flow, stereo geometry/disparity, PnP, rectification, calibration and pose estimation. Include robustness to illumination and degeneracy.

Implement a small version to understand the algorithm, then compare a library implementation and its border/precision/layout choices. Surround view covers ground-plane mappings, bowl projections, seams/blending, exposure mismatch and parallax limits.

### ML — machine-learning foundations

Supervised/unsupervised/semi-supervised/self-supervised learning, regression/classification/clustering, trees/ensembles, SVM, kNN, PCA, bias/variance, regularization, optimization and probabilistic interpretation. Training/validation/test separation by drive/person/device; leakage, imbalance, labeling quality, augmentation, active learning, domain adaptation and uncertainty/calibration.

Reinforcement learning is a focused adjacent unit: MDPs, state/action/reward, policy/value, exploration, credit assignment and simulation-to-real limitations. Keep its role distinct from ordinary supervised perception.

### DL — deep learning, CNNs and vision transformers

Tensors, broadcasting/layout, autograd, forward/backward graphs, losses, activations, initialization, optimizers, schedules, normalization, residual connections, dropout and numerical stability. Convolution shapes, padding/stride/dilation/groups/depthwise convolution, pooling, receptive field and parameter/FLOP/memory cost.

CNN architecture families explain the problem each introduced technique solves. Vision transformers cover patches/tokens, positional information, attention/QKV, heads, residual/normalization structure, computational cost, hierarchical/window variants and CNN comparisons. Include detection/segmentation/depth/pose heads, training/inference mode, reproducibility and ablations.

### PER — perception, tracking and fusion

Detection/classification/semantic-instance-panoptic segmentation, depth, optical flow, keypoints, 3D perception and occupancy. YOLO-family lessons are version-specific: head structure, loss, assignment, decode, anchor-based/free distinctions, letterboxing, thresholds, NMS or its absence, metrics and deployment. Never assume all releases share one graph.

Tracking covers association, gating, Kalman/EKF/UKF principles, track lifecycle, occlusion and ID switches. Multi-camera/ LiDAR/radar/IMU/GNSS fusion covers coordinates, calibration, time alignment, measurement models, covariance, early/mid/late fusion and missing-sensor behavior. DMS covers face detection/recognition, landmarks, head pose, gaze, temporal eye closure, phone detection, confidence and alert logic. Evaluate false alerts and failure conditions rather than giving thresholds universal safety meaning.

### LID — LiDAR, radar and spatial data

Time-of-flight, scanning patterns, point-cloud coordinates/intensity/timestamps, density, deskew, ground removal, RANSAC, clustering, voxel/pillar/range representations, spatial indices, registration/ICP and 3D boxes. Explain PointNet/PointPillars/voxel/sparse-convolution families through input representation and cost.

Radar covers range/Doppler/angle intuition, ambiguity/resolution, clutter and sensor-fusion relevance. IMU/GNSS/ultrasonic fundamentals complete a sensor comparison atlas. Each sensor entry includes physics, output, timing, strengths, failure modes and interface.

### DEP — model export and accelerated inference

PyTorch training reference → export → ONNX graph/opset → target conversion/compilation → engine/runtime → preprocessing/postprocessing parity. Dynamic shapes, unsupported operators, graph partitioning/fallback, layout conversion, FP32/FP16/INT8, PTQ/QAT, representative calibration data, pruning/distillation, sparsity and accuracy regression.

Use TensorRT for the applicable NVIDIA track; documented Qualcomm and Renesas paths for their tracks. Explain why a model file, compiled engine and deployable application are different. Include memory planning, startup time, batching, stream scheduling, warm-up and long-run thermal behavior.

### GPU — GPU programming and HPC

Execution hierarchy, SIMT/SIMD, occupancy, latency hiding, divergence, coalescing, shared memory, bank conflicts, registers, atomics, reductions, scans, tiling, stencil/image kernels, synchronization and numerical error. CUDA streams/events, transfer overlap, pinned/managed/device allocations, profiling and sanitization. Contrast discrete and integrated memory systems without equating shared physical memory with zero overhead.

OpenCL contexts/devices/queues/buffers/kernels/events, work-group/local memory, API/version capability checks and interoperability. Add portable-compute concepts and SYCL as an extension. HPC covers Amdahl/Gustafson reasoning, roofline, arithmetic intensity, throughput versus latency, CPU vectorization, NUMA and a compact multi-GPU/distributed-compute overview.

### GFX — OpenGL, GLES, EGL, Vulkan and rendering interop

Coordinate spaces, vertex/fragment stages, rasterization, textures, sampling, FBOs, shaders, color, clipping, depth and blending. OpenGL/GLES/EGL roles, context/thread rules, offscreen render, image import/export and fence synchronization. Relate camera textures, CUDA/OpenCL interop and display ownership.

Use WebGL for browser visual teaching where appropriate; explicitly distinguish it from native desktop GL/GLES capabilities. Vulkan receives a complete foundations-to-project sequence covering resource management, synchronization, compute and graphics (section 25). WebGPU remains a browser-oriented comparison/extension; neither is treated as equivalent to CUDA.

### PRO — protocols and communications

UART, SPI, I2C, CAN/CAN FD, LIN, Ethernet, TCP/UDP, automotive Ethernet, timestamps/PTP/TSN concepts, SOME/IP/DDS, MQTT, PCIe/USB and camera links. Teach physical versus link versus transport/application responsibilities.

UDS is a diagnostic protocol topic: sessions, addressing, services, DTCs, negative responses, timing, ISO-TP/DoIP transport and a simulated ECU. OBD-related concepts are contextual. Electrical assumptions, endianness, serialization, CRC, framing, retries and bus/load debugging connect protocol theory to observed traffic.

### ROS — robotics middleware and robot software

ROS 1 concepts for legacy recognition/migration; ROS 2 as the principal new-project track. Nodes, discovery, topics/services/actions, parameters, launch, TF2, URDF, QoS, executors/callback groups, lifecycle, composable nodes, bags, RViz and tracing. Include timestamps, frame conventions, sensor_msgs image/point-cloud structure, custom messages and interoperability costs.

Use minimal C++ nodes before introducing larger packages. Intra-process and loaned-message/zero-copy claims must be qualified by middleware, message type and configuration. ROS release choice follows the board OS and package compatibility matrix.

### SIM — simulation and vehicle/robot experiments

Browser mathematical models for immediate understanding; Gazebo/ROS workflows for robot integration; CARLA for driving scenarios; NVIDIA Isaac Sim/Isaac ROS/Isaac Lab roles; MATLAB/Simulink and vehicle dynamics tools such as CarSim as optional licensed workflows.

Teach sensor models, ground truth, synchronization, scenario generation, deterministic replay, domain randomization, simulation-to-real gaps and evaluation. A local webpage is a guide and small simulation surface; it does not contain a full CARLA or Isaac Sim installation. Provide recorded/replayable examples where heavy simulation hardware is unavailable.

### TEST — testing, verification, validation and observability

Requirements-to-test traceability; unit/integration/component/system tests; regression, boundary, property-based, fuzz and fault-injection tests; coverage versus correctness; statement/branch/MC/DC concepts. Verification, validation and independent V&V are separately explained.

GoogleTest/Catch2/CTest, cppcheck/clang-tidy, compiler warnings, ASan/UBSan/TSan/LSan where supported, Valgrind where supported, GDB/LLDB, perf/ftrace/LTTng, NVIDIA Compute Sanitizer/Nsight, gcov/llvm-cov, VectorCAST workflows and automotive bus/simulation tools. Each tool entry explains what evidence it produces and what it cannot prove.

MIL/SIL/PIL/HIL/VIL, recorded-sensor replay, timing/latency, soak/thermal, resource limits and shutdown recovery. Functional-safety and SOTIF concepts, FMEA/FTA, process/traceability and cybersecurity awareness are educational; tools and example tests do not themselves establish certification or production safety.

### ARCH — software architecture and system design

Frame/data ownership, control/data planes, bounded queues, backpressure/drop policies, time synchronization, configuration, logging, metrics, tracing, watchdogs, fault isolation, graceful degradation and shutdown. Use explicit latency/memory/power budgets and operational scenarios.

Design patterns through concrete needs: state machine for camera lifecycle; strategy for backend selection; adapter for board APIs; RAII for resources; observer/pub-sub for telemetry; dependency injection for testing. Compare single-process/multi-process, shared memory/message passing, threads/event loops and deployment/service boundaries.

### DSA — targeted algorithm brush-up

Arrays/strings, hash maps, two pointers, sliding windows, binary search, sorting, heaps, queues/ring buffers, linked structures, trees/graphs, BFS/DFS, recursion, basic dynamic programming and bit manipulation. Add spatial structures and complexity/cache tradeoffs relevant to perception.

Use practical exercises: nearest-timestamp matching, maximum-confidence-per-ID filtering, interval merging, bounded producer-consumer queues, top-k detections, graph dependency ordering and grid path search. Maintain interview-style exercises without making competitive programming the center of the product.

### DATA — data engineering and compact cloud workflows

Record/replay formats, ROS bags/MCAP concepts, image/video/point-cloud datasets, metadata schemas, dataset/model versions, reproducible configurations, object storage, checksums, compression, upload retries, experiment tracking and artifact catalogs. Basic REST, MQTT/WebSockets, Docker, CI and deployment observability connect to the user's FastAPI/React work.

Use a local-first data exercise; optional cloud recipes explain authentication, permissions, data cost and retention. No secrets in a public static site. Cloud content remains focused on managing perception data and model artifacts.

### GEN — voice, LLMs, VLMs and generative AI

Audio sampling/spectrograms, VAD, ASR and TTS; tokens, embeddings, transformer basics, attention, context/KV cache, prefill/decode, quantization and deployment costs. Brief RAG/fine-tuning distinctions and evaluation. Vision-language models connect image representations to language; diffusion is a short conceptual extension.

Use small educational examples and explicit hardware budgets. Large local inference and conversational AI services are optional; the core learning website does not depend on either.

### SHELL — terminal, Bash and engineering automation

Treat the shell as a real foundation, not an appendix of commands. Cover terminal versus shell, command lookup/PATH, working directories, permissions, environment variables, arguments, quoting, expansion, globs, redirection, pipelines, exit status, subshells, job control and signals. Distinguish POSIX sh, Bash and the user's Mac shell; examples declare the interpreter and any GNU/BSD differences.

Progress to conditionals, loops, functions, arrays, getopts, traps/cleanup, temporary directories, pipeline status, bounded retries and timeouts. Explain the limitations of set -e rather than presenting it as a universal error-handling fix. Teach grep/rg, sed, awk, find, xargs with safe filename handling, sort/uniq, jq, tar, ssh/scp/rsync, curl, ps/top, lsof, ss and journal inspection through actual engineering tasks.

Labs: batch-build C++ examples; parse frame-timing logs; detect missing frames; collect board diagnostics; compare benchmark runs; start/stop a multi-process experiment cleanly. Use ShellCheck and fixture-driven tests. Browser shell walkthroughs must never impersonate a real Linux system.

### PY — Python as an engineering support language

Data types, references/mutability, comprehensions, functions, iterators/generators, exceptions, context managers, classes, typing, virtual environments, packages, pathlib, subprocess and testing. Progress to NumPy shape/dtype/stride/vectorization, OpenCV scripting, dataset tools, plotting and PyTorch fundamentals.

Use Python for calibration, preprocessing reference implementations, dataset checks, measurements and model work. Teach where a vectorized library call is faster than a Python loop, and distinguish Python threading/multiprocessing behavior by interpreter/version. Keep this useful to C++/embedded engineering rather than reproducing a general-purpose Python course.

### OS/COA/ARM expansion checkpoints

The SYS and LNX tracks must explicitly include instruction-set architecture versus microarchitecture; AArch64 registers and calling conventions; ARM A/R/M profiles; privilege/exception levels; interrupt-controller concepts; cache lines and barriers; weak memory ordering; NEON and capability-specific extensions. Link C++ source to assembly, system calls, page translation and device I/O.

Teach OS scheduling, synchronization, deadlock, memory management, paging, filesystems, storage, process isolation and IPC with small state diagrams and controlled examples. Linux-specific system calls follow OS concepts, not the other way around. Introduce RTOS scheduling and RTOS-versus-Linux tradeoffs without implying that all embedded work uses one model.

The memory atlas must separate: unified physical memory, unified virtual addressing, managed memory, pinned memory, shared mappings, coherent DMA, DMA-BUF and application ownership. A shared address or shared RAM does not by itself prove absence of copies, cache work, synchronization or page migration.

## 8. A simple interface over a deep curriculum

The curriculum map above is an authoring and coverage checklist. It is **not** the visible home-page navigation.

### Primary subject navigation

The sidebar is organized by subject, then topic/chapter, then individual lessons/subtopics. Selecting C++ opens its chapter tree. The current subject/topic remains visible through highlighting and breadcrumbs; prerequisites, section links and same-subject previous/next steps make orientation explicit. Fourteen subject areas organize the current scope. Search can jump directly to a concept. Small screens use an accessible drawer and a full-width subject outline.

### Secondary study modes

| Destination | What appears first | Deeper access |
|---|---|---|
| Study desk | Continue current lesson; subjects and prerequisites | Lessons, concept links, sources and board examples |
| Experiment | Current lesson's lab and a small set of recommended experiments | Filters by concept, execution mode and available hardware |
| Build | A few connected projects with clear stages | Design, implementation, measurement, tests and extensions |
| Revise | Due recall cards; interview mode; weak areas | Formula sheets, code predictions, debugging drills and personal notes |

Search is global. Boards are a context filter and dedicated guides inside the paths, not three duplicate curricula. A glossary opens in place and provides a link to the full concept only when needed. Tool references open from the problem they help solve.

### Six learning paths

1. **Understand the machine:** shell/Bash, C essentials, Python support, COA, ARM, OS and Linux foundations.
2. **Write robust C++:** language depth, ownership, object model, STL, concurrency, compiler behavior and targeted DSA.
3. **Understand sensors and images:** math/physics, sensors, camera electronics, ISP, acquisition and classical CV.
4. **Build perception and AI:** ML/DL, CNN/ViT, detection, DMS, LiDAR/radar, tracking, fusion and model evaluation.
5. **Accelerate and deploy:** CPU/GPU/HPC, CUDA/OpenCL, GL/GLES/EGL, inference engines and the three board tracks.
6. **Engineer the complete system:** architecture, protocols, ROS 2, simulation, testing/V&V and data operations.

Paths share canonical lessons. For example, ownership is taught once and linked from DMA-BUF, asynchronous inference and ROS. Prerequisite recommendations are helpful links, not artificial locks that prevent interview revision.

### Reading screen

A narrow, collapsible path outline on the left; comfortable reading column in the center; optional experiment/notes panel on the right. On smaller screens, the experiment becomes a full-width tab beneath the lesson controls. Do not squeeze code and prose into three unreadable columns.

At the top: breadcrumb, lesson title, purpose and expected prerequisites. A compact depth control selects Quick / Understand / Deep while retaining the same lesson URL and place. At the bottom: one suggested next lesson, a short self-check and useful related links.

The user should always be able to answer: Where am I? What is this useful for? What should I do now? What comes next?

### Visual direction

A precise technical workspace: neutral light surfaces, deep blue-black dark surfaces, restrained blue accents, system sans typography, readable code and clear diagrams. A stable typography system serves body text, math, code and labels. Avoid decorative dashboard statistics, giant hero sections, endless cards, scrolling marquees and animated backgrounds.

Target readable lines around 65–80 characters; user-adjustable font size; body text approximately 17–18 px by default; code comfortably readable rather than squeezed to fit. Code and wide tables scroll inside their own containers. Long identifiers wrap where appropriate; the document itself does not gain accidental horizontal scrolling.

Light / Dark / System themes apply to diagrams, editor, equations and charts. Maintain keyboard focus, semantic controls, meaningful alt text, reduced-motion support, captions/transcripts and a normal-text contrast target of at least 4.5:1. Test at 200% zoom and representative widths of 360, 768, 1280 and 1920 px.

## 9. The execution model: be precise about what runs where

Opening index.html must remain useful without a server or network. That requirement constrains the implementation; a generic framework template is not sufficient.

| Capability | Double-click offline core | Hosted static site | Optional native/board environment |
|---|---|---|---|
| Lessons, search, revision, diagrams | Required | Required | Not needed |
| Math, algorithm and timing simulations | Required where browser capability permits | Required | Not needed |
| Editing C++ source | Required | Required | Can export the same source |
| Actual portable C++ compile/run | Feasibility gate for packaged browser compiler | Feasibility gate for browser compiler | Supported through a real installed compiler |
| Linux syscalls, fork/epoll, drivers | Explained and simulated; cannot be native Linux execution | Same limitation | Real Linux VM/host/board |
| Native CUDA, OpenCL, GL/EGL and vendor inference | Models/replays, not board execution | Models/replays, optional external integration | Real supported device and SDK |
| True thread/atomic target behavior | Explain limitations; browser threading needs additional checks | Depends on runtime/isolation/support | Native test and instrumentation |
| Full CARLA/Isaac/vehicle simulation | Lessons, small models and replay | Same core | External supported simulator installation |
| Cross-device progress synchronization | Export/import | Export/import initially | Optional future sync service |

GitHub Pages serves static site files and does not supply a native compiler or arbitrary server process (S05). Browser module/fetch origin restrictions affect direct file loading (S06). Emscripten documentation describes single-file bundling as one way to avoid local-file fetches; its pthread support requires suitable isolation headers (S07–S08). These sources explain the constraints; they do not prove that a selected browser compiler will meet all project requirements.

### Real C++ workbench

Proposed controls: editor, standard/target indicator, stdin, Run, Stop, Reset, compare-to-original and source download. Output contains stdout, stderr, compiler diagnostics, exit status and timing labeled by meaning. The complete code remains visible. Keyboard navigation and mobile usability are tested before committing to a heavy editor library.

Execution badges use unambiguous language:

- **Compiled here:** edited source was compiled and executed by the displayed compiler/runtime.
- **Run on your machine:** source is executed by an explicitly installed local runner or user command.
- **Simulated concept:** an educational model visualizes a concept; it is not running arbitrary C++ or a target board.
- **Recorded run:** output was captured previously with a stated toolchain and target.

A precompiled WebAssembly program is not an editable C++ compiler. The proof must cover a compiler frontend, standard-library headers, required libraries, linker/runtime and execution sandbox. It must support fresh source changes, stdin/output, compilation failure and termination of runaway execution. Candidate runtimes are not chosen merely because they advertise C++.

### Compiler feasibility gate before large-scale content production

Test a small complete workbench in Chrome and Safari on the target Mac workflow, with an additional browser where practical. Run through both file URLs and static HTTPS, offline after packaging where applicable. Record download/disk size, startup time, peak memory and warm execution latency.

The acceptance corpus includes arithmetic, iostream/string/vector, templates, ownership, virtual dispatch, exception behavior if enabled, deliberate compile errors, stdin, infinite-loop cancellation, source reset, repeated runs and version selection. Multi-file linking, sanitizers, assembly/IR and native POSIX/thread features are separately classified; do not assume they come with basic execution.

If an offline full compiler is too large or incompatible, report that finding and provide an explicit alternative: an optional local runner for actual unrestricted host C++ while all study content continues to open directly. Do not quietly replace the user's requested real code execution with hard-coded output. Integration of a local runner is a future implementation decision to resolve with concrete prototype evidence.

Execution should use a separate worker/runtime with bounded memory/output/time, isolated virtual files and a narrow host API. User source must not be evaluated as JavaScript in the main app. Stopping a run terminates its worker; stale output cannot attach to a newer run. A native helper, if adopted, must bind only to loopback, authenticate requests, validate origin where meaningful and sandbox compilation/execution; it must never expose a general shell service to the internet.

## 10. Browser labs and visual assets

Use visual media according to what it explains. SVG/Canvas for precise math and diagrams; WebGL when 3D helps; controllable timeline animations for state changes; short original videos for tools and hardware procedures; GIF only for compact, useful loops. Every moving visual has pause/replay and an equivalent static explanation. Avoid heavyweight videos just to make a page look impressive.

| Lab | Change | Observe | Important teaching boundary |
|---|---|---|---|
| C++ lifetime explorer | Scope, ownership and early return | Construction/destruction and lifetime regions | Abstract trace versus actual compiler execution is labeled |
| Polymorphism explorer | Virtual qualifier, object/pointer/reference, slicing | Selected function and legal dispatch sequence | ABI diagrams are implementation examples |
| Vector growth | Size, reserve, moves and allocation | Capacity, addresses and invalidation events | Capacity growth factor is library-dependent |
| Cache/layout model | AoS/SoA, stride and working set | Estimated touched cache lines | Model estimates are not target benchmarks |
| Pipeline queue | Stage times, jitter and drop policy | Frame age, queue depth and throughput | Time is an explicitly defined simulated clock |
| Shared-buffer ownership | Reuse and completion timing | Correct reuse versus early overwrite | Simulation does not prove hardware coherency |
| Shell quoting | Quotes, spaces, wildcard and variables | Token/argument boundaries | Bash/POSIX/zsh behavior is not conflated |
| Process/IPC model | Fork, close, read/write and wait | fd ownership, blocking and EOF | Actual Linux labs are separate |
| Camera FOV | Focal length, sensor size and projection type | Angular coverage and projected scene | Rectilinear and fisheye models differ |
| Exposure/noise | Exposure, gain, motion and light | Blur, brightness, noise and saturation | Simplified sensor model stated |
| Rolling shutter | Readout and motion | Geometric distortion | Controlled motion model, not a sensor emulator |
| ISP/color lab | Bayer pattern, matrix, range and subsampling | Stage images and color artifacts | Vendor ISP stage order is platform-specific |
| Coordinate transforms | Rotation, translation and frame direction | 3D axes and projected points | Units and handedness remain visible |
| Stereo depth | Baseline, focal length, disparity error | Depth and uncertainty | Assumes the declared stereo model |
| Convolution | Kernel, padding, stride and dilation | Window, output shape and numeric result | Correlation/convolution convention stated |
| Gradient descent | Learning rate, initialization and loss surface | Update path and divergence | Toy surface is not a training benchmark |
| CNN shapes/cost | Channels, groups and spatial dimensions | Parameters, activations and operation estimates | FLOP convention declared |
| Attention model | Tokens, heads and input size | Attention weights and cost estimates | Weights are not guaranteed explanations |
| IoU/NMS | Boxes, confidence and thresholds | Kept/suppressed detections | Version-specific detector postprocessing |
| Tracking/Kalman | Noise, missing observations and motion | Prediction, update and uncertainty | Model assumptions exposed |
| LiDAR/voxel lab | Voxel size, point density and ground threshold | Quantization, clusters and memory | Educational dataset and limits recorded |
| Quantization | Scale, zero point and bit depth | Clipping/error and reconstructed values | Real accuracy requires representative validation |
| GPU memory model | Block/tile size and access pattern | Transactions, reuse and synchronization | CUDA timings require real hardware |
| Shader/texture lab | UV, interpolation and transform | Rendered effect in browser | WebGL capability is labeled |
| Protocol/state lab | Frames, timing, response and faults | CAN/UDS-style sequence and state | Simulated ECU, not a diagnostic interface |
| Coverage lab | Inputs and Boolean conditions | Statement/branch/MC/DC distinctions | Coverage is not a correctness guarantee |

The first vertical slice needs four excellent representative labs, including the tiny-network lesson added in section 30. Expand this catalog after the content and interaction pattern is proven.

## 11. Three board tracks with one shared comparison method

Correct product naming for the Qualcomm target is **Dragonwing IQ-9075 EVK** (S01). R-Car V4H is a SoC family; the exact evaluation board/carrier still needs identification. NVIDIA module memory size, carrier and JetPack/BSP version also matter. No platform commands are to be copied across boards just because their high-level diagrams look similar.

Each board guide follows the same sequence:

1. Identify board, SoC SKU, memory, carrier, boot media and interfaces.
2. Map CPU/GPU/ISP/DSP/NPU or other accelerators and shared/interconnect memory paths.
3. Record OS, kernel, BSP, compiler, SDK and runtime compatibility.
4. Explain boot, host setup, device connection, recovery and basic observability.
5. Capture one input and inspect its timestamp/format/stride.
6. Deploy a known reference algorithm/model with correct input/output parity.
7. Profile whole-pipeline latency, memory, CPU/accelerator load, power and thermal behavior.
8. Remove a measured bottleneck, retest accuracy and compare reproducible results.
9. Add a controlled failure, recovery behavior and tests.

| Platform | Depth focus | Items that must be verified on the actual setup |
|---|---|---|
| Jetson AGX Orin | Jetson Linux/JetPack; CPU/Ampere GPU and accelerators; camera capture; supported buffer APIs; EGL/CUDA interop; TensorRT; profiling and thermal/power behavior | Module/carrier, BSP/runtime versions, sensor drivers, supported memory/interoperability path, clocks/power state |
| Qualcomm Dragonwing IQ-9075 EVK | Heterogeneous architecture; CPU/Adreno/Hexagon roles; camera and multimedia path; Qualcomm Linux/Ubuntu stack; QAIRT/QNN workflow; deployment/quantization/profiling | Exact SKU and BSP, documented accelerator backend, camera stack, OpenCL/GLES availability/extensions, SDK licenses and access |
| Renesas R-Car V4H | Application/real-time cores and acceleration; camera path; memory/bandwidth; supported BSP; DNN compiler/runtime and model conversion; target profiling | Evaluation board/carrier, RoX/R-Car package compatibility, compiler/runtime access, operator support, connected sensors and tools |

Qualcomm documentation groups AI runtime tools under QAIRT and describes QNN/AI Engine Direct and other SDK roles (S02). Renesas lists DNN compilation/simulation and RoX software tools (S04). These names provide starting points; the project must still validate support for the selected board/version.

A cross-platform worksheet compares the **same workload**: model hash, input dimensions, preprocessing, batch, precision, postprocessing, warm-up, measured runs, clocks/power mode, thermals, memory and p50/p95/p99 latency. TOPS figures alone are not a fair application benchmark. Measured, vendor-published and estimated results must never be mixed without labels.

## 12. End-to-end projects

| Project | Stages | Evidence required |
|---|---|---|
| P01 C++ frame-processing core | RAII resources → bounded queue → cancellation → error handling → tests | Defined ownership; no shutdown hang; tested failure paths |
| P02 Camera acquisition and inspection | File replay → V4L2 capture → pixel layouts → timestamps → dropped-frame diagnosis | Correct formats/stride; timestamp accounting; reproducible sample |
| P03 Four-camera surround view | Calibration → transforms → blending → synchronization → rendering | Declared geometric assumptions; alignment/latency assessment |
| P04 DMS pipeline | Face/pose/eyes → temporal logic → fused alerts → degraded conditions | Dataset/task metrics; false-alert analysis; versioned thresholds |
| P05 Detector deployment | Reference model → ONNX → target backend → decode/NMS → evaluation | Accuracy parity and complete latency breakdown |
| P06 Kernel optimization clinic | CPU reference → baseline kernel → profile → optimize → compare | Numerical tolerance, adversarial dimensions and timing method |
| P07 LiDAR detection/tracking | Parse/replay → preprocessing → representation → detection → association | Frame conventions; metric definitions; error cases |
| P08 ROS 2 perception service | C++ node → QoS/TF → bags → lifecycle → diagnostics | Message/timestamp correctness; replay and controlled faults |
| P09 Platform-portability study | Portable core → target adapters → same dataset → profiling | Evidence for each available target; explicit untested ports |
| P10 System verification pack | Requirements → tests → coverage → fault injection → soak | Traceability and reproducible reports, with qualification limits |
| P11 Data/automation utility | Bash diagnostics → Python analysis → artifact manifest → optional upload | Robust quoting, checksums, failure recovery and repeatability |

Each project is a guided progression, then a challenge version. Record design alternatives and why one was chosen. Sample data and algorithms should be original or openly licensed. No company code, private datasets or proprietary board documents should be copied into a public release.

## 13. Research-paper insights without a paper dump

Research belongs alongside a working concept. Start with a small canonical paper set, then add important newer papers only when they clarify a design decision. Candidate topics include residual learning, efficient CNNs, attention/ViT, detection families, ArcFace, tracking, PointNet/PointPillars, sparse convolution and multi-sensor BEV fusion. Exact papers, versions and claims must be retrieved and checked during lesson authoring; this document does not claim those papers have all been reviewed.

Every research note answers: what problem existed; what changed; what is the core diagram/equation; what assumptions and data were used; what did the experiments actually establish; what does it cost to implement; where can it fail; what matters on an embedded target? Link the original paper and official code where available, distinguish paper claims from independent reproduction, and give one small experiment instead of reproducing pages of text.

## 14. Interview and revision system

The same lesson supports three revisit lengths: 30–60-second recall, roughly five-minute review and full depth. A learner can filter by role: C++ systems, embedded Linux/camera, CV/perception, GPU/inference optimization or robotics.

Question types: explain the concept; predict a legal program output; classify UB/unspecified behavior; find a bug; implement a small function; interpret a trace; estimate a budget; compare designs. Answers include the reasoning and common follow-ups. DSA is a focused supplement.

Record Read, Practiced and Demonstrated separately. Reading a page does not establish mastery. Revision uses explicit self-ratings and practice outcomes; estimates are not presented as objective competence scores. Notes and bookmarks stay attached to stable lesson IDs. Interview packs assemble existing validated cards, avoiding duplicate explanations that drift apart.

## 15. Implementation architecture to validate

### Runtime and authoring are different

The user-facing release is a static folder opened through index.html. Authoring can use build scripts and structured content internally; users should not need Node, npm or a development server to read the material. Default to a small buildless HTML/CSS/classic-JavaScript runtime or a build that emits equivalent portable files. The final tool choice follows the file-URL prototype, not framework preference.

Core lessons and search data use bundled classic scripts or embedded data so the site does not depend on fetching local JSON or importing local ES modules. Hash-based routes preserve direct links without server rewrites. Use relative paths and test GitHub project-subpath hosting. Vendor runtime assets locally where licensing permits. Fonts, math rendering, syntax highlighting and icons must not silently require a CDN.

Only render the current lesson and needed nearby structure. Do not insert the entire curriculum into the DOM. Split larger content into versioned packs while preserving direct-file compatibility; validate the pack loader in real browsers. Expensive editors, compiler runtimes, 3D scenes and media load only when requested. A missing optional pack produces a clear state rather than a broken lesson.

Service-worker caching is a hosted enhancement, not a requirement for local-file use. Large browser-compiler/media packs are optional, separately described downloads if needed. File-URL storage behavior varies; notes and progress need explicit JSON export/import, storage-failure handling, schema versions and migration tests. Moving to GitHub Pages will not automatically move local browser state.

### Proposed source organization

| Area | Purpose |
|---|---|
| app | Navigation, lesson renderer, accessibility, theme, search and persistence |
| content | Versioned lesson data, prerequisites, glossary, questions and source records |
| labs | Isolated, reusable experiment implementations and deterministic fixtures |
| examples | Complete C/C++/Python/Bash projects with manifests and tests |
| boards | Version-specific guides, compatibility matrices and target adapters |
| media | Original/licensed diagrams, animations, small datasets and transcripts |
| research | Verified paper notes and links |
| tests | Content integrity, functional behavior and required regression checks |
| project | Requirements, plan, decisions, source inventory, status and continuation notes |
| dist | Packaged index.html, local assets, content packs and downloadable exercises |

Public releases exclude private uploads, personal notes, credentials, build caches, proprietary materials and board logs containing private information. Source references can be cited without redistributing entire source PDFs. A privacy and license check is part of packaging, not an extra obstacle to ordinary learning.

### Content record

Each lesson record has: stable ID; title/path; prerequisites; learning outcomes; quick card; full content blocks; code/lab IDs; exercise/answer IDs; relevant boards; source IDs; applicable language/API/BSP versions; last reviewed date; review status; and accessible media alternatives.

Each executable example has: source files; entry point; language/standard; compiler/runtime; target; build/run commands; input fixtures; expected result or allowed-result conditions; output classification; limits; and validation evidence. Numerical examples specify tolerances. Concurrency examples avoid assuming deterministic scheduling.

Each benchmark has: workload/data/model identity; hardware and software; power/thermal state; measurement boundary; warm-up; repetitions; summary statistics; accuracy/error checks; and raw or downloadable evidence where appropriate.

## 16. Definition of done

### A lesson is complete when

- Its stated outcomes and prerequisites are accurate and the short explanation agrees with the detailed one.
- Important terms are defined, symbols have units/shapes and analogies state their limits.
- Code marked executable was actually validated with the recorded toolchain; intentionally broken code is labeled and checked for the intended failure where practical.
- A visual exists when it materially explains the mechanism; its state agrees with the numbers/code and its fallback is understandable.
- There is at least one worked example, one meaningful practice activity, one failure case and one production connection where appropriate.
- Sources and version constraints are recorded; uncertain or target-untested claims are visible.
- Light/dark/responsive presentation, links, controls and accessibility checks pass.

### A release is complete when

- Core opening, lesson navigation, global search, themes, revision, export/import and included labs work offline through index.html.
- A static-server test under a repository subpath passes. GitHub publication itself waits for the user's later hosting request.
- Browser execution labels are truthful; Stop/Reset and unsupported-feature states work.
- No blank placeholder is counted as complete content; planned topics are clearly separated from finished lessons.
- No clipping, whole-page horizontal scrolling, inaccessible controls or unreadable diagrams remain in tested layouts.
- Required code/math checks pass; existing relevant tests are rerun after dependent changes.
- The release includes source, readable setup notes, a changelog, known limitations, license information and a current progress checkpoint.

Initial performance targets, to tune with measurements: offline lesson transitions feel immediate; search over the local index should normally return within about 150 ms on the development Mac; no heavy media/compiler download on the home screen; animations pause when hidden. These are proposed acceptance targets, not measured results from a built app.

## 17. Internal stages and review gates

These are internal work stages. They do not authorize presenting each partial build as a final release. The user wants one complete integrated website package after the agreed scope and acceptance checks.

This is a multi-session build. A large token budget or a week of elapsed time is not evidence of correctness. Progress should be measured by finished, checked increments rather than inflated page counts. No automatic work is scheduled between messages by this plan.

| Stage | Deliverable | Completion gate |
|---|---|---|
| 0 — Requirements and intake | This plan, 25-file inventory, deduplication, coverage priorities and feasibility questions | Current planning deliverable; detailed content audits remain later work |
| 1 — Feasibility and design | File-open shell; representative lesson layout; real C++ compiler prototype; three representative labs | Offline/hosted tests and honest execution-mode decision |
| 2 — Complete learning slice | C++ ownership, camera projection, pipeline timing and a tiny neural-network lesson, each with code/visual/revision | Four fully finished lessons that establish a reusable quality standard |
| 3 — Machine and C++ foundations | Shell/OS/COA/ARM foundations; first C++ sequence; initial DSA drills | Executable examples and clean navigation across prerequisites |
| 4 — C++ depth and Linux | Object model, templates, concurrency, compiler/runtime, syscalls/IPC/drivers | Native behavior checked where necessary; ABI/runtime limits explicit |
| 5 — Cameras and CV | Math/physics, sensor/ISP/acquisition/classical CV and surround-view foundations | Visuals agree with numerical/reference tests; real pipeline cases included |
| 6 — ML and perception | Training fundamentals, CNN/ViT, detector/DMS/LiDAR/tracking/fusion | Correct shapes, metrics, dataset separation and implementation examples |
| 7 — Acceleration and boards | GPU/HPC/graphics/interop; inference deployment; versioned board guides | Accuracy-plus-performance evidence for available targets; others marked untested |
| 8 — Complete-system engineering | ROS 2, simulation, protocols, architecture, testing/V&V and data workflows | Projects connect the paths and include failure/recovery evaluation |
| 9 — Consolidation | Interview packs, paper insights, compact voice/GenAI material, cross-links and missing topics | Coverage ledger reviewed; no superficial filler used to close gaps |
| 10 — Release hardening | Offline package, source, migration/export docs and later hosting instructions | Acceptance checklist passes and known limits are documented |

The sequence can ship usable increments. It does not make the initial slice the final scope. Each continuation should complete a coherent batch, update the checkpoint and leave a usable state. Earlier lessons may be refined when later projects expose a missing prerequisite.

### First prototype lesson briefs

**A. Who owns a camera frame?** Begin with an everyday lending analogy, show its limits, then explain ownership versus access versus device completion. Use a small C++ RAII owner with logging and a simulated capture/inference timeline. Modify early return, copying, moving and premature reuse. Finish with the actual DMA-BUF/fence questions that a board implementation must answer.

**B. Why does changing focal length change what I see?** Use a rectilinear pinhole scene with sensor-size/focal-length sliders, one numeric example, clear units and an explicit switch to a different fisheye model. Include a short projection exercise and a calibration/system-design connection.

**C. Why can a 30-FPS pipeline still feel delayed?** Use a discrete-event simulation with capture, processing, queues and display. Adjust service times, jitter and drop policy. Distinguish throughput from frame age and show how to measure the corresponding real system. Simulated results are visibly labeled.

These briefs test code execution, mathematical visuals and systems reasoning. Version 1.1 adds the tiny-network brief in section 30 to validate AI teaching early.

## 18. Risks and decisions to resolve through evidence

| Issue | Response |
|---|---|
| Full native compiler expectations conflict with browser/file restrictions | Validate a real browser compiler early; retain an optional native route for unsupported features |
| High visual ambition produces slow pages | Use purposeful visuals, local lightweight assets and on-demand heavy packs |
| Broad scope turns into a confusing catalog | Four destinations, six paths, shared canonical concepts and one recommended next step |
| Shallow coverage hides behind many topic names | Apply the lesson definition of done and track absent/deep/validated coverage separately |
| Old PDFs contain outdated APIs or incorrect generalizations | Treat them as inputs; check modern primary documentation and test examples |
| Board manuals/SDKs are unavailable or restricted | Teach public architecture and portable principles; label target gaps rather than invent commands |
| Compiler output differs across standards/ABIs | Record versions; teach guarantees versus observed behavior; test representative configurations |
| Browser data disappears or does not follow devices | Export/import, schema migrations and a visible backup workflow |
| “Optimization” changes correctness or accuracy | Maintain reference outputs/tolerances and workload-specific accuracy regression |
| Long-running projects lose continuity | Persist a concise machine-readable status and human-readable next-action note |
| Tool/vendor changes reduce long-term value | Separate fundamentals from version-specific recipes; record reviewed dates and deprecations |

No board purchase, paid software subscription, cloud service, public deployment or external account connection is required for the planning stage. The exact boards/SDK access and the supported compiler modes can be resolved when their first concrete lab is prepared.

## 19. Maintenance and continuation protocol

Keep MASTER_PLAN, REQUIREMENTS, CONTENT_MAP, SOURCES, DECISIONS, PROGRESS and NEXT_STEPS in the project when implementation begins. The progress record contains the current release, completed lesson IDs, current batch, untested claims, failed checks, known UI issues and next concrete actions. Keep validated source and release packages recoverable rather than relying on conversational memory.

A new “continue” should resume the recorded batch. It should not redesign navigation or restart the curriculum unless a new requirement warrants it. Report what became usable, what was tested and what remains uncertain. No lesson is silently promoted from draft to validated.

For longevity, review fast-moving SDK/API content when it is used or upgraded, and periodically audit source links and support matrices. Preserve older recipes only with explicit version labels. The site does not need a live API call to be informative; versioned static releases are sufficient for its core purpose.

## 20. Additional intake and deduplication

After the initial ten-file review, fifteen additional PDFs arrived. All were text-extracted, counted and sampled. SHA-256 byte comparison identified three exact duplicate uploads. The complete intake therefore has **25 uploaded files, 1,660 physical pages counting duplicates, and 22 distinct documents totaling 1,446 pages**. This remains a planning review, not a complete technical audit of those pages.

| Additional reference | Pages | Planning contribution/status |
|---|---:|---|
| [CPP + EXTRA BOOK PART 2(2).pdf](https://chatgpt.com/library?file_id=libfile_375c980934f881918ddb4da1858b2822&account_id=personal) | 93 | Exact duplicate of Part 2 already listed; no extra curriculum |
| [CPP BOOK PART 1(2).pdf](https://chatgpt.com/library?file_id=libfile_d70e5173f460819183c0a5e51bfb47a5&account_id=personal) | 105 | Exact duplicate of Part 1 already listed |
| [easyldd_v2-1_edited(1).pdf](https://chatgpt.com/library?file_id=libfile_fbb2289922a48191a3007f530441a872&account_id=personal) | 302 | Driver/kernel topic inventory; historical examples require current-kernel review |
| [EdgeAI_ADAS_Handbook.pdf](https://chatgpt.com/library?file_id=libfile_28de24aa7180819185c535cab6b51ad7&account_id=personal) | 106 | COA/ARM and cross-domain deployment connections |
| [GPU_Programming_Book(1).pdf](https://chatgpt.com/library?file_id=libfile_dbc0a49ee05881919bf0e40aa57fba03&account_id=personal) | 157 | GPU programming, memory, kernel/runtime and performance topic inventory |
| [Maths,Physics and camera 1(1).pdf](https://chatgpt.com/library?file_id=libfile_054cc311d64c8191a64a42a956eb6ccc&account_id=personal) | 16 | Exact duplicate of mathematics reference already listed |
| [cuda.pdf](https://chatgpt.com/library?file_id=libfile_f41bdcd41f808191a2c269d74f11027e&account_id=personal) | 41 | ADAS-oriented CUDA examples for later compilation and numerical review |
| [openGL.pdf](https://chatgpt.com/library?file_id=libfile_d09058a1dc908191b4bf77fb3e2abe17&account_id=personal) | 25 | Rendering/environment/interoperability topic inventory |
| [python_revision.pdf](https://chatgpt.com/library?file_id=libfile_d8ca70bff62481918e82d397449b20f1&account_id=personal) | 70 | Compact Python foundations; author new engineering-focused exercises |
| [Networking_Guide.pdf](https://chatgpt.com/library?file_id=libfile_cf538e1f825481918e00b06c10b86752&account_id=personal) | 14 | Networking/socket prerequisites; separate historical classful explanations from CIDR practice |
| [IPC_pipe_fifo.pdf](https://chatgpt.com/library?file_id=libfile_b935aa88089c8191b36eef868bffbfa0&account_id=personal) | 13 | Pipes/FIFOs, descriptor lifetime and blocking experiments |
| [IPC_shared_msg.pdf](https://chatgpt.com/library?file_id=libfile_0db597b2a5f88191a24c0d7f28a71aa2&account_id=personal) | 14 | Shared memory/message queues; replace sleep-based assumptions with synchronization |
| [linux theory.pdf](https://chatgpt.com/library?file_id=libfile_148cd5861b308191b035987d68a68a08&account_id=personal) | 13 | OS/process/signal/resource-limit checklist |
| [process mgmt..pdf](https://chatgpt.com/library?file_id=libfile_868f27e63dd88191998fb4077aca1f87&account_id=personal) | 10 | Fork/wait/process exercises; modernize signatures, cleanup and error paths |
| [uart_password.pdf](https://chatgpt.com/library?file_id=libfile_4e3f087217bc8191a8d20674fe7d96b9&account_id=personal) | 18 | UART/timers/register-level embedded example; educational authentication is not a production security design |

The latest user direction closes reference intake for now. Shell/Bash, OS, ARM and COA are explicitly added to the foundation path. No further upload is required before moving from this plan to implementation.

## 21. Primary sources checked for the planning constraints

Reviewed on 1 November 2026. These sources support feasibility and platform naming; individual lesson authoring will require additional primary sources and version-specific checks. Links to moving documentation are entry points, not locked dependency versions.

| ID | Source | Planning use |
|---|---|---|
| S01 | [Qualcomm IQ-9075 EVK](https://www.qualcomm.com/developer/hardware/qualcomm-iq-9075-evaluation-kit-evk) | Correct board name and distinction between EVK and processor |
| S02 | [Qualcomm AI Runtime overview](https://docs.qualcomm.com/bundle/publicresource/topics/80-63442-10/general_overview.html) | QAIRT/QNN workflow terminology and backend separation |
| S03 | [NVIDIA Jetson AGX Orin guide](https://docs.nvidia.com/jetson/agx-orin-devkit/user-guide/latest/index.html) and [JetPack downloads](https://developer.nvidia.com/embedded/jetpack/downloads) | Board/BSP/software-version awareness |
| S04 | [Renesas R-Car V4H tools](https://www.renesas.com/en/products/r-car-v4h?page=1&tab=software-tools) | DNN compiler, simulator and RoX tool entry points |
| S05 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) and [creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) | Static-hosting constraints |
| S06 | [MDN JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) and [file-origin CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors/CORSRequestNotHttp) | Direct-file compatibility and local-resource restrictions |
| S07 | [Emscripten FAQ source](https://github.com/emscripten-core/emscripten/blob/main/site/source/docs/getting_started/FAQ.rst) | Single-file packaging as a possible local-file technique |
| S08 | [Emscripten pthreads](https://emscripten.org/docs/porting/pthreads.html) | Threading/isolation constraints |
| S09 | [Linux V4L2 DMA-BUF importing](https://docs.kernel.org/userspace-api/media/v4l/dmabuf.html) | Import/export roles and buffer ownership questions |
| S10 | [C++ draft integral conversions](https://eel.is/c%2B%2Bdraft/conv.integral) and [conversions](https://eel.is/c%2B%2Bdraft/conv) | Separating promotion/arithmetic from conversion |
| S11 | [VectorCAST C/C++](https://www.vector.com/en/product/vectorcast/vectorcast-c/) | Testing and coverage workflow scope |
| S12 | [ROS 2 distributions source](https://github.com/ros2/ros2_documentation/blob/rolling/source/Releases.rst) | Version-support and compatibility planning |
| S13 | [Isaac Sim workstation installation](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/install_workstation.html) | Simulator as a separate supported installation |
| S14 | [GNU Bash quoting](https://www.gnu.org/software/bash/manual/html_node/Quoting.html) and [expansions](https://www.gnu.org/s/bash/manual/html_node/Shell-Expansions.html) | Shell semantics and interpreter-specific teaching |
| S15 | [Khronos OpenCL references](https://registry.khronos.org/OpenCL/specs/unified/refpages/man/html/intro.html), [EGL](https://www.khronos.org/egl), [OpenGL ES](https://www.khronos.org/opengles/) | Separating compute, rendering and platform/context interfaces |

## 22. Original implementation entry point

Begin Stage 1 only when the conversation moves from planning to building. Use this plan as the current baseline; do not ask the user to re-enter requirements. Start with the file-open shell, one readable lesson layout and the compiler feasibility prototype. Record the outcome before committing to a runtime or generating large amounts of lesson content.

**Planning outcome:** a focused four-area interface, six connected learning paths, explicit C++ depth, board-aware projects, honest execution modes, purposeful visual labs and measurable completion criteria. Full content writing and website implementation remain the next phase.

## 23. Version 1.1: detailed coverage contract

**Reason for revision:** The user correctly identified that several v1.0 paragraphs did not specify enough detail to guarantee coverage. Vulkan was treated only as a comparison; GStreamer, tools and neural-network internals were compressed. This revision makes their depth explicit. All original requirements, paths, projects and C++ units remain in force.

Sections 24–30 are the detailed coverage checklist. If an earlier overview sounds narrower, this checklist defines the intended depth. The four visible destinations and six learning paths remain unchanged. Detailed topic groups belong within those paths, with prerequisites and progressive disclosure.

A checklist row is a **coverage group**, not a single lesson and not a completed topic. Each listed subtopic must receive a stable concept ID and a mapped explanation, worked example, appropriate experiment, comparison, verification method and source before its group is called complete. Closely related concepts can share an experiment; incidental mention in a paragraph is insufficient.

All new groups begin with status **Planned**. Later states are Outlined, Drafted, Source-checked, Example-checked, UI-checked and Complete. Target-dependent examples additionally record Tested on target, Tested on host, Simulated or Not yet tested. No content-count target substitutes for this evidence.

Every concept card answers: what it means; why it exists; the simplest useful analogy and its limit; mechanism; inputs/outputs and units/shapes; a small example; what changes when an input changes; alternatives; common failure; diagnosis; practical use; revision cue; and deeper sources. A short arithmetic or terminology concept need not be padded into a long page.

### Required comparison format

Compare definition/purpose, assumptions, data shape, mechanism, numerical behavior, compute/memory cost, platform support, failure cases and suitable use cases. A comparison must explain how to choose, not assign an unconditional winner. Include a counterexample whenever a common rule of thumb has an important limit.

### Four especially important separations

- **Kernel** can mean an OS kernel, a GPU compute function or an image-processing filter. Teach each and connect them explicitly.
- **Optimization** can mean a training optimizer, a graph/compiler transformation or measured system/kernel performance work. They require different evidence.
- **Sampling** can mean physical signal sampling, dataset sampling, image resampling or model generation. Each needs its own assumptions.
- **Unified/shared memory** terms describe different physical/addressing/allocation/coherency mechanisms. They do not automatically imply zero-copy access or race-free ownership.

## 24. AI, deep learning and model architecture: detailed checklist

Use Python/NumPy and a tiny numerical reference for mathematical understanding; use a verified framework implementation for practical training; connect resulting operators to C++/GPU deployment. Formula, graph, tensor shape and executable behavior must agree.

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| AI-01 | Scalars/vectors/matrices/tensors; batch/channel/spatial/time axes; shape/rank/size; dtype/device; contiguous storage; strides; views/reshape/transpose; broadcasting; NCHW/NHWC | Inspect storage and shape changes; detect an incorrect broadcast and an unintended copy |
| AI-02 | Features/labels/parameters/hyperparameters; train/validation/test; epoch/batch/iteration; task versus architecture versus training method | Follow one sample through a complete miniature training/inference workflow |
| AI-03 | Probability, likelihood/log-likelihood, Bayes, expectation/variance/covariance, entropy/cross-entropy/KL, sampling distributions | Compute a tiny likelihood and loss numerically; declare dimensions and conventions |
| AI-04 | Data collection, annotation formats, label ambiguity, imbalance, missing/corrupt data, dataset statistics, leakage, group/time splits, stratification, cross-validation | Detect duplicate scenes/subjects across splits and document a repaired split |
| AI-05 | Dataset samplers, shuffling, weighting, replacement, mini-batches, collate, variable shapes, padding, loader workers and prefetch | Compare sampling frequencies and throughput without changing the declared evaluation set |
| AI-06 | Standardization/normalization, color order/range, resize/letterbox, geometric and photometric augmentation, mixup/CutMix/mosaic concepts, augmentation-label consistency | Transform images and annotations together; demonstrate a coordinate mismatch |
| AI-07 | Linear/logistic regression, kNN, SVM/kernels, decision trees, forests/boosting, k-means/DBSCAN, PCA, model assumptions and bias/variance | Compare appropriate baseline models on a small controlled problem |
| AI-08 | Neuron, weights/bias, affine transform, linear/dense layers, nonlinear composition, forward graph and parameter sharing | Hand-calculate a tiny network and reproduce it in code |
| AI-09 | Derivative/partial derivative, gradient/Jacobian, chain rule, computational graphs, reverse-mode autodiff, gradient accumulation, leaf tensors, detach and no-grad contexts | Trace each derivative; compare finite differences away from nondifferentiable points |
| AI-10 | Backpropagation through affine/activation/convolution/pooling/branches; vanishing/exploding gradients; zero gradients; nonfinite values; gradient clipping | Inspect layerwise gradient norms and debug a disconnected graph |
| AI-11 | Sigmoid, tanh, ReLU, LeakyReLU, PReLU, ELU/SELU, GELU, SiLU/Swish, Mish, softplus, hard variants; softmax/log-softmax as appropriate output/normalization operations | Plot values/derivatives; show saturation and dead-unit behavior; compare deployment cost and supported operators |
| AI-12 | MSE/MAE/Huber; BCE and logits variants; cross-entropy/NLL; class weights, label smoothing, focal; Dice; IoU-family losses; contrastive/triplet/angular-margin objectives | Match loss to target encoding and output; verify tiny numeric cases and avoid duplicated activation |
| AI-13 | Batch/stochastic/mini-batch gradient descent; momentum; Nesterov; Adagrad; RMSprop; Adam; AdamW; L-BFGS context; optimizer state, bias correction and epsilon | Step through several scalar/vector updates; compare parameter and state trajectories with the reference implementation |
| AI-14 | Learning rate, parameter groups, weight decay versus loss regularization, warm-up, step/exponential/cosine schedules, plateau scheduling, OneCycle, restarts, EMA/SWA | Plot actual learning rates and updates; test checkpoint/resume including optimizer and scheduler state |
| AI-15 | Initialization, symmetry breaking, Xavier/He concepts, distribution scale, seed control and reproducibility limits | Compare activation/gradient distributions across depth and initialization choices |
| AI-16 | BatchNorm, LayerNorm, GroupNorm, InstanceNorm, RMSNorm; normalization axes; running statistics; affine parameters; train/eval differences; folding where valid | Normalize a small tensor manually; demonstrate a wrong-axis and wrong-mode bug |
| AI-17 | Overfit/underfit, capacity, L1/L2 concepts, dropout/drop-path, early stopping, augmentation and transfer learning/frozen layers | Overfit a tiny dataset deliberately, then investigate a realistic generalization gap |
| AI-18 | Convolution versus correlation; 1D/2D/3D; channels/filter banks; stride/padding/dilation; grouped/depthwise/pointwise/separable convolution; receptive field | Animate each multiply-accumulate; verify output dimensions and parameter/MAC counts |
| AI-19 | Max/average/global/adaptive pooling, min pooling as a comparison operation, indices/unpooling, Lp/stochastic pooling concepts; strided convolution comparison | Compute values and backward routing on a tiny grid; inspect ties/padding and information loss |
| AI-20 | Signal sampling/Nyquist/aliasing; image downsampling/upsampling; nearest/bilinear/bicubic/area; antialiasing; transposed convolution; resize-convolution; pixel shuffle; coordinate conventions | Resize a checkerboard and a known coordinate grid; inspect artifacts and alignment |
| AI-21 | Residual/additive and concatenative skips; bottlenecks; inception branches; squeeze-excitation/channel/spatial attention; feature reuse; CSP-style blocks; SPP/SPPF concepts | Trace shapes and merge operations; compare ablations rather than attributing gains to names |
| AI-22 | Backbone, stem/stages, neck, head, encoder/decoder; resolution/semantic/detail tradeoffs; feature taps and multi-task heads | Color-code and inspect a small network graph with shapes, strides and activation sizes |
| AI-23 | Image pyramids versus feature pyramids; FPN top-down/lateral construction; PAN/PANet bottom-up path augmentation; BiFPN-style weighted fusion; add versus concat; scale selection | Build small multi-scale tensors; verify resize alignment, channel matching and connection direction |
| AI-24 | Coupled/decoupled detector heads; class/box/objectness/quality branches where applicable; anchor-based/free formulations; box parameterizations; target assignment; sample matching; distributional box regression | Decode a tiny declared detector head and map boxes back to original image coordinates |
| AI-25 | One/two-stage detection; proposals; RoI pooling/align; NMS/soft-NMS; top-k; class-aware/agnostic processing; set prediction/matching; version-specific YOLO designs | Compare duplicate suppression and matching with edge cases; state which architecture needs which operation |
| AI-26 | Segmentation encoders/decoders, U-Net skip paths, FCN/DeepLab-style ideas, instance/panoptic outputs, depth/pose/keypoint heads, multi-task loss weighting | Verify mask sizes, interpolation, task labels and metric definitions |
| AI-27 | LeNet/AlexNet/VGG/Inception/ResNet/DenseNet; MobileNet/ShuffleNet/EfficientNet; ConvNeXt; FCN/U-Net/DeepLab; representative detector families | Architecture cards explain the actual block change, training setup, cost and failure conditions; no “best network” ranking |
| AI-28 | Tokens/patch embedding, positional encodings, Q/K/V, scaled dot-product attention, softmax axis, multi-head attention, residual/MLP/norm order, masks, ViT/hierarchical-window designs | Calculate tiny attention matrices; test tensor layouts, masking and memory scaling |
| AI-29 | RNN/LSTM/GRU, temporal convolutions, temporal attention, frame sampling, state/reset, temporal leakage, DMS smoothing/hysteresis | Compare framewise and sequence decisions on an annotated miniature sequence |
| AI-30 | Training-loop order, zeroing versus accumulating gradients, mixed precision/loss scaling, gradient accumulation, validation, checkpoints, freezing/fine-tuning, distributed-training concepts | Train a tiny task, interrupt/resume correctly, inspect NaN failure and reproducibility limits |
| AI-31 | Accuracy/precision/recall/F1, confusion matrix, ROC/PR, AP/mAP, IoU/Dice, class/size/slice metrics, tracking IDs and metrics, calibration/reliability, uncertainty, confidence intervals | Calculate metrics by hand on a tiny dataset, then compare a reference evaluator and threshold sweeps |
| AI-32 | Semi/self-supervision, pseudo-labeling, consistency, contrastive/masked pretraining, active learning/domain adaptation; RL state/action/reward/policy/value and exploration | Compare labeled/unlabeled roles; identify pseudo-label feedback errors and simulation assumptions |
| AI-33 | Export/eval parity, ONNX/opsets, shape inference, graph partitioning, CPU fallback, layout conversion, constant folding, operator fusion, backend/plugin support | Compare intermediate tensors before/after export; localize the first divergence |
| AI-34 | FP32/TF32/FP16/BF16/INT8 concepts as supported; quantization ranges, scales/zero points, symmetric/asymmetric, per-tensor/per-channel, PTQ/QAT, calibration, clipping/rounding | Quantize a small tensor, measure error and then evaluate task-level accuracy on representative data |
| AI-35 | Pruning, sparsity, distillation, low-rank ideas, compiler/kernel selection, memory planning, batch/dynamic shapes, latency versus throughput | Measure an optimization including conversion/postprocess overhead and any accuracy change |
| AI-36 | Voice/ASR/TTS and LLM/VLM compact track: spectrogram/tokenization/embedding, encoder-decoder, prefill/decode/KV cache, sampling/temperature/top-k/top-p, RAG/fine-tuning and evaluation | Explain generation sampling separately from image/data sampling; inspect a bounded illustrative workflow |

These are 36 **coverage groups**, each containing multiple lessons. Min pooling is included to answer the user's requested comparison; it must not be presented as equally prevalent as max/average pooling. Network lists are representative families, with an extension mechanism for relevant research, not a claim to catalog every published architecture.

### Required architecture comparisons

Backbone versus neck versus head; FPN versus PAN-style paths versus BiFPN; coupled versus decoupled heads; anchors versus anchor-free; one-stage versus two-stage versus set-prediction detectors; CNN versus ViT; convolution versus attention; regular/grouped/depthwise/pointwise convolution; max/average/min/global/adaptive pooling; downsampling versus pooling versus interpolation; activation versus loss versus optimizer; SGD/momentum/Adam/AdamW; BatchNorm/LayerNorm/GroupNorm; dropout versus weight decay; train/eval versus gradient tracking; transfer learning versus fine-tuning versus distillation; PTQ versus QAT.

FPN and the original PANet will be grounded in their original papers. A YOLO implementation that uses a PAN-style neck must be described from that implementation, without assuming it is the complete original PANet architecture. Source additions S22–S23 support that distinction.

## 25. CUDA, OpenCL, OpenGL, GLES, EGL and Vulkan: independent depth

Each API receives a foundations-to-project sequence. They share mathematical and hardware prerequisites, but have distinct execution models, object lifetimes, synchronization rules and toolchains. Native examples declare tested device/driver/extensions. Browser explanations retain the execution labels in section 9.

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| GPUX-01 | CPU versus GPU design, SIMD/SIMT, compute units/SMs, lanes/warps/subgroups, issue/latency hiding, occupancy, registers, caches, memory partitions, integrated/discrete paths | Draw data/execution flow; distinguish conceptual diagrams from actual measured hardware |
| GPUX-02 | CUDA host/device split, runtime/driver APIs, contexts, launch syntax, grid/block/thread indices, 1D/2D/3D domains, boundary handling, build/architecture targets | Compile and test vector/image kernels on uneven dimensions |
| GPUX-03 | CUDA global/shared/local/constant/texture memory, registers/spills, allocation/pitch, pinned/pageable, mapped/managed/UVA, migration/coherency and integrated-GPU caveats | Compare allocation/access paths with correctness and transfer accounting |
| GPUX-04 | CUDA coalescing, shared-memory bank conflicts, tiling, divergence, warp collectives, atomics, memory ordering and block/grid synchronization limits | Validate reduction/scan/stencil kernels against CPU references; inject synchronization faults |
| GPUX-05 | CUDA streams/events, dependencies, default-stream modes, overlap, async copies, memory pools, graph capture/instantiation/replay and host callbacks where supported | Plot the actual timeline and compare end-to-end time with device-event time |
| GPUX-06 | CUDA tensor/matrix operations and precision, cuBLAS/cuDNN/CUB/Thrust roles, custom versus library kernels, occupancy versus useful throughput, roofline | Compare a small custom operation with an appropriate library and explain the result |
| GPUX-07 | CUDA compilation/PTX/SASS, register/resource reports, CUDA-GDB, Compute Sanitizer modes, Nsight Systems/Compute and profiling perturbation | Repair an out-of-bounds/race example and investigate one measured bottleneck |
| GPUX-08 | OpenCL discovery/capabilities, platforms/devices, contexts, queues, source/IL programs, build logs, kernels/arguments, NDRange and local/global sizes | Build and run a real minimal program; preserve and explain compiler diagnostics |
| GPUX-09 | OpenCL address spaces, buffers/images/samplers, transfers/map-unmap, reference counts/lifetimes, alignment, host allocation flags and supported SVM capabilities | Verify memory transitions and reject assumptions that host-pointer flags guarantee zero-copy |
| GPUX-10 | OpenCL in-order/out-of-order queues, event wait lists, profiling, flush/finish, barriers, atomics, memory scopes, subgroups and version-dependent features | Construct an explicit dependency graph; compare legal scheduling and measured timing |
| GPUX-11 | OpenCL local-memory tiling, vector operations, image filters/reduction, native-math accuracy, build options, binary caches and cross-device portability | Match a CPU reference and record device-specific support/performance |
| GPUX-12 | OpenGL context/state, core versus legacy concepts, object lifetime, VAO/VBO/EBO, attributes/uniforms, shaders/linking, drawing and coordinate spaces | Render a textured geometry example with a visible transform chain |
| GPUX-13 | OpenGL textures/formats, samplers, filtering/mipmaps, pixel alignment, framebuffer attachments, depth/stencil/blending, sRGB, clipping/culling and offscreen render | Diagnose flipped images, color mistakes, incomplete FBOs and incorrect stride |
| GPUX-14 | OpenGL buffer updates, mapping/PBOs, sync objects, readback stalls, multiple contexts, thread affinity, compute shaders/SSBOs where supported | Compare update/readback paths and locate a stall in a capture |
| GPUX-15 | GLES versions/features, GLSL ES precision/qualifiers, extension queries, mobile/tile-based rendering considerations, texture formats, compute support where available | Port an appropriate example while documenting differences and numerical/image changes |
| GPUX-16 | EGL displays/configs/contexts/surfaces, window/pbuffer/surfaceless capability, EGLImage, fence sync, DMA-BUF import attributes/modifiers and supported interop | Explain handle ownership and synchronize a documented camera-to-render path |
| GPUX-17 | Vulkan instance/devices, queues/families, extensions/features, validation layers, object lifetime, command pools/buffers and submission | Build a minimal verified compute or draw application with clean validation output |
| GPUX-18 | Vulkan memory heaps/types, host-visible/coherent/device-local, buffers/images, requirements, binding/suballocation, staging, mapping, flush/invalidate, tiling and layouts | Move known data across a declared path and validate host/device visibility |
| GPUX-19 | Vulkan shader/SPIR-V workflow, descriptor sets/layouts, push constants, specialization constants, graphics/compute pipelines, render passes/dynamic rendering where supported | Bind resources correctly and debug a deliberate descriptor/format mismatch |
| GPUX-20 | Vulkan execution versus memory dependencies, stages/access masks, barriers, image transitions, events, binary/timeline semaphores, fences and queue-family ownership | Repair a compute-write-to-read dependency; validation plus output correctness are both required |
| GPUX-21 | Vulkan swapchain/acquire/present, frames in flight, resize/recreation, offscreen processing, compute-to-render and timestamp queries | Handle resizing and multiple frames without premature resource reuse |
| GPUX-22 | Vulkan pipeline caches, allocation/descriptor strategy, command reuse, synchronization tuning, portability and feature negotiation | Profile a concrete workload; do not equate explicit control with automatic speedup |
| GPUX-23 | Cross-API external memory/semaphores, DMA-BUF/EGL/CUDA/OpenCL/graphics interoperability, format/modifier agreement, ownership and completion | Produce a per-boundary compatibility matrix and copy/synchronization evidence |
| GPUX-24 | HPC arithmetic intensity, Amdahl/Gustafson, roofline, cache/NUMA, vectorization, batching, multi-GPU/distributed context and power efficiency | Report a benchmark with measurement boundaries, accuracy and hardware/software configuration |

API comparisons must keep terminology separate: an OpenCL work-group is not assumed to have the same hardware mapping as a CUDA block; Vulkan memory visibility is not inferred from submission order; OpenGL/GLES/EGL are not interchangeable interfaces. OpenGL ES and Vulkan also receive real native projects, not only WebGL illustrations.

## 26. COA, ARM, OS, Linux, drivers and GStreamer: detailed checklist

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| SYSX-01 | Gates/Boolean logic, combinational/sequential logic, registers/ALU/control/datapath, binary/hex/signed representations, fixed/floating point and endianness | Trace an instruction and decode a packed sensor value |
| SYSX-02 | ISA versus microarchitecture, load/store, addressing modes, instruction formats, pipelines/hazards, forwarding, branch prediction, speculative/out-of-order execution and retirement | Relate simple C/assembly to a clearly labeled pipeline model |
| SYSX-03 | Cache levels/lines/associativity/replacement, write policies, misses, false sharing, coherency versus consistency, bandwidth/latency and DRAM basics | Compare access patterns with a cache model and a real benchmark |
| SYSX-04 | Physical/virtual/DMA addresses, MMU/page tables/TLB, page faults, IOMMU, huge pages, pinned/managed/shared/unified memory and cache maintenance | Map a buffer's ownership and address spaces without equating pointer values |
| SYSX-05 | ARM A/R/M profiles, AArch64 registers/calling convention, privilege levels/exceptions, interrupt-controller concepts, barriers/weak ordering, NEON and capability-dependent extensions | Read a simple assembly function and identify ABI and ordering assumptions |
| SYSX-06 | MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/accelerator roles, interconnect/DMA, clocks/reset/PMIC, power domains, thermal/DVFS and real-time constraints | Explain a complete camera-to-accelerator path on a documented board |
| SYSX-07 | Processes/threads/tasks, scheduling/preemption, priorities, interrupts, context/mode switch, starvation, priority inversion, deadlock and RTOS concepts | Simulate scheduling, then measure a relevant native workload |
| SYSX-08 | Memory protection, allocation/fragmentation, paging, copy-on-write, virtual mappings, filesystems/VFS, descriptors/open-file descriptions, buffering/page cache and I/O | Trace fork/exec and file/mapping behavior with explicit ownership |
| SYSX-09 | POSIX calls, errno, EINTR/partial I/O, blocking/nonblocking, poll/epoll, signals/masks/async-signal safety, wait/zombies, timerfd/eventfd and IPC | Build a bounded process/IPC example with correct cleanup and failure handling |
| SYSX-10 | Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores, Unix sockets/fd passing, network sockets, serialization and backpressure | Compare mechanisms with the same payload and observable timing/ownership |
| SYSX-11 | Shell tokens/quoting/expansion, env/PATH, redirection/pipelines, exit codes, jobs/signals, Bash arrays/functions/getopts/traps and robust scripts | Verify a diagnostics script against filenames with spaces and injected failures |
| SYSX-12 | Boot ROM/bootloader/kernel/init, device tree/overlays, firmware, rootfs/initramfs, systemd, kernel config/build/modules and cross toolchains | Inspect a board boot log and match each step to its responsibility |
| SYSX-13 | Yocto recipes/layers/tasks/images, SDK/sysroot, Buildroot comparison, package dependencies, reproducible images and update/recovery concepts | Explain and reproduce a small versioned image or clearly documented host exercise |
| SYSX-14 | Kernel context/lifetime, uaccess, char devices/file operations, ioctl ABI, device model/buses/probe/remove, devm, sysfs/debugfs and error paths | Implement a small controlled driver exercise with valid cleanup and user ABI |
| SYSX-15 | Kernel mutex/spinlock/atomic/refcount/RCU concepts, IRQ/threaded IRQ/workqueues, sleeping versus atomic contexts, wait queues and teardown races | Identify a context violation and test teardown under activity |
| SYSX-16 | DMA coherent/streaming APIs, scatter-gather, mapping lifetime, DMA-BUF export/import, dma-fence/reservation, CPU access sync and IOMMU interaction | Document the entire sharing and completion contract; source-check target-specific behavior |
| SYSX-17 | Media controller/subdevices, V4L2 formats/controls/events, videobuf2 concepts, MMAP/USERPTR/DMA-BUF, planes/stride/timestamps and streaming lifecycle | Capture/replay with format checks, sequence accounting, timeouts and clean shutdown |
| SYSX-18 | Kernel/user observability: dmesg, journal, strace, perf, ftrace, tracepoints, eBPF context, lockdep/KASAN/KCSAN/kmemleak where appropriate | Use a symptom to choose the tool and explain what the evidence does and does not establish |
| GST-01 | GStreamer object model, elements/bins/pipelines, pads, links, static/request/sometimes pads, plugins, properties, signals and reference ownership | Construct a pipeline and trace every owned/reference-counted object |
| GST-02 | Caps, features, negotiation versus allocation, capsfilters, transforms, dynamic pads, format/range/framerate/resolution mismatch and renegotiation | Diagnose “not negotiated” with actual negotiated caps and a minimal reproduction |
| GST-03 | NULL/READY/PAUSED/PLAYING, preroll, live sources, bus/messages/errors/EOS, state transitions and main-loop integration | Implement start/pause/resume/error/EOS/stop correctly in a C/C++ application |
| GST-04 | GstBuffer/GstMemory/GstSample/GstMeta, mapping, writability, refcounts, allocators, buffer pools and allocation queries | Trace allocation/copy/ownership; account for buffer reuse and CPU mappings |
| GST-05 | PTS/DTS/duration, clocks/base time/running time/segments, synchronization, latency queries, QoS, jitter and timestamp provenance | Explain a late frame and distinguish capture, pipeline and display timing |
| GST-06 | queue/multiqueue/tee, streaming threads, blocking, leaky/drop behavior, backpressure, pad probes, dynamic pipeline changes and shutdown | Slow one branch and observe effects; repair an accumulating-latency or deadlock case |
| GST-07 | appsrc/appsink, callbacks/pull modes, timestamps, caps, blocking/queue limits and C++/OpenCV ownership integration | Pass images both ways with bounded latency and correct lifetime |
| GST-08 | Hardware codecs/plugins, DMA-BUF/capability-specific memory, GPU/ISP transforms, zero-copy evidence, pitch/planes and supported display/inference interoperability | Identify copies and sync boundaries rather than inferring zero-copy from a pipeline string |
| GST-09 | Video encode/decode/parser/container roles, intra/inter frames, GOP/keyframes, latency/buffering, RTP/RTCP/RTSP and jitter buffers | Compare local/replayed network video with deliberate packet delay/loss |
| GST-10 | gst-inspect, gst-launch, GST_DEBUG categories, DOT graphs, tracers, latency/leak analysis, minimal custom transform plugin and packaging | Repair a negotiation/lifetime/timing fault; explain when a plugin is preferable to application callbacks |

Kernel teaching declares the exact upstream or vendor kernel. Old examples become historical comparisons when APIs or subsystem conventions have changed. No generic memory-barrier explanation is accepted without the relevant CPU, compiler, C++ or kernel memory model being identified.

## 27. Networking and protocols: detailed checklist

Teach protocols by layer and by the engineering problem, including electrical/physical constraints where relevant. A network stack, a camera transport and an application protocol are not interchangeable concepts. Capture/decoding exercises use owned lab traffic or supplied fixtures.

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| NET-01 | Layering/encapsulation, frames/packets/segments, MAC versus IP, MTU, throughput/goodput/latency/jitter/loss, bandwidth-delay product and queues | Follow one payload through headers and estimate end-to-end timing |
| NET-02 | Ethernet PHY/MAC, switching, broadcast/multicast, VLANs, ARP/neighbor discovery, IPv4/IPv6, CIDR/subnets, routing, NAT, DHCP and DNS | Diagnose a controlled connectivity failure using addresses, routes and captures |
| NET-03 | UDP datagrams versus TCP byte streams, handshake/close, sequence/acknowledgment, retransmission, flow/congestion control, socket buffering, framing and partial I/O | Implement a small client/server pair that handles split/coalesced reads and disconnects |
| NET-04 | Socket lifecycle/options, nonblocking connect/I/O, poll/epoll, timeouts/retries, endian conversion, serialization, checksums, CRC and protocol versioning | Test malformed/truncated messages, bounded buffers and orderly resource cleanup |
| NET-05 | HTTP/REST, TLS/certificates concepts, WebSockets, MQTT QoS/retained/session behavior, pub-sub versus request-response and reconnect policies | Stream synthetic telemetry with duplicates/drop/reconnect and declared delivery semantics |
| NET-06 | RTP/RTCP/RTSP, codec payloads, packetization, timestamps, jitter buffers, buffering versus latency and network-video synchronization | Correlate capture timestamps, packet timing and decoded frame age |
| NET-07 | UART framing/baud/parity/voltage, SPI modes/chip select, I2C addressing/pull-ups/ACK/clock stretching, GPIO/interrupts and logic levels | Decode a trace and diagnose framing, clock or missing-ACK failures |
| NET-08 | CAN/CAN FD identifiers/arbitration, bit timing, stuffing, ACK/error frames, bus states/termination, acceptance filters, signals/DBC concepts and LIN context | Parse/replay a known trace; calculate an explicitly assumed load budget |
| NET-09 | UDS sessions/services, DTCs, positive/negative responses, timing, addressing, ISO-TP segmentation/flow control, DoIP and OBD context | Exercise a simulated diagnostic state machine including timeout and negative-response handling |
| NET-10 | Automotive Ethernet, SOME/IP/service discovery, DDS discovery/QoS, ROS 2 transport relationship, PTP clock synchronization and TSN concepts | Separate clock alignment, delivery reliability and application freshness in a design exercise |
| NET-11 | MIPI CSI-2 packet/virtual-channel/lane concepts, D-PHY/C-PHY awareness, I2C/CCI control, GMSL/FPD-Link SerDes and trigger/frame synchronization | Diagnose missing frames using sensor, link and receiver evidence |
| NET-12 | USB enumeration/endpoints/transfer types/UVC, PCIe lanes/link/enumeration/BAR/DMA/MSI concepts, I2S/audio basics, Wi-Fi/BLE roles | Explain how the selected peripheral becomes usable by an application and which layer failed |
| NET-13 | Time domains, hardware/software timestamps, clock offset/drift, transport delay, buffering, packet/frame sequence and freshness | Align two streams and show why arrival order alone does not establish capture synchronization |
| NET-14 | Wireshark/tshark, tcpdump, ip/ss/ethtool, ping/traceroute concepts, iperf, controlled loss/delay, SocketCAN/can-utils and protocol decoders | Choose the shortest diagnostic sequence that distinguishes two plausible causes |

## 28. Sensors, instruments, developer software and machines

### Sensor and acquisition checklist

| ID | Required subtopics | Required experiment or verification |
|---|---|---|
| SEN-01 | Sensor classification; physical quantity, transduction, transfer function, sensitivity, resolution, range, accuracy/precision, repeatability, bias, noise, drift, hysteresis, bandwidth and latency | Read a datasheet and build a units/uncertainty budget |
| SEN-02 | ADC/DAC concepts, quantization, analog conditioning, antialiasing, sampling rate versus bandwidth, calibration and clock/trigger synchronization | Distinguish measurement noise, quantization and aliasing with numerical examples |
| SEN-03 | CMOS/CCD, photodiodes/readout, rolling/global shutter, Bayer/RGB-IR/mono, HDR, event cameras, thermal/NIR, optical filters and illumination | Choose camera properties for a declared scene and explain failure conditions |
| SEN-04 | Monocular/stereo/fisheye, lenses/projection models, FOV/DOF/MTF, distortion, intrinsics/extrinsics, calibration targets and reprojection error | Verify calibration/projection on known points and unseen images |
| SEN-05 | LiDAR time-of-flight/scanning/returns/intensity, radar range/Doppler/angle, ultrasonic time-of-flight, structured-light/ToF depth | Compare range/resolution/occlusion/weather/interference tradeoffs under explicit assumptions |
| SEN-06 | Accelerometer/gyroscope/magnetometer, IMU biases/noise and integration drift, GNSS/RTK context, encoders, wheel odometry and time alignment | Propagate a small motion example with noise and show what another sensor can constrain |
| SEN-07 | Temperature/pressure/Hall/current/proximity/touch/force sensors, microphones and supporting machine-health measurements | Relate peripheral measurements to board diagnostics and embedded use cases |
| SEN-08 | Sensor electrical interfaces, power/reset/clock, trigger polarity, grounding/levels, cable/link budget, EMI context and environmental constraints | Trace a bring-up failure from measurement to driver/application symptom |
| SEN-09 | Sensor characterization: noise/dark/flat-field images, color charts, distortion/focus/MTF test concepts, synchronization and thermal drift | Produce a repeatable measurement protocol and label equipment-limited conclusions |
| SEN-10 | Sensor fusion contracts: frame/unit/timestamp, calibration version, confidence/covariance, validity, missing data and degraded behavior | Validate a mixed-sensor message schema and fault-replay dataset |

### Instruments and machines are taught through a job

| ID | Tool or machine family | What the learner must be able to do |
|---|---|---|
| DEV-01 | Digital multimeter, bench power supply, current/power analyzer and thermal measurement | Choose a measurement, understand units/bandwidth/limitations and distinguish power problems from software symptoms |
| DEV-02 | Oscilloscope, logic analyzer and protocol decoding | Select relevant timing/trigger/sample settings; interpret reset, clock, UART/I2C/SPI or synchronization traces |
| DEV-03 | UART console, USB serial, JTAG/SWD probe, OpenOCD/vendor debugger, flash/recovery tools | Distinguish console, debug and programming paths; explain recovery before changing a target |
| DEV-04 | Camera test charts, controlled illumination, calibration rigs, capture/SerDes/interface tools | Build a repeatable optical/acquisition experiment and document fixtures/calibration |
| DEV-05 | Host Mac, Linux workstation/VM, embedded development board and remote target | Know where portable code, Linux APIs, GPU kernels, cross compilation and target measurement can actually run |
| DEV-06 | NVIDIA GPU workstation, edge GPU/NPU board and simulator machine | Separate host compute, deployment target and simulator requirements; record the hardware/software capability matrix |
| DEV-07 | SIL/HIL/PIL benches, signal injection/DAQ and sensor replay rigs | Identify what is simulated, what is real, where timestamps originate and which requirements the setup can test |
| DEV-08 | Robot/vehicle test setups and simulation environments | Link coordinate frames, sensors, actuators, control loops, recording and evaluation without implying a toy simulation validates a real vehicle |

Equipment descriptions are educational and conditional on access. The plan does not require buying equipment or assume every listed instrument is available. Where a physical experiment cannot be performed, provide an explicitly recorded trace or simulation and retain the hardware lab as untested.

### Developer software and tool workflow checklist

| ID | Tool family | Required workflow |
|---|---|---|
| TOOL-01 | GCC/Clang, CMake/Ninja/Make, cross-toolchains/sysroots, pkg-config, Git and CI | Configure/build/test/package a small host/target project; diagnose compile/link/ABI/dependency failures |
| TOOL-02 | GDB/LLDB, core dumps, addr2line/nm/readelf/objdump, sanitizers, cppcheck/clang-tidy and Valgrind where supported | Move from symptom to minimal reproducer, diagnostic evidence, fix and regression test |
| TOOL-03 | perf/ftrace/LTTng/eBPF context, scheduler/I/O/memory tools and flame graphs | Measure a real bottleneck and explain sampling/instrumentation limitations |
| TOOL-04 | Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer, RenderDoc and Vulkan validation layers where supported | Inspect CPU/GPU overlap, shaders/resources, incorrect synchronization and kernel correctness |
| TOOL-05 | v4l2-ctl/media-ctl/v4l2-compliance, GStreamer inspection/debug/tracers, FFmpeg/ffprobe and OpenCV | Inspect a camera/video pipeline at format, allocation, timing, codec and image levels |
| TOOL-06 | PyTorch, NumPy, ONNX tools, graph viewers such as Netron, model evaluators and experiment tracking | Inspect tensors/graphs, compare checkpoints, reproduce training and isolate conversion errors |
| TOOL-07 | TensorRT and supported NVIDIA SDK tools; QAIRT/QNN tools; Renesas DNN/RoX tools | Convert, deploy, profile and validate a model with the exact SDK/BSP support recorded |
| TOOL-08 | Wireshark/tshark/tcpdump, SocketCAN/can-utils, CANoe/CANalyzer and related licensed tools where available | Decode traffic, reproduce a network/bus fault and distinguish protocol from application errors |
| TOOL-09 | GoogleTest/Catch2/CTest, pytest, coverage tools, fuzz/property tools, VectorCAST, static-analysis/safety tools | Connect a requirement to an executable test, result, coverage and limitation |
| TOOL-10 | ROS 2 CLI/launch/TF/RViz/bags, Gazebo, CARLA, Isaac Sim/ROS/Lab, MATLAB/Simulink/CarSim where applicable | Build one bounded reproducible scenario and explain what each tool owns |
| TOOL-11 | Docker/containers, package/environment management, artifact/dataset tracking, local object-storage exercises and basic cloud tooling | Reproduce an environment and move versioned artifacts without embedding secrets in the website |
| TOOL-12 | Vendor board provisioning, BSP/kernel build, tracing/profiling, firmware update and recovery tools | Follow the documented board version, preserve recovery options and collect diagnostic evidence |

Every tool guide must include the problem it solves, supported environment/version, installation prerequisites, a minimal task, meaningful output, interpretation, a common failure and an alternative. A screenshot of a tool or a list of commands is not sufficient coverage.

## 29. Testing from individual operations to complete systems

Tests are both a curriculum topic and a condition for trusting the teaching material. They should test meaningful behavior, not merely duplicate the implementation.

| ID | Test category and concepts | Required evidence |
|---|---|---|
| VFY-01 | Requirements, acceptance criteria, traceability, verification versus validation, independent V&V, assumptions and test oracles | Map one system requirement through design, test, result and unresolved limits |
| VFY-02 | Unit/component/integration/system/end-to-end; host versus target; mocks/stubs/fakes; deterministic fixtures | Test a camera/model boundary with both a fake and an available real implementation |
| VFY-03 | Equivalence partitions, boundaries, negative cases, state transitions, decision tables, combinatorial and property/metamorphic tests | Explain why a chosen case can reveal a specific class of defect |
| VFY-04 | Static analysis, compiler warnings, coding rules, runtime sanitizers, leak/race/use-after-free/overflow diagnostics | Diagnose representative defects while documenting false-positive/coverage limitations |
| VFY-05 | Statement/branch/condition/MC/DC, mutation testing, coverage exclusions and unreachable code | Demonstrate that high coverage can coexist with a wrong assertion or missing requirement |
| VFY-06 | Fuzzing, malformed inputs, protocol parser robustness, bounded resources and recovery | Minimize one failing input and add a focused regression |
| VFY-07 | Math/operator testing: shapes/dtypes/strides, padding/borders, gradients, tolerances, overflow/underflow/NaNs | Compare against independent small references; handle nondifferentiability and floating-point uncertainty explicitly |
| VFY-08 | Activation/loss/optimizer tests: values/derivatives, update state, zero gradients, accumulation, parameter freezing and resume | Hand-calculated cases plus framework comparison with the declared configuration |
| VFY-09 | Network tests: one-batch overfit, label shuffle sanity check, gradient/activation inspection, train/eval and checkpoint round-trip | Identify a broken training pipeline before spending a large training budget |
| VFY-10 | Dataset/model evaluation: leakage/annotation audits, class/condition slices, threshold sweeps, calibration, robustness/OOD and confidence intervals | Retain split identities, metric definition and uncertainty rather than one headline accuracy |
| VFY-11 | Export/quantization/backend parity, unsupported-operator fallback, intermediate activations, preprocessing/postprocessing and dynamic shapes | Localize the first mismatch and compare task-level accuracy as well as tensor error |
| VFY-12 | GPU/graphics: indexing, synchronization, races, precision, resource lifetime, barriers/layouts, image comparisons and validation layers | Require correct output plus available diagnostic checks; a clean tool report alone is insufficient |
| VFY-13 | Camera/media: sequence/timestamp continuity, colors/stride/planes, synchronization, black/corrupt frames, disconnect/reconnect and EOS | Reproduce the fault with traceable input and verify recovery/shutdown |
| VFY-14 | Timing/performance: warm-up, device versus wall time, p50/p95/p99, throughput/frame age, jitter, allocations/copies, CPU/GPU load | Preserve workload/configuration and compare distributions, not a single fastest measurement |
| VFY-15 | Stress/load/soak/thermal/power, resource exhaustion, storage/network delays, clock variation and repeated start/stop | Observe bounded memory, latency, recovery and degradation under the declared scenario |
| VFY-16 | MIL/SIL/PIL/HIL/VIL, fault injection, replay, scenario coverage, simulated versus measured signals | State exactly which component is real and which requirement the setup can support |
| VFY-17 | Functional safety/SOTIF/process context, FMEA/FTA, diagnostic coverage concepts, tool qualification and independent review | Explain educational evidence versus a product's actual safety/certification process |
| VFY-18 | Statistical reasoning: repeated trials, variability, uncertainty, bootstrapping where appropriate, hypothesis-test assumptions and multiple-comparison caution | Avoid claiming a gain from noise or data leakage; report assumptions and effect size |
| VFY-19 | Website/lab correctness: navigation, keyboard/zoom/theme, offline assets, storage failures, Stop/Reset, stale run output and source integrity | Confirm the lesson interface and numerical/code outputs remain usable and truthful |

Use comparison lessons throughout: cppcheck versus sanitizers versus Valgrind; unit versus integration versus system testing; verification versus validation versus independent V&V; SIL versus HIL; coverage versus correctness; numerical parity versus task accuracy; latency versus throughput; deterministic simulation versus real hardware observations.

## 30. Connected teaching examples for this expansion

### Example A — dissect one perception network

Begin with a tiny image and a small explicit network. Trace preprocessing, tensor layout, convolution, activation, normalization, pooling/downsampling, backbone stages, multi-scale neck and prediction head. At every point display tensor shape and one calculable patch. Then calculate a loss, backpropagate a small gradient and apply one optimizer update. Follow with inference, box decoding, thresholding and the architecture's actual duplicate-handling procedure.

Offer controlled changes: max versus average versus min pooling; stride versus interpolation; ReLU versus SiLU; SGD/momentum versus Adam/AdamW; BatchNorm versus LayerNorm on appropriate shapes; add versus concatenate; a simple FPN versus a PAN-style extra path. Change one variable at a time and state where the toy model stops representing production behavior.

Verification includes hand-computed values, shape checks, finite-difference gradients on smooth points, reference-framework agreement and postprocessing coordinate checks. Larger models get graph inspection and measured examples; the browser is not promised to train every network locally.

### Example B — follow one frame through the whole machine

Scene/illumination → sensor/readout → SerDes/CSI → receiver/driver → DMA buffer → V4L2/GStreamer → preprocessing kernel → inference runtime → postprocessing/tracking → rendering/telemetry.

Clicking a boundary explains format, shape/stride, address/mapping, owner, timestamp, completion signal, potential copy and diagnostic tool. Add three faults: wrong color interpretation, premature buffer reuse and an overloaded queue. The learner must choose a measurement before choosing a fix.

The same conceptual map has separate verified Jetson, IQ-9075 and V4H adaptations. Unsupported paths remain visibly unavailable rather than being guessed from another board.

### Example C — implement one operation across compute APIs

Start with a CPU reference for a small image filter or reduction. Implement appropriate CUDA, OpenCL and Vulkan-compute versions on supported targets; add a GLSL/GLES rendering operation when it meaningfully demonstrates the same math. Keep data, precision and boundary handling comparable. Include allocation/transfer/synchronization overhead in end-to-end measurements and explain unavailable features.

The comparison teaches both shared ideas and API-specific contracts. It does not imply all APIs are supported on all three boards or that a browser can execute native SDK code.

### Example D — debug a networked perception system

Replay timestamped frames through a bounded processing pipeline and publish small telemetry messages. Introduce jitter, packet loss, partial TCP reads, duplicate messages and a disconnected consumer. Use captures, logs and timing diagrams to locate the problem; then add a regression test. Connect shell automation, socket programming, GStreamer/ROS timing and application architecture.

### Expanded first complete slice

The initial three briefs in section 17 remain. Add a fourth representative lesson, **“What happens inside one tiny neural network?”**, covering tensor shapes, convolution/activation/pooling and one checked gradient/update. This validates the AI teaching components early without making full network training a browser requirement.

The additional coverage changes the amount of work, not the simplicity of the interface. The final scope is not declared complete until the coverage ledger has mapped and checked its leaf concepts. New findings can expand the ledger; “every concept in the field” is not treated as a finite claim that can be guaranteed by a topic count.

## 31. Source additions and traceability for version 1.1

Primary sources below were consulted to check scope and distinctions on 1 November 2026. Documentation indexes and paper abstracts establish entry points; complete implementation and paper-analysis lessons still require their own detailed review. Stable concept explanations should be separated from version-specific syntax and support claims.

| ID | Source | Use |
|---|---|---|
| S16 | [PyTorch neural-network modules](https://docs.pytorch.org/docs/stable/nn) | Operator/activation/pooling/normalization coverage |
| S17 | [PyTorch optimizers](https://docs.pytorch.org/docs/stable/optim.html) and [AdamW](https://docs.pytorch.org/docs/stable/generated/torch.optim.AdamW) | Optimizer state, scheduler and update distinctions |
| S18 | [GStreamer application manual](https://gstreamer.freedesktop.org/documentation/application-development/) and [pipeline manipulation](https://gstreamer.freedesktop.org/documentation/application-development/advanced/pipeline-manipulation.html) | Application/pipeline lifecycle and integration |
| S19 | [GStreamer allocation](https://gstreamer.freedesktop.org/documentation/plugin-development/advanced/allocation.html) | Memory, allocators, pools and allocation negotiation |
| S20 | [Vulkan synchronization](https://docs.vulkan.org/spec/latest/chapters/synchronization.html) and [examples](https://docs.vulkan.org/guide/latest/synchronization_examples.html) | Explicit synchronization and memory visibility |
| S21 | [CUDA Graphs](https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/cuda-graphs.html) | Graph lifecycle, repeated execution and memory/lifetime topics |
| S22 | [Feature Pyramid Networks, CVPR 2017](https://openaccess.thecvf.com/content_cvpr_2017/html/Lin_Feature_Pyramid_Networks_CVPR_2017_paper.html) | Original FPN scope and terminology |
| S23 | [Path Aggregation Network, CVPR 2018](https://openaccess.thecvf.com/content_cvpr_2018/html/Liu_Path_Aggregation_Network_CVPR_2018_paper.html) | Original PANet scope; separate architecture adaptations |
| S24 | [OpenCL specification](https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_API.html) | Execution, queue/event and memory-model coverage |
| S25 | [Linux DMA-BUF sharing and synchronization](https://docs.kernel.org/driver-api/dma-buf.html) | Buffer-sharing and asynchronous completion contracts |

### User request to coverage mapping

| Requested detail | Explicit location |
|---|---|
| Developer tools, software, sensors, machines | Section 28, SEN/DEV/TOOL groups |
| CUDA, OpenCL, OpenGL, GLES, EGL and Vulkan in depth | Section 25, GPUX groups |
| Networking and protocols | Section 27, NET groups |
| OS, COA, ARM, Linux and kernels | Section 26, SYSX groups; GPU kernels separately in section 25 |
| GStreamer | Section 26, GST-01 through GST-10 |
| Backbone/neck/head, FPN/PAN, network differences | AI-21 through AI-28 and required architecture comparisons |
| Pooling, sampling, gradients, activations and optimizers | AI-05, AI-09 through AI-20, AI-30 and AI-36 |
| Testing of operations, models and complete systems | Section 29, VFY groups |
| Simple analogies, code changes, outputs and real use | Section 23 contract and section 30 connected examples |
| Clear navigation despite depth | Sections 8 and 23; four destinations and six paths remain |


## Appendix F — continuation checklist

- [ ] Open the extracted source directory, not only this Markdown file.
- [ ] Confirm the live 234-topic/55-lesson snapshot and existing 34/34 C++ status.
- [ ] Read the current AI lessons, source scopes and shared numerical engines.
- [ ] Build the 36-group AI gap/evidence matrix.
- [ ] Implement the next connected block with actual runnable examples and meaningful tests.
- [ ] Verify UI integration and numerical/code claims.
- [ ] Update gates only after review; keep whole-project release checks separate.
- [ ] Refresh current status and handoff records; preserve source and notices.
- [ ] Save/commit a coherent checkpoint and state the exact next task.

End of handoff.

## Learner-facing presentation

Keep development completion percentages, acceptance gates, baseline counters, audit badges, remaining verification and project delivery notes out of all learner-facing pages. This applies to the study desk, subject/topic pages, lessons, paths, projects, search, preferences and guide. Preserve internal tracking in PROJECT_STATUS.md and project/ documents; do not change acceptance counts merely to simplify the UI. The old #/progress bookmark opens the study desk. Keep personal read markers, notes, revision self-ratings, lesson navigation and technical experiment limits. Missing content uses a short honest availability message. Do not reintroduce build trackers when adding subjects.
