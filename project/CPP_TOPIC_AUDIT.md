# C++ and algorithms — 34/34 content acceptance

**All 34 planned topic groups pass the four content gates: 136/136.** They are integrated into 40 lessons, with short recall, deeper explanations, editable examples, guided experiments, practice and interview reasoning. This completes the stated C++/algorithm curriculum milestone, not the entire engineering website or every possible C++ specialization.

## What closed the remaining gates

The previous 28 scope companions were supplemented with topic-specific explanations and diagnostic exercises. New native contracts test cleanup during failed construction, strong exception guarantees, ownership/deleters/aliases, container validity, deduction, ADL, memoization and tabulation. Nine invalid programs must be rejected. An intentionally incorrect DP update must fail its regression. Timestamp pairing now has a browser-editable implementation and an independent recursive oracle.

The audit below maps every unchanged planned topic scope to lessons, concrete evidence and a review decision. Sources remain linked in each lesson and in `cpp-acceptance.json`. The acceptance decision is a technical content review supported by tests, not a claim that automated tests prove all language semantics.

## Four gates per topic

1. The stated scope has intuition and mechanism explanations.
2. A worked example and useful visual/experiment are integrated.
3. Failure cases, practice, revision and interview reasoning are present.
4. Sources and executable claims have been reviewed, with standards/platform limits stated.

Offline checks are **deferred at the user's instruction** and do not block this content milestone. Board execution and whole-site release validation are separate. Browser exercises use the shipped C++17/20 compiler; exceptions/threads and the C++23 expected exercise use native laboratories where documented. Contemporary working-draft links are reference navigation, not a claim that every current draft facility exists in C++17/20.

## Topic-by-topic decisions

