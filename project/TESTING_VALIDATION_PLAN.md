# Testing & Validation — complete19-topic execution plan

**All 19 declared teaching groups are complete.** VFY-01–09 cover requirements through training sanity; VFY-10–19 cover evaluation, deployment, graphics, camera recovery, timing, resilience, simulation, safety reasoning, statistics and workbench correctness. The table below describes the learning sequence and tool choices. For exact executed results and limits, see [the closure audit](testing-closure/AUDIT.md) and [host procedures](../native/testing-closure/README.md). The next curriculum subject is Networks & Protocols, beginning at NET-01.

## One practical thread

Use a four-camera perception system: capture → timestamp selection → preprocessing → inference → postprocessing → output. Begin with small host contracts, then exercise real available software boundaries, then explain what needs physical hardware. Keep the original234 topic IDs and14 subjects unchanged. The current examples use educational100ms age and5ms skew limits; those are not approved safety requirements for an ADAS product.

For every topic, provide quick revision, simple intuition with analogy limits, deeper mechanism, a changing visual, editable portable C++ with observed output, an independent worked oracle, defect cases, interview cards and primary references. Put native SDK/framework/tool code in a clearly labeled companion. Do not turn the learner pages into a developer audit dashboard.

## Tool selection and evidence workflow

| Layer | Start with | How to use it | What to keep / limits |
|---|---|---|---|
| Requirements and traceability | Markdown/CSV IDs; requirements tool when already used by the team | Write observable input, output, units, equality, failure behavior and operating assumptions; link design and test | Requirement→design→test→observed result→limits; a requirements tool does not supply a valid oracle |
| Host C++ logic | GCC/Clang; small deterministic harness, GoogleTest/Catch2; CMake/CTest | Build actual source, reset fixtures, assert independent expected values, preserve failure inputs | Compiler/configuration, exact assertions and output; target behavior remains separate |
| Embedded unit/integration | VectorCAST with licensed supported compiler/target environment | Configure environment; review generated harness/stubs; add requirement-derived cases; inspect coverage and regressions | Product/version/license and target configuration; harness generation is not certification |
| Static code checks | Compiler warnings, Cppcheck, clang-tidy; reviewed coding rules | Export real compile database, include target macros/headers, triage findings, scope justified suppressions | Findings, rationale and config; false positives and false negatives remain possible |
| CPU runtime diagnostics | ASan/UBSan, separate TSan; LSan/Valgrind where supported | Run small reproducer with symbols, inspect first root-cause stack, repair, rerun relevant valid cases | Expected diagnostic versus runtime failure; no clean-run claim for a tool that failed to initialize |
| Coverage and mutation | gcov/lcov or LLVM coverage; manual mutants before a larger engine | Isolate coverage output, execute meaningful assertions, inspect uncovered outcomes, classify survivors | Denominator, exclusions, equivalent mutants, requirement gaps; line coverage is not correctness |
| Robustness | Structured corpus plus libFuzzer/AFL++ when available | Bound bytes/time/resources, mutate, retain new interesting inputs, minimize failures and add regressions | Seed/corpus/reproducer and campaign limits; random fuzzing must not be relabeled coverage-guided |
| AI numerics/training | CPU PyTorch, independent hand/NumPy references | Check tiny values/gradients/shapes, update state, one-batch fit and deliberate broken controls | Dtype/tolerance, framework/device, seed, checkpoints, intermediate values; no generalization claim from tiny fit |
| AI deployment | ONNX Runtime/TensorRT/QNN or actual selected backend | Compare pre/postprocessing, supported ops, intermediates, shapes and task metrics | First mismatch, fallback/configuration, model/data hashes; source review is not backend execution |
| GPU/graphics | Compute Sanitizer, Nsight, OpenGL debug output, Vulkan validation layers | Pair diagnostics with output oracles; include lifetime, synchronization and format/layout cases | Driver/device/tool versions; software rendering or CPU OpenCL is not physical GPU evidence |
| Camera/media | v4l2 tools, GStreamer inspect/debug/DOT, trace/replay utilities | Record sequence/timestamp/stride/color contracts, inject controlled faults, check recovery and teardown | Real versus synthetic source, clock provenance and memory ownership; caps alone do not prove zero-copy |
| Network/ECU testing | SocketCAN/can-utils, Wireshark/tcpdump; licensed CANoe where applicable | Define frames, timing, expected responses and fault sequences; replay in an authorized local setup | Transport/protocol trace, ECU/simulator boundary; UDS is a protocol, not a test framework |
| Performance and soak | perf, Nsight Systems, target telemetry, bounded load generators | Warm up, collect distributions under recorded load, monitor resources/thermal/power, stop on defined bounds | Raw samples and configuration; desktop throughput is not Orin/Qualcomm/V4H performance |
| Simulation and hardware | MIL/SIL/PIL/HIL/VIL, ROS replay/CARLA/Isaac or project simulator | Name the real component and simulated signals; define fault/scenario matrix and ground truth | Timing/model fidelity and scenario coverage; simulator success is not vehicle validation |
| Website/lab usability | Node source/route checks plus browser automation/manual accessibility checks when resumed | Verify source-output identity, stale-run handling, navigation, keyboard, zoom, storage and assets | Automated versus observed-browser evidence; broad direct-file/offline release checks remain deferred |

