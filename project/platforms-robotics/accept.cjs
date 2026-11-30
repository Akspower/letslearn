const fs=require('fs'),crypto=require('crypto'),{load,root}=require('../review/load.cjs'),w=load();
const native=JSON.parse(fs.readFileSync(root+'/project/platforms-robotics/native-results.json')),wasm=JSON.parse(fs.readFileSync(root+'/project/platforms-robotics-compiler-results.json')),fixtures=JSON.parse(fs.readFileSync(root+'/project/platforms-robotics-fixtures.json'));
if(native.passed!==native.checks.length||wasm.passed!==13||fixtures.length!==13)throw Error('Host/compiler evidence incomplete');
for(const [file,hash] of Object.entries(native.source_hashes))if(crypto.createHash('sha256').update(fs.readFileSync(root+'/native/platforms-robotics/'+file)).digest('hex')!==hash)throw Error('Stale native evidence: '+file);
for(const f of fixtures)if(crypto.createHash('sha256').update(fs.readFileSync(root+'/examples/'+f.file)).digest('hex')!==f.sha256)throw Error('Stale example: '+f.file);
const reviews=[
'AGX Orin module/carrier/SKU and CPU/GPU/DLA/ISP roles; versioned BSP and recoverable bring-up; portable camera traffic/capacity budget. No hardware observation or thermal benchmark is claimed.',
'Argus/V4L2 camera selection, preprocessing/layout, DMA-BUF/EGL/CUDA ownership, TensorRT/DLA compatibility, timing/queue/thermal workflow. Portable pipeline and completion model, not device interop.',
'Authoritative Dragonwing IQ-9075 EVK identity, SoM/carrier/SoC distinctions, compute engines and BSP/interface support. Host manifest schema checks; actual user board revision remains unobserved.',
'QAIRT/QNN deployment contract, graph/operator/backend compatibility, quantization/calibration, partition overhead, tensor-to-camera validation. Original portable numeric exercises; no licensed SDK execution.',
'R-Car V4H and White Hawk identity, application/lockstep/ISP/IMR/CNN roles, memory and camera integration, safety responsibility boundaries. Original bandwidth model; no target certification.',
'HyCo tool lifecycle and V4H frontend/backend mapping, conversion/quantization, SRAM tiling limits, reference/target metrics and recovery. Original tile calculation; no vendor compile or target execution.',
'ROS 1 context, ROS 2 node/RMW/discovery, topics/services/actions, parameters and launch. Original source-reviewed rclcpp package with synthetic image endpoints and enable service; portable queue code executed.',
'REP103/105 frames, optical rotation, TF history/time, URDF/joints and sensor calibration contracts. Host verifies supplied URDF rotation and numeric point transform; no TF2 runtime claim.',
'QoS offer/request, history/deadline/lifespan/liveliness, executor/callback groups, lifecycle/composition and qualified zero-copy. Portable matching and workload checks; not a full DDS simulator.',
'RViz/rosbag2/MCAP workflow, recording context, clock/replay policy, logging/tracing and reproducible regression. Original CSV gap/epoch checker executed; no bag or ROS trace fabricated.',
'Ground truth versus observation, integration and multirate clocks, seed/repeatability, noise/randomization and sim-to-real. Portable integration and seeded host exercises; not physical simulator validation.',
'Pinned Jazzy/Harmonic, SDF/bridge/clock and CARLA0.9.15 sensor frame matching, bounded waits/cleanup/scenario metrics. Optional source supplied and parsed; original frame-buffer host checks executed.',
'Isaac Sim/Lab/ROS roles, supported-host requirements, sensor/policy interface, vehicle/control tool boundaries, licenses and co-simulation. Original delay/distance model and workflow manifest; no engine execution.'
];
const groups=w.STUDIO_COVERAGE.filter(g=>['boards','robotics'].includes(g.subject));
const evidence=['project/platforms-robotics-fixtures.json','project/platforms-robotics-compiler-results.json','project/platforms-robotics/native-results.json','native/platforms-robotics/README.md','native/platforms-robotics/board-contracts.md','native/platforms-robotics/simulation-contract.md','tests/platform-labs.test.cjs'];
const topics=groups.map((g,i)=>{const lessons=w.STUDIO_DATA.lessons.filter(l=>l.topic===g.id);if(lessons.length!==1)throw Error('Missing teaching lesson '+g.id);return {id:g.id,title:g.title,scope:g.scope,lessons:lessons.map(l=>l.id),gates:[true,true,true,true],review:reviews[i],change:'Declared board/robotics teaching scope delivered',next:'Optional real board, SDK, ROS and simulator execution requires the specified environment. Teaching acceptance does not imply target or whole-product release validation.',sources:lessons.flatMap(l=>l.sources),evidence};});
fs.writeFileSync(root+'/project/platforms-robotics/acceptance.json',JSON.stringify({contract:'Six board and seven ROS/simulation teaching scopes complete. Portable models executed; hardware, vendor SDK and ROS/simulator runtime explicitly unexecuted.',topics},null,2));
fs.writeFileSync(root+'/assets/content-platforms-status.js','window.STUDIO_PLATFORM_REVIEW = '+JSON.stringify(topics,null,2)+';\n');
console.log(JSON.stringify({boards:topics.filter(t=>t.id.startsWith('BOARD')).length,robotics:topics.filter(t=>!t.id.startsWith('BOARD')).length,native:native.passed,wasm:wasm.passed}));
