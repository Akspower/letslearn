# Primary references

Version-specific documentation governs device and simulator work. These lessons use original models, not copied examples.

## BOARD-01 — Know the board before you bring it up.

- [AGX Orin family and SKU specifications](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/)
- [Pinned JetPack 6.1 baseline](https://developer.nvidia.com/embedded/jetpack-sdk-61)
- [Jetson platform guide](https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/)

## BOARD-02 — Keep camera buffers alive until inference is finished.

- [Jetson camera API matrix](https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/CameraDevelopment/CameraSoftwareDevelopmentSolution.html)
- [DMA-BUF ownership and synchronization](https://docs.kernel.org/driver-api/dma-buf.html)
- [TensorRT developer documentation](https://docs.nvidia.com/deeplearning/tensorrt/latest/)

## BOARD-03 — Identify IQ-9075 before selecting a runtime.

- [IQ-9075 EVK device overview](https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview)
- [Official EVK identification](https://www.qualcomm.com/developer/hardware/qualcomm-iq-9075-evaluation-kit-evk)
- [Qualcomm Linux documentation](https://dragonwingdocs.qualcomm.com/Linux)

## BOARD-04 — Deploy a tensor contract, not just a model file.

- [IQ-9075 target and BSP entry point](https://dragonwingdocs.qualcomm.com/Linux/devices/iq9075-evk/device-overview)
- [QAIRT Linux setup and versioned SDK docs](https://docs.qualcomm.com/bundle/publicresource/topics/80-63442-10/linux_setup.html)
- [Qualcomm developer documentation index](https://dragonwingdocs.qualcomm.com/llms.txt)

## BOARD-05 — Separate perception compute from safety responsibilities.

- [R-Car V4H architecture](https://www.renesas.com/en/products/r-car-v4h)
- [White Hawk board identity](https://www.renesas.com/en/design-resources/boards-kits/rtp8a779g0askb0fs0sa000)
- [RoX SDK components and licensing](https://www.renesas.com/en/software-tool/rox-software-development-kit)

## BOARD-06 — Treat compilation as a graph-to-hardware mapping.

- [HyCo architecture and V4H target](https://www.renesas.com/en/software-tool/hybrid-compiler-hyco)
- [Historical DNN compiler lifecycle](https://www.renesas.com/en/software-tool/r-car-dnn-compiler)
- [RoX SDK and licensing](https://www.renesas.com/en/software-tool/rox-software-development-kit)

## ROS-01 — Choose a topic, service or action by behavior.

- [ROS 2 Jazzy concepts](https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts.rst)
- [ROS 2 source examples](https://github.com/ros2/examples/tree/jazzy/rclcpp)
- [ROS middleware abstraction](https://github.com/ros2/rmw)

## ROS-02 — Transform a point at the time it was measured.

- [REP 103 units and axes](https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0103.rst)
- [REP 105 mobile frames](https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0105.rst)
- [Robot state publisher](https://github.com/ros/robot_state_publisher/tree/jazzy)
- [TF2 source and documentation](https://github.com/ros2/geometry2/tree/jazzy)

## ROS-03 — Match delivery requirements and callback execution.

- [Jazzy QoS contracts](https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Quality-of-Service-Settings.rst)
- [Jazzy executors](https://raw.githubusercontent.com/ros2/ros2_documentation/jazzy/source/Concepts/Intermediate/About-Executors.rst)
- [ROS 2 managed node design](https://design.ros2.org/articles/node_lifecycle.html)

## ROS-04 — A bag is evidence only with its recording contract.

- [rosbag2 storage and playback](https://github.com/ros2/rosbag2/tree/jazzy)
- [ROS 2 tracing](https://github.com/ros2/ros2_tracing/tree/jazzy)
- [RViz source and documentation](https://github.com/ros2/rviz/tree/jazzy)

## SIM-01 — Separate the world state from the sensor observation.

- [CARLA synchrony and fixed time step](https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/)
- [Gazebo simulation documentation](https://gazebosim.org/docs/harmonic/)
- [Isaac Lab learning environments](https://isaac-sim.github.io/IsaacLab/main/index.html)

## SIM-02 — Match sensor frames to the world tick.

- [Supported ROS/Gazebo pairs](https://gazebosim.org/docs/harmonic/ros_installation/)
- [Gazebo/ROS bridge](https://github.com/gazebosim/ros_gz/tree/jazzy/ros_gz_bridge)
- [CARLA synchronization rules](https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/)
- [CARLA sensor reference](https://carla.readthedocs.io/en/0.9.15/ref_sensors/)

## SIM-03 — Choose the simulator for the question you need answered.

- [Isaac Sim requirements and release selection](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html)
- [Isaac Lab documentation](https://isaac-sim.github.io/IsaacLab/main/index.html)
- [Isaac ROS role](https://developer.nvidia.com/isaac/ros)
- [Simulink product capabilities](https://www.mathworks.com/products/simulink.html)
- [CarSim vehicle simulation](https://www.carsim.com/products/carsim/)