| Group | Retained scope | Accepted evidence and review |
|---|---|---|
| CPP-01 | Source, translation units, preprocessing, compiling, assembling, linking, loading | **4/4 accepted.** Compile/link/load distinctions, macro limits, translation-unit and artifact inspection reviewed. Evidence: `native/build/check.py`; `native/advanced/compiler_experiments.py` |
| CPP-02 | Binary/hex, signedness, promotions, conversions, overflow, bit operations | **4/4 accepted.** Exhaustive 12-bit decode; promotion versus conversion, overflow, unsigned masking, byte order and float limits reviewed. Evidence: `examples/sensor_bits.cpp` |
| CPP-03 | Fundamental types, qualifiers, initialization, narrowing, auto, decltype | **4/4 accepted.** Initialization/deduction contracts and narrowing/explicit-conversion rejections reviewed; no uninitialized-value output claimed. Evidence: `native/acceptance/check.py` |
| CPP-04 | Scope, names, linkage, storage duration and lifetime | **4/4 accepted.** Previously accepted scope/storage/lifetime explanations and traces retained; current native inventory verifies supplied programs. Evidence: `project/cpp-block-review-results.json` |
| CPP-05 | Pointers, references, arrays, decay, spans and const combinations | **4/4 accepted.** Previously accepted pointers/arrays/decay, pitch, const and borrowing material retained; bounds and model limits explicit. Evidence: `examples/buffer_layout.cpp` |
| CPP-06 | Expressions, sequencing, evaluation order and value categories | **4/4 accepted.** Previously accepted categories/sequencing retained; permitted argument-order outputs remain a set rather than a false fixed ordering. Evidence: `project/move-native-results.json` |
| CPP-07 | Functions, overload resolution, conversions, defaults and lambdas | **4/4 accepted.** Overloads, ambiguity, defaults, ADL, lambda ownership and type-erasure constraints reviewed. Evidence: `native/functions/check_failures.py`; `native/acceptance/check.py` |
| CPP-08 | Classes, access, invariants, construction, delegation and destruction | **4/4 accepted.** Construction order, delegation, invariants, reference members and injected partial-construction cleanup reviewed. Evidence: `native/acceptance/check.py`; `project/construction-native-results.json` |
| CPP-09 | Copy/move operations, rule of zero/five, elision and noexcept | **4/4 accepted.** Previously accepted copy/move/elision/noexcept cases retained; std::move described as a cast, not a transfer operation. Evidence: `project/move-native-results.json` |
| CPP-10 | RAII, unique/shared/weak ownership, custom deleters and cycles | **4/4 accepted.** POSIX fd wrapper, custom deletion, aliasing control block, weak cycles, shared payload synchronization and frame leases reviewed. Evidence: `native/ownership/unique_fd.cpp`; `native/acceptance/contracts.cpp` |
| CPP-11 | Allocation, alignment, object representation, padding and pools | **4/4 accepted.** Storage versus lifetime, alignment, representation, pool limits and PMR destruction-before-release reviewed. Evidence: `examples/aligned_lifetime.cpp`; `native/advanced/workload_check.py` |
| CPP-12 | Inheritance, overriding/hiding, dynamic dispatch and slicing | **4/4 accepted.** Previously accepted dispatch/slicing/hiding cases retained; static default arguments remain separate from dynamic dispatch. Evidence: `project/cpp-block-review-results.json` |
| CPP-13 | Virtual destruction, pure virtual functions, abstract types and constructor dispatch | **4/4 accepted.** Previously accepted abstract/pure/virtual destruction and constructor-dispatch cases retained; invalid deletion not assigned an output. Evidence: `project/construction-native-results.json` |
| CPP-14 | Multiple/virtual inheritance, casts, RTTI and typical ABI structures | **4/4 accepted.** Diamond subobjects, ambiguous conversion rejection, checked casts and RTTI/ABI limits reviewed. Evidence: `examples/multiple_inheritance.cpp`; `native/acceptance/check.py` |
| CPP-15 | Error handling, exceptions, stack unwinding and guarantees | **4/4 accepted.** Partial cleanup and four candidate-build failures tested; non-throwing commit assumptions and Release checks reviewed. Evidence: `native/errors/unwind.cpp`; `native/acceptance/check.py` |
| CPP-16 | Templates, deduction, specialization, dependent names and instantiation | **4/4 accepted.** Deduction, class partial specialization, dependent names, ADL, instantiation and invalid function specialization reviewed. Evidence: `examples/template_contracts.cpp`; `native/acceptance/check.py` |
| CPP-17 | SFINAE, constraints/concepts, traits, constexpr and consteval | **4/4 accepted.** SFINAE versus body errors, concepts, constexpr/consteval and domain/range checks reviewed with expected rejections. Evidence: `native/exercises/constraints.cpp`; `native/acceptance/check.py` |
| CPP-18 | Vector/string/deque/list/associative containers and invalidation | **4/4 accepted.** Vector/string/deque/list/map/hash and invalidation policies reviewed; tests never dereference an invalidated handle. Evidence: `examples/vector_lifetime.cpp`; `native/acceptance/contracts.cpp` |
| CPP-19 | Iterators, algorithms, comparators, ranges and views | **4/4 accepted.** Iterator categories, algorithm preconditions, strict ordering, lazy views and lifetime reviewed. Evidence: `examples/library_contracts.cpp`; `examples/iterator_erase.cpp` |
| CPP-20 | Optional, variant, expected, span, string_view, chrono and utility types | **4/4 accepted.** Optional/variant/expected, spans/string views and chrono contracts reviewed; C++23 expected remains a native example. Evidence: `examples/library_contracts.cpp`; `native/advanced/expected.cpp` |
| CPP-21 | Threads, jthread, cancellation, mutexes, condition variables and deadlock | **4/4 accepted.** Predicate waits, close/drain behavior, jthread stop, lock ordering, join and shared-state lifetime reviewed. Evidence: `native/exercises/bounded_queue.cpp`; `native/advanced/advanced_contracts.cpp` |
| CPP-22 | Atomics, happens-before, acquire/release, relaxed order and fences | **4/4 accepted.** Both SPSC publication directions, CAS retry/failure ordering, relaxed/SC and fence limits reviewed; stress is not a universal proof. Evidence: `native/advanced/advanced_contracts.cpp` |
| CPP-23 | False sharing, contention, lock-free progress and reclamation | **4/4 accepted.** Contention/progress/ABA/hazard/epoch distinctions reviewed. Reclamation sketches are not claimed as tested production implementations. Evidence: `native/advanced/workload_check.py`; `native/exercises/snapshot.cpp` |
| CPP-24 | Futures, async, thread pools, executors and coroutines | **4/4 accepted.** Pool drain/reject/exception behavior and coroutine ownership/move/early destruction reviewed; scheduling/cancellation are explicit contracts. Evidence: `native/advanced/advanced_contracts.cpp` |
| CPP-25 | ODR, symbols, ELF, static/shared libraries, ABI and C interoperability | **4/4 accepted.** ODR/linkage/ELF/static/shared/C ABI material checked against actual native symbol and client-link evidence. Evidence: `native/toolchain/check.py`; `project/toolchain-gap-results.json` |
| CPP-26 | Optimizer model, inlining, vectorization, LTO/PGO and assembly | **4/4 accepted.** Optimization semantics, vectorizer report, LTO and PGO execution reviewed; no unmeasured speedup asserted. Evidence: `native/advanced/compiler_experiments.py` |
| CPP-27 | CMake targets, dependency boundaries, cross compilation and packaging | **4/4 accepted.** Target interfaces and moved-prefix consumer tested previously. Cross compiler/sysroot/host-tool requirements explained without invented SDK paths. Evidence: `native/toolchain/CMakeLists.txt`; `project/toolchain-gap-results.json` |
| CPP-28 | Design patterns, API design and testability | **4/4 accepted.** Strategy/adapter/factory/observer/state/decorator/facade/DI/PImpl mechanisms and camera boundary contracts reviewed. Evidence: `examples/strategy_pipeline.cpp` |
| CPP-29 | High-performance C++: layouts, allocation policy and data-oriented design | **4/4 accepted.** Allocation counts and layout checksums checked; bytes, latency/throughput, resource lifetime and zero-copy limits reviewed. Evidence: `native/advanced/workload_check.py` |
| CPP-30 | Code review, refactoring, debugging and output prediction | **4/4 accepted.** Failure-stage diagnosis, debugger/instrumentation scope, differential tests and detected DP mutation reviewed. Evidence: `native/acceptance/check.py`; `native/review/check.py` |
| DSA-01 | Complexity, arrays/strings, hash maps, two pointers, sliding windows, sorting and binary search | **4/4 accepted.** Boundary-search and monotone-window invariants, sorting/hash tradeoffs, edge cases and complexity meanings reviewed. Evidence: `examples/search_boundary.cpp`; `examples/window_counts.cpp`; `examples/detection_reduce.cpp` |
| DSA-02 | Ring buffers, heaps/top-k, interval merging, timestamp matching and bounded resources | **4/4 accepted.** Bounded queues, top-k, interval conventions and timestamp objective reviewed; greedy matching checked against 256 recursive oracle cases. Evidence: `examples/timestamp_matching.cpp`; `examples/top_k.cpp`; `examples/bounded_ring.cpp`; `examples/merge_intervals.cpp` |
| DSA-03 | Trees, spatial structures, BFS/DFS, dependency ordering, grid paths and cache tradeoffs | **4/4 accepted.** DFS/BFS/topological/grid/tree/spatial mechanisms and complexity reviewed; KD tree passes brute-force comparisons and tie tests. Evidence: `examples/bfs_distances.cpp`; `examples/dependency_order.cpp`; `native/advanced/spatial_index.cpp` |
| DSA-04 | Recursion, memoization/tabulation, bit manipulation, correctness arguments and interview exercises | **4/4 accepted.** Recursive memoization and tabulation compared with a subset oracle; state, update direction, stack/numeric/bitmask bounds reviewed. Evidence: `native/acceptance/contracts.cpp`; `examples/dp_paths.cpp` |

## Validation records

- `all-cpp-native-review.json`: every browser C++ source has an expected-output fixture; no source is left uncovered.
- `cpp-acceptance-results.json`: four native positive builds, nine expected compilation rejections and one detected DP mutation.
- `advanced-compiler-results.json`: template/library cases plus timestamp matching in C++17 and C++20 using the shipped worker/compiler.
- `advanced-native-results.json`: concurrency/coroutines, expected and KD-tree checks.
- `toolchain-gap-results.json`: retained CMake Debug/Release, CTest, installation, moved-prefix independent-consumer and static/shared C-client evidence. Unchanged CMake inputs were not rerun solely to change this milestone label.
- `compiler-experiment-results.json` and `workload-evidence.json`: actual host observations with recorded limitations.
- `CPP_BROWSER_FINAL.md`: final browser integration observations.

## Reproduce focused checks

```
python3 project/check_cpp_examples.py
python3 native/acceptance/check.py
python3 native/advanced/check.py
node tests/cpp-compiler.test.cjs advanced
node --test tests/*.test.cjs
```

Some historical audit files describe earlier incomplete milestones. This document, `cpp-acceptance.json`, `PROGRESS.md` and the live tracker are the current authority. No hardware result or offline pass is inferred from content acceptance.
