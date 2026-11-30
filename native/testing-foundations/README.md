# Testing foundations — executable companions

These exercises support VFY-01–09. The website contains nine independent portable C++ models; the files here use host APIs, instrumentation or CPU PyTorch and run outside its browser compiler.

## Run the practical checks

From the website root, with GCC14+, Python3, GStreamer development packages and the `videotestsrc`/`appsink` plugins installed:

```bash
python3 native/testing-foundations/verify.py
python3 native/testing-foundations/ai_checks.py
```

The second command requires a compatible CPU PyTorch environment. Use a project virtual environment, install a CPU wheel using the platform instructions at https://pytorch.org/get-started/locally/, and record its version. No model or dataset download is needed. The recorded run used PyTorch2.15.0+cpu, float64, seed9075 and one CPU thread. Changing framework/platform may change exact results; inspect failures before changing tolerances.

Normal GStreamer builds use `pkg-config --cflags --libs gstreamer-app-1.0 gstreamer-video-1.0`. The recorded host had installed GStreamer1.26.2 runtime libraries but no development headers. Matching official Debian development packages were extracted into a temporary directory; `FIELDWORK_GST_SDK` selects this fallback. That directory, PyTorch installation and compiled binaries are not shipped. Do not interpret source availability as installed dependencies on another machine.

## Exercise map and expected observations

| Topic | File / procedure | Expected evidence |
|---|---|---|
| Requirements | `contracts.hpp`, `contract_tests.cpp` | At now1000ms, timestamps900/901/903/905 accept; age101 and skew6 reject; missing/duplicate IDs and mixed clocks reject |
| Levels and doubles | `contract_tests.cpp`, `gst_adapter_test.cpp` | Fake dark→missing→bright sequence, mean35 ignoring padding; actual GStreamer black/white source classification and EOS |
| Test design | `contract_tests.cpp` | Equality and neighboring boundaries; rejection precedence;500 oracle, permutation and common-clock translation cases with fixed seed |
| Diagnostics | `warning.cpp`, `analyzer.c`, `defects.cpp` | Deliberate conversion warning; GCC C analyzer UAF; separate ASan/UBSan/TSan/LSan observations and runtime limitations |
| Coverage | `coverage.cpp` | Real gcov branch/condition output; boundary mutant survives weak suite and is killed by age100 |
| Robustness | `parser.hpp`, `fuzz.cpp` |10,000 seeded packets; structured valid lengths/prefix truncations/checksum errors; reduced legacy false accept and subsequent valid input |
| Operators | `ai_checks.py` | Independent convolution/pooling values, borders, layout, dtype errors, NaNs and smooth gradcheck |
| Updates | `ai_checks.py` | Hand BCE/SGD/Adam values, momentum with zero gradient, None/freeze semantics, accumulation and optimizer resume |
| Training | `ai_checks.py` | Tiny overfit, detached-loop failure, capacity-specific shuffled-label contrast, modes and next-step checkpoint replay |

The age examples use educational limits, not an approved vehicle requirement. Native timestamps are signed64-bit nonnegative values; subtract only after validating ordering. The image reference uses an owned copy, positive row stride and GRAY8. `optional` deliberately combines missing/EOS/error in this small interface; a production adapter should expose the distinctions required by its consumers.

## Run and interpret individual diagnostic profiles

These specimens intentionally contain defects. Build into a temporary directory. Use separate profiles, and expect the defective processes to exit abnormally only when the intended diagnostic is present.

```bash
mkdir -p /tmp/fieldwork-diagnostics
g++ -std=c++17 -Wall -Wextra -Wconversion -Werror -c native/testing-foundations/warning.cpp -o /tmp/fieldwork-diagnostics/warning.o
gcc -O0 -fanalyzer -c native/testing-foundations/analyzer.c -o /tmp/fieldwork-diagnostics/analyzer.o
g++ -std=c++17 -O0 -g -pthread -DCASE=1 -fsanitize=address -fno-omit-frame-pointer native/testing-foundations/defects.cpp -o /tmp/fieldwork-diagnostics/uaf
/tmp/fieldwork-diagnostics/uaf
g++ -std=c++17 -O0 -g -pthread -DCASE=2 -fsanitize=undefined -fno-sanitize-recover=all native/testing-foundations/defects.cpp -o /tmp/fieldwork-diagnostics/overflow
/tmp/fieldwork-diagnostics/overflow
g++ -std=c++17 -O0 -g -pthread -DCASE=4 -fsanitize=thread native/testing-foundations/defects.cpp -o /tmp/fieldwork-diagnostics/race
/tmp/fieldwork-diagnostics/race
```

