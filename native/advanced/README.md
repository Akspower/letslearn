# Advanced C++ laboratory

Run from the extracted site directory with Python 3 and a native GCC toolchain. The browser compiler is for single-threaded C++17/20 examples; these native exercises deliberately use facilities outside its runtime.

```
python3 native/advanced/check.py
python3 native/advanced/compiler_experiments.py
python3 native/advanced/workload_check.py
```

The first script requires C++20 threads/coroutines and C++23 `std::expected`; the other two require GCC-compatible diagnostic/profile flags and `nm`. No target board is required. Compiler errors from an older toolchain indicate an unsupported prerequisite, not an incorrect language concept. Every script builds in a temporary directory and saves results under `project/`.

| Exercise | Read the invariant first | Change and predict | Evidence and limitation |
|---|---|---|---|
| SPSC ring | Only producer writes head; only consumer writes tail. One slot remains empty. | Change N from 17 to 2; retain 500,000 ordered transfers. | Full, empty, wrap and ordering checks; stress passing does not prove all interleavings. |
| Publication | Producer slot write precedes release head; consumer acquire observes publication. Consumer release tail protects slot reuse. | Explain why removing either acquire/release pair breaks the proof. Do not run a deliberate race as an output puzzle. | UBSan is not a race detector; atomic hardware lock-freedom is not promised. |
| Stop-aware wait | Cancellation is a request; the worker observes it and exits before shared state dies. | Replace the stop-aware wait with an ordinary wait and predict why request_stop alone cannot wake it. | Test deliberately requests stop immediately, covering scheduling before or during the wait; no forced-interleaving proof. |
| Thread pool | Close rejects new work and drains accepted jobs; destruction joins all workers. | Submit a throwing job; retrieve its future and explain where the exception travels. | 100 results, exception and rejection checked. Unbounded queue; no real-time deadline. A job must not destroy its own pool or block all workers waiting on jobs in the same pool. |
| Coroutine | Wrapper owns exactly one suspended frame. Final suspension leaves destruction to that owner. | Stop after one yield and move the wrapper. Identify which destructor destroys the frame. | Exhaustion, early destruction, move and exception paths checked. This generator is synchronous, not an executor or asynchronous I/O runtime. |
| KD tree | A subtree may be skipped only when its distance bound excludes a better answer. | Replace `<=` with `<` in the far-side check and search for a tie-rule violation. | 600 brute-force oracle comparisons plus duplicates/ties. Coordinates constrained to −1000…1000; build O(n log² n), query O(n) worst case. |
| Expected | A failed validation contains a declared error instead of a usable dimension. | Test zero and the largest supported int. Compare error-return policy with exceptions. | Native C++23 only; expected does not itself supply an application error policy. |
| Compiler | Changing an optimization mode must preserve this defined program’s result. | Compare assembly and vectorization remarks before drawing a timing conclusion. | Preprocessing, assembly, symbols, LTO and train/use PGO executed; no speedup claimed. |
| Resource workload | Counters, allocation counts and sums remain equal before timing matters. | Increase element count beyond arena capacity and predict `bad_alloc`. | Null upstream makes exhaustion explicit. Timings include thread startup/join; local loops may be collapsed. No isolated false-sharing or AoS/SoA timing claim. |

## Explain before coding

For each exercise, write its input domain, ownership, failure policy, ordering rule and shutdown sequence. Predict the result, run the unmodified example, then change one condition. Explain a failure using the contract, not a memorized output.

## Further validation

ThreadSanitizer on a supported native environment, allocation-failure injection, forced scheduling tests and actual board profiling remain separate work. A successful host test must not be reported as Jetson, Qualcomm or Renesas validation.
