window.STUDIO_DATA.lessons.push(...[
  {
    "id": "pipeline-contracts-and-budgets",
    "number": "2",
    "path": 5,
    "subject": "design",
    "topic": "ARCH-01",
    "title": "A fast stage is only one part of a timely system.",
    "subtitle": "Budget latency, memory and power; carry frame identity and retain buffers until completion.",
    "time": "30 min",
    "tag": "Design · Contracts and trade-offs",
    "keywords": "ARCH-01 pipeline-contracts-and-budgets A fast stage is only one part of a timely system. Budget latency, memory and power; carry frame identity and retain buffers until completion.",
    "file": "pipeline_contracts_and_budgets.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nclass Slot {\n    enum class State { free, acquired, flight, complete };\n    State state_=State::free;\n    int generation_=0;\npublic:\n    std::optional<int> acquire() {\n        if (state_!=State::free) return std::nullopt;\n        state_=State::acquired; return ++generation_;\n    }\n    bool submit(int g) {\n        if (g!=generation_ || state_!=State::acquired) return false;\n        state_=State::flight; return true;\n    }\n    bool cancel(int g) {\n        if (g!=generation_) return false;\n        if (state_==State::acquired) { state_=State::free; return true; }\n        return false; // In-flight ownership survives cancellation of interest.\n    }\n    bool complete(int g) {\n        if (g!=generation_ || state_!=State::flight) return false;\n        state_=State::complete; return true;\n    }\n    bool release(int g) {\n        if (g!=generation_ || state_!=State::complete) return false;\n        state_=State::free; return true;\n    }\n};\nint main() {\n    Slot slot; int first=*slot.acquire(); slot.submit(first);\n    std::cout<<\"cancel_reclaims_inflight \"<<slot.cancel(first)<<'\\n';\n    std::cout<<\"reuse_before_completion \"<<bool(slot.acquire())<<'\\n';\n    slot.complete(first); slot.release(first); int second=*slot.acquire();\n    std::cout<<\"stale_release \"<<slot.release(first)<<\" new_generation \"<<second<<'\\n';\n    std::cout<<\"cancel_before_submit \"<<slot.cancel(second)<<'\\n';\n    const long long bytes=4LL*3*1920*1080*2;\n    std::cout<<\"active_pool_bytes \"<<bytes<<'\\n';\n    std::cout<<\"path_ms \"<<(8+10+15+5+25+4+8)<<\" slack_ms \"<<100-(8+10+15+5+25+4+8)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Define the output deadline and validity first. Separate the data plane from configuration/control. Every boundary needs identity, format, ownership, completion and overload rules. Bound every queue and distinguish cancellation of interest from completion of hardware access. Zero-copy removes selected copies, not synchronization or all memory traffic.</p>",
    "understand": "<h3>Analogy: trays in a kitchen</h3><p>A tray can pass between preparation, cooking and serving without transferring the food to another tray. That avoids copying, but the tray cannot be washed while someone is still cooking on it. The analogy stops at asynchronous devices: a returned function can mean work was submitted, not finished. A shared handle alone does not prove safe reuse.</p><h3>Start with requirements, not boxes</h3><p>Write rate, resolution, acceptable frame age, missing-camera behavior, output consumers, memory/power envelope and recovery requirements. Distinguish an illustrative 100 ms freshness budget from a verified real-time guarantee. For four cameras, define whether one result refers to a synchronized group or an individual frame, and which camera timestamp/exposure point starts its age. Record assumptions and measurable acceptance criteria in an architecture decision record.</p><h3>Control plane and data plane</h3><p>The data plane moves frame descriptors, completion events and results. The control plane starts/stops streams, publishes model/calibration versions and changes parameters. Keep slow logging, downloads and cloud telemetry off a capture callback. A frame descriptor should identify stream epoch, frame/group ID, capture clock/time, dimensions, format/planes/stride, validity and calibration/configuration revision. A pointer is not that contract.</p><h3>Budget the whole path</h3><p>For a serial path, capture wait 8 ms + synchronization 10 + queueing 15 + preprocessing 5 + inference 25 + postprocessing 4 + display 8 = 75 ms, leaving 25 ms of an illustrative 100 ms budget. With overlapped stages, sum dependencies along the critical path; do not add unrelated parallel spans. Nor can you add stage p95 values and call the sum the measured end-to-end p95. Measure per-frame ages and tail distributions with consistent clocks.</p><h3>Throughput, memory and power</h3><p>One 25 ms serial inference stage has an ideal capacity of 40 groups/s before contention, not a measured board FPS. Four 1920×1080 UYVY buffers at three slots per camera occupy 49,766,400 active bytes before padding and allocator overhead. At 30 FPS, one full-frame read plus write across four cameras costs 995.328 MB/s in decimal units. RGB intermediates, tensors, history and scratch space add traffic/capacity. Power is energy/time: a hypothetical 15 W at 30 groups/s is 0.5 J/group; thermal throttling and idle power prevent naive linear scaling.</p><h3>Ownership and completion</h3><p>Model free → acquired → in-flight → complete → free. Cancellation while acquired may return the buffer; cancellation while a device reads it only marks the result unwanted until completion establishes safe reuse. Fan-out requires all relevant readers to finish. Track a generation with each recycled slot so a late completion cannot release a newer occupant. The executable uses a single-slot state model with explicit completion, not real DMA fences. CPU/GPU mappings and coherency requirements remain platform-specific.</p><h3>Backpressure and synchronization</h3><p>Choose drop-oldest, drop-newest, block or reject deliberately. Drop-oldest applies only to waiting work, never a buffer a device still owns. Blocking a producer can shift backlog into a driver or another queue. A synchronized four-camera group needs a bounded tolerance, unmatched-frame expiry and missing-stream policy; silently repeating an old image makes a plausible but stale surround view. Tracking must use actual time gaps after drops. The existing queue lab shows the freshness/completeness trade-off.</p><h3>Cancellation and shutdown</h3><p>Stop new admission, cancel queued work, wake blocked waiters, drain or explicitly quiesce in-flight work, join workers, then unmap and release resources in dependency order. A timeout is not proof the device stopped touching memory. Quarantine uncertain resources or perform a documented device teardown; never reuse them just to meet a shutdown deadline. Distinguish logical operation cancellation from device completion and from durable side-effect cancellation.</p><h3>Design review and failure case</h3><p>If an image tears only under load, investigate early buffer requeue, unsignaled completion, stride mismatch and stale generation before assuming the model is wrong. Trace frame IDs across every boundary and account generated = completed + dropped + still outstanding under a declared measurement window. The companion blueprint connects requirements, budget, ownership, fault injection and evidence. All numbers here are teaching assumptions, not AGX Orin or Qualcomm performance claims.</p>",
    "deep": "<h3>Analogy: trays in a kitchen</h3><p>A tray can pass between preparation, cooking and serving without transferring the food to another tray. That avoids copying, but the tray cannot be washed while someone is still cooking on it. The analogy stops at asynchronous devices: a returned function can mean work was submitted, not finished. A shared handle alone does not prove safe reuse.</p><h3>Start with requirements, not boxes</h3><p>Write rate, resolution, acceptable frame age, missing-camera behavior, output consumers, memory/power envelope and recovery requirements. Distinguish an illustrative 100 ms freshness budget from a verified real-time guarantee. For four cameras, define whether one result refers to a synchronized group or an individual frame, and which camera timestamp/exposure point starts its age. Record assumptions and measurable acceptance criteria in an architecture decision record.</p><h3>Control plane and data plane</h3><p>The data plane moves frame descriptors, completion events and results. The control plane starts/stops streams, publishes model/calibration versions and changes parameters. Keep slow logging, downloads and cloud telemetry off a capture callback. A frame descriptor should identify stream epoch, frame/group ID, capture clock/time, dimensions, format/planes/stride, validity and calibration/configuration revision. A pointer is not that contract.</p><h3>Budget the whole path</h3><p>For a serial path, capture wait 8 ms + synchronization 10 + queueing 15 + preprocessing 5 + inference 25 + postprocessing 4 + display 8 = 75 ms, leaving 25 ms of an illustrative 100 ms budget. With overlapped stages, sum dependencies along the critical path; do not add unrelated parallel spans. Nor can you add stage p95 values and call the sum the measured end-to-end p95. Measure per-frame ages and tail distributions with consistent clocks.</p><h3>Throughput, memory and power</h3><p>One 25 ms serial inference stage has an ideal capacity of 40 groups/s before contention, not a measured board FPS. Four 1920×1080 UYVY buffers at three slots per camera occupy 49,766,400 active bytes before padding and allocator overhead. At 30 FPS, one full-frame read plus write across four cameras costs 995.328 MB/s in decimal units. RGB intermediates, tensors, history and scratch space add traffic/capacity. Power is energy/time: a hypothetical 15 W at 30 groups/s is 0.5 J/group; thermal throttling and idle power prevent naive linear scaling.</p><h3>Ownership and completion</h3><p>Model free → acquired → in-flight → complete → free. Cancellation while acquired may return the buffer; cancellation while a device reads it only marks the result unwanted until completion establishes safe reuse. Fan-out requires all relevant readers to finish. Track a generation with each recycled slot so a late completion cannot release a newer occupant. The executable uses a single-slot state model with explicit completion, not real DMA fences. CPU/GPU mappings and coherency requirements remain platform-specific.</p><h3>Backpressure and synchronization</h3><p>Choose drop-oldest, drop-newest, block or reject deliberately. Drop-oldest applies only to waiting work, never a buffer a device still owns. Blocking a producer can shift backlog into a driver or another queue. A synchronized four-camera group needs a bounded tolerance, unmatched-frame expiry and missing-stream policy; silently repeating an old image makes a plausible but stale surround view. Tracking must use actual time gaps after drops. The existing queue lab shows the freshness/completeness trade-off.</p><h3>Cancellation and shutdown</h3><p>Stop new admission, cancel queued work, wake blocked waiters, drain or explicitly quiesce in-flight work, join workers, then unmap and release resources in dependency order. A timeout is not proof the device stopped touching memory. Quarantine uncertain resources or perform a documented device teardown; never reuse them just to meet a shutdown deadline. Distinguish logical operation cancellation from device completion and from durable side-effect cancellation.</p><h3>Design review and failure case</h3><p>If an image tears only under load, investigate early buffer requeue, unsignaled completion, stride mismatch and stale generation before assuming the model is wrong. Trace frame IDs across every boundary and account generated = completed + dropped + still outstanding under a declared measurement window. The companion blueprint connects requirements, budget, ownership, fault injection and evidence. All numbers here are teaching assumptions, not AGX Orin or Qualcomm performance claims.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs bounded CPU ownership/configuration/recovery models and an actual host thread/child-process exercise. <a href=\"native/system-design/README.md\">Native lab instructions</a> · <a href=\"native/system-design/verify.py\" download>Download Python source</a>. The browser runs deterministic models; host process execution and target-board validation are separate evidence.</p></div><h3>Predict → modify → verify</h3><p>With 12 UYVY 1920×1080 slots, compute active bytes. Cancel an in-flight slot: may acquire return it before completion? After release/reacquire, may an old generation release the new frame?</p><details><summary>Worked answer</summary><p>12×1920×1080×2 = 49,766,400 bytes (about 47.46 MiB). Cancellation does not establish completion; reuse stays blocked. A generation mismatch must reject the old completion/release. The budget sum is 75 ms, leaving 25 ms against the declared 100 ms example.</p></details>",
    "prerequisites": [
      "pipeline"
    ],
    "cards": [
      [
        "Zero-copy means zero traffic?",
        "No. Devices still read/write memory, may transform formats and require ordering/coherency."
      ],
      [
        "Can stage p95 values be summed into end-to-end p95?",
        "No. Percentiles depend on joint timing; measure the per-frame critical path."
      ],
      [
        "Why separate frame ID and stream epoch?",
        "IDs may restart; an epoch distinguishes generations of the stream."
      ],
      [
        "With 12 UYVY 1920×1080 slots, compute active bytes. Cancel an in-flight slot: may acquire return it before completion? After release/reacquire, may an old generation release the new frame?",
        "12×1920×1080×2 = 49,766,400 bytes (about 47.46 MiB). Cancellation does not establish completion; reuse stays blocked. A generation mismatch must reject the old completion/release. The budget sum is 75 ms, leaving 25 ms against the declared 100 ms example."
      ]
    ],
    "quiz": {
      "q": "A canceled GPU submission still reads its buffer. Requeue it:",
      "options": [
        "Only after completion/quiescence makes reuse valid",
        "Immediately because the caller canceled",
        "As soon as its raw pointer is copied"
      ],
      "answer": 0,
      "why": "Cancellation of interest does not cancel memory access already in flight."
    },
    "sources": [
      [
        "DMA-BUF sharing and completion",
        "https://docs.kernel.org/driver-api/dma-buf.html"
      ],
      [
        "Measure inference and pipeline performance",
        "https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/benchmarking.html"
      ]
    ],
    "scenarios": [
      {
        "id": "pipeline-contracts-and-budgets-trace",
        "title": "Follow the checked calculation",
        "file": "pipeline_contracts_and_budgets.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nclass Slot {\n    enum class State { free, acquired, flight, complete };\n    State state_=State::free;\n    int generation_=0;\npublic:\n    std::optional<int> acquire() {\n        if (state_!=State::free) return std::nullopt;\n        state_=State::acquired; return ++generation_;\n    }\n    bool submit(int g) {\n        if (g!=generation_ || state_!=State::acquired) return false;\n        state_=State::flight; return true;\n    }\n    bool cancel(int g) {\n        if (g!=generation_) return false;\n        if (state_==State::acquired) { state_=State::free; return true; }\n        return false; // In-flight ownership survives cancellation of interest.\n    }\n    bool complete(int g) {\n        if (g!=generation_ || state_!=State::flight) return false;\n        state_=State::complete; return true;\n    }\n    bool release(int g) {\n        if (g!=generation_ || state_!=State::complete) return false;\n        state_=State::free; return true;\n    }\n};\nint main() {\n    Slot slot; int first=*slot.acquire(); slot.submit(first);\n    std::cout<<\"cancel_reclaims_inflight \"<<slot.cancel(first)<<'\\n';\n    std::cout<<\"reuse_before_completion \"<<bool(slot.acquire())<<'\\n';\n    slot.complete(first); slot.release(first); int second=*slot.acquire();\n    std::cout<<\"stale_release \"<<slot.release(first)<<\" new_generation \"<<second<<'\\n';\n    std::cout<<\"cancel_before_submit \"<<slot.cancel(second)<<'\\n';\n    const long long bytes=4LL*3*1920*1080*2;\n    std::cout<<\"active_pool_bytes \"<<bytes<<'\\n';\n    std::cout<<\"path_ms \"<<(8+10+15+5+25+4+8)<<\" slack_ms \"<<100-(8+10+15+5+25+4+8)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "cancel_reclaims_inflight 0\nreuse_before_completion 0\nstale_release 0 new_generation 2\ncancel_before_submit 1\nactive_pool_bytes 49766400\npath_ms 75 slack_ms 25\n",
        "steps": [
          {
            "label": "Specify",
            "detail": "Identify the deadline, validity policy and measurement boundary."
          },
          {
            "label": "Budget",
            "detail": "Count active buffers and critical-path work separately."
          },
          {
            "label": "Submit",
            "detail": "Retain ownership while asynchronous work may access memory."
          },
          {
            "label": "Retire",
            "detail": "Check generation and completion before recycling."
          }
        ],
        "frames": [
          {
            "expression": "Specify",
            "objects": [
              {
                "name": "State",
                "detail": "Identify the deadline, validity policy and measurement boundary."
              }
            ]
          },
          {
            "expression": "Budget",
            "objects": [
              {
                "name": "State",
                "detail": "Count active buffers and critical-path work separately."
              }
            ]
          },
          {
            "expression": "Submit",
            "objects": [
              {
                "name": "State",
                "detail": "Retain ownership while asynchronous work may access memory."
              }
            ]
          },
          {
            "expression": "Retire",
            "objects": [
              {
                "name": "State",
                "detail": "Check generation and completion before recycling."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "components-with-testable-contracts",
    "number": "3",
    "path": 5,
    "subject": "design",
    "topic": "ARCH-02",
    "title": "A useful interface makes ownership and failure obvious.",
    "subtitle": "RAII, state, strategy, adapter, factory, observer and dependency injection.",
    "time": "30 min",
    "tag": "Design · Contracts and trade-offs",
    "keywords": "ARCH-02 components-with-testable-contracts A useful interface makes ownership and failure obvious. RAII, state, strategy, adapter, factory, observer and dependency injection.",
    "file": "components_with_testable_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nstruct IBackend { virtual ~IBackend()=default; virtual std::optional<int> score100()=0; };\nstruct FakeBackend final:IBackend {\n    bool fail; explicit FakeBackend(bool f):fail(f){}\n    std::optional<int> score100() override { if(fail) return std::nullopt; return 80; }\n};\nstd::unique_ptr<IBackend> makeBackend(const std::string& name) {\n    if(name==\"fake\") return std::make_unique<FakeBackend>(false);\n    if(name==\"failing\") return std::make_unique<FakeBackend>(true);\n    return nullptr; // Unsupported backend is an explicit construction failure.\n}\nstruct Lease {\n    int& active;\n    explicit Lease(int& n):active(n){ ++active; }\n    ~Lease(){ --active; }\n    Lease(const Lease&)=delete; Lease& operator=(const Lease&)=delete;\n};\nstruct Threshold { double value; bool operator()(double score)const{return score>=value;} };\nclass Detector {\n    enum class State { stopped, running }; State state_=State::stopped;\n    std::unique_ptr<IBackend> backend_; Threshold policy_;\n    std::deque<bool> events_;\npublic:\n    int active=0,droppedEvents=0;\n    Detector(std::unique_ptr<IBackend> b,double threshold):backend_(std::move(b)),policy_{threshold} {}\n    void start(){state_=State::running;}\n    void stop(){state_=State::stopped;}\n    std::string run(){\n        if(state_!=State::running) return \"not_running\";\n        if(!backend_ || !std::isfinite(policy_.value) || policy_.value<0 || policy_.value>1)\n            return \"invalid_contract\";\n        Lease lease(active); // Synchronous teaching backend; every return releases it.\n        auto raw=backend_->score100();\n        if(!raw) return \"backend_error\";\n        if(*raw<0 || *raw>100) return \"invalid_score\";\n        bool accepted=policy_(*raw/100.0); // Adapter: units are explicit.\n        if(events_.size()<1) events_.push_back(accepted); else ++droppedEvents;\n        return accepted?\"accept\":\"reject\";\n    }\n};\nint main(){\n    Detector d(makeBackend(\"fake\"),.7);\n    std::cout<<\"before_start \"<<d.run()<<'\\n';d.start();\n    std::cout<<\"decision \"<<d.run()<<'\\n';d.run();\n    std::cout<<\"active \"<<d.active<<\" observer_drops \"<<d.droppedEvents<<'\\n';\n    Detector f(makeBackend(\"failing\"),.7);f.start();\n    std::cout<<\"failure \"<<f.run()<<\" active \"<<f.active<<'\\n';\n    Detector strict(makeBackend(\"fake\"),.9);strict.start();\n    std::cout<<\"strict \"<<strict.run()<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Split responsibilities around contracts that can be tested independently. Prefer explicit ownership, small interfaces and immutable request metadata. Use a pattern only when its variation or lifecycle solves a real problem. A replaceable backend must preserve the same result/error semantics, not merely the same function name.</p>",
    "understand": "<h3>Analogy: a socket with a specified voltage</h3><p>A plug shape is not enough: voltage, current, polarity and grounding determine compatibility. Likewise, an interface signature needs units, ownership, blocking behavior, errors, thread rules and lifetime. Unlike a physical socket, a software adapter can silently change meaning, so test semantic compatibility at the boundary.</p><h3>Define the contract before the class hierarchy</h3><p>A FrameView borrows memory only for a documented interval; an owning FrameLease controls lifetime. A Result carries frame/epoch/config IDs, output domain and validity. Distinguish no detections from inference failure. State whether run is synchronous, how deadlines/cancellation work, and whether one backend instance accepts concurrent calls. Avoid a giant Manager exposing mutable internal buffers. Composition keeps capture, inference, policy and telemetry independently replaceable.</p><h3>RAII and dependency order</h3><p>RAII ties resource release to object lifetime, including exceptions and early returns. A move-only owner prevents accidental double release; borrowing must not outlive the owner. For asynchronous work, the owner must survive until completion, often through an explicit job owner. A destructor must not free a still-in-use GPU buffer merely because a local scope ended. The in-page example uses a tiny RAII accounting lease and explicit error returns during synchronous execution. The bundled compiler disables C++ exceptions; a separate native C++ probe verifies release during stack unwinding.</p><h3>State and strategy</h3><p>State expresses legal lifecycle transitions: stopped, running, draining and faulted. Reject run-before-start and start-after-draining unless a reset contract permits it. Strategy varies an algorithm or decision policy, such as threshold acceptance, while the caller uses a stable contract. A function or template may suffice; runtime virtual dispatch is useful when runtime substitution is required. Neither strategy nor a state enum alone makes shared mutation thread-safe.</p><h3>Adapter and factory</h3><p>An adapter translates an external interface and units/layout, such as a vendor integer score 0..100 into a normalized score 0..1, while validating range and failure codes. A factory centralizes selection/construction and reports unsupported backends; it does not hide global mutable configuration. Separate creation from use so a test can supply a deterministic fake. Document format/calibration/version translation and never silently manufacture success from an unknown vendor code.</p><h3>Observer and backpressure</h3><p>An observer publishes completion or health events to interested consumers. Define subscription lifetime, order, thread/executor, callback failure and overflow policy. Avoid invoking arbitrary callbacks while holding an internal lock. A slow UI observer must not block camera capture; use a bounded telemetry queue and count dropped events. Critical decisions need an explicit delivery contract rather than an accidental best-effort observer. The example uses a bounded result-event queue with an event-drop counter.</p><h3>Dependency injection and testing seams</h3><p>Pass the backend, clock, allocator/pool and result sink as explicit dependencies where variation is needed. A fake clock makes deadlines deterministic; a fake backend injects timeout/invalid output/exception. Do not build an abstract interface for every trivial value. Keep the pure decision function separate from I/O so edge cases are cheap to check. Dependency injection is a construction technique, not a requirement for a framework or service locator.</p><h3>Worked component design</h3><p>The executable owns an IBackend through unique_ptr, selects it with a factory, adapts a vendor score, injects a threshold strategy and enforces a stopped/running state. A synchronous RAII lease counts active jobs, and two successful runs overflow a one-event observer queue. The failing fake returns an error after admission; the lease still releases and the system reports error rather than a confident negative detection. This small demonstration intentionally omits asynchronous device ownership and concurrent subscription changes.</p><h3>Review the trade-offs</h3><p>Virtual interfaces simplify runtime swapping but add indirection and ABI/lifetime obligations. Templates can enable specialization but increase compile-time coupling/code size. An adapter that copies images may simplify correctness while harming a bandwidth budget; measure before replacing it with a shared-memory contract. Keep vendor dependencies at the edge, but do not hide essential format, synchronization or model limitations behind an overly generic API.</p>",
    "deep": "<h3>Analogy: a socket with a specified voltage</h3><p>A plug shape is not enough: voltage, current, polarity and grounding determine compatibility. Likewise, an interface signature needs units, ownership, blocking behavior, errors, thread rules and lifetime. Unlike a physical socket, a software adapter can silently change meaning, so test semantic compatibility at the boundary.</p><h3>Define the contract before the class hierarchy</h3><p>A FrameView borrows memory only for a documented interval; an owning FrameLease controls lifetime. A Result carries frame/epoch/config IDs, output domain and validity. Distinguish no detections from inference failure. State whether run is synchronous, how deadlines/cancellation work, and whether one backend instance accepts concurrent calls. Avoid a giant Manager exposing mutable internal buffers. Composition keeps capture, inference, policy and telemetry independently replaceable.</p><h3>RAII and dependency order</h3><p>RAII ties resource release to object lifetime, including exceptions and early returns. A move-only owner prevents accidental double release; borrowing must not outlive the owner. For asynchronous work, the owner must survive until completion, often through an explicit job owner. A destructor must not free a still-in-use GPU buffer merely because a local scope ended. The in-page example uses a tiny RAII accounting lease and explicit error returns during synchronous execution. The bundled compiler disables C++ exceptions; a separate native C++ probe verifies release during stack unwinding.</p><h3>State and strategy</h3><p>State expresses legal lifecycle transitions: stopped, running, draining and faulted. Reject run-before-start and start-after-draining unless a reset contract permits it. Strategy varies an algorithm or decision policy, such as threshold acceptance, while the caller uses a stable contract. A function or template may suffice; runtime virtual dispatch is useful when runtime substitution is required. Neither strategy nor a state enum alone makes shared mutation thread-safe.</p><h3>Adapter and factory</h3><p>An adapter translates an external interface and units/layout, such as a vendor integer score 0..100 into a normalized score 0..1, while validating range and failure codes. A factory centralizes selection/construction and reports unsupported backends; it does not hide global mutable configuration. Separate creation from use so a test can supply a deterministic fake. Document format/calibration/version translation and never silently manufacture success from an unknown vendor code.</p><h3>Observer and backpressure</h3><p>An observer publishes completion or health events to interested consumers. Define subscription lifetime, order, thread/executor, callback failure and overflow policy. Avoid invoking arbitrary callbacks while holding an internal lock. A slow UI observer must not block camera capture; use a bounded telemetry queue and count dropped events. Critical decisions need an explicit delivery contract rather than an accidental best-effort observer. The example uses a bounded result-event queue with an event-drop counter.</p><h3>Dependency injection and testing seams</h3><p>Pass the backend, clock, allocator/pool and result sink as explicit dependencies where variation is needed. A fake clock makes deadlines deterministic; a fake backend injects timeout/invalid output/exception. Do not build an abstract interface for every trivial value. Keep the pure decision function separate from I/O so edge cases are cheap to check. Dependency injection is a construction technique, not a requirement for a framework or service locator.</p><h3>Worked component design</h3><p>The executable owns an IBackend through unique_ptr, selects it with a factory, adapts a vendor score, injects a threshold strategy and enforces a stopped/running state. A synchronous RAII lease counts active jobs, and two successful runs overflow a one-event observer queue. The failing fake returns an error after admission; the lease still releases and the system reports error rather than a confident negative detection. This small demonstration intentionally omits asynchronous device ownership and concurrent subscription changes.</p><h3>Review the trade-offs</h3><p>Virtual interfaces simplify runtime swapping but add indirection and ABI/lifetime obligations. Templates can enable specialization but increase compile-time coupling/code size. An adapter that copies images may simplify correctness while harming a bandwidth budget; measure before replacing it with a shared-memory contract. Keep vendor dependencies at the edge, but do not hide essential format, synchronization or model limitations behind an overly generic API.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs bounded CPU ownership/configuration/recovery models and an actual host thread/child-process exercise. <a href=\"native/system-design/README.md\">Native lab instructions</a> · <a href=\"native/system-design/verify.py\" download>Download Python source</a>. The browser runs deterministic models; host process execution and target-board validation are separate evidence.</p></div><h3>Predict → modify → verify</h3><p>Change the normalized threshold from .7 to .9 for a vendor score of 80. Then inject a backend failure. Predict the decision, active-lease count and the one-event queue overflow after two successful calls.</p><details><summary>Worked answer</summary><p>80/100=.8: threshold .7 accepts and .9 rejects. Both are valid decisions, unlike backend error. During each synchronous call one lease exists; after success or an error return the count returns to zero; the native-only probe also verifies exception cleanup. Two successful calls with one queued observer slot retain one event and count one telemetry drop.</p></details>",
    "prerequisites": [
      "pipeline-contracts-and-budgets"
    ],
    "cards": [
      [
        "Factory versus strategy?",
        "Factory chooses/constructs an implementation; strategy varies an operation or policy used by the client."
      ],
      [
        "Adapter versus observer?",
        "Adapter translates a contract; observer distributes events under a delivery/lifetime policy."
      ],
      [
        "Does RAII prove async completion?",
        "No. Lifetime must extend until the asynchronous reader is done."
      ],
      [
        "Change the normalized threshold from .7 to .9 for a vendor score of 80. Then inject a backend failure. Predict the decision, active-lease count and the one-event queue overflow after two successful calls.",
        "80/100=.8: threshold .7 accepts and .9 rejects. Both are valid decisions, unlike backend error. During each synchronous call one lease exists; after success or an error return the count returns to zero; the native-only probe also verifies exception cleanup. Two successful calls with one queued observer slot retain one event and count one telemetry drop."
      ]
    ],
    "quiz": {
      "q": "An inference backend fails. Return an empty valid detection list?",
      "options": [
        "No: preserve error/invalid separately from a valid negative result",
        "Yes: absence and failure are identical",
        "Only if logging is disabled"
      ],
      "answer": 0,
      "why": "The downstream decision must distinguish missing evidence from a negative observation."
    },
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
    "scenarios": [
      {
        "id": "components-with-testable-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "components_with_testable_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nstruct IBackend { virtual ~IBackend()=default; virtual std::optional<int> score100()=0; };\nstruct FakeBackend final:IBackend {\n    bool fail; explicit FakeBackend(bool f):fail(f){}\n    std::optional<int> score100() override { if(fail) return std::nullopt; return 80; }\n};\nstd::unique_ptr<IBackend> makeBackend(const std::string& name) {\n    if(name==\"fake\") return std::make_unique<FakeBackend>(false);\n    if(name==\"failing\") return std::make_unique<FakeBackend>(true);\n    return nullptr; // Unsupported backend is an explicit construction failure.\n}\nstruct Lease {\n    int& active;\n    explicit Lease(int& n):active(n){ ++active; }\n    ~Lease(){ --active; }\n    Lease(const Lease&)=delete; Lease& operator=(const Lease&)=delete;\n};\nstruct Threshold { double value; bool operator()(double score)const{return score>=value;} };\nclass Detector {\n    enum class State { stopped, running }; State state_=State::stopped;\n    std::unique_ptr<IBackend> backend_; Threshold policy_;\n    std::deque<bool> events_;\npublic:\n    int active=0,droppedEvents=0;\n    Detector(std::unique_ptr<IBackend> b,double threshold):backend_(std::move(b)),policy_{threshold} {}\n    void start(){state_=State::running;}\n    void stop(){state_=State::stopped;}\n    std::string run(){\n        if(state_!=State::running) return \"not_running\";\n        if(!backend_ || !std::isfinite(policy_.value) || policy_.value<0 || policy_.value>1)\n            return \"invalid_contract\";\n        Lease lease(active); // Synchronous teaching backend; every return releases it.\n        auto raw=backend_->score100();\n        if(!raw) return \"backend_error\";\n        if(*raw<0 || *raw>100) return \"invalid_score\";\n        bool accepted=policy_(*raw/100.0); // Adapter: units are explicit.\n        if(events_.size()<1) events_.push_back(accepted); else ++droppedEvents;\n        return accepted?\"accept\":\"reject\";\n    }\n};\nint main(){\n    Detector d(makeBackend(\"fake\"),.7);\n    std::cout<<\"before_start \"<<d.run()<<'\\n';d.start();\n    std::cout<<\"decision \"<<d.run()<<'\\n';d.run();\n    std::cout<<\"active \"<<d.active<<\" observer_drops \"<<d.droppedEvents<<'\\n';\n    Detector f(makeBackend(\"failing\"),.7);f.start();\n    std::cout<<\"failure \"<<f.run()<<\" active \"<<f.active<<'\\n';\n    Detector strict(makeBackend(\"fake\"),.9);strict.start();\n    std::cout<<\"strict \"<<strict.run()<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "before_start not_running\ndecision accept\nactive 0 observer_drops 1\nfailure backend_error active 0\nstrict reject\n",
        "steps": [
          {
            "label": "Construct",
            "detail": "Factory selects a backend and constructor receives dependencies."
          },
          {
            "label": "Validate",
            "detail": "State and normalized score contracts are checked."
          },
          {
            "label": "Decide",
            "detail": "Threshold policy is independent of backend mechanics."
          },
          {
            "label": "Release",
            "detail": "RAII runs on success and error returns; native probe checks exceptions."
          }
        ],
        "frames": [
          {
            "expression": "Construct",
            "objects": [
              {
                "name": "State",
                "detail": "Factory selects a backend and constructor receives dependencies."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "State and normalized score contracts are checked."
              }
            ]
          },
          {
            "expression": "Decide",
            "objects": [
              {
                "name": "State",
                "detail": "Threshold policy is independent of backend mechanics."
              }
            ]
          },
          {
            "expression": "Release",
            "objects": [
              {
                "name": "State",
                "detail": "RAII runs on success and error returns; native probe checks exceptions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "concurrency-and-service-contracts",
    "number": "4",
    "path": 5,
    "subject": "design",
    "topic": "ARCH-03",
    "title": "A process boundary changes failure and ownership contracts.",
    "subtitle": "Threads, event loops, processes, IPC, shared memory and versioned configuration.",
    "time": "30 min",
    "tag": "Design · Contracts and trade-offs",
    "keywords": "ARCH-03 concurrency-and-service-contracts A process boundary changes failure and ownership contracts. Threads, event loops, processes, IPC, shared memory and versioned configuration.",
    "file": "concurrency_and_service_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nstruct Config { int revision; double threshold; };\nstruct Job { int id,epoch; std::shared_ptr<const Config> config; };\nbool publish(std::shared_ptr<const Config>& current,int revision,double threshold) {\n    if(revision<=current->revision || !std::isfinite(threshold) || threshold<0 || threshold>1)\n        return false;\n    current=std::make_shared<const Config>(Config{revision,threshold});return true;\n}\nstd::string validate(const Job& job,int activeEpoch,int resultId,int resultEpoch,int resultRevision) {\n    if(resultEpoch!=activeEpoch || resultEpoch!=job.epoch) return \"stale_epoch\";\n    if(resultId!=job.id || resultRevision!=job.config->revision) return \"request_mismatch\";\n    return \"accept\";\n}\nint main(){\n    auto current=std::make_shared<const Config>(Config{1,.7});\n    Job old{10,7,current};\n    std::cout<<\"invalid_publish \"<<publish(current,2,1.2)<<\" revision \"<<current->revision<<'\\n';\n    std::cout<<\"valid_publish \"<<publish(current,2,.9)<<'\\n';\n    Job fresh{11,7,current};\n    std::cout<<\"old_revision \"<<old.config->revision<<\" new_revision \"<<fresh.config->revision<<'\\n';\n    std::cout<<\"old_completion \"<<validate(old,7,10,7,1)<<'\\n';\n    std::cout<<\"wrong_revision \"<<validate(old,7,10,7,2)<<'\\n';\n    std::cout<<\"after_restart \"<<validate(old,8,10,7,1)<<'\\n';\n    // Shared ownership preserves a snapshot; concurrent publication needs synchronization.\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose a concurrency boundary for scheduling, isolation and ownership needs. Threads share an address space; processes need an IPC and restart contract. Event loops need nonblocking handlers. Shared memory avoids selected payload copies but still needs bounds, lifetime and synchronization. Publish validated configuration snapshots and tag each job with the snapshot it used.</p>",
    "understand": "<h3>Analogy: rooms versus separate buildings</h3><p>Threads are workers in one room: sharing materials is easy, but one worker can corrupt shared equipment. Processes resemble separate buildings with explicit deliveries. The analogy does not promise complete isolation: processes can share a GPU, kernel, memory bandwidth, files and power envelope. A crash boundary is different from a resource or security boundary.</p><h3>Threads, event loops and workers</h3><p>A thread per stage makes blocking work natural but adds shared-state races, synchronization and scheduling costs. An event loop handles many ready I/O events with few threads, but a blocking callback delays unrelated work. A bounded worker pool offloads long tasks while limiting admission. CPU affinity and priority can help a measured workload but cannot repair an invalid queue or guarantee deadlines. Document single-producer/single-consumer assumptions before choosing a specialized queue.</p><h3>Ordering, locks and state</h3><p>Separate mutual exclusion, memory visibility and logical ordering. A mutex can protect a queue without making old frame results semantically current. Wait on predicates, handle spurious wakeups and include stop/failure in the predicate. Use a fixed lock order and avoid callbacks/device waits under unrelated locks. A lock-free queue still has progress, reclamation and capacity assumptions; lock-free does not mean wait-free or predictable frame latency. Keep frame and stream identity explicit even when data races are absent.</p><h3>IPC choices and wire contracts</h3><p>Pipes or Unix sockets suit local control and bounded serialized messages; network sockets support remote peers at extra failure/security cost. Define framing, maximum length, schema version, units, byte order, IDs, deadlines and partial-read/write handling. A file descriptor number is process-local; descriptor passing transfers a reference through an appropriate mechanism, not by sending the integer as ordinary text. Retries after a timeout may duplicate a side effect; use an idempotency key and durable state where that guarantee is required.</p><h3>Shared memory and process isolation</h3><p>For high-volume frames, a control channel may carry a shared-buffer descriptor plus offset/length/format metadata. Validate bounds and generation before access. Avoid raw cross-process pointers, which may refer to different mappings. Define who allocates, maps, signals readiness/completion and reclaims on crash. CPU visibility is not device completion; cache coherency and fences depend on the platform. Process separation does not isolate GPU exhaustion or a shared driver fault by itself.</p><h3>Configuration snapshots</h3><p>Parse and validate an entire candidate, then publish one immutable revision at a job/group boundary. A job retains its revision until completion; do not read half of an old calibration and half of a new one. Warm up replacement resources, switch admission, retire old users, then free old resources. A model requiring a different tensor format may need a coordinated transition. Record a content hash/schema version and retain a known-good rollback revision. The executable models publication sequentially; it does not claim an atomic threaded implementation.</p><h3>Epochs, sequence and restart</h3><p>Increment a stream/worker epoch on restart so late old results cannot enter the new session. Match a result to the request ID and configuration revision captured at admission, not blindly to the newest global revision. Out-of-order completion needs a declared reorder/freshness policy. Reject invalid metadata before advancing accepted sequence state. A health handshake can confirm schema/model readiness but cannot prove all future work will meet latency targets.</p><h3>Choose the boundary with a failure test</h3><p>Keep capture and inference together when tight shared-buffer lifetimes and low control overhead dominate. Isolate telemetry/network-facing services when independent restart, permissions or deployment are valuable. Make cloud upload asynchronous, bounded and optional for the local path; define retention/disk-full behavior. Prefer a modular local process over many services when boundaries add complexity without useful isolation. Document the failure containment you actually get.</p><h3>Executed scope and shutdown</h3><p>The portable C++ demonstrates revision retention and stale-epoch rejection. The native companion additionally executes a bounded Python thread queue and a real child process with pipes, valid/invalid messages, a nonzero exit and a bounded timeout followed by kill/reap. These are host mechanisms, not a target-board latency benchmark or a production IPC library. Stop admission, wake waiters, settle outstanding ownership, close channels, join/reap and only then destroy shared resources.</p>",
    "deep": "<h3>Analogy: rooms versus separate buildings</h3><p>Threads are workers in one room: sharing materials is easy, but one worker can corrupt shared equipment. Processes resemble separate buildings with explicit deliveries. The analogy does not promise complete isolation: processes can share a GPU, kernel, memory bandwidth, files and power envelope. A crash boundary is different from a resource or security boundary.</p><h3>Threads, event loops and workers</h3><p>A thread per stage makes blocking work natural but adds shared-state races, synchronization and scheduling costs. An event loop handles many ready I/O events with few threads, but a blocking callback delays unrelated work. A bounded worker pool offloads long tasks while limiting admission. CPU affinity and priority can help a measured workload but cannot repair an invalid queue or guarantee deadlines. Document single-producer/single-consumer assumptions before choosing a specialized queue.</p><h3>Ordering, locks and state</h3><p>Separate mutual exclusion, memory visibility and logical ordering. A mutex can protect a queue without making old frame results semantically current. Wait on predicates, handle spurious wakeups and include stop/failure in the predicate. Use a fixed lock order and avoid callbacks/device waits under unrelated locks. A lock-free queue still has progress, reclamation and capacity assumptions; lock-free does not mean wait-free or predictable frame latency. Keep frame and stream identity explicit even when data races are absent.</p><h3>IPC choices and wire contracts</h3><p>Pipes or Unix sockets suit local control and bounded serialized messages; network sockets support remote peers at extra failure/security cost. Define framing, maximum length, schema version, units, byte order, IDs, deadlines and partial-read/write handling. A file descriptor number is process-local; descriptor passing transfers a reference through an appropriate mechanism, not by sending the integer as ordinary text. Retries after a timeout may duplicate a side effect; use an idempotency key and durable state where that guarantee is required.</p><h3>Shared memory and process isolation</h3><p>For high-volume frames, a control channel may carry a shared-buffer descriptor plus offset/length/format metadata. Validate bounds and generation before access. Avoid raw cross-process pointers, which may refer to different mappings. Define who allocates, maps, signals readiness/completion and reclaims on crash. CPU visibility is not device completion; cache coherency and fences depend on the platform. Process separation does not isolate GPU exhaustion or a shared driver fault by itself.</p><h3>Configuration snapshots</h3><p>Parse and validate an entire candidate, then publish one immutable revision at a job/group boundary. A job retains its revision until completion; do not read half of an old calibration and half of a new one. Warm up replacement resources, switch admission, retire old users, then free old resources. A model requiring a different tensor format may need a coordinated transition. Record a content hash/schema version and retain a known-good rollback revision. The executable models publication sequentially; it does not claim an atomic threaded implementation.</p><h3>Epochs, sequence and restart</h3><p>Increment a stream/worker epoch on restart so late old results cannot enter the new session. Match a result to the request ID and configuration revision captured at admission, not blindly to the newest global revision. Out-of-order completion needs a declared reorder/freshness policy. Reject invalid metadata before advancing accepted sequence state. A health handshake can confirm schema/model readiness but cannot prove all future work will meet latency targets.</p><h3>Choose the boundary with a failure test</h3><p>Keep capture and inference together when tight shared-buffer lifetimes and low control overhead dominate. Isolate telemetry/network-facing services when independent restart, permissions or deployment are valuable. Make cloud upload asynchronous, bounded and optional for the local path; define retention/disk-full behavior. Prefer a modular local process over many services when boundaries add complexity without useful isolation. Document the failure containment you actually get.</p><h3>Executed scope and shutdown</h3><p>The portable C++ demonstrates revision retention and stale-epoch rejection. The native companion additionally executes a bounded Python thread queue and a real child process with pipes, valid/invalid messages, a nonzero exit and a bounded timeout followed by kill/reap. These are host mechanisms, not a target-board latency benchmark or a production IPC library. Stop admission, wake waiters, settle outstanding ownership, close channels, join/reap and only then destroy shared resources.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs bounded CPU ownership/configuration/recovery models and an actual host thread/child-process exercise. <a href=\"native/system-design/README.md\">Native lab instructions</a> · <a href=\"native/system-design/verify.py\" download>Download Python source</a>. The browser runs deterministic models; host process execution and target-board validation are separate evidence.</p></div><h3>Predict → modify → verify</h3><p>A job is admitted under config revision 1 and epoch 7. Revision 2 publishes before completion. Which revision validates that result? After restart to epoch 8, may its old completion enter the new stream?</p><details><summary>Worked answer</summary><p>Validate against the admitted request snapshot: revision 1 remains legitimate for that job if its deadline/policy permits. Publication does not retroactively relabel work. After epoch changes to 8, reject the old epoch-7 completion. A rejected high sequence must not poison accepted sequence state.</p></details>",
    "prerequisites": [
      "components-with-testable-contracts"
    ],
    "cards": [
      [
        "Thread versus process?",
        "Threads share address space and require synchronization; processes add explicit IPC and a crash boundary, with shared external-resource limits."
      ],
      [
        "Why snapshot configuration?",
        "Every job observes one consistent revision and its result can be interpreted/reproduced."
      ],
      [
        "Does shared memory solve synchronization?",
        "No. It supplies storage, not a completion, visibility, lifetime or restart protocol."
      ],
      [
        "A job is admitted under config revision 1 and epoch 7. Revision 2 publishes before completion. Which revision validates that result? After restart to epoch 8, may its old completion enter the new stream?",
        "Validate against the admitted request snapshot: revision 1 remains legitimate for that job if its deadline/policy permits. Publication does not retroactively relabel work. After epoch changes to 8, reject the old epoch-7 completion. A rejected high sequence must not poison accepted sequence state."
      ]
    ],
    "quiz": {
      "q": "Config 2 publishes while job A uses config 1. Label A with:",
      "options": [
        "Its captured config 1 revision",
        "Whatever revision is newest at completion",
        "No revision; values are enough"
      ],
      "answer": 0,
      "why": "Metadata must describe the computation actually performed."
    },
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
    "scenarios": [
      {
        "id": "concurrency-and-service-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "concurrency_and_service_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nstruct Config { int revision; double threshold; };\nstruct Job { int id,epoch; std::shared_ptr<const Config> config; };\nbool publish(std::shared_ptr<const Config>& current,int revision,double threshold) {\n    if(revision<=current->revision || !std::isfinite(threshold) || threshold<0 || threshold>1)\n        return false;\n    current=std::make_shared<const Config>(Config{revision,threshold});return true;\n}\nstd::string validate(const Job& job,int activeEpoch,int resultId,int resultEpoch,int resultRevision) {\n    if(resultEpoch!=activeEpoch || resultEpoch!=job.epoch) return \"stale_epoch\";\n    if(resultId!=job.id || resultRevision!=job.config->revision) return \"request_mismatch\";\n    return \"accept\";\n}\nint main(){\n    auto current=std::make_shared<const Config>(Config{1,.7});\n    Job old{10,7,current};\n    std::cout<<\"invalid_publish \"<<publish(current,2,1.2)<<\" revision \"<<current->revision<<'\\n';\n    std::cout<<\"valid_publish \"<<publish(current,2,.9)<<'\\n';\n    Job fresh{11,7,current};\n    std::cout<<\"old_revision \"<<old.config->revision<<\" new_revision \"<<fresh.config->revision<<'\\n';\n    std::cout<<\"old_completion \"<<validate(old,7,10,7,1)<<'\\n';\n    std::cout<<\"wrong_revision \"<<validate(old,7,10,7,2)<<'\\n';\n    std::cout<<\"after_restart \"<<validate(old,8,10,7,1)<<'\\n';\n    // Shared ownership preserves a snapshot; concurrent publication needs synchronization.\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "invalid_publish 0 revision 1\nvalid_publish 1\nold_revision 1 new_revision 2\nold_completion accept\nwrong_revision request_mismatch\nafter_restart stale_epoch\n",
        "steps": [
          {
            "label": "Admit",
            "detail": "Capture request identity, epoch and immutable configuration."
          },
          {
            "label": "Publish",
            "detail": "Validate the entire next revision before replacing the current snapshot."
          },
          {
            "label": "Match",
            "detail": "Accept results against their originating request."
          },
          {
            "label": "Restart",
            "detail": "Advance epoch and reject delayed previous-session work."
          }
        ],
        "frames": [
          {
            "expression": "Admit",
            "objects": [
              {
                "name": "State",
                "detail": "Capture request identity, epoch and immutable configuration."
              }
            ]
          },
          {
            "expression": "Publish",
            "objects": [
              {
                "name": "State",
                "detail": "Validate the entire next revision before replacing the current snapshot."
              }
            ]
          },
          {
            "expression": "Match",
            "objects": [
              {
                "name": "State",
                "detail": "Accept results against their originating request."
              }
            ]
          },
          {
            "expression": "Restart",
            "objects": [
              {
                "name": "State",
                "detail": "Advance epoch and reject delayed previous-session work."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "reliability-and-observable-recovery",
    "number": "5",
    "path": 5,
    "subject": "design",
    "topic": "ARCH-04",
    "title": "A running process can still be delivering unusable results.",
    "subtitle": "Metrics, traces, logs, watchdogs, degradation, recovery and production-oriented case studies.",
    "time": "30 min",
    "tag": "Design · Contracts and trade-offs",
    "keywords": "ARCH-04 reliability-and-observable-recovery A running process can still be delivering unusable results. Metrics, traces, logs, watchdogs, degradation, recovery and production-oriented case studies.",
    "file": "reliability_and_observable_recovery.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nstruct Health {\n    bool degraded=false; int goodStreak=0;\n    void observe(bool valid,double age) {\n        bool good=valid && std::isfinite(age) && age>=0 && age<=100;\n        if(!good){degraded=true;goodStreak=0;}\n        else if(degraded && ++goodStreak>=2){degraded=false;goodStreak=0;}\n    }\n};\nint main(){\n    std::vector<double> ages{40,60,120,80,90};\n    std::vector<bool> valid{true,false,true,true,true};\n    int onTime=0;Health h;\n    for(std::size_t i=0;i<ages.size();++i){\n        if(valid[i] && ages[i]>=0 && ages[i]<=100) ++onTime;\n        h.observe(valid[i],ages[i]);\n        std::cout<<(h.degraded?\"degraded\":\"ready\")<<'\\n';\n    }\n    auto sorted=ages;std::sort(sorted.begin(),sorted.end());\n    auto rank=static_cast<std::size_t>(std::ceil(.95*sorted.size()))-1;\n    std::cout<<\"on_time_valid \"<<onTime<<'/'<<ages.size()<<\" p95_ms \"<<sorted[rank]<<'\\n';\n    const double now=1000,lastHeartbeat=990,lastProgress=750;\n    std::cout<<\"heartbeat_fresh \"<<(now-lastHeartbeat<=200)\n             <<\" progress_stalled \"<<(now-lastProgress>200)<<'\\n';\n    int delay=100,total=0;\n    std::cout<<\"retry_waits_ms\";\n    for(int i=0;i<4;++i){std::cout<<' '<<delay;total+=delay;delay=std::min(800,delay*2);}\n    std::cout<<\" total \"<<total<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Monitor valid useful progress, not only liveness. Measure end-to-end frame age, missing/drop reasons, saturation and resource state. Give startup, degradation, recovery and shutdown explicit transitions. Retries need deadlines, limits and idempotency rules. Keep representative failure replays and label designed case studies separately from measured production incidents.</p>",
    "understand": "<h3>Analogy: pulse versus useful work</h3><p>A worker may answer roll call while doing no useful work. A heartbeat similarly proves only that a particular execution path ran. A progress watchdog should track increasing completed IDs and valid output freshness. The analogy has a limit: progress can be numerically increasing while semantically wrong, so calibration/quality checks and coverage still matter.</p><h3>Define service indicators</h3><p>Measure capture-to-result age, valid output rate, deadline success over all required frames, missing-stream duration, queue depth, drop reasons and recovery time. Report denominator, measurement window, warmup, clock domain and sample count. A low latency for the few surviving frames can hide severe loss. For the fixture, five required frames have ages [40,60,120,80,90] ms, one invalid; with a 100 ms inclusive deadline, three succeed, so on-time valid ratio is 3/5. End-to-end p95 of all five is 120 ms under nearest rank.</p><h3>Metrics, traces and logs serve different questions</h3><p>Metrics aggregate rates/distributions and bounded labels such as stage, stream and reason. Put per-frame IDs in sampled traces/logs, not unbounded metric labels. Trace capture/group/queue/preprocess/infer/render spans under a correlation ID; overlapping spans are not all additive. Logs record structured transition reasons, model/calibration versions and recoverable failures. Bound log queues and retention; do not dump full images or sensitive payloads by default. A full telemetry disk must not silently stall capture.</p><h3>Startup and readiness</h3><p>Construct dependencies, validate configuration, allocate pools, initialize devices/models, warm up, then declare readiness and admit work. Liveness, readiness and valid service are separate. Partial startup needs reverse-order cleanup. Readiness should drop when required calibration/model/camera dependencies fail. A startup timeout needs a reason and bounded retry policy; increasing it forever hides persistent faults.</p><h3>Degradation without invented confidence</h3><p>For a missing camera, declare reduced coverage/unknown output according to a defined requirement; do not synthesize a confident safe scene. Separate recoverable transient failure, degraded operation and latched fault. An illustrative controller enters degraded on one invalid/stale result and requires two consecutive good observations to recover; actual safety transitions need system-specific requirements. Rate reduction, disabling optional visualization or reducing model load may preserve useful work, but changing precision/resolution must respect validated model behavior.</p><h3>Watchdogs, recovery and retry limits</h3><p>A progress watchdog compares current monotonic time to the last meaningful completion, while a separate heartbeat may check process health. The supervisor must observe independently enough to notice the failure. Restart with a new epoch, bounded attempts and backoff; do not reset every dependency blindly. Capped exponential delays 100,200,400,800 ms give 1.5 s of waits for four retries before request time and jitter. Layered retries multiply load. A timeout leaves uncertainty about remote side effects; idempotency/deduplication and deadline checks matter.</p><h3>Shutdown and crash recovery</h3><p>Stop admission, signal cancellation, wake blocked workers, settle in-flight accesses, close outputs and join/reap. Record abandoned/dropped work and preserve a bounded diagnostic tail. Restart only after resources are safe to reacquire; an outstanding hardware DMA is not resolved by deleting a C++ object. Use a known-good model/config rollback and verify readiness before output resumes. A bounded shutdown deadline may require quarantining or a documented device reset rather than unsafe reuse.</p><h3>Case study: surround-view and DMS</h3><p>Constructed design case, not a measured production incident: one of four camera streams stalls while the UI remains responsive. Identify capture/group IDs, unmatched-frame age and valid coverage; expire unmatched frames, mark the view degraded and isolate recovery to the failing path where supported. For DMS, a failed face/pose model is unavailable evidence, not proof of an attentive driver. Preserve model-wise validity and timestamps before late fusion. If inference slows thermally, observe clock/power/load together and reduce optional work under a justified policy.</p><h3>Case study: telemetry outage and deployment</h3><p>Constructed case: the MQTT/cloud side is unavailable. Keep local perception independent, bound the spool, drop/aggregate according to data value, expose telemetry loss and retry with backoff. For a new model release, retain model/calibration/preprocessing hashes, compare latency and validity on a controlled workload, warm the replacement, switch at a versioned boundary and keep rollback. A canary or shadow run also consumes memory/compute; budget its interference. The companion blueprint supplies failure → observation → response → recovery checks and an interview review rubric.</p>",
    "deep": "<h3>Analogy: pulse versus useful work</h3><p>A worker may answer roll call while doing no useful work. A heartbeat similarly proves only that a particular execution path ran. A progress watchdog should track increasing completed IDs and valid output freshness. The analogy has a limit: progress can be numerically increasing while semantically wrong, so calibration/quality checks and coverage still matter.</p><h3>Define service indicators</h3><p>Measure capture-to-result age, valid output rate, deadline success over all required frames, missing-stream duration, queue depth, drop reasons and recovery time. Report denominator, measurement window, warmup, clock domain and sample count. A low latency for the few surviving frames can hide severe loss. For the fixture, five required frames have ages [40,60,120,80,90] ms, one invalid; with a 100 ms inclusive deadline, three succeed, so on-time valid ratio is 3/5. End-to-end p95 of all five is 120 ms under nearest rank.</p><h3>Metrics, traces and logs serve different questions</h3><p>Metrics aggregate rates/distributions and bounded labels such as stage, stream and reason. Put per-frame IDs in sampled traces/logs, not unbounded metric labels. Trace capture/group/queue/preprocess/infer/render spans under a correlation ID; overlapping spans are not all additive. Logs record structured transition reasons, model/calibration versions and recoverable failures. Bound log queues and retention; do not dump full images or sensitive payloads by default. A full telemetry disk must not silently stall capture.</p><h3>Startup and readiness</h3><p>Construct dependencies, validate configuration, allocate pools, initialize devices/models, warm up, then declare readiness and admit work. Liveness, readiness and valid service are separate. Partial startup needs reverse-order cleanup. Readiness should drop when required calibration/model/camera dependencies fail. A startup timeout needs a reason and bounded retry policy; increasing it forever hides persistent faults.</p><h3>Degradation without invented confidence</h3><p>For a missing camera, declare reduced coverage/unknown output according to a defined requirement; do not synthesize a confident safe scene. Separate recoverable transient failure, degraded operation and latched fault. An illustrative controller enters degraded on one invalid/stale result and requires two consecutive good observations to recover; actual safety transitions need system-specific requirements. Rate reduction, disabling optional visualization or reducing model load may preserve useful work, but changing precision/resolution must respect validated model behavior.</p><h3>Watchdogs, recovery and retry limits</h3><p>A progress watchdog compares current monotonic time to the last meaningful completion, while a separate heartbeat may check process health. The supervisor must observe independently enough to notice the failure. Restart with a new epoch, bounded attempts and backoff; do not reset every dependency blindly. Capped exponential delays 100,200,400,800 ms give 1.5 s of waits for four retries before request time and jitter. Layered retries multiply load. A timeout leaves uncertainty about remote side effects; idempotency/deduplication and deadline checks matter.</p><h3>Shutdown and crash recovery</h3><p>Stop admission, signal cancellation, wake blocked workers, settle in-flight accesses, close outputs and join/reap. Record abandoned/dropped work and preserve a bounded diagnostic tail. Restart only after resources are safe to reacquire; an outstanding hardware DMA is not resolved by deleting a C++ object. Use a known-good model/config rollback and verify readiness before output resumes. A bounded shutdown deadline may require quarantining or a documented device reset rather than unsafe reuse.</p><h3>Case study: surround-view and DMS</h3><p>Constructed design case, not a measured production incident: one of four camera streams stalls while the UI remains responsive. Identify capture/group IDs, unmatched-frame age and valid coverage; expire unmatched frames, mark the view degraded and isolate recovery to the failing path where supported. For DMS, a failed face/pose model is unavailable evidence, not proof of an attentive driver. Preserve model-wise validity and timestamps before late fusion. If inference slows thermally, observe clock/power/load together and reduce optional work under a justified policy.</p><h3>Case study: telemetry outage and deployment</h3><p>Constructed case: the MQTT/cloud side is unavailable. Keep local perception independent, bound the spool, drop/aggregate according to data value, expose telemetry loss and retry with backoff. For a new model release, retain model/calibration/preprocessing hashes, compare latency and validity on a controlled workload, warm the replacement, switch at a versioned boundary and keep rollback. A canary or shadow run also consumes memory/compute; budget its interference. The companion blueprint supplies failure → observation → response → recovery checks and an interview review rubric.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs bounded CPU ownership/configuration/recovery models and an actual host thread/child-process exercise. <a href=\"native/system-design/README.md\">Native lab instructions</a> · <a href=\"native/system-design/verify.py\" download>Download Python source</a>. The browser runs deterministic models; host process execution and target-board validation are separate evidence.</p></div><h3>Predict → modify → verify</h3><p>Compute on-time valid ratio and nearest-rank p95 for the five-frame fixture. A watchdog sees heartbeat age 10 ms but useful-progress age 250 ms with a 200 ms limit. Is service healthy? How many good observations recover the teaching degraded state?</p><details><summary>Worked answer</summary><p>Three of five frames are both valid and at or below 100 ms, giving 60%. Sorted ages [40,60,80,90,120] give p95=120 ms. Fresh heartbeat with stale useful progress still triggers the progress watchdog. The stated policy needs two consecutive good observations; one good sample does not erase the degraded state.</p></details>",
    "prerequisites": [
      "concurrency-and-service-contracts"
    ],
    "cards": [
      [
        "Why include dropped/invalid frames in a service denominator?",
        "Otherwise fast surviving frames can hide missing service."
      ],
      [
        "Heartbeat equals useful progress?",
        "No. A live event loop may keep reporting while the data path is stuck."
      ],
      [
        "Retries always improve reliability?",
        "No. They can amplify overload and duplicate side effects without a bounded/idempotent policy."
      ],
      [
        "Compute on-time valid ratio and nearest-rank p95 for the five-frame fixture. A watchdog sees heartbeat age 10 ms but useful-progress age 250 ms with a 200 ms limit. Is service healthy? How many good observations recover the teaching degraded state?",
        "Three of five frames are both valid and at or below 100 ms, giving 60%. Sorted ages [40,60,80,90,120] give p95=120 ms. Fresh heartbeat with stale useful progress still triggers the progress watchdog. The stated policy needs two consecutive good observations; one good sample does not erase the degraded state."
      ]
    ],
    "quiz": {
      "q": "The UI heartbeat is fresh but completed frame IDs stop advancing. Check:",
      "options": [
        "Useful-progress age and the data-path dependency that stalled",
        "Only whether the process exists",
        "Only the average FPS from before the stall"
      ],
      "answer": 0,
      "why": "Liveness does not establish current valid service."
    },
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
    "scenarios": [
      {
        "id": "reliability-and-observable-recovery-trace",
        "title": "Follow the checked calculation",
        "file": "reliability_and_observable_recovery.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n\nstruct Health {\n    bool degraded=false; int goodStreak=0;\n    void observe(bool valid,double age) {\n        bool good=valid && std::isfinite(age) && age>=0 && age<=100;\n        if(!good){degraded=true;goodStreak=0;}\n        else if(degraded && ++goodStreak>=2){degraded=false;goodStreak=0;}\n    }\n};\nint main(){\n    std::vector<double> ages{40,60,120,80,90};\n    std::vector<bool> valid{true,false,true,true,true};\n    int onTime=0;Health h;\n    for(std::size_t i=0;i<ages.size();++i){\n        if(valid[i] && ages[i]>=0 && ages[i]<=100) ++onTime;\n        h.observe(valid[i],ages[i]);\n        std::cout<<(h.degraded?\"degraded\":\"ready\")<<'\\n';\n    }\n    auto sorted=ages;std::sort(sorted.begin(),sorted.end());\n    auto rank=static_cast<std::size_t>(std::ceil(.95*sorted.size()))-1;\n    std::cout<<\"on_time_valid \"<<onTime<<'/'<<ages.size()<<\" p95_ms \"<<sorted[rank]<<'\\n';\n    const double now=1000,lastHeartbeat=990,lastProgress=750;\n    std::cout<<\"heartbeat_fresh \"<<(now-lastHeartbeat<=200)\n             <<\" progress_stalled \"<<(now-lastProgress>200)<<'\\n';\n    int delay=100,total=0;\n    std::cout<<\"retry_waits_ms\";\n    for(int i=0;i<4;++i){std::cout<<' '<<delay;total+=delay;delay=std::min(800,delay*2);}\n    std::cout<<\" total \"<<total<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "ready\ndegraded\ndegraded\ndegraded\nready\non_time_valid 3/5 p95_ms 120\nheartbeat_fresh 1 progress_stalled 1\nretry_waits_ms 100 200 400 800 total 1500\n",
        "steps": [
          {
            "label": "Measure",
            "detail": "Count required frames, validity and deadline success together."
          },
          {
            "label": "Correlate",
            "detail": "Use metrics for aggregates and IDs for traces/events."
          },
          {
            "label": "Degrade",
            "detail": "Expose missing evidence; require a stated recovery streak."
          },
          {
            "label": "Recover",
            "detail": "Bound retries and preserve safe ownership through restart."
          }
        ],
        "frames": [
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Count required frames, validity and deadline success together."
              }
            ]
          },
          {
            "expression": "Correlate",
            "objects": [
              {
                "name": "State",
                "detail": "Use metrics for aggregates and IDs for traces/events."
              }
            ]
          },
          {
            "expression": "Degrade",
            "objects": [
              {
                "name": "State",
                "detail": "Expose missing evidence; require a stated recovery streak."
              }
            ]
          },
          {
            "expression": "Recover",
            "objects": [
              {
                "name": "State",
                "detail": "Bound retries and preserve safe ownership through restart."
              }
            ]
          }
        ]
      }
    ]
  }
]);
