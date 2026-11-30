# Primary references and boundaries

- [Linux DMA-BUF](https://docs.kernel.org/driver-api/dma-buf.html): sharing, ownership and asynchronous completion concepts. The slot replay is a teaching model, not a device fence implementation.
- [NVIDIA TensorRT benchmarking](https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/benchmarking.html): measured latency/throughput and pipeline boundaries. All lesson budgets are invented examples; no TensorRT or board benchmark ran in this batch.
- [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines): interface, resource and concurrency principles. Pattern explanations and examples are original, task-specific designs, not copied implementations.
- [Python subprocess](https://docs.python.org/3/library/subprocess.html) and [queue](https://docs.python.org/3/library/queue.html): the host exercise uses bounded queues and subprocess pipes/timeout cleanup; exact executed Python version is recorded in native-results.json. No APIs specific to the newest documentation release are required.
- [OpenTelemetry signals](https://opentelemetry.io/docs/concepts/signals/): metrics/traces/logs roles; no collector or backend was deployed.
- [SRE monitoring](https://sre.google/workbook/monitoring/) and [overload](https://sre.google/sre-book/handling-overload/): observability and bounded-load principles. Surround-view, DMS and telemetry scenarios are explicitly constructed cases, not attributed reports of real production incidents.

All lesson code, prose, diagrams and failure fixtures are original. References explain mechanisms and assumptions; executed evidence is separate and retained in this directory. No source links imply device-specific API compatibility without checking the intended SDK and hardware.
