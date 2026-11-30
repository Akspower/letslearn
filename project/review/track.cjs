const fs=require('fs'),path=require('path');const{load,root}=require('./load.cjs');const w=load(['assets/content-ai-status.js']);
const newIds=['AI-03','AI-04','AI-05','AI-07','AI-10','AI-22','AI-27','AI-30','AI-32','AI-36'];
const repaired=['AI-02','AI-06','AI-09','AI-15','AI-16','AI-17','AI-21','AI-23','AI-24','AI-25','AI-26','AI-28','AI-29','AI-31','AI-33','AI-34','AI-35'];
const next={
'AI-01':'Accepted earlier; retained layout and broadcasting regression tests.',
'AI-02':'Expand task/architecture examples and verify a full epoch with partial batches and accumulation.',
'AI-03':'Add covariance and grouped uncertainty experiments, plus a broader support/zero-probability boundary matrix.',
'AI-04':'Add executable annotation-format, corrupt-file and duplicate/near-duplicate audit fixtures.',
'AI-05':'Compare empirical weighted sampling frequencies and worker/prefetch throughput with a real loader.',
'AI-06':'Extend executable augmentation cases to masks, keypoints, crops, MixUp and CutMix under explicit label contracts.',
'AI-07':'Add runnable SVM/tree/forest/boosting/clustering/PCA comparisons on one controlled split.',
'AI-08':'Audit the complete affine/parameter-sharing scope and full gradient checks against the stated topic contract.',
'AI-09':'Add shared-node VJP/JVP and detach/no-grad framework reference cases, beyond the scalar derivative example.',
'AI-10':'Add convolution and overlapping-pool backward code checks and disconnected-graph framework failures.',
'AI-11':'Complete hard-activation, SELU and deployment-support comparisons; retain existing derivative checks.',
'AI-12':'Complete weighted/focal/Dice/IoU/contrastive/triplet/angular-margin loss examples and edge-case oracles.',
'AI-13':'Complete Nesterov and L-BFGS scope and optimizer state comparisons against versioned reference behavior.',
'AI-14':'Add parameter groups, plateau/OneCycle/restarts, EMA/SWA and interrupted scheduler replay cases.',
'AI-15':'Measure activation/gradient distributions across depth, multiple seeds and initialization families.',
'AI-16':'Add spatial InstanceNorm/GroupNorm endpoints, running-statistic updates and train/eval framework parity.',
'AI-17':'Train/overfit a tiny dataset and compare regularization with controlled held-out curves; fixed masks are illustrative.',
'AI-18':'Accepted earlier; retain 522 convolution configuration comparisons and dimensional-cost checks.',
'AI-19':'Accepted earlier; retain pooling values, border conventions and backward finite-difference checks.',
'AI-20':'Complete bicubic/area, transposed-convolution, pixel-shuffle and coordinate-alignment experiments.',
'AI-21':'Add executable SE/spatial attention/CSP/SPPF shape checks and controlled block ablations.',
'AI-22':'Build a full tiny multi-scale/multi-task graph and check odd-size shape and lifetime/peak-memory contracts.',
'AI-23':'Implement 2D PAN/BiFPN paths and odd-shape/channel/coordinate mismatch tests; current FPN is a 1D illustration.',
'AI-24':'Add anchor-free, target-assignment and distribution-bin decoding cases, each tied to a declared architecture.',
'AI-25':'Add actual RoIAlign, soft-NMS, class-aware ties, invalid boxes and set-matching comparison fixtures.',
'AI-26':'Add encoder-decoder forward shape checks, mask resizing, empty masks, depth/keypoint heads and multi-task metrics.',
'AI-27':'Add per-family architecture cards with cost/recipe contracts and measured backend comparisons; MAC model is not timing.',
'AI-28':'Add multi-head layouts, causal/all-masked behavior, patch positions and windowed/shifted-window tests.',
'AI-29':'Add RNN/LSTM/GRU/TCN examples and timestamp gaps/reset tests; synthetic EMA does not validate DMS behavior.',
'AI-30':'Add an actual framework checkpoint including optimizer/scheduler/scaler/RNG/data state and interrupted training parity.',
'AI-31':'Run a reference evaluator; add box matching, empty classes, calibration/ROC/PR, slice intervals and tracking ID fixtures.',
'AI-32':'Add a tiny trained consistency/contrastive/masked example and controlled pseudo-label feedback/active-learning study.',
'AI-33':'Perform real ONNX export and runtime parity with shape profiles, unsupported-op fallback and intermediate comparisons.',
'AI-34':'Measure task-level PTQ/QAT accuracy on representative data and actual backend rounding/saturation conventions.',
'AI-35':'Measure a compressed model end-to-end, including preprocessing/copies/postprocessing and task accuracy changes.',
'AI-36':'Add bounded audio/tokenizer/RAG workflow exercises with evaluation data; current code models sampling/cache arithmetic.'
};
const rows=w.STUDIO_COVERAGE.filter(g=>g.subject==='ai').map(g=>({id:g.id,title:g.title,scope:g.scope,lessons:g.lessons,change:newIds.includes(g.id)?'Previously empty; lesson added':repaired.includes(g.id)?'Imported lesson corrected and expanded':'Existing lesson retained',gates:newIds.includes(g.id)||repaired.includes(g.id)?[false,true,true,false]:w.STUDIO_PROGRESS.gates(g.id),next:next[g.id]}));
const foundation=JSON.parse(fs.readFileSync(path.join(root,'project/foundations/acceptance.json'),'utf8'));
for(const d of foundation.topics){const r=rows.find(r=>r.id===d.id);if(!r)throw Error('Missing topic '+d.id);r.gates=d.gates;r.change='Foundation scope completed with companion and native evidence';r.next=d.next;}
const mechanics=JSON.parse(fs.readFileSync(path.join(root,'project/mechanics/acceptance.json'),'utf8'));
for(const d of mechanics.topics){const r=rows.find(r=>r.id===d.id);if(!r)throw Error('Missing topic '+d.id);r.gates=d.gates;r.change='Training mechanics completed with PyTorch CPU evidence';r.next=d.next;}
const stability=JSON.parse(fs.readFileSync(path.join(root,'project/stability/acceptance.json'),'utf8'));
for(const d of stability.topics){const r=rows.find(r=>r.id===d.id);if(!r)throw Error('Missing topic '+d.id);r.gates=d.gates;r.change='Training stability verified with CPU experiments';r.next=d.next;}
const architecture=JSON.parse(fs.readFileSync(path.join(root,'project/architecture/acceptance.json'),'utf8'));
for(const d of architecture.topics){const r=rows.find(r=>r.id===d.id);r.gates=d.gates;r.change='Architecture teaching contracts verified on CPU';r.next=d.next;}
const models=JSON.parse(fs.readFileSync(path.join(root,'project/models/acceptance.json'),'utf8'));
for(const d of models.topics){const r=rows.find(r=>r.id===d.id);r.gates=d.gates;r.change='Model contracts verified with native CPU and compiler evidence';r.next=d.next;}
const training=JSON.parse(fs.readFileSync(path.join(root,'project/training/acceptance.json'),'utf8'));
for(const d of training.topics){const r=rows.find(r=>r.id===d.id);r.gates=d.gates;r.change='Learning workflow contracts verified with native CPU evidence';r.next=d.next;}
const deployment=JSON.parse(fs.readFileSync(path.join(root,'project/deployment/acceptance.json'),'utf8'));
for(const d of deployment.topics){const r=rows.find(r=>r.id===d.id);r.gates=d.gates;r.change='Deployment and compact generative scope verified with bounded CPU evidence';r.next=d.next;}
fs.writeFileSync(path.join(root,'assets/content-ai-status.js'),'// Gates 2/3 certify a worked experiment and practice, not full topic completion.\nwindow.STUDIO_AI_REVIEW='+JSON.stringify(rows,null,2)+';\n');
fs.writeFileSync(path.join(__dirname,'ai-scope-status.json'),JSON.stringify(rows,null,2));
console.log(rows.length+' topics tracked; '+newIds.length+' empty topics filled; '+repaired.length+' imported topics repaired.');
