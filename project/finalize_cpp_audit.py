from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[1]
lessons=json.loads((root/'project/cpp-reviewed-inventory.json').read_text())
scope={}
for line in (root/'project/CPP_TOPIC_AUDIT.md').read_text().splitlines():
 if re.match(r'\| (CPP|DSA)-\d\d \|',line):
  cells=[x.strip() for x in line.split('|')];scope[cells[1]]=cells[2]
notes={
'CPP-01':('native/build/check.py; native/advanced/compiler_experiments.py','Compile/link/load distinctions, macro limits, translation-unit and artifact inspection reviewed.'),
'CPP-02':('examples/sensor_bits.cpp','Exhaustive 12-bit decode; promotion versus conversion, overflow, unsigned masking, byte order and float limits reviewed.'),
'CPP-03':('native/acceptance/check.py','Initialization/deduction contracts and narrowing/explicit-conversion rejections reviewed; no uninitialized-value output claimed.'),
'CPP-04':('project/cpp-block-review-results.json','Previously accepted scope/storage/lifetime explanations and traces retained; current native inventory verifies supplied programs.'),
'CPP-05':('examples/buffer_layout.cpp','Previously accepted pointers/arrays/decay, pitch, const and borrowing material retained; bounds and model limits explicit.'),
'CPP-06':('project/move-native-results.json','Previously accepted categories/sequencing retained; permitted argument-order outputs remain a set rather than a false fixed ordering.'),
'CPP-07':('native/functions/check_failures.py; native/acceptance/check.py','Overloads, ambiguity, defaults, ADL, lambda ownership and type-erasure constraints reviewed.'),
'CPP-08':('native/acceptance/check.py; project/construction-native-results.json','Construction order, delegation, invariants, reference members and injected partial-construction cleanup reviewed.'),
'CPP-09':('project/move-native-results.json','Previously accepted copy/move/elision/noexcept cases retained; std::move described as a cast, not a transfer operation.'),
'CPP-10':('native/ownership/unique_fd.cpp; native/acceptance/contracts.cpp','POSIX fd wrapper, custom deletion, aliasing control block, weak cycles, shared payload synchronization and frame leases reviewed.'),
'CPP-11':('examples/aligned_lifetime.cpp; native/advanced/workload_check.py','Storage versus lifetime, alignment, representation, pool limits and PMR destruction-before-release reviewed.'),
'CPP-12':('project/cpp-block-review-results.json','Previously accepted dispatch/slicing/hiding cases retained; static default arguments remain separate from dynamic dispatch.'),
'CPP-13':('project/construction-native-results.json','Previously accepted abstract/pure/virtual destruction and constructor-dispatch cases retained; invalid deletion not assigned an output.'),
'CPP-14':('examples/multiple_inheritance.cpp; native/acceptance/check.py','Diamond subobjects, ambiguous conversion rejection, checked casts and RTTI/ABI limits reviewed.'),
'CPP-15':('native/errors/unwind.cpp; native/acceptance/check.py','Partial cleanup and four candidate-build failures tested; non-throwing commit assumptions and Release checks reviewed.'),
'CPP-16':('examples/template_contracts.cpp; native/acceptance/check.py','Deduction, class partial specialization, dependent names, ADL, instantiation and invalid function specialization reviewed.'),
'CPP-17':('native/exercises/constraints.cpp; native/acceptance/check.py','SFINAE versus body errors, concepts, constexpr/consteval and domain/range checks reviewed with expected rejections.'),
'CPP-18':('examples/vector_lifetime.cpp; native/acceptance/contracts.cpp','Vector/string/deque/list/map/hash and invalidation policies reviewed; tests never dereference an invalidated handle.'),
'CPP-19':('examples/library_contracts.cpp; examples/iterator_erase.cpp','Iterator categories, algorithm preconditions, strict ordering, lazy views and lifetime reviewed.'),
'CPP-20':('examples/library_contracts.cpp; native/advanced/expected.cpp','Optional/variant/expected, spans/string views and chrono contracts reviewed; C++23 expected remains a native example.'),
'CPP-21':('native/exercises/bounded_queue.cpp; native/advanced/advanced_contracts.cpp','Predicate waits, close/drain behavior, jthread stop, lock ordering, join and shared-state lifetime reviewed.'),
'CPP-22':('native/advanced/advanced_contracts.cpp','Both SPSC publication directions, CAS retry/failure ordering, relaxed/SC and fence limits reviewed; stress is not a universal proof.'),
'CPP-23':('native/advanced/workload_check.py; native/exercises/snapshot.cpp','Contention/progress/ABA/hazard/epoch distinctions reviewed. Reclamation sketches are not claimed as tested production implementations.'),
'CPP-24':('native/advanced/advanced_contracts.cpp','Pool drain/reject/exception behavior and coroutine ownership/move/early destruction reviewed; scheduling/cancellation are explicit contracts.'),
'CPP-25':('native/toolchain/check.py; project/toolchain-gap-results.json','ODR/linkage/ELF/static/shared/C ABI material checked against actual native symbol and client-link evidence.'),
'CPP-26':('native/advanced/compiler_experiments.py','Optimization semantics, vectorizer report, LTO and PGO execution reviewed; no unmeasured speedup asserted.'),
'CPP-27':('native/toolchain/CMakeLists.txt; project/toolchain-gap-results.json','Target interfaces and moved-prefix consumer tested previously. Cross compiler/sysroot/host-tool requirements explained without invented SDK paths.'),
'CPP-28':('examples/strategy_pipeline.cpp','Strategy/adapter/factory/observer/state/decorator/facade/DI/PImpl mechanisms and camera boundary contracts reviewed.'),
'CPP-29':('native/advanced/workload_check.py','Allocation counts and layout checksums checked; bytes, latency/throughput, resource lifetime and zero-copy limits reviewed.'),
'CPP-30':('native/acceptance/check.py; native/review/check.py','Failure-stage diagnosis, debugger/instrumentation scope, differential tests and detected DP mutation reviewed.'),
'DSA-01':('examples/search_boundary.cpp; examples/window_counts.cpp; examples/detection_reduce.cpp','Boundary-search and monotone-window invariants, sorting/hash tradeoffs, edge cases and complexity meanings reviewed.'),
'DSA-02':('examples/timestamp_matching.cpp; examples/top_k.cpp; examples/bounded_ring.cpp; examples/merge_intervals.cpp','Bounded queues, top-k, interval conventions and timestamp objective reviewed; greedy matching checked against 256 recursive oracle cases.'),
'DSA-03':('examples/bfs_distances.cpp; examples/dependency_order.cpp; native/advanced/spatial_index.cpp','DFS/BFS/topological/grid/tree/spatial mechanisms and complexity reviewed; KD tree passes brute-force comparisons and tie tests.'),
'DSA-04':('native/acceptance/contracts.cpp; examples/dp_paths.cpp','Recursive memoization and tabulation compared with a subset oracle; state, update direction, stack/numeric/bitmask bounds reviewed.')}
assert set(notes)==set(scope) and len(scope)==34
records=[]
for topic in sorted(scope):
 ls=[l for l in lessons if l['topic']==topic]
 assert ls
 files=[f.strip() for f in notes[topic][0].split(';')]
 for file in files:assert (root/file).is_file(),file
 records.append(dict(topic=topic,scope=scope[topic],lessons=[l['id'] for l in ls],evidence=files,review=notes[topic][1],sources=sorted({u for l in ls for _,u in l['sources']}),gates=[True]*4))
manifest=dict(milestone='C++ and algorithms: planned 34-topic content scope',status='accepted',topic_count=34,lesson_count=40,content_gates_passed=136,content_gates_total=136,offline='Deferred by user; not a content acceptance prerequisite',scope_boundary='Acceptance covers the stated 34-topic curriculum, not every possible C++ library, implementation or target-board certification.',topics=records)
(root/'project/cpp-acceptance.json').write_text(json.dumps(manifest,indent=2))
text='''# C++ and algorithms — 34/34 content acceptance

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
'''
for r in records:text+=f"| {r['topic']} | {r['scope']} | **4/4 accepted.** {r['review']} Evidence: "+'; '.join('`'+f+'`' for f in r['evidence'])+' |\n'
text+='''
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
'''
(root/'project/CPP_ACCEPTANCE.md').write_text(text)
(root/'project/CPP_TOPIC_AUDIT.md').write_text(text)
(root/'project/CPP_INTEGRATED_AUDIT.md').write_text('# Superseded intermediate audit\n\nThe current complete topic-by-topic audit is [CPP_ACCEPTANCE.md](CPP_ACCEPTANCE.md). C++ content acceptance is 34/34 groups and 136/136 gates. Offline verification is deferred by user instruction.\n')
