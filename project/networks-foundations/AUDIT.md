# Networks & protocols review

All fourteen planned groups have a published lesson, three reading depths, an interactive trace, an editable C++17 program, an explained quiz, four revision cards and primary or implementation references. The chapter index, experiment selector, revision screen and search use the existing IDs and navigation.

| Group | What was exercised | Observed result |
|---|---|---|
| NET-01 · Encapsulation and timing | Counted IP/MAC bytes, padding, idle gap and queued slots. Varied payload through the DF boundary. | 1,200 payload bytes gave a 101.28 µs slot and 94.79 Mbit/s goodput. A 1,473-byte payload exceeded this IPv4 MTU. |
| NET-02 · Ethernet and IP | Decoded tagged ARP and UDP captures. Compared a routed destination, local peer, wrong prefix, wrong VLAN and absent route. | The routed case used the gateway MAC and destination IP .200. The wrong /24 queried .200 locally. |
| NET-03 · TCP and UDP | Replayed all read caps 1–7 and truncation. Used real local TCP accept/connect, half-close and separate UDP datagrams. | All complete records survived splitting and coalescing. A truncated tail emitted no partial application record. |
| NET-04 · Socket records | Checked integrity, version, byte order, missing checksum and unexpected trailing bytes. Exercised nonblocking connect and finite deadlines on loopback. | The reference record ended in CRC 0x82. The swapped length decoded as 768 and was rejected before body access. |
| NET-05 · Application protocols | Used a real loopback MQTT broker and clients. Replayed duplicate identity, persistent subscription and retained state. | The saved subscription received queued event 42. A new subscriber received retained state 41. The application TTL boundary was 160 ms. |
| NET-06 · Video transport | Replayed six RTP datagrams. Parsed H.264 fragment headers, sequence/timestamp wrap and reordered arrivals. | 50 ms displayed 2/3 frames. A 70 ms target displayed 3/3 with both fragments present. |
| NET-07 · Serial and GPIO | Decoded nine sets of sampled levels from CSV, including parity, stop, SPI edge, I²C ACK/stretch and GPIO rises. | The clean UART byte was 0x53, the valid SPI sample 0xA6, and the I²C write address 0x48. |
| NET-08 · CAN, CAN FD and LIN | Read the supplied candump log through a python-can virtual bus. Independently decoded it with cantools and the supplied DBC. | Speed 46.60 km/h and temperature 40 °C. The classical-CAN budget was 2.60% under the stated 130-bit assumption. |
| NET-09 · UDS and ISO-TP | Reassembled a read-only transcript and independently decoded positive, negative and pending payloads with udsoncan. Exercised both deadlines and a bad sequence number. | The positive DID contained SENSOR-7. A pending response moved the fixture deadline to 130 ms. A sequence mismatch discarded the assembly. |
| NET-10 · Automotive Ethernet | Varied discovery, offered/requested DDS reliability, delivery timing, clock availability and age threshold in a gateway design exercise. | Reliable delivery with age 85 ms was stale under a 60 ms limit. Missing clock alignment produced an indeterminate age. |
| NET-11 · Camera links | Compared synthetic trigger, start, lock, VC, CRC, exposure-skew and host counters over one interval. | VC1 could carry 30 starts while VC0 had none. In a separate case the receiver counted 30 clean starts and the host dequeued 20. |
| NET-12 · Peripheral paths | Stepped through eight USB, PCIe, I²S, BLE and Wi-Fi cases and checked the I²S slot-clock calculation independently. | Enumerated UVC failed either at binding or bandwidth. Stereo 48 kHz with 32-bit slots required 3.072 MHz. |
| NET-13 · Clocks and pairing | Checked mapping with exact rational arithmetic at two times, including a 100 ppm drift and reversed arrival order. | Both mapped skews rounded to +300 µs. Offset-only gave +2,300 µs at 20 s. |
| NET-14 · Diagnostic tools | Parsed both Ethernet captures with dpkt and compared sender, receiving observer, app, port, queue counters and age. | Three witnesses distinguished path gaps, observer drops, socket overflow, wrong port and late delivery. |

## Executed checks

- All 14 default programs compiled in host GCC and the shipped Clang/Wasm toolchain. Each matched its authored output. An additional 119 host input cases and 14 invalid inputs were exercised. One changed input per lesson also ran through the shipped compiler and matched the host output.
- Offline Chrome exercised all 14 topic-specific controls at 1,366 and 360 CSS pixels, all three reading modes, downloadable fixtures, keyboard input and a saved note after reload. The visible compiler ran the two-clock example with input `1 400` and admitted one of the two pairs.
- The full site contains 278 lessons and 234 accepted topic groups across 14 subjects. See the [whole-site checks](../site-review/AUDIT.md) for browser, revision, route, streaming-media, static-host and compiler details.

## Evidence boundaries

Packet timestamps, loss cases, electrical levels, SerDes/CSI counters and peripheral observations are controlled fixtures. TCP, UDP and MQTT communication ran on loopback. CAN delivery used a software bus. The vehicle service design and clock model do not certify DDS, TSN or PTP operation on installed hardware. No physical ECU, sensor, Jetson, Qualcomm or Renesas board was used for this batch.

[Host observations](host-results.json) · [Changed-input compiler output](worked-inputs.json) · [Browser results](browser-results.json) · [Acceptance by group](acceptance.json) · [Practice files and reproduction](../../native/networks-foundations/README.md)

