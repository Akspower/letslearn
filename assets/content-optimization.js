window.STUDIO_DATA.lessons.push(...[
  {
    "id": "optimizers",
    "number": "20",
    "path": 3,
    "subject": "ai",
    "topic": "AI-13",
    "title": "The gradient is only the beginning.",
    "subtitle": "Watch weight, momentum and squared-gradient state evolve one update at a time.",
    "time": "30 min",
    "tag": "AI \u00b7 Learning signals",
    "keywords": "optimizer momentum Adam AdamW SGD RMSprop Adagrad Nesterov MSE MAE Huber SmoothL1 AI-13",
    "file": "optimizer_steps.cpp",
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <string>\nint main() {\n    const std::string kind=\"adamw\"; // sgd, momentum, nesterov, adagrad, rmsprop, adam, adamw\n    const double lr=.1, decay=.2, target=1, curvature=1, eps=1e-8;\n    double w=4, m=0, v=0;\n    if(kind!=\"sgd\" && kind!=\"momentum\" && kind!=\"nesterov\" && kind!=\"adagrad\" && kind!=\"rmsprop\" && kind!=\"adam\" && kind!=\"adamw\") return 1;\n    std::cout << std::fixed << std::setprecision(6);\n    for(int step=1;step<=5;++step) {\n        const double old=w, data_g=curvature*(w-target);\n        const double g=data_g+(kind==\"adamw\"?0:decay*w);\n        double direction=g;\n        if(kind==\"momentum\" || kind==\"nesterov\") {m=.9*m+g;direction=kind==\"nesterov\"?g+.9*m:m;}\n        if(kind==\"adagrad\") {v+=g*g;direction=g/(std::sqrt(v)+eps);}\n        if(kind==\"rmsprop\") {v=.99*v+.01*g*g;direction=g/(std::sqrt(v)+eps);}\n        if(kind==\"adam\" || kind==\"adamw\") {\n            m=.9*m+.1*g; v=.999*v+.001*g*g;\n            const double mh=m/(1-std::pow(.9,step)),vh=v/(1-std::pow(.999,step));\n            direction=mh/(std::sqrt(vh)+eps);\n        }\n        const double shrink=kind==\"adamw\"?lr*decay*old:0;\n        w=old-shrink-lr*direction;\n        std::cout << step << \" old \" << old << \" g \" << g << \" m \" << m << \" v \" << v << \" decay \" << shrink << \" new \" << w << '\\n';\n    }\n}\n",
    "quick": "<h2>Direction, step size, memory</h2><p>The gradient describes local sensitivity. The optimizer turns that information into an update. Think of walking downhill: plain gradient descent follows the current slope; momentum carries some previous motion. This analogy does not guarantee every step goes downhill, and adaptive optimizers do not literally simulate a moving object.</p><p>Our scalar objective is L(w)=\u00bdc(w\u22121)\u00b2, so g=c(w\u22121). The lab changes one parameter, not a full network. Every control change replays from the same initial state.</p>",
    "understand": "<h3>SGD: the baseline</h3><p>w_new=w\u2212lr\u00b7g. With c=1, w=4 and lr=0.1, g=3 and w_new=3.7. Repeating gives w_t=1+3(0.9)^t. The lab uses an exact deterministic gradient; stochastic gradient descent uses a sample or mini-batch estimate. Batch size, reduction and data ordering influence the noise.</p><h3>Momentum and Nesterov conventions</h3><p>Our velocity is b_t=0.9b_(t\u22121)+g_t, starting at zero, with no dampening. Momentum subtracts lr\u00b7b_t. At the first step b=3; at the second g=2.7, b=5.4 and w becomes 3.16. Our Nesterov update uses g_t+0.9b_t, matching the documented gradient-buffer convention for zero dampening. Other presentations evaluate a gradient at a lookahead point; do not mix equations from different conventions.</p><h3>Adagrad and RMSprop</h3><p>Adagrad accumulates v_t=v_(t\u22121)+g\u00b2 and divides the gradient by sqrt(v_t)+\u03b5. Frequently active coordinates can receive smaller effective steps as the sum grows. RMSprop replaces the cumulative sum with v_t=\u03b1v_(t\u22121)+(1\u2212\u03b1)g\u00b2. Here \u03b1=0.99, uncentered, without momentum. The first RMSprop update can be much larger than lr\u00b7g because the accumulator begins small. \u03b5 is outside the square root in this lab.</p><h3>Adam remembers direction and scale</h3><p>m_t=\u03b2\u2081m_(t\u22121)+(1\u2212\u03b2\u2081)g; v_t=\u03b2\u2082v_(t\u22121)+(1\u2212\u03b2\u2082)g\u00b2. Both start at zero. Correct the initialization bias with m\u0302=m/(1\u2212\u03b2\u2081^t) and v\u0302=v/(1\u2212\u03b2\u2082^t). Update with lr\u00b7m\u0302/(sqrt(v\u0302)+\u03b5). For first g=3, \u03b2\u2081=.9, \u03b2\u2082=.999: m=.3, v=.009, m\u0302=3, v\u0302=9. The first adaptive subtraction is approximately lr, not lr\u00d73.</p><h3>AdamW separates decay</h3><p>AdamW subtracts lr\u00b7decay\u00b7old_w separately from the adaptive gradient update. With w=4, lr=.1, decay=.2, the separate shrinkage is .08 and the first final weight is about 3.82. Our coupled Adam instead adds decay\u00b7w to g before computing both moments, giving about 3.9 on the first step. The moments and later trajectories differ. Decoupling does not make the shrinkage independent of learning rate in this formulation.</p><h3>Run the lab deliberately</h3><p>Set decay to zero and compare one update across optimizers. Increase updates to inspect state accumulation. Compare Adam with AdamW at decay .2. Increase curvature and learning rate to create overshoot. Expand the table to see the exact state behind the plot. The graph rescales vertically, so compare values rather than visual steepness.</p><h3>Edit the program</h3><p>The C++ default runs five AdamW updates with decay .2. Change kind to adam, then momentum. Keep all other values fixed. Predict the first line before running. The browser visualization defaults to zero decay for a clean baseline; align its controls to the source when comparing numbers.</p>",
    "deep": "<h3>Stability has a concrete condition</h3><p>For this unregularized scalar quadratic, plain SGD converges when 0&lt;lr\u00b7c&lt;2. At lr\u00b7c=2 it oscillates without shrinking; above 2 it diverges. This condition is not a universal network learning-rate rule. Momentum changes the dynamics; a nonconvex network adds varying curvature and stochastic gradients.</p><h3>State is part of a training checkpoint</h3><p>A continuation checkpoint may need weights, optimizer buffers and step counters, scheduler state, random-number state, gradient-scaler state and data position. Restoring only weights while resetting Adam moments changes the next update. An inference artifact usually does not need optimizer state.</p><h3>Training-loop mistakes</h3><p>Gradients may accumulate unless explicitly cleared. Skipped updates, frozen parameters and absent gradients require defined handling. Gradient clipping changes the gradient before optimizer state is updated; clipping an update afterward is a different algorithm. With mixed precision, unscale before clipping and handle nonfinite gradients consistently. This scalar model does not implement those production-loop rules.</p><h3>Algorithm choices are hypotheses</h3><p>Adaptive steps do not guarantee better validation accuracy. Match data, objective, schedule, regularization and parameter groups, and compare reproducibly. L-BFGS uses curvature information from limited history and may reevaluate an objective through a closure; it is not another elementwise moment accumulator. Schedulers, parameter groups, EMA and SWA are separate concepts, not hidden features of Adam.</p><h3>Evidence boundary</h3><p>These are explicit teaching implementations and tested C++ arithmetic, not a recorded run of a native ML framework. All constants are shown. Device throughput, fused optimizer kernels and tensor-state memory need their own measurements.</p>",
    "cards": [
      [
        "What does Adam checkpoint beyond weights?",
        "First/second moments and step counters; full training continuation also needs other loop state."
      ],
      [
        "Why bias correction?",
        "Zero-initialized exponential averages are biased toward zero early; divide by 1\u2212\u03b2^t."
      ],
      [
        "Adam versus AdamW decay?",
        "Coupled decay enters moments; AdamW applies a separate parameter shrinkage."
      ],
      [
        "Can loss rise after an update?",
        "Yes: overshoot, momentum, stochastic gradients and objective mismatch can cause it."
      ],
      [
        "SGD stability on this quadratic?",
        "For positive curvature c and no decay: 0<lr\u00b7c<2."
      ]
    ],
    "quiz": {
      "q": "First AdamW step: w=4, lr=.1, decay=.2, data g=3. Approximately where does w go?",
      "options": [
        "3.82",
        "3.9",
        "3.62"
      ],
      "answer": 0,
      "why": "Separate shrinkage is .08 and the bias-corrected adaptive gradient subtraction is about .1: 4\u2212.08\u2212.1=3.82."
    },
    "prerequisites": [
      "classification-loss"
    ],
    "sources": [
      [
        "PyTorch optimizer conventions",
        "https://docs.pytorch.org/docs/stable/optim.html"
      ],
      [
        "AdamW algorithm",
        "https://docs.pytorch.org/docs/stable/generated/torch.optim.AdamW.html"
      ],
      [
        "Decoupled Weight Decay Regularization",
        "https://arxiv.org/abs/1711.05101"
      ]
    ]
  },
  {
    "id": "regression-loss",
    "number": "21",
    "path": 3,
    "subject": "ai",
    "topic": "AI-12",
    "title": "How much should one outlier matter?",
    "subtitle": "Compare squared, absolute and robust penalties without hiding their gradient scales.",
    "time": "30 min",
    "tag": "AI \u00b7 Learning signals",
    "keywords": "optimizer momentum Adam AdamW SGD RMSprop Adagrad Nesterov MSE MAE Huber SmoothL1 AI-12",
    "file": "regression_losses.cpp",
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\nstruct Result {double loss,gradient;};\nResult huber(double r,double delta) {\n    const double a=std::abs(r),sign=r>0?1:(r<0?-1:0);\n    return a<=delta?Result{.5*r*r,r}:Result{delta*(a-.5*delta),delta*sign};\n}\nint main() {\n    const double prediction=4,target=1,delta=2; // change delta to 1, then .5\n    if(!std::isfinite(prediction)||!std::isfinite(target)||!std::isfinite(delta)||delta<=0) return 1;\n    const double r=prediction-target,sign=r>0?1:(r<0?-1:0);\n    const Result h=huber(r,delta);\n    std::cout << std::fixed << std::setprecision(6);\n    std::cout << \"residual \" << r << '\\n';\n    std::cout << \"mse \" << r*r << \" gradient \" << 2*r << '\\n';\n    std::cout << \"mae \" << std::abs(r) << \" gradient convention \" << sign << '\\n';\n    std::cout << \"huber \" << h.loss << \" gradient \" << h.gradient << '\\n';\n    std::cout << \"smoothl1 \" << h.loss/delta << \" gradient \" << h.gradient/delta << '\\n';\n    const double step=1e-5,fd=(huber(r+step,delta).loss-huber(r-step,delta).loss)/(2*step);\n    std::cout << \"huber finite difference \" << fd << '\\n';\n    return std::abs(fd-h.gradient)<1e-6?0:1;\n}\n",
    "quick": "<h2>Start with a signed residual</h2><p>Residual r=prediction\u2212target. A loss turns that error into a penalty. Think of a penalty policy: squared error makes large mistakes disproportionately costly; absolute error charges a constant amount per extra unit. The analogy does not decide which errors matter in a safety-critical system.</p><p>Here MSE means one unweighted r\u00b2 term, not \u00bdr\u00b2. The factor changes gradients. Batch reduction is deliberately separate.</p>",
    "understand": "<h3>MSE and MAE</h3><p>MSE: loss=r\u00b2, derivative=2r. MAE: loss=|r|, derivative=sign(r) away from zero. MAE is nondifferentiable at zero; this model selects zero for backward propagation. For r=3, MSE gives 9 and gradient 6, while MAE gives 3 and gradient 1. A smaller scalar loss is not evidence that the objective is better.</p><h3>Huber: smooth near zero, linear in the tails</h3><p>For |r|\u2264\u03b4, loss=\u00bdr\u00b2 and derivative=r. Otherwise loss=\u03b4(|r|\u2212\u00bd\u03b4), derivative=\u03b4\u00b7sign(r). At the transition the value and first derivative agree. With \u03b4=2 and r=3, loss=4 and gradient=2. Large residuals have bounded gradient magnitude for fixed \u03b4, reducing their influence relative to squared error.</p><h3>SmoothL1 is scaled differently</h3><p>For positive beta equal to \u03b4, SmoothL1=Huber/\u03b4. With r=3 and \u03b4=2, it gives loss=2 and gradient=1. Huber and SmoothL1 coincide when \u03b4=1, not for every threshold. Changing \u03b4 changes Huber tail slope, whereas SmoothL1 has tail slope magnitude one. The lab shows the mismatch directly.</p><h3>Units and reduction matter</h3><p>Pixels, meters and normalized coordinates produce different residual scales. A threshold of 1 means different things in each. Averaging over all elements versus valid elements changes gradient scale when labels are masked. Weighted means need an explicit denominator. Write the exact formula when reproducing a paper or framework experiment.</p><h3>Experiment and code</h3><p>Move the residual through zero and across \u00b1\u03b4. Hold residual at 3 and set \u03b4=2, then 1, then .5. Predict the Huber and SmoothL1 ratio. The C++ example defaults to prediction=4,target=1,delta=2 and compares the analytic Huber gradient with central differences.</p>",
    "deep": "<h3>Robust is not automatically correct</h3><p>An outlier may be a mislabeled point, a real rare event, or a systematic calibration error. A robust penalty can suppress all three. Inspect the data and task before suppressing large residuals. For ADAS, rare difficult examples may be exactly what matters.</p><h3>What minimizing these losses estimates</h3><p>Under suitable integrability assumptions, conditional squared error is minimized by a conditional mean; absolute error by a conditional median. A deterministic point prediction cannot represent every aspect of a multimodal target distribution. Prediction uncertainty and downstream decisions need additional modeling.</p><h3>Geometry still matters</h3><p>A box-coordinate loss does not directly measure overlap. IoU-family losses account for geometry in different ways, with their own zero-overlap and degenerate-box handling. Angle wraparound makes a na\u00efve squared difference inappropriate near \u00b1\u03c0. Depth errors may depend on scale and valid masks. Choose a representation and loss together.</p><h3>Tests and limits</h3><p>Check symmetry of loss, oddness of gradients, continuity at \u00b1\u03b4 and finite differences away from MAE\u2019s corner. A finite difference at the MAE corner may return zero by symmetry; that does not prove differentiability. The engine rejects nonpositive \u03b4. This lab does not implement weighted batches, IoU, Dice or embedding objectives.</p>",
    "cards": [
      [
        "MSE gradient for one r\u00b2 term?",
        "2r; a half-squared convention instead gives r."
      ],
      [
        "Huber versus SmoothL1?",
        "For the same positive threshold, SmoothL1=Huber/delta."
      ],
      [
        "Is Huber differentiable at its transition?",
        "Its value and first derivative are continuous at \u00b1delta."
      ],
      [
        "Why can units break a loss threshold?",
        "A numerical threshold means different physical error after a scale change."
      ],
      [
        "Does robust loss identify bad labels?",
        "No. It changes influence; it cannot determine why a residual is large."
      ]
    ],
    "quiz": {
      "q": "Residual 3, delta 2: what are Huber and SmoothL1 losses?",
      "options": [
        "4 and 2",
        "9 and 3",
        "2 and 4"
      ],
      "answer": 0,
      "why": "Huber=2\u00d7(3\u22121)=4; SmoothL1 divides that by delta=2."
    },
    "prerequisites": [
      "classification-loss"
    ],
    "sources": [
      [
        "PyTorch HuberLoss",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.HuberLoss.html"
      ],
      [
        "PyTorch SmoothL1Loss",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.SmoothL1Loss.html"
      ]
    ]
  },
  {
    "id": "learning-rate",
    "number": "22",
    "path": 3,
    "subject": "ai",
    "topic": "AI-14",
    "title": "Which learning rate did this update use?",
    "subtitle": "Trace warmup, step decay, exponential decay and cosine decay with explicit update indices.",
    "time": "25 min",
    "tag": "AI \u00b7 Training loop",
    "keywords": "learning rate warmup scheduler cosine step exponential plateau OneCycle EMA SWA resume epoch update",
    "file": "learning_rate.cpp",
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <string>\nint main() {\n    const std::string kind=\"cosine\"; // constant, step, exponential, cosine\n    const int count=20,warmup=3;\n    const double peak=.2;\n    if(warmup<0 || warmup>count-2 || peak<0 || peak>1) return 1;\n    if(kind!=\"constant\" && kind!=\"step\" && kind!=\"exponential\" && kind!=\"cosine\") return 1;\n    double w=4;\n    std::cout << std::fixed << std::setprecision(6);\n    for(int k=0;k<count;++k) {\n        const int j=k>warmup?k-warmup:0;\n        double rate=peak;\n        if(k<warmup) rate=peak*(k+1)/warmup;\n        else if(kind==\"step\") rate=peak*std::pow(.5,j/5);\n        else if(kind==\"exponential\") rate=peak*std::pow(.9,j);\n        else if(kind==\"cosine\") {\n            const double progress=double(j)/(count-1-warmup);\n            rate=.01*peak+.5*(peak-.01*peak)*(1+std::cos(std::acos(-1.0)*progress));\n        }\n        const double before=w;w-=rate*(w-1);\n        std::cout << k << \" rate \" << rate << \" before \" << before << \" after \" << w << '\\n';\n    }\n}\n",
    "quick": "<h2>An optimizer rule and its step size are different choices</h2><p>A schedule changes learning rate over training. Think of choosing stride lengths along a walk: the direction still comes from the update rule. A smaller stride can help near a minimum, but cannot repair a wrong direction, mislabeled data or a broken gradient.</p><p>Always ask: <strong>What is the schedule clock\u2014batch, optimizer update, epoch or validation event? Which rate was actually used?</strong> The lab uses 20 scalar SGD updates, indexed 0 through 19.</p>",
    "understand": "<h3>Read the clock before the curve</h3><p>Each row records the rate before applying w_new=w\u2212rate\u00b7(w\u22121). Initial weight is 4 and target is 1. Changing the schedule replays from the beginning. This defines our experiment precisely; a framework scheduler may track counters and initial calls differently.</p><h3>Warmup: an explicit boundary</h3><p>With three warmup updates and peak .2, indices 0,1,2 use .066667,.133333,.2. Index 3 begins the main schedule at .2 again. This repeated peak is intentional. With no warmup, index 0 immediately uses peak. Warmup can reduce abrupt early updates, but its necessity and duration depend on the training setup.</p><h3>Constant, step and exponential</h3><p>After warmup, constant keeps peak. Step decay halves the rate every five updates of the post-warmup clock: at indices j=0..4 it is peak, at j=5..9 half peak. Exponential uses peak\u00d70.9^j, where j starts at zero after warmup. Changing an epoch-based schedule to per-batch stepping without changing its parameters can accelerate decay dramatically.</p><h3>Cosine without restarts</h3><p>For post-warmup progress p from 0 to 1 inclusive, rate=min+\u00bd(peak\u2212min)(1+cos(\u03c0p)). This lab sets min=1% of peak. With peak .2, the final rate is .002. The schedule is one finite descent with no restart. An increasing rate in another implementation may indicate a restart or stepping beyond its intended interval; inspect the contract rather than assuming all cosine schedules behave identically.</p><h3>Connect rate to the actual weight</h3><p>The plotted learning rate is not the parameter update magnitude. Plain SGD multiplies it by the current gradient; Adam uses its adaptive direction. The same schedule therefore produces different weight trajectories with different optimizers. Our scalar SGD table shows rate, old weight and new weight separately.</p><h3>Edit the source</h3><p>Switch kind between the four schedules, set warmup to 0, and predict the first and last rates before compiling. Change count only while keeping warmup\u2264count\u22122. The example uses integer division j/5 for step bins; replacing it with floating-point division silently changes the intended staircase into continuous decay.</p>",
    "deep": "<h3>Order and skipped updates</h3><p>Log the rate at the exact point of optimizer.step, not only at epoch boundaries. A schedule called before versus after an update can shift the sequence. Gradient accumulation makes a batch count differ from an optimizer-update count. Mixed-precision overflow can skip an update; decide how the scheduler clock responds and follow the framework recipe.</p><h3>State and resume</h3><p>Save scheduler state and its relation to optimizer state, epoch/update counters and data progress. Restoring the weights alone does not restore the rate sequence. Test a continuous run against a stop-and-resume run by comparing the sequence of rates and resulting parameters, not just the final epoch label.</p><h3>Other schedules answer other questions</h3><p>Plateau scheduling reacts to a monitored metric with a direction, threshold and patience; noisy validation can trigger it differently from a fixed clock. OneCycle deliberately increases then decreases rates and may coordinate momentum. Warm restarts reset a schedule phase, not necessarily model or optimizer state. These need dedicated executable examples and are not implemented by this four-mode lab.</p><h3>Parameter groups and regularization</h3><p>Different groups can have different base rates and decay rules. A schedule may scale all groups or only selected ones. In the AdamW formulation taught here, decay shrinkage is lr\u00d7decay\u00d7weight; changing the schedule changes accumulated shrinkage even if the decay coefficient stays fixed.</p><h3>EMA and SWA are not schedules</h3><p>EMA maintains an exponential moving average of parameters; SWA averages selected parameter states. They change which weights are evaluated or retained, not simply the learning rate. Batch-normalization statistics may need special handling when averaging weights. Keep averaging policy, scheduler and optimizer state conceptually separate.</p><h3>Evidence and scope</h3><p>The scalar formulas and boundary tests are executable here. They do not prove a schedule is best for YOLO or a deployment model. Compare validation metrics, training stability and wall-clock cost under a controlled experiment. Framework-specific scheduler parity, plateau/OneCycle and averaged-model evaluation remain future work.</p>",
    "quiz": {
      "q": "With three warmup updates and peak .2, what rates does this lab use at indices 2 and 3?",
      "options": [
        ".2 and .2",
        ".1 and .2",
        ".2 and 0"
      ],
      "answer": 0,
      "why": "Index 2 finishes the warmup at peak; index 3 starts the main schedule at its peak. The boundary is explicitly defined."
    },
    "cards": [
      [
        "What is a schedule clock?",
        "The event that advances it: optimizer update, batch, epoch or monitored metric event."
      ],
      [
        "Why log rate before an update?",
        "It records what was actually used and exposes off-by-one scheduling."
      ],
      [
        "Does the rate equal parameter step size?",
        "No. The optimizer direction also determines the update magnitude."
      ],
      [
        "Does a warm restart reset weights?",
        "Not inherently; it restarts a schedule phase unless other reset behavior is explicitly implemented."
      ],
      [
        "EMA versus learning-rate decay?",
        "EMA averages weights; decay schedules step size. They are separate mechanisms."
      ]
    ],
    "prerequisites": [
      "optimizers"
    ],
    "sources": [
      [
        "PyTorch optimizer and scheduler usage",
        "https://docs.pytorch.org/docs/stable/optim.html"
      ],
      [
        "CosineAnnealingLR reference",
        "https://docs.pytorch.org/docs/2.15/generated/torch.optim.lr_scheduler.CosineAnnealingLR.html"
      ]
    ]
  }
]);
