window.STUDIO_DATA.lessons.push(...[
  {
    "id": "pixel-neighborhoods",
    "number": "1",
    "path": 3,
    "subject": "vision",
    "topic": "CV-01",
    "title": "A pixel gets meaning from its neighbors.",
    "subtitle": "Coordinates, channels, signed filters, border rules and separable computation.",
    "time": "30 min",
    "tag": "CV · Foundations",
    "keywords": "CV-01 pixel-neighborhoods A pixel gets meaning from its neighbors. Coordinates, channels, signed filters, border rules and separable computation.",
    "file": "pixel_neighborhoods.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint border_index(int i,int n,int mode) {\n    if(i>=0&&i<n) return i;\n    if(mode==0) return -1;\n    if(mode==1) return std::clamp(i,0,n-1);\n    if(n==1) return 0;\n    while(i<0||i>=n) i=i<0?-i:2*n-i-2;\n    return i;\n}\nint main() {\n    const std::array<double,5> row{0,1,2,3,4};\n    const std::array<double,3> kernel{-1,0,1};\n    const std::array<std::string,3> names{\"zero\",\"replicate\",\"reflect101\"};\n    for(int mode=0;mode<3;++mode) {\n        std::cout<<names[mode];\n        for(int x=0;x<5;++x) {\n            double sum=0;\n            for(int j=0;j<3;++j) {\n                int ix=border_index(x+j-1,5,mode);\n                if(ix>=0) sum+=row[ix]*kernel[j];\n            }\n            std::cout<<' '<<sum;\n        }\n        std::cout<<'\\n';\n    }\n    std::cout<<\"direct \"<<1920LL*1080*49<<\" separable \"<<1920LL*1080*14<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use image[y,x], with x right and y down. Define channel order, stride, output dtype, kernel anchor and border rule. Correlation does not reverse the kernel; convolution does. A rank-one kernel can be evaluated as two 1D filters.</p>",
    "understand": "<h3>Analogy: a movable measuring stencil</h3><p>A stencil weighs the brightness under several openings. Move it one pixel and repeat. This explains locality and weights, but not camera physics: values may be gamma-encoded, clipped or noisy. Filtering cannot recover detail that the sensor never measured.</p><h3>Coordinates, channels and row stride</h3><p>For an H×W image, integer pixel centers have x in [0,W−1] and y in [0,H−1]. Arrays usually index row y before column x; OpenCV Point uses (x,y), and Size uses (width,height). For interleaved bytes, address = base + y×row_stride + x×channels + channel. A cv::Mat ROI may share a larger parent, so step can exceed width×channels. Read rows through ptr&lt;T&gt;(y), inspect type/continuity and keep the owner alive. A five-pixel-wide crop in a ten-byte parent row still advances ten bytes per row.</p><h3>Color is an explicit contract</h3><p>OpenCV color loading commonly returns BGR, while many networks expect RGB. BGR [10,20,30] becomes RGB [30,20,10] without changing dimensions. UYVY and NV12 are packed/subsampled YUV formats, not three independent RGB channels; conversion needs packing, stride, range and color-matrix assumptions. Likewise, averaging gamma-encoded display values differs from averaging linear light. This lab intentionally uses scalar intensity so those concerns are visible boundaries rather than hidden defaults.</p><h3>Correlation, convolution and anchor</h3><p>For an odd centered kernel, correlation is O[y,x]=Σ K[j,i] I[y+j−a_y,x+i−a_x]. Convolution reverses both kernel axes before that sum. OpenCV filter2D correlates. A symmetric blur hides this distinction; an asymmetric derivative exposes it. On row [0,1,2,3,4], kernel [−1,0,1] gives center2; reversing gives −2. The anchor is the kernel position aligned with the output. Even kernels require an explicit alignment convention, and changing it shifts the response.</p><h3>Border rules change the answer</h3><p>Constant-zero invents zeros outside the frame; replicate extends the edge value; reflect101 mirrors without repeating the boundary sample. At the left edge of [0,1,2,3,4], the derivative is1 for zero/replicate and0 for reflect101. At the right edge it is−3,1,0 respectively. With constant intensity9, a normalized reflected blur preserves9 everywhere, while zero padding darkens boundaries. Choose a border based on the intended signal, not only the appearance of the displayed image.</p><h3>Preserve signed values</h3><p>Derivatives can be negative and exceed255. An unsigned-byte output clips these values; converting the clipped result to float cannot recover them. Use a signed/floating intermediate and a separate visualization scale. Normalized blur weights sum to1; derivative weights usually sum to0. Repeated rounding and saturation after each pass may differ from keeping a floating intermediate until the end. Compare implementations under the same dtype, scale, padding and anchor.</p><h3>Separable filtering</h3><p>When K=v uᵀ, a horizontal pass with u followed by a vertical pass with v equals the 2D filter under compatible borders and arithmetic. Vectors [1,2,1]/4 form a normalized 3×3 binomial blur. Direct k×k work is approximately k² weighted samples per output; separable work is approximately2k. A 1920×1080 frame with k=7 gives101,606,400 versus29,030,400 weighted samples. Intermediate memory and cache behavior still matter; arithmetic savings are not measured speedup. Arbitrary kernels need not be rank one.</p><h3>Diagnose before optimizing</h3><p>Red/blue swapped: inspect channel order. Diagonal corruption after cropping: inspect stride/ownership. Only borders disagree: align border and anchor. Negative edges vanish: inspect output depth before display conversion. Test constants, impulses, ramps and descending steps, including singleton dimensions and noncontiguous ROIs. Use an asymmetric kernel to expose accidental flipping. The OpenCV companion executes these contracts on CPU; the visual and editable C++ demonstrate arithmetic rather than a complete camera capture implementation.</p>",
    "deep": "<h3>Analogy: a movable measuring stencil</h3><p>A stencil weighs the brightness under several openings. Move it one pixel and repeat. This explains locality and weights, but not camera physics: values may be gamma-encoded, clipped or noisy. Filtering cannot recover detail that the sensor never measured.</p><h3>Coordinates, channels and row stride</h3><p>For an H×W image, integer pixel centers have x in [0,W−1] and y in [0,H−1]. Arrays usually index row y before column x; OpenCV Point uses (x,y), and Size uses (width,height). For interleaved bytes, address = base + y×row_stride + x×channels + channel. A cv::Mat ROI may share a larger parent, so step can exceed width×channels. Read rows through ptr&lt;T&gt;(y), inspect type/continuity and keep the owner alive. A five-pixel-wide crop in a ten-byte parent row still advances ten bytes per row.</p><h3>Color is an explicit contract</h3><p>OpenCV color loading commonly returns BGR, while many networks expect RGB. BGR [10,20,30] becomes RGB [30,20,10] without changing dimensions. UYVY and NV12 are packed/subsampled YUV formats, not three independent RGB channels; conversion needs packing, stride, range and color-matrix assumptions. Likewise, averaging gamma-encoded display values differs from averaging linear light. This lab intentionally uses scalar intensity so those concerns are visible boundaries rather than hidden defaults.</p><h3>Correlation, convolution and anchor</h3><p>For an odd centered kernel, correlation is O[y,x]=Σ K[j,i] I[y+j−a_y,x+i−a_x]. Convolution reverses both kernel axes before that sum. OpenCV filter2D correlates. A symmetric blur hides this distinction; an asymmetric derivative exposes it. On row [0,1,2,3,4], kernel [−1,0,1] gives center2; reversing gives −2. The anchor is the kernel position aligned with the output. Even kernels require an explicit alignment convention, and changing it shifts the response.</p><h3>Border rules change the answer</h3><p>Constant-zero invents zeros outside the frame; replicate extends the edge value; reflect101 mirrors without repeating the boundary sample. At the left edge of [0,1,2,3,4], the derivative is1 for zero/replicate and0 for reflect101. At the right edge it is−3,1,0 respectively. With constant intensity9, a normalized reflected blur preserves9 everywhere, while zero padding darkens boundaries. Choose a border based on the intended signal, not only the appearance of the displayed image.</p><h3>Preserve signed values</h3><p>Derivatives can be negative and exceed255. An unsigned-byte output clips these values; converting the clipped result to float cannot recover them. Use a signed/floating intermediate and a separate visualization scale. Normalized blur weights sum to1; derivative weights usually sum to0. Repeated rounding and saturation after each pass may differ from keeping a floating intermediate until the end. Compare implementations under the same dtype, scale, padding and anchor.</p><h3>Separable filtering</h3><p>When K=v uᵀ, a horizontal pass with u followed by a vertical pass with v equals the 2D filter under compatible borders and arithmetic. Vectors [1,2,1]/4 form a normalized 3×3 binomial blur. Direct k×k work is approximately k² weighted samples per output; separable work is approximately2k. A 1920×1080 frame with k=7 gives101,606,400 versus29,030,400 weighted samples. Intermediate memory and cache behavior still matter; arithmetic savings are not measured speedup. Arbitrary kernels need not be rank one.</p><h3>Diagnose before optimizing</h3><p>Red/blue swapped: inspect channel order. Diagonal corruption after cropping: inspect stride/ownership. Only borders disagree: align border and anchor. Negative edges vanish: inspect output depth before display conversion. Test constants, impulses, ramps and descending steps, including singleton dimensions and noncontiguous ROIs. Use an asymmetric kernel to expose accidental flipping. The OpenCV companion executes these contracts on CPU; the visual and editable C++ demonstrate arithmetic rather than a complete camera capture implementation.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU OpenCV filtering, morphology, feature matching and geometric transforms. <a href=\"native/cv-foundations/README.md\">Native lab instructions</a> · <a href=\"native/cv-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Predict both edge derivatives under all three borders. Reverse the C++ kernel. Explain why a normalized blur preserves a constant only under compatible padding, and why two 1D passes may not be faster on a memory-limited target.</p><details><summary>Worked answer</summary><p>For [0,1,2,3,4], left/right are zero:(1,−3), replicate:(1,1), reflect101:(0,0). Reversing the derivative negates every output. Constant-preserving weights sum to1, but zero padding introduces different values near the edge. Two passes reduce arithmetic yet add intermediate memory traffic; only actual target measurements establish speed.</p></details>",
    "prerequisites": [],
    "cards": [
      [
        "Why use Mat step instead of width?",
        "An ROI can retain the parent row stride."
      ],
      [
        "When do correlation and convolution agree?",
        "For the same symmetric kernel, anchor and border rule."
      ],
      [
        "Can a byte derivative preserve negative values?",
        "No. Keep a signed or floating intermediate."
      ],
      [
        "Predict both edge derivatives under all three borders. Reverse the C++ kernel. Explain why a normalized blur preserves a constant only under compatible padding, and why two 1D passes may not be faster on a memory-limited target.",
        "For [0,1,2,3,4], left/right are zero:(1,−3), replicate:(1,1), reflect101:(0,0). Reversing the derivative negates every output. Constant-preserving weights sum to1, but zero padding introduces different values near the edge. Two passes reduce arithmetic yet add intermediate memory traffic; only actual target measurements establish speed."
      ]
    ],
    "quiz": {
      "q": "A filter differs only at the outer pixels. Inspect first:",
      "options": [
        "Border and anchor conventions",
        "Model class names",
        "Network packet size"
      ],
      "answer": 0,
      "why": "Padding and alignment define which samples are combined at a boundary."
    },
    "sources": [
      [
        "Filtering",
        "https://docs.opencv.org/4.12.0/d4/d86/group__imgproc__filter.html"
      ],
      [
        "Mat layout",
        "https://docs.opencv.org/4.12.0/d3/d63/classcv_1_1Mat.html"
      ],
      [
        "Color conversion",
        "https://docs.opencv.org/4.12.0/d8/d01/group__imgproc__color__conversions.html"
      ]
    ],
    "scenarios": [
      {
        "id": "pixel-neighborhoods-trace",
        "title": "Follow the checked calculation",
        "file": "pixel_neighborhoods.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint border_index(int i,int n,int mode) {\n    if(i>=0&&i<n) return i;\n    if(mode==0) return -1;\n    if(mode==1) return std::clamp(i,0,n-1);\n    if(n==1) return 0;\n    while(i<0||i>=n) i=i<0?-i:2*n-i-2;\n    return i;\n}\nint main() {\n    const std::array<double,5> row{0,1,2,3,4};\n    const std::array<double,3> kernel{-1,0,1};\n    const std::array<std::string,3> names{\"zero\",\"replicate\",\"reflect101\"};\n    for(int mode=0;mode<3;++mode) {\n        std::cout<<names[mode];\n        for(int x=0;x<5;++x) {\n            double sum=0;\n            for(int j=0;j<3;++j) {\n                int ix=border_index(x+j-1,5,mode);\n                if(ix>=0) sum+=row[ix]*kernel[j];\n            }\n            std::cout<<' '<<sum;\n        }\n        std::cout<<'\\n';\n    }\n    std::cout<<\"direct \"<<1920LL*1080*49<<\" separable \"<<1920LL*1080*14<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "zero 1 2 2 2 -3\nreplicate 1 2 2 2 1\nreflect101 0 2 2 2 0\ndirect 101606400 separable 29030400\n",
        "steps": [
          {
            "label": "Extend",
            "detail": "Apply the selected boundary rule."
          },
          {
            "label": "Sample",
            "detail": "Align the kernel anchor with the output."
          },
          {
            "label": "Accumulate",
            "detail": "Preserve signed intermediate values."
          },
          {
            "label": "Compare",
            "detail": "Reverse the asymmetric kernel."
          }
        ],
        "frames": [
          {
            "expression": "Extend",
            "objects": [
              {
                "name": "State",
                "detail": "Apply the selected boundary rule."
              }
            ]
          },
          {
            "expression": "Sample",
            "objects": [
              {
                "name": "State",
                "detail": "Align the kernel anchor with the output."
              }
            ]
          },
          {
            "expression": "Accumulate",
            "objects": [
              {
                "name": "State",
                "detail": "Preserve signed intermediate values."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "Reverse the asymmetric kernel."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "edges-and-regions",
    "number": "2",
    "path": 3,
    "subject": "vision",
    "topic": "CV-02",
    "title": "An edge and an object are different things.",
    "subtitle": "Sobel, Canny, thresholds, morphology and component connectivity.",
    "time": "30 min",
    "tag": "CV · Foundations",
    "keywords": "CV-02 edges-and-regions An edge and an object are different things. Sobel, Canny, thresholds, morphology and component connectivity.",
    "file": "edges_and_regions.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Mask=std::vector<std::vector<int>>;\nint components(const Mask& a,bool eight) {\n    int h=int(a.size()),w=int(a[0].size()),n=0;\n    Mask seen(h,std::vector<int>(w));\n    for(int y=0;y<h;++y) for(int x=0;x<w;++x) {\n        if(!a[y][x]||seen[y][x]) continue;\n        ++n;std::vector<std::array<int,2>> queue{{x,y}};seen[y][x]=1;\n        for(std::size_t pos=0;pos<queue.size();++pos) {\n            auto p=queue[pos];\n            for(int dy=-1;dy<=1;++dy) for(int dx=-1;dx<=1;++dx) {\n                if((dx==0&&dy==0)||(!eight&&std::abs(dx)+std::abs(dy)!=1)) continue;\n                int nx=p[0]+dx,ny=p[1]+dy;\n                if(nx>=0&&nx<w&&ny>=0&&ny<h&&a[ny][nx]&&!seen[ny][nx]) {\n                    seen[ny][nx]=1;queue.push_back({nx,ny});\n                }\n            }\n        }\n    }\n    return n;\n}\nint main() {\n    Mask a{{1,0,0},{0,1,0},{0,0,1}};\n    std::cout<<\"diagonal \"<<components(a,false)<<' '<<components(a,true)<<'\\n';\n    a[1][0]=1;\n    std::cout<<\"bridge \"<<components(a,false)<<' '<<components(a,true)<<'\\n';\n    std::cout<<\"threshold\";for(int v:{99,100,101})std::cout<<' '<<(v>100);\n    std::cout<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Sobel measures signed intensity changes. Canny adds thinning and hysteresis. Thresholding creates a mask; morphology edits shape; components group pixels under a declared connectivity. None of these by itself gives object identity.</p>",
    "understand": "<h3>Analogy: contours and fenced plots</h3><p>An edge detector marks where a landscape changes. Connected components count connected plots on a binary map. A thin contour is not a filled region. Brightness boundaries can come from texture, reflections or shadows, so neither a closed contour nor a connected region automatically identifies a physical obstacle.</p><h3>Sobel and gradient direction</h3><p>Horizontal Sobel combines [−1,0,1] differences along x with [1,2,1] smoothing along y. It responds strongly at a vertical intensity boundary. On I[y,x]=x, an unnormalized 3×3 Sobel gives interior Gx=8 and Gy=0. Gradient magnitude may use sqrt(Gx²+Gy²); atan2(Gy,Gx) preserves the direction quadrant. Unsigned accumulation loses negative gradients, and atan(Gy/Gx) mishandles zero denominators and quadrants. State derivative scale if interpreting values per pixel.</p><h3>Canny stages and hysteresis</h3><p>Explicitly smooth noise, compute gradients, thin responses using nonmaximum suppression along gradient direction, then apply low/high thresholds and hysteresis. Strong candidates seed accepted edges; weaker candidates survive if connected to accepted ones. A chain of weak pixels can remain, while an isolated weak island disappears. Think of a queue walking an eight-neighbor candidate graph. OpenCV Canny does not substitute for your intended Gaussian preprocessing: the companion calls GaussianBlur explicitly. Aperture and L2gradient change the magnitude contract, so thresholds are not universal brightness constants.</p><h3>Thresholding chooses foreground</h3><p>OpenCV binary thresholding uses src &gt; threshold: [99,100,101] at100 becomes [0,0,1]. Otsu selects a global threshold by a histogram criterion; adaptive methods use local statistics. These are intensity decisions, not semantic recognition. Foreground polarity matters: reversing a mask changes what erosion removes. Document mask type, value convention and any resize/crop. Use nearest-neighbor for categorical class IDs instead of inventing classes through interpolation.</p><h3>Erosion, dilation and footprint</h3><p>For a centered all-ones 3×3 footprint, binary erosion requires all covered samples to be foreground; dilation requires at least one. Grayscale versions use local minimum/maximum. A cross, square or line footprint selects different neighbors. This lab explicitly sets outside pixels to zero. OpenCV morphology uses a special default border value, so the native check passes borderValue=0 to match our rule. A seemingly minor default can change boundary pixels.</p><h3>Opening and closing</h3><p>Opening erodes then dilates, removing sufficiently small isolated foreground. Closing dilates then erodes, filling sufficiently small interior gaps. Reversing the order changes the operation. Opening can remove a valid thin lane marking; closing can merge nearby objects. Kernel size and iterations are pixel-scale choices, with different physical effects at different resolution and distance. These operators are useful tools, not universally beneficial cleanup.</p><h3>Components depend on connectivity</h3><p>Four-connectivity uses up/down/left/right; eight-connectivity also joins diagonals. Three pixels on the diagonal of a3×3 mask are three foreground components with four-connectivity and one with eight-connectivity. OpenCV includes background label0 in its returned label count. Area, centroid and bounding box describe the current image; label numbers are not persistent track IDs. Frame-to-frame tracking needs association, motion state and lifecycle rules.</p><h3>Failure diagnosis and validation</h3><p>Too many edges: inspect noise, texture and preprocessing. Broken contours: inspect contrast and hysteresis before widening everything with dilation. Disappearing small regions: compare width with the footprint. Unexpected merges: check closing and connectivity. Evaluate boundary localization or mask precision/recall according to the task; edge count alone is not accuracy. The reference verifies an explicitly blurred synthetic rectangle and constant-image rejection, plus independent morphology oracles. It makes no road-dataset accuracy claim.</p>",
    "deep": "<h3>Analogy: contours and fenced plots</h3><p>An edge detector marks where a landscape changes. Connected components count connected plots on a binary map. A thin contour is not a filled region. Brightness boundaries can come from texture, reflections or shadows, so neither a closed contour nor a connected region automatically identifies a physical obstacle.</p><h3>Sobel and gradient direction</h3><p>Horizontal Sobel combines [−1,0,1] differences along x with [1,2,1] smoothing along y. It responds strongly at a vertical intensity boundary. On I[y,x]=x, an unnormalized 3×3 Sobel gives interior Gx=8 and Gy=0. Gradient magnitude may use sqrt(Gx²+Gy²); atan2(Gy,Gx) preserves the direction quadrant. Unsigned accumulation loses negative gradients, and atan(Gy/Gx) mishandles zero denominators and quadrants. State derivative scale if interpreting values per pixel.</p><h3>Canny stages and hysteresis</h3><p>Explicitly smooth noise, compute gradients, thin responses using nonmaximum suppression along gradient direction, then apply low/high thresholds and hysteresis. Strong candidates seed accepted edges; weaker candidates survive if connected to accepted ones. A chain of weak pixels can remain, while an isolated weak island disappears. Think of a queue walking an eight-neighbor candidate graph. OpenCV Canny does not substitute for your intended Gaussian preprocessing: the companion calls GaussianBlur explicitly. Aperture and L2gradient change the magnitude contract, so thresholds are not universal brightness constants.</p><h3>Thresholding chooses foreground</h3><p>OpenCV binary thresholding uses src &gt; threshold: [99,100,101] at100 becomes [0,0,1]. Otsu selects a global threshold by a histogram criterion; adaptive methods use local statistics. These are intensity decisions, not semantic recognition. Foreground polarity matters: reversing a mask changes what erosion removes. Document mask type, value convention and any resize/crop. Use nearest-neighbor for categorical class IDs instead of inventing classes through interpolation.</p><h3>Erosion, dilation and footprint</h3><p>For a centered all-ones 3×3 footprint, binary erosion requires all covered samples to be foreground; dilation requires at least one. Grayscale versions use local minimum/maximum. A cross, square or line footprint selects different neighbors. This lab explicitly sets outside pixels to zero. OpenCV morphology uses a special default border value, so the native check passes borderValue=0 to match our rule. A seemingly minor default can change boundary pixels.</p><h3>Opening and closing</h3><p>Opening erodes then dilates, removing sufficiently small isolated foreground. Closing dilates then erodes, filling sufficiently small interior gaps. Reversing the order changes the operation. Opening can remove a valid thin lane marking; closing can merge nearby objects. Kernel size and iterations are pixel-scale choices, with different physical effects at different resolution and distance. These operators are useful tools, not universally beneficial cleanup.</p><h3>Components depend on connectivity</h3><p>Four-connectivity uses up/down/left/right; eight-connectivity also joins diagonals. Three pixels on the diagonal of a3×3 mask are three foreground components with four-connectivity and one with eight-connectivity. OpenCV includes background label0 in its returned label count. Area, centroid and bounding box describe the current image; label numbers are not persistent track IDs. Frame-to-frame tracking needs association, motion state and lifecycle rules.</p><h3>Failure diagnosis and validation</h3><p>Too many edges: inspect noise, texture and preprocessing. Broken contours: inspect contrast and hysteresis before widening everything with dilation. Disappearing small regions: compare width with the footprint. Unexpected merges: check closing and connectivity. Evaluate boundary localization or mask precision/recall according to the task; edge count alone is not accuracy. The reference verifies an explicitly blurred synthetic rectangle and constant-image rejection, plus independent morphology oracles. It makes no road-dataset accuracy claim.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU OpenCV filtering, morphology, feature matching and geometric transforms. <a href=\"native/cv-foundations/README.md\">Native lab instructions</a> · <a href=\"native/cv-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Run the diagonal C++ fixture with4 and8 neighbors. Add the center-left pixel and predict the new counts. Explain why increasing dilation can raise pixel recall while reducing object-count accuracy.</p><details><summary>Worked answer</summary><p>The diagonal gives3 and1. Adding center-left joins top-left with center under four-connectivity, leaving bottom-right separate:2 and1. Dilation covers more missed foreground but may merge separate objects, so pixel recall and component-count accuracy can move in different directions.</p></details>",
    "prerequisites": [
      "pixel-neighborhoods"
    ],
    "cards": [
      [
        "What is opening?",
        "Erosion followed by dilation."
      ],
      [
        "Are Canny thresholds raw intensity thresholds?",
        "No. They depend on derivative magnitude and preprocessing."
      ],
      [
        "Why subtract one from OpenCV component label count?",
        "Label0 is background."
      ],
      [
        "Run the diagonal C++ fixture with4 and8 neighbors. Add the center-left pixel and predict the new counts. Explain why increasing dilation can raise pixel recall while reducing object-count accuracy.",
        "The diagonal gives3 and1. Adding center-left joins top-left with center under four-connectivity, leaving bottom-right separate:2 and1. Dilation covers more missed foreground but may merge separate objects, so pixel recall and component-count accuracy can move in different directions."
      ]
    ],
    "quiz": {
      "q": "Diagonal-only touching pixels form:",
      "options": [
        "3 components with4 neighbors,1 with8",
        "Always3 components",
        "Always1 component"
      ],
      "answer": 0,
      "why": "Connectivity is part of the region definition."
    },
    "sources": [
      [
        "Edge operators",
        "https://docs.opencv.org/4.12.0/dd/d1a/group__imgproc__feature.html"
      ],
      [
        "Canny",
        "https://docs.opencv.org/4.12.0/da/d22/tutorial_py_canny.html"
      ],
      [
        "Morphology",
        "https://docs.opencv.org/4.12.0/d4/d86/group__imgproc__filter.html"
      ],
      [
        "Components",
        "https://docs.opencv.org/4.12.0/d3/dc0/group__imgproc__shape.html"
      ]
    ],
    "scenarios": [
      {
        "id": "edges-and-regions-trace",
        "title": "Follow the checked calculation",
        "file": "edges_and_regions.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Mask=std::vector<std::vector<int>>;\nint components(const Mask& a,bool eight) {\n    int h=int(a.size()),w=int(a[0].size()),n=0;\n    Mask seen(h,std::vector<int>(w));\n    for(int y=0;y<h;++y) for(int x=0;x<w;++x) {\n        if(!a[y][x]||seen[y][x]) continue;\n        ++n;std::vector<std::array<int,2>> queue{{x,y}};seen[y][x]=1;\n        for(std::size_t pos=0;pos<queue.size();++pos) {\n            auto p=queue[pos];\n            for(int dy=-1;dy<=1;++dy) for(int dx=-1;dx<=1;++dx) {\n                if((dx==0&&dy==0)||(!eight&&std::abs(dx)+std::abs(dy)!=1)) continue;\n                int nx=p[0]+dx,ny=p[1]+dy;\n                if(nx>=0&&nx<w&&ny>=0&&ny<h&&a[ny][nx]&&!seen[ny][nx]) {\n                    seen[ny][nx]=1;queue.push_back({nx,ny});\n                }\n            }\n        }\n    }\n    return n;\n}\nint main() {\n    Mask a{{1,0,0},{0,1,0},{0,0,1}};\n    std::cout<<\"diagonal \"<<components(a,false)<<' '<<components(a,true)<<'\\n';\n    a[1][0]=1;\n    std::cout<<\"bridge \"<<components(a,false)<<' '<<components(a,true)<<'\\n';\n    std::cout<<\"threshold\";for(int v:{99,100,101})std::cout<<' '<<(v>100);\n    std::cout<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "diagonal 3 1\nbridge 2 1\nthreshold 0 0 1\n",
        "steps": [
          {
            "label": "Define",
            "detail": "Select the neighborhood."
          },
          {
            "label": "Seed",
            "detail": "Visit each unseen foreground region."
          },
          {
            "label": "Mark",
            "detail": "Mark before enqueueing to avoid repeated work."
          },
          {
            "label": "Separate",
            "detail": "Component labels are not tracking IDs."
          }
        ],
        "frames": [
          {
            "expression": "Define",
            "objects": [
              {
                "name": "State",
                "detail": "Select the neighborhood."
              }
            ]
          },
          {
            "expression": "Seed",
            "objects": [
              {
                "name": "State",
                "detail": "Visit each unseen foreground region."
              }
            ]
          },
          {
            "expression": "Mark",
            "objects": [
              {
                "name": "State",
                "detail": "Mark before enqueueing to avoid repeated work."
              }
            ]
          },
          {
            "expression": "Separate",
            "objects": [
              {
                "name": "State",
                "detail": "Component labels are not tracking IDs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "features-and-consensus",
    "number": "3",
    "path": 3,
    "subject": "vision",
    "topic": "CV-03",
    "title": "A similar patch is only a candidate match.",
    "subtitle": "Harris, FAST, ORB, SIFT, distances, ambiguity and RANSAC.",
    "time": "30 min",
    "tag": "CV · Foundations",
    "keywords": "CV-03 features-and-consensus A similar patch is only a candidate match. Harris, FAST, ORB, SIFT, distances, ambiguity and RANSAC.",
    "file": "features_and_consensus.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint hamming(unsigned a,unsigned b) {\n    unsigned x=a^b;int n=0;\n    while(x) {n+=int(x&1u);x>>=1;}\n    return n;\n}\nint trials(double w,double p,int sample) {\n    if(!(w>0&&w<=1&&p>0&&p<1&&sample>0)) return -1;\n    if(w==1)return 1;\n    return int(std::ceil(std::log1p(-p)/std::log1p(-std::pow(w,sample))));\n}\nint main() {\n    std::cout<<\"Hamming \"<<hamming(0b10101010u,0b11110000u)<<'\\n';\n    for(double r:{.75,.9})std::cout<<\"ratio \"<<r<<' '<<(4<r*5)<<'\\n';\n    std::cout<<\"duplicates \"<<(0<.75*0)<<'\\n';\n    std::cout<<\"trials \"<<trials(.5,.99,4)<<' '<<trials(.2,.99,4)<<'\\n';\n    for(auto e:{std::array<double,2>{0,0},{10,0},{10,10}})\n        std::cout<<\"Harris \"<<e[0]*e[1]-.04*std::pow(e[0]+e[1],2)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Detect repeatable points, describe neighborhoods, match with the correct metric, reject ambiguity and verify geometry. Appearance similarity proposes correspondence. RANSAC cannot repair an unsuitable scene model or degenerate geometry.</p>",
    "understand": "<h3>Analogy: landmarks and witness agreement</h3><p>A navigator notices landmarks, compares their appearance and checks whether they agree with a map. Repeated identical windows can confuse appearance matching; geometrically consistent witnesses are stronger evidence. This analogy fails when landmarks move independently or the map model is wrong. A large consensus on repetitive texture can still be incorrect.</p><h3>Detection versus description</h3><p>A detector chooses locations; a descriptor summarizes each neighborhood. Keypoints can include position, scale, orientation and response. Descriptor row i belongs to keypoint i from that same extraction. Empty detections and short neighbor lists are valid cases: check them before indexing. Carry resize/crop coordinates with every point. A feature at pixel(40,20) in a reduced image is not automatically at that location in the original frame.</p><h3>Harris: variation in two directions</h3><p>The structure tensor M contains local sums of Ix², IxIy and Iy². Both eigenvalues small means flat; one large means edge; both large suggests a corner. Harris response is det(M)−k trace(M)². At k=.04, eigenvalues[10,0] give−4 and[10,10] give84. Threshold and suppress local responses after choosing the gradient/window scale. Raw response changes with preprocessing and intensity scale. Harris at a fixed window is not scale invariant; a corner can look like an edge or flat patch after large zoom.</p><h3>FAST: an intensity ring</h3><p>FAST compares the center intensity against a ring and looks for a sufficiently long contiguous brighter or darker arc, according to its variant and threshold. Nonmaximum suppression reduces nearby duplicate responses. FAST supplies points; it is not by itself a full invariant descriptor. Larger thresholds reject weak corners but may miss low-contrast detail. The native fixture actually executes OpenCV FAST rather than substituting an algebraic detector count.</p><h3>ORB versus SIFT</h3><p>ORB uses multiscale FAST-based detection, orientation and a rotated binary BRIEF-style descriptor. Default WTA_K=2 uses Hamming bit distance; OpenCV WTA_K=3/4 needs Hamming2. SIFT finds Difference-of-Gaussian extrema across scale space, refines location, assigns orientation and forms local gradient histograms. The standard descriptor has128 components; this reference uses default float32 descriptors and L2 distance. Rotation/scale robustness is bounded by blur, sampling, viewpoint and texture. Descriptor size alone does not determine matching quality or latency.</p><h3>Match distance and ambiguity</h3><p>Hamming is population count of XOR bits, not Euclidean distance between the numerical byte values. For nearest distances d1,d2, accept d1 &lt; r d2. With4 and5, r=.75 rejects; r=.9 accepts. Equal zero-distance duplicates should fail the strict comparison as ambiguous, without dividing by zero. Cross-check instead requires mutual nearest neighbors. It is a different criterion and neither method proves geometry. Tune thresholds on representative correspondence quality; .75 is an example, not a law.</p><h3>Robust geometry with RANSAC</h3><p>Sample a minimal subset, fit a model, measure residuals, retain consensus and refine. A general homography has eight degrees of freedom after removing scale, requiring four nondegenerate correspondences. Collinear or repeated points cannot constrain the full map. The residual threshold is in destination units, often pixels after resizing. Our native fixture contaminates16 correspondences with3 outliers and checks the estimated map on independent points. Checking only fitting residuals would be weaker evidence.</p><h3>Model limits in surround view</h3><p>A homography describes a plane or ideal pure camera rotation under compatible camera geometry. Camera translation through a scene with varying depth creates parallax. Vertical vehicles, moving objects, rolling shutter and uncorrected fisheye distortion can violate the model. A successful generic match is not a calibrated bowl projection. Review inlier spread, residuals, extrapolation and geometry, not only green match lines.</p><h3>RANSAC sampling calculation and failures</h3><p>Under independent sampling with inlier fraction w and sample size s, N trials succeed with probability1−(1−w^s)^N. Thus N≥log(1−p)/log(1−w^s). With p=.99,w=.5,s=4, ceil gives72; w=.2 needs2876. This idealized count is not runtime: adaptive stopping and degenerate samples matter. Guard w=0,w=1 and invalid inputs. Test blank images, repetitive texture, known transforms and injected outliers. The ORB fixture verifies a known(5,3)-pixel translation, while detector counts are not a comparative benchmark.</p>",
    "deep": "<h3>Analogy: landmarks and witness agreement</h3><p>A navigator notices landmarks, compares their appearance and checks whether they agree with a map. Repeated identical windows can confuse appearance matching; geometrically consistent witnesses are stronger evidence. This analogy fails when landmarks move independently or the map model is wrong. A large consensus on repetitive texture can still be incorrect.</p><h3>Detection versus description</h3><p>A detector chooses locations; a descriptor summarizes each neighborhood. Keypoints can include position, scale, orientation and response. Descriptor row i belongs to keypoint i from that same extraction. Empty detections and short neighbor lists are valid cases: check them before indexing. Carry resize/crop coordinates with every point. A feature at pixel(40,20) in a reduced image is not automatically at that location in the original frame.</p><h3>Harris: variation in two directions</h3><p>The structure tensor M contains local sums of Ix², IxIy and Iy². Both eigenvalues small means flat; one large means edge; both large suggests a corner. Harris response is det(M)−k trace(M)². At k=.04, eigenvalues[10,0] give−4 and[10,10] give84. Threshold and suppress local responses after choosing the gradient/window scale. Raw response changes with preprocessing and intensity scale. Harris at a fixed window is not scale invariant; a corner can look like an edge or flat patch after large zoom.</p><h3>FAST: an intensity ring</h3><p>FAST compares the center intensity against a ring and looks for a sufficiently long contiguous brighter or darker arc, according to its variant and threshold. Nonmaximum suppression reduces nearby duplicate responses. FAST supplies points; it is not by itself a full invariant descriptor. Larger thresholds reject weak corners but may miss low-contrast detail. The native fixture actually executes OpenCV FAST rather than substituting an algebraic detector count.</p><h3>ORB versus SIFT</h3><p>ORB uses multiscale FAST-based detection, orientation and a rotated binary BRIEF-style descriptor. Default WTA_K=2 uses Hamming bit distance; OpenCV WTA_K=3/4 needs Hamming2. SIFT finds Difference-of-Gaussian extrema across scale space, refines location, assigns orientation and forms local gradient histograms. The standard descriptor has128 components; this reference uses default float32 descriptors and L2 distance. Rotation/scale robustness is bounded by blur, sampling, viewpoint and texture. Descriptor size alone does not determine matching quality or latency.</p><h3>Match distance and ambiguity</h3><p>Hamming is population count of XOR bits, not Euclidean distance between the numerical byte values. For nearest distances d1,d2, accept d1 &lt; r d2. With4 and5, r=.75 rejects; r=.9 accepts. Equal zero-distance duplicates should fail the strict comparison as ambiguous, without dividing by zero. Cross-check instead requires mutual nearest neighbors. It is a different criterion and neither method proves geometry. Tune thresholds on representative correspondence quality; .75 is an example, not a law.</p><h3>Robust geometry with RANSAC</h3><p>Sample a minimal subset, fit a model, measure residuals, retain consensus and refine. A general homography has eight degrees of freedom after removing scale, requiring four nondegenerate correspondences. Collinear or repeated points cannot constrain the full map. The residual threshold is in destination units, often pixels after resizing. Our native fixture contaminates16 correspondences with3 outliers and checks the estimated map on independent points. Checking only fitting residuals would be weaker evidence.</p><h3>Model limits in surround view</h3><p>A homography describes a plane or ideal pure camera rotation under compatible camera geometry. Camera translation through a scene with varying depth creates parallax. Vertical vehicles, moving objects, rolling shutter and uncorrected fisheye distortion can violate the model. A successful generic match is not a calibrated bowl projection. Review inlier spread, residuals, extrapolation and geometry, not only green match lines.</p><h3>RANSAC sampling calculation and failures</h3><p>Under independent sampling with inlier fraction w and sample size s, N trials succeed with probability1−(1−w^s)^N. Thus N≥log(1−p)/log(1−w^s). With p=.99,w=.5,s=4, ceil gives72; w=.2 needs2876. This idealized count is not runtime: adaptive stopping and degenerate samples matter. Guard w=0,w=1 and invalid inputs. Test blank images, repetitive texture, known transforms and injected outliers. The ORB fixture verifies a known(5,3)-pixel translation, while detector counts are not a comparative benchmark.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU OpenCV filtering, morphology, feature matching and geometric transforms. <a href=\"native/cv-foundations/README.md\">Native lab instructions</a> · <a href=\"native/cv-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Predict ratio decisions for(4,5) at .75 and .9. Why does a low descriptor distance not rescue four collinear homography correspondences? What happens to ideal RANSAC work when inlier fraction falls from.5 to.2?</p><details><summary>Worked answer</summary><p>The decisions are reject then accept. Collinear points leave projective geometry underconstrained regardless of appearance. The ideal trial count rises from72 to2876 for99% success with sample size4, showing why early match cleanup matters; these are sampling counts, not timing measurements.</p></details>",
    "prerequisites": [
      "edges-and-regions"
    ],
    "cards": [
      [
        "Why not L2 on default ORB bytes?",
        "The descriptor encodes bit comparisons; Hamming counts changed bits."
      ],
      [
        "Does lowering ratio threshold accept more?",
        "Usually fewer, because separation from the second match must be stronger."
      ],
      [
        "Does high inlier count prove calibration?",
        "No. Check spatial spread, residuals, model suitability and independent points."
      ],
      [
        "Predict ratio decisions for(4,5) at .75 and .9. Why does a low descriptor distance not rescue four collinear homography correspondences? What happens to ideal RANSAC work when inlier fraction falls from.5 to.2?",
        "The decisions are reject then accept. Collinear points leave projective geometry underconstrained regardless of appearance. The ideal trial count rises from72 to2876 for99% success with sample size4, showing why early match cleanup matters; these are sampling counts, not timing measurements."
      ]
    ],
    "quiz": {
      "q": "Repeated windows have equally good matches. Interpret this as:",
      "options": [
        "Appearance ambiguity requiring rejection and geometry checks",
        "Proof every match is correct",
        "A reason to skip geometry"
      ],
      "answer": 0,
      "why": "Similarity proposes correspondence; it does not prove identity."
    },
    "sources": [
      [
        "Matching",
        "https://docs.opencv.org/4.12.0/dc/dc3/tutorial_py_matcher.html"
      ],
      [
        "SIFT",
        "https://docs.opencv.org/4.12.0/da/df5/tutorial_py_sift_intro.html"
      ],
      [
        "FAST",
        "https://docs.opencv.org/4.12.0/df/d0c/tutorial_py_fast.html"
      ],
      [
        "Homography",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ]
    ],
    "scenarios": [
      {
        "id": "features-and-consensus-trace",
        "title": "Follow the checked calculation",
        "file": "features_and_consensus.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint hamming(unsigned a,unsigned b) {\n    unsigned x=a^b;int n=0;\n    while(x) {n+=int(x&1u);x>>=1;}\n    return n;\n}\nint trials(double w,double p,int sample) {\n    if(!(w>0&&w<=1&&p>0&&p<1&&sample>0)) return -1;\n    if(w==1)return 1;\n    return int(std::ceil(std::log1p(-p)/std::log1p(-std::pow(w,sample))));\n}\nint main() {\n    std::cout<<\"Hamming \"<<hamming(0b10101010u,0b11110000u)<<'\\n';\n    for(double r:{.75,.9})std::cout<<\"ratio \"<<r<<' '<<(4<r*5)<<'\\n';\n    std::cout<<\"duplicates \"<<(0<.75*0)<<'\\n';\n    std::cout<<\"trials \"<<trials(.5,.99,4)<<' '<<trials(.2,.99,4)<<'\\n';\n    for(auto e:{std::array<double,2>{0,0},{10,0},{10,10}})\n        std::cout<<\"Harris \"<<e[0]*e[1]-.04*std::pow(e[0]+e[1],2)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "Hamming 4\nratio 0.75 0\nratio 0.9 1\nduplicates 0\ntrials 72 2876\nHarris 0\nHarris -4\nHarris 84\n",
        "steps": [
          {
            "label": "Measure",
            "detail": "Choose the descriptor metric."
          },
          {
            "label": "Reject",
            "detail": "Apply the nearest/second-nearest test."
          },
          {
            "label": "Estimate",
            "detail": "Calculate ideal trial counts."
          },
          {
            "label": "Validate",
            "detail": "Check actual geometric constraints."
          }
        ],
        "frames": [
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Choose the descriptor metric."
              }
            ]
          },
          {
            "expression": "Reject",
            "objects": [
              {
                "name": "State",
                "detail": "Apply the nearest/second-nearest test."
              }
            ]
          },
          {
            "expression": "Estimate",
            "objects": [
              {
                "name": "State",
                "detail": "Calculate ideal trial counts."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "Check actual geometric constraints."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "inverse-image-maps",
    "number": "4",
    "path": 3,
    "subject": "vision",
    "topic": "CV-04",
    "title": "Move the coordinates before sampling the image.",
    "subtitle": "Affine/projective transforms, inverse warps, interpolation and invalid regions.",
    "time": "30 min",
    "tag": "CV · Foundations",
    "keywords": "CV-04 inverse-image-maps Move the coordinates before sampling the image. Affine/projective transforms, inverse warps, interpolation and invalid regions.",
    "file": "inverse_image_maps.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Mat=std::array<double,9>;using Point=std::array<double,2>;\nstd::optional<Point> map(const Mat& h,Point p) {\n    double w=h[6]*p[0]+h[7]*p[1]+h[8];\n    if(std::abs(w)<1e-10)return std::nullopt;\n    return Point{(h[0]*p[0]+h[1]*p[1]+h[2])/w,(h[3]*p[0]+h[4]*p[1]+h[5])/w};\n}\nstd::optional<Mat> inverse(const Mat& a) {\n    Mat c{a[4]*a[8]-a[5]*a[7],a[2]*a[7]-a[1]*a[8],a[1]*a[5]-a[2]*a[4],\n          a[5]*a[6]-a[3]*a[8],a[0]*a[8]-a[2]*a[6],a[2]*a[3]-a[0]*a[5],\n          a[3]*a[7]-a[4]*a[6],a[1]*a[6]-a[0]*a[7],a[0]*a[4]-a[1]*a[3]};\n    double det=a[0]*c[0]+a[1]*c[3]+a[2]*c[6];\n    if(std::abs(det)<1e-10)return std::nullopt;\n    for(double& v:c)v/=det;\n    return c;\n}\nint main() {\n    Mat h{1,0,2,0,1,1,.1,0,1};auto q=map(h,{2,1});auto inv=inverse(h);\n    if(!q||!inv)return 1;\n    auto back=map(*inv,*q);if(!back)return 1;\n    std::cout<<std::fixed<<std::setprecision(6);\n    std::cout<<\"project \"<<(*q)[0]<<' '<<(*q)[1]<<'\\n';\n    std::cout<<\"roundtrip \"<<(*back)[0]<<' '<<(*back)[1]<<'\\n';\n    double a=.25,b=.5;\n    std::cout<<\"bilinear \"<<a*(1-b)*10+(1-a)*b*20+a*b*30<<'\\n';\n    std::cout<<\"invalid \"<<(!map(h,{-10,0}))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Point transforms map locations. Image warps sample a destination grid through the inverse map. State matrix direction, axis convention, output size, interpolation and border. Divide homogeneous coordinates by w; reject singular or near-horizon mappings.</p>",
    "understand": "<h3>Analogy: fill each seat from a seating plan</h3><p>Each destination seat asks the inverse plan which source position supplies its value. Sending source pixels forward can leave empty seats or collide at one destination. The analogy stops at interpolation: a pixel can blend samples. Warping never invents genuinely unseen scene detail.</p><h3>Homogeneous coordinates</h3><p>Use column vectors p=[x,y,1]ᵀ. An affine matrix has last row[0,0,1] and represents translation, rotation, scale, shear or combinations. A projective3×3 H gives[u,v,w]ᵀ=Hp and Euclidean output(u/w,v/w). Multiplying all H entries by the same nonzero scale leaves the mapping unchanged. State source/destination frames, axes and units; the matrix alone does not explain its intended direction.</p><h3>Affine versus projective geometry</h3><p>Affine maps preserve parallel lines; projective maps preserve lines but may send parallel lines toward a vanishing point. Neither describes arbitrary nonrigid motion. A homography from a planar calibration target maps that plane, not metric depth for every object. Distortion needs its own model. Ground-plane bird-eye views stretch vertical vehicles because they are off the plane; a bowl projection deliberately changes the assumed surface. Calibration/surround-view lessons will address those models separately.</p><h3>Composition order</h3><p>With column vectors, applying A then B gives B A p. Translating(1,1) by(2,1) and then scaling by2 gives(6,4); scaling first then translating gives(4,3). Maintain named chains such as image→normalized ray→ground→display. Inversion reverses order. Crop offsets and resize factors belong in that same chain; adding an offset in the wrong frame produces systematic drift that can look like poor calibration.</p><h3>Inverse mapping for dense images</h3><p>Transform point correspondences with the forward matrix. For every destination pixel, use H⁻¹ to locate a source sample, avoiding forward-splat holes. OpenCV warpPerspective normally receives source-to-destination H and inverts it internally. WARP_INVERSE_MAP means the supplied matrix already maps destination to source. Giving an inverse without that flag reverses the intended operation. The native fixture shifts a labeled5×5 grid right2/down1 and verifies equivalent output using the inverse plus the flag.</p><h3>Interpolation and sampling</h3><p>Nearest chooses one sample and preserves categorical labels. Bilinear uses the four surrounding samples with weights(1−a)(1−b),a(1−b),(1−a)b,ab. For[[0,10],[20,30]] at x=.25,y=.5, the result is12.5. Cubic uses a wider neighborhood and can overshoot. Interpolation does not automatically prevent aliasing under strong minification; choose appropriate prefiltering. Native implementations may quantize interpolation coefficients, so arbitrary double arithmetic need not be bitwise identical.</p><h3>Pixel centers, borders and validity</h3><p>This lab uses integer pixel centers, x right, y down. Other resizing or graphics conventions can use half-pixel offsets or normalized coordinates. The output width/height define the canvas independently of H. Samples outside the source need an explicit border or validity mask. A zero-filled invalid region may look like measured black; keep validity when downstream decisions need that distinction. Never bilinearly interpolate class IDs unless the application explicitly defines how to handle categorical information.</p><h3>Horizon, singularity and conditioning</h3><p>Near w=0, projected coordinates grow without bound. Reject or mark them invalid instead of clamping to a plausible pixel. Singular H has no inverse; a nearly singular map amplifies small errors. Four collinear correspondences cannot determine a general homography. Even a numerically valid matrix extrapolates poorly beyond calibration coverage. Check finite results, inverse round trips, coverage, conditioning and independent reprojection error.</p><h3>Worked mapping and validation</h3><p>For H=[[1,0,2],[0,1,1],[.1,0,1]], point(2,1) has numerator(4,2), denominator1.2 and output(3.333333,1.666667). At x=−10 the denominator vanishes. The C++ implementation returns an empty optional for invalid points; it does not require exceptions. Validate identity, integer translation, affine equivalence, homogeneous scaling, subpixel weights and inverse point recovery. GPU implementation must preserve these contracts before profiling; these examples execute CPU OpenCV and small arithmetic only.</p>",
    "deep": "<h3>Analogy: fill each seat from a seating plan</h3><p>Each destination seat asks the inverse plan which source position supplies its value. Sending source pixels forward can leave empty seats or collide at one destination. The analogy stops at interpolation: a pixel can blend samples. Warping never invents genuinely unseen scene detail.</p><h3>Homogeneous coordinates</h3><p>Use column vectors p=[x,y,1]ᵀ. An affine matrix has last row[0,0,1] and represents translation, rotation, scale, shear or combinations. A projective3×3 H gives[u,v,w]ᵀ=Hp and Euclidean output(u/w,v/w). Multiplying all H entries by the same nonzero scale leaves the mapping unchanged. State source/destination frames, axes and units; the matrix alone does not explain its intended direction.</p><h3>Affine versus projective geometry</h3><p>Affine maps preserve parallel lines; projective maps preserve lines but may send parallel lines toward a vanishing point. Neither describes arbitrary nonrigid motion. A homography from a planar calibration target maps that plane, not metric depth for every object. Distortion needs its own model. Ground-plane bird-eye views stretch vertical vehicles because they are off the plane; a bowl projection deliberately changes the assumed surface. Calibration/surround-view lessons will address those models separately.</p><h3>Composition order</h3><p>With column vectors, applying A then B gives B A p. Translating(1,1) by(2,1) and then scaling by2 gives(6,4); scaling first then translating gives(4,3). Maintain named chains such as image→normalized ray→ground→display. Inversion reverses order. Crop offsets and resize factors belong in that same chain; adding an offset in the wrong frame produces systematic drift that can look like poor calibration.</p><h3>Inverse mapping for dense images</h3><p>Transform point correspondences with the forward matrix. For every destination pixel, use H⁻¹ to locate a source sample, avoiding forward-splat holes. OpenCV warpPerspective normally receives source-to-destination H and inverts it internally. WARP_INVERSE_MAP means the supplied matrix already maps destination to source. Giving an inverse without that flag reverses the intended operation. The native fixture shifts a labeled5×5 grid right2/down1 and verifies equivalent output using the inverse plus the flag.</p><h3>Interpolation and sampling</h3><p>Nearest chooses one sample and preserves categorical labels. Bilinear uses the four surrounding samples with weights(1−a)(1−b),a(1−b),(1−a)b,ab. For[[0,10],[20,30]] at x=.25,y=.5, the result is12.5. Cubic uses a wider neighborhood and can overshoot. Interpolation does not automatically prevent aliasing under strong minification; choose appropriate prefiltering. Native implementations may quantize interpolation coefficients, so arbitrary double arithmetic need not be bitwise identical.</p><h3>Pixel centers, borders and validity</h3><p>This lab uses integer pixel centers, x right, y down. Other resizing or graphics conventions can use half-pixel offsets or normalized coordinates. The output width/height define the canvas independently of H. Samples outside the source need an explicit border or validity mask. A zero-filled invalid region may look like measured black; keep validity when downstream decisions need that distinction. Never bilinearly interpolate class IDs unless the application explicitly defines how to handle categorical information.</p><h3>Horizon, singularity and conditioning</h3><p>Near w=0, projected coordinates grow without bound. Reject or mark them invalid instead of clamping to a plausible pixel. Singular H has no inverse; a nearly singular map amplifies small errors. Four collinear correspondences cannot determine a general homography. Even a numerically valid matrix extrapolates poorly beyond calibration coverage. Check finite results, inverse round trips, coverage, conditioning and independent reprojection error.</p><h3>Worked mapping and validation</h3><p>For H=[[1,0,2],[0,1,1],[.1,0,1]], point(2,1) has numerator(4,2), denominator1.2 and output(3.333333,1.666667). At x=−10 the denominator vanishes. The C++ implementation returns an empty optional for invalid points; it does not require exceptions. Validate identity, integer translation, affine equivalence, homogeneous scaling, subpixel weights and inverse point recovery. GPU implementation must preserve these contracts before profiling; these examples execute CPU OpenCV and small arithmetic only.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU OpenCV filtering, morphology, feature matching and geometric transforms. <a href=\"native/cv-foundations/README.md\">Native lab instructions</a> · <a href=\"native/cv-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Predict the mapping of(2,1), the inverse round trip and x=−10 under the example H. Why can a geometrically correct warp still produce false dark regions or invalid segmentation classes?</p><details><summary>Worked answer</summary><p>The point maps to(3.333333,1.666667) and its inverse recovers(2,1) within floating tolerance. x=−10 is invalid. Constant-zero borders conflate absent samples with measured black unless validity is retained. Bilinear class-ID interpolation can create nonexistent labels, so use an appropriate categorical policy.</p></details>",
    "prerequisites": [
      "pixel-neighborhoods"
    ],
    "cards": [
      [
        "Why inverse image mapping?",
        "Every destination pixel requests its source sample, avoiding holes from forward splatting."
      ],
      [
        "Does H×7 change a projected point?",
        "No, after valid homogeneous division."
      ],
      [
        "What does WARP_INVERSE_MAP mean?",
        "The supplied matrix already maps destination coordinates to source coordinates."
      ],
      [
        "Predict the mapping of(2,1), the inverse round trip and x=−10 under the example H. Why can a geometrically correct warp still produce false dark regions or invalid segmentation classes?",
        "The point maps to(3.333333,1.666667) and its inverse recovers(2,1) within floating tolerance. x=−10 is invalid. Constant-zero borders conflate absent samples with measured black unless validity is retained. Bilinear class-ID interpolation can create nonexistent labels, so use an appropriate categorical policy."
      ]
    ],
    "quiz": {
      "q": "The denominator is nearly zero. The correct response is:",
      "options": [
        "Return an invalid sample under a stated tolerance",
        "Clamp to image center",
        "Replace it with one"
      ],
      "answer": 0,
      "why": "A plausible coordinate would hide a geometry failure."
    },
    "sources": [
      [
        "Transform API",
        "https://docs.opencv.org/4.12.0/da/d54/group__imgproc__transform.html"
      ],
      [
        "Calibration geometry",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ],
      [
        "Transform tutorial",
        "https://docs.opencv.org/4.12.0/da/d6e/tutorial_py_geometric_transformations.html"
      ]
    ],
    "scenarios": [
      {
        "id": "inverse-image-maps-trace",
        "title": "Follow the checked calculation",
        "file": "inverse_image_maps.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Mat=std::array<double,9>;using Point=std::array<double,2>;\nstd::optional<Point> map(const Mat& h,Point p) {\n    double w=h[6]*p[0]+h[7]*p[1]+h[8];\n    if(std::abs(w)<1e-10)return std::nullopt;\n    return Point{(h[0]*p[0]+h[1]*p[1]+h[2])/w,(h[3]*p[0]+h[4]*p[1]+h[5])/w};\n}\nstd::optional<Mat> inverse(const Mat& a) {\n    Mat c{a[4]*a[8]-a[5]*a[7],a[2]*a[7]-a[1]*a[8],a[1]*a[5]-a[2]*a[4],\n          a[5]*a[6]-a[3]*a[8],a[0]*a[8]-a[2]*a[6],a[2]*a[3]-a[0]*a[5],\n          a[3]*a[7]-a[4]*a[6],a[1]*a[6]-a[0]*a[7],a[0]*a[4]-a[1]*a[3]};\n    double det=a[0]*c[0]+a[1]*c[3]+a[2]*c[6];\n    if(std::abs(det)<1e-10)return std::nullopt;\n    for(double& v:c)v/=det;\n    return c;\n}\nint main() {\n    Mat h{1,0,2,0,1,1,.1,0,1};auto q=map(h,{2,1});auto inv=inverse(h);\n    if(!q||!inv)return 1;\n    auto back=map(*inv,*q);if(!back)return 1;\n    std::cout<<std::fixed<<std::setprecision(6);\n    std::cout<<\"project \"<<(*q)[0]<<' '<<(*q)[1]<<'\\n';\n    std::cout<<\"roundtrip \"<<(*back)[0]<<' '<<(*back)[1]<<'\\n';\n    double a=.25,b=.5;\n    std::cout<<\"bilinear \"<<a*(1-b)*10+(1-a)*b*20+a*b*30<<'\\n';\n    std::cout<<\"invalid \"<<(!map(h,{-10,0}))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "project 3.333333 1.666667\nroundtrip 2.000000 1.000000\nbilinear 12.500000\ninvalid 1\n",
        "steps": [
          {
            "label": "Project",
            "detail": "Multiply then divide by homogeneous w."
          },
          {
            "label": "Invert",
            "detail": "Check determinant and recover source coordinates."
          },
          {
            "label": "Sample",
            "detail": "Use explicit bilinear weights."
          },
          {
            "label": "Reject",
            "detail": "Return no coordinate at the projective horizon."
          }
        ],
        "frames": [
          {
            "expression": "Project",
            "objects": [
              {
                "name": "State",
                "detail": "Multiply then divide by homogeneous w."
              }
            ]
          },
          {
            "expression": "Invert",
            "objects": [
              {
                "name": "State",
                "detail": "Check determinant and recover source coordinates."
              }
            ]
          },
          {
            "expression": "Sample",
            "objects": [
              {
                "name": "State",
                "detail": "Use explicit bilinear weights."
              }
            ]
          },
          {
            "expression": "Reject",
            "objects": [
              {
                "name": "State",
                "detail": "Return no coordinate at the projective horizon."
              }
            ]
          }
        ]
      }
    ]
  }
]);
