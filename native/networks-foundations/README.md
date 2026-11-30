# Protocol practice files

Open the extracted website and choose **Networks & protocols**. All fourteen lessons, visual traces, quizzes and the C++ workbench operate locally from the main index. Set the values in the trace controls or type the lesson’s example into the C++ standard-input box and run the program. Each program also has a default input.

## Replays you can inspect

| Files | What to look for |
|---|---|
| `routed.pcap`, `wrong-prefix.pcap` | Compare the ARP target on VLAN 20. In the routed capture the UDP destination IP belongs to the logger and the destination MAC belongs to the gateway. |
| `video-rtp.pcap` | Decode UDP port 5004 as RTP with dynamic payload type 96. Compare sequence wrap, timestamp wrap, marker and fragment start/end. The last pair arrives in reverse sequence. Payloads are illustrative bytes for packet inspection. |
| `serial-traces.csv` | Each row gives a sampled digital level. The stretch interval is in its own column. An oscilloscope would be required for analog rise time and voltage margin. |
| `vehicle.log`, `vehicle.dbc` | Read the two standard CAN IDs, then apply the DBC to decode 46.60 km/h and 40 °C. |
| `diagnostic.txt` | Follow a read-only request, response pending, first frame, flow-control grant and final consecutive frame. |
| `camera-intervals.csv`, `clock-pairs.csv` | Localize the first discrepant counter, then align capture clocks using two paired anchors. |
| `sender.pcap`, `receiver-gap.pcap`, `observations.csv` | Compare IDs 100–105 at each observation point. Two missing observations have several possible explanations. Inspect queue/capture counters and ports. |

The capture files are authored fixtures. All PCAP times are relative to a synthetic origin. Ethernet FCS is omitted. The flows contain no vehicle or user data.

## Run the local socket example

From the project root, run `python3 native/networks-foundations/loopback.py`. The client and server use private, ephemeral loopback ports. The example checks bounded TCP reads, coalesced record handling, half-close inside a record, a bad length and two UDP datagrams. The observed read sizes may differ across operating systems.

## Reproduce the author checks

Use a host with Python 3, Node, a C++17 compiler and the following optional developer packages. The website requires none of them. The virtual CAN exercise runs in process. The MQTT broker uses loopback and MQTT 3.1.1. Its deliberate duplicate is a repeated application publication.

```sh
python3 -m venv /tmp/fieldwork-protocol-python
/tmp/fieldwork-protocol-python/bin/pip install python-can==4.6.1 cantools==40.7.1 dpkt==1.9.8 udsoncan==1.26.1
npm install --prefix /tmp/fieldwork-protocol-node aedes@0.51.3 mqtt@5.16.1
NODE_PATH=/tmp/fieldwork-protocol-node/node_modules /tmp/fieldwork-protocol-python/bin/python project/networks-foundations/practice.py
node project/networks-foundations/verify-workbenches.cjs
```

Run `python3 native/networks-foundations/captures.py` to regenerate the synthetic Ethernet captures and serial levels. Run `python3 project/networks-foundations/build.py` after editing either chapter JSON or an example source. `project/networks-foundations/browser.py` uses Python Playwright and a local Chromium executable selected with `FIELDWORK_CHROME`. Full results and evidence boundaries are in [the network review](../../project/networks-foundations/AUDIT.md).

