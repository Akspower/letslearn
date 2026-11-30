window.STUDIO_DATA.lessons.push(...[
  {
    "id": "autodiff-paths",
    "number": "90",
    "path": 3,
    "subject": "ai",
    "topic": "AI-09",
    "title": "A shared node receives every backward contribution.",
    "subtitle": "Compute the Jacobian, JVP and VJP; distinguish no gradient from zero.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-09 autodiff-paths A shared node receives every backward contribution. Compute the Jacobian, JVP and VJP; distinguish no gradient from zero.",
    "file": "autodiff_paths.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble loss(double x,double y){double u=x*y;return 2*(u+x*x)-(u+y);}\nint main(){double x=2,y=3,h=1e-5;double J[2][2]={{y+2*x,x},{y,x+1}};\n std::cout<<\"J \"<<J[0][0]<<' '<<J[0][1]<<\" / \"<<J[1][0]<<' '<<J[1][1]<<'\\n'<<std::fixed<<std::setprecision(6);\n std::cout<<\"Jv \"<<J[0][0]-J[0][1]<<' '<<J[1][0]-J[1][1]<<\"\\nVJP \"<<2*J[0][0]-J[1][0]<<' '<<2*J[0][1]-J[1][1]<<'\\n';\n double gx=(loss(x+h,y)-loss(x-h,y))/(2*h),gy=(loss(x,y+h)-loss(x,y-h))/(2*h);\n std::cout<<\"finite_difference \"<<gx<<' '<<gy<<'\\n';return std::abs(gx-11)<1e-8&&std::abs(gy-1)<1e-8?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>For f: Rⁿ→Rᵐ, J has m rows and n columns. Jv pushes an input direction forward; Jᵀu pulls an output weighting backward. Backprop accumulates contributions at shared nodes. detach and no_grad change graph recording, not merely the displayed derivative.</p>",
    "understand": "<h3>Analogy: a shared invoice</h3><p>If two products use the same component, a price change affects both bills. Backward traversal adds both effects at the shared component. This analogy describes dependency accounting, not time flow or a finite physical change: a derivative is a local first-order rate.</p><h3>Definitions and units</h3><p>A derivative is the limiting output change per input change. A partial derivative varies one coordinate with others fixed. A gradient collects partials of a scalar; a Jacobian stacks output gradients. The chain rule multiplies local derivatives along a path and adds parallel paths. Each derivative has output-units divided by input-units. Tensor broadcasting can require a sum when gradients return to a shared scalar.</p><h3>Work a multi-output graph</h3><p>Let u=xy, f₁=u+x², f₂=u+y. At x=2,y=3, u=6 and f=[10,9]. The Jacobian is [[y+2x,x],[y,x+1]]=[[7,2],[3,3]]. For direction v=[1,−1], Jv=[5,0]. For output weights a=[2,−1], the scalar objective L=2f₁−f₂ has gradient Jᵀa=[11,1]. Reverse mode starts with those output weights; it does not silently sum outputs unless that is the declared objective.</p><h3>Inspect the shared-node accumulation</h3><p>The two consumers send +2 and −1 to u, so its adjoint is 1. The u path sends dx=3,dy=2. The x² path adds dx=2·2x=8; the direct y path adds dy=−1. Final [11,1]. A VJP can be evaluated without materializing the full Jacobian; a JVP is useful when there are few input directions. Reverse mode is attractive for a scalar loss with many parameters.</p><h3>Leaf tensors and graph lifetime</h3><p>The native lab shows a leaf a=2, b=3a and L=b²: da=36, retained db=12. A second backward through a fresh a² graph accumulates da=40 unless reset. Assign grad=None before the next step to clear it. Intermediate gradients are not retained by default; retain_grad requests them. Backward usually frees saved intermediates; retaining a graph is a deliberate memory cost, not a cure for an unintended graph loop.</p><h3>Detach is a boundary with an alias</h3><p>a.detach() produces a tensor that shares storage but does not track this dependency. Mutation through the detached alias can affect the original value and version checks; clone if independent storage is intended. no_grad prevents recording ordinary operations in its context, while model.eval changes module behavior such as dropout/BatchNorm and does not disable differentiation. Freezing parameters is a third separate choice.</p><h3>Debug None versus zero</h3><p>An unused parameter can return None with allow_unused=True; a connected a·0 has a zero derivative. Dead activations, saturation, masks and algebraic cancellation also yield zeros. Check requires_grad, graph connectivity, leaf status, reset policy and actual loss reduction before changing the learning rate. Central finite differences approximate a local derivative and need a suitable step and smooth point; cancellation, stochasticity and kinks can invalidate a naive comparison.</p><svg viewBox=\"0 0 500 210\" class=\"foundation-plot\" role=\"img\" aria-label=\"Inputs x and y feed shared u equals xy. Shared u feeds both f1 equals u plus x squared and f2 equals u plus y. Backward contributions at u add two minus one to give one.\"><g fill=\"none\" stroke=\"currentColor\"><path d=\"M85 55L240 95M85 155L240 95M260 95L405 55M260 95L405 155M85 55L405 55M85 155L405 155\"/></g><g fill=\"var(--panel,#f3f3f0)\" stroke=\"currentColor\"><rect x=\"10\" y=\"35\" width=\"75\" height=\"40\" rx=\"8\"/><rect x=\"10\" y=\"135\" width=\"75\" height=\"40\" rx=\"8\"/><rect x=\"190\" y=\"75\" width=\"120\" height=\"45\" rx=\"8\"/><rect x=\"350\" y=\"35\" width=\"140\" height=\"40\" rx=\"8\"/><rect x=\"350\" y=\"135\" width=\"140\" height=\"40\" rx=\"8\"/></g><g fill=\"currentColor\" font-size=\"15\" text-anchor=\"middle\"><text x=\"47\" y=\"60\">x = 2</text><text x=\"47\" y=\"160\">y = 3</text><text x=\"250\" y=\"102\">u = xy = 6</text><text x=\"420\" y=\"60\">f₁ = u + x²</text><text x=\"420\" y=\"160\">f₂ = u + y</text><text x=\"250\" y=\"195\">At u: 2 − 1 = 1</text></g></svg>",
    "deep": "<h3>Analogy: a shared invoice</h3><p>If two products use the same component, a price change affects both bills. Backward traversal adds both effects at the shared component. This analogy describes dependency accounting, not time flow or a finite physical change: a derivative is a local first-order rate.</p><h3>Definitions and units</h3><p>A derivative is the limiting output change per input change. A partial derivative varies one coordinate with others fixed. A gradient collects partials of a scalar; a Jacobian stacks output gradients. The chain rule multiplies local derivatives along a path and adds parallel paths. Each derivative has output-units divided by input-units. Tensor broadcasting can require a sum when gradients return to a shared scalar.</p><h3>Work a multi-output graph</h3><p>Let u=xy, f₁=u+x², f₂=u+y. At x=2,y=3, u=6 and f=[10,9]. The Jacobian is [[y+2x,x],[y,x+1]]=[[7,2],[3,3]]. For direction v=[1,−1], Jv=[5,0]. For output weights a=[2,−1], the scalar objective L=2f₁−f₂ has gradient Jᵀa=[11,1]. Reverse mode starts with those output weights; it does not silently sum outputs unless that is the declared objective.</p><h3>Inspect the shared-node accumulation</h3><p>The two consumers send +2 and −1 to u, so its adjoint is 1. The u path sends dx=3,dy=2. The x² path adds dx=2·2x=8; the direct y path adds dy=−1. Final [11,1]. A VJP can be evaluated without materializing the full Jacobian; a JVP is useful when there are few input directions. Reverse mode is attractive for a scalar loss with many parameters.</p><h3>Leaf tensors and graph lifetime</h3><p>The native lab shows a leaf a=2, b=3a and L=b²: da=36, retained db=12. A second backward through a fresh a² graph accumulates da=40 unless reset. Assign grad=None before the next step to clear it. Intermediate gradients are not retained by default; retain_grad requests them. Backward usually frees saved intermediates; retaining a graph is a deliberate memory cost, not a cure for an unintended graph loop.</p><h3>Detach is a boundary with an alias</h3><p>a.detach() produces a tensor that shares storage but does not track this dependency. Mutation through the detached alias can affect the original value and version checks; clone if independent storage is intended. no_grad prevents recording ordinary operations in its context, while model.eval changes module behavior such as dropout/BatchNorm and does not disable differentiation. Freezing parameters is a third separate choice.</p><h3>Debug None versus zero</h3><p>An unused parameter can return None with allow_unused=True; a connected a·0 has a zero derivative. Dead activations, saturation, masks and algebraic cancellation also yield zeros. Check requires_grad, graph connectivity, leaf status, reset policy and actual loss reduction before changing the learning rate. Central finite differences approximate a local derivative and need a suitable step and smooth point; cancellation, stochasticity and kinks can invalidate a naive comparison.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU differentiation, loss and optimizer calculations. <a href=\"native/ai-mechanics/README.md\">Native lab instructions</a> · <a href=\"native/ai-mechanics/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Change the output weights to [1,1]. Predict the shared-node adjoint and input gradient before modifying the code.</p><details><summary>Worked answer</summary><p>The shared u receives 2. Its contribution is [6,4]; x² adds [4,0], and direct y adds [0,1]. The final VJP is [10,5], equal to Jᵀ[1,1]. Replacing the shared-node accumulation with only the last contribution is a bug.</p></details><svg viewBox=\"0 0 500 210\" class=\"foundation-plot\" role=\"img\" aria-label=\"Inputs x and y feed shared u equals xy. Shared u feeds both f1 equals u plus x squared and f2 equals u plus y. Backward contributions at u add two minus one to give one.\"><g fill=\"none\" stroke=\"currentColor\"><path d=\"M85 55L240 95M85 155L240 95M260 95L405 55M260 95L405 155M85 55L405 55M85 155L405 155\"/></g><g fill=\"var(--panel,#f3f3f0)\" stroke=\"currentColor\"><rect x=\"10\" y=\"35\" width=\"75\" height=\"40\" rx=\"8\"/><rect x=\"10\" y=\"135\" width=\"75\" height=\"40\" rx=\"8\"/><rect x=\"190\" y=\"75\" width=\"120\" height=\"45\" rx=\"8\"/><rect x=\"350\" y=\"35\" width=\"140\" height=\"40\" rx=\"8\"/><rect x=\"350\" y=\"135\" width=\"140\" height=\"40\" rx=\"8\"/></g><g fill=\"currentColor\" font-size=\"15\" text-anchor=\"middle\"><text x=\"47\" y=\"60\">x = 2</text><text x=\"47\" y=\"160\">y = 3</text><text x=\"250\" y=\"102\">u = xy = 6</text><text x=\"420\" y=\"60\">f₁ = u + x²</text><text x=\"420\" y=\"160\">f₂ = u + y</text><text x=\"250\" y=\"195\">At u: 2 − 1 = 1</text></g></svg>",
    "prerequisites": [
      "backprop"
    ],
    "cards": [
      [
        "JVP versus VJP?",
        "Jv maps an input perturbation to output perturbations; Jᵀa maps an output weighting to input sensitivity."
      ],
      [
        "Does eval disable gradients?",
        "No. It switches module behavior; no_grad controls recording of ordinary operations."
      ],
      [
        "Change the output weights to [1,1]. Predict the shared-node adjoint and input gradient before modifying the code.",
        "The shared u receives 2. Its contribution is [6,4]; x² adds [4,0], and direct y adds [0,1]. The final VJP is [10,5], equal to Jᵀ[1,1]. Replacing the shared-node accumulation with only the last contribution is a bug."
      ]
    ],
    "quiz": {
      "q": "A parameter is connected through p·0. What should its derivative be?",
      "options": [
        "Zero",
        "Necessarily None",
        "One"
      ],
      "answer": 0,
      "why": "The path exists but its local derivative is zero."
    },
    "sources": [
      [
        "Autograd mechanics",
        "https://docs.pytorch.org/docs/2.9/notes/autograd.html"
      ],
      [
        "JVP",
        "https://docs.pytorch.org/docs/2.9/generated/torch.func.jvp.html"
      ],
      [
        "VJP",
        "https://docs.pytorch.org/docs/2.9/generated/torch.func.vjp.html"
      ]
    ],
    "scenarios": [
      {
        "id": "autodiff-paths-trace",
        "title": "Follow the checked calculation",
        "file": "autodiff_paths.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble loss(double x,double y){double u=x*y;return 2*(u+x*x)-(u+y);}\nint main(){double x=2,y=3,h=1e-5;double J[2][2]={{y+2*x,x},{y,x+1}};\n std::cout<<\"J \"<<J[0][0]<<' '<<J[0][1]<<\" / \"<<J[1][0]<<' '<<J[1][1]<<'\\n'<<std::fixed<<std::setprecision(6);\n std::cout<<\"Jv \"<<J[0][0]-J[0][1]<<' '<<J[1][0]-J[1][1]<<\"\\nVJP \"<<2*J[0][0]-J[1][0]<<' '<<2*J[0][1]-J[1][1]<<'\\n';\n double gx=(loss(x+h,y)-loss(x-h,y))/(2*h),gy=(loss(x,y+h)-loss(x,y-h))/(2*h);\n std::cout<<\"finite_difference \"<<gx<<' '<<gy<<'\\n';return std::abs(gx-11)<1e-8&&std::abs(gy-1)<1e-8?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "J 7 2 / 3 3\nJv 5.000000 0.000000\nVJP 11.000000 1.000000\nfinite_difference 11.000000 1.000000\n",
        "steps": [
          {
            "label": "Forward",
            "detail": "x=2,y=3 → u=6 → f=[10,9]."
          },
          {
            "label": "Seed",
            "detail": "L=2f₁−f₂ gives output adjoints [2,−1]."
          },
          {
            "label": "Add paths",
            "detail": "u receives 1; x receives 3+8 and y receives 2−1."
          },
          {
            "label": "Check",
            "detail": "Central finite differences give [11,1]."
          }
        ],
        "frames": [
          {
            "expression": "Forward",
            "objects": [
              {
                "name": "State",
                "detail": "x=2,y=3 → u=6 → f=[10,9]."
              }
            ]
          },
          {
            "expression": "Seed",
            "objects": [
              {
                "name": "State",
                "detail": "L=2f₁−f₂ gives output adjoints [2,−1]."
              }
            ]
          },
          {
            "expression": "Add paths",
            "objects": [
              {
                "name": "State",
                "detail": "u receives 1; x receives 3+8 and y receives 2−1."
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Central finite differences give [11,1]."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gradient-route-audit",
    "number": "91",
    "path": 3,
    "subject": "ai",
    "topic": "AI-10",
    "title": "Follow every route before blaming the optimizer.",
    "subtitle": "Convolution, overlapping pooling, residuals and gradient failures.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-10 gradient-route-audit Follow every route before blaming the optimizer. Convolution, overlapping pooling, residuals and gradient failures.",
    "file": "gradient_route_audit.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,3>x{1,2,3},dx{},mx{},av{};std::array<double,2>k{2,-1},up{3,5},dk{};\n for(int o=0;o<2;++o)for(int j=0;j<2;++j){dx[o+j]+=up[o]*k[j];dk[j]+=up[o]*x[o+j];}\n std::array<double,3>p{1,3,2};for(int o=0;o<2;++o){int winner=p[o]>p[o+1]?o:o+1;mx[winner]+=1;av[o]+=.5;av[o+1]+=.5;}\n std::cout<<\"conv_dx\";for(auto v:dx)std::cout<<' '<<v;std::cout<<\"\\nconv_dk\";for(auto v:dk)std::cout<<' '<<v;std::cout<<\"\\nmax_pool_dx\";for(auto v:mx)std::cout<<' '<<v;std::cout<<\"\\navg_pool_dx\";for(auto v:av)std::cout<<' '<<v;std::cout<<'\\n';return dx[1]==7&&dk[1]==21&&mx[1]==2?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Backward is a local transpose action plus accumulation. Shared input elements receive every consumer contribution. A finite loss can have an infinite derivative. Diagnose graph connectivity, local derivatives, numerical scale and reduction before clipping.</p>",
    "understand": "<h3>Analogy: roads merge upstream</h3><p>Several output roads can lead back to one input. Their sensitivities add at that junction. A road drawing is only a dependency map: signs can cancel, and the gradient is not a count of vehicles.</p><h3>Affine, activation and branches</h3><p>For y=Wx+b and upstream g, dx=Wᵀg, dW=gxᵀ and db=g for one sample; sum over batch/shared spatial positions as needed. For elementwise activation f, dx=g⊙f′(x). For residual y=x+F(x), dx=g+J_Fᵀg. The identity route helps propagation but does not guarantee stable training or prevent cancellation.</p><h3>Work the convolution</h3><p>Use valid stride-1 cross-correlation, no bias: x=[1,2,3], k=[2,−1], giving y=[0,1]. Choose upstream weights [3,5], so L=3y₀+5y₁=5. Input gradient is [3·2,3·(−1)+5·2,5·(−1)]=[6,7,−5]. Kernel gradient is [3·1+5·2,3·2+5·3]=[13,21]. The middle input is shared by two windows. Native PyTorch and finite differences check all input and kernel entries.</p><h3>Overlapping pooling accumulates</h3><p>For x=[1,3,2], kernel 2, stride 1, max outputs are [3,3]. Backprop from sum(outputs) sends two contributions to the middle input: [0,2,0]. Average pooling without padding sends [1/2,1,1/2]. Ties in max selection need a framework convention; this fixture deliberately has unique maxima. Padded average denominators are a separate contract covered in the pooling topic.</p><h3>Vanishing and exploding</h3><p>A scalar chain with ten local slopes .5 gives .5¹⁰≈.0009766; ten slopes 2 give 1024. Matrix networks involve Jacobian products, directions, normalization and residuals, not just one scalar per layer. Monitor layerwise gradient norms and activation distributions. Large learning rate changes updates; it does not by itself explain a missing computational path.</p><h3>Finite forward is insufficient</h3><p>sqrt(x) at x=0 returns 0 but has an infinite derivative. NaN/Inf checks should inspect inputs, loss, gradients and updated parameters separately. A detached objective cannot backpropagate to its former graph. A negative ReLU input gives zero gradient despite remaining connected. The native lab exercises all three cases instead of grouping them as one failure.</p><h3>Clip the correct vector at the correct time</h3><p>For gradient [3,4], global norm is 5. Clipping its norm to 1 gives approximately [.6,.8], preserving direction. Elementwise clipping would give [1,1] and a different direction. Accumulate a complete update window, unscale mixed-precision gradients, then clip and step. Clipping is not a repair for nonfinite gradients: reject/skip according to an explicit training policy and locate the source. Native checks reject a nonfinite norm.</p>",
    "deep": "<h3>Analogy: roads merge upstream</h3><p>Several output roads can lead back to one input. Their sensitivities add at that junction. A road drawing is only a dependency map: signs can cancel, and the gradient is not a count of vehicles.</p><h3>Affine, activation and branches</h3><p>For y=Wx+b and upstream g, dx=Wᵀg, dW=gxᵀ and db=g for one sample; sum over batch/shared spatial positions as needed. For elementwise activation f, dx=g⊙f′(x). For residual y=x+F(x), dx=g+J_Fᵀg. The identity route helps propagation but does not guarantee stable training or prevent cancellation.</p><h3>Work the convolution</h3><p>Use valid stride-1 cross-correlation, no bias: x=[1,2,3], k=[2,−1], giving y=[0,1]. Choose upstream weights [3,5], so L=3y₀+5y₁=5. Input gradient is [3·2,3·(−1)+5·2,5·(−1)]=[6,7,−5]. Kernel gradient is [3·1+5·2,3·2+5·3]=[13,21]. The middle input is shared by two windows. Native PyTorch and finite differences check all input and kernel entries.</p><h3>Overlapping pooling accumulates</h3><p>For x=[1,3,2], kernel 2, stride 1, max outputs are [3,3]. Backprop from sum(outputs) sends two contributions to the middle input: [0,2,0]. Average pooling without padding sends [1/2,1,1/2]. Ties in max selection need a framework convention; this fixture deliberately has unique maxima. Padded average denominators are a separate contract covered in the pooling topic.</p><h3>Vanishing and exploding</h3><p>A scalar chain with ten local slopes .5 gives .5¹⁰≈.0009766; ten slopes 2 give 1024. Matrix networks involve Jacobian products, directions, normalization and residuals, not just one scalar per layer. Monitor layerwise gradient norms and activation distributions. Large learning rate changes updates; it does not by itself explain a missing computational path.</p><h3>Finite forward is insufficient</h3><p>sqrt(x) at x=0 returns 0 but has an infinite derivative. NaN/Inf checks should inspect inputs, loss, gradients and updated parameters separately. A detached objective cannot backpropagate to its former graph. A negative ReLU input gives zero gradient despite remaining connected. The native lab exercises all three cases instead of grouping them as one failure.</p><h3>Clip the correct vector at the correct time</h3><p>For gradient [3,4], global norm is 5. Clipping its norm to 1 gives approximately [.6,.8], preserving direction. Elementwise clipping would give [1,1] and a different direction. Accumulate a complete update window, unscale mixed-precision gradients, then clip and step. Clipping is not a repair for nonfinite gradients: reject/skip according to an explicit training policy and locate the source. Native checks reject a nonfinite norm.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU differentiation, loss and optimizer calculations. <a href=\"native/ai-mechanics/README.md\">Native lab instructions</a> · <a href=\"native/ai-mechanics/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Change pooling inputs to [3,1,2]. Predict max-pool and average-pool gradients from a sum objective.</p><details><summary>Worked answer</summary><p>Max selections are indices 0 and 2, producing [1,0,1]. Average-pool gradients remain [.5,1,.5]. If the objective is the mean of the two outputs, divide both answers by 2. Input values alter max selection; loss reduction alters both.</p></details>",
    "prerequisites": [
      "gradient-debugging"
    ],
    "cards": [
      [
        "Why sum overlapping gradients?",
        "The input participates in several output expressions, so the chain rule adds paths."
      ],
      [
        "Does finite loss imply finite gradient?",
        "No: sqrt at zero is a simple counterexample."
      ],
      [
        "Change pooling inputs to [3,1,2]. Predict max-pool and average-pool gradients from a sum objective.",
        "Max selections are indices 0 and 2, producing [1,0,1]. Average-pool gradients remain [.5,1,.5]. If the objective is the mean of the two outputs, divide both answers by 2. Input values alter max selection; loss reduction alters both."
      ]
    ],
    "quiz": {
      "q": "Which middle gradient follows from overlapping max windows [1,3] and [3,2]?",
      "options": [
        "2",
        "1",
        "0"
      ],
      "answer": 0,
      "why": "The same input wins two windows; both upstream contributions accumulate."
    },
    "sources": [
      [
        "Conv1d",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.Conv1d.html"
      ],
      [
        "MaxPool1d",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.MaxPool1d.html"
      ],
      [
        "Gradient clipping",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.utils.clip_grad_norm_.html"
      ]
    ],
    "scenarios": [
      {
        "id": "gradient-route-audit-trace",
        "title": "Follow the checked calculation",
        "file": "gradient_route_audit.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,3>x{1,2,3},dx{},mx{},av{};std::array<double,2>k{2,-1},up{3,5},dk{};\n for(int o=0;o<2;++o)for(int j=0;j<2;++j){dx[o+j]+=up[o]*k[j];dk[j]+=up[o]*x[o+j];}\n std::array<double,3>p{1,3,2};for(int o=0;o<2;++o){int winner=p[o]>p[o+1]?o:o+1;mx[winner]+=1;av[o]+=.5;av[o+1]+=.5;}\n std::cout<<\"conv_dx\";for(auto v:dx)std::cout<<' '<<v;std::cout<<\"\\nconv_dk\";for(auto v:dk)std::cout<<' '<<v;std::cout<<\"\\nmax_pool_dx\";for(auto v:mx)std::cout<<' '<<v;std::cout<<\"\\navg_pool_dx\";for(auto v:av)std::cout<<' '<<v;std::cout<<'\\n';return dx[1]==7&&dk[1]==21&&mx[1]==2?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "conv_dx 6 7 -5\nconv_dk 13 21\nmax_pool_dx 0 2 0\navg_pool_dx 0.5 1 0.5\n",
        "steps": [
          {
            "label": "Convolution",
            "detail": "Two windows produce y=[0,1]; objective is 3y₀+5y₁."
          },
          {
            "label": "Shared input",
            "detail": "Middle dx gets −3+10=7."
          },
          {
            "label": "Kernel sharing",
            "detail": "dk=[3·1+5·2,3·2+5·3]=[13,21]."
          },
          {
            "label": "Pool overlap",
            "detail": "A repeated maximum receives two contributions."
          }
        ],
        "frames": [
          {
            "expression": "Convolution",
            "objects": [
              {
                "name": "State",
                "detail": "Two windows produce y=[0,1]; objective is 3y₀+5y₁."
              }
            ]
          },
          {
            "expression": "Shared input",
            "objects": [
              {
                "name": "State",
                "detail": "Middle dx gets −3+10=7."
              }
            ]
          },
          {
            "expression": "Kernel sharing",
            "objects": [
              {
                "name": "State",
                "detail": "dk=[3·1+5·2,3·2+5·3]=[13,21]."
              }
            ]
          },
          {
            "expression": "Pool overlap",
            "objects": [
              {
                "name": "State",
                "detail": "A repeated maximum receives two contributions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "activation-contracts",
    "number": "92",
    "path": 3,
    "subject": "ai",
    "topic": "AI-11",
    "title": "Choose the value, the slope and the deployment contract.",
    "subtitle": "Fifteen activation curves, exact conventions and output coupling.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-11 activation-contracts Choose the value, the slope and the deployment contract. Fifteen activation curves, exact conventions and output coupling.",
    "file": "activation_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble hs(double x){return x*std::clamp(x/6+.5,0.,1.);}\nint main(){double x=-2,h=1e-5,s=x/3+.5,fd=(hs(x+h)-hs(x-h))/(2*h);std::cout<<std::fixed<<std::setprecision(6)<<\"hard_sigmoid \"<<std::clamp(x/6+.5,0.,1.)<<\"\\nhard_swish \"<<hs(x)<<\"\\nslope \"<<s<<\" finite_difference \"<<fd<<\"\\nselu_at_minus1 \"<<1.0507009873554805*1.6732632423543772*std::expm1(-1.)<<\"\\nprelu_parameter_grad \"<<x<<'\\n';return std::abs(s-fd)<1e-9?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>An activation changes representational shape and gradient flow. Compare output range, derivative, saturation, learned parameters and supported backend operators. A cheap-looking formula is not a measured latency result. Inspect value and slope together.</p>",
    "understand": "<h3>Analogy: a shaped valve</h3><p>A valve changes how much signal passes at each input. The slope describes response to a tiny input change. This analogy breaks down for negative outputs, coupled softmax coordinates and learned activation parameters; it is not a physical flow model.</p><h3>Bounded families</h3><p>Sigmoid σ(x)=1/(1+e⁻ˣ) lies in (0,1), with derivative σ(1−σ); tanh lies in (−1,1), derivative 1−tanh². Both saturate. A sigmoid output is a probability only in a suitable task and calibrated model. Stable logits-based losses avoid explicitly computing a probability and then taking its log.</p><h3>Rectifiers and learned slopes</h3><p>ReLU=max(0,x), with slope 0 or 1 away from zero. LeakyReLU uses fixed negative slope a; PReLU learns a. With x=−2 and unit upstream derivative, da=−2. ELU uses a(expm1(x)) below zero and x otherwise. SELU scales ELU with approximately α=1.67326324 and λ=1.05070099. Its self-normalizing behavior depends on the architecture, input statistics and initialization; it is not a universal replacement for normalization. In the relevant initialization recipe use linear gain for variance 1/fan_in, and use compatible AlphaDropout if that recipe requires dropout.</p><h3>Smooth gates</h3><p>Exact GELU is xΦ(x); a common approximation is .5x[1+tanh(√(2/π)(x+.044715x³))]. Declare which version when checking parity. SiLU/Swish is xσ(x), derivative σ+xσ(1−σ). Mish is x·tanh(softplus(x)). Softplus is log(1+eˣ) in its mathematical form, with sigmoid slope; use stable numerical implementations. Smooth does not mean monotonic: negative slopes exist in some regions of SiLU, GELU and Mish.</p><h3>Hard approximations</h3><p>PyTorch hard sigmoid is clamp(x/6+.5,0,1). Hard swish is x·clamp(x/6+.5,0,1), so in −3&lt;x&lt;3 its slope is x/3+.5. At x=−2 its value is −1/3 and slope −1/6. Hardtanh clamps to [−1,1]. Kink derivatives are framework conventions, not unique mathematical derivatives. The explorer shows recorded autograd values at sampled points; finite-difference tests use smooth points.</p><h3>Softmax is coupled</h3><p>For pᵢ=exp(zᵢ)/Σexp(zⱼ), ∂pᵢ/∂zⱼ=pᵢ(δᵢⱼ−pⱼ). Changing one logit changes every probability. Subtract max(z) before exponentiating; use log-softmax directly for log probabilities. With logits [1000,−1000], a tiny probability underflows to zero, so log(softmax) can be −Inf while log-softmax remains finite. Neither softmax nor log-softmax is an elementwise hidden activation.</p><h3>Deployment and debugging</h3><p>ReLU/clip can map to simple max/min operations; sigmoid/tanh need nonlinear approximations; GELU exact may involve erf. Fusion, quantization, supported operator versions, layouts and memory movement determine actual speed. Inspect exported graphs and compare backend outputs at negative tails, near zero, saturation and kinks. Trainable PReLU adds parameters and broadcasting contracts. Choose with task accuracy and measured target latency, not a universal ranking.</p>",
    "deep": "<h3>Analogy: a shaped valve</h3><p>A valve changes how much signal passes at each input. The slope describes response to a tiny input change. This analogy breaks down for negative outputs, coupled softmax coordinates and learned activation parameters; it is not a physical flow model.</p><h3>Bounded families</h3><p>Sigmoid σ(x)=1/(1+e⁻ˣ) lies in (0,1), with derivative σ(1−σ); tanh lies in (−1,1), derivative 1−tanh². Both saturate. A sigmoid output is a probability only in a suitable task and calibrated model. Stable logits-based losses avoid explicitly computing a probability and then taking its log.</p><h3>Rectifiers and learned slopes</h3><p>ReLU=max(0,x), with slope 0 or 1 away from zero. LeakyReLU uses fixed negative slope a; PReLU learns a. With x=−2 and unit upstream derivative, da=−2. ELU uses a(expm1(x)) below zero and x otherwise. SELU scales ELU with approximately α=1.67326324 and λ=1.05070099. Its self-normalizing behavior depends on the architecture, input statistics and initialization; it is not a universal replacement for normalization. In the relevant initialization recipe use linear gain for variance 1/fan_in, and use compatible AlphaDropout if that recipe requires dropout.</p><h3>Smooth gates</h3><p>Exact GELU is xΦ(x); a common approximation is .5x[1+tanh(√(2/π)(x+.044715x³))]. Declare which version when checking parity. SiLU/Swish is xσ(x), derivative σ+xσ(1−σ). Mish is x·tanh(softplus(x)). Softplus is log(1+eˣ) in its mathematical form, with sigmoid slope; use stable numerical implementations. Smooth does not mean monotonic: negative slopes exist in some regions of SiLU, GELU and Mish.</p><h3>Hard approximations</h3><p>PyTorch hard sigmoid is clamp(x/6+.5,0,1). Hard swish is x·clamp(x/6+.5,0,1), so in −3&lt;x&lt;3 its slope is x/3+.5. At x=−2 its value is −1/3 and slope −1/6. Hardtanh clamps to [−1,1]. Kink derivatives are framework conventions, not unique mathematical derivatives. The explorer shows recorded autograd values at sampled points; finite-difference tests use smooth points.</p><h3>Softmax is coupled</h3><p>For pᵢ=exp(zᵢ)/Σexp(zⱼ), ∂pᵢ/∂zⱼ=pᵢ(δᵢⱼ−pⱼ). Changing one logit changes every probability. Subtract max(z) before exponentiating; use log-softmax directly for log probabilities. With logits [1000,−1000], a tiny probability underflows to zero, so log(softmax) can be −Inf while log-softmax remains finite. Neither softmax nor log-softmax is an elementwise hidden activation.</p><h3>Deployment and debugging</h3><p>ReLU/clip can map to simple max/min operations; sigmoid/tanh need nonlinear approximations; GELU exact may involve erf. Fusion, quantization, supported operator versions, layouts and memory movement determine actual speed. Inspect exported graphs and compare backend outputs at negative tails, near zero, saturation and kinks. Trainable PReLU adds parameters and broadcasting contracts. Choose with task accuracy and measured target latency, not a universal ranking.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU differentiation, loss and optimizer calculations. <a href=\"native/ai-mechanics/README.md\">Native lab instructions</a> · <a href=\"native/ai-mechanics/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Use the explorer at x=0 for SiLU, then x=−2 for hard swish. Predict each slope. What changes if PReLU slope goes from .2 to .1?</p><details><summary>Worked answer</summary><p>SiLU has slope .5 at zero. Hard swish has slope −1/6 at −2. PReLU at −2 changes output from −.4 to −.2 and input derivative from .2 to .1; the derivative with respect to its slope remains −2.</p></details>",
    "prerequisites": [
      "activations"
    ],
    "cards": [
      [
        "Why compare exact and approximate GELU?",
        "They are distinct numeric functions, so export/parity tolerances must state the chosen recipe."
      ],
      [
        "Is softmax elementwise?",
        "No; its denominator couples all logits along the selected axis."
      ],
      [
        "Use the explorer at x=0 for SiLU, then x=−2 for hard swish. Predict each slope. What changes if PReLU slope goes from .2 to .1?",
        "SiLU has slope .5 at zero. Hard swish has slope −1/6 at −2. PReLU at −2 changes output from −.4 to −.2 and input derivative from .2 to .1; the derivative with respect to its slope remains −2."
      ]
    ],
    "quiz": {
      "q": "Hard swish at x=−2 has which local slope?",
      "options": [
        "−1/6",
        "0",
        "1/6"
      ],
      "answer": 0,
      "why": "Inside its middle interval derivative is x/3+.5."
    },
    "sources": [
      [
        "Activation definitions",
        "https://docs.pytorch.org/docs/2.9/nn.html#non-linear-activations-weighted-sum-nonlinearity"
      ],
      [
        "Hardswish",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.Hardswish.html"
      ],
      [
        "SELU contract",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.SELU.html"
      ],
      [
        "Self-normalizing networks",
        "https://arxiv.org/abs/1706.02515"
      ]
    ],
    "scenarios": [
      {
        "id": "activation-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "activation_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble hs(double x){return x*std::clamp(x/6+.5,0.,1.);}\nint main(){double x=-2,h=1e-5,s=x/3+.5,fd=(hs(x+h)-hs(x-h))/(2*h);std::cout<<std::fixed<<std::setprecision(6)<<\"hard_sigmoid \"<<std::clamp(x/6+.5,0.,1.)<<\"\\nhard_swish \"<<hs(x)<<\"\\nslope \"<<s<<\" finite_difference \"<<fd<<\"\\nselu_at_minus1 \"<<1.0507009873554805*1.6732632423543772*std::expm1(-1.)<<\"\\nprelu_parameter_grad \"<<x<<'\\n';return std::abs(s-fd)<1e-9?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "hard_sigmoid 0.166667\nhard_swish -0.333333\nslope -0.166667 finite_difference -0.166667\nselu_at_minus1 -1.111331\nprelu_parameter_grad -2.000000\n",
        "steps": [
          {
            "label": "Gate",
            "detail": "At x=−2, hard sigmoid is 1/6."
          },
          {
            "label": "Multiply",
            "detail": "Hard swish is −2·1/6=−1/3."
          },
          {
            "label": "Differentiate",
            "detail": "Product rule gives 1/6−2/6=−1/6."
          },
          {
            "label": "Inspect",
            "detail": "Compare the native recorded curve; kinks have explicit conventions."
          }
        ],
        "frames": [
          {
            "expression": "Gate",
            "objects": [
              {
                "name": "State",
                "detail": "At x=−2, hard sigmoid is 1/6."
              }
            ]
          },
          {
            "expression": "Multiply",
            "objects": [
              {
                "name": "State",
                "detail": "Hard swish is −2·1/6=−1/3."
              }
            ]
          },
          {
            "expression": "Differentiate",
            "objects": [
              {
                "name": "State",
                "detail": "Product rule gives 1/6−2/6=−1/6."
              }
            ]
          },
          {
            "expression": "Inspect",
            "objects": [
              {
                "name": "State",
                "detail": "Compare the native recorded curve; kinks have explicit conventions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "loss-contract-audit",
    "number": "93",
    "path": 3,
    "subject": "ai",
    "topic": "AI-12",
    "title": "A loss includes its targets, reduction and edge policy.",
    "subtitle": "Weighted classification, focal, Dice, box and embedding objectives.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-12 loss-contract-audit A loss includes its targets, reduction and edge policy. Weighted classification, focal, Dice, box and embedding objectives.",
    "file": "loss_contract_audit.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double ce=(1*std::log(2.)+3*std::log(2.))/4,focal=.25*.25*std::log(2.),dice=1-(1.6+1e-6)/(2+1e-6);std::cout<<std::fixed<<std::setprecision(6)<<\"weighted_ce \"<<ce<<\" sample_mean \"<<2*std::log(2.)<<\"\\nfocal \"<<focal<<\"\\nsoft_dice \"<<dice<<\"\\ndisjoint_giou_loss \"<<4./3<<\"\\nangular_target_logit \"<<16*std::cos(.7)<<'\\n';return std::abs(ce-std::log(2.))<1e-12?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>State prediction type, target format, units, weights, denominator and invalid/empty handling. Passing logits to a probability loss or averaging over the wrong population changes the objective. Match the exact recipe before judging numerical parity.</p>",
    "understand": "<h3>Analogy: score plus grading rule</h3><p>A total score is incomplete without its marking scheme and denominator. Weighting missed pedestrians more strongly changes the objective; it does not manufacture missing training examples. The analogy explains aggregation, not a guarantee of safety or calibrated probabilities.</p><h3>Regression and scale</h3><p>MSE averages squared error; MAE averages absolute error and is nondifferentiable at zero. Huber with δ uses .5e² inside |e|≤δ and δ(|e|−.5δ) outside. SmoothL1 with β is Huberδ=β divided by β. At e=3,δ=β=2, Huber is 4 but SmoothL1 is 2. Targets in metres versus millimetres can change loss scale dramatically; normalize or justify multi-task weights.</p><h3>Classification contract</h3><p>BCEWithLogits consumes logits and targets in [0,1]; a stable expression is max(z,0)−zy+log(1+exp(−|z|)). CE for hard labels consumes class logits and integer class indices, internally combining log-softmax and NLL. Applying softmax first changes the objective. In PyTorch hard-label weighted CE mean, divide the weighted loss sum by the sum of selected class weights. For two zero-logit examples with targets [0,1] and weights [1,3], result is log2, not 2log2. Probability targets and label smoothing have their own specified reduction semantics; do not reuse a denominator by guesswork.</p><h3>Weights, smoothing and focal</h3><p>Positive weighting in binary logits loss weights the positive term, not both labels equally. Label smoothing mixes a hard class target with a declared prior, commonly uniform: target=(1−ε)one_hot+ε/C. Binary focal uses −α_t(1−p_t)^γ log(p_t), reducing easy-example contribution. For positive target, z=0,α=.25,γ=2, the loss is log2/16≈.043322. Its effect depends on sampling and class imbalance; it is not universally better.</p><h3>Dice and empty masks</h3><p>This lab uses soft Dice loss 1−(2Σpy+ε)/(Σp+Σy+ε), with probabilities p and binary target y. For p=[.8,.2],y=[1,0], it is about .2. Some recipes square denominator terms or average per class/image; name the recipe. An empty target and empty prediction gives zero under this epsilon convention. Class exclusion and all-empty batches require policy; otherwise the loss can reward predicting background while hiding rare-class failure.</p><h3>Box objectives</h3><p>Validate finite xyxy boxes with strictly positive width/height. IoU=intersection/union; loss=1−IoU. GIoU also penalizes unused area in the enclosing rectangle, giving a signal for disjoint boxes. DIoU adds center-distance²/enclosing-diagonal². CIoU additionally adds αv, where v=(4/π²)(atan(w_gt/h_gt)−atan(w/h))² and α=v/(1−IoU+v+ε). This lab differentiates α; implementations that detach it have different gradients. Disjoint unit boxes [0,0,1,1] and [2,0,3,1] have GIoU loss 4/3. Do not interpret it as a probability.</p><h3>Embedding objectives</h3><p>Here pairwise contrastive uses y=1 for similar pairs: y·d²+(1−y)max(0,m−d)². Other APIs reverse that label convention. Triplet uses max(0,d(a,p)−d(a,n)+m); squared versus Euclidean distances change units and gradients. With squared distances, a=(0,0),p=(1,0),n=(.5,0),m=.2 gives .95 and gradient on a=[−1,0]. Mining strategy matters: all inactive triplets produce no learning signal.</p><h3>Angular margins and deployment</h3><p>For ArcFace-style classification normalize features and class weights; target logit uses s·cos(θ+m), while non-target logits use s·cosθ. At θ=.4,m=.3,s=16 the target logit is about 12.237475. Declare boundary/monotonicity corrections in a full implementation. The training margin is not automatically applied to inference similarity thresholds. DMS recognition still needs independent identity splits and calibrated operating points.</p><h3>Guard the reduction</h3><p>An all-ignored hard-label CE mean can be NaN: detect zero valid count and skip/record that batch according to policy. Reject invalid boxes rather than masking a negative area into a plausible score. Check targets, class axis, valid counts, reduction and weights before investigating optimizer behavior. The native source verifies real framework values and smooth gradients; it is not a full detection evaluator.</p>",
    "deep": "<h3>Analogy: score plus grading rule</h3><p>A total score is incomplete without its marking scheme and denominator. Weighting missed pedestrians more strongly changes the objective; it does not manufacture missing training examples. The analogy explains aggregation, not a guarantee of safety or calibrated probabilities.</p><h3>Regression and scale</h3><p>MSE averages squared error; MAE averages absolute error and is nondifferentiable at zero. Huber with δ uses .5e² inside |e|≤δ and δ(|e|−.5δ) outside. SmoothL1 with β is Huberδ=β divided by β. At e=3,δ=β=2, Huber is 4 but SmoothL1 is 2. Targets in metres versus millimetres can change loss scale dramatically; normalize or justify multi-task weights.</p><h3>Classification contract</h3><p>BCEWithLogits consumes logits and targets in [0,1]; a stable expression is max(z,0)−zy+log(1+exp(−|z|)). CE for hard labels consumes class logits and integer class indices, internally combining log-softmax and NLL. Applying softmax first changes the objective. In PyTorch hard-label weighted CE mean, divide the weighted loss sum by the sum of selected class weights. For two zero-logit examples with targets [0,1] and weights [1,3], result is log2, not 2log2. Probability targets and label smoothing have their own specified reduction semantics; do not reuse a denominator by guesswork.</p><h3>Weights, smoothing and focal</h3><p>Positive weighting in binary logits loss weights the positive term, not both labels equally. Label smoothing mixes a hard class target with a declared prior, commonly uniform: target=(1−ε)one_hot+ε/C. Binary focal uses −α_t(1−p_t)^γ log(p_t), reducing easy-example contribution. For positive target, z=0,α=.25,γ=2, the loss is log2/16≈.043322. Its effect depends on sampling and class imbalance; it is not universally better.</p><h3>Dice and empty masks</h3><p>This lab uses soft Dice loss 1−(2Σpy+ε)/(Σp+Σy+ε), with probabilities p and binary target y. For p=[.8,.2],y=[1,0], it is about .2. Some recipes square denominator terms or average per class/image; name the recipe. An empty target and empty prediction gives zero under this epsilon convention. Class exclusion and all-empty batches require policy; otherwise the loss can reward predicting background while hiding rare-class failure.</p><h3>Box objectives</h3><p>Validate finite xyxy boxes with strictly positive width/height. IoU=intersection/union; loss=1−IoU. GIoU also penalizes unused area in the enclosing rectangle, giving a signal for disjoint boxes. DIoU adds center-distance²/enclosing-diagonal². CIoU additionally adds αv, where v=(4/π²)(atan(w_gt/h_gt)−atan(w/h))² and α=v/(1−IoU+v+ε). This lab differentiates α; implementations that detach it have different gradients. Disjoint unit boxes [0,0,1,1] and [2,0,3,1] have GIoU loss 4/3. Do not interpret it as a probability.</p><h3>Embedding objectives</h3><p>Here pairwise contrastive uses y=1 for similar pairs: y·d²+(1−y)max(0,m−d)². Other APIs reverse that label convention. Triplet uses max(0,d(a,p)−d(a,n)+m); squared versus Euclidean distances change units and gradients. With squared distances, a=(0,0),p=(1,0),n=(.5,0),m=.2 gives .95 and gradient on a=[−1,0]. Mining strategy matters: all inactive triplets produce no learning signal.</p><h3>Angular margins and deployment</h3><p>For ArcFace-style classification normalize features and class weights; target logit uses s·cos(θ+m), while non-target logits use s·cosθ. At θ=.4,m=.3,s=16 the target logit is about 12.237475. Declare boundary/monotonicity corrections in a full implementation. The training margin is not automatically applied to inference similarity thresholds. DMS recognition still needs independent identity splits and calibrated operating points.</p><h3>Guard the reduction</h3><p>An all-ignored hard-label CE mean can be NaN: detect zero valid count and skip/record that batch according to policy. Reject invalid boxes rather than masking a negative area into a plausible score. Check targets, class axis, valid counts, reduction and weights before investigating optimizer behavior. The native source verifies real framework values and smooth gradients; it is not a full detection evaluator.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU differentiation, loss and optimizer calculations. <a href=\"native/ai-mechanics/README.md\">Native lab instructions</a> · <a href=\"native/ai-mechanics/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Change class weights from [1,3] to [2,6] for the two zero-logit hard-label examples. Does weighted-mean CE double? What if every target is ignored?</p><details><summary>Worked answer</summary><p>No: numerator and selected-weight denominator both double, leaving log2. With all targets ignored, there is no valid mean; the checked PyTorch call returns NaN. The training loop should detect this and follow an explicit skip/report policy.</p></details>",
    "prerequisites": [
      "classification-loss"
    ],
    "cards": [
      [
        "Why can two Dice implementations disagree?",
        "Different smoothing, reduction, squared denominator, class exclusion or empty-mask policies."
      ],
      [
        "Triplet margin units?",
        "The units follow the chosen distance: squared distance differs from Euclidean distance."
      ],
      [
        "Change class weights from [1,3] to [2,6] for the two zero-logit hard-label examples. Does weighted-mean CE double? What if every target is ignored?",
        "No: numerator and selected-weight denominator both double, leaving log2. With all targets ignored, there is no valid mean; the checked PyTorch call returns NaN. The training loop should detect this and follow an explicit skip/report policy."
      ]
    ],
    "quiz": {
      "q": "Which denominator matches hard-label weighted CE mean here?",
      "options": [
        "Sum of selected target-class weights",
        "Number of classes",
        "Always the batch size"
      ],
      "answer": 0,
      "why": "Selected class weights normalize the weighted hard-label mean."
    },
    "sources": [
      [
        "CrossEntropyLoss",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.CrossEntropyLoss.html"
      ],
      [
        "Focal loss",
        "https://arxiv.org/abs/1708.02002"
      ],
      [
        "DIoU / CIoU",
        "https://arxiv.org/abs/1911.08287"
      ],
      [
        "ArcFace",
        "https://arxiv.org/abs/1801.07698"
      ]
    ],
    "scenarios": [
      {
        "id": "loss-contract-audit-trace",
        "title": "Follow the checked calculation",
        "file": "loss_contract_audit.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double ce=(1*std::log(2.)+3*std::log(2.))/4,focal=.25*.25*std::log(2.),dice=1-(1.6+1e-6)/(2+1e-6);std::cout<<std::fixed<<std::setprecision(6)<<\"weighted_ce \"<<ce<<\" sample_mean \"<<2*std::log(2.)<<\"\\nfocal \"<<focal<<\"\\nsoft_dice \"<<dice<<\"\\ndisjoint_giou_loss \"<<4./3<<\"\\nangular_target_logit \"<<16*std::cos(.7)<<'\\n';return std::abs(ce-std::log(2.))<1e-12?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "weighted_ce 0.693147 sample_mean 1.386294\nfocal 0.043322\nsoft_dice 0.200000\ndisjoint_giou_loss 1.333333\nangular_target_logit 12.237475\n",
        "steps": [
          {
            "label": "Define",
            "detail": "Two zero-logit, hard-label examples with weights [1,3]."
          },
          {
            "label": "Reduce",
            "detail": "Weighted sum=4log2; selected weights sum to 4."
          },
          {
            "label": "Compare",
            "detail": "A sample-count denominator would give 2log2."
          },
          {
            "label": "Guard",
            "detail": "All-ignored batches require an explicit policy; native checks observe NaN."
          }
        ],
        "frames": [
          {
            "expression": "Define",
            "objects": [
              {
                "name": "State",
                "detail": "Two zero-logit, hard-label examples with weights [1,3]."
              }
            ]
          },
          {
            "expression": "Reduce",
            "objects": [
              {
                "name": "State",
                "detail": "Weighted sum=4log2; selected weights sum to 4."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "A sample-count denominator would give 2log2."
              }
            ]
          },
          {
            "expression": "Guard",
            "objects": [
              {
                "name": "State",
                "detail": "All-ignored batches require an explicit policy; native checks observe NaN."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "optimizer-state-audit",
    "number": "94",
    "path": 3,
    "subject": "ai",
    "topic": "AI-13",
    "title": "The next update depends on what the optimizer remembers.",
    "subtitle": "Seven recurrences, Nesterov conventions, AdamW and L-BFGS closure behavior.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-13 optimizer-state-audit The next update depends on what the optimizer remembers. Seven recurrences, Nesterov conventions, AdamW and L-BFGS closure behavior.",
    "file": "optimizer_state_audit.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double mom=1,nes=1,adam=1,adamw=1,b=0,m=0,v=0;int t=0;for(double g:{.3,-.2,.4}){++t;b=.9*b+g;mom-=.1*b;nes-=.1*(g+.9*b);m=.9*m+.1*g;v=.999*v+.001*g*g;double u=.1*(m/(1-std::pow(.9,t)))/(std::sqrt(v/(1-std::pow(.999,t)))+1e-8);adam-=u;adamw=.99*adamw-u;std::cout<<std::fixed<<std::setprecision(6)<<\"step \"<<t<<\" momentum \"<<mom<<\" nesterov \"<<nes<<\" adam \"<<adam<<\" adamw \"<<adamw<<'\\n';}return std::isfinite(adamw)?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>Batch/stochastic/mini-batch describes the gradient estimator; SGD/Adam describes the update rule. Save weights and optimizer state to resume the same trajectory. Hyperparameters, epsilon placement, momentum initialization and weight-decay semantics are part of parity.</p>",
    "understand": "<h3>Analogy: steering with memory</h3><p>Momentum resembles steering based on both the current error and previous direction. Adaptive methods also keep a scale estimate for each coordinate. This analogy does not imply mechanical friction or guarantee convergence; optimizer behavior depends on the objective and gradient sequence.</p><h3>Separate sampling from updating</h3><p>Full-batch uses the full declared dataset per gradient; stochastic often means one sample; mini-batch uses a subset. Sampling with replacement, augmentation and gradient accumulation change the estimator. All three can feed SGD or an adaptive optimizer. The explorer deliberately supplies fixed gradients [.3,−.7], [−.2,.5], [.4,.1] to compare update rules, not accuracy or convergence on a trained model.</p><h3>SGD and momentum</h3><p>Plain SGD uses θ←θ−ηg. With zero dampening, momentum buffer b←μb+g, then θ←θ−ηb. PyTorch initializes its first buffer from the first gradient. With μ=.9,η=.1,θ₀=1,g₁=.3, buffer .3 gives θ₁=.97. The code has no weight decay for this comparison. Coupled L2 decay modifies g and therefore may enter buffers and adaptive moments.</p><h3>Nesterov convention</h3><p>PyTorch SGD with Nesterov, zero dampening uses b as above and update g+μb. First update here is .3+.9·.3=.57, so θ₁=.943. A textbook look-ahead formulation may use different variable/state conventions. Compare parameters and buffers step by step rather than declaring disagreement from a formula that uses differently defined momentum.</p><h3>Adagrad and RMSprop</h3><p>Adagrad accumulates s←s+g² and uses g/(√s+ε); frequent large coordinates receive smaller effective steps. RMSprop uses v←αv+(1−α)g², here α=.99, uncentered and without momentum. Its exponential average forgets old scale. This PyTorch comparison places epsilon outside the square root. Centered RMSprop and alternative placements are different recipes.</p><h3>Adam and bias correction</h3><p>m←β₁m+(1−β₁)g and v←β₂v+(1−β₂)g². Correct initialization bias using m̂=m/(1−β₁ᵗ),v̂=v/(1−β₂ᵗ), then θ←θ−ηm̂/(√v̂+ε). Here β₁=.9,β₂=.999,ε=1e−8. Step counter is state. Starting θ=1 and positive first gradient gives an approximately .1 step, but later sign/scale history matters. A fresh optimizer at restored weights generally takes a different second step.</p><h3>AdamW decouples shrinkage</h3><p>AdamW applies θ←(1−ηλ)θ separately from the moment-based gradient step. With η=.1,λ=.1 the shrink factor is .99. It is not equivalent to adding λθ to Adam gradients because that term would enter both moments. Parameter groups can use different rates/decays; norms and biases are often treated separately under an explicitly justified recipe, not a universal law.</p><h3>L-BFGS asks for the objective again</h3><p>L-BFGS stores a limited history to approximate curvature. Its closure must clear gradients, recompute the current objective and backpropagate; one optimizer.step may call it more than once. The native experiment solves a deterministic two-parameter quadratic and records closure calls. Changing batches/dropout inside a line search changes the objective being evaluated. History costs memory, and the PyTorch implementation has parameter-group/device restrictions; consult its versioned contract.</p><h3>Checkpoint and debug</h3><p>Store model parameters, optimizer buffers/moments/steps and group configuration; full training replay also needs scheduler, scaler, RNG and data position. The native fixture proves restored Adam state matches the uninterrupted second update and that weights-only restart diverges. Inspect finite gradients, update norm, learning rate and data scale before swapping optimizers. Actual accelerator fused/foreach implementations can differ numerically and require separate parity and timing checks.</p>",
    "deep": "<h3>Analogy: steering with memory</h3><p>Momentum resembles steering based on both the current error and previous direction. Adaptive methods also keep a scale estimate for each coordinate. This analogy does not imply mechanical friction or guarantee convergence; optimizer behavior depends on the objective and gradient sequence.</p><h3>Separate sampling from updating</h3><p>Full-batch uses the full declared dataset per gradient; stochastic often means one sample; mini-batch uses a subset. Sampling with replacement, augmentation and gradient accumulation change the estimator. All three can feed SGD or an adaptive optimizer. The explorer deliberately supplies fixed gradients [.3,−.7], [−.2,.5], [.4,.1] to compare update rules, not accuracy or convergence on a trained model.</p><h3>SGD and momentum</h3><p>Plain SGD uses θ←θ−ηg. With zero dampening, momentum buffer b←μb+g, then θ←θ−ηb. PyTorch initializes its first buffer from the first gradient. With μ=.9,η=.1,θ₀=1,g₁=.3, buffer .3 gives θ₁=.97. The code has no weight decay for this comparison. Coupled L2 decay modifies g and therefore may enter buffers and adaptive moments.</p><h3>Nesterov convention</h3><p>PyTorch SGD with Nesterov, zero dampening uses b as above and update g+μb. First update here is .3+.9·.3=.57, so θ₁=.943. A textbook look-ahead formulation may use different variable/state conventions. Compare parameters and buffers step by step rather than declaring disagreement from a formula that uses differently defined momentum.</p><h3>Adagrad and RMSprop</h3><p>Adagrad accumulates s←s+g² and uses g/(√s+ε); frequent large coordinates receive smaller effective steps. RMSprop uses v←αv+(1−α)g², here α=.99, uncentered and without momentum. Its exponential average forgets old scale. This PyTorch comparison places epsilon outside the square root. Centered RMSprop and alternative placements are different recipes.</p><h3>Adam and bias correction</h3><p>m←β₁m+(1−β₁)g and v←β₂v+(1−β₂)g². Correct initialization bias using m̂=m/(1−β₁ᵗ),v̂=v/(1−β₂ᵗ), then θ←θ−ηm̂/(√v̂+ε). Here β₁=.9,β₂=.999,ε=1e−8. Step counter is state. Starting θ=1 and positive first gradient gives an approximately .1 step, but later sign/scale history matters. A fresh optimizer at restored weights generally takes a different second step.</p><h3>AdamW decouples shrinkage</h3><p>AdamW applies θ←(1−ηλ)θ separately from the moment-based gradient step. With η=.1,λ=.1 the shrink factor is .99. It is not equivalent to adding λθ to Adam gradients because that term would enter both moments. Parameter groups can use different rates/decays; norms and biases are often treated separately under an explicitly justified recipe, not a universal law.</p><h3>L-BFGS asks for the objective again</h3><p>L-BFGS stores a limited history to approximate curvature. Its closure must clear gradients, recompute the current objective and backpropagate; one optimizer.step may call it more than once. The native experiment solves a deterministic two-parameter quadratic and records closure calls. Changing batches/dropout inside a line search changes the objective being evaluated. History costs memory, and the PyTorch implementation has parameter-group/device restrictions; consult its versioned contract.</p><h3>Checkpoint and debug</h3><p>Store model parameters, optimizer buffers/moments/steps and group configuration; full training replay also needs scheduler, scaler, RNG and data position. The native fixture proves restored Adam state matches the uninterrupted second update and that weights-only restart diverges. Inspect finite gradients, update norm, learning rate and data scale before swapping optimizers. Actual accelerator fused/foreach implementations can differ numerically and require separate parity and timing checks.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU differentiation, loss and optimizer calculations. <a href=\"native/ai-mechanics/README.md\">Native lab instructions</a> · <a href=\"native/ai-mechanics/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For first-coordinate gradient .3, predict the first plain SGD, momentum, Nesterov, Adam and AdamW results from θ=1. Then change g₂ and inspect the stored trajectories.</p><details><summary>Worked answer</summary><p>SGD and momentum give .97, Nesterov .943, Adam approximately .9, AdamW approximately .89. Later SGD ignores past gradients; momentum and adaptive methods use history. The explorer holds supplied gradients fixed, so it illustrates update arithmetic rather than a complete training trajectory.</p></details>",
    "prerequisites": [
      "optimizers"
    ],
    "cards": [
      [
        "What must resume Adam?",
        "At least parameters, first/second moments, step count and parameter-group settings; full training replay needs additional state."
      ],
      [
        "Why multiple L-BFGS closure calls?",
        "The optimizer may reevaluate the objective/gradient at candidate parameters."
      ],
      [
        "For first-coordinate gradient .3, predict the first plain SGD, momentum, Nesterov, Adam and AdamW results from θ=1. Then change g₂ and inspect the stored trajectories.",
        "SGD and momentum give .97, Nesterov .943, Adam approximately .9, AdamW approximately .89. Later SGD ignores past gradients; momentum and adaptive methods use history. The explorer holds supplied gradients fixed, so it illustrates update arithmetic rather than a complete training trajectory."
      ]
    ],
    "quiz": {
      "q": "Why is weights-only Adam restart different?",
      "options": [
        "It discards moments and step state",
        "Weights contain every state variable",
        "Adam never uses history"
      ],
      "answer": 0,
      "why": "The next update depends on accumulated moments and bias correction."
    },
    "sources": [
      [
        "SGD/Nesterov",
        "https://docs.pytorch.org/docs/2.9/generated/torch.optim.SGD.html"
      ],
      [
        "AdamW",
        "https://docs.pytorch.org/docs/2.9/generated/torch.optim.AdamW.html"
      ],
      [
        "L-BFGS",
        "https://docs.pytorch.org/docs/2.9/generated/torch.optim.LBFGS.html"
      ],
      [
        "Decoupled weight decay",
        "https://arxiv.org/abs/1711.05101"
      ]
    ],
    "scenarios": [
      {
        "id": "optimizer-state-audit-trace",
        "title": "Follow the checked calculation",
        "file": "optimizer_state_audit.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double mom=1,nes=1,adam=1,adamw=1,b=0,m=0,v=0;int t=0;for(double g:{.3,-.2,.4}){++t;b=.9*b+g;mom-=.1*b;nes-=.1*(g+.9*b);m=.9*m+.1*g;v=.999*v+.001*g*g;double u=.1*(m/(1-std::pow(.9,t)))/(std::sqrt(v/(1-std::pow(.999,t)))+1e-8);adam-=u;adamw=.99*adamw-u;std::cout<<std::fixed<<std::setprecision(6)<<\"step \"<<t<<\" momentum \"<<mom<<\" nesterov \"<<nes<<\" adam \"<<adam<<\" adamw \"<<adamw<<'\\n';}return std::isfinite(adamw)?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "step 1 momentum 0.970000 nesterov 0.943000 adam 0.900000 adamw 0.890000\nstep 2 momentum 0.963000 nesterov 0.956700 adam 0.885548 adamw 0.866648\nstep 3 momentum 0.916700 nesterov 0.875030 adam 0.830604 adamw 0.803037\n",
        "steps": [
          {
            "label": "First gradient",
            "detail": "Momentum buffer .3; Nesterov update .57."
          },
          {
            "label": "Adam moments",
            "detail": "m=.03,v=.00009; bias-correct to .3 and .09."
          },
          {
            "label": "Decoupled decay",
            "detail": "AdamW shrinks 1 to .99, then takes the adaptive step."
          },
          {
            "label": "Continue",
            "detail": "Second and third updates use state; weights alone do not preserve it."
          }
        ],
        "frames": [
          {
            "expression": "First gradient",
            "objects": [
              {
                "name": "State",
                "detail": "Momentum buffer .3; Nesterov update .57."
              }
            ]
          },
          {
            "expression": "Adam moments",
            "objects": [
              {
                "name": "State",
                "detail": "m=.03,v=.00009; bias-correct to .3 and .09."
              }
            ]
          },
          {
            "expression": "Decoupled decay",
            "objects": [
              {
                "name": "State",
                "detail": "AdamW shrinks 1 to .99, then takes the adaptive step."
              }
            ]
          },
          {
            "expression": "Continue",
            "objects": [
              {
                "name": "State",
                "detail": "Second and third updates use state; weights alone do not preserve it."
              }
            ]
          }
        ]
      }
    ]
  }
]);
const mechanicsActivationBase=window.STUDIO_DATA.lessons.find(l=>l.id==='activations');if(mechanicsActivationBase)for(const key of ['understand','deep'])mechanicsActivationBase[key]=mechanicsActivationBase[key].replace('Learned PReLU slopes, SELU and hard variants still need dedicated comparisons.','See the activation-contracts companion for learned PReLU, SELU, hard variants and checked PyTorch curves.');
