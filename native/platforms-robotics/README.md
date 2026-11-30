# Board and robotics companion

Original educational examples for Fieldwork Engineering Studio by Aditya Kumar Sharma.

The website's thirteen editable C++ examples are portable models with actual compiler output. This companion adds host contract checks and source for separately installed ROS/Gazebo/CARLA environments. No vendor SDK, licensed assets, firmware or hardware images are bundled. No board was flashed or benchmarked. See the internal audit for exactly which checks ran.

## Start with portable exercises

From the project root:

```bash
python3 native/platforms-robotics/verify.py
node --test tests/platform-labs.test.cjs
# Executes the shipped Clang/Wasm compiler under Node:
node tests/cpp-compiler.test.cjs platforms-robotics
```

`contracts.py` checks manifest fields, quantization, frame transforms, replay gaps and bounded sensor-frame matching. It implements no hardware, ROS, DDS, MCAP or physical simulator. The native verification report contains source hashes and explicit execution boundaries. The frame buffer deliberately keeps only a bounded set of future frames and rejects substitution for the requested ID. Modify its capacity, reorder arrivals and remove the required frame; a missing result must remain missing.

## Real ROS 2 C++ package — optional environment

Teaching baseline: **ROS 2 Jazzy on supported Ubuntu 24.04**. Install ROS and development dependencies using the official distribution instructions. This package requires `ament_cmake`, `rclcpp`, `sensor_msgs`, `std_srvs`, `rcl_interfaces`, launch/launch_ros, ament_index_python, robot_state_publisher and colcon. Bag/visualization exercises additionally require rosbag2, its MCAP storage plugin and RViz. Inspect the package manifest before using dependency installation tools. Nothing here installs packages automatically.

The package provides synthetic **16×16 mono8 images**, a best-effort publisher/subscriber, a bounded enable/disable service, startup-only parameters and a fixed camera URDF. Pixel value cycles modulo 256; it is not a complete sequence counter. It provides no real camera calibration, CameraInfo, action server or production perception. Namespaced `/lab/image` messages identify `camera_optical`, whose mount is deliberately specified in the URDF.

In a shell with that ROS distribution installed:

```bash
source /opt/ros/jazzy/setup.bash
cd native/platforms-robotics/ros_ws
colcon build --packages-select fieldwork_lab
source install/setup.bash
ros2 launch fieldwork_lab demo.launch.py rate_hz:=10.0
```

In a second sourced shell:

```bash
ros2 node list
ros2 topic info /lab/image --verbose
ros2 topic hz /lab/image
ros2 topic echo /lab/image --once --qos-reliability best_effort
ros2 service call /lab/enable std_srvs/srv/SetBool '{data: false}'
ros2 service call /lab/enable std_srvs/srv/SetBool '{data: true}'
ros2 param describe /lab/camera_contract rate_hz
```

Expected behavior (instructions, not a captured run): each image has width/height/step 16, encoding mono8 and 256 bytes. The subscriber logs received values and timestamps. Disable pauses image production; enable resumes. A runtime change to `rate_hz` is rejected as read-only. Restart launch with another valid rate. Values outside 1–100 Hz fail clearly.

Restart with `reliable_subscriber:=true`: the internal subscriber now requests reliable delivery while its publisher remains best effort, so it should receive no images and may produce middleware compatibility warnings. Inspect endpoints rather than assuming the publisher stopped. The CLI's own subscription is a different endpoint and may still receive data.

The example uses a wall timer and stamps at creation with the node's ROS clock. Keep it in wall-time mode for this exercise. To study bag time, stop the live publisher and run dedicated replay consumers with `use_sim_time=true`; do not feed a paused simulation clock to this wall-timer publisher and treat repeated stamps as a real sensor.

### Frames and RViz

Use `base_link` as the RViz fixed frame; add TF and Image displays, select `/lab/image` and an appropriate sensor-data QoS. The static camera mount is `(1,0,1)` m. Optical axes rotate into body axes by `(x,y,z)_optical → (z,-x,-y)_body`. Inspect the URDF rather than inserting a second publisher for the same transform.

```bash
ros2 run tf2_ros tf2_echo base_link camera_optical
```

Image display checks a 2D image stream. A projected Camera display requires real matching CameraInfo, which this synthetic package does not supply. Add intrinsics only after defining the synthetic or real camera model. No fake calibration is bundled.

### Record and replay using MCAP

Run these only with rosbag2 and the MCAP storage plugin installed. Use a fresh output path; do not overwrite an existing bag:

```bash
ros2 bag record --storage mcap --output fieldwork_capture /lab/image /tf /tf_static
# Stop recording cleanly with Ctrl+C, then inspect:
ros2 bag info fieldwork_capture
# Stop live publication. Configure replay consumers with use_sim_time=true.
ros2 bag play fieldwork_capture --clock
```

Inspect recording QoS and static-transform capture, topic counts, stamps and loss warnings. For a real camera add its CameraInfo and other needed calibration/state topics. Preserve source/configuration versions beside the bag. Looping/seeking may change time epochs; consumers must handle that. No bag generated by these commands is claimed to exist in the delivered ZIP.

## Gazebo Harmonic — optional environment

Use the documented Jazzy/Harmonic pairing and the matching `ros_gz_bridge`. From this companion directory:

```bash
gz sim -r box.sdf
# Separate sourced terminal; quote '[' so the shell cannot expand it:
ros2 run ros_gz_bridge parameter_bridge '/clock@rosgraph_msgs/msg/Clock[gz.msgs.Clock'
ros2 topic echo /clock --once
```

The box begins with its center at z=2 m and should fall onto the ground. The cube is 0.5 m on each side, mass 1 kg, and diagonal inertia `m*(0.5²+0.5²)/12`. It should settle near center z=0.25 m subject to contact solver details. Compare decreasing integration step and solver behavior; this is not a robot controller or sensor scene. If `/clock` is absent or world-prefixed, inspect `gz topic -l` and bridge the observed clock path with the correct direction/type. Run ROS consumers with simulated time. Add virtual sensors only with supported plugins, cadence, frame and calibration contracts.

## CARLA 0.9.15 — optional environment

Run an already installed **disposable, otherwise idle** CARLA server with its matching Python API. The client changes the shared world's stepping temporarily; it does not start a server, drive a vehicle or provision a machine.

```bash
python3 carla_frames.py --host 127.0.0.1 --port 2000 --frames 20
```

It creates one world-fixed RGB camera, advances fixed 0.05 s ticks, waits up to 5 s for each matching sensor frame and reports equal world/sensor IDs. Future frames are bounded; stale frames are discarded. No match means a clear timeout, never a substituted image. Its `finally` path stops/destroys its sensor and restores the original world settings. Only one client should tick. If another client or Traffic Manager is active, coordinate their time mode first. The camera origin might not give a useful view on a particular map; choose a map-specific transform before making visual claims. No images are saved by this exercise.

## Boards — gather evidence before modifying a device

Read [board-contracts.md](board-contracts.md). Each target requires its exact part/carrier/BSP/runtime combination, a supported build host, a known-good recovery path and documented tool access. The templates intentionally contain unfilled fields and are not deployable. The public product name is Dragonwing IQ-9075 EVK; the learner's physical board revision remains to be inspected.

## Isaac and vehicle workflow

Read [simulation-contract.md](simulation-contract.md). Use the chosen release's requirements checker and ROS bridge compatibility matrix. Isaac Sim, Isaac Lab and Isaac ROS have different roles. A Mac editing this project is not evidence of local workstation-simulator support. Simulink/CarSim and some vendor components require their own licenses; neither installers nor copied assets are included.
