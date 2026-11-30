window.STUDIO_NETWORK_REVIEW = [
  {
    "id": "NET-01",
    "title": "Network layers and encapsulation",
    "scope": "Layering/encapsulation, frames/packets/segments, MAC versus IP, MTU, throughput/goodput/latency/jitter/loss, bandwidth-delay product and queues",
    "lessons": [
      "net-wire-budget"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Follow one payload through headers and estimate end-to-end timing",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "RFC 894 · IPv4 over Ethernet",
        "https://www.rfc-editor.org/rfc/rfc894.html"
      ],
      [
        "RFC 6349 · throughput, RTT and bandwidth–delay product",
        "https://www.rfc-editor.org/rfc/rfc6349.html"
      ],
      [
        "RFC 8085 · UDP message size and congestion",
        "https://www.rfc-editor.org/rfc/rfc8085.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_wire_budget.cpp"
    ]
  },
  {
    "id": "NET-02",
    "title": "Ethernet switching and IP routing",
    "scope": "Ethernet PHY/MAC, switching, broadcast/multicast, VLANs, ARP/neighbor discovery, IPv4/IPv6, CIDR/subnets, routing, NAT, DHCP and DNS",
    "lessons": [
      "net-next-hop"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Diagnose a controlled connectivity failure using addresses, routes and captures",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "RFC 826 · ARP",
        "https://www.rfc-editor.org/rfc/rfc826.html"
      ],
      [
        "RFC 4632 · CIDR",
        "https://www.rfc-editor.org/rfc/rfc4632.html"
      ],
      [
        "RFC 4861 · IPv6 Neighbor Discovery",
        "https://www.rfc-editor.org/rfc/rfc4861.html"
      ],
      [
        "RFC 2131 · DHCP",
        "https://www.rfc-editor.org/rfc/rfc2131.html"
      ],
      [
        "RFC 1034 · DNS concepts",
        "https://www.rfc-editor.org/rfc/rfc1034.html"
      ],
      [
        "RFC 3022 · traditional NAT",
        "https://www.rfc-editor.org/rfc/rfc3022.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_next_hop.cpp"
    ]
  },
  {
    "id": "NET-03",
    "title": "TCP streams and UDP datagrams",
    "scope": "UDP datagrams versus TCP byte streams, handshake/close, sequence/acknowledgment, retransmission, flow/congestion control, socket buffering, framing and partial I/O",
    "lessons": [
      "net-stream-framing"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Implement a small client/server pair that handles split/coalesced reads and disconnects",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "RFC 9293 · TCP",
        "https://www.rfc-editor.org/rfc/rfc9293.html"
      ],
      [
        "RFC 5681 · TCP congestion control",
        "https://www.rfc-editor.org/rfc/rfc5681.html"
      ],
      [
        "RFC 8085 · UDP usage",
        "https://www.rfc-editor.org/rfc/rfc8085.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_stream_frames.cpp"
    ]
  },
  {
    "id": "NET-04",
    "title": "Sockets and nonblocking I/O",
    "scope": "Socket lifecycle/options, nonblocking connect/I/O, poll/epoll, timeouts/retries, endian conversion, serialization, checksums, CRC and protocol versioning",
    "lessons": [
      "net-socket-record"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Test malformed/truncated messages, bounded buffers and orderly resource cleanup",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "Linux connect(2) · nonblocking result",
        "https://man7.org/linux/man-pages/man2/connect.2.html"
      ],
      [
        "Linux poll(2) · readiness and timeouts",
        "https://man7.org/linux/man-pages/man2/poll.2.html"
      ],
      [
        "Linux epoll(7) · level and edge triggering",
        "https://man7.org/linux/man-pages/man7/epoll.7.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_record_crc.cpp"
    ]
  },
  {
    "id": "NET-05",
    "title": "HTTP, WebSocket and MQTT",
    "scope": "HTTP/REST, TLS/certificates concepts, WebSockets, MQTT QoS/retained/session behavior, pub-sub versus request-response and reconnect policies",
    "lessons": [
      "net-telemetry-events"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Stream synthetic telemetry with duplicates/drop/reconnect and declared delivery semantics",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "RFC 9110 · HTTP semantics",
        "https://www.rfc-editor.org/rfc/rfc9110.html"
      ],
      [
        "RFC 8446 · TLS 1.3",
        "https://www.rfc-editor.org/rfc/rfc8446.html"
      ],
      [
        "RFC 6455 · WebSocket",
        "https://www.rfc-editor.org/rfc/rfc6455.html"
      ],
      [
        "OASIS · MQTT 5.0 specification",
        "https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_telemetry_delivery.cpp"
    ]
  },
  {
    "id": "NET-06",
    "title": "Video with RTP, RTCP and RTSP",
    "scope": "RTP/RTCP/RTSP, codec payloads, packetization, timestamps, jitter buffers, buffering versus latency and network-video synchronization",
    "lessons": [
      "net-video-playout"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Correlate capture timestamps, packet timing and decoded frame age",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "RFC 3550 · RTP and RTCP",
        "https://www.rfc-editor.org/rfc/rfc3550.html"
      ],
      [
        "RFC 6184 · H.264 RTP payload format",
        "https://www.rfc-editor.org/rfc/rfc6184.html"
      ],
      [
        "RFC 7826 · RTSP 2.0",
        "https://www.rfc-editor.org/rfc/rfc7826.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_video_playout.cpp"
    ]
  },
  {
    "id": "NET-07",
    "title": "UART, SPI and I²C",
    "scope": "UART framing/baud/parity/voltage, SPI modes/chip select, I2C addressing/pull-ups/ACK/clock stretching, GPIO/interrupts and logic levels",
    "lessons": [
      "net-serial-traces"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Decode a trace and diagnose framing, clock or missing-ACK failures",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "NXP UM10204 · I²C bus specification",
        "https://www.nxp.com/docs/en/user-guide/UM10204.pdf"
      ],
      [
        "Linux kernel · SPI introduction",
        "https://docs.kernel.org/spi/spi-summary.html"
      ],
      [
        "Linux kernel · I²C protocol",
        "https://docs.kernel.org/i2c/i2c-protocol.html"
      ],
      [
        "Microchip · USART frame formats",
        "https://onlinedocs.microchip.com/oxy/GUID-B990D80E-52D0-4869-8631-E8A045F89631-en-US-4/GUID-24859506-5273-4ECA-A26F-0DABBF7D777C.html"
      ],
      [
        "Microchip · SPI modes",
        "https://onlinedocs.microchip.com/oxy/GUID-74578654-4F5F-4B29-9F3C-6C3B1F1DF670-en-US-2/GUID-A7DA5A86-7BEA-4E52-9A30-68D9FEF59332.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_serial_trace.cpp"
    ]
  },
  {
    "id": "NET-08",
    "title": "CAN, CAN FD and LIN",
    "scope": "CAN/CAN FD identifiers/arbitration, bit timing, stuffing, ACK/error frames, bus states/termination, acceptance filters, signals/DBC concepts and LIN context",
    "lessons": [
      "net-can-filter"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Parse/replay a known trace; calculate an explicitly assumed load budget",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "CiA · classical CAN",
        "https://www.can-cia.org/can-knowledge/can-cc"
      ],
      [
        "CiA · CAN FD",
        "https://www.can-cia.org/can-knowledge/can-fd-the-basic-idea"
      ],
      [
        "Linux · SocketCAN and filters",
        "https://docs.kernel.org/networking/can.html"
      ],
      [
        "CSS Electronics · LIN bus and schedule",
        "https://www.csselectronics.com/pages/lin-bus-protocol-intro-basics"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_can_filter.cpp"
    ]
  },
  {
    "id": "NET-09",
    "title": "UDS diagnostics and ISO-TP",
    "scope": "UDS sessions/services, DTCs, positive/negative responses, timing, addressing, ISO-TP segmentation/flow control, DoIP and OBD context",
    "lessons": [
      "net-uds-reply"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Exercise a simulated diagnostic state machine including timeout and negative-response handling",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "Linux · ISO 15765-2 transport",
        "https://docs.kernel.org/networking/iso15765-2.html"
      ],
      [
        "udsoncan · diagnostic services",
        "https://udsoncan.readthedocs.io/en/latest/udsoncan/services.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_uds_reply.cpp"
    ]
  },
  {
    "id": "NET-10",
    "title": "Automotive Ethernet and service discovery",
    "scope": "Automotive Ethernet, SOME/IP/service discovery, DDS discovery/QoS, ROS 2 transport relationship, PTP clock synchronization and TSN concepts",
    "lessons": [
      "net-service-age"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Separate clock alignment, delivery reliability and application freshness in a design exercise",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "COVESA · SOME/IP communication and discovery",
        "https://github.com/COVESA/vsomeip/wiki/vsomeip-in-10-minutes"
      ],
      [
        "ROS 2 · QoS concepts and compatibility",
        "https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html"
      ],
      [
        "LinuxPTP · clock and timestamp choices",
        "https://www.linuxptp.org/documentation/ptp4l/"
      ],
      [
        "IEEE 802.1 · Time-Sensitive Networking",
        "https://1.ieee802.org/tsn/"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_service_age.cpp"
    ]
  },
  {
    "id": "NET-11",
    "title": "Camera data and control over MIPI",
    "scope": "MIPI CSI-2 packet/virtual-channel/lane concepts, D-PHY/C-PHY awareness, I2C/CCI control, GMSL/FPD-Link SerDes and trigger/frame synchronization",
    "lessons": [
      "net-csi-counters"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Diagnose missing frames using sensor, link and receiver evidence",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "MIPI Alliance · CSI-2",
        "https://www.mipi.org/specifications/csi-2"
      ],
      [
        "NVIDIA Jetson · virtual channels with GMSL",
        "https://docs.nvidia.com/jetson/archives/r36.4.4/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html"
      ],
      [
        "Texas Instruments · deserializer CSI-2 bandwidth",
        "https://www.ti.com/lit/an/sdaa236b/sdaa236b.pdf"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_csi_counters.cpp"
    ]
  },
  {
    "id": "NET-12",
    "title": "USB, PCIe and I²S",
    "scope": "USB enumeration/endpoints/transfer types/UVC, PCIe lanes/link/enumeration/BAR/DMA/MSI concepts, I2S/audio basics, Wi-Fi/BLE roles",
    "lessons": [
      "net-io-boundary"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Explain how the selected peripheral becomes usable by an application and which layer failed",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "Linux · USB host interface and endpoints",
        "https://docs.kernel.org/driver-api/usb/usb.html"
      ],
      [
        "Linux · writing PCI drivers",
        "https://docs.kernel.org/PCI/pci.html"
      ],
      [
        "NXP · I²S bus specification",
        "https://www.nxp.com/docs/en/user-manual/UM11732.pdf"
      ],
      [
        "Bluetooth SIG · Bluetooth LE primer",
        "https://www.bluetooth.com/bluetooth-le-primer/"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_io_boundary.cpp"
    ]
  },
  {
    "id": "NET-13",
    "title": "Clock alignment and capture timestamps",
    "scope": "Time domains, hardware/software timestamps, clock offset/drift, transport delay, buffering, packet/frame sequence and freshness",
    "lessons": [
      "net-clock-pairs"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Align two streams and show why arrival order alone does not establish capture synchronization",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "Linux · packet timestamping",
        "https://docs.kernel.org/networking/timestamping.html"
      ],
      [
        "LinuxPTP · clocks and timestamps",
        "https://www.linuxptp.org/documentation/ptp4l/"
      ],
      [
        "RFC 3550 · RTP clock mappings",
        "https://www.rfc-editor.org/rfc/rfc3550.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_clock_pairs.cpp"
    ]
  },
  {
    "id": "NET-14",
    "title": "Capturing and diagnosing network traffic",
    "scope": "Wireshark/tshark, tcpdump, ip/ss/ethtool, ping/traceroute concepts, iperf, controlled loss/delay, SocketCAN/can-utils and protocol decoders",
    "lessons": [
      "net-trace-diagnosis"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Choose the shortest diagnostic sequence that distinguishes two plausible causes",
    "change": "Published lesson, trace, worked examples, revision cards and editable C++.",
    "next": "Curriculum complete. Product features and release follow-up are tracked in project/NEXT_STEPS.md.",
    "sources": [
      [
        "Wireshark · TShark offline read filters",
        "https://www.wireshark.org/docs/man-pages/tshark.html"
      ],
      [
        "ESnet · iperf3 usage and results",
        "https://software.es.net/iperf/invoking.html"
      ],
      [
        "Linux CAN project · can-utils",
        "https://github.com/linux-can/can-utils"
      ],
      [
        "Linux · SocketCAN interfaces and counters",
        "https://docs.kernel.org/networking/can.html"
      ]
    ],
    "evidence": [
      "project/networks-foundations/host-results.json",
      "project/networks-foundations/worked-inputs.json",
      "project/networks-foundations/browser-results.json",
      "examples/net_trace_diagnosis.cpp"
    ]
  }
];
