window.STUDIO_LINUX_REVIEW=[
  {
    "id": "SYSX-01",
    "title": "Gates/Boolean logic, combinational/sequential logic, registers/ALU/control/datapath",
    "scope": "Gates/Boolean logic, combinational/sequential logic, registers/ALU/control/datapath, binary/hex/signed representations, fixed/floating point and endianness",
    "lessons": [
      "bits-gates-and-datapaths"
    ],
    "review": "Boolean gates/full-adder, combinational/sequential storage, register/ALU/control/datapath trace, signed/unsigned/hex, fixed/floating point and byte order. Executed complete 12-bit signed reference and adder truth table; no circuit synthesis/timing claimed.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "C++ integer representation and arithmetic",
        "https://eel.is/c++draft/basic.fundamental"
      ],
      [
        "ARM ABI data representations",
        "https://raw.githubusercontent.com/ARM-software/abi-aa/main/aapcs64/aapcs64.rst"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-02",
    "title": "ISA versus microarchitecture, load/store, addressing modes",
    "scope": "ISA versus microarchitecture, load/store, addressing modes, instruction formats, pipelines/hazards, forwarding, branch prediction, speculative/out-of-order execution and retirement",
    "lessons": [
      "instructions-and-pipeline-hazards"
    ],
    "review": "ISA versus implementation, instruction/addressing contracts, ideal pipeline, dependencies/forwarding, structural/control hazards, prediction/speculation/retirement. Executed explicitly additive five-stage model; no target CPI or compiler-produced AArch64 output claimed.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "ARM ABI register context",
        "https://raw.githubusercontent.com/ARM-software/abi-aa/main/aapcs64/aapcs64.rst"
      ],
      [
        "Compiler optimization documentation",
        "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-03",
    "title": "Cache levels/lines/associativity/replacement, write policies, misses",
    "scope": "Cache levels/lines/associativity/replacement, write policies, misses, false sharing, coherency versus consistency, bandwidth/latency and DRAM basics",
    "lessons": [
      "cache-lines-and-access-patterns"
    ],
    "review": "Cache lines/sets/ways/replacement and write policies, miss types, false sharing, coherence versus consistency, DRAM/bandwidth/latency. Executed cache model plus actual host linear/permuted-array benchmark with equal checksums and recorded timings; no isolated cache counter or target-board speed claim.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Linux memory-barrier and coherence concepts",
        "https://docs.kernel.org/core-api/wrappers/memory-barriers.html"
      ],
      [
        "GCC optimization and benchmark context",
        "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-04",
    "title": "Physical/virtual/DMA addresses, MMU/page tables/TLB, page faults",
    "scope": "Physical/virtual/DMA addresses, MMU/page tables/TLB, page faults, IOMMU, huge pages, pinned/managed/shared/unified memory and cache maintenance",
    "lessons": [
      "addresses-translation-and-dma"
    ],
    "review": "Virtual/physical/DMA address distinction, page tables/TLB/faults, IOMMU, contiguity, huge pages, pinned/managed/unified/shared terminology and cache-maintenance ownership. Executed bounded translation model; real mapping concepts source-checked without inventing device addresses.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Linux CPU/physical/DMA address guide",
        "https://docs.kernel.org/core-api/dma-api-howto.html"
      ],
      [
        "Linux page tables",
        "https://docs.kernel.org/mm/page_tables.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-05",
    "title": "ARM A/R/M profiles, AArch64 registers/calling convention, privilege levels/exceptions",
    "scope": "ARM A/R/M profiles, AArch64 registers/calling convention, privilege levels/exceptions, interrupt-controller concepts, barriers/weak ordering, NEON and capability-dependent extensions",
    "lessons": [
      "arm-abi-and-ordering"
    ],
    "review": "Arm A/R/M profiles, scalar AAPCS64 register/stack responsibilities, privilege/exception/interrupt concepts, ordering/barriers, NEON and optional extensions. Hand-written scalar ABI trace and portable lane arithmetic supplied; no AArch64 or NEON execution claimed.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Base AAPCS64 specification",
        "https://raw.githubusercontent.com/ARM-software/abi-aa/main/aapcs64/aapcs64.rst"
      ],
      [
        "Linux memory ordering",
        "https://docs.kernel.org/core-api/wrappers/memory-barriers.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-06",
    "title": "MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/accelerator roles, interconnect/DMA",
    "scope": "MCU/MPU/SoC, CPU/GPU/DSP/ISP/NPU/accelerator roles, interconnect/DMA, clocks/reset/PMIC, power domains, thermal/DVFS and real-time constraints",
    "lessons": [
      "soc-camera-to-accelerator"
    ],
    "review": "MCU/MPU/SoC and CPU/GPU/DSP/ISP/NPU roles, interconnect/DMA, clocks/reset/PMIC, power/DVFS/thermal constraints and real-time limits. Version-pinned NVIDIA Jetson r36.5 GMSL/CSI/VI architectural path explained; toy bottleneck reference executed, no module or board validation claimed.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Jetson r36.5 GMSL/virtual-channel architecture",
        "https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html"
      ],
      [
        "Linux DMA address/ownership foundations",
        "https://docs.kernel.org/core-api/dma-api-howto.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-07",
    "title": "Processes/threads/tasks, scheduling/preemption, priorities",
    "scope": "Processes/threads/tasks, scheduling/preemption, priorities, interrupts, context/mode switch, starvation, priority inversion, deadlock and RTOS concepts",
    "lessons": [
      "tasks-scheduling-and-inversion"
    ],
    "review": "Tasks/processes/threads, scheduling/preemption, priorities/interrupts, mode versus context switch, starvation/inversion/deadlock and RTOS concepts. Executed RR model and finite native workload CPU/elapsed measurement; no scheduler-policy manipulation or hard deadline proof.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Linux scheduling policies",
        "https://man7.org/linux/man-pages/man7/sched.7.html"
      ],
      [
        "Priority-inheritance mutex design",
        "https://docs.kernel.org/locking/rt-mutex-design.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-08",
    "title": "Memory protection, allocation/fragmentation, paging",
    "scope": "Memory protection, allocation/fragmentation, paging, copy-on-write, virtual mappings, filesystems/VFS, descriptors/open-file descriptions, buffering/page cache and I/O",
    "lessons": [
      "process-memory-and-open-files"
    ],
    "review": "Protection/allocation/fragmentation, paging/COW, mappings, VFS/page cache, descriptors/open-file descriptions and I/O buffering. Actual host fork/private write, exec exit, dup/shared offset, independent open and private/shared mapping behavior checked; durability not certified.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "fork and inherited state",
        "https://man7.org/linux/man-pages/man2/fork.2.html"
      ],
      [
        "dup and open-file descriptions",
        "https://man7.org/linux/man-pages/man2/dup.2.html"
      ],
      [
        "Memory mapping",
        "https://man7.org/linux/man-pages/man2/mmap.2.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-09",
    "title": "POSIX calls, errno, EINTR/partial I/O",
    "scope": "POSIX calls, errno, EINTR/partial I/O, blocking/nonblocking, poll/epoll, signals/masks/async-signal safety, wait/zombies, timerfd/eventfd and IPC",
    "lessons": [
      "syscalls-readiness-and-partial-io"
    ],
    "review": "POSIX returns/errno/EINTR/partial I/O, blocking/nonblocking poll/epoll, signals/masks/safe handling, wait/zombies, eventfd/timerfd concepts. Executed actual C++ pipe reads, nonblocking EAGAIN, readiness/EOF/eventfd and child reaping plus explicit EINTR replay. No actual timerfd or injected signal interruption execution claimed.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "read return/errno contracts",
        "https://man7.org/linux/man-pages/man2/read.2.html"
      ],
      [
        "epoll readiness",
        "https://man7.org/linux/man-pages/man7/epoll.7.html"
      ],
      [
        "Signal safety",
        "https://man7.org/linux/man-pages/man7/signal-safety.7.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-10",
    "title": "Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores",
    "scope": "Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores, Unix sockets/fd passing, network sockets, serialization and backpressure",
    "lessons": [
      "ipc-messages-and-shared-buffers"
    ],
    "review": "Pipes/FIFOs, POSIX/System V messages/shared memory, semaphores, Unix/network sockets, descriptor passing, framing/backpressure. Actual host pipe/socket/shared-mapping payload comparisons and SCM_RIGHTS offset checked; tiny timing scope and unexecuted alternatives are explicit.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Unix sockets and ancillary descriptors",
        "https://man7.org/linux/man-pages/man7/unix.7.html"
      ],
      [
        "POSIX shared memory",
        "https://man7.org/linux/man-pages/man7/shm_overview.7.html"
      ],
      [
        "System V IPC",
        "https://man7.org/linux/man-pages/man7/sysvipc.7.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SYSX-11",
    "title": "Shell tokens/quoting/expansion, env/PATH, redirection/pipelines",
    "scope": "Shell tokens/quoting/expansion, env/PATH, redirection/pipelines, exit codes, jobs/signals, Bash arrays/functions/getopts/traps and robust scripts",
    "lessons": [
      "diagnostics-script-contracts"
    ],
    "review": "Integrated Bash diagnostic workflow: shell/argument/env concepts, getopts, arrays/functions/traps, explicit status and bounded execution. Actual filenames-with-spaces, option rejection, injected failure, retained report and cleanup checked; language details expanded by three dedicated shell lessons.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Bash language and builtins",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "GNU coreutils conventions",
        "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SHELL-01",
    "title": "Shell language foundations",
    "scope": "Command lookup, PATH, quoting, expansion, arguments, environment, globs and POSIX/Bash distinctions",
    "lessons": [
      "shell-words-and-expansion"
    ],
    "review": "Command lookup/PATH, quoting and expansion, arguments/env/globs, empty values and POSIX/Bash distinctions. Actual argument/environment fixtures checked; browser preview deliberately covers only its stated simple splitting cases.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Bash expansion and quoting",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "POSIX shell language",
        "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SHELL-02",
    "title": "Pipelines and jobs",
    "scope": "Redirection, pipes, exit status, subshells, jobs, signals, permissions and GNU/BSD differences",
    "lessons": [
      "pipelines-redirection-and-jobs"
    ],
    "review": "Redirection order, pipes/status, subshells/jobs/wait/signals, permissions and GNU/BSD portability. Actual two redirection orders, default/pipefail, subshell state and failing background job wait checked; no interactive job-control session claimed.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Bash pipelines/redirections",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "Signal overview",
        "https://man7.org/linux/man-pages/man7/signal.7.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  },
  {
    "id": "SHELL-03",
    "title": "Reliable engineering scripts",
    "scope": "Arrays/functions, loops, error handling, temporary files, traps, retries and repeatable build/log workflows",
    "lessons": [
      "scripts-with-cleanup-and-bounds"
    ],
    "review": "Arrays/functions/loops, explicit error handling, private temporary files, cleanup traps, retry bounds and repeatable publication workflow. Actual diagnose.sh success/failure/cleanup checked; same-filesystem rename distinguished from durability and SIGKILL limitations.",
    "change": "Fourteen Linux/architecture/shell foundation teaching scopes accepted with bounded evidence",
    "gates": [
      true,
      true,
      true,
      true
    ],
    "next": "Declared foundation scope accepted. Embedded boot/build/driver/DMA/V4L2/diagnostics topics SYSX-12–18 remain separate, unaccepted work; hardware, broad browser/offline and release checks are not implied.",
    "sources": [
      [
        "Bash execution, traps and errexit",
        "https://www.gnu.org/software/bash/manual/bash.html"
      ],
      [
        "GNU mktemp and file operations",
        "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      ]
    ],
    "evidence": [
      "native/linux-foundations/verify.py",
      "native/linux-foundations/access_benchmark.cpp",
      "native/linux-foundations/pipe_io.cpp",
      "native/linux-foundations/diagnose.sh",
      "project/linux-foundations/native-results.json",
      "project/linux-foundations-fixtures.json",
      "project/linux-foundations-compiler-results.json",
      "tests/linux-foundations.test.cjs"
    ]
  }
];
