window.STUDIO_DESIGN_REVIEW=[
  {
    "id": "ARCH-01",
    "title": "Pipeline budgets and ownership",
    "scope": "Control/data planes, frame IDs, bounded queues, backpressure, cancellation and latency/memory/power budgets",
    "lessons": [
      "pipeline",
      "pipeline-contracts-and-budgets"
    ],
    "review": "Control/data planes, frame/group/epoch identities, bounded queues/backpressure, cancellation, critical-path latency and memory/bandwidth/power budgets. Existing queueing lesson retained; new companion executes buffer generation/completion transitions and budget references. No DMA/GPU or real-time guarantee is implied.",
    "change": "Four planned System Design teaching scopes completed with original companion lessons and focused execution evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Hardware completion/performance, production deployment, safety validation and broad browser/offline/release checks remain separate work.",
    "sources": [
      [
        "GStreamer queues and pipeline manipulation",
        "https://gstreamer.freedesktop.org/documentation/application-development/advanced/pipeline-manipulation.html"
      ],
      [
        "GStreamer clocks and synchronization",
        "https://gstreamer.freedesktop.org/documentation/application-development/advanced/clocks.html"
      ],
      [
        "DMA-BUF sharing and completion",
        "https://docs.kernel.org/driver-api/dma-buf.html"
      ],
      [
        "Measure inference and pipeline performance",
        "https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/benchmarking.html"
      ]
    ],
    "evidence": [
      "native/system-design/verify.py",
      "native/system-design/worker.py",
      "native/system-design/BLUEPRINT.md",
      "project/system-design/native-results.json",
      "project/system-design-fixtures.json",
      "project/system-design-compiler-results.json",
      "tests/system-design.test.cjs"
    ]
  },
  {
    "id": "ARCH-02",
    "title": "Component and API design",
    "scope": "RAII, state/strategy/adapter/factory/observer patterns, dependency injection and testable interfaces",
    "lessons": [
      "components-with-testable-contracts"
    ],
    "review": "RAII/lifetimes, state/strategy/adapter/factory/observer responsibilities, dependency injection, contract errors and testable component boundaries. Executed owned backend construction, score adaptation, decision strategies, invalid/error distinctions, exception cleanup and bounded observer events. Synchronous example; async ownership is explicitly separate.",
    "change": "Four planned System Design teaching scopes completed with original companion lessons and focused execution evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Hardware completion/performance, production deployment, safety validation and broad browser/offline/release checks remain separate work.",
    "sources": [
      [
        "C++ Core Guidelines: interfaces, ownership and resource management",
        "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
      ],
      [
        "Bounded delivery under overload",
        "https://sre.google/sre-book/handling-overload/"
      ]
    ],
    "evidence": [
      "native/system-design/verify.py",
      "native/system-design/worker.py",
      "native/system-design/BLUEPRINT.md",
      "project/system-design/native-results.json",
      "project/system-design-fixtures.json",
      "project/system-design-compiler-results.json",
      "tests/system-design.test.cjs"
    ]
  },
  {
    "id": "ARCH-03",
    "title": "Concurrency and service boundaries",
    "scope": "Threads/event loops/processes, IPC, shared memory, configuration and failure isolation",
    "lessons": [
      "concurrency-and-service-contracts"
    ],
    "review": "Threads/event loops/processes, synchronization and logical ordering, IPC/shared-memory/framing/lifetime, immutable configuration, epochs/restarts and failure isolation. Portable snapshot/result model plus actual host bounded thread queue and pipe subprocess with malformed/oversized requests, crash and timeout cleanup. No kernel IPC performance or target-board real-time claim.",
    "change": "Four planned System Design teaching scopes completed with original companion lessons and focused execution evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Hardware completion/performance, production deployment, safety validation and broad browser/offline/release checks remain separate work.",
    "sources": [
      [
        "C++ Core Guidelines: concurrency and interfaces",
        "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
      ],
      [
        "Host subprocess lifecycle",
        "https://docs.python.org/3/library/subprocess.html"
      ],
      [
        "Bounded synchronized host queue",
        "https://docs.python.org/3/library/queue.html"
      ]
    ],
    "evidence": [
      "native/system-design/verify.py",
      "native/system-design/worker.py",
      "native/system-design/BLUEPRINT.md",
      "project/system-design/native-results.json",
      "project/system-design-fixtures.json",
      "project/system-design-compiler-results.json",
      "tests/system-design.test.cjs"
    ]
  },
  {
    "id": "ARCH-04",
    "title": "Reliability and observability",
    "scope": "Metrics/traces/logs, watchdogs, degradation, startup/shutdown, recovery and production case studies",
    "lessons": [
      "reliability-and-observable-recovery"
    ],
    "review": "Metrics/traces/logs, service denominators, useful-progress watchdogs, startup/readiness/shutdown, degraded recovery, bounded retry/rollback and constructed surround-view/DMS/telemetry case studies. Executed health/fault arithmetic and host failure paths; full blueprint/failure matrix supplied. Scenarios are design exercises, not measured production incidents or certified vehicle safety policies.",
    "change": "Four planned System Design teaching scopes completed with original companion lessons and focused execution evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared teaching scope accepted. Hardware completion/performance, production deployment, safety validation and broad browser/offline/release checks remain separate work.",
    "sources": [
      [
        "OpenTelemetry signals",
        "https://opentelemetry.io/docs/concepts/signals/"
      ],
      [
        "SRE monitoring principles",
        "https://sre.google/workbook/monitoring/"
      ],
      [
        "Overload and bounded retries",
        "https://sre.google/sre-book/handling-overload/"
      ]
    ],
    "evidence": [
      "native/system-design/verify.py",
      "native/system-design/worker.py",
      "native/system-design/BLUEPRINT.md",
      "project/system-design/native-results.json",
      "project/system-design-fixtures.json",
      "project/system-design-compiler-results.json",
      "tests/system-design.test.cjs"
    ]
  }
];
