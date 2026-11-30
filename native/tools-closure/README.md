# Tools, Python & Data — practical companion

These are original small fixtures connecting Python/data work to the existing embedded C++, AI, board and ROS lessons. The website editor executes C++; Python runs in a separate local interpreter. No account or cloud resource is needed for these exercises.

## Run the recorded host workflow

Use Python3.12 on Linux for the recorded baseline. Create a virtual environment, activate it using your platform's shell, then install the dependencies below. The exact installed versions are in `../../project/tools-closure/native-results.json`; packages are not bundled in the ZIP.

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install numpy==2.5.5 onnx==1.17.0 onnxruntime==1.20.1 opencv-python-headless==4.11.0.86 pytest==8.3.5 coverage==7.8.0
python native/tools-closure/verify.py
```

Run from the website root. If your interpreter/platform cannot install these wheels, choose a supported combination and record that change. The recorded package list is an environment observation, not a transitive lock or security endorsement. The harness writes reports to `project/tools-closure/`, uses temporary files, and starts an ephemeral **127.0.0.1** HTTP server that is shut down in `finally`. Do not bind the teaching service to a public interface.

## Exercise map

| Lesson group | Open and modify | Meaningful next experiment |
|---|---|---|
| PY-01 | contracts.py, engineer.py | Add a valid sample, then bool sequence, NaN timestamp and reversed time; retain the old result on rejection |
| PY-02 | numeric.py | Change HWC to NCHW, fix the broadcast axis, inspect transpose strides and channel-order fixture |
| PY-03 | verify.py subprocess section | Change the literal argument and child exit; keep timeout and stdout/stderr contracts |
| DATA-01 | artifacts.py | Change one payload byte; regenerate the manifest only for an intentional new version |
| DATA-02 | local_service.py, verify.py HTTP section | Increase transient failures above the attempt budget; observe that no success is invented |
| DATA-03 | local_service.py telemetry handler | Retry the same event, then reuse its ID with changed content and require409 |
| TOOL-06 | model_lab.py | Change one weight, predict the output, inspect tiny.onnx in an installed Netron viewer |
| TOOL-07 | deployment.py | Change BSP/runtime/model hash and observe preflight rejection |
| TOOL-08 | packet_lab.py | Truncate PCAP, alter UDP length, or set a CAN flag; reject unsupported semantics |
| TOOL-09 | test_contracts.py | Add boundary/property cases and inspect JUnit plus branch/statement coverage |
| TOOL-10 | contracts.fresh and verify.py scenario | Change age budget or introduce a clock reversal; use completed robotics companions for ROS integration |
| TOOL-11 | Dockerfile, environment_record | Resolve an approved base-image digest, then build only in an available Docker environment |
| TOOL-12 | deployment.select_slot | Add health failures and state-migration assumptions; no real board operation is performed |

## Observe actual artifacts

`project/tools-closure/tiny.onnx` is an original tiny MatMul/Add/Relu model. The CPU runtime executes three inputs and compares them with NumPy; no pretrained assets are downloaded. `original.pcap` contains one synthetic Ethernet/IPv4/UDP packet. It is suitable for offline inspection with an installed Wireshark or `tshark -r project/tools-closure/original.pcap`, but the current evidence does not claim that viewer ran. `junit.xml`, `pytest-log.txt` and `coverage.json` report the actual requirements test run. Coverage measures only that pytest run; the other integration experiments are separately recorded.

The local HTTP fixture has finite test data, an in-memory object/event store, a body limit and ephemeral tokens. It lacks TLS, persistence, production concurrency, provider API compatibility and production resource isolation. The retry test makes bounded immediate retries to avoid sleeps; the visual/C++ model explains backoff separately. Tokens are generated in memory and are not written to evidence.

## Optional installed-tool work

- **PyTorch:** run torch_recipe.py only after installing a supported build. It checks the same numerical expression, not an ONNX exporter. For a real exporter experiment use the release-specific PyTorch ONNX tutorial, freeze model/input/environment, validate the exported graph and compare tensors/task metrics.
- **Vendor inference:** use the board-specific supported SDK/BSP from the completed board lessons. Keep model hash, shape/precision, calibration data, exact converter/runtime commands and actual logs. Inspect fallback/partitions and end-to-end target timing. HyCo is the current Renesas reference; do not assume access or licenses.
- **Network tools:** inspect the original PCAP offline. For SocketCAN first establish an authorized isolated virtual/test bus; no transmit commands are executed here. Hardware timing, DBC configuration and licensed CANoe/CANalyzer remain separate.
- **Testing tools:** prior native/tools-foundations/build-lab contains actual CMake/CTest examples. GoogleTest/Catch2/VectorCAST are explained in the lesson with primary documentation; this batch executes pytest/coverage only. No certification or MC/DC claim is made.
- **Simulation:** native/platforms-robotics and the completed ROS/Simulation lessons contain middleware/simulator workflows. This companion's scenario is ordinary host logic, not Gazebo/CARLA/Isaac output.
- **Containers:** Dockerfile requires PYTHON_BASE to be a reviewed image reference, preferably an approved digest. Build with `docker build --build-arg PYTHON_BASE=YOUR_APPROVED_REFERENCE -t fieldwork-cli native/tools-closure`. Mount readable input and a directory writable by UID65532. No image is built or published in the recorded run.
- **Board operations:** fill in board-record.md, follow the actual vendor procedure and obtain authorized hardware access. This project performs no erase, flash, boot change, fuse operation or target reset.

## Interpreting results

Each host check is a narrow claim about these inputs and implementation. Source hashes bind the record to the checked files. The report separately lists tools and environments not executed. A passing model, packet parser or rollback simulation does not validate a real accelerator, network, vehicle or boot chain. Reuse the previous batches' valid evidence rather than rerunning unrelated hardware workflows.
