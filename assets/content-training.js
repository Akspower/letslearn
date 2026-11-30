window.STUDIO_DATA.lessons.push(...[
  {
    "id": "activations",
    "number": "18",
    "path": 3,
    "subject": "ai",
    "topic": "AI-11",
    "title": "A small slope can stop learning.",
    "subtitle": "Separate the output of a neuron from the gradient it passes backward.",
    "time": "25 min",
    "tag": "AI · Learning signals",
    "keywords": "A small slope can stop learning. AI-11 activation gradient sigmoid ReLU SiLU loss logits cross entropy",
    "file": "activations.cpp",
    "quick": "<h2>Value goes forward. Sensitivity comes back.</h2><p>An activation is a nonlinear function a=f(x). Its derivative measures how much the output changes for a tiny input change. Think of a volume knob: the sound level is the output; how sensitive that level is to a small turn is the derivative. The analogy does not imply that all activations are monotonic or bounded.</p><p><strong>Chain rule:</strong> dL/dx = (dL/da) × f′(x). A large output does not imply a large derivative. Without nonlinearities, a stack of affine layers can be collapsed into one affine map.</p>",
    "understand": "<h3>Sigmoid: bounded output, shrinking sensitivity</h3><p>σ(x)=1/(1+exp(−x)); σ′=σ(1−σ). At x=0 the output is 0.5 and derivative 0.25. At large positive or negative inputs the derivative approaches zero. Repeated multiplication by small derivatives can weaken the training signal. A binary output probability is one use; it is not automatically the right hidden activation.</p><h3>Tanh: centered but still saturating</h3><p>tanh maps to (−1,1), with derivative 1−tanh²(x). Its derivative is 1 at zero and approaches zero in both tails. Zero-centered outputs can help in some settings, but do not eliminate vanishing gradients.</p><h3>ReLU: a gate with a corner</h3><p>ReLU(x)=max(0,x). For x>0 the derivative is 1; for x<0 it is 0. At zero no ordinary derivative exists. Our backward convention is zero. A dead unit is persistently inactive across relevant inputs, not simply negative on one sample. Bias, initialization, data distribution and update size can contribute.</p><h3>SiLU: a smooth gate</h3><p>SiLU(x)=xσ(x), with derivative σ(x)+xσ(x)(1−σ(x)). Unlike ReLU, it permits negative outputs and is nonmonotonic over part of its negative region. At x=−2, output≈−0.238406 and derivative≈−0.090784. With upstream gradient 3, the input gradient≈−0.272353. The gradient sign can reverse locally.</p><h3>Use the experiment</h3><p>Switch activation while keeping x fixed. Move x toward ±10 and compare value with slope. Change the upstream gradient from 1 to −2: the activation curve stays the same, but the input gradient changes sign and scale. At ReLU x=0, read the convention warning instead of treating a central difference as a unique derivative.</p><h3>Predict, edit, run</h3><p>The C++ program evaluates all four functions at x=−2. Change x to 0, then 8. Change upstream independently. The SiLU finite-difference check estimates [f(x+h)−f(x−h)]/(2h). It is a numerical check, not symbolic proof; excessively small h amplifies rounding error.</p><h3>Five more functions you can inspect</h3><p>The explorer now includes LeakyReLU with fixed negative slope 0.1, ELU with alpha 1, Softplus with beta 1, GELU using its explicitly named tanh approximation, and Mish. LeakyReLU keeps a small negative-side gradient; its corner at zero remains nondifferentiable. Our convention at that corner is 1. ELU uses exp(x)−1 on the negative side and joins with slope 1 at zero for alpha 1. Softplus uses a stable log-sum-exp form and has sigmoid as its derivative. GELU here is 0.5x[1+tanh(sqrt(2/pi)(x+0.044715x³))], not the exact Gaussian-CDF form. Mish is x·tanh(softplus(x)); at zero its derivative is 0.6. The C++ example prints the same variants. Compare tails, zero, and x=−2 before comparing names.</p>",
    "deep": "<h3>Other families, and what changes</h3><p>LeakyReLU uses a fixed negative slope; PReLU learns it. ELU uses an exponential negative branch; SELU adds a specific scale and depends on architectural/initialization assumptions for its self-normalizing argument. Softplus is a smooth approximation to ReLU; stable evaluation uses max(x,0)+log1p(exp(−abs(x))). GELU weights x by a Gaussian CDF; implementations may use an approximation. Mish uses x·tanh(softplus(x)). Hard sigmoid/swish use piecewise approximations. The explorer executes the fixed conventions listed above. Learned PReLU slopes, SELU and hard variants still need dedicated comparisons.</p><h3>Softmax is a coupled operation</h3><p>Softmax normalizes a vector along a chosen axis, not each scalar independently. Increasing one logit changes every probability. Its Jacobian has diagonal pᵢ(1−pᵢ) and off-diagonal −pᵢpⱼ. Log-softmax gives log probabilities directly and avoids taking log of an already underflowed probability.</p><h3>Deployment and debugging</h3><p>Do not choose an activation from a name or presumed speed. Check the exported graph, supported operator and approximation on the exact inference runtime. Fusing an activation with convolution can reduce intermediate traffic, but speed must be measured. Compare outputs near zero and in tails, especially after quantization. A zero gradient can also come from a disconnected graph, masking, clipping or numerical underflow; inspect before blaming the activation.</p><h3>Next connection</h3><p><a href=\"#/learn/classification-loss\">Connect the prediction to a loss and its training signal →</a></p>",
    "quiz": {
      "q": "A SiLU node has local derivative −0.09 and upstream gradient 3. What goes backward?",
      "options": [
        "−0.27",
        "3",
        "0.09"
      ],
      "answer": 0,
      "why": "The chain rule multiplies the upstream gradient by the local derivative: 3×−0.09=−0.27."
    },
    "cards": [
      [
        "Output versus derivative?",
        "Output is f(x); derivative is local sensitivity. They carry different information."
      ],
      [
        "Why can sigmoid weaken gradients?",
        "Its derivative is at most 0.25 and shrinks in both tails; chain-rule products can become small."
      ],
      [
        "Is ReLU differentiable at zero?",
        "No. A backward implementation chooses a convention; this model uses zero."
      ],
      [
        "Does SiLU always have positive slope?",
        "No. Its negative region includes negative derivatives."
      ],
      [
        "How to check a derivative?",
        "Compare with central differences away from corners, using a sensible step and tolerance."
      ]
    ],
    "prerequisites": [
      "convolution"
    ],
    "sources": [
      [
        "PyTorch activation definitions",
        "https://docs.pytorch.org/docs/stable/nn.html"
      ],
      [
        "PyTorch GELU approximation contract",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.GELU.html"
      ]
    ],
    "code": "#include <cmath>\n#include <iomanip>\n#include <iostream>\ndouble sigmoid(double x) {\n    if (x >= 0) return 1 / (1 + std::exp(-x));\n    const double e = std::exp(x); return e / (1 + e);\n}\nint main() {\n    const double x = -2.0, upstream = 3.0; // edit these; keep finite\n    const double s = sigmoid(x), t = std::tanh(x);\n    const double silu = x*s, dsilu = s+x*s*(1-s);\n    std::cout << std::fixed << std::setprecision(6);\n    std::cout << \"sigmoid \" << s << \" derivative \" << s*(1-s) << '\\n';\n    std::cout << \"tanh \" << t << \" derivative \" << 1-t*t << '\\n';\n    std::cout << \"relu \" << (x>0?x:0) << \" backward convention \" << (x>0?1:0) << '\\n';\n    std::cout << \"silu \" << silu << \" derivative \" << dsilu << '\\n';\n    std::cout << \"silu upstream \" << upstream << \" input gradient \" << upstream*dsilu << '\\n';\n    const double h=1e-5;\n    const double finite_difference=((x+h)*sigmoid(x+h)-(x-h)*sigmoid(x-h))/(2*h);\n    std::cout << \"silu finite difference \" << finite_difference << '\\n';\n    const double softplus=(x>0?x:0)+std::log1p(std::exp(-std::abs(x)));\n    const double c=std::sqrt(2/std::acos(-1.0));\n    const double u=c*(x+.044715*x*x*x),gt=std::tanh(u);\n    const double mt=std::tanh(softplus);\n    std::cout << \"leakyrelu \" << (x>=0?x:.1*x) << \" derivative convention \" << (x>=0?1:.1) << '\\n';\n    std::cout << \"elu \" << (x>=0?x:std::expm1(x)) << \" derivative \" << (x>=0?1:std::exp(x)) << '\\n';\n    std::cout << \"softplus \" << softplus << \" derivative \" << s << '\\n';\n    std::cout << \"gelu tanh approximation \" << .5*x*(1+gt) << \" derivative \" << .5*(1+gt)+.5*x*(1-gt*gt)*c*(1+3*.044715*x*x) << '\\n';\n    std::cout << \"mish \" << x*mt << \" derivative \" << mt+x*(1-mt*mt)*s << '\\n';\n    return std::abs(finite_difference-dsilu)<1e-6?0:1;\n}\n"
  },
  {
    "id": "classification-loss",
    "number": "19",
    "path": 3,
    "subject": "ai",
    "topic": "AI-12",
    "title": "A confident mistake needs a clear signal.",
    "subtitle": "Match targets, logits and losses before tuning the optimizer.",
    "time": "25 min",
    "tag": "AI · Learning signals",
    "keywords": "A confident mistake needs a clear signal. AI-12 activation gradient sigmoid ReLU SiLU loss logits cross entropy",
    "file": "classification_loss.cpp",
    "quick": "<h2>Loss measures a mismatch; gradient gives a direction.</h2><p>A loss resembles a penalty score: a larger value marks a worse prediction under the chosen objective. Its gradient tells how the score changes when a parameter changes. The analogy stops at optimization: minimizing training loss does not guarantee generalization or safety.</p><p><strong>Binary or multi-label:</strong> one logit per independent decision, usually BCE with logits. <strong>Mutually exclusive classes:</strong> a vector of logits, categorical cross entropy. Match the target encoding and reduction explicitly.</p>",
    "understand": "<h3>Binary cross entropy from logits</h3><p>For logit z and target y in [0,1], probability p=σ(z). The mathematical loss is −y log(p)−(1−y)log(1−p). Evaluate it stably as max(z,0)−zy+log1p(exp(−abs(z))). The derivative with respect to z is p−y. Our lab uses hard targets 0 or 1; the numerical engine also accepts soft targets.</p><h3>A concrete step</h3><p>At z=2 and y=1, p≈0.880797, loss≈0.126928 and dL/dz≈−0.119203. Gradient descent subtracts the gradient, so z increases. At the same z with y=0, loss≈2.126928 and gradient≈0.880797; the update decreases z. The lab varies a logit directly; a real network updates weights through the chain rule.</p><h3>Categorical cross entropy</h3><p>Given logits [−1,2,0.5] and class index 1, subtract max=2 before exponentiation. The sum is exp(−3)+1+exp(−1.5). Probability of the target is about 0.785597 and loss≈0.241311. Each logit gradient is pᵢ−one_hot(target)ᵢ. The gradients sum to zero in exact arithmetic. Adding the same constant to all logits leaves the probabilities and loss unchanged.</p><h3>Why combine the operations?</h3><p>With z=1000 and y=0, the binary loss should be about 1000. Computing sigmoid first can round to 1; taking log(1−p) then produces infinity. The stable logits expression retains the useful result. Stability reduces avoidable overflow and cancellation; floating-point computations still have limits.</p><h3>Predict, edit, run</h3><p>Change the binary target from 1 to 0 without changing z. Predict the gradient sign. For the categorical example, change label to 0 or add 100 to every logit. Predict which result changes. Keep label within bounds. The program prints probabilities and gradients separately so a correct argmax cannot hide a changed loss.</p>",
    "deep": "<h3>Avoid duplicate activation</h3><p>A logits-based loss expects raw scores. Applying sigmoid or softmax first and then passing those probabilities as logits changes the objective and gradients. An API accepting log probabilities, such as an NLL formulation, has a different contract. Verify shape, class axis, target dtype/encoding and reduction before comparing framework results.</p><h3>Reduction and weighting</h3><p>Mean and sum change gradient scale. With masks, the denominator may be valid elements, samples, or a weighted count, depending on the objective. Class weighting changes the contribution of examples; it does not by itself calibrate probabilities. Positive weighting in binary losses has different semantics from multiplying the whole sample loss. Read the exact implementation before reproducing a training recipe.</p><h3>Choose by task</h3><p>MSE squares residuals and emphasizes large errors; MAE has constant slope magnitude away from zero; Huber is quadratic near zero and linear outside a threshold. Focal loss downweights easier classified examples; Dice and IoU-family objectives compare overlap. Contrastive, triplet and angular-margin objectives shape embedding geometry. Label smoothing replaces a hard target with a specified softer distribution. These require separate worked labs; this lesson does not claim to implement the full loss catalog.</p><h3>Test the contract</h3><p>Use equal logits (uniform probabilities), a confident correct case, a confident wrong case, shifted logits and tiny finite-difference checks. Compare unreduced losses before batch means. Reject malformed targets rather than assuming the framework will validate them. During deployment, classification thresholds and calibration are separate from the training objective; confidence is not proof of correctness.</p><h3>Scope of the visualization</h3><p>The curve is one binary example with no class weights or batch reduction. It shows the derivative with respect to the logit, not a full network parameter gradient. Categorical arithmetic is in the editable C++ example. Optimizer trajectories and other loss families remain follow-on work.</p>",
    "quiz": {
      "q": "What should a logits-based categorical cross entropy receive?",
      "options": [
        "Raw class scores and the documented target encoding",
        "Softmax probabilities treated as new logits",
        "Only the winning class index as input prediction"
      ],
      "answer": 0,
      "why": "The loss performs the required normalization internally. Feeding probabilities as logits changes the objective."
    },
    "cards": [
      [
        "Binary logits loss derivative?",
        "sigmoid(z)−y for this unweighted single example."
      ],
      [
        "What does subtracting max do?",
        "Keeps softmax exponentials bounded without changing probabilities."
      ],
      [
        "Why not sigmoid then log?",
        "Rounding to 0 or 1 can make the logarithm nonfinite; use a stable logits formulation."
      ],
      [
        "Does adding one constant to all logits matter?",
        "No, categorical probabilities and loss are invariant in exact arithmetic."
      ],
      [
        "Loss versus accuracy?",
        "Loss includes confidence and the chosen objective; accuracy only checks discrete decisions."
      ]
    ],
    "prerequisites": [
      "activations"
    ],
    "sources": [
      [
        "PyTorch BCEWithLogitsLoss",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.BCEWithLogitsLoss.html"
      ],
      [
        "PyTorch CrossEntropyLoss",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\ndouble sigmoid(double x) { if(x>=0) return 1/(1+std::exp(-x)); const double e=std::exp(x);return e/(1+e); }\ndouble bce(double z,double y) {return std::max(z,0.0)-z*y+std::log1p(std::exp(-std::abs(z)));}\nint main() {\n    const double z=2, target=1; // binary target in [0,1]\n    if(target<0 || target>1 || !std::isfinite(z)) return 1;\n    std::cout << std::fixed << std::setprecision(6);\n    std::cout << \"binary probability \" << sigmoid(z) << \" loss \" << bce(z,target) << \" gradient \" << sigmoid(z)-target << '\\n';\n    const std::array<double,3> logits{-1,2,.5}; const int label=1;\n    if(label<0 || label>=3) return 1;\n    const double m=*std::max_element(logits.begin(),logits.end());\n    double sum=0;for(double x:logits) sum+=std::exp(x-m);\n    std::cout << \"categorical loss \" << (m-logits[label])+std::log(sum) << '\\n';\n    for(int i=0;i<3;++i) { const double p=std::exp(logits[i]-m)/sum;std::cout << \"class \" << i << \" probability \" << p << \" gradient \" << p-(i==label?1:0) << '\\n'; }\n    std::cout << \"wrong extreme binary loss \" << bce(1000,0) << '\\n';\n}\n"
  }
]);
