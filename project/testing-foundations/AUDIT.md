# Testing9/19 teaching-scope audit

**Testing & Validation:9/19 teaching groups complete, VFY-01–09.** This delivery adds nine integrated lessons, nine changing interactive labs, nine editable C++ examples with actual output, worked exercises, interview cards, native/tool/framework companions and the complete19-topic tool/execution plan.

**Twelve subjects retain complete teaching scope:** C++34/34, Linux21/21, mathematics6/6, camera14/14, CV13/13, AI36/36, GPU24/24, boards6/6, ROS7/7, tools26/26, system design4/4 and Video10/10. Remaining curriculum: Testing10 and Networks14 — **24 groups**. All14 subjects and234 stable topic IDs are preserved.

Internal baseline: **856/968 (88.4%)**, content840/936, features16/20, release0/12. 254 lessons and210 accepted groups. These counters measure declared checklist gates, not time, mastery, product safety or hardware validation. Keep them out of learner pages.

## Observed evidence and limits

**9/9 new portable C++ programs pass GCC and shipped Clang/Wasm. 45 focused native/tool checks,35 CPU PyTorch checks,5 CTest executions,261/261 integrated Node tests and1276 VM route/depth checks pass.** CTest repeats selected native fixtures and includes an expected failing mutant; it is not five additional independent requirement proofs.

VFY-01–03: actual native timestamp/ID/clock/age/skew contract tests, failure precedence, padding mean35, fake dark→missing→bright recovery and500 seeded oracle/permutation/time-shift cases. Real installed GStreamer synthetic black/white GRAY8 input passes through actual appsink/pixel mapping into the same simple brightness consumer and checks EOS. This is software integration, not physical camera capture or neural inference.

VFY-04: actual compiler conversion-warning rejection, GCC C analyzer use-after-free, ASan heap-use-after-free, UBSan signed overflow and TSan CPU data race. **LeakSanitizer fails at runtime with its ptrace warning.** The default corrected ASan/UBSan run encounters the same leak-runtime failure; a separate corrected run passes with leak detection explicitly disabled. No leak-free claim. Cppcheck/clang-tidy/Valgrind and commercial VectorCAST/CANoe workflows are explained, not claimed executed.

VFY-05–06: real gcov line/branch/condition evidence, one age-boundary mutant that survives weak tests and is killed by equality,10,000 seeded random packet cases under UBSan plus all17 constructed valid payload lengths/truncations/checksum faults, minimized legacy false accept A5 09 09 and valid-packet recovery. Random fuzzing is not a coverage-guided campaign. Full-source gcov line execution100% and branch-site execution100% coexist with branch outcomes64.71% and condition outcomes61.76%; this is not whole-product MC/DC completion.

VFY-07–09: CPU PyTorch2.15.0+cpu, float64 unless specified, seed9075. Hand convolution/pool references, noncontiguous/stride/border/dtype and finite/overflow/underflow checks, smooth gradcheck and ReLU convention, sigmoid/tanh/BCE derivatives, SGD/Adam hand updates, zero versus None, stale-gradient freezing, scaled accumulation and optimizer resume. Tiny affine regression loss decreases from9 to1.9721522630525296e-32; the selected shuffled-label affine task has loss7.279999999999999. A detached-loop control fails to learn. BatchNorm/Dropout modes and serialized model/optimizer checkpoint next-step equality pass. These do not establish held-out accuracy, GPU/backend parity or generalization.

Runtime/build identity and raw output are retained in project/testing-foundations/. Third-party SDKs, PyTorch/CMake installations and compiled native binaries are not bundled. Prior GPU and Video evidence remains unchanged, including unavailable physical CUDA/Vulkan execution, Video combined-tracer timeout and source-only OpenCV bridge.

Broad browser/mobile/theme/accessibility/release and direct-file/offline checks remain deferred as requested. VM route checks are not visual-browser/offline verification. Physical camera/board, hardware codec/DMA-BUF, production load/soak, HIL, licensed tools and product certification remain separate. No deployment, flashing or cloud spend occurred.

Source-bound evidence: project/testing-foundations/{native-results.json,native-commands.json,ai-results.json,cmake-results.json,ctest.txt,gcov-summary.txt,coverage.cpp.gcov,acceptance.json,node-tests.txt,ui-route-check.json}; project/testing-foundations-fixtures.json and testing-foundations-compiler-results.json. Native instructions: native/testing-foundations/README.md. The complete scope/tool plan is project/TESTING_VALIDATION_PLAN.md.

Historical subject audits remain historical; PROJECT_STATUS.md and this report override older continuation orders.

## Next

Continue VFY-10–14 (dataset/model evaluation, backend parity, GPU/graphics, camera/media and performance), then VFY-15–19 (resilience, simulation, safety/process, statistics and interface correctness). Then complete Networks NET-01–14. Keep the four feature items and twelve release checks separate; direct-file/offline checks remain deferred until resumed.
