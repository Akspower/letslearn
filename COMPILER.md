# The C++ workbench

This edition compiles your text with Clang, links it with LLD and executes a WebAssembly program using a WASI adapter. Output is produced by that execution. Syntax errors are real compiler diagnostics.

## Packaged components

- `browsercc` 0.1.1: Clang 20.1.2 and LLD WebAssembly binaries, Emscripten glue and a WASI sysroot. The reported Clang revision is `58df0ef89dd64126512e4ee27b4ac3fd8ddf6247`.
- `@bjorn3/browser_wasi_shim` 0.4.2: WASI preview1 adapter and in-memory standard I/O.
- A small original worker wrapper: separates compile/link/run status, supplies input, limits output and reports results.
- The original package's optional precompiled header is not included.

The npm tarballs were checked against their registry SHA-512 integrity values. `project/toolchain-manifest.json` records exact versions, package integrity and packaged file hashes. The upstream browsercc build recipe uses LLVM 20.1.2 and WASI SDK 25 sysroot assets; these prebuilt artifacts were reused, not rebuilt from LLVM source in this task. `licenses/` preserves notices for these dependencies.

## What runs here

Portable, single-file C++ examples using the bundled standard library. Choose C++17 or C++20. This selects a language mode, not a promise that every standard-library feature or native operating-system facility is available. The target is **wasm32-wasi**, with a different ABI and pointer width from a 64-bit desktop or Jetson. `sizeof`, layout, timing and implementation details are target-specific.

Flags: `-O0 -fno-exceptions -Wall -Wextra`, plus the selected standard and `-Wl,--max-memory=67108864`.

There is no native threading, exception support, board I/O, Linux system-call access, CUDA, OpenCL or OpenGL runtime in this compiler. Native GPU/driver lessons will need their own runnable projects and explicit environment records. This toolchain is for language and algorithm experiments.

## Execution boundaries

| Boundary | Implementation |
|---|---|
| Source | At most 65,536 JavaScript string code units |
| Standard input | At most 16,384 JavaScript string code units, provided before execution |
| Captured program output | At most 65,536 JavaScript string code units across stdout/stderr |
| Compiler diagnostics | At most 65,536 JavaScript string code units |
| Compile/link preparation | 60-second timer after the local assets finish loading |
| Program execution | 3-second timer after the run stage is announced |
| Program linear memory | Link-time maximum of 64 MiB |
| Stop | Terminates the worker; a new run creates a new worker |
| Program host access | Virtual standard input/output/error; no preopened host directories or socket imports |

These string limits are often approximately KiB for ASCII, but are not UTF-8 byte counters. Compiler runtime memory is separate from the 64 MiB program limit and can be hundreds of MB. Browser scheduling can delay timers, particularly in a background tab. These are practical controls for trusted learning snippets, not a formal security guarantee for running hostile source or a hard real-time execution limit. The app does not intentionally expose your host files to the compiled program.

Output is collected after completion. This is not an interactive terminal: an input prompt does not wait for typing into stdin after the program starts. Supply all input first. Browser times are diagnostic observations, not performance measurements of native C++, a GPU or a board.

## Offline packaging

Three classic-script files carry base64-encoded compiler, linker and sysroot bytes. The small worker bundle creates WASM modules from those bytes. Keeping the payload split avoids one exceptionally large file and lets the initial reading UI load without the compiler payload. The initial app has no CDN dependency. Direct `file://` browser behavior still needs the target-browser acceptance check described in README.

The source wrapper is in `project/compiler-worker-entry.js`. Its imports show the two pinned upstream packages. Rebuilding requires obtaining those packages, bundling the wrapper for a browser worker and re-encoding the three binary files; running the website does not require those build tools. Changing the toolchain requires re-running both compiler and browser tests.