CASE3 is the leak specimen; compile with `-fsanitize=leak`. CASE0 is the corrected ownership/wide-arithmetic/atomic example. Check `project/testing-foundations/native-commands.json` for exact observed commands, exit codes and diagnostics. No core dumps or compiled defects are distributed.

**Observed runtime boundary:** LeakSanitizer reports a fatal runtime error with its ptrace warning in this host. That is not a detected application leak and not a clean result. The default corrected ASan/UBSan run also reaches that leak-runtime failure. A separately recorded corrected profile disables only leak detection (`ASAN_OPTIONS=detect_leaks=0`) to check address/undefined behavior; it does not establish leak freedom. TSan's observed data race is a CPU race, not a GPU diagnostic.

## Cppcheck, clang-tidy and structured runners

The CMake/CTest host project was built and its five tests executed. The static-analysis commands below are reproducible guidance for an environment with those tools installed; the current evidence does **not** claim Cppcheck, clang-tidy, GoogleTest, Catch2 or VectorCAST execution.

```bash
cmake -S native/testing-foundations -B /tmp/fieldwork-vfy-build -DCMAKE_EXPORT_COMPILE_COMMANDS=ON
cmake --build /tmp/fieldwork-vfy-build
ctest --test-dir /tmp/fieldwork-vfy-build --output-on-failure
cppcheck --project=/tmp/fieldwork-vfy-build/compile_commands.json --enable=warning,style,performance,portability --error-exitcode=1
clang-tidy -p /tmp/fieldwork-vfy-build native/testing-foundations/contract_tests.cpp
```

The CMake project contains valid host tests and the coverage mutation fixture; intentional UAF/overflow/race specimens are separate. Select target macros/includes and reviewed rule sets for your real application. In GoogleTest, translate each independent named check into a fixture/parameterized test; use fatal assertions to guard access to missing values, then check values with appropriate tolerances. Keep a failing assertion's input and requirement ID in its message.

For VectorCAST, choose the licensed product/version, compiler and target environment; import the unit and dependencies; review generated harnesses/stubs; enter requirement-derived inputs and expected values; execute; inspect failures and coverage; export traceable reports. Automatic harness generation does not make the oracle independent or qualify a safety process. CANoe is a different network/ECU simulation and test workflow; UDS is a diagnostic protocol, not an alternative name for unit testing.

## Read coverage without inflating the claim

`gcov-summary.txt` and `coverage.cpp.gcov` retain the actual run. The complete small source reached100% line execution and100% branch-site execution, but only64.71% of branch outcomes were taken at least once and61.76% of condition outcomes covered. Those are different metrics. The `ready` decision demonstrates independent effects; test-harness assertions add their own decisions, whose failure outcomes are not all exercised. This is not whole-product MC/DC completion.

The manually introduced age mutant survives the weak suite and exits3 when the equality requirement is included. One mutant is not a mutation score for the project. The fuzz run's10,000 arbitrary packets accepted zero; the separate constructed corpus exercises all valid payload lengths, so valid behavior is still tested. The byte-deletion reducer produces `A5 09 09`; this is a length-mismatch regression, not an exploit.

## Evidence to retain on target

Record source/configuration hashes, compiler/tool/framework versions, board/BSP/driver, camera and clock origin, test data, seed, expected/observed outputs and limits. Repeat the real adapter contract with your camera and model boundary before claiming hardware coverage. Capture DMA-BUF ownership and device completion independently from this owned-copy host example. No physical camera, GPU, HIL, licensed tool or certification claim is made here.

See [the full19-topic execution plan](../../project/TESTING_VALIDATION_PLAN.md) and [current evidence](../../project/testing-foundations/native-results.json).
