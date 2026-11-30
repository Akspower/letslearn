# Native exercises: predict, explain, run, change, check

From the website root:

```sh
python3 native/exercises/check.py
python3 native/toolchain/check.py
```

The first needs Python 3 and a C++20-capable native compiler. The second also needs CMake/CTest 3.20+, gcc, ar, nm and readelf; its ELF checks target Linux. CMake 4.4.4 was used in the recorded run. These tools are for native exercises; reading the website requires none of them.

| Exercise | Expected outcome | Challenge |
|---|---|---|
| bounded_queue.cpp | 20 × 1000-item drains, sum 499500 each; close rejects pushes and drains old items | Explain both wait predicates, both close notifications, and caller lifetime obligations |
| snapshot.cpp | Existing owner sees frame 1, new owner sees 2; old weak pointer expires after final old owner resets | Separate publication from reclamation; explain why a raw-pointer substitution is unsafe |
| constraints.cpp | Unsigned same-type dimensions accepted; signed, mixed and bool rejected | Distinguish deduction failure from failed constraints; extend overflow boundary assertions |
| C ABI | Seven boundary values map to 0/0/0/42/100/100/100 | Remove C linkage in a temporary copy and diagnose object symbols |
| CMake package | Debug/Release and relocated installed consumers pass | Break INSTALL_INTERFACE in a copy; diagnose, restore and retest |
| Optimization | Bounded loop and formula agree | Review arithmetic domain before enlarging it; separate correctness, assembly and timing evidence |

Solutions and expected behavior are explained in each lesson's Go deeper section. Source files are complete reference implementations that can be modified locally. Native thread examples cannot run inside the packaged WASI workbench.

Queue tests cover close races but do not force a particular scheduling interleaving. Close and join all users before destruction. The deque may allocate; mutex waiting is not a realtime guarantee. Snapshot ownership protects lifetime, not arbitrary mutable payload access or lock-free progress. Constraints reject bool intentionally. Tests use strict warnings and UBSan, with per-process timeouts; they do not establish ThreadSanitizer coverage, fairness, progress proofs, board timings or hazard/epoch correctness.
