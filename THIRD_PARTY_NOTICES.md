# Third-party software notices

Keep this file and `licenses/` with redistributed compiler assets. These licenses apply to the named dependencies, not to the uploaded reference books.

| Component | Use | License and notice |
|---|---|---|
| [browsercc 0.1.1](https://github.com/BertalanD/browsercc) | Prebuilt Clang/LLD/sysroot and helper | MIT; `licenses/browsercc-MIT.txt` |
| [LLVM / Clang / LLD](https://llvm.org/) | Compiler and linker, libc++, ABI/builtins portions | Apache-2.0 with LLVM exceptions and retained legacy notices; `LLVM-LICENSE.txt`, `libcxx-legacy.txt`, `LLVM20-Debian-notices.txt` |
| [Emscripten](https://github.com/emscripten-core/emscripten) | Compiler/linker JavaScript glue and support | MIT / NCSA; `emscripten-LICENSE.txt` |
| [WASI libc](https://github.com/WebAssembly/wasi-libc) | C library and headers in sysroot | Apache-2.0 with LLVM exceptions, Apache-2.0, MIT and component notices; `wasi-libc-MIT.txt`, `wasi-libc-Debian-notices.txt`, `Apache-2.0.txt`, `CC0-1.0.txt` |
| [musl](https://www.musl-libc.org/) | Portions of libc | MIT and file-specific notices; `musl-COPYRIGHT.txt` and the WASI notice file |
| [cloudlibc](https://github.com/NuxiNL/cloudlibc) | Portions of WASI libc | BSD-2-Clause; copyright 2015–2017 Nuxi and contributors, reproduced in `wasi-libc-Debian-notices.txt` |
| [browser_wasi_shim 0.4.2](https://github.com/bjorn3/browser_wasi_shim) | Program WASI adapter | MIT or Apache-2.0; `browser-wasi-shim-MIT.txt`, `browser-wasi-shim-APACHE.txt` |

Modification note: the browsercc compiler binaries and sysroot are preserved byte-for-byte in base64 script packaging. The package's JS glue and sysroot reader, together with browser_wasi_shim, are bundled into a new worker wrapper. The wrapper supplies virtual I/O, diagnostics and lifecycle messages. No claim of endorsement by the upstream projects is made.

Notice provenance: package license files are copied from the exact downloaded npm packages. The LLVM root license was obtained from https://llvm.org/LICENSE.txt; libc++ legacy text from the LLVM repository; Emscripten and musl notices from their upstream repositories. Supplementary LLVM 20 and WASI libc notices are retained from Debian's copyright metadata; those metadata files describe a wider source package and are not a claim that every named file is linked in these WASM binaries. Original per-header notices remain embedded in the unmodified sysroot. Package versions and integrity hashes are recorded in `project/toolchain-manifest.json`.
