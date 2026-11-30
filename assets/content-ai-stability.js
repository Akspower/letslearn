window.STUDIO_DATA.lessons.push(...[
  {
    "id": "scheduler-replay",
    "number": "95",
    "path": 3,
    "subject": "ai",
    "topic": "AI-14",
    "title": "Record the rate used by the update, not the next rate.",
    "subtitle": "Seven schedules, parameter groups, interrupted replay and averaged weights.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-14 scheduler-replay Record the rate used by the update, not the next rate. Seven schedules, parameter groups, interrupted replay and averaged weights.",
    "file": "scheduler_replay.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct State{double p=1,q=2,bp=0,bq=0;int next=0;};\nvoid step(State& s){int i=s.next;double lr=.1*std::pow(.5,i/3);s.bp=.9*s.bp+.2+.01*i;s.bq=.9*s.bq-.1;s.p-=lr*s.bp;s.q-=lr*.1*s.bq;++s.next;}\nint main(){State full,saved;std::cout<<std::fixed<<std::setprecision(6);for(int i=0;i<12;++i){double rate=.1*std::pow(.5,i/3);step(full);if(i==4)saved=full;std::cout<<\"update \"<<i+1<<\" lr \"<<rate<<\" p \"<<full.p<<\" q \"<<full.q<<'\\n';}while(saved.next<12)step(saved);double ema=1;ema=.8*ema+.2*3;ema=.8*ema+.2*5;std::cout<<\"resume_error \"<<std::abs(full.p-saved.p)+std::abs(full.q-saved.q)<<\"\\nSWA \"<<(1.+3+5)/3<<\" EMA \"<<ema<<'\\n';return full.p==saved.p&&full.q==saved.q?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>A scheduler changes the optimizer’s rate on a declared clock. Record rates before the update; advance the scheduler afterward in this recipe. Save optimizer and scheduler state together. EMA and SWA average weights; neither is a learning-rate curve.</p>",
    "understand": "<h3>Analogy: a route with changing speed limits</h3><p>The route plan changes allowed speed, while steering and accumulated motion determine the actual move. A schedule restart changes the plan, not your location. The analogy stops there: a learning rate scales a gradient-based direction, and the same number means different parameter steps for SGD and Adam.</p><h3>Separate rate, direction and parameter groups</h3><p>Plain SGD uses Δθ=−ηg; momentum and adaptive moments change the direction or scale. Group 0 here starts at base rate .1 and group 1 at .01. Log both groups. Coupled L2 adds λθ to the gradient; AdamW applies shrinkage separately, so a changing rate also changes its per-update shrink factor 1−ηλ. The chosen penalty and decay convention must be named.</p><h3>Declare the clock</h3><p>This experiment runs twelve optimizer updates. Index i=0 is the first update. Each record captures the rate immediately before optimizer.step, then the scheduler advances. StepLR(step_size=3,gamma=.5) therefore uses [.1,.1,.1,.05] for updates 1–4. Advancing once per microbatch while accumulating gradients would speed up the schedule relative to actual updates. When AMP skips an optimizer step, explicitly decide whether the schedule should advance; follow the intended framework recipe.</p><h3>Four fixed-clock recipes</h3><p>The checked formulas are step η₀·.5^floor(i/3), exponential η₀·.9^i, cosine η₀[1+cos(πi/12)]/2, and warmup η₀·min(1,(i+1)/3). This warmup initializes the first used rate to η₀/3, not zero. The cosine reaches its zero endpoint at index12, which is the next rate after the twelve recorded updates. Names alone do not define these boundary choices.</p><h3>Plateau reacts to validation</h3><p>The plateau scheduler uses mode=min, factor=.5, patience=1 and absolute threshold zero. For validation metrics [1,.9,.9,.91], the equal .9 is one bad event and .91 the second. The reduction prepares update5. Patience counts metric-evaluation events, not necessarily epochs. Record threshold, cooldown, epsilon and minimum rate if enabled. Test-set feedback must not control this model-selection process.</p><h3>OneCycle and restarts</h3><p>OneCycle here uses total_steps=12,pct_start=.25,max_lr=[.1,.01],div_factor=10,final_div_factor=100. Group0 begins .01, peaks .1 at update3, and uses .0001 at update12. It also varies SGD momentum in this fixture. Cosine warm restarts repeat every four scheduler ticks, returning to .1 at updates5 and9. They do not automatically reset weights or momentum. Different clock units or resume positions yield different trajectories.</p><h3>Checkpoint the complete update state</h3><p>The native lab interrupts after update5, saves two parameters plus optimizer and scheduler states, then restores a freshly constructed pair and exactly reproduces remaining parameters, rates and momentum on this CPU recipe. Initialize the scheduler before loading optimizer state so constructor behavior does not overwrite restored rates. Custom LambdaLR function logic is reconstructed from the same source; a generic state dictionary does not serialize arbitrary function code. Full training replay also needs RNG, data position and scaler state, covered separately.</p><h3>EMA and SWA</h3><p>SWA is the arithmetic mean of selected parameter snapshots. EMA uses a←d·a+(1−d)·θ. This actual AveragedModel experiment copies the first snapshot: [1,3,5] gives SWA=3 and EMA=2.12 at d=.8. Starting from zero gives another result unless corrected. EMA is not optimizer momentum. Averaged weights can require BatchNorm statistics to be recomputed on appropriate training data; stale buffers can invalidate the evaluation.</p><h3>Debug a shifted schedule</h3><p>Inspect the first used rate, update count, validation cadence, group configuration, schedule position and optimizer buffers. Compare rates and resulting parameters, not merely the final epoch label. The synthetic gradients isolate arithmetic; they do not establish a better YOLO training recipe or task accuracy.</p>",
    "deep": "<h3>Analogy: a route with changing speed limits</h3><p>The route plan changes allowed speed, while steering and accumulated motion determine the actual move. A schedule restart changes the plan, not your location. The analogy stops there: a learning rate scales a gradient-based direction, and the same number means different parameter steps for SGD and Adam.</p><h3>Separate rate, direction and parameter groups</h3><p>Plain SGD uses Δθ=−ηg; momentum and adaptive moments change the direction or scale. Group 0 here starts at base rate .1 and group 1 at .01. Log both groups. Coupled L2 adds λθ to the gradient; AdamW applies shrinkage separately, so a changing rate also changes its per-update shrink factor 1−ηλ. The chosen penalty and decay convention must be named.</p><h3>Declare the clock</h3><p>This experiment runs twelve optimizer updates. Index i=0 is the first update. Each record captures the rate immediately before optimizer.step, then the scheduler advances. StepLR(step_size=3,gamma=.5) therefore uses [.1,.1,.1,.05] for updates 1–4. Advancing once per microbatch while accumulating gradients would speed up the schedule relative to actual updates. When AMP skips an optimizer step, explicitly decide whether the schedule should advance; follow the intended framework recipe.</p><h3>Four fixed-clock recipes</h3><p>The checked formulas are step η₀·.5^floor(i/3), exponential η₀·.9^i, cosine η₀[1+cos(πi/12)]/2, and warmup η₀·min(1,(i+1)/3). This warmup initializes the first used rate to η₀/3, not zero. The cosine reaches its zero endpoint at index12, which is the next rate after the twelve recorded updates. Names alone do not define these boundary choices.</p><h3>Plateau reacts to validation</h3><p>The plateau scheduler uses mode=min, factor=.5, patience=1 and absolute threshold zero. For validation metrics [1,.9,.9,.91], the equal .9 is one bad event and .91 the second. The reduction prepares update5. Patience counts metric-evaluation events, not necessarily epochs. Record threshold, cooldown, epsilon and minimum rate if enabled. Test-set feedback must not control this model-selection process.</p><h3>OneCycle and restarts</h3><p>OneCycle here uses total_steps=12,pct_start=.25,max_lr=[.1,.01],div_factor=10,final_div_factor=100. Group0 begins .01, peaks .1 at update3, and uses .0001 at update12. It also varies SGD momentum in this fixture. Cosine warm restarts repeat every four scheduler ticks, returning to .1 at updates5 and9. They do not automatically reset weights or momentum. Different clock units or resume positions yield different trajectories.</p><h3>Checkpoint the complete update state</h3><p>The native lab interrupts after update5, saves two parameters plus optimizer and scheduler states, then restores a freshly constructed pair and exactly reproduces remaining parameters, rates and momentum on this CPU recipe. Initialize the scheduler before loading optimizer state so constructor behavior does not overwrite restored rates. Custom LambdaLR function logic is reconstructed from the same source; a generic state dictionary does not serialize arbitrary function code. Full training replay also needs RNG, data position and scaler state, covered separately.</p><h3>EMA and SWA</h3><p>SWA is the arithmetic mean of selected parameter snapshots. EMA uses a←d·a+(1−d)·θ. This actual AveragedModel experiment copies the first snapshot: [1,3,5] gives SWA=3 and EMA=2.12 at d=.8. Starting from zero gives another result unless corrected. EMA is not optimizer momentum. Averaged weights can require BatchNorm statistics to be recomputed on appropriate training data; stale buffers can invalidate the evaluation.</p><h3>Debug a shifted schedule</h3><p>Inspect the first used rate, update count, validation cadence, group configuration, schedule position and optimizer buffers. Compare rates and resulting parameters, not merely the final epoch label. The synthetic gradients isolate arithmetic; they do not establish a better YOLO training recipe or task accuracy.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU scheduler replay, initialization, normalization and actual training experiments. <a href=\"native/ai-stability/README.md\">Native lab instructions</a> · <a href=\"native/ai-stability/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>What rate does update4 use? Can restoring only the current .05 learning rate after update5 reproduce the future run?</p><details><summary>Worked answer</summary><p>Update4 uses .05. Rate alone omits scheduler position and optimizer momentum buffers. Reset either and future parameters or decay boundaries can differ. The C++ state includes both parameters, both buffers and the next update index.</p></details>",
    "prerequisites": [
      "learning-rate"
    ],
    "cards": [
      [
        "Does a warm restart reset weights?",
        "Only if you explicitly implement that too; the scheduler itself restarts its rate phase."
      ],
      [
        "EMA versus momentum?",
        "EMA averages parameter snapshots; momentum accumulates gradient directions."
      ],
      [
        "What rate does update4 use? Can restoring only the current .05 learning rate after update5 reproduce the future run?",
        "Update4 uses .05. Rate alone omits scheduler position and optimizer momentum buffers. Reset either and future parameters or decay boundaries can differ. The C++ state includes both parameters, both buffers and the next update index."
      ]
    ],
    "quiz": {
      "q": "After plateau metrics [1,.9,.9,.91] with patience1, which update first uses the lower rate?",
      "options": [
        "Update 5",
        "Update 3",
        "Update 1"
      ],
      "answer": 0,
      "why": "Two bad events exceed patience after the improvement; the reduced rate is used next."
    },
    "sources": [
      [
        "Scheduler order",
        "https://docs.pytorch.org/docs/2.9/optim.html#how-to-adjust-learning-rate"
      ],
      [
        "OneCycle",
        "https://docs.pytorch.org/docs/2.9/generated/torch.optim.lr_scheduler.OneCycleLR.html"
      ],
      [
        "Plateau",
        "https://docs.pytorch.org/docs/2.9/generated/torch.optim.lr_scheduler.ReduceLROnPlateau.html"
      ],
      [
        "AveragedModel",
        "https://docs.pytorch.org/docs/2.9/generated/torch.optim.swa_utils.AveragedModel.html"
      ]
    ],
    "scenarios": [
      {
        "id": "scheduler-replay-trace",
        "title": "Follow the checked calculation",
        "file": "scheduler_replay.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct State{double p=1,q=2,bp=0,bq=0;int next=0;};\nvoid step(State& s){int i=s.next;double lr=.1*std::pow(.5,i/3);s.bp=.9*s.bp+.2+.01*i;s.bq=.9*s.bq-.1;s.p-=lr*s.bp;s.q-=lr*.1*s.bq;++s.next;}\nint main(){State full,saved;std::cout<<std::fixed<<std::setprecision(6);for(int i=0;i<12;++i){double rate=.1*std::pow(.5,i/3);step(full);if(i==4)saved=full;std::cout<<\"update \"<<i+1<<\" lr \"<<rate<<\" p \"<<full.p<<\" q \"<<full.q<<'\\n';}while(saved.next<12)step(saved);double ema=1;ema=.8*ema+.2*3;ema=.8*ema+.2*5;std::cout<<\"resume_error \"<<std::abs(full.p-saved.p)+std::abs(full.q-saved.q)<<\"\\nSWA \"<<(1.+3+5)/3<<\" EMA \"<<ema<<'\\n';return full.p==saved.p&&full.q==saved.q?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "update 1 lr 0.100000 p 0.980000 q 2.001000\nupdate 2 lr 0.100000 p 0.941000 q 2.002900\nupdate 3 lr 0.100000 p 0.883900 q 2.005610\nupdate 4 lr 0.050000 p 0.846705 q 2.007329\nupdate 5 lr 0.050000 p 0.801229 q 2.009377\nupdate 6 lr 0.050000 p 0.747802 q 2.011720\nupdate 7 lr 0.025000 p 0.717259 q 2.013024\nupdate 8 lr 0.025000 p 0.683021 q 2.014448\nupdate 9 lr 0.025000 p 0.645206 q 2.015979\nupdate 10 lr 0.012500 p 0.624565 q 2.016794\nupdate 11 lr 0.012500 p 0.602237 q 2.017651\nupdate 12 lr 0.012500 p 0.578268 q 2.018548\nresume_error 0.000000\nSWA 3.000000 EMA 2.120000\n",
        "steps": [
          {
            "label": "Before",
            "detail": "Record both current group rates."
          },
          {
            "label": "After",
            "detail": "Update parameters and advance the clock."
          },
          {
            "label": "Save",
            "detail": "Retain parameters, buffers and position after update5."
          },
          {
            "label": "Replay",
            "detail": "The remaining parameter sequence matches exactly."
          }
        ],
        "frames": [
          {
            "expression": "Before",
            "objects": [
              {
                "name": "State",
                "detail": "Record both current group rates."
              }
            ]
          },
          {
            "expression": "After",
            "objects": [
              {
                "name": "State",
                "detail": "Update parameters and advance the clock."
              }
            ]
          },
          {
            "expression": "Save",
            "objects": [
              {
                "name": "State",
                "detail": "Retain parameters, buffers and position after update5."
              }
            ]
          },
          {
            "expression": "Replay",
            "objects": [
              {
                "name": "State",
                "detail": "The remaining parameter sequence matches exactly."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "initialization-depth",
    "number": "96",
    "path": 3,
    "subject": "ai",
    "topic": "AI-15",
    "title": "Preserve a signal without making every neuron identical.",
    "subtitle": "Six initializer families, six ReLU layers and three seeds.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-15 initialization-depth Preserve a signal without making every neuron identical. Six initializer families, six ReLU layers and three seeds.",
    "file": "initialization_depth.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double fan=64,xv=2/(fan+fan),hv=2/fan,xq=1,hq=1;std::cout<<std::fixed<<std::setprecision(6)<<\"xavier_variance \"<<xv<<\" he_variance \"<<hv<<'\\n';for(int i=1;i<=6;++i){xq*=fan*xv*.5;hq*=fan*hv*.5;std::cout<<\"ideal_layer \"<<i<<\" xavier_q \"<<xq<<\" he_q \"<<hq<<'\\n';}std::array<double,4>a{0,0,1,3};double mean=std::accumulate(a.begin(),a.end(),0.)/4,q=0;for(double v:a)q+=v*v/4;std::cout<<\"mean \"<<mean<<\" second_moment \"<<q<<\" variance \"<<q-mean*mean<<'\\n';return xq==1./64&&hq==1&&q-mean*mean==1.5?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>Initialization controls scale and breaks hidden-unit symmetry. Under a symmetric input distribution ReLU halves the second moment, not generally the variance. He fan-in compensates that factor under assumptions. Measure actual activation and gradient statistics.</p>",
    "understand": "<h3>Analogy: six amplifiers</h3><p>Repeated weak gains erase a signal; excessive gains amplify it. Identical channels may remain redundant. Real networks additionally mix directions, introduce correlations and apply nonlinear gates, so one scalar gain is only a useful first model.</p><h3>Symmetry is about equivalent units</h3><p>If hidden units have identical inputs, weights, outgoing influence and computation, they can receive identical gradients and remain identical. A zero-initialized ReLU stack can also block derivatives. Zero biases are often valid, as are specially designed zero-initialized residual branches. Do not turn the symmetry argument into a rule that every parameter must be random.</p><h3>Fan conventions and distributions</h3><p>For linear weights stored [out,in], fan_in is input width and fan_out output width. Convolution includes kernel connectivity; groups and tensor orientation matter. Xavier variance is 2/(fan_in+fan_out). A centered uniform distribution with that variance has bound √(3·variance); a normal distribution has standard deviation √variance. He fan-in for ReLU uses 2/fan_in. Fan-out mode targets backward scale instead. Unequal dimensions and specialized layouts require checking the actual implementation.</p><h3>Track the right statistic</h3><p>Variance=E[x²]−E[x]². For symmetric zero-mean z, E[ReLU(z)²]=E[z²]/2 but ReLU has positive mean, so its variance is not simply half the input variance. Under independent-weight approximations, the next preactivation variance scales with fan_in·Var(w)·E[x²]. He’s 2/fan_in counters the second-moment loss. This is an approximation, not an exact finite-network identity.</p><h3>The measured experiment</h3><p>Use 128 standard-normal samples, width64, six bias-free linear/ReLU layers, and seeds11,29,47. Compare zero, normal std.01, Xavier normal, He normal, orthogonal gain√2, and normal std.5. Record preactivation mean/variance, output mean/variance/second moment, zero fraction and gradient RMS. Backward uses sum(final activations), a fixed diagnostic probe rather than a training objective. The native lab repeats each first seed exactly in the same environment.</p><h3>What the records show</h3><p>Small-std signals collapse relative to He across all three tested seeds; large-std signals amplify. Zero runs have zero outputs and input gradients. Xavier on these square ReLU layers has variance1/fan_in, so the idealized second-moment factor is .5 per layer. He’s ideal factor is1. Actual curves fluctuate because of finite width, samples and correlations. Orthogonal matrices preserve norm before gates under appropriate dimensions, but ReLU changes that relationship.</p><h3>Choose initialization for the actual model</h3><p>Tanh, sigmoid, leaky rectifiers and SELU have different saturation or variance considerations. Residual networks may require branch scaling. Preserve pretrained weights during fine-tuning and initialize only intended new modules. Seed alone does not establish a useful scale. Inspect layerwise outputs, zero fractions, gradients and dtype before investing in a long training run.</p><h3>Reproducibility has a boundary</h3><p>Record generator state, seed, package version, dtype, device, data ordering and deterministic settings. Workers, dropout and augmentation consume random streams. Same seed does not promise CPU/GPU or cross-version bitwise identity. This same-environment replay is explicitly narrower. Stable logits losses address numerical overflow; initialization addresses signal scale; neither replaces the other.</p><h3>Estimate, then verify</h3><p>The C++ recurrence estimates second moments under stated independence/symmetry assumptions. The explorer displays actual PyTorch observations. Compare both to understand why a heuristic helps without treating its idealized numbers as measurements. A stable initialization diagnostic still needs a small-data learning check and task validation.</p>",
    "deep": "<h3>Analogy: six amplifiers</h3><p>Repeated weak gains erase a signal; excessive gains amplify it. Identical channels may remain redundant. Real networks additionally mix directions, introduce correlations and apply nonlinear gates, so one scalar gain is only a useful first model.</p><h3>Symmetry is about equivalent units</h3><p>If hidden units have identical inputs, weights, outgoing influence and computation, they can receive identical gradients and remain identical. A zero-initialized ReLU stack can also block derivatives. Zero biases are often valid, as are specially designed zero-initialized residual branches. Do not turn the symmetry argument into a rule that every parameter must be random.</p><h3>Fan conventions and distributions</h3><p>For linear weights stored [out,in], fan_in is input width and fan_out output width. Convolution includes kernel connectivity; groups and tensor orientation matter. Xavier variance is 2/(fan_in+fan_out). A centered uniform distribution with that variance has bound √(3·variance); a normal distribution has standard deviation √variance. He fan-in for ReLU uses 2/fan_in. Fan-out mode targets backward scale instead. Unequal dimensions and specialized layouts require checking the actual implementation.</p><h3>Track the right statistic</h3><p>Variance=E[x²]−E[x]². For symmetric zero-mean z, E[ReLU(z)²]=E[z²]/2 but ReLU has positive mean, so its variance is not simply half the input variance. Under independent-weight approximations, the next preactivation variance scales with fan_in·Var(w)·E[x²]. He’s 2/fan_in counters the second-moment loss. This is an approximation, not an exact finite-network identity.</p><h3>The measured experiment</h3><p>Use 128 standard-normal samples, width64, six bias-free linear/ReLU layers, and seeds11,29,47. Compare zero, normal std.01, Xavier normal, He normal, orthogonal gain√2, and normal std.5. Record preactivation mean/variance, output mean/variance/second moment, zero fraction and gradient RMS. Backward uses sum(final activations), a fixed diagnostic probe rather than a training objective. The native lab repeats each first seed exactly in the same environment.</p><h3>What the records show</h3><p>Small-std signals collapse relative to He across all three tested seeds; large-std signals amplify. Zero runs have zero outputs and input gradients. Xavier on these square ReLU layers has variance1/fan_in, so the idealized second-moment factor is .5 per layer. He’s ideal factor is1. Actual curves fluctuate because of finite width, samples and correlations. Orthogonal matrices preserve norm before gates under appropriate dimensions, but ReLU changes that relationship.</p><h3>Choose initialization for the actual model</h3><p>Tanh, sigmoid, leaky rectifiers and SELU have different saturation or variance considerations. Residual networks may require branch scaling. Preserve pretrained weights during fine-tuning and initialize only intended new modules. Seed alone does not establish a useful scale. Inspect layerwise outputs, zero fractions, gradients and dtype before investing in a long training run.</p><h3>Reproducibility has a boundary</h3><p>Record generator state, seed, package version, dtype, device, data ordering and deterministic settings. Workers, dropout and augmentation consume random streams. Same seed does not promise CPU/GPU or cross-version bitwise identity. This same-environment replay is explicitly narrower. Stable logits losses address numerical overflow; initialization addresses signal scale; neither replaces the other.</p><h3>Estimate, then verify</h3><p>The C++ recurrence estimates second moments under stated independence/symmetry assumptions. The explorer displays actual PyTorch observations. Compare both to understand why a heuristic helps without treating its idealized numbers as measurements. A stable initialization diagnostic still needs a small-data learning check and task validation.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU scheduler replay, initialization, normalization and actual training experiments. <a href=\"native/ai-stability/README.md\">Native lab instructions</a> · <a href=\"native/ai-stability/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For square width64, estimate the Xavier and He second moments after six idealized ReLU layers starting at1. What is the variance of [0,0,1,3]?</p><details><summary>Worked answer</summary><p>Xavier variance1/64 gives factor.5, so the estimate is1/64=.015625. He variance2/64 gives factor1, so the estimate remains1. For [0,0,1,3], mean1 and second moment2.5 give variance1.5. Actual seeded networks need not equal the recurrence.</p></details>",
    "prerequisites": [
      "weight-init"
    ],
    "cards": [
      [
        "Variance versus second moment?",
        "Var=E[x²]−E[x]²; ReLU generally makes the mean nonzero."
      ],
      [
        "Why repeat seeds?",
        "One random realization can hide instability; several seeds expose variation without proving universality."
      ],
      [
        "For square width64, estimate the Xavier and He second moments after six idealized ReLU layers starting at1. What is the variance of [0,0,1,3]?",
        "Xavier variance1/64 gives factor.5, so the estimate is1/64=.015625. He variance2/64 gives factor1, so the estimate remains1. For [0,0,1,3], mean1 and second moment2.5 give variance1.5. Actual seeded networks need not equal the recurrence."
      ]
    ],
    "quiz": {
      "q": "Which quantity is halved by ReLU under symmetry?",
      "options": [
        "Second moment",
        "Always the centered variance",
        "Every individual activation"
      ],
      "answer": 0,
      "why": "The positive mean changes centered variance."
    },
    "sources": [
      [
        "Initialization API",
        "https://docs.pytorch.org/docs/2.9/nn.init.html"
      ],
      [
        "Glorot paper",
        "https://proceedings.mlr.press/v9/glorot10a.html"
      ],
      [
        "He paper",
        "https://arxiv.org/abs/1502.01852"
      ],
      [
        "Reproducibility",
        "https://docs.pytorch.org/docs/2.9/notes/randomness.html"
      ]
    ],
    "scenarios": [
      {
        "id": "initialization-depth-trace",
        "title": "Follow the checked calculation",
        "file": "initialization_depth.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double fan=64,xv=2/(fan+fan),hv=2/fan,xq=1,hq=1;std::cout<<std::fixed<<std::setprecision(6)<<\"xavier_variance \"<<xv<<\" he_variance \"<<hv<<'\\n';for(int i=1;i<=6;++i){xq*=fan*xv*.5;hq*=fan*hv*.5;std::cout<<\"ideal_layer \"<<i<<\" xavier_q \"<<xq<<\" he_q \"<<hq<<'\\n';}std::array<double,4>a{0,0,1,3};double mean=std::accumulate(a.begin(),a.end(),0.)/4,q=0;for(double v:a)q+=v*v/4;std::cout<<\"mean \"<<mean<<\" second_moment \"<<q<<\" variance \"<<q-mean*mean<<'\\n';return xq==1./64&&hq==1&&q-mean*mean==1.5?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "xavier_variance 0.015625 he_variance 0.031250\nideal_layer 1 xavier_q 0.500000 he_q 1.000000\nideal_layer 2 xavier_q 0.250000 he_q 1.000000\nideal_layer 3 xavier_q 0.125000 he_q 1.000000\nideal_layer 4 xavier_q 0.062500 he_q 1.000000\nideal_layer 5 xavier_q 0.031250 he_q 1.000000\nideal_layer 6 xavier_q 0.015625 he_q 1.000000\nmean 1.000000 second_moment 2.500000 variance 1.500000\n",
        "steps": [
          {
            "label": "Define",
            "detail": "Square fan64; Xavier1/64 versus He2/64."
          },
          {
            "label": "Assume",
            "detail": "Independent weights, symmetric preactivations."
          },
          {
            "label": "Propagate",
            "detail": "Ideal factor is fan·weight variance/2."
          },
          {
            "label": "Measure",
            "detail": "Use the native curves to inspect deviations from the estimate."
          }
        ],
        "frames": [
          {
            "expression": "Define",
            "objects": [
              {
                "name": "State",
                "detail": "Square fan64; Xavier1/64 versus He2/64."
              }
            ]
          },
          {
            "expression": "Assume",
            "objects": [
              {
                "name": "State",
                "detail": "Independent weights, symmetric preactivations."
              }
            ]
          },
          {
            "expression": "Propagate",
            "objects": [
              {
                "name": "State",
                "detail": "Ideal factor is fan·weight variance/2."
              }
            ]
          },
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Use the native curves to inspect deviations from the estimate."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "normalization-axes",
    "number": "97",
    "path": 3,
    "subject": "ai",
    "topic": "AI-16",
    "title": "Circle the values that share one statistic.",
    "subtitle": "Spatial axes, running buffers and valid Conv–BatchNorm folding.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-16 normalization-axes Circle the values that share one statistic. Spatial axes, running buffers and valid Conv–BatchNorm folding.",
    "file": "normalization_axes.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,32>x{};for(int i=0;i<32;++i)x[i]=i/4.;double mean=0,var=0;for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw)mean+=x[n*16+hw]/8;for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw)var+=std::pow(x[n*16+hw]-mean,2)/8;double rm=.1*mean,rv=.9+.1*var*8/7;std::cout<<std::fixed<<std::setprecision(6)<<\"mean \"<<mean<<\" biased_var \"<<var<<\" running_mean \"<<rm<<\" running_var \"<<rv<<'\\n';for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw){double a=x[n*16+hw];std::cout<<\"x \"<<a<<\" train \"<<(a-mean)/std::sqrt(var+1e-5)+.5<<\" eval \"<<(a-rm)/std::sqrt(rv+1e-5)+.5<<'\\n';}return mean==2.375&&var==4.078125?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>For NCHW, BatchNorm groups N,H,W per channel; GroupNorm groups C/G,H,W per sample; InstanceNorm uses H,W per sample/channel. LayerNorm uses declared trailing axes. RMSNorm scales without centering. Mode and gradient flags are separate.</p>",
    "understand": "<h3>Analogy: choose the comparison group</h3><p>A score normalized within one class differs from a score normalized across a school. Axes define that comparison group. Learned affine parameters, epsilon and running buffers add behavior beyond this analogy; normalization does not generally remove cross-feature correlations.</p><h3>Common centered formula</h3><p>Compute (x−μ)/√(v+ε), then γ·normalized+β when affine is enabled. Specify M versus M−1 in variance, and epsilon placement. Constant groups with positive epsilon produce zero before affine shift, not unit variance. The output shape can remain correct even if the selected axes are wrong.</p><h3>Actual spatial input</h3><p>The experiment reshapes arange(32)/4 as NCHW=[2,4,2,2]. Channel0 contains [0,.25,.5,.75,4,4.25,4.5,4.75]. Mean=2.375, biased variance=4.078125. PyTorch training normalization uses that biased variance; its running update uses unbiased variance4.660714… . With momentum.1 and initial running mean0/variance1, the new buffers are .2375 and1.366071… . This momentum weights the new statistic; it differs from optimizer-momentum notation.</p><h3>Train versus eval</h3><p>With running-stat tracking enabled, eval uses stored statistics rather than the current batch. The lab uses γ=[1,2,3,4],β=[.5,−.5,1,−1], and shows different outputs after one running update. With tracking disabled, even eval uses current input statistics. N=1 alone is not degenerate when H,W contain multiple values; N=1,H=W=1 supplies one value per channel and the checked training call rejects it.</p><h3>GroupNorm and InstanceNorm endpoints</h3><p>G=1 pools C,H,W per sample, matching LayerNorm over those axes when affine and epsilon choices agree. G=C pools H,W per channel, matching InstanceNorm without running statistics. Statistical agreement does not make modules interchangeable: GroupNorm typically has per-channel affine parameters, while LayerNorm may have per-normalized-element parameters. Native endpoint comparisons disable affine to isolate the statistic groups.</p><h3>LayerNorm and RMSNorm axes</h3><p>LayerNorm over W alone is different from LayerNorm over C,H,W; both are valid shapes but different computations. Transformer LayerNorm often uses each token’s feature dimension, and masks are still needed for attention/loss. This RMSNorm example normalizes H,W using x/√(mean(x²)+ε). It does not subtract the mean, so outputs need not be centered. The wrong-axis regression test proves plausible finite outputs can still violate the intended contract.</p><h3>Conv–BatchNorm folding</h3><p>With fixed eval statistics, a=γ/√(running_var+ε), W′=aW per output channel, and b′=a(b−running_mean)+β. Use b=0 for a bias-free convolution. Native execution compares folded versus unfused Conv→BN and verifies that training-mode BN does not match the fixed folding. Preserve other consumers if the graph branches. Input-dependent normalization cannot generally be folded into a fixed preceding linear operator.</p><h3>Frozen parameters can have changing buffers</h3><p>requires_grad_(False) prevents parameter gradients; it does not stop training-mode BatchNorm from updating running mean/variance. Set intended module modes separately when freezing a backbone. EMA/SWA averaged weights may need buffers recomputed with suitable training data. Do not use held-out evaluation samples to fit those buffers, and validate any recalibration policy.</p><h3>A useful debugging checklist</h3><p>Inspect layout, shape, axes, group count, affine shape, epsilon, mode, tracking flags and checkpoint buffers. Compare known tensor values to the declared formula, not only output dimensions. The explorer lists sample/channel outputs for all supported comparisons. Board and quantized-backend behavior require separate parity measurements.</p>",
    "deep": "<h3>Analogy: choose the comparison group</h3><p>A score normalized within one class differs from a score normalized across a school. Axes define that comparison group. Learned affine parameters, epsilon and running buffers add behavior beyond this analogy; normalization does not generally remove cross-feature correlations.</p><h3>Common centered formula</h3><p>Compute (x−μ)/√(v+ε), then γ·normalized+β when affine is enabled. Specify M versus M−1 in variance, and epsilon placement. Constant groups with positive epsilon produce zero before affine shift, not unit variance. The output shape can remain correct even if the selected axes are wrong.</p><h3>Actual spatial input</h3><p>The experiment reshapes arange(32)/4 as NCHW=[2,4,2,2]. Channel0 contains [0,.25,.5,.75,4,4.25,4.5,4.75]. Mean=2.375, biased variance=4.078125. PyTorch training normalization uses that biased variance; its running update uses unbiased variance4.660714… . With momentum.1 and initial running mean0/variance1, the new buffers are .2375 and1.366071… . This momentum weights the new statistic; it differs from optimizer-momentum notation.</p><h3>Train versus eval</h3><p>With running-stat tracking enabled, eval uses stored statistics rather than the current batch. The lab uses γ=[1,2,3,4],β=[.5,−.5,1,−1], and shows different outputs after one running update. With tracking disabled, even eval uses current input statistics. N=1 alone is not degenerate when H,W contain multiple values; N=1,H=W=1 supplies one value per channel and the checked training call rejects it.</p><h3>GroupNorm and InstanceNorm endpoints</h3><p>G=1 pools C,H,W per sample, matching LayerNorm over those axes when affine and epsilon choices agree. G=C pools H,W per channel, matching InstanceNorm without running statistics. Statistical agreement does not make modules interchangeable: GroupNorm typically has per-channel affine parameters, while LayerNorm may have per-normalized-element parameters. Native endpoint comparisons disable affine to isolate the statistic groups.</p><h3>LayerNorm and RMSNorm axes</h3><p>LayerNorm over W alone is different from LayerNorm over C,H,W; both are valid shapes but different computations. Transformer LayerNorm often uses each token’s feature dimension, and masks are still needed for attention/loss. This RMSNorm example normalizes H,W using x/√(mean(x²)+ε). It does not subtract the mean, so outputs need not be centered. The wrong-axis regression test proves plausible finite outputs can still violate the intended contract.</p><h3>Conv–BatchNorm folding</h3><p>With fixed eval statistics, a=γ/√(running_var+ε), W′=aW per output channel, and b′=a(b−running_mean)+β. Use b=0 for a bias-free convolution. Native execution compares folded versus unfused Conv→BN and verifies that training-mode BN does not match the fixed folding. Preserve other consumers if the graph branches. Input-dependent normalization cannot generally be folded into a fixed preceding linear operator.</p><h3>Frozen parameters can have changing buffers</h3><p>requires_grad_(False) prevents parameter gradients; it does not stop training-mode BatchNorm from updating running mean/variance. Set intended module modes separately when freezing a backbone. EMA/SWA averaged weights may need buffers recomputed with suitable training data. Do not use held-out evaluation samples to fit those buffers, and validate any recalibration policy.</p><h3>A useful debugging checklist</h3><p>Inspect layout, shape, axes, group count, affine shape, epsilon, mode, tracking flags and checkpoint buffers. Compare known tensor values to the declared formula, not only output dimensions. The explorer lists sample/channel outputs for all supported comparisons. Board and quantized-backend behavior require separate parity measurements.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU scheduler replay, initialization, normalization and actual training experiments. <a href=\"native/ai-stability/README.md\">Native lab instructions</a> · <a href=\"native/ai-stability/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Convert channel0 biased variance4.078125 for eight values to the running-update estimate. Why is G=1 not always a drop-in LayerNorm replacement?</p><details><summary>Worked answer</summary><p>Unbiased estimate=4.078125·8/7=4.6607142857; running variance=.9+.1·that=1.3660714286. G=1 matches C,H,W statistics per sample, but affine parameter shape, epsilon and LayerNorm normalized_shape must also agree.</p></details>",
    "prerequisites": [
      "normalization"
    ],
    "cards": [
      [
        "Does frozen BN stop updating buffers?",
        "Only if its mode/tracking behavior prevents updates; gradient flags alone are insufficient."
      ],
      [
        "When is Conv–BN folding valid?",
        "When BN acts as a fixed affine transformation with frozen statistics and matching epsilon."
      ],
      [
        "Convert channel0 biased variance4.078125 for eight values to the running-update estimate. Why is G=1 not always a drop-in LayerNorm replacement?",
        "Unbiased estimate=4.078125·8/7=4.6607142857; running variance=.9+.1·that=1.3660714286. G=1 matches C,H,W statistics per sample, but affine parameter shape, epsilon and LayerNorm normalized_shape must also agree."
      ]
    ],
    "quiz": {
      "q": "BatchNorm2d pools which axes per channel?",
      "options": [
        "N,H,W",
        "Only C",
        "Only N in all cases"
      ],
      "answer": 0,
      "why": "Spatial values contribute independently within each channel."
    },
    "sources": [
      [
        "BatchNorm2d",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.BatchNorm2d.html"
      ],
      [
        "GroupNorm",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.GroupNorm.html"
      ],
      [
        "LayerNorm",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.LayerNorm.html"
      ],
      [
        "RMSNorm",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.RMSNorm.html"
      ]
    ],
    "scenarios": [
      {
        "id": "normalization-axes-trace",
        "title": "Follow the checked calculation",
        "file": "normalization_axes.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,32>x{};for(int i=0;i<32;++i)x[i]=i/4.;double mean=0,var=0;for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw)mean+=x[n*16+hw]/8;for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw)var+=std::pow(x[n*16+hw]-mean,2)/8;double rm=.1*mean,rv=.9+.1*var*8/7;std::cout<<std::fixed<<std::setprecision(6)<<\"mean \"<<mean<<\" biased_var \"<<var<<\" running_mean \"<<rm<<\" running_var \"<<rv<<'\\n';for(int n=0;n<2;++n)for(int hw=0;hw<4;++hw){double a=x[n*16+hw];std::cout<<\"x \"<<a<<\" train \"<<(a-mean)/std::sqrt(var+1e-5)+.5<<\" eval \"<<(a-rm)/std::sqrt(rv+1e-5)+.5<<'\\n';}return mean==2.375&&var==4.078125?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "mean 2.375000 biased_var 4.078125 running_mean 0.237500 running_var 1.366071\nx 0.000000 train -0.676069 eval 0.296799\nx 0.250000 train -0.552272 eval 0.510695\nx 0.500000 train -0.428476 eval 0.724590\nx 0.750000 train -0.304679 eval 0.938486\nx 4.000000 train 1.304679 eval 3.719128\nx 4.250000 train 1.428476 eval 3.933023\nx 4.500000 train 1.552272 eval 4.146919\nx 4.750000 train 1.676069 eval 4.360814\n",
        "steps": [
          {
            "label": "Group",
            "detail": "Eight channel0 values over N,H,W."
          },
          {
            "label": "Normalize",
            "detail": "Use mean2.375 and biased variance4.078125."
          },
          {
            "label": "Buffers",
            "detail": "Running update uses unbiased variance with momentum.1."
          },
          {
            "label": "Eval",
            "detail": "Same input now uses saved buffers and affine parameters."
          }
        ],
        "frames": [
          {
            "expression": "Group",
            "objects": [
              {
                "name": "State",
                "detail": "Eight channel0 values over N,H,W."
              }
            ]
          },
          {
            "expression": "Normalize",
            "objects": [
              {
                "name": "State",
                "detail": "Use mean2.375 and biased variance4.078125."
              }
            ]
          },
          {
            "expression": "Buffers",
            "objects": [
              {
                "name": "State",
                "detail": "Running update uses unbiased variance with momentum.1."
              }
            ]
          },
          {
            "expression": "Eval",
            "objects": [
              {
                "name": "State",
                "detail": "Same input now uses saved buffers and affine parameters."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "generalization-experiment",
    "number": "98",
    "path": 3,
    "subject": "ai",
    "topic": "AI-17",
    "title": "A smaller training error can hide a worse model.",
    "subtitle": "Actual noisy-data overfit, regularization curves and early-stop checkpoints.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-17 generalization-experiment A smaller training error can hide a worse model. Actual noisy-data overfit, regularization curves and early-stop checkpoints.",
    "file": "generalization_experiment.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,5>v{.5,.4,.41,.42,.43};double best=std::numeric_limits<double>::infinity();int bad=0,best_epoch=0,stop=0;for(int i=0;i<5;++i){if(v[i]<best){best=v[i];best_epoch=i+1;bad=0;}else ++bad;if(bad>=2){stop=i+1;break;}}std::array<double,4>x{1,2,3,4},m{1,0,1,0};double sum=0;std::cout<<\"best_epoch \"<<best_epoch<<\" stop_epoch \"<<stop<<\"\\ndropout\";for(int i=0;i<4;++i){double a=x[i]*m[i]/.5;sum+=a;std::cout<<' '<<a;}std::cout<<std::fixed<<std::setprecision(6)<<\"\\noutput_mean \"<<sum/4<<\" input_mean \"<<2.5<<\"\\nL1 \"<<.1*5<<\" half_L2 \"<<.05*13<<'\\n';return best_epoch==2&&stop==4&&sum==8?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>Compare the same train/validation metric in the same mode. Regularization can help, hurt or underfit. Choose using validation, freeze the procedure, then evaluate the final test. A smaller gap alone is not evidence of better predictions.</p>",
    "understand": "<h3>Analogy: memorizing the practice sheet</h3><p>A student can memorize noisy answers instead of learning a reusable rule. Penalties, masked cues and earlier stopping may help. Neural capacity is not human memory, however; large networks can generalize well under appropriate data and optimization.</p><h3>Actual controlled training</h3><p>Train sin(3x) regression with independent Gaussian label noiseσ=.2: 24 training,64 validation,80 final-test points. Compare a two-hidden-layer tanh network of width64, coupled L2 in Adam with weight_decay=.01, dropout.15, and a width4 capacity comparison. Each recipe runs1000 full-batch Adam updates at rate.01 for seeds7,19,31. Width64 variants start from identical weights for each seed; data are fixed across all runs.</p><h3>What the curves measure</h3><p>Measure both train and validation MSE in eval mode every20 epochs, so dropout is disabled for both. Plain final train MSE is about .00069–.00112 while validation MSE is .0811–.0829: it fits noisy observations more closely than it predicts new observations. L2/dropout/small capacity reduce the gap here, but this synthetic result is not a universal ranking. Report unpenalized MSE consistently; a penalized training objective is a different quantity.</p><h3>Capacity versus optimization versus shift</h3><p>High train and validation error can reflect inadequate capacity, optimization failure, poor labels/features or too-strong regularization. Low train and high validation error can reflect overfitting, distribution shift or mismatched preprocessing. Check tiny-clean-subset fitting and inspect examples before selecting a repair. A reduced gap can simply mean worse training fit; actual validation performance and relevant slices matter.</p><h3>L1, L2 and decay conventions</h3><p>Define L1=λΣ|w| and half-L2=(λ/2)Σw². Away from zero their gradients are λsign(w) and λw. With w=[2,−3],λ=.1, penalties are .5 and .65. L1 is nondifferentiable at zero, and ordinary gradient steps do not guarantee exact sparse solutions. Coupled Adam decay enters gradients and moments; AdamW shrinkage is decoupled. The native experiment names its coupled convention explicitly.</p><h3>Dropout and drop-path</h3><p>Inverted dropout retains an activation with probability1−p and scales it by1/(1−p); eval is identity. Expectation over masks is preserved, not every sample mean or an arbitrary nonlinear network’s exact ensemble output. Drop-path drops an entire residual branch with a broadcast mask rather than independent elements. The C++ fixed mask demonstrates arithmetic; actual stochastic dropout training lives in the native experiment.</p><h3>Early stopping selects a checkpoint</h3><p>Validation is checked each epoch with min_delta1e−6 and patience80 non-improvements. Save the best state before the first stopping event. The experiment freezes that candidate at the first event, then continues a diagnostic trajectory to illustrate later overfit. It does not substitute a later best checkpoint and call it the original stopped model. Plot samples occur every20 epochs, so a selected best epoch may lie between visible points.</p><h3>Keep final test separate</h3><p>Evaluate each predeclared frozen candidate on the final test only after training. Test values do not control rates, stopping or explorer choices. If results influence new tuning, the test becomes development feedback and a fresh untouched test is needed. Three seeds show variability, not a guarantee about deployment, rare automotive events or statistical significance.</p><h3>Augmentation and transfer</h3><p>Augment only justified invariances and transform boxes/masks/keypoints consistently. A label-breaking transform is not useful regularization. Freeze intended backbone parameters, train a new head and independently choose BatchNorm/dropout modes. Native checks show frozen backbone parameters remain unchanged and have no gradients; the normalization lab shows buffers can still change. Unfreezing can require new optimizer groups and deliberate state/rate handling.</p><h3>Use an evidence-based loop</h3><p>Inspect data and metric definitions, compare predeclared changes on fixed splits and several seeds, choose with validation and freeze the final procedure. Record data identities, preprocessing, state and checkpoint policy. This tiny experiment is for understanding learning behavior, not setting DMS safety thresholds or claiming target-domain robustness.</p>",
    "deep": "<h3>Analogy: memorizing the practice sheet</h3><p>A student can memorize noisy answers instead of learning a reusable rule. Penalties, masked cues and earlier stopping may help. Neural capacity is not human memory, however; large networks can generalize well under appropriate data and optimization.</p><h3>Actual controlled training</h3><p>Train sin(3x) regression with independent Gaussian label noiseσ=.2: 24 training,64 validation,80 final-test points. Compare a two-hidden-layer tanh network of width64, coupled L2 in Adam with weight_decay=.01, dropout.15, and a width4 capacity comparison. Each recipe runs1000 full-batch Adam updates at rate.01 for seeds7,19,31. Width64 variants start from identical weights for each seed; data are fixed across all runs.</p><h3>What the curves measure</h3><p>Measure both train and validation MSE in eval mode every20 epochs, so dropout is disabled for both. Plain final train MSE is about .00069–.00112 while validation MSE is .0811–.0829: it fits noisy observations more closely than it predicts new observations. L2/dropout/small capacity reduce the gap here, but this synthetic result is not a universal ranking. Report unpenalized MSE consistently; a penalized training objective is a different quantity.</p><h3>Capacity versus optimization versus shift</h3><p>High train and validation error can reflect inadequate capacity, optimization failure, poor labels/features or too-strong regularization. Low train and high validation error can reflect overfitting, distribution shift or mismatched preprocessing. Check tiny-clean-subset fitting and inspect examples before selecting a repair. A reduced gap can simply mean worse training fit; actual validation performance and relevant slices matter.</p><h3>L1, L2 and decay conventions</h3><p>Define L1=λΣ|w| and half-L2=(λ/2)Σw². Away from zero their gradients are λsign(w) and λw. With w=[2,−3],λ=.1, penalties are .5 and .65. L1 is nondifferentiable at zero, and ordinary gradient steps do not guarantee exact sparse solutions. Coupled Adam decay enters gradients and moments; AdamW shrinkage is decoupled. The native experiment names its coupled convention explicitly.</p><h3>Dropout and drop-path</h3><p>Inverted dropout retains an activation with probability1−p and scales it by1/(1−p); eval is identity. Expectation over masks is preserved, not every sample mean or an arbitrary nonlinear network’s exact ensemble output. Drop-path drops an entire residual branch with a broadcast mask rather than independent elements. The C++ fixed mask demonstrates arithmetic; actual stochastic dropout training lives in the native experiment.</p><h3>Early stopping selects a checkpoint</h3><p>Validation is checked each epoch with min_delta1e−6 and patience80 non-improvements. Save the best state before the first stopping event. The experiment freezes that candidate at the first event, then continues a diagnostic trajectory to illustrate later overfit. It does not substitute a later best checkpoint and call it the original stopped model. Plot samples occur every20 epochs, so a selected best epoch may lie between visible points.</p><h3>Keep final test separate</h3><p>Evaluate each predeclared frozen candidate on the final test only after training. Test values do not control rates, stopping or explorer choices. If results influence new tuning, the test becomes development feedback and a fresh untouched test is needed. Three seeds show variability, not a guarantee about deployment, rare automotive events or statistical significance.</p><h3>Augmentation and transfer</h3><p>Augment only justified invariances and transform boxes/masks/keypoints consistently. A label-breaking transform is not useful regularization. Freeze intended backbone parameters, train a new head and independently choose BatchNorm/dropout modes. Native checks show frozen backbone parameters remain unchanged and have no gradients; the normalization lab shows buffers can still change. Unfreezing can require new optimizer groups and deliberate state/rate handling.</p><h3>Use an evidence-based loop</h3><p>Inspect data and metric definitions, compare predeclared changes on fixed splits and several seeds, choose with validation and freeze the final procedure. Record data identities, preprocessing, state and checkpoint policy. This tiny experiment is for understanding learning behavior, not setting DMS safety thresholds or claiming target-domain robustness.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU scheduler replay, initialization, normalization and actual training experiments. <a href=\"native/ai-stability/README.md\">Native lab instructions</a> · <a href=\"native/ai-stability/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>With validation [.5,.4,.41,.42,.43], strict improvement and patience2, which epoch is saved and when do you stop? What does p=.5 dropout do to [1,2,3,4] with mask[1,0,1,0]?</p><details><summary>Worked answer</summary><p>Counting from1, save epoch2 and stop after epoch4. The fixed inverted mask gives [2,0,6,0], mean2 instead of input mean2.5. Expectation is preserved over masks, not this realization.</p></details>",
    "prerequisites": [
      "regularization"
    ],
    "cards": [
      [
        "Which early-stop checkpoint?",
        "The best observed under the rule before the first stopping event."
      ],
      [
        "Does a smaller gap prove better generalization?",
        "No. Compare validation error and failure slices; both errors may have worsened."
      ],
      [
        "With validation [.5,.4,.41,.42,.43], strict improvement and patience2, which epoch is saved and when do you stop? What does p=.5 dropout do to [1,2,3,4] with mask[1,0,1,0]?",
        "Counting from1, save epoch2 and stop after epoch4. The fixed inverted mask gives [2,0,6,0], mean2 instead of input mean2.5. Expectation is preserved over masks, not this realization."
      ]
    ],
    "quiz": {
      "q": "Why measure both curves in eval mode?",
      "options": [
        "To compare the same prediction behavior",
        "To train on test labels",
        "To convert dropout into weight decay"
      ],
      "answer": 0,
      "why": "Training-time stochastic behavior would confound an otherwise comparable metric."
    },
    "sources": [
      [
        "Dropout API",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.Dropout.html"
      ],
      [
        "Dropout paper",
        "https://jmlr.org/papers/v15/srivastava14a.html"
      ],
      [
        "Adam decay",
        "https://docs.pytorch.org/docs/2.9/generated/torch.optim.Adam.html"
      ],
      [
        "Stochastic depth",
        "https://arxiv.org/abs/1603.09382"
      ]
    ],
    "scenarios": [
      {
        "id": "generalization-experiment-trace",
        "title": "Follow the checked calculation",
        "file": "generalization_experiment.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,5>v{.5,.4,.41,.42,.43};double best=std::numeric_limits<double>::infinity();int bad=0,best_epoch=0,stop=0;for(int i=0;i<5;++i){if(v[i]<best){best=v[i];best_epoch=i+1;bad=0;}else ++bad;if(bad>=2){stop=i+1;break;}}std::array<double,4>x{1,2,3,4},m{1,0,1,0};double sum=0;std::cout<<\"best_epoch \"<<best_epoch<<\" stop_epoch \"<<stop<<\"\\ndropout\";for(int i=0;i<4;++i){double a=x[i]*m[i]/.5;sum+=a;std::cout<<' '<<a;}std::cout<<std::fixed<<std::setprecision(6)<<\"\\noutput_mean \"<<sum/4<<\" input_mean \"<<2.5<<\"\\nL1 \"<<.1*5<<\" half_L2 \"<<.05*13<<'\\n';return best_epoch==2&&stop==4&&sum==8?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "best_epoch 2 stop_epoch 4\ndropout 2 0 6 0\noutput_mean 2.000000 input_mean 2.500000\nL1 0.500000 half_L2 0.650000\n",
        "steps": [
          {
            "label": "Improve",
            "detail": "Epoch2 is the best validation observation."
          },
          {
            "label": "Count",
            "detail": "Two non-improvements trigger stopping after epoch4."
          },
          {
            "label": "Restore",
            "detail": "Select epoch2, not the most recent weights."
          },
          {
            "label": "Mask",
            "detail": "A particular dropout sample need not preserve its input mean."
          }
        ],
        "frames": [
          {
            "expression": "Improve",
            "objects": [
              {
                "name": "State",
                "detail": "Epoch2 is the best validation observation."
              }
            ]
          },
          {
            "expression": "Count",
            "objects": [
              {
                "name": "State",
                "detail": "Two non-improvements trigger stopping after epoch4."
              }
            ]
          },
          {
            "expression": "Restore",
            "objects": [
              {
                "name": "State",
                "detail": "Select epoch2, not the most recent weights."
              }
            ]
          },
          {
            "expression": "Mask",
            "objects": [
              {
                "name": "State",
                "detail": "A particular dropout sample need not preserve its input mean."
              }
            ]
          }
        ]
      }
    ]
  }
]);

{
const get=id=>window.STUDIO_DATA.lessons.find(l=>l.id===id),lr=get('learning-rate');
for(const k of ['understand','deep'])lr[k]=lr[k].replace('These need dedicated executable examples and are not implemented by this four-mode lab.','The scheduler-replay companion supplies actual framework examples; this base lab retains its four scalar modes.').replace('Framework-specific scheduler parity, plateau/OneCycle and averaged-model evaluation remain future work.','See scheduler-replay for framework rate/replay checks and EMA/SWA arithmetic. Task-level gains need task-specific evaluation.');
const init=get('weight-init');init.quick='<h2>Break symmetry and control signal scale.</h2><p>Equivalent hidden units can remain redundant when initialized identically. Zero biases and special zero-initialized branches can be valid. Xavier variance is 2/(fan_in+fan_out); He fan-in for ReLU is 2/fan_in. The usual ReLU argument tracks second moment under symmetry/independence assumptions, not exact centered variance. Inspect the measured multi-seed companion.</p>';init.cards[0][0]='When does identical hidden-unit initialization fail?';
const norm=get('normalization');norm.cards.find(c=>c[0].startsWith('Train vs eval'))[1]='With running-stat tracking enabled, eval uses saved statistics. With tracking disabled, eval also uses current input statistics.';
const reg=get('regularization');reg.title='Regularization changes what the model is encouraged to fit.';reg.quick='<h2>Compare the same metric on independent data.</h2><p>A train/validation gap can reflect overfitting, shift, label issues or different evaluation. High errors on both can reflect undercapacity, optimization failure or excessive regularization. Half-L2 contributes λw to gradients. Inverted dropout preserves expected masked activations, not a guaranteed generalization gain. Inspect actual curves in the companion.</p>';
reg.deep=reg.deep.replace('Regularization reduces variance (sensitivity to training set) at the cost of bias (systematic error).','Regularization can trade sensitivity to training data against systematic error; results depend on the full recipe.').replace('Inference uses the full network with no mask, approximating an ensemble average over all 2^n possible subnetworks.','Inference uses the full network with no mask; the ensemble interpretation is a heuristic rather than an exact identity for nonlinear networks.').replace('AdamW decouples them correctly.','AdamW implements the decoupled convention.').replace('after repair, confirm training loss still converges and the train/val gap decreases.','compare the actual validation objective and failure slices; a smaller gap alone can reflect worse training fit.');reg.cards[0][1]='Low train and high validation error can indicate overfitting, but first exclude shift, labels and evaluation differences. Compare actual validation performance, not only gap size.';
}
