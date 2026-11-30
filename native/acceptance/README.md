# C++ acceptance laboratory

From the extracted website directory:

```sh
python3 native/acceptance/check.py
```

Requires Python 3 and a native C++ compiler supporting C++20 concepts/consteval. This is a native laboratory: the bundled browser runtime does not support every exception/thread facility.

`contracts.cpp` is complete source. `check.py` builds C++17 and C++20 in an instrumented debug mode and an optimized release mode with assertions disabled. Explicit checks remain active in both modes. It also compiles nine intentionally invalid snippets and requires rejection, without depending on compiler diagnostic wording. Finally it mutates the DP loop direction in a temporary copy and requires the regression to detect the fault. The shipped source is not changed.

| Contract | Evidence | Change to explore |
|---|---|---|
| Construction cleanup | Lease count returns to zero after injected failure | Put acquisition into an unowned raw pointer and explain the missing cleanup; do not retain that broken implementation |
| Strong exception guarantee | Four injected stages leave original values unchanged | Mutate the live vector before candidate completion and observe the regression |
| Custom deletion | One release after unique ownership transfer | Explain why deleting the borrowed raw address separately would double-release |
| Aliasing ownership | Alias retains owner after original reset | Release the alias and observe weak expiration |
| Weak cycle edge | Parent can die while child remains | Draw the leak introduced by changing the parent link to shared ownership |
| Containers | Only valid stable references/iterators are used | Predict invalidation before changing reserve/erase/rehash |
| Templates/types | Static assertions, partial class specialization, SFINAE and ADL | Read the paired negative cases and classify the failing stage |
| DP | 256 cases compared with a subset oracle | Descending-to-ascending mutation is detected; explain 0/1 versus unbounded reuse |

The subset oracle is intentionally bounded to five items, positive small weights, nonnegative values and small capacities. It is not an unchecked general-purpose API. No test claims to execute undefined behavior safely. Native instrumentation is supporting evidence, not proof of all inputs, all interleavings or target-board behavior.
