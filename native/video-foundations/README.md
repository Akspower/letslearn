# Video & GStreamer foundations: actual C++ exercises

GST-01–05 connect object/pad ownership, caps negotiation, state/bus control, buffer/pool lifetime and timestamp domains. The browser workbench runs five portable C++ models. **contract_lab.cpp uses the real GStreamer API outside the browser**; no remote compiler service is involved.

## Observed environment and boundary

The companion compiled as C++17 with GCC, `-Wall -Wextra -Werror -pedantic`, and ran against **GStreamer1.26.2 on Linux x86_64**. It uses synthetic video and ordinary system memory. Its55 checks include:

- Bin ownership and child finalization, acquired pad refs, tee request/release, decodebin sometimes-pad callback.
- Incompatible format and memory-feature caps, actual RGBA→GRAY8 conversion, negotiated caps, mapped pixel/size checks, PTS/duration and EOS.
- A real streaming **not-negotiated** bus error from incompatible appsrc/capsfilter formats, retained with the debug diagnostic.
- Non-live preroll, pause/resume, explicit NULL, live NO_PREROLL, actual latency query, clock/base time and a main-loop bus watch with watchdog.
- Shared-buffer writability, mapped copy-on-write preserving the original, reference-timestamp metadata, finite two-buffer pool exhaustion/release/reacquisition, and an allocation-query proposal roundtrip.
- Real GstSegment conversions at rates1 and2, rejection before the segment, and constructed QoS-event field roundtrip.

The QoS event is constructed for API inspection; it is not a report of an actual late/drop decision. Allocation-query roundtrip is not evidence that an upstream producer adopted that proposal. Request-pad and decodebin exercises do not validate every possible demuxer/codec. NO_PREROLL came from a synthetic live source, not a camera.

No V4L2 camera, Orin/Qualcomm/Renesas hardware path, DMA-BUF import, vendor memory feature, hardware codec, physical display or capture-to-display latency was tested. GStreamer objects do not establish external GPU completion by themselves. The GST-06–10 teaching continuation is in ../video-closure/; its runtime and target limits are separate.

## Build and run on your machine

Install the GStreamer core and base development packages plus runtime plugins providing videotestsrc, videoconvert, appsrc/appsink, decodebin, tee and fakesink. Use your platform's supported SDK/package manager; no board configuration is changed by these exercises.

```bash
# From the website root, with a standard local SDK:
python3 native/video-foundations/verify.py

# Equivalent direct native build:
c++ -std=c++17 -O2 -Wall -Wextra -Werror -pedantic \
  native/video-foundations/contract_lab.cpp \
  $(pkg-config --cflags --libs gstreamer-1.0 gstreamer-app-1.0) \
  -o /tmp/fieldwork-gst-contracts
/tmp/fieldwork-gst-contracts
```

The verification script uses `pkg-config` by default. For the authoring environment, matching Debian development files were extracted into a temporary directory without installing packages. The optional `FIELDWORK_GST_SDK` environment variable points to that extracted tree; the script takes headers from it and links the already installed `.so.0` libraries. This Linux-specific fallback is not required for a normal installed SDK. SDK headers, third-party libraries and temporary binaries are not shipped in the ZIP.

The portable browser examples separately compile through the bundled Clang/Wasm compiler:

```bash
python3 project/video-foundations/build.py
node tests/cpp-compiler.test.cjs video-foundations
```

## Run deliberate changes

| Change | Prediction | What to inspect |
|---|---|---|
| Remove a required factory/plugin | Factory/parse creation fails before streaming | Check null/GError, report factory name, do not dereference missing objects |
| Retain a lookup ref past bin release | Child remains alive until that ref drops | Weak-finalization observation; release refs in a deliberate order |
| Omit request-pad release | Application has not completed its resource contract | Separate release_request_pad from dropping its owned pad reference |
| Feed RGBA into GRAY8 filter without a converter | Runtime negotiation failure | ERROR source/debug text; do not confuse it with parser rejection |
| Add videoconvert and GRAY8 constraint | Actual samples negotiate GRAY8 | Read current/sample caps and compare pixel bytes, size and timing |
| Use a live source in PAUSED | NO_PREROLL is expected | State return value; do not wait indefinitely for a non-live preroll pattern |
| Observe EOS but skip NULL | Stream ended, resources may remain acquired | Keep stream completion and state cleanup separate |
| Hold both pool buffers | Third DONTWAIT acquisition returns no buffer | Release one last reference and acquire again; do not assume same address |
| Edit a shared buffer safely | Original bytes remain unchanged | Assign make_writable result, map/write/unmap, compare both views |
| Change segment rate1→2 | The100ms media interval becomes50ms running time | Call GstSegment conversion, not ad hoc subtraction across domains |
| Increase configured latency in the visual | Due time shifts; capture age is not measured | Distinguish late/early scheduling from physical end-to-end latency |

## Reference and shutdown ledger

| Object or operation | Application obligation |
|---|---|
| Pipeline | Own a reference; set NULL before final release |
| Successfully parented child | Bin owns it; retain another ref only deliberately |
| get_by_name / get_static_pad | Release each acquired reference |
| Requested tee pad | Release the request through tee, then unref acquired pad |
| Callback pad | Borrowed during callback; ref explicitly if retained |
| Pulled GstSample | Unref sample; sample_get_buffer/caps are borrowed |
| Writable buffer | Assign make_writable return; old owned reference is consumed |
| Successful map | Unmap exactly once; pointer must not outlive the mapping |
| Pool buffer | Return via last relevant unref after consumers are done |
| Parsed allocation pool | Release the returned owned pool reference |
| Bus message / parsed error | Unref message; free returned GError/debug allocations |
| Bus watch / timeout | Remove surviving sources before destroying user data |

The native example is a bounded educational executable. Production callbacks need robust error propagation, coordinated shutdown and target-specific completion handling. Do not deliberately introduce invalid refcount use into a production process.

## Local synthetic video

`project/video-foundations/synthetic-ball.webm` is an original2-second,160×96,15fps VP8/WebM clip generated with the installed GStreamer pipeline:

```bash
gst-launch-1.0 -q videotestsrc num-buffers=30 pattern=ball \
  ! video/x-raw,format=I420,width=160,height=96,framerate=15/1 \
  ! vp8enc deadline=1 ! webmmux \
  ! filesink location=project/video-foundations/synthetic-ball.webm
```

The supplied clip is checked with ffprobe for codec/dimensions, rate/duration and30 decoded frames. It gives a small local replay beside the timestamp lesson; it is not camera footage, a latency benchmark or full browser compatibility verification. This generated artifact does not close GST-09 codec/network scope.

## Next batch

GST-06 queues/tee/backpressure and shutdown → GST-07 appsrc/appsink/OpenCV ownership → GST-08 hardware memory/codec interoperability → GST-09 codec/container/network timing → GST-10 inspection, debug, tracers and a custom transform. The small appsrc/appsink/tee usages here support the first five lessons; their complete scopes are covered in the separate video-closure companion.
