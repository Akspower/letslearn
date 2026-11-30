# Continue Fieldwork in Antigravity

Extract the complete ZIP, open its Fieldwork_Engineering_Studio folder and keep all paths relative to that root. Double-click `index.html` to study.

## Current checkpoint

**Networks & protocols is complete at 14/14.** All 14 subjects have completed their planned teaching scope. The website has 278 published lessons and 234/234 accepted topic groups.

The internal checklist stands at 957/968 (98.9%). Curriculum 936/936, working features 16/20, final validation 5/12.

| Subject | Lessons | Accepted / planned | Remaining |
| --- | --- | --- | --- |
| C++ & algorithms | 40 | 34/34 | 0 |
| Linux & architecture | 21 | 21/21 | 0 |
| Engineering mathematics | 6 | 6/6 | 0 |
| Cameras, sensors & ISP | 15 | 14/14 | 0 |
| Computer vision & perception | 13 | 13/13 | 0 |
| AI & deep learning | 70 | 36/36 | 0 |
| GPU computing & graphics | 26 | 24/24 | 0 |
| Embedded boards | 6 | 6/6 | 0 |
| ROS & simulation | 7 | 7/7 | 0 |
| Networks & protocols | 14 | 14/14 | 0 |
| Video & GStreamer | 10 | 10/10 | 0 |
| Testing & validation | 19 | 19/19 | 0 |
| Tools, Python & data | 26 | 26/26 | 0 |
| System design | 5 | 4/4 | 0 |

## Start the next session

> Continue this existing website from F17. Read PROJECT_STATUS.md, project/NEXT_STEPS.md and the whole-site and network evidence. Open the existing project briefs. Identify the camera pipeline’s native build target, allowed input and expected output. Implement and measure the first missing profile in the available environment. Preserve Aditya Kumar Sharma attribution, all stable lesson IDs, the fieldwork.v1 personal data, static paths, local compiler and third-party notices. Deliver one private ZIP. Keep development counters in the project documents.

Begin with F17, native project profiles. Continue with F18 explanatory media and transcripts, F19 glossary and bookmarks, and F20 prerequisite connections. As evidence becomes available, close the outstanding release checks. Keep learner progress and project completion separate.

## Completed networking lessons

| Topic | Lesson | Practical task |
| --- | --- | --- |
| NET-01 | Where do the bytes and microseconds go? | Follow one payload through headers and estimate end-to-end timing |
| NET-02 | Who should the camera ARP for? | Diagnose a controlled connectivity failure using addresses, routes and captures |
| NET-03 | Why did one TCP read return half a message? | Implement a small client/server pair that handles split/coalesced reads and disconnects |
| NET-04 | Can this socket record be trusted to parse? | Test malformed/truncated messages, bounded buffers and orderly resource cleanup |
| NET-05 | Did the logger receive a new event or an old state? | Stream synthetic telemetry with duplicates/drop/reconnect and declared delivery semantics |
| NET-06 | Can this video frame still make its display time? | Correlate capture timestamps, packet timing and decoded frame age |
| NET-07 | Read a serial trace one sampling edge at a time | Decode a trace and diagnose framing, clock or missing-ACK failures |
| NET-08 | Which CAN frame wins the bus? | Parse/replay a known trace; calculate an explicitly assumed load budget |
| NET-09 | Is the diagnostic reply pending, negative or incomplete? | Exercise a simulated diagnostic state machine including timeout and negative-response handling |
| NET-10 | A reliable vehicle service can still deliver stale data | Separate clock alignment, delivery reliability and application freshness in a design exercise |
| NET-11 | A camera answers over I²C. Where did its frames go? | Diagnose missing frames using sensor, link and receiver evidence |
| NET-12 | The peripheral is listed. Can the application use it? | Explain how the selected peripheral becomes usable by an application and which layer failed |
| NET-13 | Did the two cameras expose at the same time? | Align two streams and show why arrival order alone does not establish capture synchronization |
| NET-14 | The dashboard missed two packets. Where did they disappear? | Choose the shortest diagnostic sequence that distinguishes two plausible causes |

## Source and verification

Edit chapter material in `project/networks-foundations/lessons.json` (NET-01–07) or `closure.json` (NET-08–14) beside it. Edit C++ in `examples/net_*.cpp`, and the controls in `assets/network-labs.js` and `assets/network-link-labs.js`. Rebuild with `python3 project/networks-foundations/build.py`. Verification commands and dependencies are in `native/networks-foundations/README.md`. Run the focused checks before refreshing acceptance with `node project/networks-foundations/accept.cjs` and updating this handover with `node project/review/write_report.cjs`.

Asset order in index.html loads lesson content before the curriculum index, acceptance before progress and the lab models before app.js. The workbench runs portable C++ in a local worker. Socket, MQTT and virtual-CAN companions run separately on a development host. Board timing, electrical margin and proprietary runtimes require separate evidence.

## Open release checks

- **R01** Full curriculum scope audit
- **R02** Complete source and code audit
- **R06** Full keyboard and accessibility pass
- **R07** Complete responsive and zoom matrix
- **R09** Third-party attribution and source license audit
- **R11** End-to-end project evidence review
- **R12** Final archive and setup acceptance

[Product work order](project/NEXT_STEPS.md) · [Network evidence](project/networks-foundations/AUDIT.md) · [Whole-site audit](project/site-review/AUDIT.md) · [Complete project handover](CONTINUE_PROJECT.md)
