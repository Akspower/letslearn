# Embedded Linux companion

Run commands from the extracted website root. The browser C++ examples are portable state/metadata models. This companion distinguishes actual host work from optional kernel/hardware work.

## Executed host exercises

```bash
python3 native/linux-embedded/verify.py
python3 project/linux-embedded/build.py
node tests/cpp-compiler.test.cjs linux-embedded
```

Requirements: Python 3 standard library, GCC C/C++, Node for the bundled compiler check. No new Python packages are needed. Output goes to `project/linux-embedded/`; temporary executables are deleted. The verifier never flashes, loads a module or accesses a camera.

| Exercise | Actual behavior | Limit |
|---|---|---|
| Versioned archive | Builds two identical rootfs-shaped tar byte streams; version change changes SHA-256 | No Linux kernel/init or bootable filesystem image |
| Driver ABI | Host C static assertions for 16-byte layout and ioctl size; 4,103 input cases use the shared validator | Does not execute kernel uaccess or module callbacks |
| Teardown | Real worker held in flight with Events; stop rejects new admission; release then join | Host synchronization protocol, not kernel IRQ/RCU validation |
| Capture replay | Original UYVY metadata/bytes, padding exclusion, short payload, modular sequence gap, GPU lease and timeout cleanup | Synthetic stream, no V4L2 ioctl or sensor |
| I/O probe | Real failed open of a private absent path produces ENOENT | Not a hardware fault |
| strace attempt | Filtered command prepared and attempted | ptrace is denied in the current host; no trace captured |

`native-results.json` binds source hashes to the run. A tool unavailable on your machine must remain marked unavailable. The device client compiles on the host but is not executed by the verifier.

## Kernel device source and optional Linux VM exercise

Files: `driver/fw_counter.c`, `driver/fw_uapi.h`, `driver/Makefile`, `driver/device_client.c`. The module is source-reviewed educational code, **not built or loaded in this delivery** because the running kernel's build tree is absent. Check the selected kernel API and headers first. Use a disposable Linux VM with matching kernel configuration/headers; do not use a production ADAS board for the first test.

```bash
cd native/linux-embedded/driver
make KDIR=/path/to/matching/kernel/build
cc -std=c11 -D_GNU_SOURCE -Wall -Wextra -Werror device_client.c -o device_client
# Optional isolated VM only, after successful module build:
sudo insmod fw_counter.ko
sudo ./device_client
sudo rmmod fw_counter
```

Expected client behavior is SET 7, reject 4096, GET unchanged 7, reject nonzero reserved data, reject unknown command with ENOTTY and reject null output pointer with EFAULT. These are expectations, not saved kernel-run results. Repeat open/close under concurrent GET/SET and exercise normal unload with an fd held open (module ownership should prevent normal unloading); do not force unload. This virtual module has no hotplug, IRQ, DMA or workqueue. For a real hardware driver, removal needs separate availability, reference and callback lifetime design.

## Reproducible images

`image/fieldwork-demo.bb` and its local script illustrate a small Yocto 5.0-style recipe; put the script in a recipe files directory in a compatible layer. The optional systemd service is a one-shot sample; the recipe does not install or enable it. For a real service recipe, add systemd integration, installation and runtime dependencies appropriate to your distribution. No full Yocto/Buildroot build has been run. Pin BSP/source/toolchain/configuration and record manifests before claiming reproducibility. The Python `archive(version)` function is the executable host exercise.

## Boot and DMA contracts

Read [boot-log-notes.md](boot-log-notes.md) against the linked original board log. It is not an Orin boot record.

For a real frame, fill this table before writing interop code:

| Boundary | Record |
|---|---|
| Allocation/export | API, BSP, exporter, dimensions, format, planes, stride, capacity and fd lifetime |
| Import/map | Consumer API/device, supported allocator/layout, mapping direction and error unwind |
| Producer completion | Exact dequeue/event/fence and clock/sequence metadata |
| Consumer execution | Input lease owner, submitted work and error path |
| CPU access | Completion/exclusion requirement plus START/END or API-specific cache maintenance |
| Reuse/free | Consumer completion, capture requeue, detach/unmap/reference-release ordering |

A Jetson CUDA/EGL path needs the matching NVIDIA import/sync APIs; generic Linux DMA-BUF semantics alone are insufficient. Qualcomm and Renesas require their own BSP/accelerator contracts. The companion records no device timings.

## Focused hardware follow-up

Build and exercise the module in a matching VM; perform real camera capture/replay comparison; validate DMA imports/fences on the selected BSP; boot a versioned image on disposable media; enable relevant diagnostics on an instrumented kernel. Record failures as failures. Broad offline/browser/release checks remain a separate project milestone.
