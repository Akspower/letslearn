# Design exercise: four-camera perception with independent telemetry

This is a constructed engineering exercise, not a measured production deployment. It connects the four System Design topics to the camera/C++/AI/CV lessons. All numeric requirements below are illustrative and must be replaced by justified project requirements before a hardware claim.

## 1. Ask the questions that change the architecture

| Decision | Declared exercise assumption | Evidence needed on a real system |
|---|---|---|
| Input | Four 1920×1080 UYVY streams at 30 FPS | Negotiated format, planes, pitch, timestamps and actual stream rate |
| Synchronization | Groups expire if a required stream cannot meet a documented tolerance | Clock mapping, trigger/exposure semantics, row skew and a measured tolerance |
| Result | Each group yields valid/invalid result with age and coverage | Frame/group IDs, model/calibration revision and validity propagation |
| Freshness | Illustrative 100 ms capture-to-output budget | End-to-end distributions, deadline success denominator, worst relevant load |
| Memory | Three capture slots per camera, bounded queues | Actual allocation sizes, in-flight references, tensors/history/scratch and peak usage |
| Telemetry | Optional for local perception, bounded spool | Network outage, slow consumer, full disk and restart experiments |
| Recovery | Explicit degraded state, versioned restart and bounded attempts | Failure matrix, resource quiescence, accepted recovery criterion |

Do not promise four-camera completeness, fixed 30 FPS, a hard deadline and unlimited fault tolerance without checking whether those requirements are jointly feasible.

## 2. Topology and contracts

Capture workers feed a bounded synchronization stage. A valid group enters preprocessing and inference, then a result/coverage policy. Display and telemetry are separate consumers. A supervisor owns lifecycle and configuration publication. Network-facing telemetry can be isolated in a process if independent restart/permissions justify the IPC cost; that choice does not isolate shared memory bandwidth or a GPU driver fault.

| Boundary | Required contract |
|---|---|
| Capture → synchronizer | Stream epoch, frame ID, capture timestamp/domain, format/stride, lease and validity |
| Synchronizer → preprocessing | Group ID, per-camera IDs/times, calibration revision, coverage and expiry/deadline |
| Preprocess → inference | Tensor dimensions/type/layout, preprocessing/model compatibility, owner and completion condition |
| Inference → policy | Request/group/epoch IDs, admitted config revision, result domain, validity and completion time |
| Policy → display/telemetry | Validity/coverage/age, bounded delivery policy, sequence and schema version |
| Control → admission | Fully validated immutable config snapshot and a coordinated resource-transition rule |

Frames carry metadata; pixels do not carry their own meaning. Units, strides, clocks and model input domains must survive every adapter.

## 3. Worked budget

The illustrative serial critical path is 8 + 10 + 15 + 5 + 25 + 4 + 8 = 75 ms, leaving 25 ms against 100 ms. This is an allocation of time, not measured p95. Overlap changes the dependency graph, and correlated stalls change tails. Record timestamps per group to measure the actual critical path.

Capture pool active bytes = 4 × 3 × 1920 × 1080 × 2 = **49,766,400 bytes**. Add row padding, aligned allocations, RGB/tensor buffers, model workspace, display history and in-flight references. Avoid counting aliases of one allocation twice when estimating physical memory; avoid forgetting that different APIs can retain references to it.

One full-image read and write at four streams × 30 FPS costs **995.328 MB/s**, excluding other passes. A 25 ms serialized inference stage has a mathematical ceiling of 40 groups/s before other contention. Batch size can improve utilization while increasing waiting time; the objective must include freshness, not only throughput. A hypothetical 15 W/30 groups per second gives 0.5 J/group; measure sustained thermal behavior rather than extrapolating this ratio.

## 4. Architecture decision record

- **Context:** live display/perception needs freshness; telemetry is useful but may stall.
- **Decision:** bounded waiting queues; explicit dropping of waiting work; asynchronous bounded telemetry; snapshot configuration; result epoch matching; in-flight buffer ownership retained until completion.
- **Alternatives:** unbounded queue (retains arbitrary stale work), blocking every producer (moves overload upstream), copy at every boundary (simpler ownership but potentially costly), many processes (more isolation/IPC complexity), one shared mutable config (cheap but inconsistent job semantics).
- **Consequences:** drops and degraded coverage must be visible. Recording with completeness requirements needs a separate capacity/admission design. Shared buffers need a documented synchronization and crash-reclamation contract.
- **Revisit when:** capture format, camera count, inference concurrency, thermal envelope or required fault isolation changes.

