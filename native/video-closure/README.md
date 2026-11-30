# Video & GStreamer: queues, application bridges, RTP and plugins

This companion finishes GST-06–10. `stream_lab.cpp` uses actual native GStreamer C++ APIs with synthetic software media. `fieldwork_bias.cpp` is an original shared plugin, not a simulated filter. Browser C++ models and visual controls remain separate from these native executions.

## What the experiments establish

| Experiment | Observation | What it does not establish |
|---|---|---|
| Tee with a slow branch | Compare all40 frames through a blocking branch with fewer retained frames through a downstream-leaky branch; fast branch retains40 | Production FPS, a universal drop count or a physical camera latency bound |
| Buffer pad probe | Deliberately drop odd offsets from8 synthetic frames and observe4 outputs | Safe hot-swapping of every production branch |
| Wrapped application image | Push/pull a3×2 GRAY8 frame with4-byte row stride; verify bytes, PTS, duration and final release callback | OpenCV build or GPU completion |
| Memory inspection | Observe the actual sample is system memory; report installed vendor factories | DMA-BUF, NVMM, hardware decode or zero-copy |
| Custom shared plugin | Build/load fieldworkbias, verify saturation, stride/padding, timestamp preservation, property and invalid-input handling | Physical exposure/HDR correctness or all target ABIs |
| VP8/RTP replay | Baseline8 keyframe packets decode8 frames; reorder two packets/drop one and observe7 frames plus one lost-packet statistic | UDP/RTSP transport, network congestion or general packet-to-frame loss equivalence |
| Inspect/DOT/tracing | Inspect the built plugin, retain actual pipeline graphs; attempted tracer run timed out | Whole-program leak freedom or physical GPU latency |

Read `project/video-closure/native-results.json` for the actual run and limits. The RTP input is deliberately tiny and all-keyframe so the fixture has one packet per frame; this property is checked before interpreting its loss result. Copies in the replay harness are intentional for reproducibility.

## Build with a normal SDK

Install core/base development packages and runtime plugins providing appsrc/appsink, videotestsrc, queue/tee/identity/fakesink, VP8 encode/decode, RTP pay/depay/jitterbuffer and core tracers. The custom plugin is MIT-licensed under the project license.

```bash
# From the website root:
python3 native/video-closure/verify.py
```

The script uses pkg-config for GStreamer core/app/video/base/allocators, compiles C++17 with warnings as errors, builds the plugin in a temporary directory, loads it by explicit absolute path and retains only source/evidence. It does not install a system plugin or modify any board. The authoring runtime is GStreamer1.26.2 on Linux x86_64. `FIELDWORK_GST_SDK` supports the isolated Debian-header fallback described in the foundations README.

Direct plugin build:

```bash
c++ -std=c++17 -O2 -Wall -Wextra -Werror -pedantic -shared -fPIC \
  native/video-closure/fieldwork_bias.cpp \
  $(pkg-config --cflags --libs gstreamer-1.0 gstreamer-base-1.0 gstreamer-video-1.0) \
  -o /tmp/libgstfieldworkbias.so
gst-inspect-1.0 /tmp/libgstfieldworkbias.so
```

Rebuild against the target SDK for a different architecture. The ZIP contains no native plugin binary or third-party runtime. A deployment can use a controlled GST_PLUGIN_PATH and inspect the loaded file/version; do not overwrite unrelated system plugins.

## Pixel and lifetime exercise

Input rows: `[10,250,30,7]` and `[40,50,60,9]`. Three visible GRAY8 pixels per row, fourth byte padding. Bias20 must yield `[30,255,50,7]` and `[60,70,80,9]`. Timestamp remains7seconds with the supplied duration. The plugin maps through GstVideoFrame and only edits visible width; same caps do not make it passthrough.

The bridge wraps allocated memory with a destroy callback. Holding the pulled sample keeps that allocation alive after pipeline shutdown. Only after the last legitimate sample/memory reference is released should the callback run. In-place transforms may copy shared memory; never infer physical zero-copy from the transform_ip name.

