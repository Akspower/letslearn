"""Generate freely reusable synthetic Ethernet and serial traces for the offline lessons."""
import csv
import socket
import struct
from pathlib import Path

HERE = Path(__file__).resolve().parent
CAMERA = bytes.fromhex("02 00 00 00 00 10")
GATEWAY = bytes.fromhex("02 00 00 00 00 01")
SOURCE = socket.inet_aton("192.0.2.10")
ROUTER = socket.inet_aton("192.0.2.1")
LOGGER = socket.inet_aton("192.0.2.200")


def ethernet(destination, source, kind, data):
    # Simulated trunk tap: tag is visible, Ethernet FCS is absent like many NIC captures.
    header = destination + source + struct.pack("!HHH", 0x8100, 20, kind)
    return (header + data).ljust(60, b"\0")


def arp(op, sender_mac, sender_ip, target_mac, target_ip):
    return struct.pack("!HHBBH", 1, 0x0800, 6, 4, op) + sender_mac + sender_ip + target_mac + target_ip


def checksum(data):
    padded = data + bytes(len(data) % 2)
    total = sum(value[0] for value in struct.iter_unpack("!H", padded))
    while total >> 16:
        total = (total & 0xffff) + (total >> 16)
    return 0xffff ^ total


def udp_frame(body, src_port, dst_port):
    length = 8 + len(body)
    udp = struct.pack("!HHHH", src_port, dst_port, length, 0) + body
    pseudo = SOURCE + LOGGER + struct.pack("!BBH", 0, 17, length)
    udp = udp[:6] + struct.pack("!H", checksum(pseudo + udp) or 0xffff) + udp[8:]
    ip = struct.pack("!BBHHHBBH4s4s", 0x45, 0, 20 + length, 1, 0x4000, 64, 17, 0, SOURCE, LOGGER)
    ip = ip[:10] + struct.pack("!H", checksum(ip)) + ip[12:]
    return ethernet(GATEWAY, CAMERA, 0x0800, ip + udp)


def pcap(name, rows):
    with (HERE / name).open("wb") as file:
        file.write(struct.pack("<IHHIIII", 0xa1b2c3d4, 2, 4, 0, 0, 65535, 1))
        for milliseconds, packet in sorted(rows):
            file.write(struct.pack("<IIII", 0, milliseconds * 1000, len(packet), len(packet)))
            file.write(packet)


def generate():
    def request(ip):
        return ethernet(bytes([255])*6, CAMERA, 0x0806, arp(1, CAMERA, SOURCE, bytes(6), ip))
    reply = ethernet(CAMERA, GATEWAY, 0x0806, arp(2, GATEWAY, ROUTER, CAMERA, SOURCE))
    pcap("routed.pcap", [(0, request(ROUTER)), (1, reply), (2, udp_frame(b"camera=7", 51000, 5000))])
    pcap("wrong-prefix.pcap", [(0, request(LOGGER))])
    packets = []
    for frame, arrivals in enumerate(((12,20), (75,98), (113,108))):
        stamp = (0xfffff000 + 3600 * frame) & 0xffffffff
        for fragment, at in enumerate(arrivals):
            sequence = (65532 + 2 * frame + fragment) & 0xffff
            header = struct.pack("!BBHII", 0x80, 96 | (fragment << 7), sequence, stamp, 0x1001)
            # FU-A of an illustrative non-IDR slice, synthetic body, for header inspection.
            nal = bytes([0x7c, (0x80 if fragment == 0 else 0x40) | 1, frame, fragment])
            packets.append((at, udp_frame(header + nal, 51002, 5004)))
    pcap("video-rtp.pcap", packets)
    sequence_frames = [(ident-100, udp_frame(struct.pack("!H", ident), 51000, 5004)) for ident in range(100,106)]
    pcap("sender.pcap", sequence_frames)
    pcap("receiver-gap.pcap", [(ms+2, data) for ms,data in sequence_frames if ms not in (2,3)])
    uart = [0,1,1,0,0,1,0,1,0,0,1]
    with (HERE / "serial-traces.csv").open("w", newline="") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow(("case","signal","sample_index","level","extra_scl_low_us"))
        for case in range(9):
            if case <= 2:
                name, bits = "UART_RX", uart.copy()
                if case == 1: bits[9] = 1
                if case == 2: bits[10] = 0
            elif case <= 4:
                name = "SPI_MOSI_rising" if case == 3 else "SPI_MOSI_after_falling"
                bits = [int(b) for b in ("10100110" if case == 3 else "01001100")]
            elif case <= 7:
                name, bits = "I2C_SDA_high_phase", [1,0,0,1,0,0,0,0,int(case == 6)]
            else:
                name, bits = "GPIO", [0,1,1,0,1]
            for i, bit in enumerate(bits):
                writer.writerow((case, name, i, bit, 5 if case == 7 and i == 8 else 0))


if __name__ == "__main__":
    generate()