These are selection guidelines, not a claim that every named tool is installed or executed. Prefer the smallest tool that answers the current question. Do not add heavyweight infrastructure before a requirement and oracle exist.

## Topic-by-topic work packages

| ID | Teaching / practical work | Tools and steps | Evidence needed |
|---|---|---|---|
| VFY-01 | Requirements, acceptance, V&V/IV&V, traceability and oracles | Write camera contract with clock/units/equality; derive hand cases; map design and unresolved assumptions | Trace table with exact input/expected/observed and physical-camera limits |
| VFY-02 | Unit/component/integration/system/end-to-end, host/target, doubles and fixtures | Test owned GRAY8 consumer using scripted fake, then actual GStreamer synthetic source and appsink adapter | Missing versus dark distinction, padding oracle35, black/white/EOS real API output |
| VFY-03 | Partitions, boundaries, negative cases, states, decisions, combinations and properties |99/100/101ms and4/5/6ms; identity/clock failures; fake recovery; seeded oracle/permutation/time-shift cases | Defect class per case, seed, assumptions and masking/combination limits |
| VFY-04 | Warnings, rules, static and dynamic diagnostics | Intentional conversion/UAF/overflow/race/leak specimens; independent profiles; triage and corrected run | Actual signatures and tool failures; Cppcheck/clang-tidy workflow without invented execution |
| VFY-05 | Statement/branch/condition/MC/DC, mutation, exclusions and unreachable code | Instrument small decision with gcov; isolate condition effects; run weak and strong suites against boundary mutant | Actual denominator/outcome report, survivor and killed mutant, no whole-project MC/DC claim |
| VFY-06 | Fuzzing, malformed parsers, bounded resources and recovery | Complete-packet grammar; constructed corpus; seeded random harness; reducer; valid input after fault | Small regression bytes, limits, parser output and explicit campaign type |
| VFY-07 | Shapes/dtypes/strides, borders, gradients, tolerance and numerical exceptions | Hand convolution/pool; noncontiguous input; finite gate; smooth float64 gradcheck; ReLU kink reasoning | Independent values, chosen tolerance and actual CPU framework results |
| VFY-08 | Activation/loss derivatives, optimizer state, zero gradients, accumulation, freeze/resume | Hand sigmoid/BCE/SGD/Adam; compare framework; check state, None, stale grad and scaled microbatches | Exact steps and update-state comparisons, framework convention/precision limits |
| VFY-09 | Training sanity, label shuffle, gradient/activation inspection, modes and checkpoint | Fit known affine batch; break gradient path; shuffle labels under known capacity; check BN/dropout and serialized next-step replay | Loss/gradient/prediction evidence, broken control, checkpoint identity, no held-out accuracy claim |
| VFY-10 | Dataset evaluation, leakage/annotation audits, slices, thresholds/calibration/OOD/uncertainty | Build tiny scene-grouped manifest; inject duplicate/adjacent-frame leakage; audit labels; sweep thresholds; compute confusion/slice metrics and intervals | Split identities, class counts, precise metric definition, confidence interval assumptions and calibration curves |
| VFY-11 | Export/quantization/backend parity and preprocessing/postprocessing | Export a tiny known model on available backend; compare input transform, intermediate tensors and outputs; exercise dynamic shapes and fallback reporting | First mismatching tensor, dtype/tolerance, backend availability, task-level impact as well as numeric error |
| VFY-12 | GPU/graphics correctness and diagnostics | Reuse existing GPU companions; introduce bounded index/barrier/layout/lifetime mistakes in supported runtime; compare small images/kernels to CPU oracle | Correct output plus diagnostic evidence; retain CUDA/Vulkan physical-device gaps instead of inventing runs |
| VFY-13 | Camera/media continuity, colors/planes/sync, corruption, reconnect and EOS | Reuse real GStreamer host pipeline; inject sequence gaps, wrong stride/timestamps/black frames; exercise controlled stop/restart; supply target camera worksheet | Fault input/trace, recovery and cleanup behavior; physical disconnect and DMA-BUF lifetime remain target-specific |
| VFY-14 | Performance distributions, frame age, jitter, copies and load | Define clock/start/end; warm up; separate wall/device timing; collect repeated samples; calculate p50/p95/p99; compare copy/allocation changes | Raw samples, workload/build/device config, distribution and clock assumptions; no fastest-run headline |
| VFY-15 | Stress/load/soak, thermal/power, exhaustion, delays and repeated lifecycle | Define resource budgets and bounded duration; inject slow consumer/storage/network; monitor queue/memory/latency; start/stop repeatedly | Time series, bounded-resource assertions, degradation/recovery and host-versus-target thermal/power limits |
| VFY-16 | MIL/SIL/PIL/HIL/VIL, fault injection, replay and scenarios | Draw real/simulated boundary; replay recorded/synthetic data; vary meaningful scenario axes; design a board/HIL worksheet | Requirement supported by each setup, timing/fidelity limits, fault timing and traceable scenario seed |
| VFY-17 | Safety/SOTIF/process, FMEA/FTA, diagnostic coverage, qualification and independence | Work an educational sensor-stall hazard chain and fault tree; separate malfunction from performance insufficiency; map reviews/tool confidence questions | Explicit noncertification boundary; actual product process requires appropriate standards, competent review and licensed material |
| VFY-18 | Repeats, variability, uncertainty, bootstrap/hypothesis assumptions and multiple comparisons | Use paired recorded workloads; show noisy apparent gains; compute effect size/interval; preserve grouping for resampling | Raw paired/grouped data, assumptions, uncertainty and no leakage or cherry-picked best result |
| VFY-19 | Website/lab correctness and truthful output | Teach stale-run/source integrity, Stop/Reset, storage failure, keyboard/zoom/themes and offline asset strategy; execute only checks within resumed scope | Distinguish teaching lesson completion from actual broad browser/offline release audit, which remains separately deferred |

