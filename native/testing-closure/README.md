# Validation notebook: run the practical exercises

Start at Testing & Validation in the study desk. The ten lessons from **Evaluate a detector one drive at a time** through **Make a learning lab tell the truth** have a compact explanation, interactive experiment, editable portable C++, worked prediction, interview cards and primary readings. The browser lab and compiler are independent. The following are host exercises for readers who want to reproduce the evidence; they are not prerequisites for opening the lessons.

| Topic | Procedure | Record and interpret |
|---|---|---|
| Dataset | Open the manifest in bench.py, audit drive IDs, inject a train drive into validation, restore the split, sweep only on validation and freeze the threshold on the held-out scene. | Record TP/FP/FN/TN and the number of drives per slice. This tiny dataset illustrates shift and leakage, not detector performance on roads. |
| Backend | Construct and serialize the ONNX graph with intermediate center and final score outputs. Run both defined batch shapes with CPUExecutionProvider. Compare the first intermediate to a hand reference. | Save model hash, provider, input shape, raw score, quantization scale and threshold flips. The separate quantization calculation is a reference; no TensorRT/QNN execution. |
| GPU | Create an EGL OpenGL compute context. Launch the two-pass integer shader on 1/8/9/17 elements; keep one guard word. Read back after the barrier for the next consumer. Also inspect padded RGB rows. | Compare every element to 4i+3 and check the guard and GL error. Renderer identity determines what the run supports. No physical GPU or Vulkan validation claim. |
| Camera | Push labelled frames through actual appsrc/appsink, bound the pull deadline, read payload bytes, reject a short frame, recover on a healthy input and drain EOS. Repeat after teardown. | Preserve payload flags and sidecar sequence/time separately. A software restart does not demonstrate sensor relock or capture-to-display latency. |
| Timing | Warm a reused 64 KiB source and destination. Time 500 copies with a monotonic nanosecond host timer. Sort and take nearest ranks. | Raw samples and clock are in host-results.json. Warm-buffer copy timing includes harness overhead. Do not reuse it as board or DMA timing. |
| Resilience | Run 16 start/stop cycles of a bounded queue with a slower consumer and a fixed service stall. Assert conservation and that drain empties the queue. | Report capacity, drops, served count and final occupancy. For a physical soak also log elapsed hours, RSS/FDs, clocks, temperature, power and recovery. |
| Simulation | Inject arrivals into a host watchdog using logical time. Compare no loss against a seeded-by-sequence dropout; replay both boundaries of the deadline. | Write down which controller is real, what is simulated and how events at the same tick are ordered. No HIL/VIL equipment was exercised. |
| Safety reasoning | Enumerate the four inputs of a small fault-tree branch. Work the FMEA example, then challenge it with glare and a stuck image carrying a fresh timestamp. | Keep assumptions, omitted causes and the counterexample. The injection fraction is not a product diagnostic coverage measure; this is not certification or independent V&V. |
| Statistics | Pair A/B by drive. Compute signed differences, resample six complete pairs with replacement 4,000 times and retain the seed. | Report mean effect in milliseconds, the interval method, regressions and group count. Synthetic drives cannot substantiate a production gain. |
| Workbench | In a throwaway Chromium profile, navigate from the subject by keyboard, change all ten controls, compile a distinctive edited program, Stop/Reset, inject late callback and storage-write failure. | Keep actual worker observations separate from the deliberately controlled late-callback fixture. This HTTP exercise does not replace a cross-browser accessibility or offline release audit. |

## Reproduce from the site root

Use Python 3 with NumPy, ONNX, ONNX Runtime CPU, ModernGL, glcontext and the Python Playwright package in a private environment. The host suite also requires desktop OpenGL 4.3 via EGL and installed GStreamer app/base runtime libraries. A compatible Chromium or headless shell is needed only for the browser check. The site ZIP includes source and observed results, not those installations.

```sh
python3 native/testing-closure/bench.py
python3 project/testing-closure/build.py
node tests/cpp-compiler.test.cjs testing-closure
python3 native/testing-closure/browser_check.py
node project/testing-closure/accept.cjs
npm test
node project/ui-cleanup/check.cjs
```

If Playwright's managed Chromium is not installed, set FIELDWORK_CHROME to the path to an installed compatible Chromium binary. The script serves only the local website on a temporary loopback port, opens a fresh profile and closes its server afterward. Do not use real learner notes for fault injection. The retained host and browser JSON files under project/testing-closure record observed results, not illustrative console output.

