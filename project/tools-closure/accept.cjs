const fs=require('fs'),crypto=require('crypto'),{load,root}=require('../review/load.cjs'),w=load();
const native=JSON.parse(fs.readFileSync(root+'/project/tools-closure/native-results.json')),wasm=JSON.parse(fs.readFileSync(root+'/project/tools-closure-compiler-results.json')),fixtures=JSON.parse(fs.readFileSync(root+'/project/tools-closure-fixtures.json'));
if(native.passed!==native.checks.length||wasm.passed!==13||fixtures.length!==13)throw Error('Host/compiler evidence incomplete');
for(const [file,hash] of Object.entries(native.source_hashes))if(crypto.createHash('sha256').update(fs.readFileSync(root+'/native/tools-closure/'+file)).digest('hex')!==hash)throw Error('Stale native evidence: '+file);
for(const f of fixtures){if(crypto.createHash('sha256').update(fs.readFileSync(root+'/examples/'+f.file)).digest('hex')!==f.sha256)throw Error('Stale example: '+f.file);const result=wasm.results.find(r=>r.name===f.id);if(!result?.passed||result.observed_stdout!==f.output)throw Error('Compiler evidence mismatch: '+f.id);}
const reviews={
'PY-01':'Python objects/types, iteration/functions, runtime validation, exceptions, bounded files, atomic output and environments; real CLI acceptance/rejection exercised.',
'PY-02':'NumPy shapes/strides/views, broadcasting/axis errors, dtype overflow, contiguous conversion, vectorization and OpenCV fixture; actual NumPy/OpenCV execution.',
'PY-03':'Argparse, subprocess argument arrays/exit/timeout, bounded output/logging, pytest artifacts and C++ integration ownership; actual CLI/process checks.',
'DATA-01':'Dataset schemas/clock/units, hashes/versions/splits, compression/provenance and replay; actual canonical bytes, SHA256, gzip and corruption/reversal checks.',
'DATA-02':'Object-store identity, idempotency, retry/permission/retention/cost contracts; actual bounded loopback HTTP fixture. No real cloud/provider/durability claim.',
'DATA-03':'REST schema, idempotency, telemetry/error semantics, health/readiness, CI/artifact/secrets/rollout; actual local event accept/duplicate/conflict and health requests.',
'TOOL-06':'PyTorch evaluation/checkpoint/reproducibility workflow, ONNX/Netron/runtime/evaluation/tracking; original ONNX checker and CPU inference compared to NumPy. PyTorch/viewer optional unexecuted.',
'TOOL-07':'Versioned TensorRT/QAIRT-QNN/HyCo compatibility, graph partitions/calibration/latency/accuracy; actual host metadata/hash preflight and cost models. Vendor SDKs/targets unexecuted.',
'TOOL-08':'Capture/decode layers, Wireshark/tshark/tcpdump, SocketCAN/can-utils and licensed CAN tools; original PCAP generation/parser and malformed frames checked. No live capture/bus or licensed execution.',
'TOOL-09':'Requirements/oracles, CTest/framework roles, pytest/property/mutation/coverage/static/safety distinctions and VectorCAST workflow; actual17 pytest cases, JUnit/coverage and detected deliberate mutant. No certification claim.',
'TOOL-10':'ROS2 CLI/launch/QoS/TF/RViz/bags and simulator ownership, clock/scenario/oracle/faults; bounded host freshness/replay scenario executed, actual middleware/simulators unexecuted.',
'TOOL-11':'Venv/container/kernel boundaries, dependency/image/artifact identity, CI/cache/secrets and local delivery; actual package/source/environment record. Dockerfile source-reviewed, Docker/cloud unexecuted.',
'TOOL-12':'Board/BSP/kernel/firmware identity, provisioning/tracing and recovery/update trial contract; host hash/compatibility/rollback models executed. No physical boot/flash/recovery validation.'
};
const groups=w.STUDIO_COVERAGE.filter(g=>g.subject==='tools').slice(13);
const evidence=['project/tools-closure-fixtures.json','project/tools-closure-compiler-results.json','project/tools-closure/native-results.json','native/tools-closure/README.md','native/tools-closure/board-record.md','native/tools-closure/model_lab.py','native/tools-closure/verify.py','tests/data-tools-labs.test.cjs'];
const topics=groups.map((g,i)=>{const lessons=w.STUDIO_DATA.lessons.filter(l=>l.topic===g.id);if(lessons.length!==1)throw Error('Missing teaching scope '+g.id);return {id:g.id,title:g.title,scope:g.scope,lessons:lessons.map(l=>l.id),gates:[true,true,true,true],review:reviews[g.id],change:'Remaining13 tools/Python/data teaching scopes delivered',next:'Teaching acceptance is distinct from physical bench, cross-target and GPU/vendor-tool execution. Optional target experiments need their named environment; no whole-product release acceptance is implied.',sources:lessons.flatMap(l=>l.sources),evidence};});
fs.writeFileSync(root+'/project/tools-closure/acceptance.json',JSON.stringify({contract:'All26 tools/Python/data teaching scopes complete with prior first13 evidence retained; actual Python/data/model/service tests remain separate from optional device/vendor/licensed execution.',topics},null,2));
fs.writeFileSync(root+'/assets/content-tools-closure-status.js','window.STUDIO_TOOLS_REVIEW.push(...'+JSON.stringify(topics,null,2)+');\n');
console.log(JSON.stringify({groups:topics.length,native:native.passed,wasm:wasm.passed,remainingTools:0}));