## Repeatable execution procedure

1. Read the exact scope and verification goal in `assets/coverage.js`. Identify prerequisites and one concrete failure the learner should diagnose.
2. Write the contract and independent expected values before implementing the example. Name units, dtype/layout, inclusivity, resource limits and reset behavior.
3. Build the smallest meaningful reference. Run its valid cases, boundary cases and at least one intentional defect/control. Never count an unrelated startup failure as successful fault detection.
4. Add the interactive model with bounded controls, a readable visual and a statement distinguishing it from arbitrary edited-code execution. Check its events and boundary outputs.
5. Register portable C++ source, actual compiler output and hashes. Keep native SDK/Python/tool examples separately labeled and provide commands and expected diagnostics.
6. Run the focused checks, then one integrated cheap test/route pass. Reuse unchanged historical native evidence; do not re-run every old GPU/AI suite for a prose edit.
7. Update acceptance only when all four teaching gates have substantive evidence. Leave inaccessible hardware/tool paths explicitly unverified. Update current status/handover and the complete ZIP.

## Four teaching gates and execution boundaries

The four existing content gates cover meaningful explanation, worked/interactive practice, source-backed examples and reviewed verification evidence under the site's established schema. Never grant credit for headings alone. Teaching acceptance can include an explicitly bounded host exercise plus a target procedure; it must not imply that unavailable hardware was tested.

Current scope retains all remaining feature and release items separately. Broad browser/mobile/theme/accessibility and direct-file/offline validation are still deferred by the user. VFY-19 must teach these concepts without silently marking the whole-product release checklist done.

## Where to continue

Testing teaching is complete. Begin **NET-01** using the current [Antigravity handover](../ANTIGRAVITY_START_HERE.md). For Testing changes, keep the two existing batches and reproduce only affected evidence. Review physical hardware, certified processes, full browser/accessibility and offline behavior under their separate validation scopes.
