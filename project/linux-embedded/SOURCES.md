# Embedded Linux source review

Original teaching prose and examples; documentation anchors below are references, not copied manuals.

- [Published HiKey960 boot example (v2024.07)](https://docs.u-boot.org/en/v2024.07/board/hisilicon/hikey960.html)
- [Linux device-tree model](https://docs.kernel.org/devicetree/usage-model.html)
- [Initial root filesystem](https://docs.kernel.org/filesystems/ramfs-rootfs-initramfs.html)
- [External modules](https://docs.kernel.org/kbuild/modules.html)
- [Service lifecycle](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html)
- [Yocto 5.0.12 build concepts](https://docs.yoctoproject.org/5.0.12/overview-manual/concepts.html)
- [Buildroot manual](https://buildroot.org/downloads/manual/manual.html)
- [Reproducible builds definition](https://reproducible-builds.org/docs/definition/)
- [ioctl ABI design](https://docs.kernel.org/driver-api/ioctl.html)
- [Miscellaneous devices](https://docs.kernel.org/driver-api/misc_devices.html)
- [Managed device resources](https://docs.kernel.org/driver-api/driver-model/devres.html)
- [Kernel lock contexts and PREEMPT_RT](https://docs.kernel.org/locking/locktypes.html)
- [Workqueue lifecycle](https://docs.kernel.org/core-api/workqueue.html)
- [RCU overview](https://docs.kernel.org/RCU/whatisRCU.html)
- [DMA address/direction and scatter-gather API](https://docs.kernel.org/core-api/dma-api-howto.html)
- [DMA-BUF sharing and synchronization](https://docs.kernel.org/driver-api/dma-buf.html)
- [Jetson r36.5 camera topology](https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html)
- [MMAP streaming](https://docs.kernel.org/userspace-api/media/v4l/mmap.html)
- [DMA-BUF import](https://docs.kernel.org/userspace-api/media/v4l/dmabuf.html)
- [Queue/dequeue ownership](https://docs.kernel.org/userspace-api/media/v4l/vidioc-qbuf.html)
- [videobuf2 framework](https://docs.kernel.org/driver-api/media/v4l2-videobuf2.html)
- [strace manual](https://man7.org/linux/man-pages/man1/strace.1.html)
- [Kernel ftrace](https://docs.kernel.org/trace/ftrace.html)
- [KASAN](https://docs.kernel.org/dev-tools/kasan.html)
- [KCSAN](https://docs.kernel.org/dev-tools/kcsan.html)
- [Kernel lock dependency validation](https://docs.kernel.org/locking/lockdep-design.html)

Kernel file-operation declarations were also checked against Linux v6.12 include/linux/fs.h: https://raw.githubusercontent.com/torvalds/linux/v6.12/include/linux/fs.h . The module uses nonseekable_open and does not reference the removed no_llseek helper. A matching-kernel compile/load still has not been performed.

The published HiKey960 board log is historical even though its enclosing U-Boot documentation is versioned v2024.07. It is a log-reading exercise, not current board bring-up evidence. Yocto reference is pinned to5.0.12; the recipe sample is not an executed image build. NVIDIA r36.5 grounds GMSL camera topology only. Attempts to retrieve NvBufSurface API pages did not succeed, so no version-specific CUDA/EGL import behavior is claimed verified. strace.io/strace.html failed retrieval; the official strace site links to the man7 manual used here.

Native evidence separately records the ptrace restriction; no inaccessible or unexecuted tool is counted as a successful trace or device run. Source links are external and need internet access.
