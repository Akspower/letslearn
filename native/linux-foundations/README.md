# Linux, architecture and shell foundations

This batch accepts **14 of 21 planned teaching groups**: SYSX-01–11 and SHELL-01–03. The advanced embedded Linux groups SYSX-12–18 remain unfinished. Do not label the full Linux subject complete.

## Run the actual host exercises

From the complete website root on a Linux host with Python 3, Bash and g++:

```sh
python3 native/linux-foundations/verify.py
python3 project/linux-foundations/build.py
node tests/cpp-compiler.test.cjs linux-foundations
node project/linux-foundations/accept.cjs
npm test
node project/review/load.cjs
node project/review/write_report.cjs
```

The website's bundled compiler runs portable C++ models. A browser does not gain Linux syscalls, Bash, physical DMA or Arm execution from those models. The separate native files execute actual host behavior:

| File | Executed purpose | Limit |
|---|---|---|
| access_benchmark.cpp | Same-array linear and odd-stride permutation traversals; equal checksums, three repetitions | Elapsed host time includes address arithmetic, cache/TLB/prefetch, compiler and scheduling effects; no isolated miss count or target-board ranking |
| pipe_io.cpp | Actual POSIX pipe writes, reads in at most two-byte chunks, EOF and cleanup | Small single-process example; no injected real EINTR or unbounded producer |
| diagnose.sh | getopts, quoted paths, private temporary directory, explicit failure, same-directory candidate publication, cleanup | Bash/GNU Linux exercise; traps cannot handle SIGKILL/power loss; atomic visibility is not durability |
| verify.py | Signed/logic/cache/RR models; actual fork/exec, dup, private/shared mmap, nonblocking poll/epoll, eventfd, Unix descriptor passing, IPC payload comparison and Bash fixtures | No priority-policy change, device access, kernel module, real camera or AArch64/NEON execution |

Evidence is stored in `project/linux-foundations/native-results.json`: source hashes, executed environment, named checks and observations. Host timings are recorded once, not continuously remeasured in the website. The UI labels them as recorded evidence. Other panels recompute small deterministic models.

## Experiments and expected reasoning

1. Change the 12-bit raw field through 2047→2048. The signed value jumps from 2047 to −2048; bytes and signed interpretation are distinct.
2. Increase branch misses in the five-stage model. Each adds the declared three-cycle penalty; this does not discover an actual CPU pipeline.
3. Alternate addresses 0 and 128 with two 64-byte sets. One way thrashes, two ways retain both. Then use 0 and 64 to select different sets.
4. Change the virtual page to one absent from the toy map. Report missing mapping, not a fabricated physical or DMA address.
5. Change x0/x1 in the scalar ABI trace. Deliberately leave x19 modified to see the preservation violation. The trace is hand-written, not compiler output or Arm hardware execution.
6. Compare SoC stage and memory ceilings. Faster inference need not improve throughput once another constraint dominates.
7. Change round-robin quantum for A=3,B=2,C=1. Total work stays six units while response/completion times change. Real Linux scheduling and blocked tasks add different behavior.
8. Compare dup and a fresh open. Only the duplicate shares the first descriptor's open-file offset.
9. Replay a short transfer followed by EINTR/EAGAIN. Resume at the existing byte offset after readiness; do not restart the whole message.
10. Change a length prefix without changing the actual payload. Reject mismatch or over-capacity frames before interpreting them.
11. Run the diagnostics fixture on a filename containing spaces. Inject `-f`: expect exit 7, previous output preserved and no owned temporary directory left behind.
12. Compare `"$value"` with unquoted expansion, and `>out 2>&1` with `2>&1 >out`. Predict argument/descriptors before running the provided tests.

The native IPC timing comparison uses paired endpoints in one process for the tiny payload and excludes setup; it is explicitly not a cross-process throughput benchmark. The separate fork and SCM_RIGHTS exercises establish those behaviors independently. POSIX/System V message queues, timerfd, interactive job control and signal-delivery EINTR are explained but not claimed as executed in this batch.

## Next seven groups

| Topic | Required next work |
|---|---|
| SYSX-12 | Boot chain, firmware/device tree, rootfs/initramfs/systemd, kernel configuration/build/modules and cross-toolchain; inspect a properly sourced board boot log |
| SYSX-13 | Yocto recipe/layer/task/image/SDK versus Buildroot; reproducible versioned host/image exercise and update/recovery contract |
| SYSX-14 | Kernel lifetime/uaccess, char device/file operations/ioctl ABI, device model/probe/remove/devm/sysfs/debugfs with valid cleanup |
| SYSX-15 | Kernel locks/refcounts/RCU, IRQ/threaded work/sleeping contexts, wait queues and teardown under activity |
| SYSX-16 | Actual DMA mapping directions/lifetimes/scatter-gather, DMA-BUF/fences/cache sync/IOMMU; source-check intended SDK/device behavior |
| SYSX-17 | Media controller/subdevices/vb2/V4L2 buffers, planes/stride/timestamps and capture/replay lifecycle with sequence/timeouts/shutdown |
| SYSX-18 | Symptom-driven dmesg/journal/strace/perf/ftrace/eBPF and suitable lockdep/KASAN/KCSAN/kmemleak evidence |

No kernel build tree, physical camera, GPU or board was used here. Broad browser/mobile/theme/accessibility, direct-file/offline and release checks remain deferred under the existing delivery policy. Teaching acceptance, host execution and target validation stay separate.
