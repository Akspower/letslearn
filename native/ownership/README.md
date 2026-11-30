# Native ownership exercise

Build and run on Linux/POSIX with assertions enabled:

```sh
g++ -std=c++17 -Wall -Wextra -Werror -pedantic unique_fd.cpp -o unique_fd
./unique_fd
```

Success exits zero without output. The test creates a real pipe, transfers the read descriptor, exchanges a byte, verifies the old descriptor is closed, and releases then explicitly closes the writer. The test is single-threaded and opens no new descriptor between close and fcntl verification. Do not generalize its numeric descriptor check into a concurrent ownership protocol.

The wrapper adopts exclusive ownership of an already-owned descriptor. Copying is disabled. Move assignment closes the destination before transfer, and self-assignment is guarded. release relinquishes responsibility without closing. Destruction preserves errno but cannot report I/O errors. Add an explicit checked-close operation when the application needs such errors; never blindly retry close on Linux because the descriptor number may already have been reused.

The portable browser example examples/frame_pool.cpp tests a separate synthetic pool protocol. It has no threads, camera calls or GPU events. The pool state is retained by leases. A production implementation additionally needs synchronization, shutdown policy and completion-aware reuse.
