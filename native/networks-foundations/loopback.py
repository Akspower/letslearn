"""Run two TCP parser cases and a UDP boundary check on private ephemeral loopback sockets."""
import errno
import select
import socket
import time
from contextlib import closing


def wait(sock, deadline, writing=False):
    while True:
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise TimeoutError("I/O deadline")
        try:
            ready_read, ready_write, _ = select.select([] if writing else [sock],
                                                      [sock] if writing else [], [], remaining)
        except InterruptedError:
            continue
        if ready_read or ready_write:
            return


def write_all(sock, data, deadline):
    remaining = memoryview(data)
    while remaining:
        wait(sock, deadline, writing=True)
        try:
            count = sock.send(remaining)
        except (BlockingIOError, InterruptedError):
            continue
        if count == 0:
            raise ConnectionError("zero-byte write")
        remaining = remaining[count:]


def tcp(payload, max_read):
    deadline = time.monotonic() + 3
    with socket.socket() as listener, socket.socket() as sender:
        listener.setblocking(False)
        listener.bind(("127.0.0.1", 0))
        listener.listen(1)
        sender.setblocking(False)
        pending = sender.connect_ex(listener.getsockname())
        if pending not in (0, errno.EINPROGRESS, errno.EWOULDBLOCK, errno.EALREADY, errno.EINTR):
            raise OSError(pending, "connect")
        wait(sender, deadline, writing=True)
        result = sender.getsockopt(socket.SOL_SOCKET, socket.SO_ERROR)
        if result:
            raise OSError(result, "connection completion")
        wait(listener, deadline)
        connection, _ = listener.accept()
        with closing(connection):
            connection.setblocking(False)
            # Multiple application sends may be read in any grouping.
            write_all(sender, payload[:2], deadline)
            write_all(sender, payload[2:], deadline)
            sender.shutdown(socket.SHUT_WR)
            pending_bytes, records = bytearray(), []
            while True:
                wait(connection, deadline)
                try:
                    block = connection.recv(max_read)
                except (BlockingIOError, InterruptedError):
                    continue
                if not block:
                    return records, "truncated" if pending_bytes else "boundary"
                pending_bytes.extend(block)
                while pending_bytes:
                    length = pending_bytes[0]
                    if not 1 <= length <= 8:
                        return records, "invalid length"
                    if len(pending_bytes) <= length:
                        break
                    records.append(bytes(pending_bytes[1:length+1]))
                    del pending_bytes[:length+1]


def udp():
    with socket.socket(type=socket.SOCK_DGRAM) as receiver, socket.socket(type=socket.SOCK_DGRAM) as sender:
        receiver.bind(("127.0.0.1", 0))
        receiver.settimeout(3)
        for message in (b"CAM", b"OK"):
            sender.sendto(message, receiver.getsockname())
        return [receiver.recvfrom(32)[0] for _ in range(2)]


def verify():
    stream = b"\x03CAM\x02OK"
    for chunk in (1, 2, 7):
        assert tcp(stream, chunk) == ([b"CAM", b"OK"], "boundary")
    assert tcp(stream[:-1], 2) == ([b"CAM"], "truncated")
    assert tcp(b"\x09bad", 7) == ([], "invalid length")
    assert udp() == [b"CAM", b"OK"]
    return ["TCP read caps 1, 2, 7", "TCP half-close within a record", "declared length rejected", "two UDP datagram boundaries"]


if __name__ == "__main__":
    for item in verify():
        print(item)