## 5. Failure → observation → response → recovery

| Injected condition | Observe | Bounded response | Recovery/acceptance |
|---|---|---|---|
| One camera stops | Stream progress age, unmatched-group age, coverage | Expire incomplete groups; expose missing coverage | New valid synchronized groups under the declared recovery rule |
| Inference becomes slower | Queue depth, age, drop reason, device/thermal context | Drop/reject waiting work or reduce optional load | Valid deadline ratio improves without hiding missing work |
| Cancel during device access | In-flight owner and completion token | Mark result unwanted; retain/quarantine buffer | Reuse only after completion or documented quiescence |
| Late old-generation completion | Buffer generation and stream epoch | Reject stale completion | Current occupant remains owned and uncorrupted |
| Bad config/model revision | Validation reason, schema/hash | Reject candidate and keep known-good state | Publish a complete compatible revision at admission boundary |
| Backend exception | Explicit error result and active lease count | Release synchronous resources; preserve invalidity | No leaked lease; next admission follows lifecycle policy |
| Child process crashes | Exit status, pending request IDs | Bound outstanding work; mark unavailable; restart with new epoch | Readiness handshake plus useful valid progress |
| Child process stalls | Deadline and last useful progress | Bounded timeout; terminate/reap host process where appropriate | No unreaped child; pending work accounted; device access separately settled |
| Cloud/MQTT outage | Queue/spool usage, retry count, data loss | Bound spool, aggregate/drop by policy, capped backoff | Local perception stays independent; reconnect does not duplicate effects |
| Full log disk/slow observer | Telemetry drops and storage health | Bound logging; surface lost diagnostics | Data path remains responsive; retention policy restores capacity |
| Shutdown under load | Admission state, waiters, in-flight work | Stop admission, wake, drain/quiesce, join, release | No waiter or async reader outlives its resources |

A vehicle's actual fault reaction must come from its requirements and safety process. The teaching `degraded` state is not a certified safe state.

## 6. Observe without creating the next bottleneck

Use bounded-label metrics for output age distribution, valid on-time ratio, per-stream missing duration, queue utilization, drops by reason, active leases and restart counts. Put frame/group/request IDs and detailed revision hashes in sampled traces or structured events rather than creating a new metric series per frame. Carry the correlation ID across IPC. Sample/deduplicate repetitive errors and bound telemetry storage. Preserve enough context to distinguish a sensor stall, a synchronization mismatch and an inference slowdown.

Do not derive end-to-end latency by summing overlapping spans. Do not average percentiles from separate workers. Do not report latency only for survivors while hiding the required-frame denominator.

## 7. Startup, upgrade and shutdown sequence

1. Validate configuration and compatible model/preprocessing/calibration metadata.
2. Allocate and initialize dependencies; unwind partial initialization on failure.
3. Warm up required resources, establish readiness, then admit frames.
4. For replacement, prepare a complete new snapshot/resources; new jobs use it, old jobs retain the old revision until completion. Coordinate shape changes across affected modules.
5. On stop, close admission and wake blocked workers. Cancel waiting work with explicit accounting.
6. Settle device completion/quiescence before freeing mappings. Join workers and reap child processes. A timeout alone does not make DMA safe.
7. Preserve bounded diagnostic evidence; resume only under a new epoch/readiness contract when restarting.

## 8. Interview exercise and self-check

Explain the design in this order: requirements → rate/data-size estimates → topology/contracts → ownership and queue policy → concurrency boundaries → failures/recovery → measurement and trade-offs. Draw the data and control paths separately.

A strong answer can explain why a DMA-BUF handle is not a completion signal, why three capture slots do not bound every downstream queue, why a canceled result can still own memory, why an old config revision can legitimately complete after publication, why a process boundary is not complete GPU isolation, and why a healthy heartbeat can coexist with stale results.

Modify the labs: increase inference to 45 ms, request more pool slots, cancel in flight, inject a backend error, publish threshold 1.2, send an old-epoch result, and stall useful progress while the heartbeat stays fresh. Predict each outcome before changing the controls. Use the worked answers in each lesson to check your reasoning.
