window.STUDIO_DATA.lessons.push(...[
  {
    "id": "motion-and-flow",
    "number": "5",
    "path": 3,
    "subject": "vision",
    "topic": "CV-05",
    "title": "Motion is inferred from changing measurements.",
    "subtitle": "Lucas–Kanade, pyramids, dense flow and confidence checks.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "CV-05 motion-and-flow Motion is inferred from changing measurements. Lucas–Kanade, pyramids, dense flow and confidence checks.",
    "file": "motion_and_flow.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<std::array<double,2>> solve(const std::vector<std::array<double,3>>& rows) {\n    double xx=0,xy=0,yy=0,xb=0,yb=0;\n    for(auto r:rows) {xx+=r[0]*r[0];xy+=r[0]*r[1];yy+=r[1]*r[1];xb+=r[0]*r[2];yb+=r[1]*r[2];}\n    double det=xx*yy-xy*xy;\n    if(det<1e-10)return std::nullopt;\n    return std::array<double,2>{(yy*xb-xy*yb)/det,(xx*yb-xy*xb)/det};\n}\nint main() {\n    auto flow=solve({{1,0,3},{0,1,2},{1,1,5}});\n    if(!flow)return 1;\n    std::cout<<\"flow \"<<(*flow)[0]<<' '<<(*flow)[1]<<'\\n';\n    std::cout<<\"edge_underconstrained \"<<(!solve({{1,0,3},{2,0,6}}))<<'\\n';\n    std::cout<<\"pixels_per_second \"<<6/.020<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Optical flow estimates image displacement, not automatically object speed. Brightness constancy and locally small motion lead to Ix·u + Iy·v + It = 0. A patch supplies enough equations only when its gradient directions constrain both components. Validate status, boundaries and forward/backward agreement.</p>",
    "understand": "<h3>Analogy: following a painted pattern</h3><p>Imagine sliding a transparent copy of one frame until its painted texture lines up with the next. This gives intuition for alignment, but illumination, reflections and occlusion can change the pattern independently of motion. Flow is an image correspondence estimate; metric velocity needs depth, timing and camera-motion reasoning.</p><h3>Brightness constancy and linearization</h3><p>Assume I(x+u,y+v,t+Δt) approximately equals I(x,y,t). A first-order Taylor expansion produces Ix u + Iy v + It = 0 when u,v denote displacement between the selected frames and It is their intensity difference under compatible discretization. If using time derivatives instead, the unknowns have velocity units. Do not mix pixels/frame, pixels/second and meters/second. Large displacement invalidates a single local linearization; exposure changes violate brightness constancy even with zero physical motion.</p><h3>Lucas–Kanade solves a patch problem</h3><p>Stack patch gradients as rows A=[Ix,Iy] and set b=−It. Weighted least squares solves (AᵀWA)δ=AᵀWb. Corners contain gradients in multiple directions; flat patches have little information. Along an edge, motion parallel to the edge is poorly constrained: the aperture problem. Inspect eigenvalues or conditioning rather than dividing by a tiny determinant. The editable C++ solves a small exact system and rejects a rank-deficient edge-only case; the native companion actually executes pyramidal OpenCV LK.</p><h3>Iterate and use a pyramid</h3><p>Warp the second image toward the current estimate, recompute a residual, solve an increment and repeat under a stopping criterion. At a coarser pyramid level, a large full-resolution displacement occupies fewer pixels. Propagate the estimate toward finer scales, multiplying by the scale factor as appropriate. A pyramid expands the useful motion range but may erase thin objects or introduce aliasing; it does not guarantee convergence. State window size, pyramid depth, interpolation, termination and border policy.</p><h3>Sparse and dense flow</h3><p>Sparse LK follows selected points, often corners, returning per-point status and an error measure. Dense methods estimate vectors over an image grid, typically adding smoothness or learned priors. Farneback approximates neighborhoods using polynomial expansions and infers a displacement field; its returned vector is not an independent trustworthy measurement at every pixel. Textureless areas and occlusions remain ambiguous. The reference executes both LK and Farneback on a known (3,2)-pixel translation and evaluates the interior separately from newly exposed borders.</p><h3>Confidence and forward/backward checks</h3><p>Track p from frame A to q in B, then track q back to p′ in A. A large norm(p′−p) suggests inconsistency. Also reject failed status, points outside valid image coverage, insufficient gradient information and implausible changes. Small forward/backward error is not proof: repetitive patterns can agree on the same wrong shift. OpenCV LK error meaning depends on flags, including whether minimum eigenvalues are returned. Read the configured API contract before comparing that field with a threshold.</p><h3>Scene motion and real cameras</h3><p>Ego-motion moves even static scene points. Optical flow also reflects object motion, perspective, rolling shutter, frame drops and timestamp error. A point shifting 6 px over 0.02 s has apparent velocity 300 px/s, not 300 m/s. Depth discontinuities break smoothness assumptions; shadows and specular highlights can move without material motion. In an ADAS pipeline, retain source timestamps, frame identities, coordinate scale and validity rather than forwarding only two floats.</p><h3>Failure diagnosis and evaluation</h3><p>A global displacement error after pyramid changes suggests a missing scale conversion. Good center matches but poor boundaries suggests occlusion or border sampling. Erratic vectors on smooth paint suggest low conditioning. Evaluate endpoint error against known displacement, outlier fraction and forward/backward residual; separate moving objects, occlusions and illumination changes. Do not validate a flow method only by displaying attractive arrows. Our synthetic CPU test demonstrates implementation contracts and controlled accuracy, not road-scene robustness or GPU timing.</p>",
    "deep": "<h3>Analogy: following a painted pattern</h3><p>Imagine sliding a transparent copy of one frame until its painted texture lines up with the next. This gives intuition for alignment, but illumination, reflections and occlusion can change the pattern independently of motion. Flow is an image correspondence estimate; metric velocity needs depth, timing and camera-motion reasoning.</p><h3>Brightness constancy and linearization</h3><p>Assume I(x+u,y+v,t+Δt) approximately equals I(x,y,t). A first-order Taylor expansion produces Ix u + Iy v + It = 0 when u,v denote displacement between the selected frames and It is their intensity difference under compatible discretization. If using time derivatives instead, the unknowns have velocity units. Do not mix pixels/frame, pixels/second and meters/second. Large displacement invalidates a single local linearization; exposure changes violate brightness constancy even with zero physical motion.</p><h3>Lucas–Kanade solves a patch problem</h3><p>Stack patch gradients as rows A=[Ix,Iy] and set b=−It. Weighted least squares solves (AᵀWA)δ=AᵀWb. Corners contain gradients in multiple directions; flat patches have little information. Along an edge, motion parallel to the edge is poorly constrained: the aperture problem. Inspect eigenvalues or conditioning rather than dividing by a tiny determinant. The editable C++ solves a small exact system and rejects a rank-deficient edge-only case; the native companion actually executes pyramidal OpenCV LK.</p><h3>Iterate and use a pyramid</h3><p>Warp the second image toward the current estimate, recompute a residual, solve an increment and repeat under a stopping criterion. At a coarser pyramid level, a large full-resolution displacement occupies fewer pixels. Propagate the estimate toward finer scales, multiplying by the scale factor as appropriate. A pyramid expands the useful motion range but may erase thin objects or introduce aliasing; it does not guarantee convergence. State window size, pyramid depth, interpolation, termination and border policy.</p><h3>Sparse and dense flow</h3><p>Sparse LK follows selected points, often corners, returning per-point status and an error measure. Dense methods estimate vectors over an image grid, typically adding smoothness or learned priors. Farneback approximates neighborhoods using polynomial expansions and infers a displacement field; its returned vector is not an independent trustworthy measurement at every pixel. Textureless areas and occlusions remain ambiguous. The reference executes both LK and Farneback on a known (3,2)-pixel translation and evaluates the interior separately from newly exposed borders.</p><h3>Confidence and forward/backward checks</h3><p>Track p from frame A to q in B, then track q back to p′ in A. A large norm(p′−p) suggests inconsistency. Also reject failed status, points outside valid image coverage, insufficient gradient information and implausible changes. Small forward/backward error is not proof: repetitive patterns can agree on the same wrong shift. OpenCV LK error meaning depends on flags, including whether minimum eigenvalues are returned. Read the configured API contract before comparing that field with a threshold.</p><h3>Scene motion and real cameras</h3><p>Ego-motion moves even static scene points. Optical flow also reflects object motion, perspective, rolling shutter, frame drops and timestamp error. A point shifting 6 px over 0.02 s has apparent velocity 300 px/s, not 300 m/s. Depth discontinuities break smoothness assumptions; shadows and specular highlights can move without material motion. In an ADAS pipeline, retain source timestamps, frame identities, coordinate scale and validity rather than forwarding only two floats.</p><h3>Failure diagnosis and evaluation</h3><p>A global displacement error after pyramid changes suggests a missing scale conversion. Good center matches but poor boundaries suggests occlusion or border sampling. Erratic vectors on smooth paint suggest low conditioning. Evaluate endpoint error against known displacement, outlier fraction and forward/backward residual; separate moving objects, occlusions and illumination changes. Do not validate a flow method only by displaying attractive arrows. Our synthetic CPU test demonstrates implementation contracts and controlled accuracy, not road-scene robustness or GPU timing.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU optical flow, triangulation/calibration, point-cloud registration, detection contracts and tracking calculations. <a href=\"native/cv-motion/README.md\">Native lab instructions</a> · <a href=\"native/cv-motion/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Solve A=[[1,0],[0,1],[1,1]], b=[3,2,5]. Replace A by gradients only along x. Convert a 6-pixel shift over 20 ms to image velocity. Why can a forward/backward check still accept a wrong match?</p><details><summary>Worked answer</summary><p>The full-rank solution is (3,2). Edge-only x gradients leave y motion undetermined, so reject rather than invent v=0. 6/0.020=300 px/s. Repeated identical patterns can produce a consistent but wrong round trip; geometry, motion bounds and texture checks provide additional evidence.</p></details>",
    "prerequisites": [
      "features-and-consensus"
    ],
    "cards": [
      [
        "What is the aperture problem?",
        "An edge patch cannot constrain motion along the edge well."
      ],
      [
        "Does dense mean reliable everywhere?",
        "No. Dense output still contains ambiguous, occluded and low-texture regions."
      ],
      [
        "Why keep timestamps?",
        "Displacement becomes velocity only with the actual frame interval."
      ],
      [
        "Solve A=[[1,0],[0,1],[1,1]], b=[3,2,5]. Replace A by gradients only along x. Convert a 6-pixel shift over 20 ms to image velocity. Why can a forward/backward check still accept a wrong match?",
        "The full-rank solution is (3,2). Edge-only x gradients leave y motion undetermined, so reject rather than invent v=0. 6/0.020=300 px/s. Repeated identical patterns can produce a consistent but wrong round trip; geometry, motion bounds and texture checks provide additional evidence."
      ]
    ],
    "quiz": {
      "q": "A patch has gradients only along x. What is observable?",
      "options": [
        "The x component; y is underconstrained",
        "Both components exactly",
        "Only metric speed"
      ],
      "answer": 0,
      "why": "One gradient direction cannot constrain two motion components."
    },
    "sources": [
      [
        "OpenCV flow API",
        "https://docs.opencv.org/4.12.0/dc/d6b/group__video__track.html"
      ],
      [
        "Optical flow tutorial",
        "https://docs.opencv.org/4.12.0/d4/dee/tutorial_optical_flow.html"
      ],
      [
        "Lucas–Kanade original",
        "https://ijcai.org/proceedings/1981/127"
      ]
    ],
    "scenarios": [
      {
        "id": "motion-and-flow-trace",
        "title": "Follow the checked calculation",
        "file": "motion_and_flow.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<std::array<double,2>> solve(const std::vector<std::array<double,3>>& rows) {\n    double xx=0,xy=0,yy=0,xb=0,yb=0;\n    for(auto r:rows) {xx+=r[0]*r[0];xy+=r[0]*r[1];yy+=r[1]*r[1];xb+=r[0]*r[2];yb+=r[1]*r[2];}\n    double det=xx*yy-xy*xy;\n    if(det<1e-10)return std::nullopt;\n    return std::array<double,2>{(yy*xb-xy*yb)/det,(xx*yb-xy*xb)/det};\n}\nint main() {\n    auto flow=solve({{1,0,3},{0,1,2},{1,1,5}});\n    if(!flow)return 1;\n    std::cout<<\"flow \"<<(*flow)[0]<<' '<<(*flow)[1]<<'\\n';\n    std::cout<<\"edge_underconstrained \"<<(!solve({{1,0,3},{2,0,6}}))<<'\\n';\n    std::cout<<\"pixels_per_second \"<<6/.020<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "flow 3 2\nedge_underconstrained 1\npixels_per_second 300\n",
        "steps": [
          {
            "label": "Build",
            "detail": "Collect gradient rows and temporal residuals."
          },
          {
            "label": "Condition",
            "detail": "Reject rank loss."
          },
          {
            "label": "Solve",
            "detail": "Estimate the two motion components."
          },
          {
            "label": "Interpret",
            "detail": "Convert units using measured time."
          }
        ],
        "frames": [
          {
            "expression": "Build",
            "objects": [
              {
                "name": "State",
                "detail": "Collect gradient rows and temporal residuals."
              }
            ]
          },
          {
            "expression": "Condition",
            "objects": [
              {
                "name": "State",
                "detail": "Reject rank loss."
              }
            ]
          },
          {
            "expression": "Solve",
            "objects": [
              {
                "name": "State",
                "detail": "Estimate the two motion components."
              }
            ]
          },
          {
            "expression": "Interpret",
            "objects": [
              {
                "name": "State",
                "detail": "Convert units using measured time."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "stereo-and-depth",
    "number": "6",
    "path": 3,
    "subject": "vision",
    "topic": "CV-06",
    "title": "A small disparity error can become a large depth error.",
    "subtitle": "Rectification, correspondence, triangulation, uncertainty and occlusion.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "CV-06 stereo-and-depth A small disparity error can become a large depth error. Rectification, correspondence, triangulation, uncertainty and occlusion.",
    "file": "stereo_and_depth.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Depth {double z,sigma;};\nstd::optional<Depth> estimate(double f,double baseline,double disparity,double sd) {\n    if(!(f>0&&baseline>0&&disparity>0&&sd>=0))return std::nullopt;\n    return Depth{f*baseline/disparity,f*baseline*sd/(disparity*disparity)};\n}\nint main() {\n    std::cout<<std::fixed<<std::setprecision(3);\n    for(double d:{20.,5.}) {auto v=estimate(200,.2,d,.5);if(!v)return 1;std::cout<<\"disparity \"<<d<<\" depth \"<<v->z<<\" sigma \"<<v->sigma<<'\\n';}\n    std::cout<<\"raw320_pixels \"<<320/16.0<<'\\n';\n    std::cout<<\"invalid_zero \"<<(!estimate(200,.2,0,.5))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>For a rectified parallel pair with aligned principal points, Z=fB/d, where d=x_left−x_right, f is pixels and B is meters. Rectification aligns epipolar lines; it does not solve matching. Invalid, occluded or near-zero disparity must not become a confident range.</p>",
    "understand": "<h3>Analogy: two eyes and a nearby finger</h3><p>A nearby finger appears to shift more between eyes than a distant object. That shift explains disparity intuitively. The analogy assumes both views identify the same point and share a calibrated geometry; reflections, repeated texture or unsynchronized motion can violate those requirements.</p><h3>Frames, baseline and epipolar geometry</h3><p>Two camera centers and a 3D point define an epipolar plane. Its intersection with each image is an epipolar line. General correspondences lie on those lines; rectification warps the views so corresponding rows align for a horizontal stereo setup. Intrinsics, distortion and relative rotation/translation define the rectification. Baseline B is the distance between centers, in the unit used for translation. Wrong extrinsic direction or millimeters interpreted as meters produces plausible but badly scaled depth.</p><h3>Derive metric depth</h3><p>In an ideal rectified pair with equal focal lengths and aligned principal points, xL=fX/Z+cx and xR=f(X−B)/Z+cx. Subtraction gives d=fB/Z, hence Z=fB/d. Use the rectified focal length, not an unrelated original lens number in millimeters. If principal points differ, account for their offset or use the calibrated projection/Q matrices. For f=200 px and B=.2 m, disparities 20,10,5 px correspond to depths 2,4,8 m. Zero disparity is a limiting case, not a finite measured depth.</p><h3>Matching and SGBM</h3><p>Local methods compare windows along an epipolar line. Semi-global matching aggregates costs along multiple paths while penalizing disparity changes; texture, uniqueness and smoothness all influence the result. Foreground/background boundaries can be oversmoothed. OpenCV StereoSGBM produces signed fixed-point disparity scaled by 16; convert to pixels before using depth formulas and interpret its invalid-disparity convention. The native synthetic pair has a known 8-pixel disparity and checks the actual SGBM output in a valid interior region.</p><h3>Triangulation beyond the simplified formula</h3><p>Given calibrated projection matrices P1 and P2 and matched points, solve for the homogeneous 3D point satisfying both projections. Divide by the homogeneous fourth coordinate, check finiteness and positive depth in the relevant cameras, and evaluate reprojection residual. Near-parallel rays make triangulation ill-conditioned. The native companion runs OpenCV triangulatePoints and compares reconstructed coordinates with known meter-valued points; it also checks rectification and row alignment.</p><h3>Uncertainty grows with distance</h3><p>Differentiating gives ∂Z/∂d=−fB/d². For small disparity uncertainty σd, σZ≈fB σd/d² when other errors are neglected. With fB=40 and σd=.5 px, d=20 gives σZ=.05 m; d=5 gives .8 m. Baseline/calibration/timing errors add other uncertainty and may be systematic. Increasing baseline can improve triangulation but also increase occlusion and reduce overlap; it is a design trade-off, not a free improvement.</p><h3>Occlusion and validity</h3><p>A surface visible in one camera may be hidden in the other. Repeated patterns, low texture, saturation and reflective surfaces can also yield false correspondence. Use left-right consistency, confidence/uniqueness checks, valid rectification regions and explicit invalid masks. Never fill missing disparity with zero and then divide; never confuse an interpolated visualization with a measured depth. Preserve uncertainty when forwarding a point cloud or obstacle distance.</p><h3>Real-time failure analysis</h3><p>Incorrect vertical alignment points to calibration/rectification or rolling-shutter motion. Depth off by a factor of 16 suggests fixed-point disparity conversion. A fixed scale error suggests baseline units or focal scaling after resize. Moving objects distorted between views suggest timestamp mismatch. Evaluate depth error by range and occlusion slice, invalid fraction and reprojection consistency. Synthetic geometric parity does not validate a real stereo rig in rain, glare or vibration.</p>",
    "deep": "<h3>Analogy: two eyes and a nearby finger</h3><p>A nearby finger appears to shift more between eyes than a distant object. That shift explains disparity intuitively. The analogy assumes both views identify the same point and share a calibrated geometry; reflections, repeated texture or unsynchronized motion can violate those requirements.</p><h3>Frames, baseline and epipolar geometry</h3><p>Two camera centers and a 3D point define an epipolar plane. Its intersection with each image is an epipolar line. General correspondences lie on those lines; rectification warps the views so corresponding rows align for a horizontal stereo setup. Intrinsics, distortion and relative rotation/translation define the rectification. Baseline B is the distance between centers, in the unit used for translation. Wrong extrinsic direction or millimeters interpreted as meters produces plausible but badly scaled depth.</p><h3>Derive metric depth</h3><p>In an ideal rectified pair with equal focal lengths and aligned principal points, xL=fX/Z+cx and xR=f(X−B)/Z+cx. Subtraction gives d=fB/Z, hence Z=fB/d. Use the rectified focal length, not an unrelated original lens number in millimeters. If principal points differ, account for their offset or use the calibrated projection/Q matrices. For f=200 px and B=.2 m, disparities 20,10,5 px correspond to depths 2,4,8 m. Zero disparity is a limiting case, not a finite measured depth.</p><h3>Matching and SGBM</h3><p>Local methods compare windows along an epipolar line. Semi-global matching aggregates costs along multiple paths while penalizing disparity changes; texture, uniqueness and smoothness all influence the result. Foreground/background boundaries can be oversmoothed. OpenCV StereoSGBM produces signed fixed-point disparity scaled by 16; convert to pixels before using depth formulas and interpret its invalid-disparity convention. The native synthetic pair has a known 8-pixel disparity and checks the actual SGBM output in a valid interior region.</p><h3>Triangulation beyond the simplified formula</h3><p>Given calibrated projection matrices P1 and P2 and matched points, solve for the homogeneous 3D point satisfying both projections. Divide by the homogeneous fourth coordinate, check finiteness and positive depth in the relevant cameras, and evaluate reprojection residual. Near-parallel rays make triangulation ill-conditioned. The native companion runs OpenCV triangulatePoints and compares reconstructed coordinates with known meter-valued points; it also checks rectification and row alignment.</p><h3>Uncertainty grows with distance</h3><p>Differentiating gives ∂Z/∂d=−fB/d². For small disparity uncertainty σd, σZ≈fB σd/d² when other errors are neglected. With fB=40 and σd=.5 px, d=20 gives σZ=.05 m; d=5 gives .8 m. Baseline/calibration/timing errors add other uncertainty and may be systematic. Increasing baseline can improve triangulation but also increase occlusion and reduce overlap; it is a design trade-off, not a free improvement.</p><h3>Occlusion and validity</h3><p>A surface visible in one camera may be hidden in the other. Repeated patterns, low texture, saturation and reflective surfaces can also yield false correspondence. Use left-right consistency, confidence/uniqueness checks, valid rectification regions and explicit invalid masks. Never fill missing disparity with zero and then divide; never confuse an interpolated visualization with a measured depth. Preserve uncertainty when forwarding a point cloud or obstacle distance.</p><h3>Real-time failure analysis</h3><p>Incorrect vertical alignment points to calibration/rectification or rolling-shutter motion. Depth off by a factor of 16 suggests fixed-point disparity conversion. A fixed scale error suggests baseline units or focal scaling after resize. Moving objects distorted between views suggest timestamp mismatch. Evaluate depth error by range and occlusion slice, invalid fraction and reprojection consistency. Synthetic geometric parity does not validate a real stereo rig in rain, glare or vibration.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU optical flow, triangulation/calibration, point-cloud registration, detection contracts and tracking calculations. <a href=\"native/cv-motion/README.md\">Native lab instructions</a> · <a href=\"native/cv-motion/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compute Z and σZ for f=200 px, B=.2 m, σd=.5 px at d=20 and d=5. Explain the error from using SGBM raw value 320 directly as pixels. What should happen for d≤0 under this positive-disparity example?</p><details><summary>Worked answer</summary><p>At20 px: Z=2 m and σZ=.05 m. At5 px: Z=8 m and σZ=.8 m. Raw320 represents20 px; treating it as320 makes depth16 times too small. Reject nonpositive disparity under this fixture contract; a different calibrated convention must be handled explicitly rather than silently clamped.</p></details>",
    "prerequisites": [
      "inverse-image-maps"
    ],
    "cards": [
      [
        "Does rectification compute depth?",
        "No. It simplifies correspondence geometry; matching and triangulation remain."
      ],
      [
        "Why does distant depth get uncertain?",
        "Disparity shrinks, and depth sensitivity grows as 1/d²."
      ],
      [
        "Which focal length belongs in fB/d?",
        "The focal length in pixels of the rectified coordinate system."
      ],
      [
        "Compute Z and σZ for f=200 px, B=.2 m, σd=.5 px at d=20 and d=5. Explain the error from using SGBM raw value 320 directly as pixels. What should happen for d≤0 under this positive-disparity example?",
        "At20 px: Z=2 m and σZ=.05 m. At5 px: Z=8 m and σZ=.8 m. Raw320 represents20 px; treating it as320 makes depth16 times too small. Reject nonpositive disparity under this fixture contract; a different calibrated convention must be handled explicitly rather than silently clamped."
      ]
    ],
    "quiz": {
      "q": "A depth map is wrong by exactly16×. Inspect first:",
      "options": [
        "Fixed-point disparity scaling",
        "Object class labels",
        "Filesystem permissions"
      ],
      "answer": 0,
      "why": "OpenCV stereo output commonly stores disparity in sixteenth-pixel units."
    },
    "sources": [
      [
        "Stereo and triangulation",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ],
      [
        "StereoSGBM",
        "https://docs.opencv.org/4.12.0/d2/d85/classcv_1_1StereoSGBM.html"
      ],
      [
        "Stereo depth tutorial",
        "https://docs.opencv.org/4.12.0/dd/d53/tutorial_py_depthmap.html"
      ]
    ],
    "scenarios": [
      {
        "id": "stereo-and-depth-trace",
        "title": "Follow the checked calculation",
        "file": "stereo_and_depth.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Depth {double z,sigma;};\nstd::optional<Depth> estimate(double f,double baseline,double disparity,double sd) {\n    if(!(f>0&&baseline>0&&disparity>0&&sd>=0))return std::nullopt;\n    return Depth{f*baseline/disparity,f*baseline*sd/(disparity*disparity)};\n}\nint main() {\n    std::cout<<std::fixed<<std::setprecision(3);\n    for(double d:{20.,5.}) {auto v=estimate(200,.2,d,.5);if(!v)return 1;std::cout<<\"disparity \"<<d<<\" depth \"<<v->z<<\" sigma \"<<v->sigma<<'\\n';}\n    std::cout<<\"raw320_pixels \"<<320/16.0<<'\\n';\n    std::cout<<\"invalid_zero \"<<(!estimate(200,.2,0,.5))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "disparity 20.000 depth 2.000 sigma 0.050\ndisparity 5.000 depth 8.000 sigma 0.800\nraw320_pixels 20.000\ninvalid_zero 1\n",
        "steps": [
          {
            "label": "Align",
            "detail": "Use rectified pixel coordinates."
          },
          {
            "label": "Convert",
            "detail": "Decode raw disparity scale."
          },
          {
            "label": "Triangulate",
            "detail": "Keep baseline units explicit."
          },
          {
            "label": "Propagate",
            "detail": "Compute uncertainty and retain invalidity."
          }
        ],
        "frames": [
          {
            "expression": "Align",
            "objects": [
              {
                "name": "State",
                "detail": "Use rectified pixel coordinates."
              }
            ]
          },
          {
            "expression": "Convert",
            "objects": [
              {
                "name": "State",
                "detail": "Decode raw disparity scale."
              }
            ]
          },
          {
            "expression": "Triangulate",
            "objects": [
              {
                "name": "State",
                "detail": "Keep baseline units explicit."
              }
            ]
          },
          {
            "expression": "Propagate",
            "objects": [
              {
                "name": "State",
                "detail": "Compute uncertainty and retain invalidity."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "calibration-and-surround",
    "number": "7",
    "path": 3,
    "subject": "vision",
    "topic": "CV-07",
    "title": "A seamless picture begins with consistent geometry.",
    "subtitle": "Intrinsics, distortion, extrinsics, ground/bowl maps, seams and blending.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "CV-07 calibration-and-surround A seamless picture begins with consistent geometry. Intrinsics, distortion, extrinsics, ground/bowl maps, seams and blending.",
    "file": "calibration_and_surround.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> project_u(double x,double y,double curvature) {\n    double z=curvature*(x*x+y*y),zc=3-z;\n    if(zc<=1e-9)return std::nullopt;\n    return 600*x/zc+320;\n}\nstd::optional<double> blend(double a,double b,double wa,double wb) {\n    if(wa<0||wb<0||wa+wb<=0)return std::nullopt;\n    return (wa*a+wb*b)/(wa+wb);\n}\nint main() {\n    std::cout<<std::fixed<<std::setprecision(3);\n    for(double c:{0.,.1}) {auto u=project_u(2,0,c);if(!u)return 1;std::cout<<\"curvature \"<<c<<\" u \"<<*u<<'\\n';}\n    std::cout<<\"blend \"<<*blend(100,140,.25,.75)<<'\\n';\n    std::cout<<\"corrected \"<<*blend(100,140*(100./140),.25,.75)<<'\\n';\n    std::cout<<\"empty_overlap \"<<(!blend(100,140,0,0))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Calibration estimates the camera model; surround view samples camera images onto an assumed surface. Keep coordinate frames, projection model, timestamps, valid masks and exposure handling explicit. Blending hides some appearance seams but cannot repair wrong geometry or parallax.</p>",
    "understand": "<h3>Analogy: survey before wallpaper</h3><p>Before placing several photographs around a room, survey where each camera stood and how its lens bent the view. Wallpaper blending can hide brightness differences, but cannot move a wrongly surveyed doorway into place. Likewise, a smooth seam is not evidence of correct spatial alignment.</p><h3>Intrinsic and extrinsic parameters</h3><p>Intrinsics K contain focal lengths in pixels and principal point; distortion parameters model lens departures from the ideal projection. Extrinsics map coordinates between frames. In Xc=R Xw+t, t is not automatically the camera center in world coordinates; the center is −Rᵀt. Document axis directions, handedness and length units. A calibration at one resolution must be adjusted consistently after crop/resize; changing principal point and focal scale is not optional bookkeeping.</p><h3>Collect informative calibration views</h3><p>Use a known target with accurate dimensions, visible corners across the image and varied tilt/depth. Repeated front-facing central views poorly constrain some parameters. Keep target flatness, detection quality, focus and resolution consistent. Optimize reprojection error, then inspect per-view/per-region residuals and held-out views rather than trusting one RMS number. The native reference projects a synthetic planar grid through known intrinsics at ten poses, fits OpenCV calibration and checks recovered focal lengths. It is a numerical contract test, not calibration of a physical fisheye rig.</p><h3>Pinhole and fisheye are different models</h3><p>A common pinhole distortion model uses radial/tangential terms on normalized coordinates. OpenCV fisheye uses angular distortion: θ=atan(r), θd=θ(1+k1θ²+k2θ⁴+k3θ⁶+k4θ⁸), then maps the direction back to pixels. Parameters from one model are not interchangeable with the other. Undistortion depends on the chosen output K and coverage trade-off. The native fixture distorts and undistorts known normalized fisheye points; it does not claim all lens angles invert reliably or that a zero coefficient fisheye is identical to a pinhole projection.</p><h3>Build an inverse sampling map</h3><p>For each destination surface point, transform it into the selected camera frame, project through the correct lens model and sample the camera image. Reject points behind the camera, outside the input, near singular directions or in masked vehicle regions. Precompute static maps when calibration and output surface are fixed, but retain source stride/format and validity. For a planar ground surface, a homography may suffice under compatible geometry; a curved surface generally needs per-point projection.</p><h3>Bird-eye versus a bowl surface</h3><p>A bird-eye ground plane makes ground markings align but stretches vertical objects. A bowl surface, for example z=a x²+b y² in a declared world frame, raises distant display samples to alter the visual presentation. The choice is a rendering assumption, not measured scene depth. Our illustrative downward-facing camera uses Xc=X, Yc=−Y, Zc=3−Z; with a=b=.1, sample(2,0) has height .4 and projects differently from the flat ground. A real four-camera surround view requires calibrated poses and the actual fisheye model for every camera.</p><h3>Seams, exposure and blending</h3><p>Choose seams inside valid overlap while avoiding important moving objects when possible. Feathering normalizes weights: output=Σwi Ii / Σwi, with no result when the denominator is zero. Multi-band blending can reduce low-frequency brightness seams but does not fix inconsistent moving edges. Exposure/gain compensation should use suitable overlap statistics, handle clipping and avoid chasing transient objects. For values100 and140 with weights.25/.75, blending yields130; correcting the second camera gain to100/140 yields100. These are scalar examples, not an automatic color-calibration algorithm.</p><h3>Synchronize before judging the seam</h3><p>Unsynchronized captures make a moving person appear twice even with perfect static calibration. Rolling shutter, dropped frames, temperature-induced pose change, vibration and auto-exposure differences can create time-varying seams. Carry timestamp and frame-group identity through V4L2/DMABUF, preprocessing and render paths. Zero-copy preserves ownership efficiency, not geometric correctness. Evaluate ground alignment, object duplication, valid coverage and temporal stability separately.</p><h3>Failure diagnosis and practical review</h3><p>Curved lines after correction: inspect lens model/order and output K. Global shifts after resize: inspect focal/principal-point scaling. Ground aligns but vehicles split: inspect off-plane parallax and synchronization. Brightness seam only: inspect exposure and color response. A surface map must have units, frame directions, sample validity and versioned calibration. Keep projection correctness separate from GPU optimization and rendered appearance. This lesson supplies actual synthetic calibration and bounded surface/blend arithmetic; physical four-camera stitching remains a later device exercise.</p>",
    "deep": "<h3>Analogy: survey before wallpaper</h3><p>Before placing several photographs around a room, survey where each camera stood and how its lens bent the view. Wallpaper blending can hide brightness differences, but cannot move a wrongly surveyed doorway into place. Likewise, a smooth seam is not evidence of correct spatial alignment.</p><h3>Intrinsic and extrinsic parameters</h3><p>Intrinsics K contain focal lengths in pixels and principal point; distortion parameters model lens departures from the ideal projection. Extrinsics map coordinates between frames. In Xc=R Xw+t, t is not automatically the camera center in world coordinates; the center is −Rᵀt. Document axis directions, handedness and length units. A calibration at one resolution must be adjusted consistently after crop/resize; changing principal point and focal scale is not optional bookkeeping.</p><h3>Collect informative calibration views</h3><p>Use a known target with accurate dimensions, visible corners across the image and varied tilt/depth. Repeated front-facing central views poorly constrain some parameters. Keep target flatness, detection quality, focus and resolution consistent. Optimize reprojection error, then inspect per-view/per-region residuals and held-out views rather than trusting one RMS number. The native reference projects a synthetic planar grid through known intrinsics at ten poses, fits OpenCV calibration and checks recovered focal lengths. It is a numerical contract test, not calibration of a physical fisheye rig.</p><h3>Pinhole and fisheye are different models</h3><p>A common pinhole distortion model uses radial/tangential terms on normalized coordinates. OpenCV fisheye uses angular distortion: θ=atan(r), θd=θ(1+k1θ²+k2θ⁴+k3θ⁶+k4θ⁸), then maps the direction back to pixels. Parameters from one model are not interchangeable with the other. Undistortion depends on the chosen output K and coverage trade-off. The native fixture distorts and undistorts known normalized fisheye points; it does not claim all lens angles invert reliably or that a zero coefficient fisheye is identical to a pinhole projection.</p><h3>Build an inverse sampling map</h3><p>For each destination surface point, transform it into the selected camera frame, project through the correct lens model and sample the camera image. Reject points behind the camera, outside the input, near singular directions or in masked vehicle regions. Precompute static maps when calibration and output surface are fixed, but retain source stride/format and validity. For a planar ground surface, a homography may suffice under compatible geometry; a curved surface generally needs per-point projection.</p><h3>Bird-eye versus a bowl surface</h3><p>A bird-eye ground plane makes ground markings align but stretches vertical objects. A bowl surface, for example z=a x²+b y² in a declared world frame, raises distant display samples to alter the visual presentation. The choice is a rendering assumption, not measured scene depth. Our illustrative downward-facing camera uses Xc=X, Yc=−Y, Zc=3−Z; with a=b=.1, sample(2,0) has height .4 and projects differently from the flat ground. A real four-camera surround view requires calibrated poses and the actual fisheye model for every camera.</p><h3>Seams, exposure and blending</h3><p>Choose seams inside valid overlap while avoiding important moving objects when possible. Feathering normalizes weights: output=Σwi Ii / Σwi, with no result when the denominator is zero. Multi-band blending can reduce low-frequency brightness seams but does not fix inconsistent moving edges. Exposure/gain compensation should use suitable overlap statistics, handle clipping and avoid chasing transient objects. For values100 and140 with weights.25/.75, blending yields130; correcting the second camera gain to100/140 yields100. These are scalar examples, not an automatic color-calibration algorithm.</p><h3>Synchronize before judging the seam</h3><p>Unsynchronized captures make a moving person appear twice even with perfect static calibration. Rolling shutter, dropped frames, temperature-induced pose change, vibration and auto-exposure differences can create time-varying seams. Carry timestamp and frame-group identity through V4L2/DMABUF, preprocessing and render paths. Zero-copy preserves ownership efficiency, not geometric correctness. Evaluate ground alignment, object duplication, valid coverage and temporal stability separately.</p><h3>Failure diagnosis and practical review</h3><p>Curved lines after correction: inspect lens model/order and output K. Global shifts after resize: inspect focal/principal-point scaling. Ground aligns but vehicles split: inspect off-plane parallax and synchronization. Brightness seam only: inspect exposure and color response. A surface map must have units, frame directions, sample validity and versioned calibration. Keep projection correctness separate from GPU optimization and rendered appearance. This lesson supplies actual synthetic calibration and bounded surface/blend arithmetic; physical four-camera stitching remains a later device exercise.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU optical flow, triangulation/calibration, point-cloud registration, detection contracts and tracking calculations. <a href=\"native/cv-motion/README.md\">Native lab instructions</a> · <a href=\"native/cv-motion/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>With Xc=X,Yc=−Y,Zc=3−Z, fx=600,cx=320 and bowl z=.1(x²+y²), compare u for world(2,0) on ground and bowl. Blend100/140 using.25/.75, then gain-correct the second value. Explain why blending cannot remove a duplicated pedestrian.</p><details><summary>Worked answer</summary><p>Ground u=600×2/3+320=720. Bowl height=.4, so u=600×2/2.6+320≈781.538. The blend is130; gain100/140 makes both values100. A duplicated pedestrian is a geometry/timing/parallax problem, not merely a brightness difference.</p></details>",
    "prerequisites": [
      "inverse-image-maps"
    ],
    "cards": [
      [
        "Is translation t the camera center?",
        "For Xc=RXw+t, the world camera center is −Rᵀt."
      ],
      [
        "Does a bowl reconstruct 3D depth?",
        "No. It is an assumed display surface."
      ],
      [
        "Can feathering fix parallax?",
        "No. It mixes samples; inconsistent geometry can remain as ghosting."
      ],
      [
        "With Xc=X,Yc=−Y,Zc=3−Z, fx=600,cx=320 and bowl z=.1(x²+y²), compare u for world(2,0) on ground and bowl. Blend100/140 using.25/.75, then gain-correct the second value. Explain why blending cannot remove a duplicated pedestrian.",
        "Ground u=600×2/3+320=720. Bowl height=.4, so u=600×2/2.6+320≈781.538. The blend is130; gain100/140 makes both values100. A duplicated pedestrian is a geometry/timing/parallax problem, not merely a brightness difference."
      ]
    ],
    "quiz": {
      "q": "Ground markings align but a moving person is doubled. Inspect:",
      "options": [
        "Synchronization and off-plane parallax",
        "Only the JPEG quality",
        "Only font scaling"
      ],
      "answer": 0,
      "why": "Static plane alignment does not ensure moving 3D object alignment."
    },
    "sources": [
      [
        "Calibration",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ],
      [
        "Fisheye model",
        "https://docs.opencv.org/4.12.0/db/d58/group__calib3d__fisheye.html"
      ],
      [
        "Blenders",
        "https://docs.opencv.org/4.12.0/d9/d46/group__stitching__blend.html"
      ],
      [
        "Exposure compensation",
        "https://docs.opencv.org/4.12.0/dd/dff/group__stitching__exposure.html"
      ]
    ],
    "scenarios": [
      {
        "id": "calibration-and-surround-trace",
        "title": "Follow the checked calculation",
        "file": "calibration_and_surround.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> project_u(double x,double y,double curvature) {\n    double z=curvature*(x*x+y*y),zc=3-z;\n    if(zc<=1e-9)return std::nullopt;\n    return 600*x/zc+320;\n}\nstd::optional<double> blend(double a,double b,double wa,double wb) {\n    if(wa<0||wb<0||wa+wb<=0)return std::nullopt;\n    return (wa*a+wb*b)/(wa+wb);\n}\nint main() {\n    std::cout<<std::fixed<<std::setprecision(3);\n    for(double c:{0.,.1}) {auto u=project_u(2,0,c);if(!u)return 1;std::cout<<\"curvature \"<<c<<\" u \"<<*u<<'\\n';}\n    std::cout<<\"blend \"<<*blend(100,140,.25,.75)<<'\\n';\n    std::cout<<\"corrected \"<<*blend(100,140*(100./140),.25,.75)<<'\\n';\n    std::cout<<\"empty_overlap \"<<(!blend(100,140,0,0))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "curvature 0.000 u 720.000\ncurvature 0.100 u 781.538\nblend 130.000\ncorrected 100.000\nempty_overlap 1\n",
        "steps": [
          {
            "label": "Surface",
            "detail": "Choose the display geometry explicitly."
          },
          {
            "label": "Project",
            "detail": "Transform into a valid camera frame."
          },
          {
            "label": "Weight",
            "detail": "Normalize only valid overlap weights."
          },
          {
            "label": "Diagnose",
            "detail": "Separate geometry, time and exposure errors."
          }
        ],
        "frames": [
          {
            "expression": "Surface",
            "objects": [
              {
                "name": "State",
                "detail": "Choose the display geometry explicitly."
              }
            ]
          },
          {
            "expression": "Project",
            "objects": [
              {
                "name": "State",
                "detail": "Transform into a valid camera frame."
              }
            ]
          },
          {
            "expression": "Weight",
            "objects": [
              {
                "name": "State",
                "detail": "Normalize only valid overlap weights."
              }
            ]
          },
          {
            "expression": "Diagnose",
            "objects": [
              {
                "name": "State",
                "detail": "Separate geometry, time and exposure errors."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "clouds-and-registration",
    "number": "8",
    "path": 3,
    "subject": "vision",
    "topic": "CV-08",
    "title": "A point cloud needs a frame before it needs an algorithm.",
    "subtitle": "Voxel/pillar/range representations, ground, clusters, ICP and 3D boxes.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "CV-08 clouds-and-registration A point cloud needs a frame before it needs an algorithm. Voxel/pillar/range representations, ground, clusters, ICP and 3D boxes.",
    "file": "clouds_and_registration.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main() {\n    const double cell=.5;\n    std::cout<<\"voxel_indices\";\n    for(double x:{-.1,.1,.9,1.1})std::cout<<' '<<int(std::floor(x/cell));\n    std::cout<<'\\n';\n    std::vector<std::array<double,3>> source{{0,0,0},{1,0,0},{0,2,0},{0,0,3}};\n    std::vector<std::array<double,3>> target=source;\n    for(auto& p:target){p[0]+=.4;p[1]-=.2;p[2]+=.1;}\n    std::array<double,3> shift{}; // known correspondences, translation-only fit\n    for(std::size_t i=0;i<source.size();++i)for(int j=0;j<3;++j)\n        shift[j]+=(target[i][j]-source[i][j])/source.size();\n    std::cout<<\"translation \"<<shift[0]<<' '<<shift[1]<<' '<<shift[2]<<'\\n';\n    auto lo=target[0],hi=target[0];\n    for(auto p:target)for(int j=0;j<3;++j){lo[j]=std::min(lo[j],p[j]);hi[j]=std::max(hi[j],p[j]);}\n    std::cout<<\"AABB_extent \"<<hi[0]-lo[0]<<' '<<hi[1]-lo[1]<<' '<<hi[2]-lo[2]<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Point coordinates require a frame, unit and timestamp. Voxelization groups space; clustering groups nearby samples; registration estimates a transform. ICP alternates correspondence and transform fitting and can converge to the wrong local solution. Low residual alone is not proof of correct alignment.</p>",
    "understand": "<h3>Analogy: align two piles of survey pins</h3><p>Two surveys place pins on the same objects from different positions. First make their units and axes compatible, then decide which pins correspond and align the surveys. The analogy misses missing returns, moving objects and sensor noise; real clouds are incomplete observations, not perfect rigid models.</p><h3>Coordinates and sampling</h3><p>A point may contain XYZ, intensity, timestamp and other fields. Record whether axes are sensor, vehicle or world coordinates and whether units are meters. A rotating sensor acquires points at different times, so a moving platform can distort one nominal frame; motion compensation may be required. Finite values, valid range and sensor-specific return confidence should be checked before nearest-neighbor algorithms. Density is not uniform: distant surfaces often have fewer samples.</p><h3>Voxels, pillars and range views</h3><p>For voxel size s and origin o, index each axis with floor((x−o)/s). Truncation toward zero misplaces negative coordinates: x=−.1,s=.5 belongs to voxel−1. Aggregate count, centroid or features instead of assuming the first point represents the cell. A pillar groups horizontal cells while retaining or summarizing height features. A range image organizes by viewing direction and range, with collisions/occlusion handling. These representations trade geometry detail, sparsity and compute differently; none removes the need for coordinate and validity contracts.</p><h3>Ground is a model, not simply low z</h3><p>A horizontal threshold works only for restricted frames and terrain. Plane RANSAC samples triples, rejects collinearity, fits a normal and offset, scores point-to-plane distances, then refines inliers. Orient normals consistently and use gravity or expected slope constraints where appropriate. The largest plane might be a wall. Curbs, ramps and uneven roads violate one global plane. The native fixture separates a known ground plane from elevated outliers; it does not establish real-road ground-removal accuracy.</p><h3>Clustering and neighborhood scale</h3><p>Euclidean clustering connects points within a chosen radius; DBSCAN additionally uses density and noise criteria. A radius that joins one nearby car may fragment distant sparse points or merge adjacent vehicles. Spatial indexes accelerate neighborhood queries but do not change the meaning of the distance. Retain minimum/maximum cluster policies, frame units and density assumptions. Our small fixture has two known radius-connected components; labels are local cluster IDs, not tracked object identities.</p><h3>ICP alternates two imperfect decisions</h3><p>Given an initial transform, find target correspondences, reject distant/outlier pairs, estimate a rigid update and repeat. Point-to-point fitting minimizes squared Euclidean differences. With centered corresponding points, an SVD of cross-covariance yields rotation; enforce determinant+1 to avoid a reflection, then compute translation. Point-to-plane ICP instead penalizes residual along target normals and needs reliable normals. Initialization, overlap and degeneracy dominate success; symmetric objects can admit wrong alignments with low cost.</p><h3>Convergence and evaluation</h3><p>Set correspondence distance, robust weighting, iteration and transform/residual stopping criteria. Inspect overlap/fitness, inlier RMSE, transform plausibility and independent points. A low residual on a tiny selected subset is weak evidence. The native companion runs an explicit NumPy point-to-point ICP loop on a known small 3D rigid transform, checking recovered rotation and translation. It is an executed algorithm, not an Open3D benchmark or a full LiDAR localization system.</p><h3>Boxes in 3D</h3><p>An axis-aligned bounding box uses per-axis min/max in a chosen frame. An oriented box adds orientation; center, extent order, yaw axis, angle units and corner ordering must be specified. PCA axes can flip sign or become unstable on symmetric shapes, so a PCA box is not always a robust object orientation. Ground-plane footprint IoU is not full 3D IoU. Boxes from noisy clusters may include empty space or only the visible portion of an object.</p><h3>Failure diagnosis and deployment</h3><p>Mirrored registration suggests a reflection or handedness error. Scale mismatch suggests units. Alignment that works near the sensor but fails far away suggests timing, calibration or model mismatch. Fragmented clusters suggest density/radius policies. An ICP result that jumps between equivalent poses suggests symmetry or weak initialization. Reduce resolution only after establishing an error budget: coarse voxels can erase small obstacles and change association. Measure GPU/CPU transfer and neighborhood costs separately; these CPU results do not measure target-board performance.</p>",
    "deep": "<h3>Analogy: align two piles of survey pins</h3><p>Two surveys place pins on the same objects from different positions. First make their units and axes compatible, then decide which pins correspond and align the surveys. The analogy misses missing returns, moving objects and sensor noise; real clouds are incomplete observations, not perfect rigid models.</p><h3>Coordinates and sampling</h3><p>A point may contain XYZ, intensity, timestamp and other fields. Record whether axes are sensor, vehicle or world coordinates and whether units are meters. A rotating sensor acquires points at different times, so a moving platform can distort one nominal frame; motion compensation may be required. Finite values, valid range and sensor-specific return confidence should be checked before nearest-neighbor algorithms. Density is not uniform: distant surfaces often have fewer samples.</p><h3>Voxels, pillars and range views</h3><p>For voxel size s and origin o, index each axis with floor((x−o)/s). Truncation toward zero misplaces negative coordinates: x=−.1,s=.5 belongs to voxel−1. Aggregate count, centroid or features instead of assuming the first point represents the cell. A pillar groups horizontal cells while retaining or summarizing height features. A range image organizes by viewing direction and range, with collisions/occlusion handling. These representations trade geometry detail, sparsity and compute differently; none removes the need for coordinate and validity contracts.</p><h3>Ground is a model, not simply low z</h3><p>A horizontal threshold works only for restricted frames and terrain. Plane RANSAC samples triples, rejects collinearity, fits a normal and offset, scores point-to-plane distances, then refines inliers. Orient normals consistently and use gravity or expected slope constraints where appropriate. The largest plane might be a wall. Curbs, ramps and uneven roads violate one global plane. The native fixture separates a known ground plane from elevated outliers; it does not establish real-road ground-removal accuracy.</p><h3>Clustering and neighborhood scale</h3><p>Euclidean clustering connects points within a chosen radius; DBSCAN additionally uses density and noise criteria. A radius that joins one nearby car may fragment distant sparse points or merge adjacent vehicles. Spatial indexes accelerate neighborhood queries but do not change the meaning of the distance. Retain minimum/maximum cluster policies, frame units and density assumptions. Our small fixture has two known radius-connected components; labels are local cluster IDs, not tracked object identities.</p><h3>ICP alternates two imperfect decisions</h3><p>Given an initial transform, find target correspondences, reject distant/outlier pairs, estimate a rigid update and repeat. Point-to-point fitting minimizes squared Euclidean differences. With centered corresponding points, an SVD of cross-covariance yields rotation; enforce determinant+1 to avoid a reflection, then compute translation. Point-to-plane ICP instead penalizes residual along target normals and needs reliable normals. Initialization, overlap and degeneracy dominate success; symmetric objects can admit wrong alignments with low cost.</p><h3>Convergence and evaluation</h3><p>Set correspondence distance, robust weighting, iteration and transform/residual stopping criteria. Inspect overlap/fitness, inlier RMSE, transform plausibility and independent points. A low residual on a tiny selected subset is weak evidence. The native companion runs an explicit NumPy point-to-point ICP loop on a known small 3D rigid transform, checking recovered rotation and translation. It is an executed algorithm, not an Open3D benchmark or a full LiDAR localization system.</p><h3>Boxes in 3D</h3><p>An axis-aligned bounding box uses per-axis min/max in a chosen frame. An oriented box adds orientation; center, extent order, yaw axis, angle units and corner ordering must be specified. PCA axes can flip sign or become unstable on symmetric shapes, so a PCA box is not always a robust object orientation. Ground-plane footprint IoU is not full 3D IoU. Boxes from noisy clusters may include empty space or only the visible portion of an object.</p><h3>Failure diagnosis and deployment</h3><p>Mirrored registration suggests a reflection or handedness error. Scale mismatch suggests units. Alignment that works near the sensor but fails far away suggests timing, calibration or model mismatch. Fragmented clusters suggest density/radius policies. An ICP result that jumps between equivalent poses suggests symmetry or weak initialization. Reduce resolution only after establishing an error budget: coarse voxels can erase small obstacles and change association. Measure GPU/CPU transfer and neighborhood costs separately; these CPU results do not measure target-board performance.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU optical flow, triangulation/calibration, point-cloud registration, detection contracts and tracking calculations. <a href=\"native/cv-motion/README.md\">Native lab instructions</a> · <a href=\"native/cv-motion/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compute voxel indices for x=[−.1,.1,.9,1.1] at s=.5 and origin0. Why can ICP fail from a bad initial pose even with a correct SVD solver? Does an axis-aligned box remain the same after rotating the coordinate frame?</p><details><summary>Worked answer</summary><p>Indices are[−1,0,1,2]. ICP correspondence choices depend on the current pose, so a correct least-squares update can optimize the wrong local matching. An AABB depends on its axes and generally changes extent after frame rotation; transform the object and recompute or use an explicitly oriented box.</p></details>",
    "prerequisites": [
      "features-and-consensus"
    ],
    "cards": [
      [
        "Why floor instead of integer truncation?",
        "Negative coordinates must map to the correct spatial cell."
      ],
      [
        "What does point-to-plane ICP need?",
        "Target surface normals and a valid local alignment assumption."
      ],
      [
        "Does low ICP residual prove localization?",
        "No. Check overlap, degeneracy, plausible motion and independent evidence."
      ],
      [
        "Compute voxel indices for x=[−.1,.1,.9,1.1] at s=.5 and origin0. Why can ICP fail from a bad initial pose even with a correct SVD solver? Does an axis-aligned box remain the same after rotating the coordinate frame?",
        "Indices are[−1,0,1,2]. ICP correspondence choices depend on the current pose, so a correct least-squares update can optimize the wrong local matching. An AABB depends on its axes and generally changes extent after frame rotation; transform the object and recompute or use an explicitly oriented box."
      ]
    ],
    "quiz": {
      "q": "ICP has low error on a small overlap but a huge pose jump. You should:",
      "options": [
        "Inspect overlap, initialization and degeneracy",
        "Accept because RMSE is low",
        "Delete all outliers without inspection"
      ],
      "answer": 0,
      "why": "Residuals need coverage and geometric context."
    },
    "sources": [
      [
        "ICP concepts",
        "https://www.open3d.org/docs/release/tutorial/pipelines/icp_registration.html"
      ],
      [
        "Point cloud operations",
        "https://www.open3d.org/docs/release/tutorial/geometry/pointcloud.html"
      ],
      [
        "Voxel representations",
        "https://www.open3d.org/docs/release/tutorial/geometry/voxelization.html"
      ]
    ],
    "scenarios": [
      {
        "id": "clouds-and-registration-trace",
        "title": "Follow the checked calculation",
        "file": "clouds_and_registration.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main() {\n    const double cell=.5;\n    std::cout<<\"voxel_indices\";\n    for(double x:{-.1,.1,.9,1.1})std::cout<<' '<<int(std::floor(x/cell));\n    std::cout<<'\\n';\n    std::vector<std::array<double,3>> source{{0,0,0},{1,0,0},{0,2,0},{0,0,3}};\n    std::vector<std::array<double,3>> target=source;\n    for(auto& p:target){p[0]+=.4;p[1]-=.2;p[2]+=.1;}\n    std::array<double,3> shift{}; // known correspondences, translation-only fit\n    for(std::size_t i=0;i<source.size();++i)for(int j=0;j<3;++j)\n        shift[j]+=(target[i][j]-source[i][j])/source.size();\n    std::cout<<\"translation \"<<shift[0]<<' '<<shift[1]<<' '<<shift[2]<<'\\n';\n    auto lo=target[0],hi=target[0];\n    for(auto p:target)for(int j=0;j<3;++j){lo[j]=std::min(lo[j],p[j]);hi[j]=std::max(hi[j],p[j]);}\n    std::cout<<\"AABB_extent \"<<hi[0]-lo[0]<<' '<<hi[1]-lo[1]<<' '<<hi[2]-lo[2]<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "voxel_indices -1 0 1 2\ntranslation 0.4 -0.2 0.1\nAABB_extent 1 2 3\n",
        "steps": [
          {
            "label": "Index",
            "detail": "Apply floor in the declared frame."
          },
          {
            "label": "Correspond",
            "detail": "Use known pairs only in this translation exercise."
          },
          {
            "label": "Fit",
            "detail": "Average translation residuals."
          },
          {
            "label": "Bound",
            "detail": "Compute frame-dependent extents."
          }
        ],
        "frames": [
          {
            "expression": "Index",
            "objects": [
              {
                "name": "State",
                "detail": "Apply floor in the declared frame."
              }
            ]
          },
          {
            "expression": "Correspond",
            "objects": [
              {
                "name": "State",
                "detail": "Use known pairs only in this translation exercise."
              }
            ]
          },
          {
            "expression": "Fit",
            "objects": [
              {
                "name": "State",
                "detail": "Average translation residuals."
              }
            ]
          },
          {
            "expression": "Bound",
            "objects": [
              {
                "name": "State",
                "detail": "Compute frame-dependent extents."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "detection-pipeline-contract",
    "number": "9",
    "path": 3,
    "subject": "vision",
    "topic": "PER-01",
    "title": "A detector is a chain of coordinate and score contracts.",
    "subtitle": "Version-scoped YOLO design, preprocessing, decoding, inversion and NMS.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "PER-01 detection-pipeline-contract A detector is a chain of coordinate and score contracts. Version-scoped YOLO design, preprocessing, decoding, inversion and NMS.",
    "file": "detection_pipeline_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Box {double x1,y1,x2,y2,score;int label,id;};\ndouble iou(const Box&a,const Box&b) {\n    double area=std::max(0.,std::min(a.x2,b.x2)-std::max(a.x1,b.x1))*std::max(0.,std::min(a.y2,b.y2)-std::max(a.y1,b.y1));\n    double total=(a.x2-a.x1)*(a.y2-a.y1)+(b.x2-b.x1)*(b.y2-b.y1)-area;\n    return total>0?area/total:0;\n}\nstd::vector<int> nms(std::vector<Box> boxes,bool classAware) {\n    std::stable_sort(boxes.begin(),boxes.end(),[](auto a,auto b){return a.score>b.score;});\n    std::vector<Box> kept;\n    for(auto b:boxes) {bool reject=false;for(auto k:kept)if((!classAware||b.label==k.label)&&iou(b,k)>.5)reject=true;if(!reject)kept.push_back(b);}\n    std::vector<int> ids;for(auto b:kept)ids.push_back(b.id);return ids;\n}\nint main() {\n    std::array<double,4> network{50,165,250,265},pad{0,140,0,140};\n    std::cout<<\"original\";for(int i=0;i<4;++i)std::cout<<' '<<(network[i]-pad[i])/.5;std::cout<<'\\n';\n    std::vector<Box> boxes{{0,0,10,10,.9,0,0},{1,1,11,11,.8,1,1},{30,30,40,40,.7,0,2}};\n    for(bool aware:{false,true}){std::cout<<(aware?\"class_aware\":\"agnostic\");for(int id:nms(boxes,aware))std::cout<<' '<<id;std::cout<<'\\n';}\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Pin the model family/revision and inspect the exported outputs. Keep image format, resize/padding, normalization, layout, box encoding, score semantics and suppression together. A correctly shaped tensor can still be semantically wrong. This lab executes synthetic I/O and postprocessing, not trained YOLO inference.</p>",
    "understand": "<h3>Analogy: a parcel through several addresses</h3><p>A box begins in original-image coordinates, moves to a resized padded canvas, is represented by model-specific numbers, then returns to the original frame. Every address conversion must agree. This analogy stops at learning: a detector may miss or misclassify an object even when all coordinate transforms are correct.</p><h3>Name the version and task</h3><p>YOLO is a family, not one immutable output format. This lesson contrasts original Ultralytics YOLOv5 detection-style anchor/objectness contracts with Ultralytics YOLOv8 detection-style anchor-free split-head contracts. Later variants and exports can differ; YOLOv5u is not the same contract as original YOLOv5. Inspect the actual graph, runtime metadata and implementation revision. Do not identify an output solely from its tensor dimensions or a filename.</p><h3>Graph, head and training relationship</h3><p>A representative YOLOv8 detection design uses a C2f-based feature extractor, multiscale neck with top-down/bottom-up fusion and separate classification/regression branches. Anchor-free here still uses reference points on feature grids; it does not mean coordinates need no decoding. Regression can predict discrete distance distributions whose expectations form left/top/right/bottom distances. Training assignment determines which predictions learn from each ground-truth box; task-aligned assignment combines classification and localization criteria. Classification, box-overlap and distribution focal losses have different roles. Reuse the AI detector-head, feature-pyramid and loss lessons for their arithmetic; this pipeline lesson does not claim to retrain a full YOLO model.</p><h3>Preprocessing contract</h3><p>Capture may be UYVY/NV12/BGR while the model expects RGB. Convert with the correct range and color matrix, resize with a declared interpolation, letterbox with recorded integer dimensions and padding, normalize, and arrange layout/dtype exactly as required. Do not infer true scale only from the ideal floating ratio after integer rounding. Save actual x/y scale and left/top padding for every frame. Batch processing must carry per-image metadata; sharing one transform across different image sizes silently misplaces boxes.</p><h3>A complete letterbox example</h3><p>For1280×720 to640×640 with aspect-preserving scale.5, resized dimensions are640×360 and symmetric top/bottom padding is140. Original xyxy=[100,50,500,250] becomes[50,165,250,265]. Inversion subtracts padding then divides by the corresponding actual scale. Clip only at the intended stage and retain validity. In a real implementation odd residual padding can be asymmetric; store integer left/top rather than reconstructing them from an assumed half.</p><h3>Decode exactly once</h3><p>A raw distance-distribution head needs softmax and expectation per side, conversion relative to its reference point and stride, then conversion to the desired box representation. For probabilities[.1,.2,.3,.4] over bins0..3, the distance expectation is2 feature units. Some exports already decode boxes and apply sigmoid; applying those operations again corrupts predictions. Distinguish xywh from xyxy, normalized from pixel units and channels-first from channels-last. A common YOLOv8-style inference output has box values and class scores without a separate objectness field, while other variants differ.</p><h3>Scores and NMS</h3><p>An objectness×class-probability contract is different from a direct class-score contract. Multiplying a score twice can remove valid detections. After the appropriate score filter, sort candidates and suppress overlapping lower-ranked boxes using the declared IoU rule. Class-aware NMS compares within each class; class-agnostic NMS can suppress overlaps across classes. Specify threshold comparison, tie policy, maximum count and valid box handling. End-to-end/NMS-free model variants must not be forced through an incompatible postprocess. The native test runs actual OpenCV NMS on known synthetic boxes and separately checks per-class survival.</p><h3>Failure diagnosis and evaluation</h3><p>Correct boxes in the padded canvas but shifted overlays suggest inverse-transform errors. Wrong colors with reasonable shapes suggest preprocessing. Extremely tiny boxes suggest normalized/pixel confusion. Missing classes after export suggest score or label mapping. Compare preprocessed tensors, intermediate outputs and decoded boxes using golden inputs. Evaluate AP/recall by class, size, lighting and domain; a few visual examples or postprocess unit checks do not establish detector accuracy. Keep confidence separate from calibrated probability.</p><h3>Deployment boundary</h3><p>Record capture timestamp, preprocessing transform, model checksum/revision, runtime/provider, thresholds and output schema with the frame. Keep preprocessing/inference/postprocess/render latency and queue age separate. The current fixture validates letterbox inversion, a distribution expectation and NMS semantics; no model weights, training run, engine conversion or mAP benchmark is claimed. That boundary prevents a synthetic box demonstration from masquerading as a tested ADAS detector.</p>",
    "deep": "<h3>Analogy: a parcel through several addresses</h3><p>A box begins in original-image coordinates, moves to a resized padded canvas, is represented by model-specific numbers, then returns to the original frame. Every address conversion must agree. This analogy stops at learning: a detector may miss or misclassify an object even when all coordinate transforms are correct.</p><h3>Name the version and task</h3><p>YOLO is a family, not one immutable output format. This lesson contrasts original Ultralytics YOLOv5 detection-style anchor/objectness contracts with Ultralytics YOLOv8 detection-style anchor-free split-head contracts. Later variants and exports can differ; YOLOv5u is not the same contract as original YOLOv5. Inspect the actual graph, runtime metadata and implementation revision. Do not identify an output solely from its tensor dimensions or a filename.</p><h3>Graph, head and training relationship</h3><p>A representative YOLOv8 detection design uses a C2f-based feature extractor, multiscale neck with top-down/bottom-up fusion and separate classification/regression branches. Anchor-free here still uses reference points on feature grids; it does not mean coordinates need no decoding. Regression can predict discrete distance distributions whose expectations form left/top/right/bottom distances. Training assignment determines which predictions learn from each ground-truth box; task-aligned assignment combines classification and localization criteria. Classification, box-overlap and distribution focal losses have different roles. Reuse the AI detector-head, feature-pyramid and loss lessons for their arithmetic; this pipeline lesson does not claim to retrain a full YOLO model.</p><h3>Preprocessing contract</h3><p>Capture may be UYVY/NV12/BGR while the model expects RGB. Convert with the correct range and color matrix, resize with a declared interpolation, letterbox with recorded integer dimensions and padding, normalize, and arrange layout/dtype exactly as required. Do not infer true scale only from the ideal floating ratio after integer rounding. Save actual x/y scale and left/top padding for every frame. Batch processing must carry per-image metadata; sharing one transform across different image sizes silently misplaces boxes.</p><h3>A complete letterbox example</h3><p>For1280×720 to640×640 with aspect-preserving scale.5, resized dimensions are640×360 and symmetric top/bottom padding is140. Original xyxy=[100,50,500,250] becomes[50,165,250,265]. Inversion subtracts padding then divides by the corresponding actual scale. Clip only at the intended stage and retain validity. In a real implementation odd residual padding can be asymmetric; store integer left/top rather than reconstructing them from an assumed half.</p><h3>Decode exactly once</h3><p>A raw distance-distribution head needs softmax and expectation per side, conversion relative to its reference point and stride, then conversion to the desired box representation. For probabilities[.1,.2,.3,.4] over bins0..3, the distance expectation is2 feature units. Some exports already decode boxes and apply sigmoid; applying those operations again corrupts predictions. Distinguish xywh from xyxy, normalized from pixel units and channels-first from channels-last. A common YOLOv8-style inference output has box values and class scores without a separate objectness field, while other variants differ.</p><h3>Scores and NMS</h3><p>An objectness×class-probability contract is different from a direct class-score contract. Multiplying a score twice can remove valid detections. After the appropriate score filter, sort candidates and suppress overlapping lower-ranked boxes using the declared IoU rule. Class-aware NMS compares within each class; class-agnostic NMS can suppress overlaps across classes. Specify threshold comparison, tie policy, maximum count and valid box handling. End-to-end/NMS-free model variants must not be forced through an incompatible postprocess. The native test runs actual OpenCV NMS on known synthetic boxes and separately checks per-class survival.</p><h3>Failure diagnosis and evaluation</h3><p>Correct boxes in the padded canvas but shifted overlays suggest inverse-transform errors. Wrong colors with reasonable shapes suggest preprocessing. Extremely tiny boxes suggest normalized/pixel confusion. Missing classes after export suggest score or label mapping. Compare preprocessed tensors, intermediate outputs and decoded boxes using golden inputs. Evaluate AP/recall by class, size, lighting and domain; a few visual examples or postprocess unit checks do not establish detector accuracy. Keep confidence separate from calibrated probability.</p><h3>Deployment boundary</h3><p>Record capture timestamp, preprocessing transform, model checksum/revision, runtime/provider, thresholds and output schema with the frame. Keep preprocessing/inference/postprocess/render latency and queue age separate. The current fixture validates letterbox inversion, a distribution expectation and NMS semantics; no model weights, training run, engine conversion or mAP benchmark is claimed. That boundary prevents a synthetic box demonstration from masquerading as a tested ADAS detector.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU optical flow, triangulation/calibration, point-cloud registration, detection contracts and tracking calculations. <a href=\"native/cv-motion/README.md\">Native lab instructions</a> · <a href=\"native/cv-motion/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Invert network box[50,165,250,265] under the1280×720→640×640 contract. Compare class-aware and class-agnostic suppression of two highly overlapping boxes with different labels. What happens if decoded boxes are decoded a second time?</p><details><summary>Worked answer</summary><p>Subtract[0,140,0,140] and divide by.5 to obtain[100,50,500,250]. Class-aware NMS can retain both labels; class-agnostic NMS may suppress the lower score. Double decoding changes coordinates/scale incorrectly; inspect the actual exported graph and postprocess contract first.</p></details>",
    "prerequisites": [
      "detector-contracts"
    ],
    "cards": [
      [
        "Does anchor-free mean no grid reference?",
        "No. Predictions still need a coordinate reference and decoding contract."
      ],
      [
        "Why save actual padding?",
        "Integer resize/pad rounding can make an assumed inverse wrong."
      ],
      [
        "Does every YOLO score require objectness multiplication?",
        "No. Score semantics are model/version/export specific."
      ],
      [
        "Invert network box[50,165,250,265] under the1280×720→640×640 contract. Compare class-aware and class-agnostic suppression of two highly overlapping boxes with different labels. What happens if decoded boxes are decoded a second time?",
        "Subtract[0,140,0,140] and divide by.5 to obtain[100,50,500,250]. Class-aware NMS can retain both labels; class-agnostic NMS may suppress the lower score. Double decoding changes coordinates/scale incorrectly; inspect the actual exported graph and postprocess contract first."
      ]
    ],
    "quiz": {
      "q": "Boxes are correct before inverse letterbox but overlays shift. Inspect:",
      "options": [
        "Stored resize scale and left/top padding",
        "Only class names",
        "The number of CPU cores"
      ],
      "answer": 0,
      "why": "Coordinate recovery depends on the exact preprocessing transform."
    },
    "sources": [
      [
        "YOLOv8 architecture scope",
        "https://docs.ultralytics.com/models/yolov8/"
      ],
      [
        "Ultralytics head reference",
        "https://docs.ultralytics.com/reference/nn/modules/head/"
      ],
      [
        "Ultralytics loss reference",
        "https://docs.ultralytics.com/reference/utils/loss/"
      ],
      [
        "OpenCV NMS",
        "https://docs.opencv.org/4.12.0/d6/d0f/group__dnn.html"
      ]
    ],
    "scenarios": [
      {
        "id": "detection-pipeline-contract-trace",
        "title": "Follow the checked calculation",
        "file": "detection_pipeline_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Box {double x1,y1,x2,y2,score;int label,id;};\ndouble iou(const Box&a,const Box&b) {\n    double area=std::max(0.,std::min(a.x2,b.x2)-std::max(a.x1,b.x1))*std::max(0.,std::min(a.y2,b.y2)-std::max(a.y1,b.y1));\n    double total=(a.x2-a.x1)*(a.y2-a.y1)+(b.x2-b.x1)*(b.y2-b.y1)-area;\n    return total>0?area/total:0;\n}\nstd::vector<int> nms(std::vector<Box> boxes,bool classAware) {\n    std::stable_sort(boxes.begin(),boxes.end(),[](auto a,auto b){return a.score>b.score;});\n    std::vector<Box> kept;\n    for(auto b:boxes) {bool reject=false;for(auto k:kept)if((!classAware||b.label==k.label)&&iou(b,k)>.5)reject=true;if(!reject)kept.push_back(b);}\n    std::vector<int> ids;for(auto b:kept)ids.push_back(b.id);return ids;\n}\nint main() {\n    std::array<double,4> network{50,165,250,265},pad{0,140,0,140};\n    std::cout<<\"original\";for(int i=0;i<4;++i)std::cout<<' '<<(network[i]-pad[i])/.5;std::cout<<'\\n';\n    std::vector<Box> boxes{{0,0,10,10,.9,0,0},{1,1,11,11,.8,1,1},{30,30,40,40,.7,0,2}};\n    for(bool aware:{false,true}){std::cout<<(aware?\"class_aware\":\"agnostic\");for(int id:nms(boxes,aware))std::cout<<' '<<id;std::cout<<'\\n';}\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "original 100 50 500 250\nagnostic 0 2\nclass_aware 0 1 2\n",
        "steps": [
          {
            "label": "Preprocess",
            "detail": "Record the actual image transform."
          },
          {
            "label": "Decode",
            "detail": "Apply the graph-specific box/score contract once."
          },
          {
            "label": "Suppress",
            "detail": "Choose class-aware or agnostic behavior."
          },
          {
            "label": "Recover",
            "detail": "Map boxes into the original frame."
          }
        ],
        "frames": [
          {
            "expression": "Preprocess",
            "objects": [
              {
                "name": "State",
                "detail": "Record the actual image transform."
              }
            ]
          },
          {
            "expression": "Decode",
            "objects": [
              {
                "name": "State",
                "detail": "Apply the graph-specific box/score contract once."
              }
            ]
          },
          {
            "expression": "Suppress",
            "objects": [
              {
                "name": "State",
                "detail": "Choose class-aware or agnostic behavior."
              }
            ]
          },
          {
            "expression": "Recover",
            "objects": [
              {
                "name": "State",
                "detail": "Map boxes into the original frame."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "tracking-and-association",
    "number": "10",
    "path": 3,
    "subject": "vision",
    "topic": "PER-02",
    "title": "A track is a hypothesis that survives imperfect measurements.",
    "subtitle": "Kalman/EKF/UKF concepts, uncertainty gates, assignment, lifecycle and identity metrics.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "PER-02 tracking-and-association A track is a hypothesis that survives imperfect measurements. Kalman/EKF/UKF concepts, uncertainty gates, assignment, lifecycle and identity metrics.",
    "file": "tracking_and_association.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main() {\n    double x=10,p=4,z=12,r=1,k=p/(p+r);\n    double posterior=x+k*(z-x),variance=(1-k)*p*(1-k)+k*r*k;\n    std::cout<<std::fixed<<std::setprecision(3)<<\"gain \"<<k<<\" posterior \"<<posterior<<\" variance \"<<variance<<'\\n';\n    std::array<std::array<double,2>,2> cost{{{1,2},{1.1,100}}};\n    double direct=cost[0][0]+cost[1][1],cross=cost[0][1]+cost[1][0];\n    std::cout<<\"assignment \"<<(cross<direct?\"cross\":\"direct\")<<\" cost \"<<std::min(direct,cross)<<'\\n';\n    int hits=0,misses=0;\n    for(bool match:{true,true,false,true,false,false,false}) {\n        if(match){++hits;misses=0;}else ++misses;\n        std::string state=misses>2?\"deleted\":hits<2?\"tentative\":misses?\"coasting\":\"confirmed\";\n        std::cout<<state<<'\\n';\n    }\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Predict state and uncertainty, gate plausible detections, solve association, update matched tracks and manage unmatched hypotheses. IDs require consistent association over time; frame detections or connected-component labels do not provide that. A smooth trajectory can still belong to the wrong object.</p>",
    "understand": "<h3>Analogy: predict a traveler between sightings</h3><p>A dispatcher predicts where a traveler will be, compares new sightings with that expectation and keeps uncertainty when the traveler is unseen. The analogy is limited because multiple similar travelers can cross; the closest sighting is not always the same identity, and a confident but wrong motion model can reject the truth.</p><h3>State, model and time</h3><p>A simple state [x,vx] with interval Δt uses F=[[1,Δt],[0,1]]. Larger models may include 2D center, velocity, scale or box shape. Specify image versus world coordinates and units. Prediction is x−=F x and P−=F P Fᵀ+Q. Q expresses model uncertainty; it is not arbitrary noise added to observations. Use actual elapsed time, especially after frame drops. A constant-velocity model is an approximation, not a claim that pedestrians or vehicles never accelerate.</p><h3>Measurement update and uncertainty</h3><p>For z=H x+noise with covariance R, innovation r=z−H x− and S=H P− Hᵀ+R. Gain K=P−HᵀS⁻¹ adjusts the state by K r. The Joseph covariance form (I−KH)P−(I−KH)ᵀ+KRKᵀ helps preserve symmetry/positive-semidefinite behavior numerically. Prefer stable solves over explicit inverses in production. The native fixture compares OpenCV Kalman predict/correct with independent matrix equations and checks the Joseph result.</p><h3>Gating is uncertainty-aware</h3><p>Mahalanobis distance rᵀS⁻¹r measures innovation relative to predicted uncertainty. Under the stated Gaussian assumptions, a chi-square threshold depends on measurement dimension and chosen confidence; 3.84 is approximately a95% one-dimensional threshold, not a universal2D gate. IoU, appearance and class consistency can add other constraints. A gate removes implausible pairs before assignment. Excessively tight covariance can reject real maneuvers; excessively broad uncertainty can invite identity swaps.</p><h3>Assignment must permit unmatched hypotheses</h3><p>Construct a cost matrix over feasible track/detection pairs, then solve a one-to-one assignment with explicit unmatched costs or a suitable gated formulation. Greedily choosing the smallest entry can be globally poor: for[[1,2],[1.1,100]], the diagonal costs101 but the cross pairing costs3.1. A rectangular solver alone does not implement every desired unmatched policy; use dummy nodes or an appropriate formulation. Never turn forbidden pairs into a modest finite cost and assume they cannot be selected.</p><h3>EKF and UKF: nonlinear alternatives</h3><p>An EKF linearizes nonlinear transition/measurement functions with Jacobians near the estimate. For range h(x,y)=sqrt(x²+y²), the Jacobian away from the origin is[x/r,y/r]; it becomes problematic near zero range. A UKF propagates weighted sigma points through nonlinear functions to approximate transformed moments, avoiding analytical Jacobians but introducing scaling/weight and numerical choices. Neither filter is universally superior. The reference checks a range Jacobian by finite differences and a compact scalar unscented transform; it does not claim a complete production EKF/UKF tracker.</p><h3>Lifecycle and occlusion</h3><p>Create tentative tracks, confirm after adequate consistent evidence, coast during short misses with prediction and growing uncertainty, then delete according to an explicit time/miss policy. A missing detection can mean occlusion, detector failure or exit, not instant disappearance. Conversely, holding tracks forever creates ghosts. Separate total hits, consecutive hits, age and time-since-update. The fixture confirms after two total hits and deletes after more than two consecutive misses; this is a declared teaching policy rather than a recommended automotive threshold.</p><h3>Identity changes and tracking metrics</h3><p>Detection precision/recall alone misses identity errors. MOTA combines misses, false positives and ID switches relative to ground-truth count, but can obscure distinct failure sources and can be negative. IDF1 measures identity consistency through an evaluation matching policy. HOTA balances detection and association with localization considerations across thresholds. Use a maintained evaluator and its conventions for benchmark claims. Our simple sequence changing predicted ID1 toID2 for the same ground-truth object contains one switch under an explicit continuous association fixture; it is not a full HOTA implementation.</p><h3>Failure diagnosis and scenario review</h3><p>Smooth tracks that exchange IDs at crossings suggest association ambiguity, not necessarily a filter bug. Lag during maneuvers suggests model/Q choices or queue age. Growing ghosts suggest lifecycle tuning; jitter after dropped frames suggests fixed Δt. Evaluate crossings, long occlusions, exits/reentries, similar appearance, detector misses and sensor timing. SORT is a useful example of motion filtering plus assignment; appearance and other evidence extend the idea. No synthetic result here certifies safety-alert reliability or road-scene tracking accuracy.</p>",
    "deep": "<h3>Analogy: predict a traveler between sightings</h3><p>A dispatcher predicts where a traveler will be, compares new sightings with that expectation and keeps uncertainty when the traveler is unseen. The analogy is limited because multiple similar travelers can cross; the closest sighting is not always the same identity, and a confident but wrong motion model can reject the truth.</p><h3>State, model and time</h3><p>A simple state [x,vx] with interval Δt uses F=[[1,Δt],[0,1]]. Larger models may include 2D center, velocity, scale or box shape. Specify image versus world coordinates and units. Prediction is x−=F x and P−=F P Fᵀ+Q. Q expresses model uncertainty; it is not arbitrary noise added to observations. Use actual elapsed time, especially after frame drops. A constant-velocity model is an approximation, not a claim that pedestrians or vehicles never accelerate.</p><h3>Measurement update and uncertainty</h3><p>For z=H x+noise with covariance R, innovation r=z−H x− and S=H P− Hᵀ+R. Gain K=P−HᵀS⁻¹ adjusts the state by K r. The Joseph covariance form (I−KH)P−(I−KH)ᵀ+KRKᵀ helps preserve symmetry/positive-semidefinite behavior numerically. Prefer stable solves over explicit inverses in production. The native fixture compares OpenCV Kalman predict/correct with independent matrix equations and checks the Joseph result.</p><h3>Gating is uncertainty-aware</h3><p>Mahalanobis distance rᵀS⁻¹r measures innovation relative to predicted uncertainty. Under the stated Gaussian assumptions, a chi-square threshold depends on measurement dimension and chosen confidence; 3.84 is approximately a95% one-dimensional threshold, not a universal2D gate. IoU, appearance and class consistency can add other constraints. A gate removes implausible pairs before assignment. Excessively tight covariance can reject real maneuvers; excessively broad uncertainty can invite identity swaps.</p><h3>Assignment must permit unmatched hypotheses</h3><p>Construct a cost matrix over feasible track/detection pairs, then solve a one-to-one assignment with explicit unmatched costs or a suitable gated formulation. Greedily choosing the smallest entry can be globally poor: for[[1,2],[1.1,100]], the diagonal costs101 but the cross pairing costs3.1. A rectangular solver alone does not implement every desired unmatched policy; use dummy nodes or an appropriate formulation. Never turn forbidden pairs into a modest finite cost and assume they cannot be selected.</p><h3>EKF and UKF: nonlinear alternatives</h3><p>An EKF linearizes nonlinear transition/measurement functions with Jacobians near the estimate. For range h(x,y)=sqrt(x²+y²), the Jacobian away from the origin is[x/r,y/r]; it becomes problematic near zero range. A UKF propagates weighted sigma points through nonlinear functions to approximate transformed moments, avoiding analytical Jacobians but introducing scaling/weight and numerical choices. Neither filter is universally superior. The reference checks a range Jacobian by finite differences and a compact scalar unscented transform; it does not claim a complete production EKF/UKF tracker.</p><h3>Lifecycle and occlusion</h3><p>Create tentative tracks, confirm after adequate consistent evidence, coast during short misses with prediction and growing uncertainty, then delete according to an explicit time/miss policy. A missing detection can mean occlusion, detector failure or exit, not instant disappearance. Conversely, holding tracks forever creates ghosts. Separate total hits, consecutive hits, age and time-since-update. The fixture confirms after two total hits and deletes after more than two consecutive misses; this is a declared teaching policy rather than a recommended automotive threshold.</p><h3>Identity changes and tracking metrics</h3><p>Detection precision/recall alone misses identity errors. MOTA combines misses, false positives and ID switches relative to ground-truth count, but can obscure distinct failure sources and can be negative. IDF1 measures identity consistency through an evaluation matching policy. HOTA balances detection and association with localization considerations across thresholds. Use a maintained evaluator and its conventions for benchmark claims. Our simple sequence changing predicted ID1 toID2 for the same ground-truth object contains one switch under an explicit continuous association fixture; it is not a full HOTA implementation.</p><h3>Failure diagnosis and scenario review</h3><p>Smooth tracks that exchange IDs at crossings suggest association ambiguity, not necessarily a filter bug. Lag during maneuvers suggests model/Q choices or queue age. Growing ghosts suggest lifecycle tuning; jitter after dropped frames suggests fixed Δt. Evaluate crossings, long occlusions, exits/reentries, similar appearance, detector misses and sensor timing. SORT is a useful example of motion filtering plus assignment; appearance and other evidence extend the idea. No synthetic result here certifies safety-alert reliability or road-scene tracking accuracy.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs CPU optical flow, triangulation/calibration, point-cloud registration, detection contracts and tracking calculations. <a href=\"native/cv-motion/README.md\">Native lab instructions</a> · <a href=\"native/cv-motion/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For scalar prior x=10,P=4 and measurement z=12,R=1, calculate K, posterior x and variance. Compare assignments for[[1,2],[1.1,100]]. Under the stated lifecycle policy, what follows three consecutive misses after confirmation?</p><details><summary>Worked answer</summary><p>K=4/(4+1)=.8, posterior x=11.6 and variance=.8. Cross pairing costs3.1 instead of101. The confirmed track coasts on the first two consecutive misses and is deleted on the third. Real policy should use meaningful time intervals and scenario evidence, not copy these toy thresholds.</p></details>",
    "prerequisites": [
      "motion-and-flow"
    ],
    "cards": [
      [
        "Does covariance measure identity certainty?",
        "It measures modeled state uncertainty; association can still be wrong."
      ],
      [
        "Why gate before assignment?",
        "To exclude implausible pairs and manage uncertainty explicitly."
      ],
      [
        "Can low position error coexist with bad IDF1?",
        "Yes. Correctly located tracks can exchange identities."
      ],
      [
        "For scalar prior x=10,P=4 and measurement z=12,R=1, calculate K, posterior x and variance. Compare assignments for[[1,2],[1.1,100]]. Under the stated lifecycle policy, what follows three consecutive misses after confirmation?",
        "K=4/(4+1)=.8, posterior x=11.6 and variance=.8. Cross pairing costs3.1 instead of101. The confirmed track coasts on the first two consecutive misses and is deleted on the third. Real policy should use meaningful time intervals and scenario evidence, not copy these toy thresholds."
      ]
    ],
    "quiz": {
      "q": "Two tracks cross and their smooth paths exchange identities. Inspect:",
      "options": [
        "Association evidence and ambiguity",
        "Only the output line thickness",
        "Only the compiler optimization flag"
      ],
      "answer": 0,
      "why": "Smooth state estimates do not guarantee correct identity association."
    },
    "sources": [
      [
        "OpenCV Kalman filter",
        "https://docs.opencv.org/4.12.0/dd/d6a/classcv_1_1KalmanFilter.html"
      ],
      [
        "Linear assignment",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linear_sum_assignment.html"
      ],
      [
        "SORT paper",
        "https://arxiv.org/abs/1602.00763"
      ],
      [
        "HOTA paper",
        "https://arxiv.org/abs/2009.07736"
      ]
    ],
    "scenarios": [
      {
        "id": "tracking-and-association-trace",
        "title": "Follow the checked calculation",
        "file": "tracking_and_association.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main() {\n    double x=10,p=4,z=12,r=1,k=p/(p+r);\n    double posterior=x+k*(z-x),variance=(1-k)*p*(1-k)+k*r*k;\n    std::cout<<std::fixed<<std::setprecision(3)<<\"gain \"<<k<<\" posterior \"<<posterior<<\" variance \"<<variance<<'\\n';\n    std::array<std::array<double,2>,2> cost{{{1,2},{1.1,100}}};\n    double direct=cost[0][0]+cost[1][1],cross=cost[0][1]+cost[1][0];\n    std::cout<<\"assignment \"<<(cross<direct?\"cross\":\"direct\")<<\" cost \"<<std::min(direct,cross)<<'\\n';\n    int hits=0,misses=0;\n    for(bool match:{true,true,false,true,false,false,false}) {\n        if(match){++hits;misses=0;}else ++misses;\n        std::string state=misses>2?\"deleted\":hits<2?\"tentative\":misses?\"coasting\":\"confirmed\";\n        std::cout<<state<<'\\n';\n    }\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "gain 0.800 posterior 11.600 variance 0.800\nassignment cross cost 3.100\ntentative\nconfirmed\ncoasting\nconfirmed\ncoasting\ncoasting\ndeleted\n",
        "steps": [
          {
            "label": "Predict",
            "detail": "Maintain state and covariance."
          },
          {
            "label": "Associate",
            "detail": "Compare feasible global assignments."
          },
          {
            "label": "Update",
            "detail": "Weight measurement by uncertainty."
          },
          {
            "label": "Manage",
            "detail": "Declare confirmation/coasting/deletion policy."
          }
        ],
        "frames": [
          {
            "expression": "Predict",
            "objects": [
              {
                "name": "State",
                "detail": "Maintain state and covariance."
              }
            ]
          },
          {
            "expression": "Associate",
            "objects": [
              {
                "name": "State",
                "detail": "Compare feasible global assignments."
              }
            ]
          },
          {
            "expression": "Update",
            "objects": [
              {
                "name": "State",
                "detail": "Weight measurement by uncertainty."
              }
            ]
          },
          {
            "expression": "Manage",
            "objects": [
              {
                "name": "State",
                "detail": "Declare confirmation/coasting/deletion policy."
              }
            ]
          }
        ]
      }
    ]
  }
]);
