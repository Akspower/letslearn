window.STUDIO_DATA.lessons.push(...[
  {
    "id": "resize-contracts",
    "number": "99",
    "path": 3,
    "subject": "ai",
    "topic": "AI-20",
    "title": "The pixel grid is part of the model.",
    "subtitle": "Compare coordinate rules, filtering and learned upsampling.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-20 resize-contracts The pixel grid is part of the model. Compare coordinate rules, filtering and learned upsampling.",
    "file": "resize_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble at(int y,int x){double a[2][3]={{0,1,0},{1,0,1}};return a[y][x];}\nint main(){std::cout<<std::fixed<<std::setprecision(6);for(bool align:{false,true}){std::cout<<(align?\"corners\":\"half_pixel\")<<'\\n';for(int y=0;y<5;++y){for(int x=0;x<7;++x){double sy=align?y/4.:(y+.5)*2/5.-.5,sx=align?x/3.:(x+.5)*3/7.-.5;sy=std::clamp(sy,0.,1.);sx=std::clamp(sx,0.,2.);int y0=int(sy),x0=int(sx),y1=std::min(1,y0+1),x1=std::min(2,x0+1);double dy=sy-y0,dx=sx-x0;double v=(1-dy)*((1-dx)*at(y0,x0)+dx*at(y0,x1))+dy*((1-dx)*at(y1,x0)+dx*at(y1,x1));std::cout<<(x?\" \":\"\")<<v;}std::cout<<'\\n';}}}\n",
    "quick": "<h3>Recall in one minute</h3><p>Downsampling needs a bandwidth decision and a coordinate rule. Upsampling adds samples, not recovered evidence. Nearest, bilinear, bicubic and area are different operators. Transposed convolution learns a scatter-and-sum mapping; pixel shuffle rearranges values.</p>",
    "understand": "<h3>Analogy: redrawing a tiled map</h3><p>Choosing which original location a new square represents is separate from choosing how to combine neighboring values. Unlike ink on paper, a sampled camera signal can contain frequencies that the new grid cannot represent. Those patterns can masquerade as lower-frequency structures.</p><h3>Sampling and aliasing</h3><p>For an ideally band-limited continuous signal, sampling above twice its highest frequency prevents spectral overlap. Real finite images have boundaries, noise and imperfect filtering. Suppress frequencies above the new Nyquist limit before reducing sampling density. The native checkerboard fixture compares error relative to a gray .5 image with and without antialias filtering. This is a diagnostic, not a perceptual-quality benchmark. Cosines at .25 and .75 cycles per sample produce the same discrete samples in the checked example.</p><h3>Write the source-coordinate equation</h3><p>For output index j, input length I and output length O, half-pixel alignment uses u=(j+.5)I/O−.5. Corner alignment uses u=j(I−1)/(O−1) for O&gt;1. Boundary rules are separate; this lab clamps to the input edge and tests a singleton output. For 3→7 at j=1, half-pixel gives 1/7 while corner alignment gives 1/3. Equal output dimensions do not establish geometric parity.</p><h3>Four interpolation contracts</h3><p>The tested legacy nearest selects floor(jI/O); nearest-exact selects floor((j+.5)I/O), capped at the final index. Bilinear combines four neighbors using separable linear weights. Bicubic uses a wider neighborhood and may overshoot the input range. Area is checked against PyTorch adaptive averaging, including a noninteger ratio; other libraries may define general-ratio area filtering differently. Specify dtype, boundary and clipping conventions as well as the method name.</p><h3>Change code and inspect values</h3><p>The C++ program resizes [[0,1,0],[1,0,1]] to 5×7 with both bilinear coordinate rules and prints every output. A separate Python implementation compares four shapes against actual framework interpolation. Native checks also cover nearest indices, integer area averages, bicubic overshoot and antialias behavior. The visual explorer displays these actual recorded results. It does not execute the edited C++ source; use the compiler for that.</p><h3>Transposed convolution is not inversion</h3><p>Per axis, output length is (I−1)s−2p+d(k−1)+output_padding+1. The fixture scatters a 3×3 input of ones through a 3×3 kernel at stride 2, yielding 7×7 overlap counts containing 1,2,4. Uneven overlap explains one route to checkerboard artifacts. Learned weights can alter this pattern, but discarded scene information is not automatically restored. Output padding selects a shape convention rather than adding meaningful predicted scene content.</p><h3>Resize-convolution and pixel shuffle</h3><p>Resize-convolution fixes sampling first, then applies a learned filter. The all-ones fixture has a uniform interior after nearest enlargement and 3×3 filtering; boundaries differ. Pixel shuffle maps channel c·r²+i·r+j at (h,w) to channel c at (rh+i,rw+j). For r=2 four channels become four spatial positions. It learns nothing itself, although a preceding convolution can learn those values. The inverse restores the exact input and incompatible channel counts are rejected.</p><h3>Geometry and labels</h3><p>Interpolating integer class IDs can invent categories. Probability masks, depth, flow and keypoints need distinct value contracts; resizing flow also changes displacement units. Preserve crop origin, asymmetric padding, color order and normalization. Test a ramp, impulse, checkerboard and known box before real images. CPU parity does not establish GPU bitwise parity or task accuracy.</p><h3>Interview repair sequence</h3><p>State input/output axes, source-coordinate formula, filter, boundary rule, dtype and antialias setting. Compare an independent small example, then task-level metrics. If a deployed detector shifts boxes, inspect these contracts before retraining.</p>",
    "deep": "<h3>Analogy: redrawing a tiled map</h3><p>Choosing which original location a new square represents is separate from choosing how to combine neighboring values. Unlike ink on paper, a sampled camera signal can contain frequencies that the new grid cannot represent. Those patterns can masquerade as lower-frequency structures.</p><h3>Sampling and aliasing</h3><p>For an ideally band-limited continuous signal, sampling above twice its highest frequency prevents spectral overlap. Real finite images have boundaries, noise and imperfect filtering. Suppress frequencies above the new Nyquist limit before reducing sampling density. The native checkerboard fixture compares error relative to a gray .5 image with and without antialias filtering. This is a diagnostic, not a perceptual-quality benchmark. Cosines at .25 and .75 cycles per sample produce the same discrete samples in the checked example.</p><h3>Write the source-coordinate equation</h3><p>For output index j, input length I and output length O, half-pixel alignment uses u=(j+.5)I/O−.5. Corner alignment uses u=j(I−1)/(O−1) for O&gt;1. Boundary rules are separate; this lab clamps to the input edge and tests a singleton output. For 3→7 at j=1, half-pixel gives 1/7 while corner alignment gives 1/3. Equal output dimensions do not establish geometric parity.</p><h3>Four interpolation contracts</h3><p>The tested legacy nearest selects floor(jI/O); nearest-exact selects floor((j+.5)I/O), capped at the final index. Bilinear combines four neighbors using separable linear weights. Bicubic uses a wider neighborhood and may overshoot the input range. Area is checked against PyTorch adaptive averaging, including a noninteger ratio; other libraries may define general-ratio area filtering differently. Specify dtype, boundary and clipping conventions as well as the method name.</p><h3>Change code and inspect values</h3><p>The C++ program resizes [[0,1,0],[1,0,1]] to 5×7 with both bilinear coordinate rules and prints every output. A separate Python implementation compares four shapes against actual framework interpolation. Native checks also cover nearest indices, integer area averages, bicubic overshoot and antialias behavior. The visual explorer displays these actual recorded results. It does not execute the edited C++ source; use the compiler for that.</p><h3>Transposed convolution is not inversion</h3><p>Per axis, output length is (I−1)s−2p+d(k−1)+output_padding+1. The fixture scatters a 3×3 input of ones through a 3×3 kernel at stride 2, yielding 7×7 overlap counts containing 1,2,4. Uneven overlap explains one route to checkerboard artifacts. Learned weights can alter this pattern, but discarded scene information is not automatically restored. Output padding selects a shape convention rather than adding meaningful predicted scene content.</p><h3>Resize-convolution and pixel shuffle</h3><p>Resize-convolution fixes sampling first, then applies a learned filter. The all-ones fixture has a uniform interior after nearest enlargement and 3×3 filtering; boundaries differ. Pixel shuffle maps channel c·r²+i·r+j at (h,w) to channel c at (rh+i,rw+j). For r=2 four channels become four spatial positions. It learns nothing itself, although a preceding convolution can learn those values. The inverse restores the exact input and incompatible channel counts are rejected.</p><h3>Geometry and labels</h3><p>Interpolating integer class IDs can invent categories. Probability masks, depth, flow and keypoints need distinct value contracts; resizing flow also changes displacement units. Preserve crop origin, asymmetric padding, color order and normalization. Test a ramp, impulse, checkerboard and known box before real images. CPU parity does not establish GPU bitwise parity or task accuracy.</p><h3>Interview repair sequence</h3><p>State input/output axes, source-coordinate formula, filter, boundary rule, dtype and antialias setting. Compare an independent small example, then task-level metrics. If a deployed detector shifts boxes, inspect these contracts before retraining.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU resizing, blocks, complete multi-task graphs, feature fusion and detector arithmetic. <a href=\"native/ai-architecture/README.md\">Native lab instructions</a> · <a href=\"native/ai-architecture/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For [0,1,0] resized 3→7, predict output index 1 under half-pixel and corner alignment. Why avoid bilinear interpolation of integer class IDs?</p><details><summary>Worked answer</summary><p>The values are 1/7 and 1/3. Class IDs represent categories, so averaging them can create meaningless labels. The C++ first row exposes this numeric difference.</p></details>",
    "prerequisites": [
      "resampling"
    ],
    "cards": [
      [
        "Can a transposed convolution invert lost sampling?",
        "Not generally; it is a transposed linear mapping, not a guaranteed inverse."
      ],
      [
        "What does pixel shuffle learn?",
        "Nothing itself; it rearranges values produced by upstream computation."
      ],
      [
        "For [0,1,0] resized 3→7, predict output index 1 under half-pixel and corner alignment. Why avoid bilinear interpolation of integer class IDs?",
        "The values are 1/7 and 1/3. Class IDs represent categories, so averaging them can create meaningless labels. The C++ first row exposes this numeric difference."
      ]
    ],
    "quiz": {
      "q": "Same output shape, shifted detections: inspect what first?",
      "options": [
        "Coordinates, padding and sampling rules",
        "Only parameter count",
        "Only training epochs"
      ],
      "answer": 0,
      "why": "Shape equality does not guarantee geometric alignment."
    },
    "sources": [
      [
        "Interpolation",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.functional.interpolate.html"
      ],
      [
        "Transposed convolution",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.ConvTranspose2d.html"
      ],
      [
        "Pixel shuffle",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.PixelShuffle.html"
      ],
      [
        "Sub-pixel convolution",
        "https://arxiv.org/abs/1609.05158"
      ]
    ],
    "scenarios": [
      {
        "id": "resize-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "resize_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble at(int y,int x){double a[2][3]={{0,1,0},{1,0,1}};return a[y][x];}\nint main(){std::cout<<std::fixed<<std::setprecision(6);for(bool align:{false,true}){std::cout<<(align?\"corners\":\"half_pixel\")<<'\\n';for(int y=0;y<5;++y){for(int x=0;x<7;++x){double sy=align?y/4.:(y+.5)*2/5.-.5,sx=align?x/3.:(x+.5)*3/7.-.5;sy=std::clamp(sy,0.,1.);sx=std::clamp(sx,0.,2.);int y0=int(sy),x0=int(sx),y1=std::min(1,y0+1),x1=std::min(2,x0+1);double dy=sy-y0,dx=sx-x0;double v=(1-dy)*((1-dx)*at(y0,x0)+dx*at(y0,x1))+dy*((1-dx)*at(y1,x0)+dx*at(y1,x1));std::cout<<(x?\" \":\"\")<<v;}std::cout<<'\\n';}}}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "half_pixel\n0.000000 0.142857 0.571429 1.000000 0.571429 0.142857 0.000000\n0.100000 0.214286 0.557143 0.900000 0.557143 0.214286 0.100000\n0.500000 0.500000 0.500000 0.500000 0.500000 0.500000 0.500000\n0.900000 0.785714 0.442857 0.100000 0.442857 0.785714 0.900000\n1.000000 0.857143 0.428571 0.000000 0.428571 0.857143 1.000000\ncorners\n0.000000 0.333333 0.666667 1.000000 0.666667 0.333333 0.000000\n0.250000 0.416667 0.583333 0.750000 0.583333 0.416667 0.250000\n0.500000 0.500000 0.500000 0.500000 0.500000 0.500000 0.500000\n0.750000 0.583333 0.416667 0.250000 0.416667 0.583333 0.750000\n1.000000 0.666667 0.333333 0.000000 0.333333 0.666667 1.000000\n",
        "steps": [
          {
            "label": "Locate",
            "detail": "Compute the source coordinate."
          },
          {
            "label": "Clamp",
            "detail": "Apply the declared edge rule."
          },
          {
            "label": "Interpolate",
            "detail": "Weight four neighbors."
          },
          {
            "label": "Compare",
            "detail": "Same dimensions, different interior values."
          }
        ],
        "frames": [
          {
            "expression": "Locate",
            "objects": [
              {
                "name": "State",
                "detail": "Compute the source coordinate."
              }
            ]
          },
          {
            "expression": "Clamp",
            "objects": [
              {
                "name": "State",
                "detail": "Apply the declared edge rule."
              }
            ]
          },
          {
            "expression": "Interpolate",
            "objects": [
              {
                "name": "State",
                "detail": "Weight four neighbors."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "Same dimensions, different interior values."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "block-ablation",
    "number": "100",
    "path": 3,
    "subject": "ai",
    "topic": "AI-21",
    "title": "A shortcut changes information and derivatives.",
    "subtitle": "Residual, concatenative, SE, spatial, CSP and pooling blocks.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-21 block-ablation A shortcut changes information and derivatives. Residual, concatenative, SE, spatial, CSP and pooling blocks.",
    "file": "block_ablation.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,4>x{1,-2,3,-4},f{.5,1,-1,2};std::cout<<std::fixed<<std::setprecision(6)<<\"add\";for(int i=0;i<4;++i)std::cout<<' '<<x[i]+f[i];std::cout<<\"\\nconcat_channels 8\\nfixed_gate\";for(double v:x)std::cout<<' '<<.5*v;std::cout<<\"\\nresidual_derivative \"<<1.-1.<<\"\\nSPPF_windows 1 5 9 13\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Addition merges aligned channels; concatenation preserves separate channels. The residual derivative includes an identity term but can still cancel. Gates modulate features, not guaranteed explanations. Compare shapes, values, gradients and costs under an explicit recipe.</p>",
    "understand": "<h3>Analogy: merge or attach reports</h3><p>Addition combines matching entries into one report. Concatenation attaches both reports so a later operation can combine them. The analogy requires compatible entries; equal dimensions do not prove channel meaning or coordinate alignment.</p><h3>Residual arithmetic and its limit</h3><p>For y=x+F(x), the Jacobian is I+J_F. This can ease optimization when useful corrections are small, but F(x)=−x cancels the identity. A post-add activation may also gate gradients. A change of channels or resolution may require a projection on the shortcut. The native test verifies the identity contribution for its explicit addition, not a universal nonzero-gradient guarantee.</p><h3>Bottlenecks and concatenation</h3><p>The runnable block uses 1×1 convolution to reduce four channels to two, a 3×3 transformation, then 1×1 expansion to four. With identical input and weights, F(x), x+F(x) and concat(x,F(x)) have 4,4,8 channels. A narrower middle layer can reduce arithmetic, but projections, activations and concat copies still have costs. Feature reuse is not free memory traffic.</p><h3>Actual controlled ablation</h3><p>A [1,4,7,9] ramp and seed 23 produce output RMS and input-gradient RMS for a squared-output-mean probe. In this initialization the plain bottleneck has an inactive ReLU path and zero input gradient. The residual path retains its identity contribution. This is a real local derivative, not a missing result. It also is not a trained accuracy comparison: research ablations need fixed data, optimizer, budget, evaluation and multiple seeds.</p><h3>Channel and spatial attention</h3><p>SE averages H,W per channel, transforms that descriptor with a small MLP and sigmoid, then broadcasts channel gates. The spatial recipe concatenates channel mean and maximum, applies 3×3 convolution and sigmoid, and broadcasts location gates. These are declared teaching recipes. An input-dependent gate contributes its own derivative; treating it as a constant loses a path. A learned gate is not automatically calibrated importance or a causal explanation.</p><h3>Parallel and partial paths</h3><p>The Inception-style illustration concatenates a 1×1 branch and a 1×1→3×3 branch. The CSP-style block splits four channels into bypass and transformed halves, concatenates them, then mixes with 1×1 convolution. Actual families have multiple layouts and training recipes. The common ideas are path diversity, partial transformation and controlled mixing, not one universal implementation.</p><h3>Context from pooling</h3><p>Parallel max-pool windows 5,9,13 at stride 1 preserve spatial dimensions while expanding context. Three sequential 5×5 operations yield those effective windows under the checked padding convention. The native lab compares them exactly and concatenates input plus pooled maps to 16 channels. This SPPF-style context block differs from adaptive spatial-pyramid schemes that produce fixed-length outputs.</p><h3>Debug before optimizing</h3><p>Assert the full intended N,C,H,W at every merge: broadcasting can silently permit an unintended add. Test odd and singleton sizes. A zero gradient can reflect a dead activation, a freeze, an accidental detach or the correct derivative. Compare a known input and independent formula. MAC reductions alone do not prove lower target latency; kernel shapes, copies, fusion and backend support matter. No Jetson, Qualcomm or Renesas benchmark is claimed here.</p>",
    "deep": "<h3>Analogy: merge or attach reports</h3><p>Addition combines matching entries into one report. Concatenation attaches both reports so a later operation can combine them. The analogy requires compatible entries; equal dimensions do not prove channel meaning or coordinate alignment.</p><h3>Residual arithmetic and its limit</h3><p>For y=x+F(x), the Jacobian is I+J_F. This can ease optimization when useful corrections are small, but F(x)=−x cancels the identity. A post-add activation may also gate gradients. A change of channels or resolution may require a projection on the shortcut. The native test verifies the identity contribution for its explicit addition, not a universal nonzero-gradient guarantee.</p><h3>Bottlenecks and concatenation</h3><p>The runnable block uses 1×1 convolution to reduce four channels to two, a 3×3 transformation, then 1×1 expansion to four. With identical input and weights, F(x), x+F(x) and concat(x,F(x)) have 4,4,8 channels. A narrower middle layer can reduce arithmetic, but projections, activations and concat copies still have costs. Feature reuse is not free memory traffic.</p><h3>Actual controlled ablation</h3><p>A [1,4,7,9] ramp and seed 23 produce output RMS and input-gradient RMS for a squared-output-mean probe. In this initialization the plain bottleneck has an inactive ReLU path and zero input gradient. The residual path retains its identity contribution. This is a real local derivative, not a missing result. It also is not a trained accuracy comparison: research ablations need fixed data, optimizer, budget, evaluation and multiple seeds.</p><h3>Channel and spatial attention</h3><p>SE averages H,W per channel, transforms that descriptor with a small MLP and sigmoid, then broadcasts channel gates. The spatial recipe concatenates channel mean and maximum, applies 3×3 convolution and sigmoid, and broadcasts location gates. These are declared teaching recipes. An input-dependent gate contributes its own derivative; treating it as a constant loses a path. A learned gate is not automatically calibrated importance or a causal explanation.</p><h3>Parallel and partial paths</h3><p>The Inception-style illustration concatenates a 1×1 branch and a 1×1→3×3 branch. The CSP-style block splits four channels into bypass and transformed halves, concatenates them, then mixes with 1×1 convolution. Actual families have multiple layouts and training recipes. The common ideas are path diversity, partial transformation and controlled mixing, not one universal implementation.</p><h3>Context from pooling</h3><p>Parallel max-pool windows 5,9,13 at stride 1 preserve spatial dimensions while expanding context. Three sequential 5×5 operations yield those effective windows under the checked padding convention. The native lab compares them exactly and concatenates input plus pooled maps to 16 channels. This SPPF-style context block differs from adaptive spatial-pyramid schemes that produce fixed-length outputs.</p><h3>Debug before optimizing</h3><p>Assert the full intended N,C,H,W at every merge: broadcasting can silently permit an unintended add. Test odd and singleton sizes. A zero gradient can reflect a dead activation, a freeze, an accidental detach or the correct derivative. Compare a known input and independent formula. MAC reductions alone do not prove lower target latency; kernel shapes, copies, fusion and backend support matter. No Jetson, Qualcomm or Renesas benchmark is claimed here.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU resizing, blocks, complete multi-task graphs, feature fusion and detector arithmetic. <a href=\"native/ai-architecture/README.md\">Native lab instructions</a> · <a href=\"native/ai-architecture/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For F(x)=−x, find d(x+F(x))/dx. Predict add and concat output channels for two four-channel tensors. What changes if a .5 gate depends on x?</p><details><summary>Worked answer</summary><p>The derivative is zero. Add has four channels and concat eight. A fixed .5 gate halves values; an input-dependent gate adds its derivative contribution to the product rule.</p></details>",
    "prerequisites": [
      "residual-blocks"
    ],
    "cards": [
      [
        "Why inspect shortcut projections?",
        "Their shape and coordinate mapping must match the main path."
      ],
      [
        "Does the untrained ablation prove accuracy?",
        "No; it exposes local arithmetic and gradients under controlled inputs."
      ],
      [
        "For F(x)=−x, find d(x+F(x))/dx. Predict add and concat output channels for two four-channel tensors. What changes if a .5 gate depends on x?",
        "The derivative is zero. Add has four channels and concat eight. A fixed .5 gate halves values; an input-dependent gate adds its derivative contribution to the product rule."
      ]
    ],
    "quiz": {
      "q": "What does a residual addition guarantee?",
      "options": [
        "An identity term before later operations",
        "A nonzero final gradient",
        "A derivative equal to one"
      ],
      "answer": 0,
      "why": "The branch derivative may cancel the identity and later operations can gate it."
    },
    "sources": [
      [
        "Residual learning",
        "https://arxiv.org/abs/1512.03385"
      ],
      [
        "SE",
        "https://arxiv.org/abs/1709.01507"
      ],
      [
        "CSPNet",
        "https://arxiv.org/abs/1911.11929"
      ],
      [
        "Inception",
        "https://arxiv.org/abs/1409.4842"
      ]
    ],
    "scenarios": [
      {
        "id": "block-ablation-trace",
        "title": "Follow the checked calculation",
        "file": "block_ablation.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::array<double,4>x{1,-2,3,-4},f{.5,1,-1,2};std::cout<<std::fixed<<std::setprecision(6)<<\"add\";for(int i=0;i<4;++i)std::cout<<' '<<x[i]+f[i];std::cout<<\"\\nconcat_channels 8\\nfixed_gate\";for(double v:x)std::cout<<' '<<.5*v;std::cout<<\"\\nresidual_derivative \"<<1.-1.<<\"\\nSPPF_windows 1 5 9 13\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "add 1.500000 -1.000000 2.000000 -2.000000\nconcat_channels 8\nfixed_gate 0.500000 -1.000000 1.500000 -2.000000\nresidual_derivative 0.000000\nSPPF_windows 1 5 9 13\n",
        "steps": [
          {
            "label": "Add",
            "detail": "Merge aligned channels."
          },
          {
            "label": "Concatenate",
            "detail": "Retain separate channels."
          },
          {
            "label": "Gate",
            "detail": "Scale values with a fixed gate."
          },
          {
            "label": "Differentiate",
            "detail": "A −1 branch derivative cancels identity."
          }
        ],
        "frames": [
          {
            "expression": "Add",
            "objects": [
              {
                "name": "State",
                "detail": "Merge aligned channels."
              }
            ]
          },
          {
            "expression": "Concatenate",
            "objects": [
              {
                "name": "State",
                "detail": "Retain separate channels."
              }
            ]
          },
          {
            "expression": "Gate",
            "objects": [
              {
                "name": "State",
                "detail": "Scale values with a fixed gate."
              }
            ]
          },
          {
            "expression": "Differentiate",
            "objects": [
              {
                "name": "State",
                "detail": "A −1 branch derivative cancels identity."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "tiny-perception-graph",
    "number": "101",
    "path": 3,
    "subject": "ai",
    "topic": "AI-22",
    "title": "Follow one image through every interface.",
    "subtitle": "A complete tiny backbone, neck and two-task graph.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-22 tiny-perception-graph Follow one image through every interface. A complete tiny backbone, neck and two-task graph.",
    "file": "tiny_perception_graph.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){int h=31,w=39,channels[3]={4,8,16},cin=3,params=0,cells=0,elements=0;for(int i=0;i<3;++i){params+=channels[i]*(cin*9+1);cin=channels[i];h=(h+1)/2;w=(w+1)/2;cells+=h*w;elements+=channels[i]*h*w;std::cout<<\"stage \"<<i+1<<\" C \"<<channels[i]<<\" H \"<<h<<\" W \"<<w<<'\\n';params+=4*(channels[i]+1);}params+=3*5+4*5+2*5;std::cout<<\"parameters \"<<params<<\"\\nlocations \"<<cells<<\" class_values \"<<3*cells<<\" distance_values \"<<4*cells<<\"\\ntap_float64_bytes \"<<8*elements<<'\\n';return params==1745&&cells==420?0:1;}\n",
    "quick": "<h3>Recall in one minute</h3><p>A backbone creates representations, a neck combines scales and heads specify outputs. Declare shape, layout, coordinates and semantics at each interface. Peak memory follows overlapping lifetimes; parameter count and activation bytes measure different things.</p>",
    "understand": "<h3>Analogy: a survey team</h3><p>Local maps preserve detail while wider maps summarize context; specialists use shared maps to answer different questions. Coarse maps are not inherently intelligent. Learned weights and supervision determine representation quality. Backbone, neck and head name roles, not guarantees.</p><h3>The full executable graph</h3><p>TinyPerception uses three 3×3 stride-2 padding-1 convolutions, 3→4→8→16 channels, with ReLU. The first serves as a stem, followed by later stages. Each tap is projected to four channels through a 1×1 lateral layer. Coarse features are resized to each exact lateral size and added top-down. This teaching FPN-style neck omits paper-specific smoothing and is not a pretrained detector.</p><h3>Trace odd dimensions</h3><p>Input [1,3,31,39] becomes [1,4,16,20], [1,8,8,10], [1,16,4,5]. The general convolution formula floor((I+2p−d(k−1)−1)/s+1) reduces to ceil(I/2) here. Nominal sampling strides are 2,4,8, but input-size/feature-size ratios need not be integers. Store sampling origin and padding with the stride; a shape ratio alone is not the geometry.</p><h3>Separate task meanings</h3><p>A shared 1×1 class head emits three logits per location at each neck level; a separate shared box layer emits four softplus-positive distances. A two-channel segmentation layer runs on the fine map and is bilinearly resized to the input H,W. Distances need a point origin and stride before decoding. Segmentation logits need proper targets and loss. Random-weight tensors are computations, not useful detections.</p><h3>Multi-task gradient checks</h3><p>The native probe sums squared-output means and checks that gradients reach all backbone stages for even, odd and singleton inputs. This probe is not the real task loss. Detection and segmentation need valid-target masks, appropriate classification/regression objectives and separate metrics. A weighted total loss can hide deterioration of one task; inspect shared gradient scales and conflicts under a controlled validation policy.</p><h3>Parameters versus activations</h3><p>A bias-enabled ungrouped convolution has C_out·(C_in·k²+1) parameters. The complete declared graph has 1,745, including lateral and shared prediction layers. The three odd-input taps contain 1,280+640+320=2,240 elements: 17,920 bytes in float64 or 8,960 in float32. Those tap bytes are neither whole-network activation storage nor peak process memory.</p><h3>Lifetimes, not just a sum</h3><p>The recorded timeline allocates each modeled output before releasing its inputs after their final consumer. Returned predictions remain live. It assumes fresh float64 outputs and materializes P3 as a copy; real PyTorch P3 can alias L3. The model excludes allocator caching, convolution workspaces, in-place reuse and autograd state. Use it to reason about scheduling, not to claim measured device-memory usage.</p><h3>Interface-first debugging</h3><p>Assert full shapes, then compare units, layouts, values and gradients. Resize segmentation to the original dimensions rather than multiplying by a guessed factor. Try [31,39], [17,21] and [1,1], not only square multiples of 32. A graph can be shape-correct but use the wrong color order, distance units or target convention. These belong in input and head contracts.</p><h3>Connect to deployment</h3><p>Freeze preprocessing and evaluation mode before export. Compare intermediate taps as well as final outputs; unsupported operators may split the graph and introduce copies. Actual target latency, memory plans and task quality require separate experiments. The tiny model is a reproducible basis for future export work, not ADAS validation.</p>",
    "deep": "<h3>Analogy: a survey team</h3><p>Local maps preserve detail while wider maps summarize context; specialists use shared maps to answer different questions. Coarse maps are not inherently intelligent. Learned weights and supervision determine representation quality. Backbone, neck and head name roles, not guarantees.</p><h3>The full executable graph</h3><p>TinyPerception uses three 3×3 stride-2 padding-1 convolutions, 3→4→8→16 channels, with ReLU. The first serves as a stem, followed by later stages. Each tap is projected to four channels through a 1×1 lateral layer. Coarse features are resized to each exact lateral size and added top-down. This teaching FPN-style neck omits paper-specific smoothing and is not a pretrained detector.</p><h3>Trace odd dimensions</h3><p>Input [1,3,31,39] becomes [1,4,16,20], [1,8,8,10], [1,16,4,5]. The general convolution formula floor((I+2p−d(k−1)−1)/s+1) reduces to ceil(I/2) here. Nominal sampling strides are 2,4,8, but input-size/feature-size ratios need not be integers. Store sampling origin and padding with the stride; a shape ratio alone is not the geometry.</p><h3>Separate task meanings</h3><p>A shared 1×1 class head emits three logits per location at each neck level; a separate shared box layer emits four softplus-positive distances. A two-channel segmentation layer runs on the fine map and is bilinearly resized to the input H,W. Distances need a point origin and stride before decoding. Segmentation logits need proper targets and loss. Random-weight tensors are computations, not useful detections.</p><h3>Multi-task gradient checks</h3><p>The native probe sums squared-output means and checks that gradients reach all backbone stages for even, odd and singleton inputs. This probe is not the real task loss. Detection and segmentation need valid-target masks, appropriate classification/regression objectives and separate metrics. A weighted total loss can hide deterioration of one task; inspect shared gradient scales and conflicts under a controlled validation policy.</p><h3>Parameters versus activations</h3><p>A bias-enabled ungrouped convolution has C_out·(C_in·k²+1) parameters. The complete declared graph has 1,745, including lateral and shared prediction layers. The three odd-input taps contain 1,280+640+320=2,240 elements: 17,920 bytes in float64 or 8,960 in float32. Those tap bytes are neither whole-network activation storage nor peak process memory.</p><h3>Lifetimes, not just a sum</h3><p>The recorded timeline allocates each modeled output before releasing its inputs after their final consumer. Returned predictions remain live. It assumes fresh float64 outputs and materializes P3 as a copy; real PyTorch P3 can alias L3. The model excludes allocator caching, convolution workspaces, in-place reuse and autograd state. Use it to reason about scheduling, not to claim measured device-memory usage.</p><h3>Interface-first debugging</h3><p>Assert full shapes, then compare units, layouts, values and gradients. Resize segmentation to the original dimensions rather than multiplying by a guessed factor. Try [31,39], [17,21] and [1,1], not only square multiples of 32. A graph can be shape-correct but use the wrong color order, distance units or target convention. These belong in input and head contracts.</p><h3>Connect to deployment</h3><p>Freeze preprocessing and evaluation mode before export. Compare intermediate taps as well as final outputs; unsupported operators may split the graph and introduce copies. Actual target latency, memory plans and task quality require separate experiments. The tiny model is a reproducible basis for future export work, not ADAS validation.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU resizing, blocks, complete multi-task graphs, feature fusion and detector arithmetic. <a href=\"native/ai-architecture/README.md\">Native lab instructions</a> · <a href=\"native/ai-architecture/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Change 31×39 input to 32×40. Do the three stage shapes change? How many class and distance values exist over the odd-input pyramid?</p><details><summary>Worked answer</summary><p>Both map to 16×20, 8×10, 4×5. There are 420 locations, hence 1,260 class logits and 1,680 distances. The full-resolution segmentation dimensions do change.</p></details>",
    "prerequisites": [
      "network-anatomy"
    ],
    "cards": [
      [
        "Can shape ratio replace nominal stride?",
        "No; odd input sizes and padding require the actual sampling transform."
      ],
      [
        "Why not sum all activations to estimate peak?",
        "Some lifetimes do not overlap; retained outputs and shared consumers determine live storage."
      ],
      [
        "Change 31×39 input to 32×40. Do the three stage shapes change? How many class and distance values exist over the odd-input pyramid?",
        "Both map to 16×20, 8×10, 4×5. There are 420 locations, hence 1,260 class logits and 1,680 distances. The full-resolution segmentation dimensions do change."
      ]
    ],
    "quiz": {
      "q": "What belongs in a feature interface?",
      "options": [
        "Shape, layout, coordinates and semantics",
        "Only a layer nickname",
        "Only total bytes"
      ],
      "answer": 0,
      "why": "Equal dimensions can hide different units, origins or meaning."
    },
    "sources": [
      [
        "Convolution",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.Conv2d.html"
      ],
      [
        "FPN",
        "https://arxiv.org/abs/1612.03144"
      ],
      [
        "Interpolation",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.functional.interpolate.html"
      ],
      [
        "Autograd",
        "https://docs.pytorch.org/docs/2.9/notes/autograd.html"
      ]
    ],
    "scenarios": [
      {
        "id": "tiny-perception-graph-trace",
        "title": "Follow the checked calculation",
        "file": "tiny_perception_graph.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){int h=31,w=39,channels[3]={4,8,16},cin=3,params=0,cells=0,elements=0;for(int i=0;i<3;++i){params+=channels[i]*(cin*9+1);cin=channels[i];h=(h+1)/2;w=(w+1)/2;cells+=h*w;elements+=channels[i]*h*w;std::cout<<\"stage \"<<i+1<<\" C \"<<channels[i]<<\" H \"<<h<<\" W \"<<w<<'\\n';params+=4*(channels[i]+1);}params+=3*5+4*5+2*5;std::cout<<\"parameters \"<<params<<\"\\nlocations \"<<cells<<\" class_values \"<<3*cells<<\" distance_values \"<<4*cells<<\"\\ntap_float64_bytes \"<<8*elements<<'\\n';return params==1745&&cells==420?0:1;}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "stage 1 C 4 H 16 W 20\nstage 2 C 8 H 8 W 10\nstage 3 C 16 H 4 W 5\nparameters 1745\nlocations 420 class_values 1260 distance_values 1680\ntap_float64_bytes 17920\n",
        "steps": [
          {
            "label": "Stages",
            "detail": "Ceil-divide spatial dimensions."
          },
          {
            "label": "Neck",
            "detail": "Project channels and match exact sizes."
          },
          {
            "label": "Heads",
            "detail": "Three class and four distance values per location."
          },
          {
            "label": "Budget",
            "detail": "Separate tap storage from modeled peak and actual memory."
          }
        ],
        "frames": [
          {
            "expression": "Stages",
            "objects": [
              {
                "name": "State",
                "detail": "Ceil-divide spatial dimensions."
              }
            ]
          },
          {
            "expression": "Neck",
            "objects": [
              {
                "name": "State",
                "detail": "Project channels and match exact sizes."
              }
            ]
          },
          {
            "expression": "Heads",
            "objects": [
              {
                "name": "State",
                "detail": "Three class and four distance values per location."
              }
            ]
          },
          {
            "expression": "Budget",
            "objects": [
              {
                "name": "State",
                "detail": "Separate tap storage from modeled peak and actual memory."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pyramid-paths",
    "number": "102",
    "path": 3,
    "subject": "ai",
    "topic": "AI-23",
    "title": "Fusion needs direction, shape and coordinates.",
    "subtitle": "Actual 2D top-down, bottom-up and weighted feature paths.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-23 pyramid-paths Fusion needs direction, shape and coordinates. Actual 2D top-down, bottom-up and weighted feature paths.",
    "file": "pyramid_paths.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble fuse(double x,double y,double a,double b){a=std::max(0.,a);b=std::max(0.,b);return (a*x+b*y)/(a+b+1e-4);}\nint main(){std::cout<<std::fixed<<std::setprecision(6)<<\"weighted \"<<fuse(1,3,1,2)<<\"\\ninactive \"<<fuse(1,3,-1,0)<<\"\\ndouble_size 10 12\\ntarget_size 9 11\\nadd_channels 4 concat_channels 8\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>FPN sends coarse features toward finer maps. PAN-style paths send fused detail upward. BiFPN-style nodes weight aligned inputs. Match dimensions, channels and coordinates before merging. A neck name does not define a whole detector.</p>",
    "understand": "<h3>Analogy: maps at several scales</h3><p>A wide-area map adds context to a street map, and the street map supplies local detail to a wider summary. Resizing the pages does not make their roads align. Likewise, tensor shapes and coordinate conventions both matter. Fine detail/coarse semantics is a useful intuition, not a guarantee about learned channels.</p><h3>Image versus feature pyramids</h3><p>An image pyramid resizes the input and repeats processing. A feature pyramid reuses stages from one backbone. They can be combined but have different compute and coordinate bookkeeping. Many channels cannot restore a small object already lost during sampling. Choose input resolution and evaluation slices from the actual object-size distribution.</p><h3>Top-down construction</h3><p>The native maps have four channels and sizes 9×11, 5×6, 3×3. Set P3=C3, P2=C2+up(P3→5×6), P1=C1+up(P2→9×11). C1/C2/C3 are local lab names, not standard ResNet stage names. Inputs are already channel-projected. Original FPN also applies output smoothing convolutions; this fixture isolates the fusion arithmetic.</p><h3>Bottom-up augmentation</h3><p>The PAN-style path sets N1=P1, N2=P2+down(N1), N3=P3+down(N2). Here down means 3×3 stride-2 average pooling, padding 1, excluding padding from averages. This explicit teaching rule is not every detector’s learned downsampling convolution. PANet also introduced proposal-pooling and mask components; a bottom-up neck does not reproduce the complete paper.</p><h3>Weighted bidirectional fusion</h3><p>The tested rule is ΣReLU(w_i)x_i/(ε+ΣReLU(w_i)), ε=1e−4. Top-down weights are [1,2]; the middle bottom-up node combines original, top-down and fine-path input using [1,2,1]; the coarse node uses [1,1]. Nonnegative weights avoid a negative denominator. If every weight is inactive, the output is zero rather than NaN. Epsilon slightly attenuates even identical constant inputs.</p><h3>Numeric and visual checks</h3><p>Inputs 1 and 3 with weights 1 and 2 produce 7/3.0001≈2.333256. The C++ exercise exposes this rule and inactive weights. The explorer shows real 2D results at each level for input/FPN/PAN/BiFPN-style recipes. These are untrained fusion mechanics, not a complete EfficientDet reproduction or evidence of accuracy improvement.</p><h3>Addition versus concatenation</h3><p>Addition keeps four channels and requires compatible entries. Concatenation would retain eight channels for two inputs before a later mixer. Broadcasting can make the wrong add legal, so demand the intended full shape; the native fusion helper rejects channel mismatch. More incoming edges can extend memory lifetimes even if output width stays constant.</p><h3>The odd-size trap</h3><p>Doubling 5×6 gives 10×12, incompatible with 9×11. Resize to the exact lateral size. Then check coordinates: bilinear corner and half-pixel alignment yield different values with the same dimensions. A ramp detects this; an impulse checks origin. Follow padding, stride and resize conventions through each path before merging.</p><h3>Scale assignment and evaluation</h3><p>Object-to-level assignment depends on matching policy, stride, receptive field and training. Small/fine and large/coarse are starting intuitions, not universal thresholds. Compare per-size recall, failure slices, memory and measured target latency after changes. The lab verifies numeric and shape contracts, not trained gains or accelerator performance.</p>",
    "deep": "<h3>Analogy: maps at several scales</h3><p>A wide-area map adds context to a street map, and the street map supplies local detail to a wider summary. Resizing the pages does not make their roads align. Likewise, tensor shapes and coordinate conventions both matter. Fine detail/coarse semantics is a useful intuition, not a guarantee about learned channels.</p><h3>Image versus feature pyramids</h3><p>An image pyramid resizes the input and repeats processing. A feature pyramid reuses stages from one backbone. They can be combined but have different compute and coordinate bookkeeping. Many channels cannot restore a small object already lost during sampling. Choose input resolution and evaluation slices from the actual object-size distribution.</p><h3>Top-down construction</h3><p>The native maps have four channels and sizes 9×11, 5×6, 3×3. Set P3=C3, P2=C2+up(P3→5×6), P1=C1+up(P2→9×11). C1/C2/C3 are local lab names, not standard ResNet stage names. Inputs are already channel-projected. Original FPN also applies output smoothing convolutions; this fixture isolates the fusion arithmetic.</p><h3>Bottom-up augmentation</h3><p>The PAN-style path sets N1=P1, N2=P2+down(N1), N3=P3+down(N2). Here down means 3×3 stride-2 average pooling, padding 1, excluding padding from averages. This explicit teaching rule is not every detector’s learned downsampling convolution. PANet also introduced proposal-pooling and mask components; a bottom-up neck does not reproduce the complete paper.</p><h3>Weighted bidirectional fusion</h3><p>The tested rule is ΣReLU(w_i)x_i/(ε+ΣReLU(w_i)), ε=1e−4. Top-down weights are [1,2]; the middle bottom-up node combines original, top-down and fine-path input using [1,2,1]; the coarse node uses [1,1]. Nonnegative weights avoid a negative denominator. If every weight is inactive, the output is zero rather than NaN. Epsilon slightly attenuates even identical constant inputs.</p><h3>Numeric and visual checks</h3><p>Inputs 1 and 3 with weights 1 and 2 produce 7/3.0001≈2.333256. The C++ exercise exposes this rule and inactive weights. The explorer shows real 2D results at each level for input/FPN/PAN/BiFPN-style recipes. These are untrained fusion mechanics, not a complete EfficientDet reproduction or evidence of accuracy improvement.</p><h3>Addition versus concatenation</h3><p>Addition keeps four channels and requires compatible entries. Concatenation would retain eight channels for two inputs before a later mixer. Broadcasting can make the wrong add legal, so demand the intended full shape; the native fusion helper rejects channel mismatch. More incoming edges can extend memory lifetimes even if output width stays constant.</p><h3>The odd-size trap</h3><p>Doubling 5×6 gives 10×12, incompatible with 9×11. Resize to the exact lateral size. Then check coordinates: bilinear corner and half-pixel alignment yield different values with the same dimensions. A ramp detects this; an impulse checks origin. Follow padding, stride and resize conventions through each path before merging.</p><h3>Scale assignment and evaluation</h3><p>Object-to-level assignment depends on matching policy, stride, receptive field and training. Small/fine and large/coarse are starting intuitions, not universal thresholds. Compare per-size recall, failure slices, memory and measured target latency after changes. The lab verifies numeric and shape contracts, not trained gains or accelerator performance.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU resizing, blocks, complete multi-task graphs, feature fusion and detector arithmetic. <a href=\"native/ai-architecture/README.md\">Native lab instructions</a> · <a href=\"native/ai-architecture/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Both fusion weights are negative. What output results? What breaks when a 5×6 map is doubled for a 9×11 lateral map?</p><details><summary>Worked answer</summary><p>ReLU sets both weights to zero; epsilon keeps division finite, so the output is zero. Doubling gives 10×12. Resize to 9×11, then separately verify coordinate alignment.</p></details>",
    "prerequisites": [
      "feature-pyramids"
    ],
    "cards": [
      [
        "Does weighted fusion exactly preserve constants?",
        "Not with a positive epsilon in the denominator; there is slight attenuation."
      ],
      [
        "Is a PAN neck the whole PANet paper?",
        "No; the paper includes other proposal and mask mechanisms."
      ],
      [
        "Both fusion weights are negative. What output results? What breaks when a 5×6 map is doubled for a 9×11 lateral map?",
        "ReLU sets both weights to zero; epsilon keeps division finite, so the output is zero. Doubling gives 10×12. Resize to 9×11, then separately verify coordinate alignment."
      ]
    ],
    "quiz": {
      "q": "What is required for valid fusion?",
      "options": [
        "Compatible shapes, coordinates and semantics",
        "Only equal element count",
        "Only identical tensor names"
      ],
      "answer": 0,
      "why": "An equal-size feature may still be shifted or encode a different channel arrangement."
    },
    "sources": [
      [
        "FPN",
        "https://arxiv.org/abs/1612.03144"
      ],
      [
        "PANet",
        "https://arxiv.org/abs/1803.01534"
      ],
      [
        "EfficientDet",
        "https://arxiv.org/abs/1911.09070"
      ],
      [
        "Interpolation",
        "https://docs.pytorch.org/docs/2.9/generated/torch.nn.functional.interpolate.html"
      ]
    ],
    "scenarios": [
      {
        "id": "pyramid-paths-trace",
        "title": "Follow the checked calculation",
        "file": "pyramid_paths.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble fuse(double x,double y,double a,double b){a=std::max(0.,a);b=std::max(0.,b);return (a*x+b*y)/(a+b+1e-4);}\nint main(){std::cout<<std::fixed<<std::setprecision(6)<<\"weighted \"<<fuse(1,3,1,2)<<\"\\ninactive \"<<fuse(1,3,-1,0)<<\"\\ndouble_size 10 12\\ntarget_size 9 11\\nadd_channels 4 concat_channels 8\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "weighted 2.333256\ninactive 0.000000\ndouble_size 10 12\ntarget_size 9 11\nadd_channels 4 concat_channels 8\n",
        "steps": [
          {
            "label": "Rectify",
            "detail": "Clip negative weights."
          },
          {
            "label": "Normalize",
            "detail": "Include epsilon in the denominator."
          },
          {
            "label": "Resize",
            "detail": "Target the lateral dimensions."
          },
          {
            "label": "Align",
            "detail": "Shape equality alone is insufficient."
          }
        ],
        "frames": [
          {
            "expression": "Rectify",
            "objects": [
              {
                "name": "State",
                "detail": "Clip negative weights."
              }
            ]
          },
          {
            "expression": "Normalize",
            "objects": [
              {
                "name": "State",
                "detail": "Include epsilon in the denominator."
              }
            ]
          },
          {
            "expression": "Resize",
            "objects": [
              {
                "name": "State",
                "detail": "Target the lateral dimensions."
              }
            ]
          },
          {
            "expression": "Align",
            "objects": [
              {
                "name": "State",
                "detail": "Shape equality alone is insufficient."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "detector-contracts",
    "number": "103",
    "path": 3,
    "subject": "ai",
    "topic": "AI-24",
    "title": "A box head needs a decoding and matching contract.",
    "subtitle": "Anchor deltas, point distances, distribution bins and assignment.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-24 detector-contracts A box head needs a decoding and matching contract. Anchor deltas, point distances, distribution bins and assignment.",
    "file": "detector_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);std::array<double,4>d{1,.5,2,1.5};std::cout<<\"distance_box \"<<12-8*d[0]<<' '<<12-8*d[1]<<' '<<12+8*d[2]<<' '<<12+8*d[3]<<'\\n';std::array<double,4>p{.1,.2,.4,.3};double e=0;for(int k=0;k<4;++k)e+=k*p[k];std::cout<<\"expected_bins \"<<e<<\" pixels \"<<e*8<<\"\\nDFL \"<<-.75*std::log(p[1])-.25*std::log(p[2])<<\"\\ncenterness \"<<std::sqrt(1./6)<<'\\n';std::cout<<\"anchor_cxcywh \"<<12+.25*8<<' '<<12-.25*16<<' '<<8*std::exp(std::log(2.))<<' '<<16*std::exp(std::log(.5))<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Declare box format, units, grid origin, score meaning and assignment. Anchor and anchor-free parameterizations are not interchangeable. Per-side bin expectations are distances, not automatically calibrated uncertainty. Assignment trains; NMS handles inference duplicates.</p>",
    "understand": "<h3>Analogy: numbers need an address system</h3><p>Coordinates are meaningless without an origin and units. Finite model outputs can decode into wrong boxes when inference assumes pixels but training used feature cells. Scores add another contract: class, objectness and localization quality have different meanings and supervision.</p><h3>Coupled and decoupled processing</h3><p>Coupled heads share prediction feature processing for classification and localization; decoupled heads introduce task-specific branches. Both may share a backbone and neck. TinyPerception has separate final class and distance layers, a minimal decoupling example rather than a named YOLO implementation. A head’s name alone does not establish whether objectness or quality branches exist.</p><h3>One anchor formula</h3><p>For center/size anchor (ax,ay,aw,ah), this companion decodes center=(ax+tx·aw,ay+ty·ah) and size=(aw·exp(tw),ah·exp(th)). Anchor [12,12,8,16] and deltas [.25,−.25,ln2,ln.5] give [14,8,16,8]. This generic delta convention differs from the grid/sigmoid base lesson. Four output numbers are not enough to identify the correct formula.</p><h3>Point distances and units</h3><p>For point (px,py), nonnegative distances (l,t,r,b) in stride-s cells decode to (px−sl,py−st,px+sr,py+sb). Point [12,12], stride 8 and distances [1,.5,2,1.5] yield [4,8,28,24] pixels. Distances already expressed in pixels must not be multiplied again. A point origin such as (j+.5)s must be declared and adjusted for the actual padding/resize geometry.</p><h3>Matching creates training targets</h3><p>The native FCOS-style teaching matcher uses strict interior points, chooses the smallest eligible box and breaks equal-area ties by original order. It tests overlap, empty annotations, excluded boundaries and invalid boxes. It intentionally omits center sampling and level regression ranges. Anchor matching, prediction-dependent dynamic matching and global set matching use other rules; anchor-free does not uniquely specify assignment.</p><h3>Inspect a concrete overlap</h3><p>Six points with x=[4,12,20], y=[4,12] meet boxes [0,0,16,16], [8,0,24,16], [9,9,15,15]. Their assigned indices are [0,0,1,0,2,1]. Point [12,12] chooses the small third box, while [12,4] resolves an equal-area tie to index 0. Empty targets give −1. Unmatched points need an explicit classification target and must be masked from box regression.</p><h3>Distributional distances</h3><p>Each side predicts logits over K bins. Apply softmax across bins separately per side, then d=Σk·pk. Probabilities [.1,.2,.4,.3] over bins 0–3 give 1.9 cells. Four tested sides yield [1.9,1.5,.7,2.3]. A softmax across all four sides incorrectly couples distributions. Finite bins bound representable distances unless another scale is supplied; these distributions are not automatically calibrated uncertainty.</p><h3>Worked distribution focal loss</h3><p>An interior target 1.25 uses −.75 log p1−.25 log p2. With the first distribution the loss is 1.436151 and its logit gradient [.1,−.55,.15,.3]. General implementations must handle bin endpoints explicitly instead of blindly indexing the next bin. This fixture states its interior-target scope and checks both value and gradient.</p><h3>Scores and failure tests</h3><p>Some heads combine objectness and conditional class scores; others learn class-quality scores directly. A FCOS-style centerness expression sqrt(min(l,r)/max(l,r)·min(t,b)/max(t,b)) gives sqrt(1/6) here. It is not a calibrated safety probability. Test finite outputs, valid box dimensions, empty targets, ties, stride conversion, softmax axes and coordinate round trips before NMS. These formula checks do not validate a trained detector.</p>",
    "deep": "<h3>Analogy: numbers need an address system</h3><p>Coordinates are meaningless without an origin and units. Finite model outputs can decode into wrong boxes when inference assumes pixels but training used feature cells. Scores add another contract: class, objectness and localization quality have different meanings and supervision.</p><h3>Coupled and decoupled processing</h3><p>Coupled heads share prediction feature processing for classification and localization; decoupled heads introduce task-specific branches. Both may share a backbone and neck. TinyPerception has separate final class and distance layers, a minimal decoupling example rather than a named YOLO implementation. A head’s name alone does not establish whether objectness or quality branches exist.</p><h3>One anchor formula</h3><p>For center/size anchor (ax,ay,aw,ah), this companion decodes center=(ax+tx·aw,ay+ty·ah) and size=(aw·exp(tw),ah·exp(th)). Anchor [12,12,8,16] and deltas [.25,−.25,ln2,ln.5] give [14,8,16,8]. This generic delta convention differs from the grid/sigmoid base lesson. Four output numbers are not enough to identify the correct formula.</p><h3>Point distances and units</h3><p>For point (px,py), nonnegative distances (l,t,r,b) in stride-s cells decode to (px−sl,py−st,px+sr,py+sb). Point [12,12], stride 8 and distances [1,.5,2,1.5] yield [4,8,28,24] pixels. Distances already expressed in pixels must not be multiplied again. A point origin such as (j+.5)s must be declared and adjusted for the actual padding/resize geometry.</p><h3>Matching creates training targets</h3><p>The native FCOS-style teaching matcher uses strict interior points, chooses the smallest eligible box and breaks equal-area ties by original order. It tests overlap, empty annotations, excluded boundaries and invalid boxes. It intentionally omits center sampling and level regression ranges. Anchor matching, prediction-dependent dynamic matching and global set matching use other rules; anchor-free does not uniquely specify assignment.</p><h3>Inspect a concrete overlap</h3><p>Six points with x=[4,12,20], y=[4,12] meet boxes [0,0,16,16], [8,0,24,16], [9,9,15,15]. Their assigned indices are [0,0,1,0,2,1]. Point [12,12] chooses the small third box, while [12,4] resolves an equal-area tie to index 0. Empty targets give −1. Unmatched points need an explicit classification target and must be masked from box regression.</p><h3>Distributional distances</h3><p>Each side predicts logits over K bins. Apply softmax across bins separately per side, then d=Σk·pk. Probabilities [.1,.2,.4,.3] over bins 0–3 give 1.9 cells. Four tested sides yield [1.9,1.5,.7,2.3]. A softmax across all four sides incorrectly couples distributions. Finite bins bound representable distances unless another scale is supplied; these distributions are not automatically calibrated uncertainty.</p><h3>Worked distribution focal loss</h3><p>An interior target 1.25 uses −.75 log p1−.25 log p2. With the first distribution the loss is 1.436151 and its logit gradient [.1,−.55,.15,.3]. General implementations must handle bin endpoints explicitly instead of blindly indexing the next bin. This fixture states its interior-target scope and checks both value and gradient.</p><h3>Scores and failure tests</h3><p>Some heads combine objectness and conditional class scores; others learn class-quality scores directly. A FCOS-style centerness expression sqrt(min(l,r)/max(l,r)·min(t,b)/max(t,b)) gives sqrt(1/6) here. It is not a calibrated safety probability. Test finite outputs, valid box dimensions, empty targets, ties, stride conversion, softmax axes and coordinate round trips before NMS. These formula checks do not validate a trained detector.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual PyTorch CPU resizing, blocks, complete multi-task graphs, feature fusion and detector arithmetic. <a href=\"native/ai-architecture/README.md\">Native lab instructions</a> · <a href=\"native/ai-architecture/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Decode [1,.5,2,1.5] at point [12,12], stride 8. Find the expectation of [.1,.2,.4,.3] over bins 0–3. Which target owns [12,12]?</p><details><summary>Worked answer</summary><p>The box is [4,8,28,24]. Expectation is 1.9 cells or 15.2 pixels at stride 8. The smallest eligible box is index 2 under this explicit rule.</p></details>",
    "prerequisites": [
      "anchor-decode"
    ],
    "cards": [
      [
        "Assignment versus NMS?",
        "Assignment produces training targets; NMS suppresses inference duplicates."
      ],
      [
        "Are bin probabilities calibrated uncertainty?",
        "Not automatically; training objectives and empirical calibration must support that use."
      ],
      [
        "Decode [1,.5,2,1.5] at point [12,12], stride 8. Find the expectation of [.1,.2,.4,.3] over bins 0–3. Which target owns [12,12]?",
        "The box is [4,8,28,24]. Expectation is 1.9 cells or 15.2 pixels at stride 8. The smallest eligible box is index 2 under this explicit rule."
      ]
    ],
    "quiz": {
      "q": "Where does distance softmax run?",
      "options": [
        "Across bins separately for each side",
        "Across every side and bin together",
        "Across all spatial points"
      ],
      "answer": 0,
      "why": "Each side has an independent normalized distance distribution."
    },
    "sources": [
      [
        "FCOS",
        "https://arxiv.org/abs/1904.01355"
      ],
      [
        "Generalized focal loss",
        "https://arxiv.org/abs/2006.04388"
      ],
      [
        "Faster R-CNN",
        "https://arxiv.org/abs/1506.01497"
      ],
      [
        "DETR",
        "https://arxiv.org/abs/2005.12872"
      ]
    ],
    "scenarios": [
      {
        "id": "detector-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "detector_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){std::cout<<std::fixed<<std::setprecision(6);std::array<double,4>d{1,.5,2,1.5};std::cout<<\"distance_box \"<<12-8*d[0]<<' '<<12-8*d[1]<<' '<<12+8*d[2]<<' '<<12+8*d[3]<<'\\n';std::array<double,4>p{.1,.2,.4,.3};double e=0;for(int k=0;k<4;++k)e+=k*p[k];std::cout<<\"expected_bins \"<<e<<\" pixels \"<<e*8<<\"\\nDFL \"<<-.75*std::log(p[1])-.25*std::log(p[2])<<\"\\ncenterness \"<<std::sqrt(1./6)<<'\\n';std::cout<<\"anchor_cxcywh \"<<12+.25*8<<' '<<12-.25*16<<' '<<8*std::exp(std::log(2.))<<' '<<16*std::exp(std::log(.5))<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "distance_box 4.000000 8.000000 28.000000 24.000000\nexpected_bins 1.900000 pixels 15.200000\nDFL 1.436151\ncenterness 0.408248\nanchor_cxcywh 14.000000 8.000000 16.000000 8.000000\n",
        "steps": [
          {
            "label": "Decode",
            "detail": "Convert cell distances using stride."
          },
          {
            "label": "Normalize",
            "detail": "One distribution per side."
          },
          {
            "label": "Average",
            "detail": "Take the bin expectation."
          },
          {
            "label": "Supervise",
            "detail": "Weight neighboring bins for a fractional target."
          }
        ],
        "frames": [
          {
            "expression": "Decode",
            "objects": [
              {
                "name": "State",
                "detail": "Convert cell distances using stride."
              }
            ]
          },
          {
            "expression": "Normalize",
            "objects": [
              {
                "name": "State",
                "detail": "One distribution per side."
              }
            ]
          },
          {
            "expression": "Average",
            "objects": [
              {
                "name": "State",
                "detail": "Take the bin expectation."
              }
            ]
          },
          {
            "expression": "Supervise",
            "objects": [
              {
                "name": "State",
                "detail": "Weight neighboring bins for a fractional target."
              }
            ]
          }
        ]
      }
    ]
  }
]);

{const l=window.STUDIO_DATA.lessons.find(l=>l.id==='resampling');l.deep=l.deep.replace('their full executable operator labs remain follow-on work in AI-20.','their executable CPU fixtures are supplied in the resize-contracts companion.');}
