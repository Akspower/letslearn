# Read a published boot log

Source: [U-Boot v2024.07 documentation, HiKey960 board](https://docs.u-boot.org/en/v2024.07/board/hisilicon/hikey960.html), “Booting” example. The document version is not the version of the U-Boot binary in its historical log. This is a reading exercise, not a new local boot or an Orin boot log.

| Observed portion | Responsibility | What it does not establish |
|---|---|---|
| Trusted firmware prepares a transition out of its privileged stage | Early firmware handoff | That Linux has started |
| Loader banner, memory capacity and storage discovery | Loader initialization and device access | Correct camera configuration |
| Boot configuration selects a kernel and reads a DTB | Boot artifact selection | That the DT matches all peripherals |
| `Starting kernel ...` | Loader transfers control | That PID 1 or an application is running |
| `Booting Linux` and kernel machine identification | Kernel entry and early console output | Successful root mount, userspace or sensor streaming |

The example reports a missing loader environment file and continues. Do not label every error-looking line fatal without following subsequent events. The published excerpt does not establish a completed userspace boot. ROM selection, root filesystem and service readiness are separate responsibilities explained by the lesson, not invented lines appended to the source log.

Exercise: if Linux output stops before root mounting, separate storage-driver/configuration, root= selection, filesystem support, image integrity and console hypotheses. Capture the exact board/BSP/version before choosing commands. Do not flash this historical example to another board.
