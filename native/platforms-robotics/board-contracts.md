# Target deployment contracts

These are reviewable workflows, not completed device runs. Confirm physical labels and primary documentation before any device-changing command. The website uses original portable arithmetic/lifetime examples; those outputs are not vendor benchmarks.

| Target | Record first | Supported path to establish | Evidence to retain |
|---|---|---|---|
| Jetson AGX Orin | Module SKU, carrier/revision, power/cooling, storage, JetPack/L4T | Sensor → supported Argus or V4L2 path → preprocessing → matching TensorRT/CUDA/DLA execution | Boot log, negotiated modes/pitches, tensor comparison, actual timeline and steady thermal/latency run |
| Qualcomm Dragonwing IQ-9075 EVK | SoC suffix, IQ-9075M/module and carrier revisions, distribution/BSP, firmware, SDK | Vendor camera sample and the supported QAIRT/QNN target/backend for that release | Backend compatibility, operator/partition report, tensor comparison, target profiling and failure handling |
| Renesas R-Car V4H / White Hawk | Actual board part/revision, carrier, BSP/toolchain, compiler/runtime licenses | Supported image/camera pipeline and release-specific HyCo/V4H backend | Model conversion/partition/memory report, reference/target accuracy, measured timing and recovery |

## Identity and compatibility checklist

1. Photograph or transcribe actual part/revision labels. Do not publish serial numbers or credentials in a public repo.
2. Preserve current image identity, boot/serial logs, known-good artifacts and the official recovery procedure. Flashing/storage changes require deliberate operator authorization.
3. Record BSP/kernel, firmware, libraries, cross-toolchain, sysroot and supported host OS. Containers do not replace the device kernel.
4. Check connected camera, cable/deserializer, power, lane/virtual-channel routing, sensor mode and supported driver/tuning. Enumerate actual devices before choosing a node.
5. Run the vendor's minimal sample for the exact release first. Keep its logs and configuration, then integrate one boundary at a time.

On a Linux target, these **read-only observations** can help after inspecting the commands for the target. They do not establish full compatibility:

```bash
uname -a
cat /etc/os-release
# Jetson-specific when the file/tool exists:
cat /etc/nv_tegra_release
command -v tegrastats
# With v4l-utils installed:
v4l2-ctl --list-devices
media-ctl -p
# Inspect installed plugins; do not assume every BSP has these:
gst-inspect-1.0 v4l2src
gst-inspect-1.0 nvarguscamerasrc
```

Avoid piping this whole list blindly; an absent file/plugin is an observation, not a diagnosis. Capture tools need an actual device, permissions and a supported mode. Clock/power changes, streaming, reset and flash commands are intentionally not automated.

## Model artifact record

Copy `manifest.example.json` and replace every empty value with observed/verified information. Hash a real model with a standard SHA-256 utility. The schema validator checks field shape only; human/vendor compatibility review is still required.

Record input/output names, tensor shapes/layout/dtype, normalization/color/resize, model/opset, calibration provenance, precision, compiler flags, backend/plugin versions, generated artifact hashes and target firmware. Keep a reference tensor and expected task result. No host executable or serialized accelerator artifact should be assumed portable across these three platforms.

## Stage-by-stage acceptance exercise

| Boundary | Small input | Comparison | Deliberate failure |
|---|---|---|---|
| Capture | One supported sensor/mode | Actual width/height/pitch/encoding, timestamps, repeated stable frames | Disconnect/timeout and bounded shutdown on an appropriate test setup |
| Preprocess | Saved known image | Reference tensor, color order, scale, letterbox inverse | Wrong RGB/BGR or normalization must be detected |
| Inference | Saved tensor | Reference output plus task metric and target runtime logs | Wrong shape, unsupported op or missing backend fails clearly |
| Postprocess | Fixed raw output | Box decode, class thresholds/NMS, coordinate mapping | Degenerate boxes/NaNs handled by policy |
| Pipeline | Fixed stream and operating envelope | End-to-end p50/p95, frame age, drops, temperature, memory | Slow consumer produces declared backpressure/drop behavior |

Perform timing after numerical correctness. Include warm-up and enough sustained operation to expose thermal behavior. Do not combine numbers from different power modes, input shapes or precisions into a single speedup claim. The local browser sliders show analytical assumptions, not these measurements.

## Vendor-specific boundaries

- JetPack 6.1 / L4T 36.4 is the chapter's pinned baseline. Use the camera API matrix and installed supported multimedia examples. Some old snippets in documentation mention retired plugins; inspect installed elements rather than copying them unquestioned.
- IQ-9075 product-family maxima are not universal suffix/SKU promises. Inspect the exact Qualcomm Linux/Ubuntu support and SDK matrix. Public QAIRT documentation access may differ from the installed licensed SDK; do not invent converter flags or silently substitute a mobile Snapdragon workflow.
- The older R-Car DNN Compiler page is marked discontinued; Renesas identifies HyCo as its alternative. Use the exact V4H backend/BSP/runtime documentation. HyCo's TVM basis does not make every backend/tool artifact freely redistributable or compatible with arbitrary upstream TVM builds.

Refer to the per-lesson primary links in `project/platforms-robotics/SOURCES.md` from the project root.
