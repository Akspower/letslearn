window.STUDIO_VIDEO_REVIEW.push(...[
  {
    "id": "GST-06",
    "title": "queue/multiqueue/tee, streaming threads, blocking",
    "scope": "queue/multiqueue/tee, streaming threads, blocking, leaky/drop behavior, backpressure, pad probes, dynamic pipeline changes and shutdown",
    "lessons": [
      "gst-queues-backpressure-and-probes"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Queue/multiqueue/tee, tasks, limits, blocking/leaking, probes, dynamic-change sequence and shutdown taught. Actual tee slow/fast branches compare non-leaky40-frame preservation with downstream drop; actual probe drops odd offsets. Hot replacement under production load remains target work.",
    "change": "GST-06–10 teaching delivered with native C++ software streaming/plugin/RTP evidence",
    "next": "Video teaching10/10. Continue Networks/protocols then Testing/V&V. Hardware, completed tracer/long-run stress and browser/offline release evidence remain separate.",
    "sources": [
      [
        "Queue",
        "https://gstreamer.freedesktop.org/documentation/coreelements/queue.html"
      ],
      [
        "Tee",
        "https://gstreamer.freedesktop.org/documentation/coreelements/tee.html"
      ],
      [
        "Multiqueue",
        "https://gstreamer.freedesktop.org/documentation/coreelements/multiqueue.html"
      ],
      [
        "Pipeline manipulation",
        "https://gstreamer.freedesktop.org/documentation/application-development/advanced/pipeline-manipulation.html"
      ]
    ],
    "evidence": [
      "project/video-closure-fixtures.json",
      "project/video-closure-compiler-results.json",
      "project/video-closure/native-results.json",
      "project/video-closure/native-stdout.txt",
      "project/video-closure/plugin-inspection.txt",
      "project/video-closure/tracer-attempt.json",
      "native/video-closure/stream_lab.cpp",
      "native/video-closure/fieldwork_bias.cpp",
      "native/video-closure/README.md",
      "tests/video-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GST-07",
    "title": "appsrc/appsink, callbacks/pull modes, timestamps",
    "scope": "appsrc/appsink, callbacks/pull modes, timestamps, caps, blocking/queue limits and C++/OpenCV ownership integration",
    "lessons": [
      "gst-appsrc-appsink-cpp-bridge"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Appsrc/appsink push/pull/callback, caps/time, flow returns, bounds and external/OpenCV lifetime taught. Actual padded wrapped GRAY8 image roundtrip preserves PTS/bytes and destroy callback lifetime. OpenCV adapter is supplied as source-reviewed but uncompiled code with explicit clone/stride contract.",
    "change": "GST-06–10 teaching delivered with native C++ software streaming/plugin/RTP evidence",
    "next": "Video teaching10/10. Continue Networks/protocols then Testing/V&V. Hardware, completed tracer/long-run stress and browser/offline release evidence remain separate.",
    "sources": [
      [
        "Appsrc API",
        "https://gstreamer.freedesktop.org/documentation/applib/gstappsrc.html"
      ],
      [
        "Appsink API",
        "https://gstreamer.freedesktop.org/documentation/applib/gstappsink.html"
      ],
      [
        "Video frame mapping",
        "https://gstreamer.freedesktop.org/documentation/video/video-frame.html"
      ],
      [
        "Appsrc element",
        "https://gstreamer.freedesktop.org/documentation/app/appsrc.html"
      ],
      [
        "Appsink element",
        "https://gstreamer.freedesktop.org/documentation/app/appsink.html"
      ],
      [
        "OpenCV Mat lifetime and step",
        "https://docs.opencv.org/4.x/d3/d63/classcv_1_1Mat.html"
      ]
    ],
    "evidence": [
      "project/video-closure-fixtures.json",
      "project/video-closure-compiler-results.json",
      "project/video-closure/native-results.json",
      "project/video-closure/native-stdout.txt",
      "project/video-closure/plugin-inspection.txt",
      "project/video-closure/tracer-attempt.json",
      "native/video-closure/stream_lab.cpp",
      "native/video-closure/fieldwork_bias.cpp",
      "native/video-closure/README.md",
      "tests/video-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GST-08",
    "title": "Hardware codecs/plugins, DMA-BUF/capability-specific memory, GPU/ISP transforms",
    "scope": "Hardware codecs/plugins, DMA-BUF/capability-specific memory, GPU/ISP transforms, zero-copy evidence, pitch/planes and supported display/inference interoperability",
    "lessons": [
      "gst-hardware-memory-paths"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "ISP/codec/GPU transform roles, vendor plugins/caps, DMA-BUF fourcc/modifier/planes, allocation and device completion taught with target worksheet. Actual host sample identified as system memory and vendor factory availability reported. No physical hardware/zero-copy/codec claim.",
    "change": "GST-06–10 teaching delivered with native C++ software streaming/plugin/RTP evidence",
    "next": "Video teaching10/10. Continue Networks/protocols then Testing/V&V. Hardware, completed tracer/long-run stress and browser/offline release evidence remain separate.",
    "sources": [
      [
        "DMA-BUF negotiation",
        "https://gstreamer.freedesktop.org/documentation/additional/design/dmabuf.html"
      ],
      [
        "Memory allocation",
        "https://gstreamer.freedesktop.org/documentation/plugin-development/advanced/allocation.html"
      ],
      [
        "DMA-BUF allocator",
        "https://gstreamer.freedesktop.org/documentation/allocators/gstdmabuf.html"
      ],
      [
        "Jetson Linux36.4.3 accelerated GStreamer",
        "https://docs.nvidia.com/jetson/archives/r36.4.3/DeveloperGuide/SD/Multimedia/AcceleratedGstreamer.html"
      ]
    ],
    "evidence": [
      "project/video-closure-fixtures.json",
      "project/video-closure-compiler-results.json",
      "project/video-closure/native-results.json",
      "project/video-closure/native-stdout.txt",
      "project/video-closure/plugin-inspection.txt",
      "project/video-closure/tracer-attempt.json",
      "native/video-closure/stream_lab.cpp",
      "native/video-closure/fieldwork_bias.cpp",
      "native/video-closure/README.md",
      "tests/video-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GST-09",
    "title": "Video encode/decode/parser/container roles, intra/inter frames, GOP/keyframes",
    "scope": "Video encode/decode/parser/container roles, intra/inter frames, GOP/keyframes, latency/buffering, RTP/RTCP/RTSP and jitter buffers",
    "lessons": [
      "gst-codecs-rtp-and-jitter"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Codec/parser/container/payloader, GOP/dependency/latency, RTP/RTCP/RTSP and jitter tradeoffs taught. Actual software VP8 encode/pay/depay/decode plus in-process baseline/reordered/dropped RTP replay checks8 versus7 outputs and loss statistics. Local WebM supplied. No real UDP/RTSP network claim.",
    "change": "GST-06–10 teaching delivered with native C++ software streaming/plugin/RTP evidence",
    "next": "Video teaching10/10. Continue Networks/protocols then Testing/V&V. Hardware, completed tracer/long-run stress and browser/offline release evidence remain separate.",
    "sources": [
      [
        "RTP jitter buffer",
        "https://gstreamer.freedesktop.org/documentation/rtpmanager/rtpjitterbuffer.html"
      ],
      [
        "RTP session manager",
        "https://gstreamer.freedesktop.org/documentation/rtpmanager/rtpbin.html"
      ],
      [
        "RTSP source",
        "https://gstreamer.freedesktop.org/documentation/rtsp/rtspsrc.html"
      ],
      [
        "VP8 payloader",
        "https://gstreamer.freedesktop.org/documentation/rtp/rtpvp8pay.html"
      ],
      [
        "WebM muxer",
        "https://gstreamer.freedesktop.org/documentation/matroska/webmmux.html"
      ]
    ],
    "evidence": [
      "project/video-closure-fixtures.json",
      "project/video-closure-compiler-results.json",
      "project/video-closure/native-results.json",
      "project/video-closure/native-stdout.txt",
      "project/video-closure/plugin-inspection.txt",
      "project/video-closure/tracer-attempt.json",
      "native/video-closure/stream_lab.cpp",
      "native/video-closure/fieldwork_bias.cpp",
      "native/video-closure/README.md",
      "tests/video-closure-labs.test.cjs"
    ]
  },
  {
    "id": "GST-10",
    "title": "gst-inspect, gst-launch, GST_DEBUG categories",
    "scope": "gst-inspect, gst-launch, GST_DEBUG categories, DOT graphs, tracers, latency/leak analysis, minimal custom transform plugin and packaging",
    "lessons": [
      "gst-debugging-and-custom-transform"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Inspect/launch/debug/DOT/tracer method and custom transform architecture/packaging taught. Actual shared plugin built/loaded/inspected and checked for saturation/stride/padding/timestamps, property, invalid caps and undersized input error. Actual DOT graphs retained. Combined latency/leak tracer attempt timed out even on minimal pipeline; no clean tracer result claimed.",
    "change": "GST-06–10 teaching delivered with native C++ software streaming/plugin/RTP evidence",
    "next": "Video teaching10/10. Continue Networks/protocols then Testing/V&V. Hardware, completed tracer/long-run stress and browser/offline release evidence remain separate.",
    "sources": [
      [
        "BaseTransform",
        "https://gstreamer.freedesktop.org/documentation/base/gstbasetransform.html"
      ],
      [
        "Debugging tools",
        "https://gstreamer.freedesktop.org/documentation/tutorials/basic/debugging-tools.html"
      ],
      [
        "Plugin development",
        "https://gstreamer.freedesktop.org/documentation/plugin-development/index.html"
      ],
      [
        "Tracing",
        "https://gstreamer.freedesktop.org/documentation/additional/design/tracing.html"
      ],
      [
        "Video frame mapping",
        "https://gstreamer.freedesktop.org/documentation/video/video-frame.html"
      ]
    ],
    "evidence": [
      "project/video-closure-fixtures.json",
      "project/video-closure-compiler-results.json",
      "project/video-closure/native-results.json",
      "project/video-closure/native-stdout.txt",
      "project/video-closure/plugin-inspection.txt",
      "project/video-closure/tracer-attempt.json",
      "native/video-closure/stream_lab.cpp",
      "native/video-closure/fieldwork_bias.cpp",
      "native/video-closure/README.md",
      "tests/video-closure-labs.test.cjs"
    ]
  }
]);
