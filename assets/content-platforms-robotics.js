window.STUDIO_DATA.lessons.push(...[
  {
    "id": "orin-platform-contract",
    "number": "1",
    "path": 5,
    "subject": "boards",
    "topic": "BOARD-01",
    "title": "Know the board before you bring it up.",
    "subtitle": "AGX Orin compute roles, carrier dependencies, power and memory budgets.",
    "time": "30 min",
    "tag": "Embedded platforms",
    "keywords": "BOARD-01 orin-platform-contract Know the board before you bring it up. AGX Orin compute roles, carrier dependencies, power and memory budgets.",
    "file": "orin_platform_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const double w=1920,h=1080,bpp=1.5;const int cameras=4,buffers=4;\n for(int fps:{30,60})std::cout<<std::fixed<<std::setprecision(3)<<fps<<\" fps: \"<<w*h*bpp*cameras*fps/1e6<<\" MB/s\\n\";\n std::cout<<\"buffer bytes \"<<static_cast<long long>(w*h*bpp*cameras*buffers)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A Jetson module is not a complete camera product. Match module, carrier, storage, power, BSP and recovery procedure. CPU, GPU, DLA and ISP specialize in different work; shared DRAM still has bandwidth, layout and ownership constraints.</p>",
    "understand": "<h3>Analogy: departments sharing one loading dock</h3><p>CPU workers handle control and irregular tasks; GPU teams handle many similar operations; DLA is a specialist for supported inference graphs; ISP develops camera pixels. DRAM is their shared loading dock. More workers cannot help if the dock is saturated. This analogy does not imply that every engine accepts every buffer or instruction.</p><h3>Module, carrier and silicon are separate</h3><p>AGX Orin uses Arm Cortex-A78AE CPU cores and an Ampere GPU; the family also includes DLA and camera/media engines. CPU/GPU counts, memory capacity, supported power modes and advertised throughput depend on the exact module SKU. A developer-kit carrier exposes particular connectors and power circuitry. A production carrier changes pinmux, regulators, device tree and interface routing. Inspect module and carrier labels, the BOM and the matching product datasheet before copying settings. TOPS is a peak arithmetic rate under stated precision/sparsity conditions, not camera-to-detection throughput.</p><h3>Choose a coherent software baseline</h3><p>This chapter uses JetPack 6.1 with Jetson Linux 36.4 as an explicit teaching baseline, not a claim about the latest release. Keep the BSP, root filesystem, CUDA/TensorRT libraries, firmware and kernel modules within the supported compatibility matrix. Preserve release metadata and package versions. Containerizing an application does not replace the target kernel or its driver ABI. A generic arm64 executable can still fail because its dynamic loader, library versions or accelerator dependencies differ.</p><h3>Bring-up in observable steps</h3><p>Use the exact carrier guide for supply, cooling, serial voltage, recovery connector and storage. Record serial boot output before camera or inference work. Establish boot and login, available storage, network access, temperature reporting and a known-good recovery image. Recovery mode usually allows a host to communicate with boot firmware; it does not prove Linux works. Flashing can overwrite storage, so the companion provides a preflight record rather than an automatic flash command. On a Mac, check the vendor-supported host or use an appropriate separate Linux machine.</p><h3>Calculate traffic before optimizing kernels</h3><p>Four 1920 by 1080 NV12 streams at 30 frames/s carry 373,248,000 active pixel bytes/s: width × height × 1.5 × rate × cameras. This ignores row alignment, metadata and protocol overhead. Reading and writing a full-sized intermediate adds roughly twice its byte volume to memory traffic. Four buffers per camera hold 49,766,400 active bytes. Allocations use actual pitches/planes, not this estimate. Shared physical memory avoids one class of transfer but cannot eliminate all memory accesses or cache synchronization.</p><h3>Sustained performance needs a measurement envelope</h3><p>Record power mode, clock policy, ambient conditions, cooling, sensor rate, batch size and warm-up. tegrastats is useful for sampled platform utilization/thermal observations; it is not a per-kernel profiler. Nsight tools answer different timeline/kernel questions when supported by the chosen release. Report p50/p95 end-to-end latency, queue age, dropped frames and steady-state temperature. Compare runs at equal accuracy and equal operating conditions. A short cold run can overstate sustainable performance; maximum clocks can also change power and thermals.</p>",
    "deep": "<h3>Analogy: departments sharing one loading dock</h3><p>CPU workers handle control and irregular tasks; GPU teams handle many similar operations; DLA is a specialist for supported inference graphs; ISP develops camera pixels. DRAM is their shared loading dock. More workers cannot help if the dock is saturated. This analogy does not imply that every engine accepts every buffer or instruction.</p><h3>Module, carrier and silicon are separate</h3><p>AGX Orin uses Arm Cortex-A78AE CPU cores and an Ampere GPU; the family also includes DLA and camera/media engines. CPU/GPU counts, memory capacity, supported power modes and advertised throughput depend on the exact module SKU. A developer-kit carrier exposes particular connectors and power circuitry. A production carrier changes pinmux, regulators, device tree and interface routing. Inspect module and carrier labels, the BOM and the matching product datasheet before copying settings. TOPS is a peak arithmetic rate under stated precision/sparsity conditions, not camera-to-detection throughput.</p><h3>Choose a coherent software baseline</h3><p>This chapter uses JetPack 6.1 with Jetson Linux 36.4 as an explicit teaching baseline, not a claim about the latest release. Keep the BSP, root filesystem, CUDA/TensorRT libraries, firmware and kernel modules within the supported compatibility matrix. Preserve release metadata and package versions. Containerizing an application does not replace the target kernel or its driver ABI. A generic arm64 executable can still fail because its dynamic loader, library versions or accelerator dependencies differ.</p><h3>Bring-up in observable steps</h3><p>Use the exact carrier guide for supply, cooling, serial voltage, recovery connector and storage. Record serial boot output before camera or inference work. Establish boot and login, available storage, network access, temperature reporting and a known-good recovery image. Recovery mode usually allows a host to communicate with boot firmware; it does not prove Linux works. Flashing can overwrite storage, so the companion provides a preflight record rather than an automatic flash command. On a Mac, check the vendor-supported host or use an appropriate separate Linux machine.</p><h3>Calculate traffic before optimizing kernels</h3><p>Four 1920 by 1080 NV12 streams at 30 frames/s carry 373,248,000 active pixel bytes/s: width × height × 1.5 × rate × cameras. This ignores row alignment, metadata and protocol overhead. Reading and writing a full-sized intermediate adds roughly twice its byte volume to memory traffic. Four buffers per camera hold 49,766,400 active bytes. Allocations use actual pitches/planes, not this estimate. Shared physical memory avoids one class of transfer but cannot eliminate all memory accesses or cache synchronization.</p><h3>Sustained performance needs a measurement envelope</h3><p>Record power mode, clock policy, ambient conditions, cooling, sensor rate, batch size and warm-up. tegrastats is useful for sampled platform utilization/thermal observations; it is not a per-kernel profiler. Nsight tools answer different timeline/kernel questions when supported by the chosen release. Report p50/p95 end-to-end latency, queue age, dropped frames and steady-state temperature. Compare runs at equal accuracy and equal operating conditions. A short cold run can overstate sustainable performance; maximum clocks can also change power and thermals.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>Double camera rate from 30 to 60 without changing resolution or buffers. What doubles, and what stays the same?</p><details><summary>Worked answer</summary><p>Active-pixel traffic doubles from 373.248 to 746.496 MB/s (decimal). Buffer capacity remains 49.7664 MB because camera count, format, dimensions and buffer count are unchanged. Latency and sustainable rate still need measurement.</p></details>",
    "prerequisites": [
      "boot-to-userspace"
    ],
    "cards": [
      [
        "Does shared DRAM mean free access?",
        "No: engines still incur bandwidth, cache, synchronization and compatible-layout requirements."
      ],
      [
        "Which identity is needed for bring-up?",
        "Exact module SKU, carrier revision, power/storage arrangement and matching BSP."
      ],
      [
        "Can TOPS predict end-to-end FPS?",
        "No. Operator support, copies, preprocessing, scheduling and thermal conditions also matter."
      ],
      [
        "Double camera rate from 30 to 60 without changing resolution or buffers. What doubles, and what stays the same?",
        "Active-pixel traffic doubles from 373.248 to 746.496 MB/s (decimal). Buffer capacity remains 49.7664 MB because camera count, format, dimensions and buffer count are unchanged. Latency and sustainable rate still need measurement."
      ]
    ],
    "quiz": {
      "q": "Four cameras double their frame rate but keep four buffers each. Which quantity doubles?",
      "options": [
        "Required buffer capacity",
        "Active-pixel bytes per second",
        "Number of CPU cores"
      ],
      "answer": 1,
      "why": "Bytes per second scales with frame rate; allocation capacity does not."
    },
    "sources": [
      [
        "AGX Orin family and SKU specifications",
        "https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/"
      ],
      [
        "Pinned JetPack 6.1 baseline",
        "https://developer.nvidia.com/embedded/jetpack-sdk-61"
      ],
      [
        "Jetson platform guide",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/"
      ]
    ],
    "scenarios": [
      {
        "id": "orin-platform-contract-trace",
        "title": "Follow the checked calculation",
        "file": "orin_platform_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const double w=1920,h=1080,bpp=1.5;const int cameras=4,buffers=4;\n for(int fps:{30,60})std::cout<<std::fixed<<std::setprecision(3)<<fps<<\" fps: \"<<w*h*bpp*cameras*fps/1e6<<\" MB/s\\n\";\n std::cout<<\"buffer bytes \"<<static_cast<long long>(w*h*bpp*cameras*buffers)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "30 fps: 373.248 MB/s\n60 fps: 746.496 MB/s\nbuffer bytes 49766400\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A Jetson module is not a complete camera product. Match module, carrier, storage, power, BSP and recovery procedure. CPU, GPU, DLA and ISP specialize in different work; shared DRAM still has bandwidth, layout and ownership constraints."
          },
          {
            "label": "Change",
            "detail": "Double camera rate from 30 to 60 without changing resolution or buffers. What doubles, and what stays the same?"
          },
          {
            "label": "Reason",
            "detail": "Active-pixel traffic doubles from 373.248 to 746.496 MB/s (decimal). Buffer capacity remains 49.7664 MB because camera count, format, dimensions and buffer count are unchanged. Latency and sustainable rate still need measurement."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A Jetson module is not a complete camera product. Match module, carrier, storage, power, BSP and recovery procedure. CPU, GPU, DLA and ISP specialize in different work; shared DRAM still has bandwidth, layout and ownership constraints."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Double camera rate from 30 to 60 without changing resolution or buffers. What doubles, and what stays the same?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Active-pixel traffic doubles from 373.248 to 746.496 MB/s (decimal). Buffer capacity remains 49.7664 MB because camera count, format, dimensions and buffer count are unchanged. Latency and sustainable rate still need measurement."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "orin-camera-to-inference",
    "number": "2",
    "path": 5,
    "subject": "boards",
    "topic": "BOARD-02",
    "title": "Keep camera buffers alive until inference is finished.",
    "subtitle": "Argus, V4L2, DMA-BUF, TensorRT and a measured pipeline.",
    "time": "30 min",
    "tag": "Embedded platforms",
    "keywords": "BOARD-02 orin-camera-to-inference Keep camera buffers alive until inference is finished. Argus, V4L2, DMA-BUF, TensorRT and a measured pipeline.",
    "file": "orin_camera_to_inference.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(double infer:{12.0,20.0}){const double pre=4,post=3;\n std::cout<<std::fixed<<std::setprecision(2)<<\"serial \"<<pre+infer+post<<\" ms, ideal \"<<1000/std::max({pre,infer,post})<<\" fps\\n\";}\n for(bool done:{false,true})std::cout<<\"consumer complete=\"<<done<<\" reuse=\"<<done<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Select a capture path by sensor and ISP needs. Preserve format and timestamp contracts, hold buffers until consumers finish, and measure the complete capture-to-result path. A fast inference kernel cannot repair stale queues or incorrect preprocessing.</p>",
    "understand": "<h3>Analogy: a borrowed tray</h3><p>Capture lends a tray of pixels to preprocessing and inference. Returning the tray while a consumer still reads it lets the next frame overwrite dinner. The analogy stops at visibility: device caches, fences, layouts and separate allocation lifetimes also matter.</p><h3>Argus and V4L2 answer different camera needs</h3><p>The pinned Jetson camera API matrix routes supported CSI Bayer sensors requiring the Jetson ISP through libargus or nvarguscamerasrc. Direct V4L2 supports other paths such as UVC and raw capture. A sensor having a driver is not enough for correct ISP image quality; mode tables, calibration and tuning matter. Validate exposure, gain, timestamps, negotiated format and camera stability before adding a neural network. The companion lists read-only discovery commands; it does not assume that /dev/video0 is the desired sensor.</p><h3>Describe each edge in the pipeline</h3><p>Write width, height, encoding, planes, stride, memory type, ownership and timestamp clock for every boundary. NV12 is a Y plane plus interleaved chroma, not RGB bytes. Crop/resize/letterbox, color conversion, range/matrix selection, RGB/BGR order and normalization must match training. Store inverse letterbox scale and offsets for boxes. Compare a saved preprocessed tensor with the reference pipeline before blaming the network.</p><h3>Sharing a handle is only one prerequisite</h3><p>DMA-BUF can expose a shareable allocation; EGL/CUDA interop has API- and format-specific requirements. NVMM in GStreamer caps is not a universal guarantee of zero copies across all elements. An importer may reject the format or insert a conversion. Hold the capture lease until the final GPU consumer completes, then return it. Completion, CPU cache visibility and layout agreement are distinct requirements. Inspect a timeline and allocation path before describing an implementation as zero-copy.</p><h3>Build and validate inference deliberately</h3><p>Export a fixed input/output contract, inspect graph operators, and compare reference outputs before and after optimization. Build TensorRT artifacts against supported target/runtime/device constraints; portability and compatibility modes have specific limitations. Record model hash, precision, shape profiles, calibration data when used, plugin versions and runtime version. DLA supports a restricted operation set; fallback can introduce device crossings. FP16/INT8 gains must be judged against task metrics, not only matching a single output.</p><h3>Separate throughput from frame age</h3><p>For stages taking 4, 12 and 3 ms, a serial single-frame model totals 19 ms. An ideal fully overlapped steady pipeline is bounded by its slowest 12 ms stage, before transfer/scheduling limits. These are analytical bounds, not observed Jetson performance. With 30 fps capture, a four-frame backlog already adds around 133 ms of age. Bound queues, define drop policy and correlate capture/submission/completion/output timestamps. Measure warm steady operation and inspect thermal throttling before changing kernels.</p>",
    "deep": "<h3>Analogy: a borrowed tray</h3><p>Capture lends a tray of pixels to preprocessing and inference. Returning the tray while a consumer still reads it lets the next frame overwrite dinner. The analogy stops at visibility: device caches, fences, layouts and separate allocation lifetimes also matter.</p><h3>Argus and V4L2 answer different camera needs</h3><p>The pinned Jetson camera API matrix routes supported CSI Bayer sensors requiring the Jetson ISP through libargus or nvarguscamerasrc. Direct V4L2 supports other paths such as UVC and raw capture. A sensor having a driver is not enough for correct ISP image quality; mode tables, calibration and tuning matter. Validate exposure, gain, timestamps, negotiated format and camera stability before adding a neural network. The companion lists read-only discovery commands; it does not assume that /dev/video0 is the desired sensor.</p><h3>Describe each edge in the pipeline</h3><p>Write width, height, encoding, planes, stride, memory type, ownership and timestamp clock for every boundary. NV12 is a Y plane plus interleaved chroma, not RGB bytes. Crop/resize/letterbox, color conversion, range/matrix selection, RGB/BGR order and normalization must match training. Store inverse letterbox scale and offsets for boxes. Compare a saved preprocessed tensor with the reference pipeline before blaming the network.</p><h3>Sharing a handle is only one prerequisite</h3><p>DMA-BUF can expose a shareable allocation; EGL/CUDA interop has API- and format-specific requirements. NVMM in GStreamer caps is not a universal guarantee of zero copies across all elements. An importer may reject the format or insert a conversion. Hold the capture lease until the final GPU consumer completes, then return it. Completion, CPU cache visibility and layout agreement are distinct requirements. Inspect a timeline and allocation path before describing an implementation as zero-copy.</p><h3>Build and validate inference deliberately</h3><p>Export a fixed input/output contract, inspect graph operators, and compare reference outputs before and after optimization. Build TensorRT artifacts against supported target/runtime/device constraints; portability and compatibility modes have specific limitations. Record model hash, precision, shape profiles, calibration data when used, plugin versions and runtime version. DLA supports a restricted operation set; fallback can introduce device crossings. FP16/INT8 gains must be judged against task metrics, not only matching a single output.</p><h3>Separate throughput from frame age</h3><p>For stages taking 4, 12 and 3 ms, a serial single-frame model totals 19 ms. An ideal fully overlapped steady pipeline is bounded by its slowest 12 ms stage, before transfer/scheduling limits. These are analytical bounds, not observed Jetson performance. With 30 fps capture, a four-frame backlog already adds around 133 ms of age. Bound queues, define drop policy and correlate capture/submission/completion/output timestamps. Measure warm steady operation and inspect thermal throttling before changing kernels.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>A capture buffer has been submitted to a GPU stream but its completion event is not ready. May QBUF recycle it? Then change the slowest stage from 12 to 20 ms.</p><details><summary>Worked answer</summary><p>Keep the buffer leased until the last consumer has completed under the actual interop contract. Submission is not completion. Serial latency grows from 19 to 27 ms; the ideal bottleneck throughput drops from 83.33 to 50 frames/s. Capture at 30 fps may still accumulate age if other work or stalls consumes the remaining budget.</p></details>",
    "prerequisites": [
      "dma-sharing-and-completion"
    ],
    "cards": [
      [
        "V4L2 capture proves ISP tuning?",
        "No. Capture transport and ISP image quality require separate validation."
      ],
      [
        "When is capture reuse safe?",
        "After all consumers release the buffer under the chosen completion and visibility contract."
      ],
      [
        "What belongs with a serialized engine?",
        "Model and preprocessing identity, target/runtime constraints, shape/precision profile and required plugins."
      ],
      [
        "A capture buffer has been submitted to a GPU stream but its completion event is not ready. May QBUF recycle it? Then change the slowest stage from 12 to 20 ms.",
        "Keep the buffer leased until the last consumer has completed under the actual interop contract. Submission is not completion. Serial latency grows from 19 to 27 ms; the ideal bottleneck throughput drops from 83.33 to 50 frames/s. Capture at 30 fps may still accumulate age if other work or stalls consumes the remaining budget."
      ]
    ],
    "quiz": {
      "q": "GPU work is queued and the capture buffer is still referenced. What permits reuse?",
      "options": [
        "Successful GPU submission",
        "A DMA-BUF file descriptor alone",
        "Completion and release by all consumers"
      ],
      "answer": 2,
      "why": "Submission does not end consumer ownership."
    },
    "sources": [
      [
        "Jetson camera API matrix",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/CameraDevelopment/CameraSoftwareDevelopmentSolution.html"
      ],
      [
        "DMA-BUF ownership and synchronization",
        "https://docs.kernel.org/driver-api/dma-buf.html"
      ],
      [
        "TensorRT developer documentation",
        "https://docs.nvidia.com/deeplearning/tensorrt/latest/"
      ]
    ],
    "scenarios": [
      {
        "id": "orin-camera-to-inference-trace",
        "title": "Follow the checked calculation",
        "file": "orin_camera_to_inference.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(double infer:{12.0,20.0}){const double pre=4,post=3;\n std::cout<<std::fixed<<std::setprecision(2)<<\"serial \"<<pre+infer+post<<\" ms, ideal \"<<1000/std::max({pre,infer,post})<<\" fps\\n\";}\n for(bool done:{false,true})std::cout<<\"consumer complete=\"<<done<<\" reuse=\"<<done<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "serial 19.00 ms, ideal 83.33 fps\nserial 27.00 ms, ideal 50.00 fps\nconsumer complete=0 reuse=0\nconsumer complete=1 reuse=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Select a capture path by sensor and ISP needs. Preserve format and timestamp contracts, hold buffers until consumers finish, and measure the complete capture-to-result path. A fast inference kernel cannot repair stale queues or incorrect preprocessing."
          },
          {
            "label": "Change",
            "detail": "A capture buffer has been submitted to a GPU stream but its completion event is not ready. May QBUF recycle it? Then change the slowest stage from 12 to 20 ms."
          },
          {
            "label": "Reason",
            "detail": "Keep the buffer leased until the last consumer has completed under the actual interop contract. Submission is not completion. Serial latency grows from 19 to 27 ms; the ideal bottleneck throughput drops from 83.33 to 50 frames/s. Capture at 30 fps may still accumulate age if other work or stalls consumes the remaining budget."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Select a capture path by sensor and ISP needs. Preserve format and timestamp contracts, hold buffers until consumers finish, and measure the complete capture-to-result path. A fast inference kernel cannot repair stale queues or incorrect preprocessing."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A capture buffer has been submitted to a GPU stream but its completion event is not ready. May QBUF recycle it? Then change the slowest stage from 12 to 20 ms."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Keep the buffer leased until the last consumer has completed under the actual interop contract. Submission is not completion. Serial latency grows from 19 to 27 ms; the ideal bottleneck throughput drops from 83.33 to 50 frames/s. Capture at 30 fps may still accumulate age if other work or stalls consumes the remaining budget."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "iq9075-identity-and-engines",
    "number": "3",
    "path": 5,
    "subject": "boards",
    "topic": "BOARD-03",
    "title": "Identify IQ-9075 before selecting a runtime.",
    "subtitle": "Dragonwing EVK, SoM, carrier, Kryo, Adreno, Hexagon and camera blocks.",
    "time": "30 min",
    "tag": "Embedded platforms",
    "keywords": "BOARD-03 iq9075-identity-and-engines Identify IQ-9075 before selecting a runtime. Dragonwing EVK, SoM, carrier, Kryo, Adreno, Hexagon and camera blocks.",
    "file": "iq9075_identity_and_engines.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Identity{std::string soc,carrier,bsp,runtime;};\nbool complete(const Identity& x){return !x.soc.empty()&&!x.carrier.empty()&&!x.bsp.empty()&&!x.runtime.empty();}\nint main(){Identity x{\"IQ-9075\",\"\",\"\",\"\"};std::cout<<\"ready=\"<<complete(x)<<'\\n';\n x.carrier=\"observed-revision\";x.bsp=\"recorded-release\";x.runtime=\"matched-runtime\";\n std::cout<<\"fields complete=\"<<complete(x)<<\" (values still require evidence)\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>The public product is Qualcomm Dragonwing IQ-9075 Evaluation Kit. Match the physical SoM and carrier revision to its BSP documentation. Platform capability, exposed board wiring and SDK support are three separate filters.</p>",
    "understand": "<h3>Analogy: engine, chassis and service manual</h3><p>The SoC is the engine, the SoM adds memory/power components, and the carrier exposes connections. The BSP is the matching service manual plus operating software. An engine feature does not imply the chassis exposes it. Unlike the analogy, firmware and ABI compatibility can prevent an apparently matching program from running.</p><h3>Resolve the naming precisely</h3><p>The IQ-9075 EVK documentation identifies an IQ-9075M module on a mainboard with expansion mezzanines. The public IQ9 family includes variant-dependent capabilities; do not replace a physical part marking with a family marketing maximum. Record SoC part suffix, module revision, carrier revision, memory/storage configuration and BSP release from labels and software. The requested name Dragonchip is clarified here as Dragonwing; this does not establish the revision of any board the learner owns.</p><h3>Map the compute roles</h3><p>Kryo CPU cores run orchestration, Linux and general code. Adreno is the GPU; Hexagon tensor processing serves supported AI execution paths, with DSP roles elsewhere in the platform. ISP/camera and video blocks handle specialized image/media work. The platform also has a real-time subsystem whose firmware, ownership and available interfaces depend on the BSP. Do not assume it is simply another Linux application core or that every advertised engine is exposed through the same API.</p><h3>Understand shared memory and interface limits</h3><p>The published EVK overview describes LPDDR5, UFS storage, PCIe expansion and camera/low-speed interfaces. A maximum concurrent-camera claim does not certify a particular sensor, cable, deserializer, mode or combined bandwidth. Check pinmux, power rails, lane mapping and populated mezzanines. Large shared memory can still suffer competing CPU/GPU/AI/video traffic. CPU pointers are not automatically device addresses; allocation/import/synchronization rules are runtime-specific.</p><h3>Keep the BSP and application SDK matched</h3><p>Qualcomm Linux and Ubuntu device documentation describe distinct supported distributions and workflows. Record which one actually boots, its release, kernel, firmware, SDK and toolchain. Build with that sysroot and deploy dependent libraries deliberately. A generic Android tutorial, mobile Adreno sample or SDK for another Snapdragon is not proof of support on this Linux EVK. Begin with the vendor sample for the exact supported BSP and backend before integrating a large perception stack.</p><h3>Create an identity record that fails closed</h3><p>The companion manifest requires a nonempty board, SoC, module/carrier revision, BSP, runtime and model identity. Missing values produce an explicit stop reason; they are not filled with guesses. A schema-valid record is only evidence that fields exist. Verify values against actual labels, boot logs, package versions and the documentation matrix. Preserve a known-good image and serial/recovery procedure before optional device updates.</p>",
    "deep": "<h3>Analogy: engine, chassis and service manual</h3><p>The SoC is the engine, the SoM adds memory/power components, and the carrier exposes connections. The BSP is the matching service manual plus operating software. An engine feature does not imply the chassis exposes it. Unlike the analogy, firmware and ABI compatibility can prevent an apparently matching program from running.</p><h3>Resolve the naming precisely</h3><p>The IQ-9075 EVK documentation identifies an IQ-9075M module on a mainboard with expansion mezzanines. The public IQ9 family includes variant-dependent capabilities; do not replace a physical part marking with a family marketing maximum. Record SoC part suffix, module revision, carrier revision, memory/storage configuration and BSP release from labels and software. The requested name Dragonchip is clarified here as Dragonwing; this does not establish the revision of any board the learner owns.</p><h3>Map the compute roles</h3><p>Kryo CPU cores run orchestration, Linux and general code. Adreno is the GPU; Hexagon tensor processing serves supported AI execution paths, with DSP roles elsewhere in the platform. ISP/camera and video blocks handle specialized image/media work. The platform also has a real-time subsystem whose firmware, ownership and available interfaces depend on the BSP. Do not assume it is simply another Linux application core or that every advertised engine is exposed through the same API.</p><h3>Understand shared memory and interface limits</h3><p>The published EVK overview describes LPDDR5, UFS storage, PCIe expansion and camera/low-speed interfaces. A maximum concurrent-camera claim does not certify a particular sensor, cable, deserializer, mode or combined bandwidth. Check pinmux, power rails, lane mapping and populated mezzanines. Large shared memory can still suffer competing CPU/GPU/AI/video traffic. CPU pointers are not automatically device addresses; allocation/import/synchronization rules are runtime-specific.</p><h3>Keep the BSP and application SDK matched</h3><p>Qualcomm Linux and Ubuntu device documentation describe distinct supported distributions and workflows. Record which one actually boots, its release, kernel, firmware, SDK and toolchain. Build with that sysroot and deploy dependent libraries deliberately. A generic Android tutorial, mobile Adreno sample or SDK for another Snapdragon is not proof of support on this Linux EVK. Begin with the vendor sample for the exact supported BSP and backend before integrating a large perception stack.</p><h3>Create an identity record that fails closed</h3><p>The companion manifest requires a nonempty board, SoC, module/carrier revision, BSP, runtime and model identity. Missing values produce an explicit stop reason; they are not filled with guesses. A schema-valid record is only evidence that fields exist. Verify values against actual labels, boot logs, package versions and the documentation matrix. Preserve a known-good image and serial/recovery procedure before optional device updates.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>The manifest says IQ-9075 but omits carrier revision and BSP release. Can a successful host compilation justify deployment?</p><details><summary>Worked answer</summary><p>No. A host compiler establishes a host source/build property. Carrier-dependent wiring and BSP/runtime compatibility are still unknown. Fill and verify the actual identity record before selecting the board workflow; never substitute a convenient sibling board.</p></details>",
    "prerequisites": [
      "orin-platform-contract"
    ],
    "cards": [
      [
        "SoC feature versus board feature?",
        "A SoC capability still needs carrier routing, peripherals, firmware and supported software."
      ],
      [
        "Does a filled manifest prove compatibility?",
        "No. Its values must be verified against the actual hardware and supported version matrix."
      ],
      [
        "Is the real-time subsystem a normal Linux process?",
        "Do not assume that; firmware ownership and supported interfaces are BSP-specific."
      ],
      [
        "The manifest says IQ-9075 but omits carrier revision and BSP release. Can a successful host compilation justify deployment?",
        "No. A host compiler establishes a host source/build property. Carrier-dependent wiring and BSP/runtime compatibility are still unknown. Fill and verify the actual identity record before selecting the board workflow; never substitute a convenient sibling board."
      ]
    ],
    "quiz": {
      "q": "A SoC supports an interface. What else establishes its usability?",
      "options": [
        "Its marketing name alone",
        "Carrier routing, peripherals and supported BSP/firmware",
        "A host compiler accepting the source"
      ],
      "answer": 1,
      "why": "Silicon capability is only one layer of the contract."
    },
    "sources": [
      [
        "IQ-9075 EVK device overview",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "Official EVK identification",
        "https://www.qualcomm.com/developer/hardware/qualcomm-iq-9075-evaluation-kit-evk"
      ],
      [
        "Qualcomm Linux documentation",
        "https://dragonwingdocs.qualcomm.com/Linux"
      ]
    ],
    "scenarios": [
      {
        "id": "iq9075-identity-and-engines-trace",
        "title": "Follow the checked calculation",
        "file": "iq9075_identity_and_engines.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Identity{std::string soc,carrier,bsp,runtime;};\nbool complete(const Identity& x){return !x.soc.empty()&&!x.carrier.empty()&&!x.bsp.empty()&&!x.runtime.empty();}\nint main(){Identity x{\"IQ-9075\",\"\",\"\",\"\"};std::cout<<\"ready=\"<<complete(x)<<'\\n';\n x.carrier=\"observed-revision\";x.bsp=\"recorded-release\";x.runtime=\"matched-runtime\";\n std::cout<<\"fields complete=\"<<complete(x)<<\" (values still require evidence)\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "ready=0\nfields complete=1 (values still require evidence)\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "The public product is Qualcomm Dragonwing IQ-9075 Evaluation Kit. Match the physical SoM and carrier revision to its BSP documentation. Platform capability, exposed board wiring and SDK support are three separate filters."
          },
          {
            "label": "Change",
            "detail": "The manifest says IQ-9075 but omits carrier revision and BSP release. Can a successful host compilation justify deployment?"
          },
          {
            "label": "Reason",
            "detail": "No. A host compiler establishes a host source/build property. Carrier-dependent wiring and BSP/runtime compatibility are still unknown. Fill and verify the actual identity record before selecting the board workflow; never substitute a convenient sibling board."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "The public product is Qualcomm Dragonwing IQ-9075 Evaluation Kit. Match the physical SoM and carrier revision to its BSP documentation. Platform capability, exposed board wiring and SDK support are three separate filters."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "The manifest says IQ-9075 but omits carrier revision and BSP release. Can a successful host compilation justify deployment?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "No. A host compiler establishes a host source/build property. Carrier-dependent wiring and BSP/runtime compatibility are still unknown. Fill and verify the actual identity record before selecting the board workflow; never substitute a convenient sibling board."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "qualcomm-inference-contract",
    "number": "4",
    "path": 5,
    "subject": "boards",
    "topic": "BOARD-04",
    "title": "Deploy a tensor contract, not just a model file.",
    "subtitle": "QAIRT/QNN backends, quantization, partition cost and camera integration.",
    "time": "30 min",
    "tag": "Embedded platforms",
    "keywords": "BOARD-04 qualcomm-inference-contract Deploy a tensor contract, not just a model file. QAIRT/QNN backends, quantization, partition cost and camera integration.",
    "file": "qualcomm_inference_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint quantize(double x,double scale,int zero){if(!(scale>0)||!std::isfinite(x))return -1;\n return static_cast<int>(std::clamp(std::round(x/scale)+zero,0.0,255.0));}\nint main(){for(double x:{0.23,20.0}){int q=quantize(x,.1,128);std::cout<<std::fixed<<std::setprecision(2)<<x<<\" -> \"<<q<<\" -> \"<<.1*(q-128)<<'\\n';}\n std::cout<<\"CPU 8 ms, partition \"<<4+2*3<<\" ms\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Pin the supported SDK/backend and compare identical preprocessing and tensors through reference, conversion and target execution. Measure partition boundaries and transfers. A model loading successfully is not evidence of correct predictions or useful latency.</p>",
    "understand": "<h3>Analogy: translation with a dictionary</h3><p>A converter translates a graph into operations a backend understands. Tensor names, shapes, layouts and quantization parameters are the dictionary. A valid sentence in the target language can still mean the wrong thing if the dictionary is wrong. Numeric behavior and device scheduling go beyond this analogy.</p><h3>SDK, backend and firmware form one contract</h3><p>Qualcomm AI Runtime documentation uses QAIRT/QNN terminology for supported deployment tools and interfaces. Availability of CPU, GPU or Hexagon-related backends varies by target, release and graph. Check the IQ-9075 support matrix and matching firmware/libraries. Cross-build samples with the provided SDK/sysroot; preserve architecture and dynamic-loader details. Use the installed SDK help and example commands for conversion/context generation/execution instead of borrowing CLI switches from an unrelated release.</p><h3>Record the complete model interface</h3><p>Write input name, batch/dimensions, layout, dtype, color order, scale/mean, crop/letterbox policy and outputs. Dynamic dimensions need supported shape constraints. First compare a deterministic saved input through the original framework and converted representation; then compare on the target. Keep ONNX opset, converter version, graph hash, backend options and generated-artifact hash. A context binary is not assumed portable across chips or SDK versions.</p><h3>Quantization is a numeric mapping</h3><p>For an illustrative unsigned affine tensor, q = clamp(round(x/scale) + zero_point, 0, 255), and reconstruction is scale × (q − zero_point). Scale must be positive. Per-channel weights need separate scales and the correct axis. Representative calibration samples should match deployment, not only clean training images. Rounding and signedness in a real backend follow that runtime’s specification; the portable example explicitly uses C++ round and is not a QNN implementation. Measure clipping, layer discrepancies and final task accuracy.</p><h3>Fallback can cost more than arithmetic</h3><p>An unsupported operator may require a supported rewrite, custom implementation or permitted partition fallback; do not assume automatic fallback exists. A hypothetical accelerator path with 4 ms compute and two 3 ms crossings costs 10 ms, losing to an 8 ms CPU reference. Crossing cost includes scheduling, conversion and copying when required. Prefer comparing a complete supported subgraph over optimizing one layer. Record backend assignments and boundary tensor sizes from actual tool reports.</p><h3>Integrate and diagnose one boundary at a time</h3><p>Start with a saved tensor, then a saved image, then one camera, then multiple streams. On the target verify camera mode/encoding/pitch and the SDK-supported sharing path. Do not label a GStreamer pipeline zero-copy because it includes a vendor plugin. Capture inference timing separately from preprocessing and result age. If loading fails, inspect backend/firmware/library compatibility; if outputs drift, inspect tensor contracts; if only steady-state performance falls, inspect queues, power and thermal behavior. Companion commands remain release-specific instructions, not claims of a local board run.</p>",
    "deep": "<h3>Analogy: translation with a dictionary</h3><p>A converter translates a graph into operations a backend understands. Tensor names, shapes, layouts and quantization parameters are the dictionary. A valid sentence in the target language can still mean the wrong thing if the dictionary is wrong. Numeric behavior and device scheduling go beyond this analogy.</p><h3>SDK, backend and firmware form one contract</h3><p>Qualcomm AI Runtime documentation uses QAIRT/QNN terminology for supported deployment tools and interfaces. Availability of CPU, GPU or Hexagon-related backends varies by target, release and graph. Check the IQ-9075 support matrix and matching firmware/libraries. Cross-build samples with the provided SDK/sysroot; preserve architecture and dynamic-loader details. Use the installed SDK help and example commands for conversion/context generation/execution instead of borrowing CLI switches from an unrelated release.</p><h3>Record the complete model interface</h3><p>Write input name, batch/dimensions, layout, dtype, color order, scale/mean, crop/letterbox policy and outputs. Dynamic dimensions need supported shape constraints. First compare a deterministic saved input through the original framework and converted representation; then compare on the target. Keep ONNX opset, converter version, graph hash, backend options and generated-artifact hash. A context binary is not assumed portable across chips or SDK versions.</p><h3>Quantization is a numeric mapping</h3><p>For an illustrative unsigned affine tensor, q = clamp(round(x/scale) + zero_point, 0, 255), and reconstruction is scale × (q − zero_point). Scale must be positive. Per-channel weights need separate scales and the correct axis. Representative calibration samples should match deployment, not only clean training images. Rounding and signedness in a real backend follow that runtime’s specification; the portable example explicitly uses C++ round and is not a QNN implementation. Measure clipping, layer discrepancies and final task accuracy.</p><h3>Fallback can cost more than arithmetic</h3><p>An unsupported operator may require a supported rewrite, custom implementation or permitted partition fallback; do not assume automatic fallback exists. A hypothetical accelerator path with 4 ms compute and two 3 ms crossings costs 10 ms, losing to an 8 ms CPU reference. Crossing cost includes scheduling, conversion and copying when required. Prefer comparing a complete supported subgraph over optimizing one layer. Record backend assignments and boundary tensor sizes from actual tool reports.</p><h3>Integrate and diagnose one boundary at a time</h3><p>Start with a saved tensor, then a saved image, then one camera, then multiple streams. On the target verify camera mode/encoding/pitch and the SDK-supported sharing path. Do not label a GStreamer pipeline zero-copy because it includes a vendor plugin. Capture inference timing separately from preprocessing and result age. If loading fails, inspect backend/firmware/library compatibility; if outputs drift, inspect tensor contracts; if only steady-state performance falls, inspect queues, power and thermal behavior. Companion commands remain release-specific instructions, not claims of a local board run.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>With scale 0.1 and zero point 128, quantize x=0.23 and x=20. What does clipping hide?</p><details><summary>Worked answer</summary><p>Using the stated rounding rule, 0.23 maps to 130 and reconstructs as 0.2. Twenty maps beyond 255, clips to 255 and reconstructs as 12.7. The large saturation error is hidden if only valid byte ranges are checked. Inspect calibration range and downstream accuracy.</p></details>",
    "prerequisites": [
      "iq9075-identity-and-engines"
    ],
    "cards": [
      [
        "Why can offloading lose?",
        "Partition crossings and conversion can exceed the compute savings."
      ],
      [
        "Does model load equal correctness?",
        "No. Compare tensors and task-level accuracy with the same preprocessing."
      ],
      [
        "What must accompany a quantized tensor?",
        "Dtype, scale/zero-point, axis if per-channel, layout and the runtime’s rounding/saturation rules."
      ],
      [
        "With scale 0.1 and zero point 128, quantize x=0.23 and x=20. What does clipping hide?",
        "Using the stated rounding rule, 0.23 maps to 130 and reconstructs as 0.2. Twenty maps beyond 255, clips to 255 and reconstructs as 12.7. The large saturation error is hidden if only valid byte ranges are checked. Inspect calibration range and downstream accuracy."
      ]
    ],
    "quiz": {
      "q": "An offload takes 4 ms compute plus two 3 ms crossings; CPU takes 8 ms. Which wins?",
      "options": [
        "Offload because its kernel is faster",
        "CPU at 8 ms versus 10 ms",
        "Both must be equal"
      ],
      "answer": 1,
      "why": "Compare the complete partition path, not its compute-only duration."
    },
    "sources": [
      [
        "IQ-9075 target and BSP entry point",
        "https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview"
      ],
      [
        "QAIRT Linux setup and versioned SDK docs",
        "https://docs.qualcomm.com/bundle/publicresource/topics/80-63442-10/linux_setup.html"
      ],
      [
        "Qualcomm developer documentation index",
        "https://dragonwingdocs.qualcomm.com/llms.txt"
      ]
    ],
    "scenarios": [
      {
        "id": "qualcomm-inference-contract-trace",
        "title": "Follow the checked calculation",
        "file": "qualcomm_inference_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint quantize(double x,double scale,int zero){if(!(scale>0)||!std::isfinite(x))return -1;\n return static_cast<int>(std::clamp(std::round(x/scale)+zero,0.0,255.0));}\nint main(){for(double x:{0.23,20.0}){int q=quantize(x,.1,128);std::cout<<std::fixed<<std::setprecision(2)<<x<<\" -> \"<<q<<\" -> \"<<.1*(q-128)<<'\\n';}\n std::cout<<\"CPU 8 ms, partition \"<<4+2*3<<\" ms\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "0.23 -> 130 -> 0.20\n20.00 -> 255 -> 12.70\nCPU 8 ms, partition 10 ms\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Pin the supported SDK/backend and compare identical preprocessing and tensors through reference, conversion and target execution. Measure partition boundaries and transfers. A model loading successfully is not evidence of correct predictions or useful latency."
          },
          {
            "label": "Change",
            "detail": "With scale 0.1 and zero point 128, quantize x=0.23 and x=20. What does clipping hide?"
          },
          {
            "label": "Reason",
            "detail": "Using the stated rounding rule, 0.23 maps to 130 and reconstructs as 0.2. Twenty maps beyond 255, clips to 255 and reconstructs as 12.7. The large saturation error is hidden if only valid byte ranges are checked. Inspect calibration range and downstream accuracy."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Pin the supported SDK/backend and compare identical preprocessing and tensors through reference, conversion and target execution. Measure partition boundaries and transfers. A model loading successfully is not evidence of correct predictions or useful latency."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "With scale 0.1 and zero point 128, quantize x=0.23 and x=20. What does clipping hide?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Using the stated rounding rule, 0.23 maps to 130 and reconstructs as 0.2. Twenty maps beyond 255, clips to 255 and reconstructs as 12.7. The large saturation error is hidden if only valid byte ranges are checked. Inspect calibration range and downstream accuracy."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "v4h-hardware-responsibilities",
    "number": "5",
    "path": 5,
    "subject": "boards",
    "topic": "BOARD-05",
    "title": "Separate perception compute from safety responsibilities.",
    "subtitle": "R-Car V4H, White Hawk, A76, lockstep R52, ISP, IMR and memory.",
    "time": "30 min",
    "tag": "Embedded platforms",
    "keywords": "BOARD-05 v4h-hardware-responsibilities Separate perception compute from safety responsibilities. R-Car V4H, White Hawk, A76, lockstep R52, ISP, IMR and memory.",
    "file": "v4h_hardware_responsibilities.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::uint64_t bytes=1280ULL*720*3;\n std::cout<<\"RGB frame \"<<bytes<<\" bytes\\n\"<<\"intermediate roundtrip \"<<2*bytes<<\" bytes/frame\\n\";\n std::cout<<std::fixed<<std::setprecision(3)<<\"extra traffic \"<<2*bytes*30/1e6<<\" MB/s\\n\";\n for(const auto& role:{\"A76: application\",\"R52 lockstep: qualified real-time role\",\"ISP: image formation\",\"IMR: geometry\",\"CNN engine: supported inference\"})std::cout<<role<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>R-Car V4H combines application CPU, real-time/safety-related processing and specialized vision/AI blocks. Lockstep detects certain execution disagreements; it is not extra independent throughput or complete vehicle safety assurance.</p>",
    "understand": "<h3>Analogy: workers and a cross-checking supervisor</h3><p>Application workers process complex perception while a paired supervisor checks agreement on critical work. A specialist lens station performs geometric transforms. Hardware lockstep has precise fault coverage and diagnostic assumptions; it is not an all-knowing supervisor and cannot detect every common-cause or software error.</p><h3>Know the architectural roles</h3><p>The V4H product page describes four Cortex-A76 application cores and three lockstep Cortex-R52 cores, together with GPU, deep-learning and vision acceleration. Interpret lockstep according to the vendor architecture, not as six independently schedulable application cores. Linux workloads, real-time firmware and accelerator execution have different toolchains, privilege and timing environments. The advertised AI peak is a capability bound; supported operators, memory traffic and concurrent use determine realized performance.</p><h3>Camera and geometry are not the neural network</h3><p>ISP handles image formation operations. IMR performs image rendering/geometric transformation useful for distortion correction or view remapping. Neural inference uses the supported accelerator/runtime path. A calibrated camera model and correct map coordinates are still needed; an IMR does not discover calibration automatically. A surround-view visualization is not itself a metric bird’s-eye perception representation. Keep lens model, extrinsics, pixel format and output coordinate system explicit.</p><h3>Distinguish the reference board from the chip</h3><p>The White Hawk board set is identified by Renesas part RTP8A779G0ASKB0FS0SA000. Core and carrier configuration, LPDDR5, power management, camera connectors and optional peripherals determine the usable system. Check the actual board revision, populated connectors and BSP support before wiring sensors. CSI input count is not interchangeable with simultaneously supported camera count. A deserializer can multiplex virtual channels only when routing, bandwidth and driver support agree.</p><h3>Data movement can dominate specialized engines</h3><p>A 1280 by 720 RGB8 frame contains 2,764,800 active bytes. Writing one intermediate then reading it adds 5,529,600 bytes of DRAM traffic per frame, before alignment and other clients. At 30 fps that is 165.888 MB/s. A supported fused operation or on-chip reuse can reduce traffic, but SRAM capacity and scheduling restrict reuse. Do not sum isolated engine throughput and call it system throughput. Track allocation lifetime, DMA completion and interference between consumers.</p><h3>Make responsibility and recovery explicit</h3><p>Keep perception availability, safety monitoring and actuator authority separate in the system design. Document watchdog owners, startup readiness, degraded behavior, communication timeouts and reset/recovery boundaries. A component described with ASIL capabilities does not certify the application or the complete vehicle. The lesson’s assignment diagram is a design exercise: only the vendor safety documentation and a project-specific safety process establish permissible use. No real-time guarantee follows from the portable CPU model.</p>",
    "deep": "<h3>Analogy: workers and a cross-checking supervisor</h3><p>Application workers process complex perception while a paired supervisor checks agreement on critical work. A specialist lens station performs geometric transforms. Hardware lockstep has precise fault coverage and diagnostic assumptions; it is not an all-knowing supervisor and cannot detect every common-cause or software error.</p><h3>Know the architectural roles</h3><p>The V4H product page describes four Cortex-A76 application cores and three lockstep Cortex-R52 cores, together with GPU, deep-learning and vision acceleration. Interpret lockstep according to the vendor architecture, not as six independently schedulable application cores. Linux workloads, real-time firmware and accelerator execution have different toolchains, privilege and timing environments. The advertised AI peak is a capability bound; supported operators, memory traffic and concurrent use determine realized performance.</p><h3>Camera and geometry are not the neural network</h3><p>ISP handles image formation operations. IMR performs image rendering/geometric transformation useful for distortion correction or view remapping. Neural inference uses the supported accelerator/runtime path. A calibrated camera model and correct map coordinates are still needed; an IMR does not discover calibration automatically. A surround-view visualization is not itself a metric bird’s-eye perception representation. Keep lens model, extrinsics, pixel format and output coordinate system explicit.</p><h3>Distinguish the reference board from the chip</h3><p>The White Hawk board set is identified by Renesas part RTP8A779G0ASKB0FS0SA000. Core and carrier configuration, LPDDR5, power management, camera connectors and optional peripherals determine the usable system. Check the actual board revision, populated connectors and BSP support before wiring sensors. CSI input count is not interchangeable with simultaneously supported camera count. A deserializer can multiplex virtual channels only when routing, bandwidth and driver support agree.</p><h3>Data movement can dominate specialized engines</h3><p>A 1280 by 720 RGB8 frame contains 2,764,800 active bytes. Writing one intermediate then reading it adds 5,529,600 bytes of DRAM traffic per frame, before alignment and other clients. At 30 fps that is 165.888 MB/s. A supported fused operation or on-chip reuse can reduce traffic, but SRAM capacity and scheduling restrict reuse. Do not sum isolated engine throughput and call it system throughput. Track allocation lifetime, DMA completion and interference between consumers.</p><h3>Make responsibility and recovery explicit</h3><p>Keep perception availability, safety monitoring and actuator authority separate in the system design. Document watchdog owners, startup readiness, degraded behavior, communication timeouts and reset/recovery boundaries. A component described with ASIL capabilities does not certify the application or the complete vehicle. The lesson’s assignment diagram is a design exercise: only the vendor safety documentation and a project-specific safety process establish permissible use. No real-time guarantee follows from the portable CPU model.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>A pipeline writes and rereads a 1280×720 RGB8 intermediate at 30 fps. How much additional active-pixel traffic is introduced, and does lockstep double application throughput?</p><details><summary>Worked answer</summary><p>One write plus one read is 5,529,600 bytes/frame or 165.888 MB/s. Lockstep is a redundant execution/checking arrangement, not an automatic doubling of independent work. Both conclusions are distinct from measured target bandwidth and safety evidence.</p></details>",
    "prerequisites": [
      "orin-platform-contract"
    ],
    "cards": [
      [
        "ISP versus IMR versus inference?",
        "Image formation, geometric remapping and learned prediction are different stages with different contracts."
      ],
      [
        "Does lockstep make software correct?",
        "No. Identical software mistakes and faults outside the diagnostic coverage can remain."
      ],
      [
        "Why inspect the board part number?",
        "Silicon capability does not establish carrier routing, peripherals or BSP compatibility."
      ],
      [
        "A pipeline writes and rereads a 1280×720 RGB8 intermediate at 30 fps. How much additional active-pixel traffic is introduced, and does lockstep double application throughput?",
        "One write plus one read is 5,529,600 bytes/frame or 165.888 MB/s. Lockstep is a redundant execution/checking arrangement, not an automatic doubling of independent work. Both conclusions are distinct from measured target bandwidth and safety evidence."
      ]
    ],
    "quiz": {
      "q": "A lockstep arrangement primarily provides what?",
      "options": [
        "Additional independent task throughput",
        "Automatic application certification",
        "Redundant execution with defined diagnostic coverage"
      ],
      "answer": 2,
      "why": "Lockstep is a diagnostic architecture, not an application correctness proof."
    },
    "sources": [
      [
        "R-Car V4H architecture",
        "https://www.renesas.com/en/products/r-car-v4h"
      ],
      [
        "White Hawk board identity",
        "https://www.renesas.com/en/design-resources/boards-kits/rtp8a779g0askb0fs0sa000"
      ],
      [
        "RoX SDK components and licensing",
        "https://www.renesas.com/en/software-tool/rox-software-development-kit"
      ]
    ],
    "scenarios": [
      {
        "id": "v4h-hardware-responsibilities-trace",
        "title": "Follow the checked calculation",
        "file": "v4h_hardware_responsibilities.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::uint64_t bytes=1280ULL*720*3;\n std::cout<<\"RGB frame \"<<bytes<<\" bytes\\n\"<<\"intermediate roundtrip \"<<2*bytes<<\" bytes/frame\\n\";\n std::cout<<std::fixed<<std::setprecision(3)<<\"extra traffic \"<<2*bytes*30/1e6<<\" MB/s\\n\";\n for(const auto& role:{\"A76: application\",\"R52 lockstep: qualified real-time role\",\"ISP: image formation\",\"IMR: geometry\",\"CNN engine: supported inference\"})std::cout<<role<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "RGB frame 2764800 bytes\nintermediate roundtrip 5529600 bytes/frame\nextra traffic 165.888 MB/s\nA76: application\nR52 lockstep: qualified real-time role\nISP: image formation\nIMR: geometry\nCNN engine: supported inference\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "R-Car V4H combines application CPU, real-time/safety-related processing and specialized vision/AI blocks. Lockstep detects certain execution disagreements; it is not extra independent throughput or complete vehicle safety assurance."
          },
          {
            "label": "Change",
            "detail": "A pipeline writes and rereads a 1280×720 RGB8 intermediate at 30 fps. How much additional active-pixel traffic is introduced, and does lockstep double application throughput?"
          },
          {
            "label": "Reason",
            "detail": "One write plus one read is 5,529,600 bytes/frame or 165.888 MB/s. Lockstep is a redundant execution/checking arrangement, not an automatic doubling of independent work. Both conclusions are distinct from measured target bandwidth and safety evidence."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "R-Car V4H combines application CPU, real-time/safety-related processing and specialized vision/AI blocks. Lockstep detects certain execution disagreements; it is not extra independent throughput or complete vehicle safety assurance."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A pipeline writes and rereads a 1280×720 RGB8 intermediate at 30 fps. How much additional active-pixel traffic is introduced, and does lockstep double application throughput?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "One write plus one read is 5,529,600 bytes/frame or 165.888 MB/s. Lockstep is a redundant execution/checking arrangement, not an automatic doubling of independent work. Both conclusions are distinct from measured target bandwidth and safety evidence."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "v4h-graph-to-target",
    "number": "6",
    "path": 5,
    "subject": "boards",
    "topic": "BOARD-06",
    "title": "Treat compilation as a graph-to-hardware mapping.",
    "subtitle": "HyCo, model conversion, SRAM tiling, accuracy and deployment recovery.",
    "time": "30 min",
    "tag": "Embedded platforms",
    "keywords": "BOARD-06 v4h-graph-to-target Treat compilation as a graph-to-hardware mapping. HyCo, model conversion, SRAM tiling, accuracy and deployment recovery.",
    "file": "v4h_graph_to_target.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::uint64_t footprint(int h,int w,int ci,int co){return std::uint64_t(h+2)*(w+2)*ci+std::uint64_t(h)*w*co+9ULL*ci*co;}\nint main(){for(int tile:{16,14}){auto bytes=footprint(tile,tile,16,32);\n std::cout<<tile<<\"x\"<<tile<<\": \"<<bytes<<\" bytes, fits simplified 16KiB=\"<<(bytes<=16384)<<'\\n';}}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use the supported V4H compiler/runtime/BSP combination. Renesas identifies HyCo as the successor to its discontinued R-Car DNN Compiler page. Preserve the model contract, inspect partitioning and memory, and verify output quality before latency.</p>",
    "understand": "<h3>Analogy: schedule a small workshop</h3><p>The graph is a job dependency plan, kernels are machines, SRAM is a small nearby workbench and DRAM is the warehouse. Tiling changes how much material fits on the bench. The analogy omits tensor semantics, quantization, compiler legality and the detailed device instruction set.</p><h3>Use the correct generation of tools</h3><p>Renesas’s current R-Car DNN Compiler page is marked discontinued and directs users to Hybrid Compiler, HyCo. HyCo describes a TVM-based common frontend with device-specific backend integration and lists V4H. Do not treat an old DNN compiler command line as a current universal interface. Confirm the board/BSP, runtime, compiler and licenses through the release-specific documentation. Public product information is not the complete SDK manual; some downloads and components require access or licensing.</p><h3>Frontend transformations must preserve the contract</h3><p>Import the supported graph format/opset and concrete shape constraints. Folding constants, eliminating redundant operations and fusing patterns can reduce work. Layout transforms can improve a backend while adding boundary conversions. Quantization changes numerical representation, so preserve calibration provenance and compare layer outputs where tools allow it. An unsupported operator must be addressed explicitly through a supported rewrite, implementation or partition plan; successful import alone does not establish full acceleration.</p><h3>Tile capacity is not a performance prediction</h3><p>For an illustrative 3×3 convolution output tile H×W with stride one and no dilation, input halo dimensions are (H+2)×(W+2). Input storage is (H+2)(W+2)Cin times element bytes; output storage is HW Cout times output bytes; weights add 9 Cin Cout times weight bytes. Actual compiler memory includes alignment, accumulators, scratch, double buffering and live tensors. The live panel calculates a deliberately limited three-buffer footprint. Fitting this estimate is necessary only for that simplified model, not proof that HyCo will use SRAM as proposed.</p><h3>Validate in stages, retain evidence</h3><p>Compare framework output, converted graph output when available and target output on saved tensors. Use absolute-plus-relative numeric tolerances where appropriate and task metrics such as detection accuracy across representative cases. Match resize/normalization and box decoding exactly. Preserve graph/artifact hashes, backend/compiler reports, runtime/BSP, calibration set and test inputs. Measure preprocessing, inference, postprocessing and frame age separately; report steady-state thermal conditions and memory pressure.</p><h3>Deploy with a bounded failure path</h3><p>Package only permitted runtime artifacts and dependencies. Verify the target image compatibility before starting the application, and retain a known-good application/configuration rollback. A model failure must produce a clear readiness/error state, not stale detections disguised as fresh output. Camera timeout, invalid tensor shape, engine load failure and accelerator reset need explicit handling. The companion supplies manifests and portable checks; it does not redistribute proprietary tools or claim that a V4H graph was compiled or executed here.</p>",
    "deep": "<h3>Analogy: schedule a small workshop</h3><p>The graph is a job dependency plan, kernels are machines, SRAM is a small nearby workbench and DRAM is the warehouse. Tiling changes how much material fits on the bench. The analogy omits tensor semantics, quantization, compiler legality and the detailed device instruction set.</p><h3>Use the correct generation of tools</h3><p>Renesas’s current R-Car DNN Compiler page is marked discontinued and directs users to Hybrid Compiler, HyCo. HyCo describes a TVM-based common frontend with device-specific backend integration and lists V4H. Do not treat an old DNN compiler command line as a current universal interface. Confirm the board/BSP, runtime, compiler and licenses through the release-specific documentation. Public product information is not the complete SDK manual; some downloads and components require access or licensing.</p><h3>Frontend transformations must preserve the contract</h3><p>Import the supported graph format/opset and concrete shape constraints. Folding constants, eliminating redundant operations and fusing patterns can reduce work. Layout transforms can improve a backend while adding boundary conversions. Quantization changes numerical representation, so preserve calibration provenance and compare layer outputs where tools allow it. An unsupported operator must be addressed explicitly through a supported rewrite, implementation or partition plan; successful import alone does not establish full acceleration.</p><h3>Tile capacity is not a performance prediction</h3><p>For an illustrative 3×3 convolution output tile H×W with stride one and no dilation, input halo dimensions are (H+2)×(W+2). Input storage is (H+2)(W+2)Cin times element bytes; output storage is HW Cout times output bytes; weights add 9 Cin Cout times weight bytes. Actual compiler memory includes alignment, accumulators, scratch, double buffering and live tensors. The live panel calculates a deliberately limited three-buffer footprint. Fitting this estimate is necessary only for that simplified model, not proof that HyCo will use SRAM as proposed.</p><h3>Validate in stages, retain evidence</h3><p>Compare framework output, converted graph output when available and target output on saved tensors. Use absolute-plus-relative numeric tolerances where appropriate and task metrics such as detection accuracy across representative cases. Match resize/normalization and box decoding exactly. Preserve graph/artifact hashes, backend/compiler reports, runtime/BSP, calibration set and test inputs. Measure preprocessing, inference, postprocessing and frame age separately; report steady-state thermal conditions and memory pressure.</p><h3>Deploy with a bounded failure path</h3><p>Package only permitted runtime artifacts and dependencies. Verify the target image compatibility before starting the application, and retain a known-good application/configuration rollback. A model failure must produce a clear readiness/error state, not stale detections disguised as fresh output. Camera timeout, invalid tensor shape, engine load failure and accelerator reset need explicit handling. The companion supplies manifests and portable checks; it does not redistribute proprietary tools or claim that a V4H graph was compiled or executed here.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>For H=W=16, Cin=16, Cout=32 and one-byte input/weight/output, estimate input+output+weight bytes. Is a 16 KiB budget enough?</p><details><summary>Worked answer</summary><p>Input: 18×18×16=5,184 bytes. Output: 16×16×32=8,192. Weights: 9×16×32=4,608. Total: 17,984 bytes, exceeding 16,384 by 1,600. A 14×14 tile gives 14,976 bytes for this limited model; accumulator/scratch/alignment overhead can still make it invalid.</p></details>",
    "prerequisites": [
      "v4h-hardware-responsibilities"
    ],
    "cards": [
      [
        "Which compiler name should new V4H work check?",
        "HyCo and its exact supported BSP/runtime matrix; the older DNN Compiler page is discontinued."
      ],
      [
        "Does a tile fitting our estimate prove hardware feasibility?",
        "No. Actual scratch, alignment, live tensors and compiler/backend constraints still apply."
      ],
      [
        "What comes before performance claims?",
        "Matching preprocessing, reference/target outputs and task-level accuracy under recorded versions."
      ],
      [
        "For H=W=16, Cin=16, Cout=32 and one-byte input/weight/output, estimate input+output+weight bytes. Is a 16 KiB budget enough?",
        "Input: 18×18×16=5,184 bytes. Output: 16×16×32=8,192. Weights: 9×16×32=4,608. Total: 17,984 bytes, exceeding 16,384 by 1,600. A 14×14 tile gives 14,976 bytes for this limited model; accumulator/scratch/alignment overhead can still make it invalid."
      ]
    ],
    "quiz": {
      "q": "A simplified tile estimate is 17,984 bytes with a 16 KiB budget. What follows?",
      "options": [
        "It exceeds the budget even before omitted overhead",
        "It fits because KiB and bytes are equivalent",
        "It proves the target is slower than CPU"
      ],
      "answer": 0,
      "why": "16 KiB is 16,384 bytes; this estimate already exceeds it."
    },
    "sources": [
      [
        "HyCo architecture and V4H target",
        "https://www.renesas.com/en/software-tool/hybrid-compiler-hyco"
      ],
      [
        "Historical DNN compiler lifecycle",
        "https://www.renesas.com/en/software-tool/r-car-dnn-compiler"
      ],
      [
        "RoX SDK and licensing",
        "https://www.renesas.com/en/software-tool/rox-software-development-kit"
      ]
    ],
    "scenarios": [
      {
        "id": "v4h-graph-to-target-trace",
        "title": "Follow the checked calculation",
        "file": "v4h_graph_to_target.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::uint64_t footprint(int h,int w,int ci,int co){return std::uint64_t(h+2)*(w+2)*ci+std::uint64_t(h)*w*co+9ULL*ci*co;}\nint main(){for(int tile:{16,14}){auto bytes=footprint(tile,tile,16,32);\n std::cout<<tile<<\"x\"<<tile<<\": \"<<bytes<<\" bytes, fits simplified 16KiB=\"<<(bytes<=16384)<<'\\n';}}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "16x16: 17984 bytes, fits simplified 16KiB=0\n14x14: 14976 bytes, fits simplified 16KiB=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Use the supported V4H compiler/runtime/BSP combination. Renesas identifies HyCo as the successor to its discontinued R-Car DNN Compiler page. Preserve the model contract, inspect partitioning and memory, and verify output quality before latency."
          },
          {
            "label": "Change",
            "detail": "For H=W=16, Cin=16, Cout=32 and one-byte input/weight/output, estimate input+output+weight bytes. Is a 16 KiB budget enough?"
          },
          {
            "label": "Reason",
            "detail": "Input: 18×18×16=5,184 bytes. Output: 16×16×32=8,192. Weights: 9×16×32=4,608. Total: 17,984 bytes, exceeding 16,384 by 1,600. A 14×14 tile gives 14,976 bytes for this limited model; accumulator/scratch/alignment overhead can still make it invalid."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Use the supported V4H compiler/runtime/BSP combination. Renesas identifies HyCo as the successor to its discontinued R-Car DNN Compiler page. Preserve the model contract, inspect partitioning and memory, and verify output quality before latency."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For H=W=16, Cin=16, Cout=32 and one-byte input/weight/output, estimate input+output+weight bytes. Is a 16 KiB budget enough?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Input: 18×18×16=5,184 bytes. Output: 16×16×32=8,192. Weights: 9×16×32=4,608. Total: 17,984 bytes, exceeding 16,384 by 1,600. A 14×14 tile gives 14,976 bytes for this limited model; accumulator/scratch/alignment overhead can still make it invalid."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ros-communication-contracts",
    "number": "7",
    "path": 5,
    "subject": "robotics",
    "topic": "ROS-01",
    "title": "Choose a topic, service or action by behavior.",
    "subtitle": "Nodes, discovery, parameters, launch and a real rclcpp companion.",
    "time": "30 min",
    "tag": "ROS · Simulation",
    "keywords": "ROS-01 ros-communication-contracts Choose a topic, service or action by behavior. Nodes, discovery, parameters, launch and a real rclcpp companion.",
    "file": "ros_communication_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::deque<int> q;int dropped=0;for(int seq=1;seq<=5;++seq){if(q.size()==3){q.pop_front();++dropped;}q.push_back(seq);}\n std::cout<<\"retained:\";for(int x:q)std::cout<<' '<<x;std::cout<<\"\\ndropped=\"<<dropped<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A node is a logical unit; a process can contain several nodes. Topics carry streams, services return bounded request responses, and actions represent longer goals with feedback and cancellation. Discovery does not guarantee compatible endpoints or useful data.</p>",
    "understand": "<h3>Analogy: radio, help desk and tracked delivery</h3><p>A topic resembles a radio broadcast, a service a help-desk question and an action a delivery with progress and cancellation. The analogy misses transport reliability, concurrent requests and cancellation races. A service may be implemented asynchronously; calling it does not make the server’s work instantaneous.</p><h3>ROS 1 context and ROS 2 structure</h3><p>ROS 1 commonly uses a master for graph discovery; data usually travels directly between endpoints. ROS 2 moves communication behind the RMW abstraction, with DDS-based implementations common in this teaching baseline. Other RMW implementations exist, so DDS is not a definition of all ROS 2. Nodes expose typed interfaces and names; namespaces/remapping organize instances. ROS_DOMAIN_ID, middleware configuration, network reachability, types and QoS can all affect discovery or matching. A visible node is not proof of camera health.</p><h3>Pick the right semantic contract</h3><p>Use topics for repeated images, IMU samples and state. Use a service for a bounded query or configuration operation when a response is expected. Use an action for navigation, calibration or another long operation needing progress and preemption/cancellation. An accepted cancel request must still be handled by the server; it does not rewind physical motion. Define terminal result/error states and idempotency for commands that may be retried. Avoid performing a long blocking operation inside a callback that must service other events.</p><h3>Parameters and launch make deployments reproducible</h3><p>Declare parameters with types and constraints, validate changes before applying them and keep dependent values consistent. Namespaces and remapping allow multiple camera instances without editing code. Launch describes processes, arguments and parameter files; starting a process does not establish application readiness. Pin package revisions and capture configuration alongside bags. DDS domain isolation helps organize discovery but is not an authorization boundary; security needs its own configured mechanism.</p><h3>Build the companion on the named baseline</h3><p>The companion contains ament_cmake/package.xml, a C++ rclcpp synthetic image publisher/subscriber and enable service, a parameterized launch file and a robot description. It targets ROS 2 Jazzy on supported Ubuntu 24.04 with the matching dependencies. Source the ROS environment, build with colcon, then source the workspace install. The 16×16 mono8 images are generated data, not physical camera captures. Run ros2 topic list/info/echo/hz and observe sequence gaps after changing publication rate. These files are supplied for that environment; portable compiler output below is a bounded queue model.</p><h3>Diagnose from graph to data</h3><p>Check environment/domain/RMW first, then endpoint names/types and offered/requested QoS, then actual message rate and timestamps. A topic can exist with no publisher currently producing useful data. A slow consumer may see old data or drops depending on history and delivery policy. The model retains only the newest three items, illustrating a deliberate freshness policy; it is not an emulation of DDS reliability or a universal queue implementation.</p>",
    "deep": "<h3>Analogy: radio, help desk and tracked delivery</h3><p>A topic resembles a radio broadcast, a service a help-desk question and an action a delivery with progress and cancellation. The analogy misses transport reliability, concurrent requests and cancellation races. A service may be implemented asynchronously; calling it does not make the server’s work instantaneous.</p><h3>ROS 1 context and ROS 2 structure</h3><p>ROS 1 commonly uses a master for graph discovery; data usually travels directly between endpoints. ROS 2 moves communication behind the RMW abstraction, with DDS-based implementations common in this teaching baseline. Other RMW implementations exist, so DDS is not a definition of all ROS 2. Nodes expose typed interfaces and names; namespaces/remapping organize instances. ROS_DOMAIN_ID, middleware configuration, network reachability, types and QoS can all affect discovery or matching. A visible node is not proof of camera health.</p><h3>Pick the right semantic contract</h3><p>Use topics for repeated images, IMU samples and state. Use a service for a bounded query or configuration operation when a response is expected. Use an action for navigation, calibration or another long operation needing progress and preemption/cancellation. An accepted cancel request must still be handled by the server; it does not rewind physical motion. Define terminal result/error states and idempotency for commands that may be retried. Avoid performing a long blocking operation inside a callback that must service other events.</p><h3>Parameters and launch make deployments reproducible</h3><p>Declare parameters with types and constraints, validate changes before applying them and keep dependent values consistent. Namespaces and remapping allow multiple camera instances without editing code. Launch describes processes, arguments and parameter files; starting a process does not establish application readiness. Pin package revisions and capture configuration alongside bags. DDS domain isolation helps organize discovery but is not an authorization boundary; security needs its own configured mechanism.</p><h3>Build the companion on the named baseline</h3><p>The companion contains ament_cmake/package.xml, a C++ rclcpp synthetic image publisher/subscriber and enable service, a parameterized launch file and a robot description. It targets ROS 2 Jazzy on supported Ubuntu 24.04 with the matching dependencies. Source the ROS environment, build with colcon, then source the workspace install. The 16×16 mono8 images are generated data, not physical camera captures. Run ros2 topic list/info/echo/hz and observe sequence gaps after changing publication rate. These files are supplied for that environment; portable compiler output below is a bounded queue model.</p><h3>Diagnose from graph to data</h3><p>Check environment/domain/RMW first, then endpoint names/types and offered/requested QoS, then actual message rate and timestamps. A topic can exist with no publisher currently producing useful data. A slow consumer may see old data or drops depending on history and delivery policy. The model retains only the newest three items, illustrating a deliberate freshness policy; it is not an emulation of DDS reliability or a universal queue implementation.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>Publish sequence numbers 1 through 5 into a queue of depth 3. Which remain? Would increasing depth fix an overloaded perception node?</p><details><summary>Worked answer</summary><p>The model retains 3, 4 and 5 and reports two drops. Increasing depth can absorb a short burst but increases backlog age under sustained overload. Reduce work/rate, improve scheduling or choose a documented drop policy; reliable delivery alone cannot make the consumer faster.</p></details>",
    "prerequisites": [
      "process-memory-and-open-files"
    ],
    "cards": [
      [
        "Node versus process?",
        "A node is a logical ROS entity; multiple nodes may share a process."
      ],
      [
        "Service versus action?",
        "Bounded request/response versus a long goal with feedback, cancellation and result semantics."
      ],
      [
        "Discovery versus delivery?",
        "Discovering an endpoint does not prove matching QoS, production rate or usable data."
      ],
      [
        "Publish sequence numbers 1 through 5 into a queue of depth 3. Which remain? Would increasing depth fix an overloaded perception node?",
        "The model retains 3, 4 and 5 and reports two drops. Increasing depth can absorb a short burst but increases backlog age under sustained overload. Reduce work/rate, improve scheduling or choose a documented drop policy; reliable delivery alone cannot make the consumer faster."
      ]
    ],
    "quiz": {
      "q": "A long navigation operation needs progress and cancellation. Which interface fits?",
      "options": [
        "An action",
        "A parameter read only",
        "An unbounded blocking service by default"
      ],
      "answer": 0,
      "why": "Actions explicitly model goals, feedback, cancellation and terminal results."
    },
    "sources": [
      [
        "ROS 2 Jazzy concepts",
        "https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts.rst"
      ],
      [
        "ROS 2 source examples",
        "https://github.com/ros2/examples/tree/jazzy/rclcpp"
      ],
      [
        "ROS middleware abstraction",
        "https://github.com/ros2/rmw"
      ]
    ],
    "scenarios": [
      {
        "id": "ros-communication-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "ros_communication_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::deque<int> q;int dropped=0;for(int seq=1;seq<=5;++seq){if(q.size()==3){q.pop_front();++dropped;}q.push_back(seq);}\n std::cout<<\"retained:\";for(int x:q)std::cout<<' '<<x;std::cout<<\"\\ndropped=\"<<dropped<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "retained: 3 4 5\ndropped=2\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A node is a logical unit; a process can contain several nodes. Topics carry streams, services return bounded request responses, and actions represent longer goals with feedback and cancellation. Discovery does not guarantee compatible endpoints or useful data."
          },
          {
            "label": "Change",
            "detail": "Publish sequence numbers 1 through 5 into a queue of depth 3. Which remain? Would increasing depth fix an overloaded perception node?"
          },
          {
            "label": "Reason",
            "detail": "The model retains 3, 4 and 5 and reports two drops. Increasing depth can absorb a short burst but increases backlog age under sustained overload. Reduce work/rate, improve scheduling or choose a documented drop policy; reliable delivery alone cannot make the consumer faster."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A node is a logical unit; a process can contain several nodes. Topics carry streams, services return bounded request responses, and actions represent longer goals with feedback and cancellation. Discovery does not guarantee compatible endpoints or useful data."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Publish sequence numbers 1 through 5 into a queue of depth 3. Which remain? Would increasing depth fix an overloaded perception node?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The model retains 3, 4 and 5 and reports two drops. Increasing depth can absorb a short burst but increases backlog age under sustained overload. Reduce work/rate, improve scheduling or choose a documented drop policy; reliable delivery alone cannot make the consumer faster."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ros-frames-and-time",
    "number": "8",
    "path": 5,
    "subject": "robotics",
    "topic": "ROS-02",
    "title": "Transform a point at the time it was measured.",
    "subtitle": "TF2, REP 103/105, optical axes, URDF and sensor calibration.",
    "time": "30 min",
    "tag": "ROS · Simulation",
    "keywords": "ROS-02 ros-frames-and-time Transform a point at the time it was measured. TF2, REP 103/105, optical axes, URDF and sensor calibration.",
    "file": "ros_frames_and_time.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<double,3> optical{.2,.1,2};std::array<double,3> base{optical[2]+1,-optical[0],1-optical[1]};\n std::cout<<std::fixed<<std::setprecision(2)<<\"base \"<<base[0]<<' '<<base[1]<<' '<<base[2]<<'\\n';\n std::cout<<\"yaw90 \"<<-base[1]<<' '<<base[0]<<' '<<base[2]<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A frame labels coordinates, not just a sensor name. TF2 connects frames over time; use the measurement timestamp. base_link axes and camera optical axes differ. URDF describes links/joints, while calibration supplies measured geometry and camera intrinsics.</p>",
    "understand": "<h3>Analogy: directions in different rooms</h3><p>Forward in a car and forward through a camera lens may refer to different axis conventions. A transform translates directions between rooms. The analogy is incomplete when the rooms move: the transform must correspond to the observation time, and uncertainty is not removed by changing coordinates.</p><h3>Use standard conventions explicitly</h3><p>REP 103 uses SI units and right-handed frames. A common body frame has x forward, y left and z up. Camera optical frames use x right, y down and z forward. For an aligned forward camera at base translation (1,0,1), optical point (0.2,0.1,2) maps to base (3,-0.2,0.9): rotate to (z,-x,-y), then translate. This fixed mapping is a stated mounting example, not every camera installation. Quaternions in ROS geometry messages use x,y,z,w; normalize valid rotations and never treat degrees as radians.</p><h3>Know map, odom and base_link</h3><p>REP 105 distinguishes a globally corrected map frame from a locally continuous odom frame that can drift. base_link moves with the robot. Localization may update map→odom while odometry supplies odom→base_link. One child should have one parent in the TF tree, and competing publishers for the same relationship create ambiguous ownership. Do not publish a second map→base_link shortcut that conflicts with the tree. Static transforms belong to fixed mount geometry, not moving joint states.</p><h3>Time is part of the transform query</h3><p>An image timestamp should represent the sensor’s defined acquisition event and clock. Query TF for that time, allowing a bounded wait if appropriate. Using the latest available transform can rotate an old image using a new robot pose. Missing history, future extrapolation and disconnected frames are different errors. Synchronize sensor clocks or maintain calibrated clock offsets; equal numeric stamps from different clocks do not establish simultaneity. Replay should use simulated time consistently and clear time-dependent state on backward jumps.</p><h3>URDF and sensor messages have distinct roles</h3><p>URDF defines a link/joint tree, origins, axes and optional visual/collision/inertial properties. robot_state_publisher combines it with joint states and publishes transforms; fixed joints become static relationships. Mesh appearance alone is not inertia. CameraInfo carries camera calibration/projection information; Image carries encoding, dimensions, step and data; IMU fields have frame and covariance conventions. A frame_id must name the coordinate frame of the measurement, not an arbitrary node namespace. Intrinsic calibration does not determine the camera-to-robot extrinsic.</p><h3>Check geometry before tuning perception</h3><p>In RViz choose an appropriate fixed frame, inspect TF axes and a known point/target, and verify image/calibration consistency. The companion URDF includes a body-aligned camera link and an optical child using the standard fixed rotation. A real sensor needs measured mounting offsets, calibrated intrinsics and timestamps. The portable model checks a known transform and yaw; a visually plausible view is not a numerical calibration or proof of correct synchronization.</p>",
    "deep": "<h3>Analogy: directions in different rooms</h3><p>Forward in a car and forward through a camera lens may refer to different axis conventions. A transform translates directions between rooms. The analogy is incomplete when the rooms move: the transform must correspond to the observation time, and uncertainty is not removed by changing coordinates.</p><h3>Use standard conventions explicitly</h3><p>REP 103 uses SI units and right-handed frames. A common body frame has x forward, y left and z up. Camera optical frames use x right, y down and z forward. For an aligned forward camera at base translation (1,0,1), optical point (0.2,0.1,2) maps to base (3,-0.2,0.9): rotate to (z,-x,-y), then translate. This fixed mapping is a stated mounting example, not every camera installation. Quaternions in ROS geometry messages use x,y,z,w; normalize valid rotations and never treat degrees as radians.</p><h3>Know map, odom and base_link</h3><p>REP 105 distinguishes a globally corrected map frame from a locally continuous odom frame that can drift. base_link moves with the robot. Localization may update map→odom while odometry supplies odom→base_link. One child should have one parent in the TF tree, and competing publishers for the same relationship create ambiguous ownership. Do not publish a second map→base_link shortcut that conflicts with the tree. Static transforms belong to fixed mount geometry, not moving joint states.</p><h3>Time is part of the transform query</h3><p>An image timestamp should represent the sensor’s defined acquisition event and clock. Query TF for that time, allowing a bounded wait if appropriate. Using the latest available transform can rotate an old image using a new robot pose. Missing history, future extrapolation and disconnected frames are different errors. Synchronize sensor clocks or maintain calibrated clock offsets; equal numeric stamps from different clocks do not establish simultaneity. Replay should use simulated time consistently and clear time-dependent state on backward jumps.</p><h3>URDF and sensor messages have distinct roles</h3><p>URDF defines a link/joint tree, origins, axes and optional visual/collision/inertial properties. robot_state_publisher combines it with joint states and publishes transforms; fixed joints become static relationships. Mesh appearance alone is not inertia. CameraInfo carries camera calibration/projection information; Image carries encoding, dimensions, step and data; IMU fields have frame and covariance conventions. A frame_id must name the coordinate frame of the measurement, not an arbitrary node namespace. Intrinsic calibration does not determine the camera-to-robot extrinsic.</p><h3>Check geometry before tuning perception</h3><p>In RViz choose an appropriate fixed frame, inspect TF axes and a known point/target, and verify image/calibration consistency. The companion URDF includes a body-aligned camera link and an optical child using the standard fixed rotation. A real sensor needs measured mounting offsets, calibrated intrinsics and timestamps. The portable model checks a known transform and yaw; a visually plausible view is not a numerical calibration or proof of correct synchronization.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>Transform optical (0.2,0.1,2) with the stated mount, then rotate the resulting base point by +90° yaw into an otherwise coincident parent. What changes?</p><details><summary>Worked answer</summary><p>The base point is (3,-0.2,0.9). A +90° active z rotation maps (x,y,z) to (-y,x,z), giving (0.2,3,0.9). This second step assumes no additional translation. Frame direction, mounting convention and measurement time must be stated before applying the formula.</p></details>",
    "prerequisites": [
      "matrices-and-poses"
    ],
    "cards": [
      [
        "Why not always use the latest TF?",
        "It can combine old measurements with a different robot pose and introduce geometric error."
      ],
      [
        "map versus odom?",
        "Map may jump with global corrections; odom aims for local continuity while accumulating drift."
      ],
      [
        "Does URDF replace camera calibration?",
        "No. It describes robot structure; intrinsics and measured extrinsics need calibration."
      ],
      [
        "Transform optical (0.2,0.1,2) with the stated mount, then rotate the resulting base point by +90° yaw into an otherwise coincident parent. What changes?",
        "The base point is (3,-0.2,0.9). A +90° active z rotation maps (x,y,z) to (-y,x,z), giving (0.2,3,0.9). This second step assumes no additional translation. Frame direction, mounting convention and measurement time must be stated before applying the formula."
      ]
    ],
    "quiz": {
      "q": "A camera optical frame uses which axes?",
      "options": [
        "x forward, y left, z up",
        "x right, y down, z forward",
        "x up, y forward, z right"
      ],
      "answer": 1,
      "why": "Optical frame axes differ from the usual body frame."
    },
    "sources": [
      [
        "REP 103 units and axes",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0103.rst"
      ],
      [
        "REP 105 mobile frames",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0105.rst"
      ],
      [
        "Robot state publisher",
        "https://github.com/ros/robot_state_publisher/tree/jazzy"
      ],
      [
        "TF2 source and documentation",
        "https://github.com/ros2/geometry2/tree/jazzy"
      ]
    ],
    "scenarios": [
      {
        "id": "ros-frames-and-time-trace",
        "title": "Follow the checked calculation",
        "file": "ros_frames_and_time.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<double,3> optical{.2,.1,2};std::array<double,3> base{optical[2]+1,-optical[0],1-optical[1]};\n std::cout<<std::fixed<<std::setprecision(2)<<\"base \"<<base[0]<<' '<<base[1]<<' '<<base[2]<<'\\n';\n std::cout<<\"yaw90 \"<<-base[1]<<' '<<base[0]<<' '<<base[2]<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "base 3.00 -0.20 0.90\nyaw90 0.20 3.00 0.90\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A frame labels coordinates, not just a sensor name. TF2 connects frames over time; use the measurement timestamp. base_link axes and camera optical axes differ. URDF describes links/joints, while calibration supplies measured geometry and camera intrinsics."
          },
          {
            "label": "Change",
            "detail": "Transform optical (0.2,0.1,2) with the stated mount, then rotate the resulting base point by +90° yaw into an otherwise coincident parent. What changes?"
          },
          {
            "label": "Reason",
            "detail": "The base point is (3,-0.2,0.9). A +90° active z rotation maps (x,y,z) to (-y,x,z), giving (0.2,3,0.9). This second step assumes no additional translation. Frame direction, mounting convention and measurement time must be stated before applying the formula."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A frame labels coordinates, not just a sensor name. TF2 connects frames over time; use the measurement timestamp. base_link axes and camera optical axes differ. URDF describes links/joints, while calibration supplies measured geometry and camera intrinsics."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Transform optical (0.2,0.1,2) with the stated mount, then rotate the resulting base point by +90° yaw into an otherwise coincident parent. What changes?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The base point is (3,-0.2,0.9). A +90° active z rotation maps (x,y,z) to (-y,x,z), giving (0.2,3,0.9). This second step assumes no additional translation. Frame direction, mounting convention and measurement time must be stated before applying the formula."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ros-qos-and-execution",
    "number": "9",
    "path": 5,
    "subject": "robotics",
    "topic": "ROS-03",
    "title": "Match delivery requirements and callback execution.",
    "subtitle": "Reliability, durability, deadlines, executors, lifecycle and composition.",
    "time": "30 min",
    "tag": "ROS · Simulation",
    "keywords": "ROS-03 ros-qos-and-execution Match delivery requirements and callback execution. Reliability, durability, deadlines, executors, lifecycle and composition.",
    "file": "ros_qos_and_execution.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool matches(bool offeredReliable,bool requestedReliable,bool offeredTransient,bool requestedTransient){return (!requestedReliable||offeredReliable)&&(!requestedTransient||offeredTransient);}\nint main(){for(bool pub:{false,true})for(bool sub:{false,true})std::cout<<\"reliability pub=\"<<pub<<\" sub=\"<<sub<<\" match=\"<<matches(pub,sub,false,false)<<'\\n';\n std::cout<<\"volatile to transient=\"<<matches(true,true,false,true)<<'\\n';\n std::cout<<\"45ms work at 30Hz overloaded=\"<<(45.0>1000.0/30)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>QoS matches offered delivery capability to requested needs. Executors schedule callbacks subject to callback groups and available threads. Reliability is not a deadline guarantee, and multiple executor threads do not automatically allow every callback to overlap.</p>",
    "understand": "<h3>Analogy: delivery promise and checkout lanes</h3><p>QoS is the delivery promise; executor threads are checkout lanes; callback groups decide which customers can be processed together. More lanes do not help when a policy permits only one customer at a time. DDS timing and callback scheduling are more complex than a shop queue, so measure rather than infer latency.</p><h3>Requested versus offered compatibility</h3><p>In the simplified reliability rule, a reliable publisher can satisfy either a reliable or best-effort subscriber; a best-effort publisher cannot satisfy a reliable request. A transient-local publisher can satisfy a volatile request, while a volatile publisher cannot supply transient-local history. Full compatibility also includes other policies and implementation constraints. Keep-last depth describes retained history, not a universal latency limit. A sensor-data profile often prioritizes timely recent data over retransmission, but choose it according to application requirements.</p><h3>Deadline, lifespan and liveliness differ</h3><p>Deadline expresses an expected interval and supports missed-deadline notifications; it does not reserve CPU or guarantee actuator response. Lifespan constrains how long data is valid under the middleware’s rules. Liveliness detects whether publishers satisfy their assertion obligations. Reliable delivery can still produce stale queued work. Define an application age budget and reject obsolete results using a coherent clock, especially after disconnection or replay.</p><h3>Executors and callback groups control opportunities</h3><p>Single-threaded executors execute one callback at a time. Multi-threaded executors can overlap eligible callbacks, but a mutually exclusive group prevents overlap within that group. The default mutually exclusive group can therefore serialize work despite many threads. A reentrant group permits overlap, requiring thread-safe shared state and reentrancy. Retain callback-group objects, avoid lock cycles, and do not synchronously wait inside a callback for completion that needs the same unavailable execution capacity.</p><h3>Lifecycle and composition need explicit design</h3><p>Managed lifecycle nodes separate configuration, activation, deactivation and cleanup. Transition success should reflect actual resource readiness. Deactivation must stop new work and drain/cancel owned activity. Composition places multiple nodes in a process; it changes isolation and fault propagation. Intra-process communication can reduce copying for eligible paths, while middleware loaned messages/shared memory depend on RMW, message type and configuration. Variable-sized Image payloads are not universally zero-copy simply because nodes are composed.</p><h3>Make overload visible</h3><p>At 30 Hz the nominal interval is 33.3 ms. A single serialized 45 ms callback cannot sustainably process every arrival. A depth-four history can hold a burst but cannot repair this utilization problem. Trace callback ready/start/end times, locks, publish times and frame ages when the tracing tools are available. The live lab exposes two-policy compatibility and an analytical backlog-age estimate; it does not model every DDS policy, OS scheduling or RMW allocation.</p>",
    "deep": "<h3>Analogy: delivery promise and checkout lanes</h3><p>QoS is the delivery promise; executor threads are checkout lanes; callback groups decide which customers can be processed together. More lanes do not help when a policy permits only one customer at a time. DDS timing and callback scheduling are more complex than a shop queue, so measure rather than infer latency.</p><h3>Requested versus offered compatibility</h3><p>In the simplified reliability rule, a reliable publisher can satisfy either a reliable or best-effort subscriber; a best-effort publisher cannot satisfy a reliable request. A transient-local publisher can satisfy a volatile request, while a volatile publisher cannot supply transient-local history. Full compatibility also includes other policies and implementation constraints. Keep-last depth describes retained history, not a universal latency limit. A sensor-data profile often prioritizes timely recent data over retransmission, but choose it according to application requirements.</p><h3>Deadline, lifespan and liveliness differ</h3><p>Deadline expresses an expected interval and supports missed-deadline notifications; it does not reserve CPU or guarantee actuator response. Lifespan constrains how long data is valid under the middleware’s rules. Liveliness detects whether publishers satisfy their assertion obligations. Reliable delivery can still produce stale queued work. Define an application age budget and reject obsolete results using a coherent clock, especially after disconnection or replay.</p><h3>Executors and callback groups control opportunities</h3><p>Single-threaded executors execute one callback at a time. Multi-threaded executors can overlap eligible callbacks, but a mutually exclusive group prevents overlap within that group. The default mutually exclusive group can therefore serialize work despite many threads. A reentrant group permits overlap, requiring thread-safe shared state and reentrancy. Retain callback-group objects, avoid lock cycles, and do not synchronously wait inside a callback for completion that needs the same unavailable execution capacity.</p><h3>Lifecycle and composition need explicit design</h3><p>Managed lifecycle nodes separate configuration, activation, deactivation and cleanup. Transition success should reflect actual resource readiness. Deactivation must stop new work and drain/cancel owned activity. Composition places multiple nodes in a process; it changes isolation and fault propagation. Intra-process communication can reduce copying for eligible paths, while middleware loaned messages/shared memory depend on RMW, message type and configuration. Variable-sized Image payloads are not universally zero-copy simply because nodes are composed.</p><h3>Make overload visible</h3><p>At 30 Hz the nominal interval is 33.3 ms. A single serialized 45 ms callback cannot sustainably process every arrival. A depth-four history can hold a burst but cannot repair this utilization problem. Trace callback ready/start/end times, locks, publish times and frame ages when the tracing tools are available. The live lab exposes two-policy compatibility and an analytical backlog-age estimate; it does not model every DDS policy, OS scheduling or RMW allocation.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>A best-effort camera publisher has a reliable subscriber. Why can no images arrive? After fixing compatibility, what does a 45 ms serialized callback imply at 30 Hz?</p><details><summary>Worked answer</summary><p>The subscriber requests stronger reliability than the publisher offers, so the endpoints are incompatible under this policy. With compatible QoS, the callback still exceeds the 33.3 ms arrival interval and will accumulate backlog or lose frames according to policy. Separate matching from sustainable execution capacity.</p></details>",
    "prerequisites": [
      "kernel-context-and-teardown"
    ],
    "cards": [
      [
        "Do reliable messages meet a deadline?",
        "Reliability and bounded response time are distinct properties."
      ],
      [
        "Why can four threads still serialize callbacks?",
        "A shared mutually exclusive group or application locks can prevent overlap."
      ],
      [
        "Does composition prove zero-copy?",
        "No. Message ownership, type, RMW and configured intra/inter-process path determine copying."
      ],
      [
        "A best-effort camera publisher has a reliable subscriber. Why can no images arrive? After fixing compatibility, what does a 45 ms serialized callback imply at 30 Hz?",
        "The subscriber requests stronger reliability than the publisher offers, so the endpoints are incompatible under this policy. With compatible QoS, the callback still exceeds the 33.3 ms arrival interval and will accumulate backlog or lose frames according to policy. Separate matching from sustainable execution capacity."
      ]
    ],
    "quiz": {
      "q": "Which reliability pairing is incompatible?",
      "options": [
        "Reliable publisher, best-effort subscriber",
        "Reliable publisher, reliable subscriber",
        "Best-effort publisher, reliable subscriber"
      ],
      "answer": 2,
      "why": "An offered best-effort stream cannot satisfy a reliable request."
    },
    "sources": [
      [
        "Jazzy QoS contracts",
        "https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Quality-of-Service-Settings.rst"
      ],
      [
        "Jazzy executors",
        "https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Executors.rst"
      ],
      [
        "ROS 2 managed node design",
        "https://design.ros2.org/articles/node_lifecycle.html"
      ]
    ],
    "scenarios": [
      {
        "id": "ros-qos-and-execution-trace",
        "title": "Follow the checked calculation",
        "file": "ros_qos_and_execution.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool matches(bool offeredReliable,bool requestedReliable,bool offeredTransient,bool requestedTransient){return (!requestedReliable||offeredReliable)&&(!requestedTransient||offeredTransient);}\nint main(){for(bool pub:{false,true})for(bool sub:{false,true})std::cout<<\"reliability pub=\"<<pub<<\" sub=\"<<sub<<\" match=\"<<matches(pub,sub,false,false)<<'\\n';\n std::cout<<\"volatile to transient=\"<<matches(true,true,false,true)<<'\\n';\n std::cout<<\"45ms work at 30Hz overloaded=\"<<(45.0>1000.0/30)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "reliability pub=0 sub=0 match=1\nreliability pub=0 sub=1 match=0\nreliability pub=1 sub=0 match=1\nreliability pub=1 sub=1 match=1\nvolatile to transient=0\n45ms work at 30Hz overloaded=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "QoS matches offered delivery capability to requested needs. Executors schedule callbacks subject to callback groups and available threads. Reliability is not a deadline guarantee, and multiple executor threads do not automatically allow every callback to overlap."
          },
          {
            "label": "Change",
            "detail": "A best-effort camera publisher has a reliable subscriber. Why can no images arrive? After fixing compatibility, what does a 45 ms serialized callback imply at 30 Hz?"
          },
          {
            "label": "Reason",
            "detail": "The subscriber requests stronger reliability than the publisher offers, so the endpoints are incompatible under this policy. With compatible QoS, the callback still exceeds the 33.3 ms arrival interval and will accumulate backlog or lose frames according to policy. Separate matching from sustainable execution capacity."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "QoS matches offered delivery capability to requested needs. Executors schedule callbacks subject to callback groups and available threads. Reliability is not a deadline guarantee, and multiple executor threads do not automatically allow every callback to overlap."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A best-effort camera publisher has a reliable subscriber. Why can no images arrive? After fixing compatibility, what does a 45 ms serialized callback imply at 30 Hz?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The subscriber requests stronger reliability than the publisher offers, so the endpoints are incompatible under this policy. With compatible QoS, the callback still exceeds the 33.3 ms arrival interval and will accumulate backlog or lose frames according to policy. Separate matching from sustainable execution capacity."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ros-record-replay-evidence",
    "number": "10",
    "path": 5,
    "subject": "robotics",
    "topic": "ROS-04",
    "title": "A bag is evidence only with its recording contract.",
    "subtitle": "RViz, rosbag2, MCAP, clocks, replay, logging and tracing.",
    "time": "30 min",
    "tag": "ROS · Simulation",
    "keywords": "ROS-04 ros-record-replay-evidence A bag is evidence only with its recording contract. RViz, rosbag2, MCAP, clocks, replay, logging and tracing.",
    "file": "ros_record_replay_evidence.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int> seq{10,11,14};std::vector<double> stamp{1,1.1,.9};int gaps=0,jumps=0;\n for(std::size_t i=1;i<seq.size();++i){if(seq[i]>seq[i-1]+1)gaps+=seq[i]-seq[i-1]-1;if(stamp[i]<stamp[i-1])++jumps;}\n std::cout<<\"missing=\"<<gaps<<\" backward_jumps=\"<<jumps<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Record sensor data together with transforms, calibration and configuration. Distinguish message/header time from storage time. Replay establishes a controlled input stream, not automatic reproduction of all scheduling, timing or physical behavior.</p>",
    "understand": "<h3>Analogy: a flight recorder with a manifest</h3><p>A recorder is useful only if its channels, units, clocks and missing intervals are known. A bag without calibration or TF can contain every image but still fail reconstruction. The analogy stops at execution: replay consumers can run under different scheduling and software versions.</p><h3>Inspect before and during recording</h3><p>Use ros2 node/topic info to inspect types and QoS. In RViz select the fixed frame and display the TF tree and relevant sensor stream; a missing view may be a transform or QoS issue rather than missing data. Record CameraInfo, TF/static TF and relevant state with the images/IMU or derived features. Include source revisions, launch parameters, sensor modes and clock configuration in a manifest. If bandwidth is tight, quantify recorder losses and storage throughput rather than assuming every published sample was saved.</p><h3>Storage is not the transport contract</h3><p>rosbag2 supports storage plugins including MCAP when installed for the chosen distribution. Use ros2 bag info to inspect topics, counts and storage metadata, and ros2 bag record/play help for the pinned version’s options. The companion gives an explicit MCAP command for its synthetic image topic. Compression, chunking and indexing trade write overhead, space and seeking behavior. A filename extension alone does not prove format or data integrity. No MCAP file is fabricated by the host CSV exercise.</p><h3>Replay time must be coherent</h3><p>Publish /clock during replay when nodes are configured for use_sim_time, and apply the setting consistently. Header stamps can refer to acquisition time, whereas recorder/storage timestamps describe another event. Looping or seeking can jump backward; reset integrators, tracking state and transform-dependent caches appropriately. Playback rate changes wall-clock delivery but does not necessarily rewrite original header stamps. Avoid running live and replay publishers for the same data without intentional isolation.</p><h3>A reproducible regression has a defined oracle</h3><p>Choose a fixed clip, software/configuration hashes and a task-level metric. Check sequence gaps, monotonicity within the intended clock epoch, invalid payloads and stale results. Compare approximate numeric outputs with justified tolerances rather than demanding byte equality from every accelerated operation. The host companion parses original synthetic CSV frames, detects dropped sequence numbers and clock regression, and repeats seeded noise. It tests the checker, not ROS serialization or middleware.</p><h3>Logs and traces answer different questions</h3><p>Use structured logs for state changes/errors and rate-limit high-frequency diagnostics. Traces can correlate callback scheduling, execution and message activity when the tracing instrumentation is available. A callback duration is not necessarily device execution time; async accelerators need correlated completion events. Record trace overhead and lost events. RViz is a visual diagnostic, not a timing oracle. Preserve enough context to explain whether a failure came from recording, replay scheduling, TF, algorithm state or the original sensor.</p>",
    "deep": "<h3>Analogy: a flight recorder with a manifest</h3><p>A recorder is useful only if its channels, units, clocks and missing intervals are known. A bag without calibration or TF can contain every image but still fail reconstruction. The analogy stops at execution: replay consumers can run under different scheduling and software versions.</p><h3>Inspect before and during recording</h3><p>Use ros2 node/topic info to inspect types and QoS. In RViz select the fixed frame and display the TF tree and relevant sensor stream; a missing view may be a transform or QoS issue rather than missing data. Record CameraInfo, TF/static TF and relevant state with the images/IMU or derived features. Include source revisions, launch parameters, sensor modes and clock configuration in a manifest. If bandwidth is tight, quantify recorder losses and storage throughput rather than assuming every published sample was saved.</p><h3>Storage is not the transport contract</h3><p>rosbag2 supports storage plugins including MCAP when installed for the chosen distribution. Use ros2 bag info to inspect topics, counts and storage metadata, and ros2 bag record/play help for the pinned version’s options. The companion gives an explicit MCAP command for its synthetic image topic. Compression, chunking and indexing trade write overhead, space and seeking behavior. A filename extension alone does not prove format or data integrity. No MCAP file is fabricated by the host CSV exercise.</p><h3>Replay time must be coherent</h3><p>Publish /clock during replay when nodes are configured for use_sim_time, and apply the setting consistently. Header stamps can refer to acquisition time, whereas recorder/storage timestamps describe another event. Looping or seeking can jump backward; reset integrators, tracking state and transform-dependent caches appropriately. Playback rate changes wall-clock delivery but does not necessarily rewrite original header stamps. Avoid running live and replay publishers for the same data without intentional isolation.</p><h3>A reproducible regression has a defined oracle</h3><p>Choose a fixed clip, software/configuration hashes and a task-level metric. Check sequence gaps, monotonicity within the intended clock epoch, invalid payloads and stale results. Compare approximate numeric outputs with justified tolerances rather than demanding byte equality from every accelerated operation. The host companion parses original synthetic CSV frames, detects dropped sequence numbers and clock regression, and repeats seeded noise. It tests the checker, not ROS serialization or middleware.</p><h3>Logs and traces answer different questions</h3><p>Use structured logs for state changes/errors and rate-limit high-frequency diagnostics. Traces can correlate callback scheduling, execution and message activity when the tracing instrumentation is available. A callback duration is not necessarily device execution time; async accelerators need correlated completion events. Record trace overhead and lost events. RViz is a visual diagnostic, not a timing oracle. Preserve enough context to explain whether a failure came from recording, replay scheduling, TF, algorithm state or the original sensor.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>A synthetic replay contains sequences 10,11,14 with stamps 1.0,1.1,0.9 seconds. What must the checker report, and what should a tracker do?</p><details><summary>Worked answer</summary><p>It reports two missing sequence numbers and a backward time jump. The jump may be a replay epoch reset or corrupt/mixed clock data, so the manifest matters. A tracker should explicitly reset or handle the new time epoch rather than compute a negative delta as normal motion.</p></details>",
    "prerequisites": [
      "ros-qos-and-execution"
    ],
    "cards": [
      [
        "Does a complete bag reproduce every run?",
        "No. Scheduling, middleware, device behavior and state can differ; define the regression contract."
      ],
      [
        "Why record CameraInfo and TF?",
        "Pixels alone do not preserve calibration, frame relationships or their time context."
      ],
      [
        "Is a synthetic CSV replay an MCAP test?",
        "No. It validates timestamp/sequence logic without exercising ROS storage or serialization."
      ],
      [
        "A synthetic replay contains sequences 10,11,14 with stamps 1.0,1.1,0.9 seconds. What must the checker report, and what should a tracker do?",
        "It reports two missing sequence numbers and a backward time jump. The jump may be a replay epoch reset or corrupt/mixed clock data, so the manifest matters. A tracker should explicitly reset or handle the new time epoch rather than compute a negative delta as normal motion."
      ]
    ],
    "quiz": {
      "q": "A bag replay jumps backward in simulation time. What is appropriate?",
      "options": [
        "Treat the negative delta as normal motion",
        "Reset or explicitly handle time-dependent state",
        "Replace all header stamps with wall time silently"
      ],
      "answer": 1,
      "why": "Time discontinuities need a defined application policy."
    },
    "sources": [
      [
        "rosbag2 storage and playback",
        "https://github.com/ros2/rosbag2/tree/jazzy"
      ],
      [
        "ROS 2 tracing",
        "https://github.com/ros2/ros2_tracing/tree/jazzy"
      ],
      [
        "RViz source and documentation",
        "https://github.com/ros2/rviz/tree/jazzy"
      ]
    ],
    "scenarios": [
      {
        "id": "ros-record-replay-evidence-trace",
        "title": "Follow the checked calculation",
        "file": "ros_record_replay_evidence.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<int> seq{10,11,14};std::vector<double> stamp{1,1.1,.9};int gaps=0,jumps=0;\n for(std::size_t i=1;i<seq.size();++i){if(seq[i]>seq[i-1]+1)gaps+=seq[i]-seq[i-1]-1;if(stamp[i]<stamp[i-1])++jumps;}\n std::cout<<\"missing=\"<<gaps<<\" backward_jumps=\"<<jumps<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "missing=2 backward_jumps=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Record sensor data together with transforms, calibration and configuration. Distinguish message/header time from storage time. Replay establishes a controlled input stream, not automatic reproduction of all scheduling, timing or physical behavior."
          },
          {
            "label": "Change",
            "detail": "A synthetic replay contains sequences 10,11,14 with stamps 1.0,1.1,0.9 seconds. What must the checker report, and what should a tracker do?"
          },
          {
            "label": "Reason",
            "detail": "It reports two missing sequence numbers and a backward time jump. The jump may be a replay epoch reset or corrupt/mixed clock data, so the manifest matters. A tracker should explicitly reset or handle the new time epoch rather than compute a negative delta as normal motion."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Record sensor data together with transforms, calibration and configuration. Distinguish message/header time from storage time. Replay establishes a controlled input stream, not automatic reproduction of all scheduling, timing or physical behavior."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A synthetic replay contains sequences 10,11,14 with stamps 1.0,1.1,0.9 seconds. What must the checker report, and what should a tracker do?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "It reports two missing sequence numbers and a backward time jump. The jump may be a replay epoch reset or corrupt/mixed clock data, so the manifest matters. A tracker should explicitly reset or handle the new time epoch rather than compute a negative delta as normal motion."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "simulation-truth-and-step",
    "number": "11",
    "path": 5,
    "subject": "robotics",
    "topic": "SIM-01",
    "title": "Separate the world state from the sensor observation.",
    "subtitle": "Fixed steps, determinism, noise, domain randomization and sim-to-real.",
    "time": "30 min",
    "tag": "ROS · Simulation",
    "keywords": "SIM-01 simulation-truth-and-step Separate the world state from the sensor observation. Fixed steps, determinism, noise, domain randomization and sim-to-real.",
    "file": "simulation_truth_and_step.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\ndouble stop(double dt){double x=0,v=10;while(v>1e-9){x+=v*dt;v=std::max(0.0,v-5*dt);}return x;}\nint main(){for(double dt:{.1,.01})std::cout<<std::fixed<<std::setprecision(3)<<\"dt=\"<<dt<<\" distance=\"<<stop(dt)<<'\\n';std::cout<<\"analytic=10.000\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Simulation advances a model of the world; sensors observe it through sampling, delay, noise and rendering. Ground truth is the simulator’s state, not proof that the model matches reality. Fix versions, seeds and time policy before comparing changes.</p>",
    "understand": "<h3>Analogy: a controlled rehearsal</h3><p>A rehearsal lets you vary one condition and repeat a scenario. It can train robust behavior only if its script includes the conditions that matter. Unknown real-world behavior, model bias and human interactions are not eliminated by repeating the same rehearsal.</p><h3>Distinguish four clocks</h3><p>Physics integration step, rendering update, sensor publication and wall-clock execution are separate rates. A simulator can run slowly in real time while maintaining fixed simulated intervals. Sensor output can arrive later than the state it describes. Store frame IDs and simulated acquisition times, and define which client advances a synchronous world. If a camera is 10 Hz and physics is 100 Hz, do not duplicate images and label them ten new observations.</p><h3>Numerical models need a declared update rule</h3><p>Explicit Euler updates position using the current velocity, then updates velocity from acceleration. Semi-implicit Euler uses the new velocity for position; the trajectories differ at finite step size. The portable example uses explicit Euler for constant deceleration and clamps speed at zero. Smaller steps reduce this particular integration error but do not fix an incorrect tire model, friction coefficient or controller. Compare with an analytic solution when one exists.</p><h3>Truth and observation must stay separate</h3><p>Ground-truth pose can generate labels, but algorithms intended for deployment should consume only the sensors available there. Add timestamp offset, latency, bias, saturation, dropout and calibration errors deliberately. Random Gaussian pixel noise is not a full camera model: rolling shutter, exposure, motion blur, ISP and optics can dominate. LiDAR/radar need modality-specific sampling and failure models. Track which disturbances are measured from hardware versus invented stress cases.</p><h3>Repeatability has several levels</h3><p>Pin simulator, physics backend, scene/assets, controller, seeds and hardware settings. A fixed seed only reproduces the same random sequence for the same algorithm and call order; parallel scheduling and floating-point differences can still change trajectories. Save scenario parameters and observations, not only a seed. Repeat across several seeds and report distributions instead of selecting the most favorable run. The companion uses an explicit small pseudo-random generator so its host noise replay has a defined sequence.</p><h3>Domain randomization is a hypothesis</h3><p>Vary lighting, textures, geometry, sensor noise, latency or dynamics within justified ranges. Randomization is useful when it encourages invariants relevant to deployment; unrealistic combinations can hurt. Keep evaluation scenes separate from training/randomization tuning. Sim-to-real validation compares the sensor and task failure modes on representative hardware/data. A successful simulated stop is neither a validated braking controller nor a vehicle safety claim.</p>",
    "deep": "<h3>Analogy: a controlled rehearsal</h3><p>A rehearsal lets you vary one condition and repeat a scenario. It can train robust behavior only if its script includes the conditions that matter. Unknown real-world behavior, model bias and human interactions are not eliminated by repeating the same rehearsal.</p><h3>Distinguish four clocks</h3><p>Physics integration step, rendering update, sensor publication and wall-clock execution are separate rates. A simulator can run slowly in real time while maintaining fixed simulated intervals. Sensor output can arrive later than the state it describes. Store frame IDs and simulated acquisition times, and define which client advances a synchronous world. If a camera is 10 Hz and physics is 100 Hz, do not duplicate images and label them ten new observations.</p><h3>Numerical models need a declared update rule</h3><p>Explicit Euler updates position using the current velocity, then updates velocity from acceleration. Semi-implicit Euler uses the new velocity for position; the trajectories differ at finite step size. The portable example uses explicit Euler for constant deceleration and clamps speed at zero. Smaller steps reduce this particular integration error but do not fix an incorrect tire model, friction coefficient or controller. Compare with an analytic solution when one exists.</p><h3>Truth and observation must stay separate</h3><p>Ground-truth pose can generate labels, but algorithms intended for deployment should consume only the sensors available there. Add timestamp offset, latency, bias, saturation, dropout and calibration errors deliberately. Random Gaussian pixel noise is not a full camera model: rolling shutter, exposure, motion blur, ISP and optics can dominate. LiDAR/radar need modality-specific sampling and failure models. Track which disturbances are measured from hardware versus invented stress cases.</p><h3>Repeatability has several levels</h3><p>Pin simulator, physics backend, scene/assets, controller, seeds and hardware settings. A fixed seed only reproduces the same random sequence for the same algorithm and call order; parallel scheduling and floating-point differences can still change trajectories. Save scenario parameters and observations, not only a seed. Repeat across several seeds and report distributions instead of selecting the most favorable run. The companion uses an explicit small pseudo-random generator so its host noise replay has a defined sequence.</p><h3>Domain randomization is a hypothesis</h3><p>Vary lighting, textures, geometry, sensor noise, latency or dynamics within justified ranges. Randomization is useful when it encourages invariants relevant to deployment; unrealistic combinations can hurt. Keep evaluation scenes separate from training/randomization tuning. Sim-to-real validation compares the sensor and task failure modes on representative hardware/data. A successful simulated stop is neither a validated braking controller nor a vehicle safety claim.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>For initial speed 10 m/s and constant deceleration 5 m/s², what is analytic stopping distance? Why does explicit Euler with dt=0.1 overshoot it?</p><details><summary>Worked answer</summary><p>Analytic distance is v²/(2a)=10 m. Explicit Euler advances position using the speed at the beginning of each interval, so it overestimates distance during deceleration: 10.5 m at dt=0.1 and 10.05 m at dt=0.01 for this aligned stopping time. This comparison checks numerical integration, not real braking dynamics.</p></details>",
    "prerequisites": [
      "probability-and-estimation"
    ],
    "cards": [
      [
        "Does a seed guarantee identical simulation?",
        "Only the specified random sequence under its algorithm/call order; engine scheduling and numerics may still vary."
      ],
      [
        "What is simulator ground truth?",
        "The simulator’s internal modeled state, which can differ from the physical world."
      ],
      [
        "Why separate sensor and physics rates?",
        "They have different sampling and delivery semantics; one physics tick need not produce one sensor sample."
      ],
      [
        "For initial speed 10 m/s and constant deceleration 5 m/s², what is analytic stopping distance? Why does explicit Euler with dt=0.1 overshoot it?",
        "Analytic distance is v²/(2a)=10 m. Explicit Euler advances position using the speed at the beginning of each interval, so it overestimates distance during deceleration: 10.5 m at dt=0.1 and 10.05 m at dt=0.01 for this aligned stopping time. This comparison checks numerical integration, not real braking dynamics."
      ]
    ],
    "quiz": {
      "q": "Reducing integration step size primarily improves which property?",
      "options": [
        "The truth of the friction model",
        "All sensor calibration automatically",
        "Numerical approximation for the chosen model"
      ],
      "answer": 2,
      "why": "Step size addresses discretization; it cannot validate the physical assumptions."
    },
    "sources": [
      [
        "CARLA synchrony and fixed time step",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ],
      [
        "Gazebo simulation documentation",
        "https://gazebosim.org/docs/harmonic/"
      ],
      [
        "Isaac Lab learning environments",
        "https://isaac-sim.github.io/IsaacLab/main/index.html"
      ]
    ],
    "scenarios": [
      {
        "id": "simulation-truth-and-step-trace",
        "title": "Follow the checked calculation",
        "file": "simulation_truth_and_step.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\ndouble stop(double dt){double x=0,v=10;while(v>1e-9){x+=v*dt;v=std::max(0.0,v-5*dt);}return x;}\nint main(){for(double dt:{.1,.01})std::cout<<std::fixed<<std::setprecision(3)<<\"dt=\"<<dt<<\" distance=\"<<stop(dt)<<'\\n';std::cout<<\"analytic=10.000\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "dt=0.100 distance=10.500\ndt=0.010 distance=10.050\nanalytic=10.000\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Simulation advances a model of the world; sensors observe it through sampling, delay, noise and rendering. Ground truth is the simulator’s state, not proof that the model matches reality. Fix versions, seeds and time policy before comparing changes."
          },
          {
            "label": "Change",
            "detail": "For initial speed 10 m/s and constant deceleration 5 m/s², what is analytic stopping distance? Why does explicit Euler with dt=0.1 overshoot it?"
          },
          {
            "label": "Reason",
            "detail": "Analytic distance is v²/(2a)=10 m. Explicit Euler advances position using the speed at the beginning of each interval, so it overestimates distance during deceleration: 10.5 m at dt=0.1 and 10.05 m at dt=0.01 for this aligned stopping time. This comparison checks numerical integration, not real braking dynamics."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Simulation advances a model of the world; sensors observe it through sampling, delay, noise and rendering. Ground truth is the simulator’s state, not proof that the model matches reality. Fix versions, seeds and time policy before comparing changes."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For initial speed 10 m/s and constant deceleration 5 m/s², what is analytic stopping distance? Why does explicit Euler with dt=0.1 overshoot it?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Analytic distance is v²/(2a)=10 m. Explicit Euler advances position using the speed at the beginning of each interval, so it overestimates distance during deceleration: 10.5 m at dt=0.1 and 10.05 m at dt=0.01 for this aligned stopping time. This comparison checks numerical integration, not real braking dynamics."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gazebo-carla-frame-contract",
    "number": "12",
    "path": 5,
    "subject": "robotics",
    "topic": "SIM-02",
    "title": "Match sensor frames to the world tick.",
    "subtitle": "Gazebo Harmonic, CARLA, bridges, virtual sensors and scenario metrics.",
    "time": "30 min",
    "tag": "ROS · Simulation",
    "keywords": "SIM-02 gazebo-carla-frame-contract Match sensor frames to the world tick. Gazebo Harmonic, CARLA, bridges, virtual sensors and scenario metrics.",
    "file": "gazebo_carla_frame_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int target=41;std::vector<int> arrivals{40,42,41};int stale=0,future=0;bool matched=false;\n for(int frame:arrivals){if(frame<target)++stale;else if(frame>target)++future;else{matched=true;break;}}\n std::cout<<\"target=\"<<target<<\" match=\"<<matched<<\" stale=\"<<stale<<\" future=\"<<future<<'\\n';\n std::cout<<\"Only an equal frame is accepted.\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use a version-compatible simulator/ROS pairing and explicit time ownership. Synchronous world stepping does not make asynchronous sensor callbacks instantly available. Match frame IDs with bounded waiting, then report missing observations instead of silently mixing frames.</p>",
    "understand": "<h3>Analogy: a clapperboard for several cameras</h3><p>A frame ID is a clapperboard that lets several recordings refer to the same scene instant. Delivery order can differ from capture order. This analogy does not prove that exposures overlap perfectly: virtual sensor acquisition and cadence still follow each simulator’s model.</p><h3>Choose a compatible Gazebo stack</h3><p>This companion pins ROS 2 Jazzy on Ubuntu 24.04 with Gazebo Harmonic, a documented pairing. Gazebo Sim is distinct from the historical Gazebo Classic stack; their plugins and command paths are not interchangeable. SDF describes worlds, links, joints, geometry, inertia, sensors and plugins. A visual mesh is not a collision model. Check mass/inertia, joint limits and units before tuning a controller. The supplied SDF contains a falling box and ground for a minimal observable physics exercise.</p><h3>Bridge an explicit interface</h3><p>Gazebo Transport messages are not automatically ROS messages. ros_gz_bridge maps supported message types and directions; configure the clock path and relevant sensor/control topics. Run ROS consumers with use_sim_time when relying on the simulated clock. Inspect bridge type support and QoS, particularly for sensor traffic and static transforms. URDF robot structure and SDF simulation properties serve related but different roles. The companion command bridges /clock; a full robot needs its actual topic names, sensor plugins and state publishers.</p><h3>Control CARLA time deliberately</h3><p>The optional client targets CARLA 0.9.15 APIs and expects a separately running server. It enables synchronous mode and fixed_delta_seconds, creates an RGB sensor and waits for the matching frame after each tick. Only one client should own ticking. If using Traffic Manager, configure its synchronization and random seed consistently. GPU-rendered sensors may arrive a few frames late; use a bounded queue and timeout. Drop stale frames, retain or explicitly diagnose future frames, and never relabel the latest received image as the requested tick.</p><h3>Restore resources even on failure</h3><p>Save previous world settings, stop and destroy sensors in a finally block, and restore settings. Do not leave the shared world stuck in synchronous mode after an exception. A scenario should own its spawned actors and avoid destroying unrelated ones. Set physics substep limits so the fixed world step fits within the permitted substep budget. The included camera is positioned in the world without spawning or controlling a vehicle; extend the scene only in a disposable simulation session.</p><h3>Evaluate scenario outcomes, not screenshots</h3><p>Define collision/route completion when a driving controller is present, detection precision/recall on labels when measuring perception, and sensor age/drop/timeout metrics for pipeline behavior. Record weather, map, asset versions, spawn positions and seeds. A frame synchronizer test does not validate vehicle dynamics. Neither a realistic rendered image nor success in one simulator proves deployment performance. The in-page model tests strict frame matching while the actual Gazebo/CARLA files require their own installations.</p>",
    "deep": "<h3>Analogy: a clapperboard for several cameras</h3><p>A frame ID is a clapperboard that lets several recordings refer to the same scene instant. Delivery order can differ from capture order. This analogy does not prove that exposures overlap perfectly: virtual sensor acquisition and cadence still follow each simulator’s model.</p><h3>Choose a compatible Gazebo stack</h3><p>This companion pins ROS 2 Jazzy on Ubuntu 24.04 with Gazebo Harmonic, a documented pairing. Gazebo Sim is distinct from the historical Gazebo Classic stack; their plugins and command paths are not interchangeable. SDF describes worlds, links, joints, geometry, inertia, sensors and plugins. A visual mesh is not a collision model. Check mass/inertia, joint limits and units before tuning a controller. The supplied SDF contains a falling box and ground for a minimal observable physics exercise.</p><h3>Bridge an explicit interface</h3><p>Gazebo Transport messages are not automatically ROS messages. ros_gz_bridge maps supported message types and directions; configure the clock path and relevant sensor/control topics. Run ROS consumers with use_sim_time when relying on the simulated clock. Inspect bridge type support and QoS, particularly for sensor traffic and static transforms. URDF robot structure and SDF simulation properties serve related but different roles. The companion command bridges /clock; a full robot needs its actual topic names, sensor plugins and state publishers.</p><h3>Control CARLA time deliberately</h3><p>The optional client targets CARLA 0.9.15 APIs and expects a separately running server. It enables synchronous mode and fixed_delta_seconds, creates an RGB sensor and waits for the matching frame after each tick. Only one client should own ticking. If using Traffic Manager, configure its synchronization and random seed consistently. GPU-rendered sensors may arrive a few frames late; use a bounded queue and timeout. Drop stale frames, retain or explicitly diagnose future frames, and never relabel the latest received image as the requested tick.</p><h3>Restore resources even on failure</h3><p>Save previous world settings, stop and destroy sensors in a finally block, and restore settings. Do not leave the shared world stuck in synchronous mode after an exception. A scenario should own its spawned actors and avoid destroying unrelated ones. Set physics substep limits so the fixed world step fits within the permitted substep budget. The included camera is positioned in the world without spawning or controlling a vehicle; extend the scene only in a disposable simulation session.</p><h3>Evaluate scenario outcomes, not screenshots</h3><p>Define collision/route completion when a driving controller is present, detection precision/recall on labels when measuring perception, and sensor age/drop/timeout metrics for pipeline behavior. Record weather, map, asset versions, spawn positions and seeds. A frame synchronizer test does not validate vehicle dynamics. Neither a realistic rendered image nor success in one simulator proves deployment performance. The in-page model tests strict frame matching while the actual Gazebo/CARLA files require their own installations.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>Sensor callbacks arrive for frames 40,42,41 while the consumer requests 41. What should a bounded synchronizer do?</p><details><summary>Worked answer</summary><p>Discard 40 as stale, retain 42 only within a bounded future-frame policy, and return 41 once it arrives. If 41 never arrives before the deadline, report a timeout/drop; do not substitute 42. Clear buffers on a world reset or frame epoch change.</p></details>",
    "prerequisites": [
      "simulation-truth-and-step"
    ],
    "cards": [
      [
        "Does synchronous stepping make sensors synchronous callbacks?",
        "No. A world tick and sensor delivery are different events."
      ],
      [
        "What does the ROS/Gazebo bridge establish?",
        "Supported typed message conversion in configured directions, not automatic whole-system integration."
      ],
      [
        "Why restore world settings?",
        "An exception must not leave the shared simulator in a changed stepping mode."
      ],
      [
        "Sensor callbacks arrive for frames 40,42,41 while the consumer requests 41. What should a bounded synchronizer do?",
        "Discard 40 as stale, retain 42 only within a bounded future-frame policy, and return 41 once it arrives. If 41 never arrives before the deadline, report a timeout/drop; do not substitute 42. Clear buffers on a world reset or frame epoch change."
      ]
    ],
    "quiz": {
      "q": "Tick 41 is requested, but only sensor frame 42 is available. What is correct?",
      "options": [
        "Call it frame 41 to keep processing",
        "Apply a bounded wait/drop policy without relabeling",
        "Assume synchronous mode makes the IDs equivalent"
      ],
      "answer": 1,
      "why": "Frame identity is part of the measurement contract."
    },
    "sources": [
      [
        "Supported ROS/Gazebo pairs",
        "https://gazebosim.org/docs/harmonic/ros_installation/"
      ],
      [
        "Gazebo/ROS bridge",
        "https://github.com/gazebosim/ros_gz/tree/jazzy/ros_gz_bridge"
      ],
      [
        "CARLA synchronization rules",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ],
      [
        "CARLA sensor reference",
        "https://carla.readthedocs.io/en/0.9.15/ref_sensors/"
      ]
    ],
    "scenarios": [
      {
        "id": "gazebo-carla-frame-contract-trace",
        "title": "Follow the checked calculation",
        "file": "gazebo_carla_frame_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int target=41;std::vector<int> arrivals{40,42,41};int stale=0,future=0;bool matched=false;\n for(int frame:arrivals){if(frame<target)++stale;else if(frame>target)++future;else{matched=true;break;}}\n std::cout<<\"target=\"<<target<<\" match=\"<<matched<<\" stale=\"<<stale<<\" future=\"<<future<<'\\n';\n std::cout<<\"Only an equal frame is accepted.\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "target=41 match=1 stale=1 future=1\nOnly an equal frame is accepted.\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Use a version-compatible simulator/ROS pairing and explicit time ownership. Synchronous world stepping does not make asynchronous sensor callbacks instantly available. Match frame IDs with bounded waiting, then report missing observations instead of silently mixing frames."
          },
          {
            "label": "Change",
            "detail": "Sensor callbacks arrive for frames 40,42,41 while the consumer requests 41. What should a bounded synchronizer do?"
          },
          {
            "label": "Reason",
            "detail": "Discard 40 as stale, retain 42 only within a bounded future-frame policy, and return 41 once it arrives. If 41 never arrives before the deadline, report a timeout/drop; do not substitute 42. Clear buffers on a world reset or frame epoch change."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Use a version-compatible simulator/ROS pairing and explicit time ownership. Synchronous world stepping does not make asynchronous sensor callbacks instantly available. Match frame IDs with bounded waiting, then report missing observations instead of silently mixing frames."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Sensor callbacks arrive for frames 40,42,41 while the consumer requests 41. What should a bounded synchronizer do?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Discard 40 as stale, retain 42 only within a bounded future-frame policy, and return 41 once it arrives. If 41 never arrives before the deadline, report a timeout/drop; do not substitute 42. Clear buffers on a world reset or frame epoch change."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "isaac-and-vehicle-workflows",
    "number": "13",
    "path": 5,
    "subject": "robotics",
    "topic": "SIM-03",
    "title": "Choose the simulator for the question you need answered.",
    "subtitle": "Isaac Sim, Isaac Lab, Isaac ROS, vehicle dynamics and co-simulation.",
    "time": "30 min",
    "tag": "ROS · Simulation",
    "keywords": "SIM-03 isaac-and-vehicle-workflows Choose the simulator for the question you need answered. Isaac Sim, Isaac Lab, Isaac ROS, vehicle dynamics and co-simulation.",
    "file": "isaac_and_vehicle_workflows.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const double v=20,a=5;for(double delay:{.2,.5})std::cout<<std::fixed<<std::setprecision(1)<<\"delay \"<<delay<<\" s: model distance \"<<v*delay+v*v/(2*a)<<\" m\\n\";\n std::cout<<\"Illustrative kinematics, not vehicle validation.\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Isaac Sim supplies robot/world simulation and sensors; Isaac Lab supports robot-learning workflows; Isaac ROS supplies accelerated ROS packages. Vehicle dynamics and control tools answer additional questions. Their names do not imply interchangeable runtimes or target hardware.</p>",
    "understand": "<h3>Analogy: studio, training gym and onboard toolbox</h3><p>Isaac Sim is the scene studio, Isaac Lab the training gym using simulated tasks, and Isaac ROS an onboard toolbox of supported accelerated pipelines. A studio can help train a policy, but the onboard toolbox is not the studio itself. Compatibility and exported policy interfaces remain explicit engineering work.</p><h3>Check host requirements before downloading assets</h3><p>Use the exact Isaac Sim release’s requirements and compatibility checker, including supported OS, GPU features, driver, VRAM and RAM. RTX rendering requirements are not satisfied by every CUDA-capable device. Do not infer that Jetson AGX Orin or an Apple M4 runs the workstation simulator locally. A Mac can edit this website and run portable exercises; a supported remote simulation workstation can provide rendering and sensor generation. Cloud deployment requires separately configured resources and cost control; this companion provisions nothing.</p><h3>Build a sensor-to-ROS workflow</h3><p>Pin the simulator release and its supported ROS bridge/distribution. Load a known scene/robot, verify scale/units and joint frames, configure sensors and their publication rates, and establish /clock and TF ownership. Inspect the resulting Image/CameraInfo/point-cloud contracts on the ROS side before starting perception. Record assets, sensor settings and generated labels with provenance. Follow the chosen release’s actual APIs: extension and sensor APIs evolve, so the companion provides a manifest and official workflow links rather than a fabricated universal script.</p><h3>Learning adds state, reward and reset contracts</h3><p>In Isaac Lab-style RL work, define observations available to the policy, actions/limits, reward terms, termination versus time-limit truncation, reset distributions and episode randomization. Vectorized environments improve sampling throughput but do not justify data leakage or rewards that exploit simulator artifacts. Imitation learning additionally depends on demonstration quality and distribution. Export the policy with its normalization, recurrent state, action scaling and control period; deployment latency and missed control cycles can invalidate a policy that works in simulation.</p><h3>Vehicle tools cover different fidelity</h3><p>MATLAB/Simulink models signals, control and dynamic systems, with code-generation/HIL workflows depending on installed licensed products. CarSim provides vehicle-dynamics models and co-simulation interfaces under its licenses. CARLA emphasizes driving scenes/sensors; Gazebo and Isaac support robot simulation workflows. Compare the question: image robustness, controller timing, tire dynamics or ECU integration. Co-simulation requires agreed units, coordinate conventions, communication step, solver behavior and delay handling. Pretty rendering does not establish a valid tire or braking model.</p><h3>Budget latency and define transfer evidence</h3><p>For an illustrative constant-deceleration model, stopping distance is v×delay + v²/(2a). At 20 m/s, 0.2 s delay and 5 m/s² deceleration, it is 44 m. This ignores actuator build-up, tire/road dynamics, slope and safety margins; it is not a vehicle safety distance recommendation. Use it to see why sensor-to-action delay matters. Validate model assumptions and policy/controller behavior across representative scenarios and then appropriate real hardware/data. Keep simulator evidence separate from deployable performance claims.</p>",
    "deep": "<h3>Analogy: studio, training gym and onboard toolbox</h3><p>Isaac Sim is the scene studio, Isaac Lab the training gym using simulated tasks, and Isaac ROS an onboard toolbox of supported accelerated pipelines. A studio can help train a policy, but the onboard toolbox is not the studio itself. Compatibility and exported policy interfaces remain explicit engineering work.</p><h3>Check host requirements before downloading assets</h3><p>Use the exact Isaac Sim release’s requirements and compatibility checker, including supported OS, GPU features, driver, VRAM and RAM. RTX rendering requirements are not satisfied by every CUDA-capable device. Do not infer that Jetson AGX Orin or an Apple M4 runs the workstation simulator locally. A Mac can edit this website and run portable exercises; a supported remote simulation workstation can provide rendering and sensor generation. Cloud deployment requires separately configured resources and cost control; this companion provisions nothing.</p><h3>Build a sensor-to-ROS workflow</h3><p>Pin the simulator release and its supported ROS bridge/distribution. Load a known scene/robot, verify scale/units and joint frames, configure sensors and their publication rates, and establish /clock and TF ownership. Inspect the resulting Image/CameraInfo/point-cloud contracts on the ROS side before starting perception. Record assets, sensor settings and generated labels with provenance. Follow the chosen release’s actual APIs: extension and sensor APIs evolve, so the companion provides a manifest and official workflow links rather than a fabricated universal script.</p><h3>Learning adds state, reward and reset contracts</h3><p>In Isaac Lab-style RL work, define observations available to the policy, actions/limits, reward terms, termination versus time-limit truncation, reset distributions and episode randomization. Vectorized environments improve sampling throughput but do not justify data leakage or rewards that exploit simulator artifacts. Imitation learning additionally depends on demonstration quality and distribution. Export the policy with its normalization, recurrent state, action scaling and control period; deployment latency and missed control cycles can invalidate a policy that works in simulation.</p><h3>Vehicle tools cover different fidelity</h3><p>MATLAB/Simulink models signals, control and dynamic systems, with code-generation/HIL workflows depending on installed licensed products. CarSim provides vehicle-dynamics models and co-simulation interfaces under its licenses. CARLA emphasizes driving scenes/sensors; Gazebo and Isaac support robot simulation workflows. Compare the question: image robustness, controller timing, tire dynamics or ECU integration. Co-simulation requires agreed units, coordinate conventions, communication step, solver behavior and delay handling. Pretty rendering does not establish a valid tire or braking model.</p><h3>Budget latency and define transfer evidence</h3><p>For an illustrative constant-deceleration model, stopping distance is v×delay + v²/(2a). At 20 m/s, 0.2 s delay and 5 m/s² deceleration, it is 44 m. This ignores actuator build-up, tire/road dynamics, slope and safety margins; it is not a vehicle safety distance recommendation. Use it to see why sensor-to-action delay matters. Validate model assumptions and policy/controller behavior across representative scenarios and then appropriate real hardware/data. Keep simulator evidence separate from deployable performance claims.</p><div class=\"callout\"><strong>Run, then connect to a target</strong><p>The editable C++ below executes a portable engineering model. <a href=\"native/platforms-robotics/README.md\">Open the companion</a> for the ROS 2 package, URDF, Gazebo scene, CARLA client and board deployment contracts. Hardware and simulator steps require their named environment; the model does not execute those APIs.</p></div><h3>Predict → modify → verify</h3><p>Keep speed 20 m/s and deceleration 5 m/s², but increase modeled sensing/compute delay from 0.2 to 0.5 s. What changes, and which tool proves the real braking distance?</p><details><summary>Worked answer</summary><p>The delay term rises from 4 to 10 m, so the simplified total rises from 44 to 50 m. No tool name alone proves physical braking distance. A validated dynamics model, calibrated parameters, controller/actuator timing and appropriate physical evidence are required for that question.</p></details>",
    "prerequisites": [
      "gazebo-carla-frame-contract"
    ],
    "cards": [
      [
        "Isaac Sim versus Isaac ROS?",
        "Simulation/world/sensor generation versus supported accelerated ROS deployment packages."
      ],
      [
        "Does RTX support follow from CUDA support?",
        "No. Check the simulator release’s specific graphics, GPU and driver requirements."
      ],
      [
        "What travels with a learned policy?",
        "Observation normalization, action scaling/limits, state/reset semantics, control timing and versioned weights."
      ],
      [
        "Keep speed 20 m/s and deceleration 5 m/s², but increase modeled sensing/compute delay from 0.2 to 0.5 s. What changes, and which tool proves the real braking distance?",
        "The delay term rises from 4 to 10 m, so the simplified total rises from 44 to 50 m. No tool name alone proves physical braking distance. A validated dynamics model, calibrated parameters, controller/actuator timing and appropriate physical evidence are required for that question."
      ]
    ],
    "quiz": {
      "q": "Which bundle belongs with an exported control policy?",
      "options": [
        "Only its weight file",
        "Only a screenshot of training reward",
        "Weights plus observation/action/state/timing contracts"
      ],
      "answer": 2,
      "why": "The policy interface and timing assumptions are part of deployment correctness."
    },
    "sources": [
      [
        "Isaac Sim requirements and release selection",
        "https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html"
      ],
      [
        "Isaac Lab documentation",
        "https://isaac-sim.github.io/IsaacLab/main/index.html"
      ],
      [
        "Isaac ROS role",
        "https://developer.nvidia.com/isaac/ros"
      ],
      [
        "Simulink product capabilities",
        "https://www.mathworks.com/products/simulink.html"
      ],
      [
        "CarSim vehicle simulation",
        "https://www.carsim.com/products/carsim/"
      ]
    ],
    "scenarios": [
      {
        "id": "isaac-and-vehicle-workflows-trace",
        "title": "Follow the checked calculation",
        "file": "isaac_and_vehicle_workflows.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const double v=20,a=5;for(double delay:{.2,.5})std::cout<<std::fixed<<std::setprecision(1)<<\"delay \"<<delay<<\" s: model distance \"<<v*delay+v*v/(2*a)<<\" m\\n\";\n std::cout<<\"Illustrative kinematics, not vehicle validation.\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "delay 0.2 s: model distance 44.0 m\ndelay 0.5 s: model distance 50.0 m\nIllustrative kinematics, not vehicle validation.\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Isaac Sim supplies robot/world simulation and sensors; Isaac Lab supports robot-learning workflows; Isaac ROS supplies accelerated ROS packages. Vehicle dynamics and control tools answer additional questions. Their names do not imply interchangeable runtimes or target hardware."
          },
          {
            "label": "Change",
            "detail": "Keep speed 20 m/s and deceleration 5 m/s², but increase modeled sensing/compute delay from 0.2 to 0.5 s. What changes, and which tool proves the real braking distance?"
          },
          {
            "label": "Reason",
            "detail": "The delay term rises from 4 to 10 m, so the simplified total rises from 44 to 50 m. No tool name alone proves physical braking distance. A validated dynamics model, calibrated parameters, controller/actuator timing and appropriate physical evidence are required for that question."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Isaac Sim supplies robot/world simulation and sensors; Isaac Lab supports robot-learning workflows; Isaac ROS supplies accelerated ROS packages. Vehicle dynamics and control tools answer additional questions. Their names do not imply interchangeable runtimes or target hardware."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Keep speed 20 m/s and deceleration 5 m/s², but increase modeled sensing/compute delay from 0.2 to 0.5 s. What changes, and which tool proves the real braking distance?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The delay term rises from 4 to 10 m, so the simplified total rises from 44 to 50 m. No tool name alone proves physical braking distance. A validated dynamics model, calibrated parameters, controller/actuator timing and appropriate physical evidence are required for that question."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; board APIs, ROS middleware and simulation engines are separate execution environments."
              }
            ]
          }
        ]
      }
    ]
  }
]);
