# Testing & Validation — completed teaching review

[Current website integration audit](../site-review/AUDIT.md). The following results describe the earlier Testing subject checkpoint.

**Testing & Validation: 19/19 teaching groups complete.** The site contains 264 lessons and 220 of 234 accepted topic groups across 14 subjects. Thirteen subjects have completed their teaching scope. Networks & Protocols is the remaining subject: 0/14.

All 19 lessons include editable C++ that matched host GCC and the bundled Clang/Wasm runner, interactive controls, worked predictions and interview material. Foundations (01–09): 45 host/tool checks and 35 CPU PyTorch checks; five CTest executions repeat selected fixtures. ASan, UBSan and TSan produced the intended diagnostics. LSan failed to initialize on this host; a corrected address/undefined run disabled leak checking. No leak-free claim.

Closure (10–19): 28 host checks include drive splits, dynamic-batch ONNX Runtime CPU inference with intermediate oracles, two-pass OpenGL on llvmpipe (LLVM 19.1.7, 256 bits), actual GStreamer payload fault/recovery and EOS, measured host copy-time samples, bounded queue cycles, deterministic monitor replay, a fault-tree truth table and paired-drive resampling. Quantization uses a reference calculation. Timing is machine-specific; stress, watchdog, safety and statistics fixtures are educational. No board, physical sensor, vehicle, safety certification or licensed tool execution is claimed.

Workbench: 24 focused Chromium checks over loopback HTTP include keyboard interaction, a real edited-source compile, Stop/Reset, invalidation on input changes, controlled late callbacks and storage failure. 261 integrated Node tests and 1316 VM route/depth checks passed. These checks do not close the full accessibility, mobile, offline or release matrix. Prior GPU physical-device/Vulkan and Video tracer/OpenCV limitations remain in their original evidence.

## Evidence files

See project/testing-foundations/ and project/testing-closure/ for source-bound results. Each has an acceptance.json; compiler fixtures/results are in project/. The closure host observations include raw timing samples, drive pairs, real renderer identity, media fault traces and the bounded safety assumptions. See native/testing-closure/README.md for reproduction commands. Inspect project/testing-closure/browser-results.json for the exact focused checks. Historical batch reports are not the current project tracker.
