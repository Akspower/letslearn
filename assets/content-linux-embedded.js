window.STUDIO_DATA.lessons.push(...[
  {
    "id": "boot-to-userspace",
    "number": "1",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-12",
    "title": "Follow a boot across responsibility boundaries.",
    "subtitle": "ROM, bootloader, device tree, kernel, root filesystem and services.",
    "time": "30 min",
    "tag": "Linux · Boot, drivers and media",
    "keywords": "SYSX-12 boot-to-userspace Follow a boot across responsibility boundaries. ROM, bootloader, device tree, kernel, root filesystem and services.",
    "file": "boot_to_userspace.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::string stage(const std::string& s){\n if(s.find(\"U-Boot\")!=std::string::npos)return \"loader\";\n if(s.find(\"Starting kernel\")!=std::string::npos)return \"handoff\";\n if(s.find(\"Booting Linux\")!=std::string::npos)return \"kernel\";\n if(s.find(\"PID1 ready\")!=std::string::npos)return \"userspace\";\n return \"unknown\";\n}\nint main(){for(const auto& s:{\"U-Boot replay\",\"Starting kernel replay\",\"Booting Linux replay\",\"PID1 ready replay\",\"camera timeout\"})std::cout<<stage(s)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Boot is a sequence of handoffs. Early firmware selects and prepares a boot path; a loader provides a kernel and hardware description; the kernel initializes execution and starts userspace. Diagnose the last observed boundary before changing the next component.</p>",
    "understand": "<h3>Analogy: opening a factory</h3><p>Security opens the building, maintenance brings up power, the supervisor assigns stations, and workers start production. These roles resemble firmware, bootloader, kernel and services. The analogy stops at trust and privilege: secure boot cryptographically checks particular artifacts, and every SoC has its own chain.</p><h3>ROM, firmware and loader</h3><p>Boot ROM is supplied in silicon and follows the SoC’s documented selection/recovery rules. A small loader may establish DRAM before loading larger firmware. Trusted firmware, a secure monitor, UEFI or U-Boot can participate; not every board uses all of them. Firmware loaded later by a peripheral driver is a different artifact from early boot firmware. Capture serial output and preserve the known-good image before diagnosis. Lack of serial output can mean console configuration, not necessarily an unexecuted ROM.</p><h3>Read a real board log</h3><p>The linked U-Boot v2024.07 HiKey960 documentation contains a published board boot example. Its loader identifies memory and selects the image/device tree; the marker Starting kernel is the loader’s handoff, and Booting Linux is early kernel output. These are observations from the published example, not a run on this workstation. Boot ROM and PID 1 success cannot be inferred from those two lines. Open native/linux-embedded/boot-log-notes.md for the annotated boundaries. The editable C++ classifies a small original replay and deliberately returns unknown for unrelated lines.</p><h3>Device tree is a hardware description</h3><p>DTS source is compiled into a DTB. compatible strings participate in driver matching; reg describes bus-addressed resources; clocks, resets, interrupt parents and phandles connect dependencies. Node status and pin control can determine whether a device is usable. A DT overlay changes a base tree under binding and loader constraints; it does not supply a missing driver or repair wiring. Use the correct board revision and binding schema. Firmware/ACPI-enumerated platforms can describe hardware differently.</p><h3>Kernel, initramfs and root filesystem</h3><p>The kernel needs access to the storage and filesystem containing userspace. An initramfs is an unpacked archive in the initial root filesystem and can provide an /init program, drivers and tools for discovering the final root. It differs from a legacy block-device initrd. Early userspace can switch to the real root and exec the final init. A missing root driver, wrong root= argument, bad executable interpreter, missing dynamic loader or missing /init can each stop a different stage. A mounted root does not prove application readiness.</p><h3>systemd and application readiness</h3><p>PID 1 may be systemd or another init. A service unit names a process and its lifecycle. After= orders start jobs but does not itself pull another unit in; Wants=/Requires= express dependencies with different failure relationships. Type=simple process creation does not prove a camera is ready. A program supporting Type=notify can signal readiness after initialization; otherwise design explicit health checks. Restart policy needs bounded failure handling and logs. The host example service is illustrative and is not enabled by the verifier.</p><h3>Build and deploy the matching artifacts</h3><p>Pin kernel/BSP source, configuration, toolchain and module symbol versions. ARCH=arm64 and an appropriate CROSS_COMPILE prefix select a cross build when supported by that tree. An SDK sysroot supplies target headers/libraries, not host ones. External modules use the kernel build tree through kbuild; modules_prepare alone does not produce Module.symvers when versioned symbols require it. Image, DTB, modules and firmware must match the BSP’s deployment mechanism. Copying a .ko is not enough when its ABI, signature or dependency set is wrong. Never reuse generic flash commands across boards.</p>",
    "deep": "<h3>Analogy: opening a factory</h3><p>Security opens the building, maintenance brings up power, the supervisor assigns stations, and workers start production. These roles resemble firmware, bootloader, kernel and services. The analogy stops at trust and privilege: secure boot cryptographically checks particular artifacts, and every SoC has its own chain.</p><h3>ROM, firmware and loader</h3><p>Boot ROM is supplied in silicon and follows the SoC’s documented selection/recovery rules. A small loader may establish DRAM before loading larger firmware. Trusted firmware, a secure monitor, UEFI or U-Boot can participate; not every board uses all of them. Firmware loaded later by a peripheral driver is a different artifact from early boot firmware. Capture serial output and preserve the known-good image before diagnosis. Lack of serial output can mean console configuration, not necessarily an unexecuted ROM.</p><h3>Read a real board log</h3><p>The linked U-Boot v2024.07 HiKey960 documentation contains a published board boot example. Its loader identifies memory and selects the image/device tree; the marker Starting kernel is the loader’s handoff, and Booting Linux is early kernel output. These are observations from the published example, not a run on this workstation. Boot ROM and PID 1 success cannot be inferred from those two lines. Open native/linux-embedded/boot-log-notes.md for the annotated boundaries. The editable C++ classifies a small original replay and deliberately returns unknown for unrelated lines.</p><h3>Device tree is a hardware description</h3><p>DTS source is compiled into a DTB. compatible strings participate in driver matching; reg describes bus-addressed resources; clocks, resets, interrupt parents and phandles connect dependencies. Node status and pin control can determine whether a device is usable. A DT overlay changes a base tree under binding and loader constraints; it does not supply a missing driver or repair wiring. Use the correct board revision and binding schema. Firmware/ACPI-enumerated platforms can describe hardware differently.</p><h3>Kernel, initramfs and root filesystem</h3><p>The kernel needs access to the storage and filesystem containing userspace. An initramfs is an unpacked archive in the initial root filesystem and can provide an /init program, drivers and tools for discovering the final root. It differs from a legacy block-device initrd. Early userspace can switch to the real root and exec the final init. A missing root driver, wrong root= argument, bad executable interpreter, missing dynamic loader or missing /init can each stop a different stage. A mounted root does not prove application readiness.</p><h3>systemd and application readiness</h3><p>PID 1 may be systemd or another init. A service unit names a process and its lifecycle. After= orders start jobs but does not itself pull another unit in; Wants=/Requires= express dependencies with different failure relationships. Type=simple process creation does not prove a camera is ready. A program supporting Type=notify can signal readiness after initialization; otherwise design explicit health checks. Restart policy needs bounded failure handling and logs. The host example service is illustrative and is not enabled by the verifier.</p><h3>Build and deploy the matching artifacts</h3><p>Pin kernel/BSP source, configuration, toolchain and module symbol versions. ARCH=arm64 and an appropriate CROSS_COMPILE prefix select a cross build when supported by that tree. An SDK sysroot supplies target headers/libraries, not host ones. External modules use the kernel build tree through kbuild; modules_prepare alone does not produce Module.symvers when versioned symbols require it. Image, DTB, modules and firmware must match the BSP’s deployment mechanism. Copying a .ko is not enough when its ABI, signature or dependency set is wrong. Never reuse generic flash commands across boards.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs deterministic image packaging, concurrent teardown, ioctl ABI checks and a synthetic capture replay. <a href=\"native/linux-embedded/README.md\">Native lab instructions</a> · <a href=\"native/linux-embedded/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Kernel module source is supplied separately for an isolated Linux lab; module loading, device DMA and camera capture are not performed by these models.</p></div><h3>Predict → modify → verify</h3><p>The last serial line is the loader handoff; no Linux console appears. Which two hypotheses should you check before editing a systemd service?</p><details><summary>Worked answer</summary><p>Check the kernel image/entry/DTB handoff and the kernel console/early console configuration for the exact board. PID 1 and its service units have not been observed. Also inspect whether a later boot log exists on a different console; missing text alone does not prove the kernel never ran.</p></details>",
    "prerequisites": [
      "soc-camera-to-accelerator"
    ],
    "cards": [
      [
        "Can a boot marker prove the next stage completed?",
        "A handoff marker proves only that the reporting stage reached that point."
      ],
      [
        "DTB versus driver?",
        "DTB describes resources and matching information; driver code implements operations."
      ],
      [
        "After= means dependency?",
        "It orders units already in the transaction; Wants/Requires express additional relationships."
      ],
      [
        "The last serial line is the loader handoff; no Linux console appears. Which two hypotheses should you check before editing a systemd service?",
        "Check the kernel image/entry/DTB handoff and the kernel console/early console configuration for the exact board. PID 1 and its service units have not been observed. Also inspect whether a later boot log exists on a different console; missing text alone does not prove the kernel never ran."
      ]
    ],
    "quiz": {
      "q": "The loader reports its kernel handoff, then the console is silent. What is established?",
      "options": [
        "PID 1 failed to start its service",
        "The loader reached its handoff; kernel/console behavior still needs evidence",
        "The camera driver is missing"
      ],
      "answer": 1,
      "why": "A loader marker does not establish later kernel or userspace success."
    },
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
    "scenarios": [
      {
        "id": "boot-to-userspace-trace",
        "title": "Follow the checked calculation",
        "file": "boot_to_userspace.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::string stage(const std::string& s){\n if(s.find(\"U-Boot\")!=std::string::npos)return \"loader\";\n if(s.find(\"Starting kernel\")!=std::string::npos)return \"handoff\";\n if(s.find(\"Booting Linux\")!=std::string::npos)return \"kernel\";\n if(s.find(\"PID1 ready\")!=std::string::npos)return \"userspace\";\n return \"unknown\";\n}\nint main(){for(const auto& s:{\"U-Boot replay\",\"Starting kernel replay\",\"Booting Linux replay\",\"PID1 ready replay\",\"camera timeout\"})std::cout<<stage(s)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "loader\nhandoff\nkernel\nuserspace\nunknown\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Boot is a sequence of handoffs. Early firmware selects and prepares a boot path; a loader provides a kernel and hardware description; the kernel initializes execution and starts userspace. Diagnose the last observed boundary before changing the next component."
          },
          {
            "label": "Change",
            "detail": "The last serial line is the loader handoff; no Linux console appears. Which two hypotheses should you check before editing a systemd service?"
          },
          {
            "label": "Reason",
            "detail": "Check the kernel image/entry/DTB handoff and the kernel console/early console configuration for the exact board. PID 1 and its service units have not been observed. Also inspect whether a later boot log exists on a different console; missing text alone does not prove the kernel never ran."
          },
          {
            "label": "Boundary",
            "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Boot is a sequence of handoffs. Early firmware selects and prepares a boot path; a loader provides a kernel and hardware description; the kernel initializes execution and starts userspace. Diagnose the last observed boundary before changing the next component."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "The last serial line is the loader handoff; no Linux console appears. Which two hypotheses should you check before editing a systemd service?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Check the kernel image/entry/DTB handoff and the kernel console/early console configuration for the exact board. PID 1 and its service units have not been observed. Also inspect whether a later boot log exists on a different console; missing text alone does not prove the kernel never ran."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "reproducible-image-contracts",
    "number": "2",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-13",
    "title": "An image is the result of declared inputs.",
    "subtitle": "Yocto, Buildroot, task graphs, SDKs, dependencies and recoverable updates.",
    "time": "30 min",
    "tag": "Linux · Boot, drivers and media",
    "keywords": "SYSX-13 reproducible-image-contracts An image is the result of declared inputs. Yocto, Buildroot, task graphs, SDKs, dependencies and recoverable updates.",
    "file": "reproducible_image_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Slots { char good='A',trial='B'; int tries=0; bool confirmed=false;\n char boot(){if(confirmed)return trial;return tries++<2?trial:good;}\n void health(bool ok){if(ok){confirmed=true;good=trial;}}\n};\nint main(){Slots s;for(int i=0;i<3;++i){char slot=s.boot();s.health(false);std::cout<<\"boot \"<<i+1<<\" slot \"<<slot<<'\\n';}Slots t;std::cout<<\"trial \"<<t.boot()<<'\\n';t.health(true);std::cout<<\"confirmed \"<<t.boot()<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A reproducible build fixes source, configuration, tools and relevant environment. Yocto uses metadata and tasks to produce packages/images; Buildroot assembles an embedded system from its selected configuration. A checksum verifies bytes, while a signature authenticates an expected origin.</p>",
    "understand": "<h3>Analogy: recipe, kitchen and packed meal</h3><p>Source revisions are ingredients, the toolchain is the kitchen, build tasks are the recipe, and the root filesystem is the packed meal. A layer organizes related recipes and policy. The analogy misses dependency graphs and hidden environment inputs: identical ingredient names are not enough if their revisions or tools differ.</p><h3>Yocto vocabulary without confusion</h3><p>BitBake parses metadata and executes a dependency graph. A .bb recipe describes fetching, patching, configuring, compiling, installing and packaging one component; .bbappend extends a matching recipe. Layers group metadata and declare compatibility. MACHINE selects hardware-specific configuration; DISTRO defines distribution policy; an image recipe selects installed packages. A recipe can emit several packages. Pin source revisions and checksums instead of treating a moving branch as a fixed input.</p><h3>Tasks and dependencies</h3><p>do_fetch obtains source, do_unpack/do_patch prepare it, do_configure/do_compile build it, and do_install stages files under the recipe’s destination before packaging. DEPENDS describes build-time recipe dependencies; RDEPENDS for a package describes runtime package needs. A native build tool runs on the build machine; its output may be consumed by a target recipe. Missing target headers can be a sysroot/dependency error rather than a compiler bug. Inspect task logs and expanded metadata before deleting all caches.</p><h3>SDK, sysroot and cache</h3><p>An SDK gives an application developer matching tools, headers and libraries. Source its environment script and inspect the compiler’s target and sysroot. Accidentally finding /usr/include from the host can create false success. Shared-state reuse accelerates tasks whose relevant signatures match; a cache hit is not independent proof of bit reproducibility or correctness. Preserve package manifests, source/license manifests, configuration and build provenance with the image.</p><h3>Where Buildroot differs</h3><p>Buildroot’s configuration selects toolchain, kernel, bootloader, packages and root filesystem images. br2-external keeps project additions separate. It is often simpler for a bounded appliance image, whereas Yocto provides a more extensive metadata/package/policy framework. This is a workflow distinction, not a rule that one is always faster or smaller. After substantial configuration changes, follow the manual’s rebuild guidance; an incremental tree can retain removed files. Package installation in a running target is not the same as regenerating the root image.</p><h3>A repeatable host exercise</h3><p>The companion creates an original tiny rootfs-shaped tar with a version file and executable script. Sorted paths, fixed owners, permissions and mtime make two builds byte-identical. Changing the version changes SHA-256. This is an archive exercise, not a bootable Linux image or an executed Yocto/Buildroot build. The supplied recipe and service examples show placement and dependencies; use an actual pinned BSP build to validate the integrated image.</p><h3>Update and recovery are a state machine</h3><p>Write and verify an inactive slot, select it for a bounded trial, and mark it good only after meaningful health checks. Failed trials return to the prior good slot. Persist update metadata with power-loss-aware ordering; the browser model does not emulate torn writes. Rootfs rollback can still fail if shared application data was migrated incompatibly. Signatures, anti-rollback policy, secure boot and recovery access have distinct responsibilities. Test interrupted writes and unsuccessful boot on disposable target media before deployment.</p>",
    "deep": "<h3>Analogy: recipe, kitchen and packed meal</h3><p>Source revisions are ingredients, the toolchain is the kitchen, build tasks are the recipe, and the root filesystem is the packed meal. A layer organizes related recipes and policy. The analogy misses dependency graphs and hidden environment inputs: identical ingredient names are not enough if their revisions or tools differ.</p><h3>Yocto vocabulary without confusion</h3><p>BitBake parses metadata and executes a dependency graph. A .bb recipe describes fetching, patching, configuring, compiling, installing and packaging one component; .bbappend extends a matching recipe. Layers group metadata and declare compatibility. MACHINE selects hardware-specific configuration; DISTRO defines distribution policy; an image recipe selects installed packages. A recipe can emit several packages. Pin source revisions and checksums instead of treating a moving branch as a fixed input.</p><h3>Tasks and dependencies</h3><p>do_fetch obtains source, do_unpack/do_patch prepare it, do_configure/do_compile build it, and do_install stages files under the recipe’s destination before packaging. DEPENDS describes build-time recipe dependencies; RDEPENDS for a package describes runtime package needs. A native build tool runs on the build machine; its output may be consumed by a target recipe. Missing target headers can be a sysroot/dependency error rather than a compiler bug. Inspect task logs and expanded metadata before deleting all caches.</p><h3>SDK, sysroot and cache</h3><p>An SDK gives an application developer matching tools, headers and libraries. Source its environment script and inspect the compiler’s target and sysroot. Accidentally finding /usr/include from the host can create false success. Shared-state reuse accelerates tasks whose relevant signatures match; a cache hit is not independent proof of bit reproducibility or correctness. Preserve package manifests, source/license manifests, configuration and build provenance with the image.</p><h3>Where Buildroot differs</h3><p>Buildroot’s configuration selects toolchain, kernel, bootloader, packages and root filesystem images. br2-external keeps project additions separate. It is often simpler for a bounded appliance image, whereas Yocto provides a more extensive metadata/package/policy framework. This is a workflow distinction, not a rule that one is always faster or smaller. After substantial configuration changes, follow the manual’s rebuild guidance; an incremental tree can retain removed files. Package installation in a running target is not the same as regenerating the root image.</p><h3>A repeatable host exercise</h3><p>The companion creates an original tiny rootfs-shaped tar with a version file and executable script. Sorted paths, fixed owners, permissions and mtime make two builds byte-identical. Changing the version changes SHA-256. This is an archive exercise, not a bootable Linux image or an executed Yocto/Buildroot build. The supplied recipe and service examples show placement and dependencies; use an actual pinned BSP build to validate the integrated image.</p><h3>Update and recovery are a state machine</h3><p>Write and verify an inactive slot, select it for a bounded trial, and mark it good only after meaningful health checks. Failed trials return to the prior good slot. Persist update metadata with power-loss-aware ordering; the browser model does not emulate torn writes. Rootfs rollback can still fail if shared application data was migrated incompatibly. Signatures, anti-rollback policy, secure boot and recovery access have distinct responsibilities. Test interrupted writes and unsuccessful boot on disposable target media before deployment.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs deterministic image packaging, concurrent teardown, ioctl ABI checks and a synthetic capture replay. <a href=\"native/linux-embedded/README.md\">Native lab instructions</a> · <a href=\"native/linux-embedded/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Kernel module source is supplied separately for an isolated Linux lab; module loading, device DMA and camera capture are not performed by these models.</p></div><h3>Predict → modify → verify</h3><p>Slot A is good. A verified candidate in B starts but fails health checks twice; the trial limit is two. Which slot should boot next, and why is hashing insufficient?</p><details><summary>Worked answer</summary><p>Return to A without marking B good. A matching hash only establishes the expected bytes against a trusted expected digest; it does not show boot health, authenticate an untrusted manifest, or prove shared data remains compatible.</p></details>",
    "prerequisites": [
      "boot-to-userspace"
    ],
    "cards": [
      [
        "What belongs in a reproducible build contract?",
        "Source revisions, configuration, toolchain and relevant environment must be fixed."
      ],
      [
        "DEPENDS versus RDEPENDS?",
        "Build-time recipe prerequisites versus installed package runtime requirements."
      ],
      [
        "Is an archive exercise a Yocto image build?",
        "No. It verifies controlled packaging inputs, not an entire BSP/toolchain/rootfs pipeline."
      ],
      [
        "Slot A is good. A verified candidate in B starts but fails health checks twice; the trial limit is two. Which slot should boot next, and why is hashing insufficient?",
        "Return to A without marking B good. A matching hash only establishes the expected bytes against a trusted expected digest; it does not show boot health, authenticate an untrusted manifest, or prove shared data remains compatible."
      ]
    ],
    "quiz": {
      "q": "Two failed B-slot trials reached the limit; A is the prior good slot. What follows?",
      "options": [
        "Mark B good because its hash matches",
        "Erase both slots",
        "Boot A under this trial policy"
      ],
      "answer": 2,
      "why": "Health confirmation and integrity checks answer different questions."
    },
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
    "scenarios": [
      {
        "id": "reproducible-image-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "reproducible_image_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Slots { char good='A',trial='B'; int tries=0; bool confirmed=false;\n char boot(){if(confirmed)return trial;return tries++<2?trial:good;}\n void health(bool ok){if(ok){confirmed=true;good=trial;}}\n};\nint main(){Slots s;for(int i=0;i<3;++i){char slot=s.boot();s.health(false);std::cout<<\"boot \"<<i+1<<\" slot \"<<slot<<'\\n';}Slots t;std::cout<<\"trial \"<<t.boot()<<'\\n';t.health(true);std::cout<<\"confirmed \"<<t.boot()<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "boot 1 slot B\nboot 2 slot B\nboot 3 slot A\ntrial B\nconfirmed B\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A reproducible build fixes source, configuration, tools and relevant environment. Yocto uses metadata and tasks to produce packages/images; Buildroot assembles an embedded system from its selected configuration. A checksum verifies bytes, while a signature authenticates an expected origin."
          },
          {
            "label": "Change",
            "detail": "Slot A is good. A verified candidate in B starts but fails health checks twice; the trial limit is two. Which slot should boot next, and why is hashing insufficient?"
          },
          {
            "label": "Reason",
            "detail": "Return to A without marking B good. A matching hash only establishes the expected bytes against a trusted expected digest; it does not show boot health, authenticate an untrusted manifest, or prove shared data remains compatible."
          },
          {
            "label": "Boundary",
            "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A reproducible build fixes source, configuration, tools and relevant environment. Yocto uses metadata and tasks to produce packages/images; Buildroot assembles an embedded system from its selected configuration. A checksum verifies bytes, while a signature authenticates an expected origin."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Slot A is good. A verified candidate in B starts but fails health checks twice; the trial limit is two. Which slot should boot next, and why is hashing insufficient?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Return to A without marking B good. A matching hash only establishes the expected bytes against a trusted expected digest; it does not show boot health, authenticate an untrusted manifest, or prove shared data remains compatible."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "driver-lifetime-and-uapi",
    "number": "3",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-14",
    "title": "A driver interface must survive errors and open handles.",
    "subtitle": "Character devices, uaccess, fixed ABI, probe/remove and resource ownership.",
    "time": "30 min",
    "tag": "Linux · Boot, drivers and media",
    "keywords": "SYSX-14 driver-lifetime-and-uapi A driver interface must survive errors and open handles. Character devices, uaccess, fixed ABI, probe/remove and resource ownership.",
    "file": "driver_lifetime_and_uapi.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Request { std::uint32_t value; std::array<std::uint32_t,3> reserved; };\nstatic_assert(sizeof(Request)==16,\"ABI model size\");\nbool valid(const Request& r){return r.value<=4095 && std::all_of(r.reserved.begin(),r.reserved.end(),[](auto x){return x==0;});}\nint main(){std::uint32_t state=3;for(auto r:{Request{7,{0,0,0}},Request{4096,{0,0,0}},Request{8,{0,1,0}}}){bool ok=valid(r);if(ok)state=r.value;std::cout<<\"accepted \"<<ok<<\" state \"<<state<<'\\n';}}\n",
    "quick": "<h3>Recall in one minute</h3><p>A driver coordinates kernel objects and hardware under explicit lifetimes. Userspace pointers need uaccess helpers. Publish an interface only after initialization; reject new work during removal; keep storage alive until all existing users and callbacks have finished.</p>",
    "understand": "<h3>Analogy: a service counter with numbered tickets</h3><p>A device node is a counter and an open file is a ticket to its service. Closing the counter to new customers does not erase tickets already issued. Kernel object lifetime is stricter than the analogy: callbacks can run concurrently and stale memory can corrupt the system.</p><h3>Device, driver, bus and probe</h3><p>A bus matches a device to a driver using its own identity rules: PCI/USB enumeration, platform firmware descriptions or another mechanism. Probe acquires resources and initializes hardware; deferred probe can wait for suppliers. Remove makes the device unavailable and quiesces activity. A character device exposes file operations, but is not itself the entire hardware model. misc_register is convenient for a small virtual character device; production hardware usually belongs to an existing subsystem with established ABI.</p><h3>Read, write and user memory</h3><p>read/write callbacks receive userspace pointers and byte counts. Validate lengths and offsets, and handle partial transfers deliberately. copy_from_user/copy_to_user return bytes not copied rather than a negative errno; convert failure appropriately. They can fault/sleep in ordinary usage, so do not invoke them under a raw spinlock or hard IRQ. A successful address-range check does not pin a buffer or make a user pointer permanent. Copy an input snapshot, validate it, then commit under the appropriate lock.</p><h3>A small ioctl contract</h3><p>The supplied fw_uapi.h uses a 16-byte structure of four __u32 fields: value plus three reserved zeros. There are separate GET and SET commands; _IOR/_IOW take the type, not sizeof(type). Reject unknown commands with ENOTTY and nonzero reserved fields or value above 4095 with EINVAL. Copy errors are EFAULT. Fixed-width fields avoid native long/pointer layout dependencies, but compatibility also needs explicit command/structure review and a compat handler. Initialize the whole output so padding or reserved data cannot disclose kernel memory.</p><h3>Controlled implementation</h3><p>native/linux-embedded/driver/fw_counter.c is an original miscellaneous-device module with mutex-protected state, bounded SET, snapshot GET, compatibility forwarding and reverse unregister cleanup. It has no DMA, IRQ or hotplug hardware. file_operations.owner pins this module while files are open under normal unload rules. The host selftest compiles the shared UAPI and exercises the same pure validation function; it does not execute copy_to_user or load the module. Build/load instructions and an optional device client are supplied for an isolated matching-kernel lab.</p><h3>Managed resources are not an async lifetime proof</h3><p>devm helpers bind releases to device detach/error cleanup. They do not automatically stop DMA, cancel work or preserve memory behind an open file after hardware removal. For a hotpluggable driver, separate device availability from object reference lifetime: mark dying, prevent new submissions, stop producers, synchronize callbacks, wake blocked users, and release the object on its final reference. Unwind probe failures in reverse acquisition order and publish user-visible access last.</p><h3>Choose the right interface</h3><p>sysfs is for documented device attributes with small, coherent semantics. debugfs is for diagnostics and is not a stable userspace ABI. A large binary stream belongs in an established subsystem or explicit file interface. Keep register poking and unrestricted physical addresses out of a generic public ioctl. Review permissions, lengths, arithmetic overflow, 32/64-bit compatibility and the behavior of open descriptors across removal; those are part of interface design, not afterthoughts.</p>",
    "deep": "<h3>Analogy: a service counter with numbered tickets</h3><p>A device node is a counter and an open file is a ticket to its service. Closing the counter to new customers does not erase tickets already issued. Kernel object lifetime is stricter than the analogy: callbacks can run concurrently and stale memory can corrupt the system.</p><h3>Device, driver, bus and probe</h3><p>A bus matches a device to a driver using its own identity rules: PCI/USB enumeration, platform firmware descriptions or another mechanism. Probe acquires resources and initializes hardware; deferred probe can wait for suppliers. Remove makes the device unavailable and quiesces activity. A character device exposes file operations, but is not itself the entire hardware model. misc_register is convenient for a small virtual character device; production hardware usually belongs to an existing subsystem with established ABI.</p><h3>Read, write and user memory</h3><p>read/write callbacks receive userspace pointers and byte counts. Validate lengths and offsets, and handle partial transfers deliberately. copy_from_user/copy_to_user return bytes not copied rather than a negative errno; convert failure appropriately. They can fault/sleep in ordinary usage, so do not invoke them under a raw spinlock or hard IRQ. A successful address-range check does not pin a buffer or make a user pointer permanent. Copy an input snapshot, validate it, then commit under the appropriate lock.</p><h3>A small ioctl contract</h3><p>The supplied fw_uapi.h uses a 16-byte structure of four __u32 fields: value plus three reserved zeros. There are separate GET and SET commands; _IOR/_IOW take the type, not sizeof(type). Reject unknown commands with ENOTTY and nonzero reserved fields or value above 4095 with EINVAL. Copy errors are EFAULT. Fixed-width fields avoid native long/pointer layout dependencies, but compatibility also needs explicit command/structure review and a compat handler. Initialize the whole output so padding or reserved data cannot disclose kernel memory.</p><h3>Controlled implementation</h3><p>native/linux-embedded/driver/fw_counter.c is an original miscellaneous-device module with mutex-protected state, bounded SET, snapshot GET, compatibility forwarding and reverse unregister cleanup. It has no DMA, IRQ or hotplug hardware. file_operations.owner pins this module while files are open under normal unload rules. The host selftest compiles the shared UAPI and exercises the same pure validation function; it does not execute copy_to_user or load the module. Build/load instructions and an optional device client are supplied for an isolated matching-kernel lab.</p><h3>Managed resources are not an async lifetime proof</h3><p>devm helpers bind releases to device detach/error cleanup. They do not automatically stop DMA, cancel work or preserve memory behind an open file after hardware removal. For a hotpluggable driver, separate device availability from object reference lifetime: mark dying, prevent new submissions, stop producers, synchronize callbacks, wake blocked users, and release the object on its final reference. Unwind probe failures in reverse acquisition order and publish user-visible access last.</p><h3>Choose the right interface</h3><p>sysfs is for documented device attributes with small, coherent semantics. debugfs is for diagnostics and is not a stable userspace ABI. A large binary stream belongs in an established subsystem or explicit file interface. Keep register poking and unrestricted physical addresses out of a generic public ioctl. Review permissions, lengths, arithmetic overflow, 32/64-bit compatibility and the behavior of open descriptors across removal; those are part of interface design, not afterthoughts.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs deterministic image packaging, concurrent teardown, ioctl ABI checks and a synthetic capture replay. <a href=\"native/linux-embedded/README.md\">Native lab instructions</a> · <a href=\"native/linux-embedded/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Kernel module source is supplied separately for an isolated Linux lab; module loading, device DMA and camera capture are not performed by these models.</p></div><h3>Predict → modify → verify</h3><p>A SET request contains value=4096. Another request has value=7 and reserved[1]=1. What changes in the driver state? What does a failed output copy imply?</p><details><summary>Worked answer</summary><p>Both SET requests return EINVAL and preserve the previous state. A failed GET copy returns EFAULT; the snapshot operation does not change device state. The native validation checks exercise these boundaries, while bad-pointer behavior must be tested on the loaded kernel module.</p></details>",
    "prerequisites": [
      "process-memory-and-open-files"
    ],
    "cards": [
      [
        "When may an input be committed?",
        "Validate the complete copied request before changing shared state."
      ],
      [
        "Why not pass a C++ class as ioctl data?",
        "Its layout, pointers and ABI are unsuitable for a stable cross-process kernel interface."
      ],
      [
        "Does devm cancel every callback?",
        "No. Stop producers and synchronize asynchronous work before managed storage is released."
      ],
      [
        "A SET request contains value=4096. Another request has value=7 and reserved[1]=1. What changes in the driver state? What does a failed output copy imply?",
        "Both SET requests return EINVAL and preserve the previous state. A failed GET copy returns EFAULT; the snapshot operation does not change device state. The native validation checks exercise these boundaries, while bad-pointer behavior must be tested on the loaded kernel module."
      ]
    ],
    "quiz": {
      "q": "A SET request has value 7 and one nonzero reserved field. What should happen?",
      "options": [
        "Commit 7 and ignore the reserved field",
        "Reject with EINVAL and preserve state",
        "Return ENOTTY for every malformed argument"
      ],
      "answer": 1,
      "why": "Known command with invalid contents is EINVAL; unknown command is ENOTTY."
    },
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
    "scenarios": [
      {
        "id": "driver-lifetime-and-uapi-trace",
        "title": "Follow the checked calculation",
        "file": "driver_lifetime_and_uapi.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Request { std::uint32_t value; std::array<std::uint32_t,3> reserved; };\nstatic_assert(sizeof(Request)==16,\"ABI model size\");\nbool valid(const Request& r){return r.value<=4095 && std::all_of(r.reserved.begin(),r.reserved.end(),[](auto x){return x==0;});}\nint main(){std::uint32_t state=3;for(auto r:{Request{7,{0,0,0}},Request{4096,{0,0,0}},Request{8,{0,1,0}}}){bool ok=valid(r);if(ok)state=r.value;std::cout<<\"accepted \"<<ok<<\" state \"<<state<<'\\n';}}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "accepted 1 state 7\naccepted 0 state 7\naccepted 0 state 7\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A driver coordinates kernel objects and hardware under explicit lifetimes. Userspace pointers need uaccess helpers. Publish an interface only after initialization; reject new work during removal; keep storage alive until all existing users and callbacks have finished."
          },
          {
            "label": "Change",
            "detail": "A SET request contains value=4096. Another request has value=7 and reserved[1]=1. What changes in the driver state? What does a failed output copy imply?"
          },
          {
            "label": "Reason",
            "detail": "Both SET requests return EINVAL and preserve the previous state. A failed GET copy returns EFAULT; the snapshot operation does not change device state. The native validation checks exercise these boundaries, while bad-pointer behavior must be tested on the loaded kernel module."
          },
          {
            "label": "Boundary",
            "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A driver coordinates kernel objects and hardware under explicit lifetimes. Userspace pointers need uaccess helpers. Publish an interface only after initialization; reject new work during removal; keep storage alive until all existing users and callbacks have finished."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A SET request contains value=4096. Another request has value=7 and reserved[1]=1. What changes in the driver state? What does a failed output copy imply?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Both SET requests return EINVAL and preserve the previous state. A failed GET copy returns EFAULT; the snapshot operation does not change device state. The native validation checks exercise these boundaries, while bad-pointer behavior must be tested on the loaded kernel module."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "kernel-context-and-teardown",
    "number": "4",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-15",
    "title": "Stop new work before waiting for old work.",
    "subtitle": "Lock choices, IRQ context, workqueues, wait queues, references and RCU.",
    "time": "30 min",
    "tag": "Linux · Boot, drivers and media",
    "keywords": "SYSX-15 kernel-context-and-teardown Stop new work before waiting for old work. Lock choices, IRQ context, workqueues, wait queues, references and RCU.",
    "file": "kernel_context_and_teardown.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool can_free(bool stopping,int active){return stopping&&active==0;}\nbool can_sleep(bool hard_irq,bool raw_spin){return !hard_irq&&!raw_spin;}\nint main(){for(int active:{1,0})std::cout<<\"stopping active \"<<active<<\" free \"<<can_free(true,active)<<'\\n';std::cout<<\"task sleep \"<<can_sleep(false,false)<<\" irq sleep \"<<can_sleep(true,false)<<\" raw_spin sleep \"<<can_sleep(false,true)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose synchronization from execution context and the invariant, not habit. Teardown closes admission, stops producers, drains in-flight work and only then frees state. Waiting while holding a lock needed by the worker can deadlock shutdown.</p>",
    "understand": "<h3>Analogy: closing a workshop</h3><p>First stop accepting jobs, then finish or cancel admitted jobs, then remove the tools. Removing tools first races the workers; waiting at the door while holding their only key deadlocks them. The analogy does not express memory ordering or interrupt masking, so write the actual context and lock rules separately.</p><h3>Task, IRQ and deferred context</h3><p>A normal process callback or ordinary threaded workqueue can sleep when no other restriction forbids it. Hard IRQ context cannot take a sleeping mutex or fault in user pages. A top half should identify/acknowledge the device condition and schedule suitable follow-up; threaded IRQs can do sleepable work under their contract. Softirq and BH workqueue contexts remain non-sleepable. An IRQ disabled locally is not a lock against another CPU.</p><h3>Pick a primitive for an invariant</h3><p>A mutex protects a sleepable critical section. raw_spinlock_t protects brief truly atomic sections; on non-RT kernels spinlock_t is generally spinning, but PREEMPT_RT changes its behavior, so do not teach all configurations as identical. Atomic operations protect specified operations, not arbitrary multi-field invariants. refcount_t expresses object-reference lifetime and is preferable to casual atomic arithmetic for that job. A completion reports an event; a wait queue waits for a predicate, which must be rechecked after wakeup.</p><h3>Workqueues and waiting</h3><p>An ordinary worker executes in process context; queueing requests execution, not immediate completion. Keep the state and containing object alive until callback completion. cancel_work_sync waits for a pending/running work item under its API contract, but it cannot make a concurrently requeueing producer disappear. Close admission and disable/reconcile producers before cancellation. Never call a synchronous drain while holding the mutex required by that worker. Delayed work needs its matching cancellation primitive.</p><h3>RCU is delayed reclamation, not magic locking</h3><p>RCU allows readers to access published objects while reclamation is delayed until relevant prior readers are gone. Publish and dereference through the proper APIs. Writers still need a policy for concurrent updates; an RCU read-side section does not make arbitrary data mutation safe or grant a reference beyond that section. A grace period is about readers, not GPU completion, and RCU variants have different sleeping/context rules.</p><h3>A teardown sequence to reason about</h3><p>Under the admission lock set stopping; reject subsequent enqueue operations. Stop the real hardware/IRQ source, synchronize relevant interrupts, and drain/cancel work without holding worker-needed locks. Mark waits terminal and wake sleepers. Wait for references or transfer final freeing to the reference-release callback. A waiter’s condition should include data_ready OR stopping, otherwise removing the source can strand it indefinitely. Error paths need the same ordering as normal removal.</p><h3>Executed exercise and its limit</h3><p>The companion uses a real Python worker thread and Events to hold one job in flight, begin stopping, reject another submission, release the worker and join it with a deadline. It proves that host protocol under controlled interleaving, not kernel IRQ correctness. The portable C++ explores whether stopping and in-flight counts permit release. A deliberate atomic-context sleep classifier rejects raw-spin/hard-IRQ cases. Use lockdep/KCSAN and real detach-under-load tests to investigate the actual driver.</p>",
    "deep": "<h3>Analogy: closing a workshop</h3><p>First stop accepting jobs, then finish or cancel admitted jobs, then remove the tools. Removing tools first races the workers; waiting at the door while holding their only key deadlocks them. The analogy does not express memory ordering or interrupt masking, so write the actual context and lock rules separately.</p><h3>Task, IRQ and deferred context</h3><p>A normal process callback or ordinary threaded workqueue can sleep when no other restriction forbids it. Hard IRQ context cannot take a sleeping mutex or fault in user pages. A top half should identify/acknowledge the device condition and schedule suitable follow-up; threaded IRQs can do sleepable work under their contract. Softirq and BH workqueue contexts remain non-sleepable. An IRQ disabled locally is not a lock against another CPU.</p><h3>Pick a primitive for an invariant</h3><p>A mutex protects a sleepable critical section. raw_spinlock_t protects brief truly atomic sections; on non-RT kernels spinlock_t is generally spinning, but PREEMPT_RT changes its behavior, so do not teach all configurations as identical. Atomic operations protect specified operations, not arbitrary multi-field invariants. refcount_t expresses object-reference lifetime and is preferable to casual atomic arithmetic for that job. A completion reports an event; a wait queue waits for a predicate, which must be rechecked after wakeup.</p><h3>Workqueues and waiting</h3><p>An ordinary worker executes in process context; queueing requests execution, not immediate completion. Keep the state and containing object alive until callback completion. cancel_work_sync waits for a pending/running work item under its API contract, but it cannot make a concurrently requeueing producer disappear. Close admission and disable/reconcile producers before cancellation. Never call a synchronous drain while holding the mutex required by that worker. Delayed work needs its matching cancellation primitive.</p><h3>RCU is delayed reclamation, not magic locking</h3><p>RCU allows readers to access published objects while reclamation is delayed until relevant prior readers are gone. Publish and dereference through the proper APIs. Writers still need a policy for concurrent updates; an RCU read-side section does not make arbitrary data mutation safe or grant a reference beyond that section. A grace period is about readers, not GPU completion, and RCU variants have different sleeping/context rules.</p><h3>A teardown sequence to reason about</h3><p>Under the admission lock set stopping; reject subsequent enqueue operations. Stop the real hardware/IRQ source, synchronize relevant interrupts, and drain/cancel work without holding worker-needed locks. Mark waits terminal and wake sleepers. Wait for references or transfer final freeing to the reference-release callback. A waiter’s condition should include data_ready OR stopping, otherwise removing the source can strand it indefinitely. Error paths need the same ordering as normal removal.</p><h3>Executed exercise and its limit</h3><p>The companion uses a real Python worker thread and Events to hold one job in flight, begin stopping, reject another submission, release the worker and join it with a deadline. It proves that host protocol under controlled interleaving, not kernel IRQ correctness. The portable C++ explores whether stopping and in-flight counts permit release. A deliberate atomic-context sleep classifier rejects raw-spin/hard-IRQ cases. Use lockdep/KCSAN and real detach-under-load tests to investigate the actual driver.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs deterministic image packaging, concurrent teardown, ioctl ABI checks and a synthetic capture replay. <a href=\"native/linux-embedded/README.md\">Native lab instructions</a> · <a href=\"native/linux-embedded/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Kernel module source is supplied separately for an isolated Linux lab; module loading, device DMA and camera capture are not performed by these models.</p></div><h3>Predict → modify → verify</h3><p>One callback is in flight. stopping becomes true. Can the object be freed immediately? What if cancel_work_sync is called while holding the callback’s mutex?</p><details><summary>Worked answer</summary><p>No: admission is closed but the existing callback still owns access. Drain it and references first. Holding its mutex while waiting can deadlock because the callback needs that mutex to finish. Release the lock before synchronous waiting while preserving the stopping predicate.</p></details>",
    "prerequisites": [
      "tasks-scheduling-and-inversion"
    ],
    "cards": [
      [
        "What must precede a synchronous drain?",
        "Close admission and stop producers before waiting for in-flight work."
      ],
      [
        "Can hard IRQ copy from userspace?",
        "Not through a potentially faulting/sleeping path; move the work to a suitable context."
      ],
      [
        "Does RCU replace reference ownership everywhere?",
        "No. Reader lifetime, writer serialization and asynchronous device completion are separate contracts."
      ],
      [
        "One callback is in flight. stopping becomes true. Can the object be freed immediately? What if cancel_work_sync is called while holding the callback’s mutex?",
        "No: admission is closed but the existing callback still owns access. Drain it and references first. Holding its mutex while waiting can deadlock because the callback needs that mutex to finish. Release the lock before synchronous waiting while preserving the stopping predicate."
      ]
    ],
    "quiz": {
      "q": "Stopping is set while a worker still runs. Which step is valid?",
      "options": [
        "Free its state immediately",
        "Wait while holding the worker’s only mutex",
        "Close admission, release worker-needed locks, and drain"
      ],
      "answer": 2,
      "why": "The in-flight access survives admission closure."
    },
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
    "scenarios": [
      {
        "id": "kernel-context-and-teardown-trace",
        "title": "Follow the checked calculation",
        "file": "kernel_context_and_teardown.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool can_free(bool stopping,int active){return stopping&&active==0;}\nbool can_sleep(bool hard_irq,bool raw_spin){return !hard_irq&&!raw_spin;}\nint main(){for(int active:{1,0})std::cout<<\"stopping active \"<<active<<\" free \"<<can_free(true,active)<<'\\n';std::cout<<\"task sleep \"<<can_sleep(false,false)<<\" irq sleep \"<<can_sleep(true,false)<<\" raw_spin sleep \"<<can_sleep(false,true)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "stopping active 1 free 0\nstopping active 0 free 1\ntask sleep 1 irq sleep 0 raw_spin sleep 0\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Choose synchronization from execution context and the invariant, not habit. Teardown closes admission, stops producers, drains in-flight work and only then frees state. Waiting while holding a lock needed by the worker can deadlock shutdown."
          },
          {
            "label": "Change",
            "detail": "One callback is in flight. stopping becomes true. Can the object be freed immediately? What if cancel_work_sync is called while holding the callback’s mutex?"
          },
          {
            "label": "Reason",
            "detail": "No: admission is closed but the existing callback still owns access. Drain it and references first. Holding its mutex while waiting can deadlock because the callback needs that mutex to finish. Release the lock before synchronous waiting while preserving the stopping predicate."
          },
          {
            "label": "Boundary",
            "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Choose synchronization from execution context and the invariant, not habit. Teardown closes admission, stops producers, drains in-flight work and only then frees state. Waiting while holding a lock needed by the worker can deadlock shutdown."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "One callback is in flight. stopping becomes true. Can the object be freed immediately? What if cancel_work_sync is called while holding the callback’s mutex?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "No: admission is closed but the existing callback still owns access. Drain it and references first. Holding its mutex while waiting can deadlock because the callback needs that mutex to finish. Release the lock before synchronous waiting while preserving the stopping predicate."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dma-sharing-and-completion",
    "number": "5",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-16",
    "title": "A shared buffer needs an ownership and completion contract.",
    "subtitle": "DMA mappings, scatter-gather, DMA-BUF, fences, cache synchronization and IOMMU.",
    "time": "30 min",
    "tag": "Linux · Boot, drivers and media",
    "keywords": "SYSX-16 dma-sharing-and-completion A shared buffer needs an ownership and completion contract. DMA mappings, scatter-gather, DMA-BUF, fences, cache synchronization and IOMMU.",
    "file": "dma_sharing_and_completion.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nenum class Owner { capture, cpu, gpu };\nint main(){Owner o=Owner::capture;bool fence=false;o=Owner::cpu;std::cout<<\"dequeue cpu \"<<(o==Owner::cpu)<<'\\n';o=Owner::gpu;std::cout<<\"early requeue \"<<(o!=Owner::gpu||fence)<<'\\n';fence=true;if(fence)o=Owner::cpu;std::cout<<\"completed requeue \"<<(o==Owner::cpu)<<'\\n';std::cout<<\"program_segments 2 unmap_original_entries 3\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Allocation identity, device addressability, cache visibility and completion are four different questions. A DMA-BUF fd identifies shared storage; it is neither a GPU pointer nor permission to reuse a buffer still being consumed.</p>",
    "understand": "<h3>Analogy: a shared loading bay</h3><p>The fd is a ticket identifying the bay, an attachment authorizes a particular vehicle’s route, cache synchronization reconciles copies of the inventory, and a completion signal says a vehicle has finished. The analogy fails if you imagine one universal address: each device can have a different DMA mapping.</p><h3>Coherent and streaming DMA</h3><p>dma_alloc_coherent supplies CPU and device-visible addresses under the device’s DMA constraints; coherent visibility does not remove ordering requirements for descriptor fields and doorbells. Streaming mappings such as dma_map_single or dma_map_sg describe a transfer direction and ownership interval. Check mapping failure, use a valid DMA-capable allocation and preserve its lifetime. DMA_TO_DEVICE means the device reads CPU-provided data; DMA_FROM_DEVICE means the device writes data for the CPU. Direction is relative to the device, not a camera application’s notion of input.</p><h3>Scatter-gather counts and addresses</h3><p>A scatterlist describes backing memory segments; mapping may merge entries into fewer device-visible segments. Program the device using the returned mapped segment count and DMA addresses/lengths. For dma_unmap_sg, pass the original entry count supplied to mapping, not the reduced mapped count. A dma_addr_t is for that device’s domain; do not cast a CPU pointer or assume another device can reuse it. IOMMU translation constrains addressability, while allocation/layout and device capabilities remain separate.</p><h3>Exporter and importer lifetime</h3><p>An exporter owns the storage/operations and exposes a DMA-BUF. An importer gets a reference, attaches its device, maps the attachment for access, and later unmaps, detaches and drops the reference using the matching API and direction. These calls can fail. An fd can be duplicated or passed to another process, but that is not an additional pixel copy. Establish close-on-exec atomically where the exporting API provides it. Do not destroy the exporter’s backing memory while references or device accesses remain.</p><h3>Visibility versus completion</h3><p>A fence represents asynchronous completion, while a reservation object can collect synchronization dependencies for a buffer. Implicit synchronization works only when participants honor the subsystem’s contract; explicit synchronization requires the relevant fence handoff and waits. CPU mapping does not by itself establish safe CPU access. For supported userspace DMA-BUF CPU mappings, bracket access with DMA_BUF_IOCTL_SYNC START/END and the appropriate READ/WRITE intent; handle interrupted/retry errors as specified. Cache-maintenance bracketing is not a substitute for exclusion from concurrent device access.</p><h3>A capture-to-GPU ownership ledger</h3><p>For each frame record allocator/exporter, format and plane layout, producer completion, consumer dependencies, CPU-access intervals, and final reuse condition. After V4L2 DQBUF, submit the GPU consumer only under its imported-memory contract; keep the capture lease until the GPU’s completion event/fence is satisfied. Only then QBUF it back. A zero-copy design can still stall from fence waits or map/unmap overhead. Sharing storage does not imply zero conversion or compatible tiling, stride and pixel format.</p><h3>Target-specific integration boundary</h3><p>The Linux DMA-BUF APIs do not define NVIDIA CUDA/EGL or Qualcomm/Renesas accelerator imports. The linked NVIDIA r36.5 GMSL guide grounds the Jetson capture topology, not CUDA interop validation. An implementation must pin JetPack/BSP, allocator type, supported formats, export/import APIs and completion mechanism. No generic fd-to-pointer cast is valid. The native ledger fixture checks ordering/rejection and segment counts; actual device cache/fence behavior is not measured here.</p>",
    "deep": "<h3>Analogy: a shared loading bay</h3><p>The fd is a ticket identifying the bay, an attachment authorizes a particular vehicle’s route, cache synchronization reconciles copies of the inventory, and a completion signal says a vehicle has finished. The analogy fails if you imagine one universal address: each device can have a different DMA mapping.</p><h3>Coherent and streaming DMA</h3><p>dma_alloc_coherent supplies CPU and device-visible addresses under the device’s DMA constraints; coherent visibility does not remove ordering requirements for descriptor fields and doorbells. Streaming mappings such as dma_map_single or dma_map_sg describe a transfer direction and ownership interval. Check mapping failure, use a valid DMA-capable allocation and preserve its lifetime. DMA_TO_DEVICE means the device reads CPU-provided data; DMA_FROM_DEVICE means the device writes data for the CPU. Direction is relative to the device, not a camera application’s notion of input.</p><h3>Scatter-gather counts and addresses</h3><p>A scatterlist describes backing memory segments; mapping may merge entries into fewer device-visible segments. Program the device using the returned mapped segment count and DMA addresses/lengths. For dma_unmap_sg, pass the original entry count supplied to mapping, not the reduced mapped count. A dma_addr_t is for that device’s domain; do not cast a CPU pointer or assume another device can reuse it. IOMMU translation constrains addressability, while allocation/layout and device capabilities remain separate.</p><h3>Exporter and importer lifetime</h3><p>An exporter owns the storage/operations and exposes a DMA-BUF. An importer gets a reference, attaches its device, maps the attachment for access, and later unmaps, detaches and drops the reference using the matching API and direction. These calls can fail. An fd can be duplicated or passed to another process, but that is not an additional pixel copy. Establish close-on-exec atomically where the exporting API provides it. Do not destroy the exporter’s backing memory while references or device accesses remain.</p><h3>Visibility versus completion</h3><p>A fence represents asynchronous completion, while a reservation object can collect synchronization dependencies for a buffer. Implicit synchronization works only when participants honor the subsystem’s contract; explicit synchronization requires the relevant fence handoff and waits. CPU mapping does not by itself establish safe CPU access. For supported userspace DMA-BUF CPU mappings, bracket access with DMA_BUF_IOCTL_SYNC START/END and the appropriate READ/WRITE intent; handle interrupted/retry errors as specified. Cache-maintenance bracketing is not a substitute for exclusion from concurrent device access.</p><h3>A capture-to-GPU ownership ledger</h3><p>For each frame record allocator/exporter, format and plane layout, producer completion, consumer dependencies, CPU-access intervals, and final reuse condition. After V4L2 DQBUF, submit the GPU consumer only under its imported-memory contract; keep the capture lease until the GPU’s completion event/fence is satisfied. Only then QBUF it back. A zero-copy design can still stall from fence waits or map/unmap overhead. Sharing storage does not imply zero conversion or compatible tiling, stride and pixel format.</p><h3>Target-specific integration boundary</h3><p>The Linux DMA-BUF APIs do not define NVIDIA CUDA/EGL or Qualcomm/Renesas accelerator imports. The linked NVIDIA r36.5 GMSL guide grounds the Jetson capture topology, not CUDA interop validation. An implementation must pin JetPack/BSP, allocator type, supported formats, export/import APIs and completion mechanism. No generic fd-to-pointer cast is valid. The native ledger fixture checks ordering/rejection and segment counts; actual device cache/fence behavior is not measured here.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs deterministic image packaging, concurrent teardown, ioctl ABI checks and a synthetic capture replay. <a href=\"native/linux-embedded/README.md\">Native lab instructions</a> · <a href=\"native/linux-embedded/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Kernel module source is supplied separately for an isolated Linux lab; module loading, device DMA and camera capture are not performed by these models.</p></div><h3>Predict → modify → verify</h3><p>Three scatterlist entries map to two DMA segments. A captured buffer is submitted to the GPU and its kernel launch returns. What counts and reuse condition are correct?</p><details><summary>Worked answer</summary><p>Program two mapped DMA segments, but unmap with the original three entries. Submission return is not completion; retain the capture buffer until the required GPU completion signal is satisfied, then requeue. CPU access also needs the subsystem’s completion/exclusion and cache-visibility rules.</p></details>",
    "prerequisites": [
      "addresses-translation-and-dma"
    ],
    "cards": [
      [
        "Does a returned launch imply buffer reuse is safe?",
        "Reuse waits for the consumer’s completion contract, not submission return."
      ],
      [
        "Which count goes to dma_unmap_sg?",
        "The original entry count passed to dma_map_sg."
      ],
      [
        "Does an IOMMU make all device pointers identical?",
        "No. Each mapping is established for the relevant device/domain and lifetime."
      ],
      [
        "Three scatterlist entries map to two DMA segments. A captured buffer is submitted to the GPU and its kernel launch returns. What counts and reuse condition are correct?",
        "Program two mapped DMA segments, but unmap with the original three entries. Submission return is not completion; retain the capture buffer until the required GPU completion signal is satisfied, then requeue. CPU access also needs the subsystem’s completion/exclusion and cache-visibility rules."
      ]
    ],
    "quiz": {
      "q": "dma_map_sg maps three original entries into two segments. Which count goes to unmap?",
      "options": [
        "Three original entries",
        "Two mapped segments",
        "The number of DMA-BUF fds"
      ],
      "answer": 0,
      "why": "Use mapped segments to program the device; original nents for unmap."
    },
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
    "scenarios": [
      {
        "id": "dma-sharing-and-completion-trace",
        "title": "Follow the checked calculation",
        "file": "dma_sharing_and_completion.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nenum class Owner { capture, cpu, gpu };\nint main(){Owner o=Owner::capture;bool fence=false;o=Owner::cpu;std::cout<<\"dequeue cpu \"<<(o==Owner::cpu)<<'\\n';o=Owner::gpu;std::cout<<\"early requeue \"<<(o!=Owner::gpu||fence)<<'\\n';fence=true;if(fence)o=Owner::cpu;std::cout<<\"completed requeue \"<<(o==Owner::cpu)<<'\\n';std::cout<<\"program_segments 2 unmap_original_entries 3\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "dequeue cpu 1\nearly requeue 0\ncompleted requeue 1\nprogram_segments 2 unmap_original_entries 3\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Allocation identity, device addressability, cache visibility and completion are four different questions. A DMA-BUF fd identifies shared storage; it is neither a GPU pointer nor permission to reuse a buffer still being consumed."
          },
          {
            "label": "Change",
            "detail": "Three scatterlist entries map to two DMA segments. A captured buffer is submitted to the GPU and its kernel launch returns. What counts and reuse condition are correct?"
          },
          {
            "label": "Reason",
            "detail": "Program two mapped DMA segments, but unmap with the original three entries. Submission return is not completion; retain the capture buffer until the required GPU completion signal is satisfied, then requeue. CPU access also needs the subsystem’s completion/exclusion and cache-visibility rules."
          },
          {
            "label": "Boundary",
            "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Allocation identity, device addressability, cache visibility and completion are four different questions. A DMA-BUF fd identifies shared storage; it is neither a GPU pointer nor permission to reuse a buffer still being consumed."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Three scatterlist entries map to two DMA segments. A captured buffer is submitted to the GPU and its kernel launch returns. What counts and reuse condition are correct?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Program two mapped DMA segments, but unmap with the original three entries. Submission return is not completion; retain the capture buffer until the required GPU completion signal is satisfied, then requeue. CPU access also needs the subsystem’s completion/exclusion and cache-visibility rules."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "v4l2-buffer-lifecycle",
    "number": "6",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-17",
    "title": "A frame is pixels plus layout, time and a lease.",
    "subtitle": "Media graphs, format negotiation, buffer modes, vb2 and capture shutdown.",
    "time": "30 min",
    "tag": "Linux · Boot, drivers and media",
    "keywords": "SYSX-17 v4l2-buffer-lifecycle A frame is pixels plus layout, time and a lease. Media graphs, format negotiation, buffer modes, vb2 and capture shutdown.",
    "file": "v4l2_buffer_lifecycle.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool valid(unsigned w,unsigned h,unsigned stride,unsigned used,unsigned allocation){\n if(!w||!h||w%2||w>4096||h>4096||stride<w*2)return false;\n std::uint64_t end=std::uint64_t(h-1)*stride+w*2;\n return used<=allocation&&end<=used;\n}\nint main(){for(unsigned used:{19u,20u,24u,25u})std::cout<<\"bytesused \"<<used<<\" valid \"<<valid(4,2,12,used,24)<<'\\n';std::uint32_t previous=0xffffffffu,current=0;std::cout<<\"wrap_delta \"<<std::uint32_t(current-previous)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Negotiate the actual format and allocation sizes, queue owned buffers, wait for readiness, dequeue completed frames, then requeue only after consumers finish. Sequence, timestamp and payload checks matter as much as the pointer.</p>",
    "understand": "<h3>Analogy: trays moving through a kitchen</h3><p>Empty trays are queued to the kitchen, completed trays are handed to a server, and a tray returns only after its customer is finished. QBUF/DQBUF resemble this ownership exchange. The analogy omits multi-plane layouts, timestamps and asynchronous GPU consumers, which need explicit metadata and completion.</p><h3>A video node is not the entire camera</h3><p>A media-controller graph describes entities, pads and links; subdevices expose sensor/bridge/ISP configuration while a video node supplies a userspace stream interface. Media-bus codes and video memory pixel formats describe different boundaries. Pad formats, crop/compose selections, routing and link enablement must agree. Controls configure properties such as exposure; events may report changes. Support is driver-specific: enumerate capabilities instead of assuming every node accepts the same ioctls.</p><h3>Negotiate and read back</h3><p>QUERYCAP reports device/streaming capabilities; use device_caps when the capability flag requires it. Enumerate formats/frame sizes/intervals where supported. S_FMT may adjust the requested format, so inspect the returned width, height, pixel format, bytesperline, sizeimage, colorimetry and plane count. For uncompressed UYVY, width must meet the packing requirements and active row bytes are 2×width; pitch can exceed that. Do not apply this formula to compressed formats or assume width×height is an allocation size.</p><h3>Three streaming memory choices</h3><p>MMAP normally uses driver-allocated buffers obtained through REQBUFS/QUERYBUF and mapped at returned offsets. USERPTR supplies application memory under the driver’s pinning/alignment rules; a random pointer is not automatically usable. DMABUF import supplies exported buffer fds in the queue contract; exporting MMAP buffers uses the corresponding export API where supported. The returned count may differ from the requested count. Multi-planar APIs pass an array of plane descriptors; v4l2_buffer.length is then the plane-array count, not frame bytes.</p><h3>The capture loop</h3><p>Queue available buffers, STREAMON, then poll and DQBUF on a nonblocking fd. Retry EINTR appropriately and treat EAGAIN as no completed buffer yet. Validate returned index, flags, planes, bytesused/data_offset and bounds before reading. The single-plane uncompressed replay uses required=(height−1)×stride+active_row_bytes; this permits padding after each row without reading uninitialized bytes. For multi-plane input validate each plane separately, including data_offset≤bytesused≤length. A buffer error flag can mean corrupted content even when dequeue succeeds.</p><h3>Sequence, timestamps and backpressure</h3><p>Track modular sequence progression and account for gaps, duplicates and restarts. A uint32 sequence wraps; do not turn a restarted stream into billions of dropped frames. Preserve timestamp clock and origin flags instead of assuming all sensors share wall time. Queue depth trades stalls against age; triple buffering is not inherently synchronized. If a GPU still reads the dequeued buffer, retain it until completion. On timeout, report a bounded failure and unwind rather than waiting forever or recycling a busy buffer.</p><h3>vb2 and cleanup</h3><p>videobuf2 supplies a driver-side queue framework around allocation, buffer preparation, queueing, completion and start/stop streaming callbacks. It does not configure the sensor or prove DMA finished. On userspace shutdown stop submitting consumers, wait for their completion, STREAMOFF where streaming began, release mappings/import references, free requested buffers as appropriate and close fds. Partial setup failure must unwind only acquired resources. The companion replays original metadata and byte arrays, including short payloads, a sequence gap, timeout and shutdown; it does not claim live camera capture.</p>",
    "deep": "<h3>Analogy: trays moving through a kitchen</h3><p>Empty trays are queued to the kitchen, completed trays are handed to a server, and a tray returns only after its customer is finished. QBUF/DQBUF resemble this ownership exchange. The analogy omits multi-plane layouts, timestamps and asynchronous GPU consumers, which need explicit metadata and completion.</p><h3>A video node is not the entire camera</h3><p>A media-controller graph describes entities, pads and links; subdevices expose sensor/bridge/ISP configuration while a video node supplies a userspace stream interface. Media-bus codes and video memory pixel formats describe different boundaries. Pad formats, crop/compose selections, routing and link enablement must agree. Controls configure properties such as exposure; events may report changes. Support is driver-specific: enumerate capabilities instead of assuming every node accepts the same ioctls.</p><h3>Negotiate and read back</h3><p>QUERYCAP reports device/streaming capabilities; use device_caps when the capability flag requires it. Enumerate formats/frame sizes/intervals where supported. S_FMT may adjust the requested format, so inspect the returned width, height, pixel format, bytesperline, sizeimage, colorimetry and plane count. For uncompressed UYVY, width must meet the packing requirements and active row bytes are 2×width; pitch can exceed that. Do not apply this formula to compressed formats or assume width×height is an allocation size.</p><h3>Three streaming memory choices</h3><p>MMAP normally uses driver-allocated buffers obtained through REQBUFS/QUERYBUF and mapped at returned offsets. USERPTR supplies application memory under the driver’s pinning/alignment rules; a random pointer is not automatically usable. DMABUF import supplies exported buffer fds in the queue contract; exporting MMAP buffers uses the corresponding export API where supported. The returned count may differ from the requested count. Multi-planar APIs pass an array of plane descriptors; v4l2_buffer.length is then the plane-array count, not frame bytes.</p><h3>The capture loop</h3><p>Queue available buffers, STREAMON, then poll and DQBUF on a nonblocking fd. Retry EINTR appropriately and treat EAGAIN as no completed buffer yet. Validate returned index, flags, planes, bytesused/data_offset and bounds before reading. The single-plane uncompressed replay uses required=(height−1)×stride+active_row_bytes; this permits padding after each row without reading uninitialized bytes. For multi-plane input validate each plane separately, including data_offset≤bytesused≤length. A buffer error flag can mean corrupted content even when dequeue succeeds.</p><h3>Sequence, timestamps and backpressure</h3><p>Track modular sequence progression and account for gaps, duplicates and restarts. A uint32 sequence wraps; do not turn a restarted stream into billions of dropped frames. Preserve timestamp clock and origin flags instead of assuming all sensors share wall time. Queue depth trades stalls against age; triple buffering is not inherently synchronized. If a GPU still reads the dequeued buffer, retain it until completion. On timeout, report a bounded failure and unwind rather than waiting forever or recycling a busy buffer.</p><h3>vb2 and cleanup</h3><p>videobuf2 supplies a driver-side queue framework around allocation, buffer preparation, queueing, completion and start/stop streaming callbacks. It does not configure the sensor or prove DMA finished. On userspace shutdown stop submitting consumers, wait for their completion, STREAMOFF where streaming began, release mappings/import references, free requested buffers as appropriate and close fds. Partial setup failure must unwind only acquired resources. The companion replays original metadata and byte arrays, including short payloads, a sequence gap, timeout and shutdown; it does not claim live camera capture.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs deterministic image packaging, concurrent teardown, ioctl ABI checks and a synthetic capture replay. <a href=\"native/linux-embedded/README.md\">Native lab instructions</a> · <a href=\"native/linux-embedded/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Kernel module source is supplied separately for an isolated Linux lab; module loading, device DMA and camera capture are not performed by these models.</p></div><h3>Predict → modify → verify</h3><p>A 4×2 UYVY frame has stride=12 and bytesused=20. Is its last active byte valid? What about bytesused=19, or requeue before an asynchronous consumer finishes?</p><details><summary>Worked answer</summary><p>Active row bytes are 8. Required payload end is (2−1)×12+8=20, so 20 is enough for active pixels, while 19 is short. A larger allocation does not make missing payload valid. Requeue before the consumer completes violates ownership even when all sizes are correct.</p></details>",
    "prerequisites": [
      "dma-sharing-and-completion"
    ],
    "cards": [
      [
        "When may a dequeued buffer return to capture?",
        "After every consumer has completed and the queue ownership contract permits reuse."
      ],
      [
        "Is V4L2 buffer length always byte count?",
        "No. In the multi-planar API it is the number of plane-array elements."
      ],
      [
        "Does a timestamp identify its clock without flags?",
        "No. Preserve clock/source semantics and check alignment explicitly."
      ],
      [
        "A 4×2 UYVY frame has stride=12 and bytesused=20. Is its last active byte valid? What about bytesused=19, or requeue before an asynchronous consumer finishes?",
        "Active row bytes are 8. Required payload end is (2−1)×12+8=20, so 20 is enough for active pixels, while 19 is short. A larger allocation does not make missing payload valid. Requeue before the consumer completes violates ownership even when all sizes are correct."
      ]
    ],
    "quiz": {
      "q": "A 4 by 2 UYVY frame has stride 12 and bytesused 19. Is its active payload complete?",
      "options": [
        "Yes, width times height is only 8",
        "No, the last active byte requires a payload end of 20",
        "Yes, if allocation is 24"
      ],
      "answer": 1,
      "why": "The second row starts at byte 12 and needs 8 active bytes."
    },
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
    "scenarios": [
      {
        "id": "v4l2-buffer-lifecycle-trace",
        "title": "Follow the checked calculation",
        "file": "v4l2_buffer_lifecycle.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool valid(unsigned w,unsigned h,unsigned stride,unsigned used,unsigned allocation){\n if(!w||!h||w%2||w>4096||h>4096||stride<w*2)return false;\n std::uint64_t end=std::uint64_t(h-1)*stride+w*2;\n return used<=allocation&&end<=used;\n}\nint main(){for(unsigned used:{19u,20u,24u,25u})std::cout<<\"bytesused \"<<used<<\" valid \"<<valid(4,2,12,used,24)<<'\\n';std::uint32_t previous=0xffffffffu,current=0;std::cout<<\"wrap_delta \"<<std::uint32_t(current-previous)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "bytesused 19 valid 0\nbytesused 20 valid 1\nbytesused 24 valid 1\nbytesused 25 valid 0\nwrap_delta 1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Negotiate the actual format and allocation sizes, queue owned buffers, wait for readiness, dequeue completed frames, then requeue only after consumers finish. Sequence, timestamp and payload checks matter as much as the pointer."
          },
          {
            "label": "Change",
            "detail": "A 4×2 UYVY frame has stride=12 and bytesused=20. Is its last active byte valid? What about bytesused=19, or requeue before an asynchronous consumer finishes?"
          },
          {
            "label": "Reason",
            "detail": "Active row bytes are 8. Required payload end is (2−1)×12+8=20, so 20 is enough for active pixels, while 19 is short. A larger allocation does not make missing payload valid. Requeue before the consumer completes violates ownership even when all sizes are correct."
          },
          {
            "label": "Boundary",
            "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Negotiate the actual format and allocation sizes, queue owned buffers, wait for readiness, dequeue completed frames, then requeue only after consumers finish. Sequence, timestamp and payload checks matter as much as the pointer."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A 4×2 UYVY frame has stride=12 and bytesused=20. Is its last active byte valid? What about bytesused=19, or requeue before an asynchronous consumer finishes?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Active row bytes are 8. Required payload end is (2−1)×12+8=20, so 20 is enough for active pixels, while 19 is short. A larger allocation does not make missing payload valid. Requeue before the consumer completes violates ownership even when all sizes are correct."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "linux-evidence-and-diagnostics",
    "number": "7",
    "path": 5,
    "subject": "systems",
    "topic": "SYSX-18",
    "title": "Choose the tool from the question you need answered.",
    "subtitle": "Logs, syscalls, CPU sampling, tracing and kernel bug detectors.",
    "time": "30 min",
    "tag": "Linux · Boot, drivers and media",
    "keywords": "SYSX-18 linux-evidence-and-diagnostics Choose the tool from the question you need answered. Logs, syscalls, CPU sampling, tracing and kernel bug detectors.",
    "file": "linux_evidence_and_diagnostics.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::string tool(const std::string& symptom){\n if(symptom==\"missing path\")return \"strace: inspect open result and errno\";\n if(symptom==\"cpu busy\")return \"perf: sample on-CPU work\";\n if(symptom==\"wake delay\")return \"scheduler tracepoints: wake to run\";\n if(symptom==\"kernel invalid access\")return \"KASAN: configured debug kernel\";\n return \"state hypothesis and measurement point\";\n}\nint main(){for(const auto& s:{\"missing path\",\"cpu busy\",\"wake delay\",\"kernel invalid access\",\"unknown\"})std::cout<<tool(s)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Begin with a reproducible symptom and a bounded hypothesis. Logs show reported events, syscall traces show kernel crossings, sampling estimates where execution occurs, and scheduler/IRQ traces explain selected timing relationships. None alone proves the entire system is correct.</p>",
    "understand": "<h3>Analogy: several instruments on one patient</h3><p>A thermometer, scan and blood test answer different questions. Likewise dmesg, strace and perf observe different layers. The analogy is limited: instrumentation changes timing, permissions can hide events, and absent evidence is not automatically evidence of absence.</p><h3>Logs and service context</h3><p>dmesg reads kernel-ring messages subject to access policy; journalctl can filter a unit or boot when journald is used. Preserve kernel/BSP version, application revision, configuration, monotonic timing and exact reproduction steps. Repeated probe deferrals suggest missing suppliers; a successful device node creation does not prove streaming works. Rate-limited or overwritten logs can omit events, so record collection scope and start it before the failure when possible.</p><h3>strace for syscall behavior</h3><p>Trace a specific process and selected syscalls before recording everything. -f follows children; -tt gives timestamps and -T elapsed syscall duration. ENOENT after an open attempt means that path lookup failed in that context; it does not prove a driver malfunction. Long poll waits can be normal waiting for frames. strace does not show ordinary userspace function calls or GPU execution, and tracing overhead can alter races. The companion compiles a tiny file-I/O probe, observes its controlled missing-file error and records an actual filtered strace when permitted.</p><h3>perf for sampling and counters</h3><p>perf stat counts selected events; perf record/report samples call sites under configured event and frequency. CPU on-core hotspots differ from off-CPU blocking and device latency. Symbols, frame-pointer/unwind configuration, privilege restrictions, CPU migrations and sample loss affect interpretation. Normalize comparable workloads and report distributions rather than one best number. A high cache-miss count needs the access pattern and event definition, not a guessed cache diagnosis.</p><h3>ftrace, tracepoints and eBPF</h3><p>Tracepoints expose named kernel events with defined fields; ftrace can record functions and selected scheduler/IRQ behavior through tracefs. Enable a bounded event set, preserve trace clocks and watch buffer loss. eBPF programs can attach to supported hooks under verifier, privilege and resource constraints; they are not arbitrary unrestricted kernel scripts. A kprobe on an internal function is more version-sensitive than a stable intended interface. Correlate wakeup-to-run with application frame IDs before attributing all frame age to scheduler delay.</p><h3>Pick the bug detector</h3><p>Lockdep reasons about observed locking dependencies and context rules, not every possible schedule. KASAN targets invalid memory accesses; KCSAN samples data races; kmemleak searches for apparently unreferenced allocated objects and needs interpretation. They require appropriate kernel configuration and introduce overhead; none should be described as a free production benchmark. Userspace sanitizers and Valgrind do not instrument kernel device DMA. Distinguish a use-after-free from a retained allocation and a logical buffer-reuse race.</p><h3>A repeatable diagnostic answer</h3><p>Record symptom, hypothesis, measurement point, expected discriminator, observation, interpretation and remaining alternatives. For missing frames: inspect negotiated metadata and sequence gaps, then driver logs and relevant capture/IRQ tracepoints; use perf only if CPU execution is suspected. For teardown hangs: capture waits/locks and producer state rather than increasing a timeout blindly. Redact sensitive payloads before sharing traces. The replay tool selector is a teaching aid; unavailable tracing facilities are recorded as unavailable, never passed.</p>",
    "deep": "<h3>Analogy: several instruments on one patient</h3><p>A thermometer, scan and blood test answer different questions. Likewise dmesg, strace and perf observe different layers. The analogy is limited: instrumentation changes timing, permissions can hide events, and absent evidence is not automatically evidence of absence.</p><h3>Logs and service context</h3><p>dmesg reads kernel-ring messages subject to access policy; journalctl can filter a unit or boot when journald is used. Preserve kernel/BSP version, application revision, configuration, monotonic timing and exact reproduction steps. Repeated probe deferrals suggest missing suppliers; a successful device node creation does not prove streaming works. Rate-limited or overwritten logs can omit events, so record collection scope and start it before the failure when possible.</p><h3>strace for syscall behavior</h3><p>Trace a specific process and selected syscalls before recording everything. -f follows children; -tt gives timestamps and -T elapsed syscall duration. ENOENT after an open attempt means that path lookup failed in that context; it does not prove a driver malfunction. Long poll waits can be normal waiting for frames. strace does not show ordinary userspace function calls or GPU execution, and tracing overhead can alter races. The companion compiles a tiny file-I/O probe, observes its controlled missing-file error and records an actual filtered strace when permitted.</p><h3>perf for sampling and counters</h3><p>perf stat counts selected events; perf record/report samples call sites under configured event and frequency. CPU on-core hotspots differ from off-CPU blocking and device latency. Symbols, frame-pointer/unwind configuration, privilege restrictions, CPU migrations and sample loss affect interpretation. Normalize comparable workloads and report distributions rather than one best number. A high cache-miss count needs the access pattern and event definition, not a guessed cache diagnosis.</p><h3>ftrace, tracepoints and eBPF</h3><p>Tracepoints expose named kernel events with defined fields; ftrace can record functions and selected scheduler/IRQ behavior through tracefs. Enable a bounded event set, preserve trace clocks and watch buffer loss. eBPF programs can attach to supported hooks under verifier, privilege and resource constraints; they are not arbitrary unrestricted kernel scripts. A kprobe on an internal function is more version-sensitive than a stable intended interface. Correlate wakeup-to-run with application frame IDs before attributing all frame age to scheduler delay.</p><h3>Pick the bug detector</h3><p>Lockdep reasons about observed locking dependencies and context rules, not every possible schedule. KASAN targets invalid memory accesses; KCSAN samples data races; kmemleak searches for apparently unreferenced allocated objects and needs interpretation. They require appropriate kernel configuration and introduce overhead; none should be described as a free production benchmark. Userspace sanitizers and Valgrind do not instrument kernel device DMA. Distinguish a use-after-free from a retained allocation and a logical buffer-reuse race.</p><h3>A repeatable diagnostic answer</h3><p>Record symptom, hypothesis, measurement point, expected discriminator, observation, interpretation and remaining alternatives. For missing frames: inspect negotiated metadata and sequence gaps, then driver logs and relevant capture/IRQ tracepoints; use perf only if CPU execution is suspected. For teardown hangs: capture waits/locks and producer state rather than increasing a timeout blindly. Redact sensitive payloads before sharing traces. The replay tool selector is a teaching aid; unavailable tracing facilities are recorded as unavailable, never passed.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs deterministic image packaging, concurrent teardown, ioctl ABI checks and a synthetic capture replay. <a href=\"native/linux-embedded/README.md\">Native lab instructions</a> · <a href=\"native/linux-embedded/verify.py\" download>Download Python source</a>. The in-page compiler executes portable C++ models. Kernel module source is supplied separately for an isolated Linux lab; module loading, device DMA and camera capture are not performed by these models.</p></div><h3>Predict → modify → verify</h3><p>A process spends 95% of observed syscall elapsed time in poll. Does that mean poll consumes 95% CPU? Which evidence separates waiting from CPU work?</p><details><summary>Worked answer</summary><p>No. Elapsed blocking time includes time not running. Compare process CPU time and suitable CPU sampling with scheduler wakeup/run traces. Check that the expected event source actually produces frames. State trace overhead, clock and permissions; a long poll can be healthy idle waiting.</p></details>",
    "prerequisites": [
      "v4l2-buffer-lifecycle"
    ],
    "cards": [
      [
        "Does syscall elapsed time equal CPU execution time?",
        "A blocking syscall can spend elapsed time waiting rather than executing on the CPU."
      ],
      [
        "Which detector targets kernel memory access bugs?",
        "KASAN; availability and overhead depend on the configured kernel."
      ],
      [
        "Does a clean lockdep run prove every interleaving safe?",
        "No. It provides evidence for observed locking patterns under its model."
      ],
      [
        "A process spends 95% of observed syscall elapsed time in poll. Does that mean poll consumes 95% CPU? Which evidence separates waiting from CPU work?",
        "No. Elapsed blocking time includes time not running. Compare process CPU time and suitable CPU sampling with scheduler wakeup/run traces. Check that the expected event source actually produces frames. State trace overhead, clock and permissions; a long poll can be healthy idle waiting."
      ]
    ],
    "quiz": {
      "q": "A traced poll blocks for 50 ms. Which conclusion is justified?",
      "options": [
        "The process used 50 ms of CPU",
        "The GPU used 50 ms",
        "The syscall elapsed 50 ms; CPU and device time need separate evidence"
      ],
      "answer": 2,
      "why": "Elapsed blocking time includes time waiting off CPU."
    },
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
    "scenarios": [
      {
        "id": "linux-evidence-and-diagnostics-trace",
        "title": "Follow the checked calculation",
        "file": "linux_evidence_and_diagnostics.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::string tool(const std::string& symptom){\n if(symptom==\"missing path\")return \"strace: inspect open result and errno\";\n if(symptom==\"cpu busy\")return \"perf: sample on-CPU work\";\n if(symptom==\"wake delay\")return \"scheduler tracepoints: wake to run\";\n if(symptom==\"kernel invalid access\")return \"KASAN: configured debug kernel\";\n return \"state hypothesis and measurement point\";\n}\nint main(){for(const auto& s:{\"missing path\",\"cpu busy\",\"wake delay\",\"kernel invalid access\",\"unknown\"})std::cout<<tool(s)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "strace: inspect open result and errno\nperf: sample on-CPU work\nscheduler tracepoints: wake to run\nKASAN: configured debug kernel\nstate hypothesis and measurement point\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Begin with a reproducible symptom and a bounded hypothesis. Logs show reported events, syscall traces show kernel crossings, sampling estimates where execution occurs, and scheduler/IRQ traces explain selected timing relationships. None alone proves the entire system is correct."
          },
          {
            "label": "Change",
            "detail": "A process spends 95% of observed syscall elapsed time in poll. Does that mean poll consumes 95% CPU? Which evidence separates waiting from CPU work?"
          },
          {
            "label": "Reason",
            "detail": "No. Elapsed blocking time includes time not running. Compare process CPU time and suitable CPU sampling with scheduler wakeup/run traces. Check that the expected event source actually produces frames. State trace overhead, clock and permissions; a long poll can be healthy idle waiting."
          },
          {
            "label": "Boundary",
            "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Begin with a reproducible symptom and a bounded hypothesis. Logs show reported events, syscall traces show kernel crossings, sampling estimates where execution occurs, and scheduler/IRQ traces explain selected timing relationships. None alone proves the entire system is correct."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A process spends 95% of observed syscall elapsed time in poll. Does that mean poll consumes 95% CPU? Which evidence separates waiting from CPU work?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "No. Elapsed blocking time includes time not running. Compare process CPU time and suitable CPU sampling with scheduler wakeup/run traces. Check that the expected event source actually produces frames. State trace overhead, clock and permissions; a long poll can be healthy idle waiting."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Portable model output is real C++ execution; it is not execution of kernel or camera APIs."
              }
            ]
          }
        ]
      }
    ]
  }
]);
