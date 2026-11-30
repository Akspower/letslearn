window.STUDIO_VIDEO_REVIEW=[
  {
    "id": "GST-01",
    "title": "GStreamer object model, elements/bins/pipelines, pads",
    "scope": "GStreamer object model, elements/bins/pipelines, pads, links, static/request/sometimes pads, plugins, properties, signals and reference ownership",
    "lessons": [
      "gst-objects-pads-and-ownership"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Elements/bins/pipelines, factories/plugins/properties/signals, always/request/sometimes pads, links/ghost-pad concept and reference transfer taught. Actual C++ constructs pipeline, observes child finalization, acquires/releases tee request pad and links decodebin sometimes pad. Portable ledger and interactive ownership exercise supplied.",
    "change": "GST-01–05 teaching delivered with actual native C++ GStreamer1.26.2 synthetic-media evidence",
    "next": "GST-06–10 are covered by the video-closure continuation. Camera/GPU/vendor allocator/hardware codec and physical latency validation remain separate. No browser/offline/release acceptance implied.",
    "sources": [
      [
        "Elements",
        "https://gstreamer.freedesktop.org/documentation/application-development/basics/elements.html"
      ],
      [
        "Pads and capabilities",
        "https://gstreamer.freedesktop.org/documentation/application-development/basics/pads.html"
      ],
      [
        "GstObject ownership",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstobject.html"
      ],
      [
        "GstBin",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstbin.html"
      ]
    ],
    "evidence": [
      "project/video-foundations-fixtures.json",
      "project/video-foundations-compiler-results.json",
      "project/video-foundations/native-results.json",
      "project/video-foundations/native-stdout.txt",
      "project/video-foundations/media-probe.json",
      "native/video-foundations/contract_lab.cpp",
      "native/video-foundations/README.md",
      "tests/video-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GST-02",
    "title": "Caps, features, negotiation versus allocation",
    "scope": "Caps, features, negotiation versus allocation, capsfilters, transforms, dynamic pads, format/range/framerate/resolution mismatch and renegotiation",
    "lessons": [
      "gst-caps-and-negotiation"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Caps fields/features, query/template/current distinctions, filters versus transforms, dynamic pads/renegotiation and allocation separation taught. Actual format/memory-feature intersection, RGBA to GRAY8 conversion and sample caps/pixels verified. Actual appsrc/capsfilter not-negotiated streaming diagnostic retained. Hardware memory and live format-switch paths remain target work.",
    "change": "GST-01–05 teaching delivered with actual native C++ GStreamer1.26.2 synthetic-media evidence",
    "next": "GST-06–10 are covered by the video-closure continuation. Camera/GPU/vendor allocator/hardware codec and physical latency validation remain separate. No browser/offline/release acceptance implied.",
    "sources": [
      [
        "Caps negotiation",
        "https://gstreamer.freedesktop.org/documentation/plugin-development/advanced/negotiation.html"
      ],
      [
        "GstCaps",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstcaps.html"
      ],
      [
        "Caps features",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstcapsfeatures.html"
      ],
      [
        "Memory allocation",
        "https://gstreamer.freedesktop.org/documentation/plugin-development/advanced/allocation.html"
      ]
    ],
    "evidence": [
      "project/video-foundations-fixtures.json",
      "project/video-foundations-compiler-results.json",
      "project/video-foundations/native-results.json",
      "project/video-foundations/native-stdout.txt",
      "project/video-foundations/media-probe.json",
      "native/video-foundations/contract_lab.cpp",
      "native/video-foundations/README.md",
      "tests/video-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GST-03",
    "title": "NULL/READY/PAUSED/PLAYING, preroll, live sources",
    "scope": "NULL/READY/PAUSED/PLAYING, preroll, live sources, bus/messages/errors/EOS, state transitions and main-loop integration",
    "lessons": [
      "gst-states-bus-and-shutdown"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "NULL/READY/PAUSED/PLAYING, ASYNC/NO_PREROLL, bus/source identity/errors/EOS, callback contexts and bounded main-loop cleanup taught. Actual C++ non-live preroll, pause/resume, EOS/NULL, synthetic live NO_PREROLL, main-loop watch and separate real negotiation error verified.",
    "change": "GST-01–05 teaching delivered with actual native C++ GStreamer1.26.2 synthetic-media evidence",
    "next": "GST-06–10 are covered by the video-closure continuation. Camera/GPU/vendor allocator/hardware codec and physical latency validation remain separate. No browser/offline/release acceptance implied.",
    "sources": [
      [
        "State design",
        "https://gstreamer.freedesktop.org/documentation/additional/design/states.html"
      ],
      [
        "Bus integration",
        "https://gstreamer.freedesktop.org/documentation/application-development/basics/bus.html"
      ],
      [
        "GstElement state API",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstelement.html"
      ],
      [
        "Live sources",
        "https://gstreamer.freedesktop.org/documentation/additional/design/live-source.html"
      ]
    ],
    "evidence": [
      "project/video-foundations-fixtures.json",
      "project/video-foundations-compiler-results.json",
      "project/video-foundations/native-results.json",
      "project/video-foundations/native-stdout.txt",
      "project/video-foundations/media-probe.json",
      "native/video-foundations/contract_lab.cpp",
      "native/video-foundations/README.md",
      "tests/video-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GST-04",
    "title": "GstBuffer/GstMemory/GstSample/GstMeta, mapping, writability",
    "scope": "GstBuffer/GstMemory/GstSample/GstMeta, mapping, writability, refcounts, allocators, buffer pools and allocation queries",
    "lessons": [
      "gst-buffers-memory-and-pools"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Buffer/memory/sample/meta, borrowed versus owned refs, make_writable/map, pixel layout, allocators/pools and allocation queries taught. Actual copy-on-write oracle, reference metadata, finite two-buffer pool exhaustion/release/reacquire and proposal query roundtrip verified. Device mapping/upstream pool adoption not claimed.",
    "change": "GST-01–05 teaching delivered with actual native C++ GStreamer1.26.2 synthetic-media evidence",
    "next": "GST-06–10 are covered by the video-closure continuation. Camera/GPU/vendor allocator/hardware codec and physical latency validation remain separate. No browser/offline/release acceptance implied.",
    "sources": [
      [
        "GstBuffer",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstbuffer.html"
      ],
      [
        "Memory allocation",
        "https://gstreamer.freedesktop.org/documentation/plugin-development/advanced/allocation.html"
      ],
      [
        "GstSample",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstsample.html"
      ],
      [
        "GstBufferPool",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstbufferpool.html"
      ],
      [
        "Video frame mapping",
        "https://gstreamer.freedesktop.org/documentation/video/video-frame.html"
      ]
    ],
    "evidence": [
      "project/video-foundations-fixtures.json",
      "project/video-foundations-compiler-results.json",
      "project/video-foundations/native-results.json",
      "project/video-foundations/native-stdout.txt",
      "project/video-foundations/media-probe.json",
      "native/video-foundations/contract_lab.cpp",
      "native/video-foundations/README.md",
      "tests/video-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "GST-05",
    "title": "PTS/DTS/duration, clocks/base time/running time/segments, synchronization",
    "scope": "PTS/DTS/duration, clocks/base time/running time/segments, synchronization, latency queries, QoS, jitter and timestamp provenance",
    "lessons": [
      "gst-clocks-segments-and-latency"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "PTS/DTS/duration, clocks/base/running/stream time, segments/rates, latency/QoS/jitter and capture provenance taught. Actual GstSegment conversions, timestamp/duration samples, live latency query, clock/base and QoS-event field roundtrip verified. Original local30-frame video added. Physical capture/display latency and actual late-frame drop are not claimed.",
    "change": "GST-01–05 teaching delivered with actual native C++ GStreamer1.26.2 synthetic-media evidence",
    "next": "GST-06–10 are covered by the video-closure continuation. Camera/GPU/vendor allocator/hardware codec and physical latency validation remain separate. No browser/offline/release acceptance implied.",
    "sources": [
      [
        "Synchronisation",
        "https://gstreamer.freedesktop.org/documentation/additional/design/synchronisation.html"
      ],
      [
        "GstSegment",
        "https://gstreamer.freedesktop.org/documentation/gstreamer/gstsegment.html"
      ],
      [
        "Latency",
        "https://gstreamer.freedesktop.org/documentation/additional/design/latency.html"
      ],
      [
        "Quality of service",
        "https://gstreamer.freedesktop.org/documentation/plugin-development/advanced/qos.html"
      ],
      [
        "Clock and time overview",
        "https://gstreamer.freedesktop.org/documentation/application-development/advanced/clocks.html"
      ]
    ],
    "evidence": [
      "project/video-foundations-fixtures.json",
      "project/video-foundations-compiler-results.json",
      "project/video-foundations/native-results.json",
      "project/video-foundations/native-stdout.txt",
      "project/video-foundations/media-probe.json",
      "native/video-foundations/contract_lab.cpp",
      "native/video-foundations/README.md",
      "tests/video-foundation-labs.test.cjs"
    ]
  }
];
