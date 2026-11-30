# letslearn — Fieldwork Engineering Studio

> 🌐 **Live Website:** [https://akspower.github.io/letslearn/](https://akspower.github.io/letslearn/)  
> 👤 **Author & Architect:** Aditya Kumar Sharma  
> 📜 **License:** [MIT License](LICENSE) — Copyright © Aditya Kumar Sharma. All rights reserved.

An open, interactive learning workspace connecting C++, systems, sensors and intelligent computing.

**Networks & protocols is complete at 14/14.** All 14 subjects have completed their planned teaching scope. The website has 278 published lessons and 234/234 accepted topic groups. [Handover](ANTIGRAVITY_START_HERE.md) · [Internal tracker](PROJECT_STATUS.md).

## Open and study

1. Extract the complete ZIP into a normal folder.
2. Open `index.html`; keep `assets/` and the other folders beside it.
3. Choose a subject, then a topic and lesson. For the protocol course open **Networks & protocols**.
4. Use Quick recall, Understand or Go deeper. Step through a visual lab, load a scenario into the editor, change it and compile.

The bundled compiler loads only when requested. Its data occupies about 126 MB uncompressed and uses additional runtime memory. Desktop use is the primary compiler target. No account or remote compiler API is required. External references need internet access.

The extracted site was tested offline in Chrome and Firefox, including the C++ workbench, local video, search and backup recovery. [Full website audit](project/site-review/AUDIT.md).

## What is integrated

- Fundamentals through object lifetime, ownership, templates, standard-library contracts, concurrency, compiler/build systems, design and optimization.
- Algorithms with invariants, complexity, boundary tests, timestamp matching, graph/spatial searches, memoization and dynamic programming.
- Editable C++17/20 examples, real diagnostics/output, revision cards, quizzes and local notes.
- Native labs for facilities outside the browser runtime, including threads, exceptions, coroutines, C++23 expected, CMake and profiling experiments.
- Subject → topic → lesson navigation, fundamentals-first order, responsive reading, light/dark themes and state export/import.

Existing camera, AI, GPU and systems material is preserved. Implementation status is recorded only in the project documents. A teaching model is not target-board execution evidence.

## Reproduce checks

With Python 3, Node and a suitable native C++ compiler:

```sh
python3 project/check_cpp_examples.py
python3 native/acceptance/check.py
python3 native/advanced/check.py
node tests/cpp-compiler.test.cjs advanced
node --test tests/*.test.cjs
```

The native acceptance suite retains checks in Release builds, requires invalid programs to be rejected, and detects an intentionally broken DP variant. The full example review checks all 54 C++ browser source files through 93 native standard/output cases. See each native directory's guide for requirements. CMake and cross-target descriptions identify their actual execution boundaries.

## Reuse

Original application code, lesson text and examples are MIT-licensed; see [LICENSE](LICENSE) and [CONTRIBUTING.md](CONTRIBUTING.md). Third-party components retain their separate licenses in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). No uploaded reference PDFs are bundled. Public learning pages are timeless; compiler/standard versions remain where they affect correctness.

See [COMPILER.md](COMPILER.md), [the guide](guide.html), [native GPU source guide](native/gpu/guide.html) and [next work](project/NEXT_STEPS.md).
