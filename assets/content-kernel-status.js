window.STUDIO_LINUX_REVIEW.push(...[
  {
    "id": "SYSX-12",
    "title": "Boot ROM/bootloader/kernel/init, device tree/overlays, firmware",
    "scope": "Boot ROM/bootloader/kernel/init, device tree/overlays, firmware, rootfs/initramfs, systemd, kernel config/build/modules and cross toolchains",
    "lessons": [
      "boot-to-userspace"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Boot responsibility boundaries, published HiKey960 log interpretation, DT/overlays, firmware, initramfs/rootfs/PID1/systemd, kernel/module builds and cross-toolchain matching. Portable classifier executed; no local board boot.",
    "change": "Embedded Linux declared teaching scope delivered",
    "next": "Teaching material and bounded host/model evidence complete. Kernel-module execution, real boot/images, device DMA/V4L2 and instrumented-kernel validation are separate unexecuted extensions; no hardware/release acceptance is implied.",
    "sources": [
      [
        "Published HiKey960 boot example (v2024.07)",
        "https://docs.u-boot.org/en/v2024.07/board/hisilicon/hikey960.html"
      ],
      [
        "Linux device-tree model",
        "https://docs.kernel.org/devicetree/usage-model.html"
      ],
      [
        "Initial root filesystem",
        "https://docs.kernel.org/filesystems/ramfs-rootfs-initramfs.html"
      ],
      [
        "External modules",
        "https://docs.kernel.org/kbuild/modules.html"
      ],
      [
        "Service lifecycle",
        "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html"
      ]
    ],
    "evidence": [
      "project/linux-embedded-fixtures.json",
      "project/linux-embedded-compiler-results.json",
      "project/linux-embedded/native-results.json",
      "native/linux-embedded/README.md",
      "native/linux-embedded/boot-log-notes.md",
      "native/linux-embedded/driver/fw_counter.c",
      "native/linux-embedded/driver/fw_uapi.h",
      "native/linux-embedded/verify.py",
      "tests/kernel-labs.test.cjs"
    ]
  },
  {
    "id": "SYSX-13",
    "title": "Yocto recipes/layers/tasks/images, SDK/sysroot, Buildroot comparison",
    "scope": "Yocto recipes/layers/tasks/images, SDK/sysroot, Buildroot comparison, package dependencies, reproducible images and update/recovery concepts",
    "lessons": [
      "reproducible-image-contracts"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Yocto recipe/layer/task/image/SDK and dependency model; Buildroot comparison; reproducibility and bounded slot trials. Actual deterministic host archive exercise plus portable rollback model; no full BSP image build.",
    "change": "Embedded Linux declared teaching scope delivered",
    "next": "Teaching material and bounded host/model evidence complete. Kernel-module execution, real boot/images, device DMA/V4L2 and instrumented-kernel validation are separate unexecuted extensions; no hardware/release acceptance is implied.",
    "sources": [
      [
        "Yocto 5.0.12 build concepts",
        "https://docs.yoctoproject.org/5.0.12/overview-manual/concepts.html"
      ],
      [
        "Buildroot manual",
        "https://buildroot.org/downloads/manual/manual.html"
      ],
      [
        "Reproducible builds definition",
        "https://reproducible-builds.org/docs/definition/"
      ]
    ],
    "evidence": [
      "project/linux-embedded-fixtures.json",
      "project/linux-embedded-compiler-results.json",
      "project/linux-embedded/native-results.json",
      "native/linux-embedded/README.md",
      "native/linux-embedded/boot-log-notes.md",
      "native/linux-embedded/driver/fw_counter.c",
      "native/linux-embedded/driver/fw_uapi.h",
      "native/linux-embedded/verify.py",
      "tests/kernel-labs.test.cjs"
    ]
  },
  {
    "id": "SYSX-14",
    "title": "Kernel context/lifetime, uaccess, char devices/file operations",
    "scope": "Kernel context/lifetime, uaccess, char devices/file operations, ioctl ABI, device model/buses/probe/remove, devm, sysfs/debugfs and error paths",
    "lessons": [
      "driver-lifetime-and-uapi"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Kernel context, uaccess, character/file interface, fixed ioctl ABI, device/probe/remove, devm/sysfs/debugfs and cleanup. Original virtual-device module supplied and source-reviewed; shared ABI/validator compiled and exercised in 4103 host cases. Module itself not built/loaded.",
    "change": "Embedded Linux declared teaching scope delivered",
    "next": "Teaching material and bounded host/model evidence complete. Kernel-module execution, real boot/images, device DMA/V4L2 and instrumented-kernel validation are separate unexecuted extensions; no hardware/release acceptance is implied.",
    "sources": [
      [
        "ioctl ABI design",
        "https://docs.kernel.org/driver-api/ioctl.html"
      ],
      [
        "Miscellaneous devices",
        "https://docs.kernel.org/driver-api/misc_devices.html"
      ],
      [
        "Managed device resources",
        "https://docs.kernel.org/driver-api/driver-model/devres.html"
      ]
    ],
    "evidence": [
      "project/linux-embedded-fixtures.json",
      "project/linux-embedded-compiler-results.json",
      "project/linux-embedded/native-results.json",
      "native/linux-embedded/README.md",
      "native/linux-embedded/boot-log-notes.md",
      "native/linux-embedded/driver/fw_counter.c",
      "native/linux-embedded/driver/fw_uapi.h",
      "native/linux-embedded/verify.py",
      "tests/kernel-labs.test.cjs"
    ]
  },
  {
    "id": "SYSX-15",
    "title": "Kernel mutex/spinlock/atomic/refcount/RCU concepts, IRQ/threaded IRQ/workqueues, sleeping versus atomic contexts",
    "scope": "Kernel mutex/spinlock/atomic/refcount/RCU concepts, IRQ/threaded IRQ/workqueues, sleeping versus atomic contexts, wait queues and teardown races",
    "lessons": [
      "kernel-context-and-teardown"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Lock/context choices with PREEMPT_RT distinctions, atomic/refcount/RCU, IRQ/workqueues/waits and teardown. Real host worker interleaving exercised; portable context/lifetime model checked. No kernel concurrency instrumentation.",
    "change": "Embedded Linux declared teaching scope delivered",
    "next": "Teaching material and bounded host/model evidence complete. Kernel-module execution, real boot/images, device DMA/V4L2 and instrumented-kernel validation are separate unexecuted extensions; no hardware/release acceptance is implied.",
    "sources": [
      [
        "Kernel lock contexts and PREEMPT_RT",
        "https://docs.kernel.org/locking/locktypes.html"
      ],
      [
        "Workqueue lifecycle",
        "https://docs.kernel.org/core-api/workqueue.html"
      ],
      [
        "RCU overview",
        "https://docs.kernel.org/RCU/whatisRCU.html"
      ]
    ],
    "evidence": [
      "project/linux-embedded-fixtures.json",
      "project/linux-embedded-compiler-results.json",
      "project/linux-embedded/native-results.json",
      "native/linux-embedded/README.md",
      "native/linux-embedded/boot-log-notes.md",
      "native/linux-embedded/driver/fw_counter.c",
      "native/linux-embedded/driver/fw_uapi.h",
      "native/linux-embedded/verify.py",
      "tests/kernel-labs.test.cjs"
    ]
  },
  {
    "id": "SYSX-16",
    "title": "DMA coherent/streaming APIs, scatter-gather, mapping lifetime",
    "scope": "DMA coherent/streaming APIs, scatter-gather, mapping lifetime, DMA-BUF export/import, dma-fence/reservation, CPU access sync and IOMMU interaction",
    "lessons": [
      "dma-sharing-and-completion"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "DMA allocation/streaming direction, scatter-gather counts, mapping lifetime, DMA-BUF export/import, fences/reservations, CPU visibility/exclusion and IOMMU. Source-grounded contract ledger and live ordering model. Target interop remains unvalidated.",
    "change": "Embedded Linux declared teaching scope delivered",
    "next": "Teaching material and bounded host/model evidence complete. Kernel-module execution, real boot/images, device DMA/V4L2 and instrumented-kernel validation are separate unexecuted extensions; no hardware/release acceptance is implied.",
    "sources": [
      [
        "DMA address/direction and scatter-gather API",
        "https://docs.kernel.org/core-api/dma-api-howto.html"
      ],
      [
        "DMA-BUF sharing and synchronization",
        "https://docs.kernel.org/driver-api/dma-buf.html"
      ],
      [
        "Jetson r36.5 camera topology",
        "https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html"
      ]
    ],
    "evidence": [
      "project/linux-embedded-fixtures.json",
      "project/linux-embedded-compiler-results.json",
      "project/linux-embedded/native-results.json",
      "native/linux-embedded/README.md",
      "native/linux-embedded/boot-log-notes.md",
      "native/linux-embedded/driver/fw_counter.c",
      "native/linux-embedded/driver/fw_uapi.h",
      "native/linux-embedded/verify.py",
      "tests/kernel-labs.test.cjs"
    ]
  },
  {
    "id": "SYSX-17",
    "title": "Media controller/subdevices, V4L2 formats/controls/events, videobuf2 concepts",
    "scope": "Media controller/subdevices, V4L2 formats/controls/events, videobuf2 concepts, MMAP/USERPTR/DMA-BUF, planes/stride/timestamps and streaming lifecycle",
    "lessons": [
      "v4l2-buffer-lifecycle"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Media/subdevices, formats/controls/events, vb2 concepts, MMAP/USERPTR/DMABUF, planes/pitch/payload/sequence/time and teardown. Synthetic UYVY replay checks layout, wrap/gaps, early reuse, timeout and clean shutdown; no camera ioctl execution.",
    "change": "Embedded Linux declared teaching scope delivered",
    "next": "Teaching material and bounded host/model evidence complete. Kernel-module execution, real boot/images, device DMA/V4L2 and instrumented-kernel validation are separate unexecuted extensions; no hardware/release acceptance is implied.",
    "sources": [
      [
        "MMAP streaming",
        "https://docs.kernel.org/userspace-api/media/v4l/mmap.html"
      ],
      [
        "DMA-BUF import",
        "https://docs.kernel.org/userspace-api/media/v4l/dmabuf.html"
      ],
      [
        "Queue/dequeue ownership",
        "https://docs.kernel.org/userspace-api/media/v4l/vidioc-qbuf.html"
      ],
      [
        "videobuf2 framework",
        "https://docs.kernel.org/driver-api/media/v4l2-videobuf2.html"
      ]
    ],
    "evidence": [
      "project/linux-embedded-fixtures.json",
      "project/linux-embedded-compiler-results.json",
      "project/linux-embedded/native-results.json",
      "native/linux-embedded/README.md",
      "native/linux-embedded/boot-log-notes.md",
      "native/linux-embedded/driver/fw_counter.c",
      "native/linux-embedded/driver/fw_uapi.h",
      "native/linux-embedded/verify.py",
      "tests/kernel-labs.test.cjs"
    ]
  },
  {
    "id": "SYSX-18",
    "title": "Kernel/user observability: dmesg, journal, strace",
    "scope": "Kernel/user observability: dmesg, journal, strace, perf, ftrace, tracepoints, eBPF context, lockdep/KASAN/KCSAN/kmemleak where appropriate",
    "lessons": [
      "linux-evidence-and-diagnostics"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Question-to-tool selection for dmesg/journal/strace/perf/ftrace/tracepoints/eBPF/lockdep/KASAN/KCSAN/kmemleak and interpretation limits. Real host missing-path probe executed; strace attempted but blocked by ptrace policy and explicitly not credited as captured trace.",
    "change": "Embedded Linux declared teaching scope delivered",
    "next": "Teaching material and bounded host/model evidence complete. Kernel-module execution, real boot/images, device DMA/V4L2 and instrumented-kernel validation are separate unexecuted extensions; no hardware/release acceptance is implied.",
    "sources": [
      [
        "strace manual",
        "https://man7.org/linux/man-pages/man1/strace.1.html"
      ],
      [
        "Kernel ftrace",
        "https://docs.kernel.org/trace/ftrace.html"
      ],
      [
        "KASAN",
        "https://docs.kernel.org/dev-tools/kasan.html"
      ],
      [
        "KCSAN",
        "https://docs.kernel.org/dev-tools/kcsan.html"
      ],
      [
        "Kernel lock dependency validation",
        "https://docs.kernel.org/locking/lockdep-design.html"
      ]
    ],
    "evidence": [
      "project/linux-embedded-fixtures.json",
      "project/linux-embedded-compiler-results.json",
      "project/linux-embedded/native-results.json",
      "native/linux-embedded/README.md",
      "native/linux-embedded/boot-log-notes.md",
      "native/linux-embedded/driver/fw_counter.c",
      "native/linux-embedded/driver/fw_uapi.h",
      "native/linux-embedded/verify.py",
      "tests/kernel-labs.test.cjs"
    ]
  }
]);
