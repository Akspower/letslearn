# A simulation run is an experiment

Write the question first: sensor robustness, controller behavior, policy learning, vehicle dynamics, scheduling or ECU interaction. Choose the tool whose model supports that question, then record its limitations.

| Tool | Core role | Separate concern |
|---|---|---|
| Gazebo Harmonic | Robot/world physics and configured virtual sensors | Supported SDF/plugins, ROS bridge, valid mass/inertia and sensor timing |
| CARLA 0.9.15 | Driving scenes, actors, virtual sensors and traffic APIs | Time owner, frame matching, map/scenario seeds, validated dynamics assumptions |
| Isaac Sim | Robot scenes, physics and synthetic sensors/data | Release-specific host/GPU/driver requirements, assets, bridge and API compatibility |
| Isaac Lab | Robot-learning environments/training workflows | Observation/action/reward/reset/termination contracts, policy transfer |
| Isaac ROS | Supported accelerated ROS pipelines | Device/OS/package compatibility; it is not the workstation simulator |
| Simulink / CarSim | Control/system modeling / vehicle dynamics with licensed workflows | Installed products, model validation, solver/co-simulation timing and licensing |

## Run manifest

Record exact engine/build, plugins, OS/GPU/driver, map/scene and asset hashes, coordinate/unit conventions, physics solver and step, sensor rates/intrinsics/extrinsics/latency, clock/tick owner, random algorithm/seeds, controller revision/parameters and scenario initial conditions. Separate simulated truth from observations available to the algorithm. Store termination reason and any missing sensor frames.

The Isaac Sim `latest` reference is a navigation entry, not a reproducibility pin. Select a numbered supported release and its cross-product matrix before installation. Run its compatibility checker. Do not assume that any CUDA GPU, a Jetson, or an Apple M4 satisfies workstation RTX requirements. No cloud account is created and no remote workload is launched by this companion.

## Original end-to-end practice

1. Use the portable Euler example to predict stopping distance for two step sizes; compare to the analytic constant-deceleration formula.
2. Add a fixed sensor delay, then seeded noise/dropout. Preserve a baseline and change one factor at a time.
3. In an installed engine, implement the same declared scenario using that release's supported API and compare its truth/output stream. Save actual observations; do not relabel the portable output as engine output.
4. For ROS integration, inspect message types/QoS, TF ownership and clocks. Measure frame age at the algorithm boundary.
5. For learning, define observations, action limits, normalization, reward components, termination versus truncation and reset distributions. Keep evaluation scenes separate from tuning.
6. For co-simulation, specify which solver advances time, sample/hold behavior, units/axes and communication delay. Check for algebraic loops and solver instability.
7. Report task metrics over representative seeds/scenarios, plus sensitivity to model assumptions. A rendered scene and a high reward are not physical validation.

## Failure experiments

- Remove a sensor frame: the barrier must time out without substituting a newer frame.
- Jump simulated time backward: reset or explicitly reinitialize time-dependent state.
- Change optical/body axis mapping: a known point must fail the geometry check.
- Change latency without retraining: inspect policy/controller stability and task metrics, not only inference duration.
- Randomize an unrealistic parameter range: document that it is a stress test, not a measured deployment distribution.

Tool-specific instructions and primary references are linked from the seven ROS/simulation lessons. Optional engine/board runs remain unexecuted until someone with the named environment records them.