`opencv_bridge.hpp` is a **source-reviewed, uncompiled OpenCV adapter**. It checks GRAY8, maps with the actual positive stride, creates a temporary Mat view and returns a clone before unmapping. The clone owns its pixels, at an explicit copy cost. A retained zero-copy view needs an object owning both the sample and mapping through worker completion; it cannot be represented by a Mat header alone. Native GStreamer bridge execution does not certify the OpenCV adapter.

## Backpressure and dynamic changes

1. Identify whether the branch must preserve every frame or prefer current frames.
2. Set buffer/byte/time limits deliberately; include appsrc/appsink, driver pools and active work in the memory/age budget.
3. For graph changes, block/idle the correct pad and dispatch control outside blocking streaming callbacks.
4. Drain with EOS if the old branch must finalize; otherwise explicitly discard. Keep a timeout/recovery path.
5. Unlink and stop removed elements, release request pads, add/link replacements and synchronize their state with the parent.
6. Remove the blocking probe on both success and recovery. A forgotten probe can deadlock the graph.

The companion executes a buffer-dropping probe and bounded branches; the hot-change recipe is a target integration exercise, not a claimed stress-tested live replacement.

## Hardware path worksheet

Complete this on the actual Orin, Qualcomm or Renesas environment. Leave unknown fields unverified.

| Boundary field | Record |
|---|---|
| Platform | Exact module/carrier, OS/BSP, driver, GStreamer/plugin versions |
| Producer | Sensor/capture/decoder factory and configured format/rate |
| Caps | Actual current caps and features at each pad |
| Storage | Allocator type, number of memory blocks, exporter/importer and owned handles |
| Image | Fourcc, DRM modifier, logical size, plane offsets/pitches, color range/matrix/chroma siting |
| Allocation | Pool proposal and actual selected allocation/reuse |
| Completion | Producer signal, consumer wait and last-use signal permitting camera requeue |
| Conversion | Each resize/color/tensor transform, upload/download and explicit or hidden copy |
| Timing | Capture provenance, pipeline running time, processing and output timing in named clock domains |
| Quality | Known pixel/tensor reference, model accuracy and supported tolerances |
| Performance | Warm-up, repeated p50/p95 frame age, FPS, drops, bandwidth and thermal/power boundary |

The versioned NVIDIA36.4.3 documentation is an example for that release. Do not assume NVMM and generic DMA-BUF are identical, or copy NVIDIA plugin names onto Qualcomm/Renesas. Missing CPU mapping does not prove a bad device surface; successful mapping does not prove no transfer.

## Debug evidence

- `plugin-inspection.txt`: installed tool reading the actual compiled plugin.
- `dot/fieldwork-bridge.dot` and `dot/fieldwork-plugin.dot`: actual topology/caps dumps. These are graphs, not timing measurements.
- `tracer.log` and `tracer-attempt.json`: instrumentation initialization and the recorded timeout. Both a full-suite attempt and a smaller three-frame pipeline failed to finish with latency/leaks enabled together. The uninstrumented suite passes; no completed tracer interval or leak-free result is claimed. Set FIELDWORK_GST_TRACE=1 to retry the bounded tracer experiment on a suitable runtime.
- `native-stdout.txt`: actual queue counts, memory/factory observations, expected plugin error and RTP jitter statistics.

For a real stream, first reproduce locally with synthetic or recorded input. Then restore capture/network/codec/hardware stages individually. Use targeted debug categories and independent pixel/frame/timestamp checks. Stop at the earliest wrong boundary.

## Deliberate changes

- Set queue leak policy to0 or2 and compare counts; do not assert an exact scheduler-dependent leaky count.
- Change the wrapped image stride and visible width together; preserve padding sentinels.
- Change bias to0 and255; predict saturation before running. Reject unsupported RGB caps rather than misinterpreting them as GRAY8.
- Alter RTP packet order/drop index; keep sequence gaps separate from decoded-frame loss. Changing keyframe/GOP settings invalidates the fixture's simple packet-loss interpretation.
- Compare a local container decode with in-process RTP and then a separately authorized real network test. A successful replay is not an RTSP session test.

All ten Video teaching groups are integrated; target hardware and whole-product release validation remain separate. Next curriculum work is Networks & protocols, then Testing & validation.
