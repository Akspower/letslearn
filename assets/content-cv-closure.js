window.STUDIO_DATA.lessons.push(...[
  {
    "id": "fusion-with-uncertainty",
    "number": "11",
    "path": 3,
    "subject": "vision",
    "topic": "PER-03",
    "title": "Agree on time and space before combining sensors.",
    "subtitle": "Fusion levels, calibration, covariance, correlation and graceful degradation.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "PER-03 fusion-with-uncertainty Agree on time and space before combining sensors. Fusion levels, calibration, covariance, correlation and graceful degradation.",
    "file": "fusion_with_uncertainty.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Estimate {double x,var;};\nbool valid(Estimate e){return std::isfinite(e.x)&&std::isfinite(e.var)&&e.var>0;}\nstd::optional<Estimate> fuse(std::optional<Estimate> a,std::optional<Estimate> b) {\n    if(a&&!valid(*a))a.reset();\n    if(b&&!valid(*b))b.reset();\n    if(!a)return b;\n    if(!b)return a;\n    double p=1/(1/a->var+1/b->var);\n    return Estimate{p*(a->x/a->var+b->x/b->var),p};\n}\nint main(){\n    auto both=fuse(Estimate{10,4},Estimate{12,1});\n    auto single=fuse(Estimate{10,4},std::nullopt);\n    std::cout<<std::fixed<<std::setprecision(3);\n    std::cout<<\"independent \"<<both->x<<\" variance \"<<both->var<<'\\n';\n    std::cout<<\"dropout \"<<single->x<<\" variance \"<<single->var<<'\\n';\n    std::cout<<\"all_missing \"<<(!fuse(std::nullopt,std::nullopt))<<'\\n';\n    std::cout<<\"invalid_variance \"<<(!fuse(Estimate{1,-1},std::nullopt))<<'\\n';\n    std::cout<<\"propagated \"<<10+20*.05<<'\\n';\n    std::cout<<\"shared_variance \"<<1/(.5/4+.5/4)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Fusion combines evidence about the same quantity at a common time and in compatible frames. Independent unbiased scalar estimates can be weighted by inverse variance; shared error breaks that assumption. Keep sensor validity and age alongside values. Missing, stale and contradictory measurements are different states.</p>",
    "understand": "<h3>Analogy: two witnesses and one shared clock</h3><p>Two witnesses help only if they describe the same event. One may report a car now and another its position a moment ago. If both copied the same incorrect map, their agreement is not independent confirmation. This captures timing and common error; real sensors also observe different physical quantities and require measurement models.</p><h3>Early, middle and late fusion</h3><p>Early fusion combines raw or minimally processed observations, such as coloring LiDAR points from images. It retains detail but requires tight calibration, timing and bandwidth. Middle fusion combines learned features, often in image, voxel or bird-eye coordinates; representation alignment and training availability matter. Late fusion combines detections or tracks, allowing modular sensors but losing detail discarded by upstream models. There is no universally best level. A radar range-rate measurement cannot simply be averaged with a camera pixel position.</p><h3>Build the measurement contract</h3><p>Record frame ID, capture time, clock domain, units, calibration revision, validity, uncertainty and data age. An extrinsic transform pB=RBS pS+tBS maps sensor coordinates into body coordinates; rotate directions without translation. For deterministic R, covariance becomes PB=R PS Rᵀ. Calibration uncertainty adds another term; a fixed transform does not mean perfectly known calibration. Translation sign and rotation direction must be explicit. The native fixture rotates an anisotropic covariance and checks its eigenvalues and trace.</p><h3>Time alignment and ego motion</h3><p>Arrival time includes transport and scheduling delay; it is not capture time. A constant-velocity state at t0 can be propagated to t1 using x1=x0+vΔt and a matching covariance update. Clock offsets, drift, rolling shutter and LiDAR scan duration require separate handling. At 20 m/s, 50 ms corresponds to 1 m of travel. Nearest timestamp pairing alone does not compensate this motion. For delayed observations, use a justified out-of-sequence update or reject beyond an age budget rather than quietly updating the present with the past.</p><h3>Derive a scalar fusion result</h3><p>For two independent unbiased measurements of one scalar, minimize (x−z1)²/v1+(x−z2)²/v2. Setting its derivative to zero gives P=1/(1/v1+1/v2), x=P(z1/v1+z2/v2). With z1=10 m,v1=4 m² and z2=12 m,v2=1 m², x=11.6 m,P=.8 m². This is a measurement combination, not a complete dynamic tracker. The C++ handles missing or invalid inputs and rejects impossible variances; a finite number alone is not evidence of a valid measurement.</p><h3>Correlation and conservative combination</h3><p>If two estimates share a prior, detections or calibration errors, treating them as independent double-counts information. Two identical estimates with variance4 should not magically become variance2 when they are fully correlated. With known scalar cross-covariance c, the minimum-variance linear weight on estimate1 is (v2−c)/(v1+v2−2c), when the denominator is positive and the covariance model is valid. Unknown cross-correlation may motivate covariance intersection: PCI⁻¹=wP1⁻¹+(1−w)P2⁻¹ and xCI=PCI(wP1⁻¹x1+(1−w)P2⁻¹x2), for0≤w≤1 and consistent inputs. A fixed w=.5 is an illustration, not an optimized choice.</p><h3>Association, gates and disagreement</h3><p>Before fusion, establish that observations concern the same object. Test innovation against modeled uncertainty and account for measurement dimension. A large residual can mean wrong association, a stale clock, calibration drift, a maneuver, outliers or underestimated noise. Do not average away all disagreement. Keep a rejection reason and examine residuals by scenario. Reusing a camera detection in two tracks then fusing those tracks creates hidden correlation. Track IDs from different sensors are not globally meaningful without association.</p><h3>Dropout and recovery</h3><p>When one sensor disappears, propagate with growing uncertainty or use the valid remaining sensor under an explicit degraded mode. Do not substitute zero range for a missing radar return. A returning sensor needs timestamp, frame and plausibility checks before rejoining. An illustrative C++ missing value falls back to the other measurement; it does not implement automotive fail-operational behavior. Evaluate single-sensor dropout, intermittent corruption, clock offsets, common biases and contradictory objects separately from nominal accuracy.</p><h3>Research connection and practical review</h3><p>BEVFusion illustrates feature fusion in a shared bird-eye representation for several perception tasks. Its useful design question is where to align geometry and semantics; a reported paper speedup is not a measurement on your board. Our native fixture runs uncertainty arithmetic, time propagation and transform checks only. No radar driver, neural fusion network, real rig or vehicle safety performance is claimed. For an interview, first state the measurement model and independence assumptions, then choose an algorithm.</p>",
    "deep": "<h3>Analogy: two witnesses and one shared clock</h3><p>Two witnesses help only if they describe the same event. One may report a car now and another its position a moment ago. If both copied the same incorrect map, their agreement is not independent confirmation. This captures timing and common error; real sensors also observe different physical quantities and require measurement models.</p><h3>Early, middle and late fusion</h3><p>Early fusion combines raw or minimally processed observations, such as coloring LiDAR points from images. It retains detail but requires tight calibration, timing and bandwidth. Middle fusion combines learned features, often in image, voxel or bird-eye coordinates; representation alignment and training availability matter. Late fusion combines detections or tracks, allowing modular sensors but losing detail discarded by upstream models. There is no universally best level. A radar range-rate measurement cannot simply be averaged with a camera pixel position.</p><h3>Build the measurement contract</h3><p>Record frame ID, capture time, clock domain, units, calibration revision, validity, uncertainty and data age. An extrinsic transform pB=RBS pS+tBS maps sensor coordinates into body coordinates; rotate directions without translation. For deterministic R, covariance becomes PB=R PS Rᵀ. Calibration uncertainty adds another term; a fixed transform does not mean perfectly known calibration. Translation sign and rotation direction must be explicit. The native fixture rotates an anisotropic covariance and checks its eigenvalues and trace.</p><h3>Time alignment and ego motion</h3><p>Arrival time includes transport and scheduling delay; it is not capture time. A constant-velocity state at t0 can be propagated to t1 using x1=x0+vΔt and a matching covariance update. Clock offsets, drift, rolling shutter and LiDAR scan duration require separate handling. At 20 m/s, 50 ms corresponds to 1 m of travel. Nearest timestamp pairing alone does not compensate this motion. For delayed observations, use a justified out-of-sequence update or reject beyond an age budget rather than quietly updating the present with the past.</p><h3>Derive a scalar fusion result</h3><p>For two independent unbiased measurements of one scalar, minimize (x−z1)²/v1+(x−z2)²/v2. Setting its derivative to zero gives P=1/(1/v1+1/v2), x=P(z1/v1+z2/v2). With z1=10 m,v1=4 m² and z2=12 m,v2=1 m², x=11.6 m,P=.8 m². This is a measurement combination, not a complete dynamic tracker. The C++ handles missing or invalid inputs and rejects impossible variances; a finite number alone is not evidence of a valid measurement.</p><h3>Correlation and conservative combination</h3><p>If two estimates share a prior, detections or calibration errors, treating them as independent double-counts information. Two identical estimates with variance4 should not magically become variance2 when they are fully correlated. With known scalar cross-covariance c, the minimum-variance linear weight on estimate1 is (v2−c)/(v1+v2−2c), when the denominator is positive and the covariance model is valid. Unknown cross-correlation may motivate covariance intersection: PCI⁻¹=wP1⁻¹+(1−w)P2⁻¹ and xCI=PCI(wP1⁻¹x1+(1−w)P2⁻¹x2), for0≤w≤1 and consistent inputs. A fixed w=.5 is an illustration, not an optimized choice.</p><h3>Association, gates and disagreement</h3><p>Before fusion, establish that observations concern the same object. Test innovation against modeled uncertainty and account for measurement dimension. A large residual can mean wrong association, a stale clock, calibration drift, a maneuver, outliers or underestimated noise. Do not average away all disagreement. Keep a rejection reason and examine residuals by scenario. Reusing a camera detection in two tracks then fusing those tracks creates hidden correlation. Track IDs from different sensors are not globally meaningful without association.</p><h3>Dropout and recovery</h3><p>When one sensor disappears, propagate with growing uncertainty or use the valid remaining sensor under an explicit degraded mode. Do not substitute zero range for a missing radar return. A returning sensor needs timestamp, frame and plausibility checks before rejoining. An illustrative C++ missing value falls back to the other measurement; it does not implement automotive fail-operational behavior. Evaluate single-sensor dropout, intermittent corruption, clock offsets, common biases and contradictory objects separately from nominal accuracy.</p><h3>Research connection and practical review</h3><p>BEVFusion illustrates feature fusion in a shared bird-eye representation for several perception tasks. Its useful design question is where to align geometry and semantics; a reported paper speedup is not a measurement on your board. Our native fixture runs uncertainty arithmetic, time propagation and transform checks only. No radar driver, neural fusion network, real rig or vehicle safety performance is claimed. For an interview, first state the measurement model and independence assumptions, then choose an algorithm.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU fusion, temporal monitoring, scene-metric and coordinate calculations on synthetic inputs. <a href=\"native/cv-closure/README.md\">Native lab instructions</a> · <a href=\"native/cv-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Fuse10±2 m and12±1 m, where ± denotes one standard deviation. Then suppose the12 m sensor disappears. Finally compare independent versus fully shared errors for two identical variance4 estimates.</p><details><summary>Worked answer</summary><p>The variances are4 and1, giving11.6 m and variance.8 m². With the second missing, retain10 m and variance4 m². Independent equal errors give variance2; fully shared errors retain variance4. Covariance intersection with equal inputs preserves4 instead of falsely claiming independence.</p></details>",
    "prerequisites": [
      "tracking-and-association"
    ],
    "cards": [
      [
        "Does more sensors guarantee better estimates?",
        "No. Timing, calibration, association and shared errors can make fusion worse."
      ],
      [
        "Is a missing measurement zero?",
        "No. It requires explicit validity and a degradation policy."
      ],
      [
        "What changes under rotation?",
        "Coordinates and covariance orientation; a rigid rotation preserves covariance eigenvalues."
      ],
      [
        "Fuse10±2 m and12±1 m, where ± denotes one standard deviation. Then suppose the12 m sensor disappears. Finally compare independent versus fully shared errors for two identical variance4 estimates.",
        "The variances are4 and1, giving11.6 m and variance.8 m². With the second missing, retain10 m and variance4 m². Independent equal errors give variance2; fully shared errors retain variance4. Covariance intersection with equal inputs preserves4 instead of falsely claiming independence."
      ]
    ],
    "quiz": {
      "q": "Two tracks reuse the same camera detections. Before fusing them, inspect:",
      "options": [
        "Their error correlation and shared information",
        "Only track color",
        "Only frame rate"
      ],
      "answer": 0,
      "why": "Shared evidence can be counted twice and create overconfidence."
    },
    "sources": [
      [
        "ROS frame conventions",
        "https://reps.openrobotics.org/rep-0103/"
      ],
      [
        "Mobile frames",
        "https://reps.openrobotics.org/rep-0105/"
      ],
      [
        "BEVFusion paper",
        "https://arxiv.org/abs/2205.13542"
      ]
    ],
    "scenarios": [
      {
        "id": "fusion-with-uncertainty-trace",
        "title": "Follow the checked calculation",
        "file": "fusion_with_uncertainty.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Estimate {double x,var;};\nbool valid(Estimate e){return std::isfinite(e.x)&&std::isfinite(e.var)&&e.var>0;}\nstd::optional<Estimate> fuse(std::optional<Estimate> a,std::optional<Estimate> b) {\n    if(a&&!valid(*a))a.reset();\n    if(b&&!valid(*b))b.reset();\n    if(!a)return b;\n    if(!b)return a;\n    double p=1/(1/a->var+1/b->var);\n    return Estimate{p*(a->x/a->var+b->x/b->var),p};\n}\nint main(){\n    auto both=fuse(Estimate{10,4},Estimate{12,1});\n    auto single=fuse(Estimate{10,4},std::nullopt);\n    std::cout<<std::fixed<<std::setprecision(3);\n    std::cout<<\"independent \"<<both->x<<\" variance \"<<both->var<<'\\n';\n    std::cout<<\"dropout \"<<single->x<<\" variance \"<<single->var<<'\\n';\n    std::cout<<\"all_missing \"<<(!fuse(std::nullopt,std::nullopt))<<'\\n';\n    std::cout<<\"invalid_variance \"<<(!fuse(Estimate{1,-1},std::nullopt))<<'\\n';\n    std::cout<<\"propagated \"<<10+20*.05<<'\\n';\n    std::cout<<\"shared_variance \"<<1/(.5/4+.5/4)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "independent 11.600 variance 0.800\ndropout 10.000 variance 4.000\nall_missing 1\ninvalid_variance 1\npropagated 11.000\nshared_variance 4.000\n",
        "steps": [
          {
            "label": "Align",
            "detail": "Establish common frames, time and quantity."
          },
          {
            "label": "Validate",
            "detail": "Retain explicit missing and invalid states."
          },
          {
            "label": "Combine",
            "detail": "Use precision only under independence."
          },
          {
            "label": "Degrade",
            "detail": "Keep honest uncertainty when evidence disappears."
          }
        ],
        "frames": [
          {
            "expression": "Align",
            "objects": [
              {
                "name": "State",
                "detail": "Establish common frames, time and quantity."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "Retain explicit missing and invalid states."
              }
            ]
          },
          {
            "expression": "Combine",
            "objects": [
              {
                "name": "State",
                "detail": "Use precision only under independence."
              }
            ]
          },
          {
            "expression": "Degrade",
            "objects": [
              {
                "name": "State",
                "detail": "Keep honest uncertainty when evidence disappears."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "driver-state-over-time",
    "number": "12",
    "path": 3,
    "subject": "vision",
    "topic": "PER-04",
    "title": "A driver state needs a sequence, not a single confident frame.",
    "subtitle": "Face tracks, landmarks, pose, gaze, closure, phone cues and event evaluation.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "PER-04 driver-state-over-time A driver state needs a sequence, not a single confident frame. Face tracks, landmarks, pose, gaze, closure, phone cues and event evaluation.",
    "file": "driver_state_over_time.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Point=std::array<double,2>;\ndouble distance(Point a,Point b){return std::hypot(a[0]-b[0],a[1]-b[1]);}\nstd::optional<double> ear(const std::array<Point,6>& p){\n    for(auto q:p)for(double x:q)if(!std::isfinite(x))return std::nullopt;\n    double w=distance(p[0],p[3]);if(w<=1e-9)return std::nullopt;\n    return (distance(p[1],p[5])+distance(p[2],p[4]))/(2*w);\n}\nint main(){\n    std::array<Point,6> eye{{{0,0},{1,1},{3,1},{4,0},{3,-1},{1,-1}}};\n    std::array<double,4> dt{.1,.2,.1,.2};std::array<int,4> label{0,1,-1,1};\n    double valid=0,closed=0,total=0,run=0,longest=0;\n    for(int i=0;i<4;++i){total+=dt[i];if(label[i]>=0)valid+=dt[i];\n        if(label[i]==1){closed+=dt[i];run+=dt[i];longest=std::max(longest,run);}else run=0;}\n    std::cout<<std::fixed<<std::setprecision(3)<<\"EAR \"<<*ear(eye)<<'\\n';\n    std::cout<<\"coverage \"<<valid/total<<\" closed_fraction \"<<closed/valid<<'\\n';\n    std::cout<<\"longest_known_closure \"<<longest<<'\\n';\n    eye[3]=eye[0];std::cout<<\"degenerate_rejected \"<<(!ear(eye))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>A DMS pipeline detects a driver region, estimates landmarks/pose/eye cues, checks visibility, and integrates evidence over time. Face detection, track identity and biometric identity are distinct. Head direction is not gaze; eye closure is not a complete drowsiness diagnosis. Unknown visibility must remain unknown.</p>",
    "understand": "<h3>Analogy: watching a film instead of one photograph</h3><p>One photograph of closed eyes might capture a blink. A sequence reveals duration, repetition and missing views. The analogy explains temporal context, but a camera still cannot directly observe attention or intent. Treat inferred states as model outputs with uncertainty and a declared operational domain.</p><h3>Face detection, tracking and identity</h3><p>A face detector proposes regions; tracking links a region over time; biometric recognition asks who the person is. DMS often needs a stable driver-seat track without identifying a named person. Seat geometry and tracking help avoid switching to a passenger. A re-detected face after occlusion is not automatically the same track. Cropping must preserve the transform back to the sensor frame. Keep consent, retention and access appropriate if collecting real driver imagery; this lesson uses synthetic landmarks only.</p><h3>Landmarks and an eye-opening feature</h3><p>For six ordered eye landmarks p1..p6 around the eyelid, EAR=(||p2−p6||+||p3−p5||)/(2||p1−p4||). It is dimensionless and unchanged by uniform scale, but perspective, pose, glasses, poor resolution and landmark errors change it. Reject a degenerate horizontal baseline. EAR is a geometric feature, not a universal closure probability. The blink research reference studies temporal landmark patterns; our threshold exercise is deliberately simpler and is not a reproduction of its trained classifier.</p><h3>Head pose is a geometric estimate</h3><p>With a 3D face model, corresponding image landmarks, intrinsics and distortion, PnP estimates the transform from model coordinates into the camera. Reproject to inspect residuals and reject implausible solutions. A generic face shape and inaccurate intrinsics introduce systematic bias. State rotation order and axis conventions before naming yaw/pitch/roll. A rotated head does not imply identical eye gaze. The current executable calculates EAR and timing; it does not run a landmark detector or solve head pose from driver video.</p><h3>Gaze, visibility and illumination</h3><p>Gaze may combine eye appearance, iris/pupil geometry, head pose and personal or geometric calibration. Distinguish a direction in camera coordinates from an intersection with a road or dashboard region. Dark glasses, eyelid occlusion, blur, sunlight and IR reflections can make eyes unobservable. A low confidence estimate should become unknown rather than confidently forward-looking. Visible and near-IR cameras have different illumination and exposure contracts; neither removes the need for scenario testing.</p><h3>Blinks, closures and time-weighted statistics</h3><p>A short close-open event differs from sustained closure. Use real timestamps: consecutive frames are not a stable unit after drops. For the declared toy sequence, each sample labels its following interval as open, closed or unknown. Closed-time fraction equals known closed duration divided by valid open+closed duration; report coverage=valid/total separately. This is a PERCLOS-like teaching statistic, not a standardized clinical measure: real definitions specify aperture, window, blink handling and valid-data rules. Returning0 when all data is missing falsely reports open eyes.</p><h3>Temporal logic and hysteresis</h3><p>Use separate enter/exit thresholds to reduce threshold chatter, plus duration requirements and reset rules. Our illustrative state machine accumulates contiguous known closed time, clears on open/unknown, and flags when the selected duration is reached. Unknown resets continuity because we cannot prove continuous closure across the gap; a different policy must justify its uncertainty. Freeze, reuse-last and reset are different choices. Repeated alerts need an event lifecycle and cooldown; tune them against false alerts and missed events, not aesthetic smoothness.</p><h3>Phone use and multiple cues</h3><p>A phone detector alone sees an object, not necessarily active use. Hand-phone geometry, driver association, gaze/head context and temporal persistence can strengthen a hypothesis. A passenger phone or dashboard mount is a hard negative. Avoid converting arbitrary softmax scores into calibrated likelihoods or multiplying correlated cues as if independent. Shared-backbone outputs may share failures. Keep each cue and its validity accessible for debugging rather than displaying one unexplained risk number.</p><h3>Evaluate events, people and failure slices</h3><p>Split people and recording sessions across training/evaluation to reduce identity leakage. Evaluate frame cues separately from event outcomes: precision/recall, false alerts per valid operating hour, missed events, onset delay and unavailable time. Declare event matching overlap/time tolerance. Slice by eyewear, head orientation, lighting, face visibility, skin appearance and motion; report sample counts. A high aggregate score can hide an unsupported subgroup. Our small event matcher tests counting logic only; no real-driver accuracy, fatigue diagnosis or compliance certification is claimed.</p>",
    "deep": "<h3>Analogy: watching a film instead of one photograph</h3><p>One photograph of closed eyes might capture a blink. A sequence reveals duration, repetition and missing views. The analogy explains temporal context, but a camera still cannot directly observe attention or intent. Treat inferred states as model outputs with uncertainty and a declared operational domain.</p><h3>Face detection, tracking and identity</h3><p>A face detector proposes regions; tracking links a region over time; biometric recognition asks who the person is. DMS often needs a stable driver-seat track without identifying a named person. Seat geometry and tracking help avoid switching to a passenger. A re-detected face after occlusion is not automatically the same track. Cropping must preserve the transform back to the sensor frame. Keep consent, retention and access appropriate if collecting real driver imagery; this lesson uses synthetic landmarks only.</p><h3>Landmarks and an eye-opening feature</h3><p>For six ordered eye landmarks p1..p6 around the eyelid, EAR=(||p2−p6||+||p3−p5||)/(2||p1−p4||). It is dimensionless and unchanged by uniform scale, but perspective, pose, glasses, poor resolution and landmark errors change it. Reject a degenerate horizontal baseline. EAR is a geometric feature, not a universal closure probability. The blink research reference studies temporal landmark patterns; our threshold exercise is deliberately simpler and is not a reproduction of its trained classifier.</p><h3>Head pose is a geometric estimate</h3><p>With a 3D face model, corresponding image landmarks, intrinsics and distortion, PnP estimates the transform from model coordinates into the camera. Reproject to inspect residuals and reject implausible solutions. A generic face shape and inaccurate intrinsics introduce systematic bias. State rotation order and axis conventions before naming yaw/pitch/roll. A rotated head does not imply identical eye gaze. The current executable calculates EAR and timing; it does not run a landmark detector or solve head pose from driver video.</p><h3>Gaze, visibility and illumination</h3><p>Gaze may combine eye appearance, iris/pupil geometry, head pose and personal or geometric calibration. Distinguish a direction in camera coordinates from an intersection with a road or dashboard region. Dark glasses, eyelid occlusion, blur, sunlight and IR reflections can make eyes unobservable. A low confidence estimate should become unknown rather than confidently forward-looking. Visible and near-IR cameras have different illumination and exposure contracts; neither removes the need for scenario testing.</p><h3>Blinks, closures and time-weighted statistics</h3><p>A short close-open event differs from sustained closure. Use real timestamps: consecutive frames are not a stable unit after drops. For the declared toy sequence, each sample labels its following interval as open, closed or unknown. Closed-time fraction equals known closed duration divided by valid open+closed duration; report coverage=valid/total separately. This is a PERCLOS-like teaching statistic, not a standardized clinical measure: real definitions specify aperture, window, blink handling and valid-data rules. Returning0 when all data is missing falsely reports open eyes.</p><h3>Temporal logic and hysteresis</h3><p>Use separate enter/exit thresholds to reduce threshold chatter, plus duration requirements and reset rules. Our illustrative state machine accumulates contiguous known closed time, clears on open/unknown, and flags when the selected duration is reached. Unknown resets continuity because we cannot prove continuous closure across the gap; a different policy must justify its uncertainty. Freeze, reuse-last and reset are different choices. Repeated alerts need an event lifecycle and cooldown; tune them against false alerts and missed events, not aesthetic smoothness.</p><h3>Phone use and multiple cues</h3><p>A phone detector alone sees an object, not necessarily active use. Hand-phone geometry, driver association, gaze/head context and temporal persistence can strengthen a hypothesis. A passenger phone or dashboard mount is a hard negative. Avoid converting arbitrary softmax scores into calibrated likelihoods or multiplying correlated cues as if independent. Shared-backbone outputs may share failures. Keep each cue and its validity accessible for debugging rather than displaying one unexplained risk number.</p><h3>Evaluate events, people and failure slices</h3><p>Split people and recording sessions across training/evaluation to reduce identity leakage. Evaluate frame cues separately from event outcomes: precision/recall, false alerts per valid operating hour, missed events, onset delay and unavailable time. Declare event matching overlap/time tolerance. Slice by eyewear, head orientation, lighting, face visibility, skin appearance and motion; report sample counts. A high aggregate score can hide an unsupported subgroup. Our small event matcher tests counting logic only; no real-driver accuracy, fatigue diagnosis or compliance certification is claimed.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU fusion, temporal monitoring, scene-metric and coordinate calculations on synthetic inputs. <a href=\"native/cv-closure/README.md\">Native lab instructions</a> · <a href=\"native/cv-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Intervals have durations[.1,.2,.1,.2] seconds and labels[open,closed,unknown,closed]. Compute valid coverage, closed fraction and maximum known contiguous closure. Why is counting3 of4 non-open frames incorrect?</p><details><summary>Worked answer</summary><p>Valid duration=.5 s of.6 s, so coverage=5/6. Closed time=.4 s, giving fraction.8 of valid time. Unknown breaks continuity, so the longest demonstrated closure is.2 s. Unknown is not closed, and unequal durations require time weighting. These numbers alone do not establish drowsiness.</p></details>",
    "prerequisites": [
      "tracking-and-association"
    ],
    "cards": [
      [
        "Head pose equals gaze?",
        "No. Eyes can move relative to the head."
      ],
      [
        "What if all eye samples are missing?",
        "Return unknown and zero valid coverage, not zero closure."
      ],
      [
        "Why split evaluation by person?",
        "Frames from the same person/session can leak appearance and recording conditions."
      ],
      [
        "Intervals have durations[.1,.2,.1,.2] seconds and labels[open,closed,unknown,closed]. Compute valid coverage, closed fraction and maximum known contiguous closure. Why is counting3 of4 non-open frames incorrect?",
        "Valid duration=.5 s of.6 s, so coverage=5/6. Closed time=.4 s, giving fraction.8 of valid time. Unknown breaks continuity, so the longest demonstrated closure is.2 s. Unknown is not closed, and unequal durations require time weighting. These numbers alone do not establish drowsiness."
      ]
    ],
    "quiz": {
      "q": "Dark glasses hide the eyes for two seconds. The closure output should be:",
      "options": [
        "Unknown, with reduced valid coverage",
        "Certainly open",
        "Certainly closed"
      ],
      "answer": 0,
      "why": "No observation cannot establish either eye state."
    },
    "sources": [
      [
        "Landmark blink research",
        "https://cmp.felk.cvut.cz/ftp/articles/cech/Soukupova-TR-2016-05.pdf"
      ],
      [
        "PnP model-to-camera pose",
        "https://docs.opencv.org/4.12.0/d5/d1f/calib3d_solvePnP.html"
      ]
    ],
    "scenarios": [
      {
        "id": "driver-state-over-time-trace",
        "title": "Follow the checked calculation",
        "file": "driver_state_over_time.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing Point=std::array<double,2>;\ndouble distance(Point a,Point b){return std::hypot(a[0]-b[0],a[1]-b[1]);}\nstd::optional<double> ear(const std::array<Point,6>& p){\n    for(auto q:p)for(double x:q)if(!std::isfinite(x))return std::nullopt;\n    double w=distance(p[0],p[3]);if(w<=1e-9)return std::nullopt;\n    return (distance(p[1],p[5])+distance(p[2],p[4]))/(2*w);\n}\nint main(){\n    std::array<Point,6> eye{{{0,0},{1,1},{3,1},{4,0},{3,-1},{1,-1}}};\n    std::array<double,4> dt{.1,.2,.1,.2};std::array<int,4> label{0,1,-1,1};\n    double valid=0,closed=0,total=0,run=0,longest=0;\n    for(int i=0;i<4;++i){total+=dt[i];if(label[i]>=0)valid+=dt[i];\n        if(label[i]==1){closed+=dt[i];run+=dt[i];longest=std::max(longest,run);}else run=0;}\n    std::cout<<std::fixed<<std::setprecision(3)<<\"EAR \"<<*ear(eye)<<'\\n';\n    std::cout<<\"coverage \"<<valid/total<<\" closed_fraction \"<<closed/valid<<'\\n';\n    std::cout<<\"longest_known_closure \"<<longest<<'\\n';\n    eye[3]=eye[0];std::cout<<\"degenerate_rejected \"<<(!ear(eye))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "EAR 0.500\ncoverage 0.833 closed_fraction 0.800\nlongest_known_closure 0.200\ndegenerate_rejected 1\n",
        "steps": [
          {
            "label": "Measure",
            "detail": "Check landmarks and horizontal baseline."
          },
          {
            "label": "Time",
            "detail": "Weight labels by interval duration."
          },
          {
            "label": "Mark unknown",
            "detail": "Do not invent observations through occlusion."
          },
          {
            "label": "Evaluate",
            "detail": "Separate geometric cues from event decisions."
          }
        ],
        "frames": [
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Check landmarks and horizontal baseline."
              }
            ]
          },
          {
            "expression": "Time",
            "objects": [
              {
                "name": "State",
                "detail": "Weight labels by interval duration."
              }
            ]
          },
          {
            "expression": "Mark unknown",
            "objects": [
              {
                "name": "State",
                "detail": "Do not invent observations through occlusion."
              }
            ]
          },
          {
            "expression": "Evaluate",
            "objects": [
              {
                "name": "State",
                "detail": "Separate geometric cues from event decisions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "scene-labels-and-space",
    "number": "13",
    "path": 3,
    "subject": "vision",
    "topic": "PER-05",
    "title": "A scene representation must say what is known and where.",
    "subtitle": "Semantic, instance and panoptic masks; occupancy, 3D outputs and multi-task trade-offs.",
    "time": "30 min",
    "tag": "CV · Geometry and perception",
    "keywords": "PER-05 scene-labels-and-space A scene representation must say what is known and where. Semantic, instance and panoptic masks; occupancy, 3D outputs and multi-task trade-offs.",
    "file": "scene_labels_and_space.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    std::array<int,6> truth{0,0,1,1,2,2},pred{0,1,1,1,0,2};\n    std::array<std::array<int,3>,3> c{};for(int i=0;i<6;++i)++c[truth[i]][pred[i]];\n    double sum=0;int present=0;std::cout<<std::fixed<<std::setprecision(3);\n    for(int k=0;k<3;++k){int row=0,col=0;for(int j=0;j<3;++j){row+=c[k][j];col+=c[j][k];}\n        int u=row+col-c[k][k];if(u){double v=double(c[k][k])/u;sum+=v;++present;std::cout<<\"class \"<<k<<\" IoU \"<<v<<'\\n';}}\n    if(present)std::cout<<\"mIoU \"<<sum/present<<'\\n';\n    double odds=std::log(.7/.3)+std::log(.3/.7);\n    std::cout<<\"occupancy \"<<1/(1+std::exp(-odds))<<'\\n';\n    std::cout<<\"PQ_given_matches \"<<(.8+.6)/(2+.5+.5)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Semantic labels describe classes; instance labels separate objects; panoptic labels combine class and instance meaning. Occupancy describes spatial support rather than just visible pixels. Unknown space is not free space. Evaluate representation-specific errors and preserve frames, resolution, masks and time across every output.</p>",
    "understand": "<h3>Analogy: a map with names and numbered vehicles</h3><p>A map colors road and grass by category while numbering individual cars. A 3D occupancy map adds which spatial cells are occupied, free or not observed. A neat map can still be stale or wrong: the analogy does not guarantee that a network has seen hidden surfaces or that every label has calibrated confidence.</p><h3>Semantic, instance and panoptic contracts</h3><p>Semantic segmentation assigns a class to each labeled pixel, without separating two cars. Instance segmentation associates each detected object with a mask; masks may overlap depending on the system. Panoptic output gives a coherent class and segment identity over labeled pixels, handling both countable things and amorphous stuff. The panoptic paper unifies the tasks and introduces PQ. Declare void/ignore labels and the dataset thing/stuff taxonomy. An instance ID is local to an output image unless tracking explicitly extends it through time.</p><h3>Network outputs and mask recovery</h3><p>A semantic head often produces C×H×W logits. Softmax and argmax have different meanings: argmax gives a label, probabilities retain uncertainty. Upsample logits or probabilities under the model contract; nearest-neighbor resampling preserves discrete labels after classification, while bilinear interpolation of integer class IDs invents invalid categories. Instance systems may predict mask coefficients/prototypes or queries with masks. Restore crop/resize/padding consistently. A mask that looks smooth is not necessarily metrically aligned to the original image.</p><h3>Work a confusion matrix</h3><p>Use rows for ground truth and columns for predictions. For class k, TP=Ckk, FN=rowSum−TP and FP=columnSum−TP; IoU=TP/(TP+FP+FN). For true[0,0,1,1,2,2] and pred[0,1,1,1,0,2], IoUs are1/3,2/3,1/2 and macro mIoU=.5. Ignore pixels must be removed from both numerator and denominator. If a class has zero union, state whether it is excluded rather than silently reporting perfect quality. Pixel accuracy can be dominated by background.</p><h3>Panoptic and boundary quality</h3><p>Under a declared same-class segment matching rule, PQ=sum matched IoU/(TP+.5FP+.5FN), decomposable into segmentation and recognition factors. For matched IoUs .8 and.6, one extra prediction and one missed segment, PQ=1.4/3≈.4667. This is arithmetic for an already-matched fixture; the official evaluator also handles category and void/crowd details. Thin boundaries and small objects can need additional metrics or slices. Do not substitute a single binary Dice score for all semantic, instance and panoptic evaluation needs.</p><h3>Occupancy, free and unknown</h3><p>An occupancy grid associates cells with occupancy evidence and a coordinate origin/resolution. A range beam provides free-space evidence before a return and occupied evidence near its endpoint; space behind an occluder remains unknown. No detection is not proof of free space. A simplified log-odds update is Lnew=Lold+logit(p_observation)−logit(p_prior) under a declared inverse sensor model and independence approximation. Repeated correlated observations can overconfidently accumulate. Clamp evidence and model aging/dynamics deliberately; neither is a substitute for sensor validity.</p><h3>3D perception and BEV</h3><p>A 3D box needs center, dimensions, orientation, frame and a convention for center versus bottom. LiDAR points are sparse surface returns, not solid filled objects. Camera depth/BEV lifting adds inferred geometry; voxel occupancy may describe observed surfaces or completed volume depending on labels. BEV suppresses a height dimension unless channels encode it, so bridges and stacked structures need care. Ray occlusion, truncated objects, long range and sparse vertical evidence challenge evaluation. Link to the point-cloud and stereo lessons before treating every colored voxel as measured truth.</p><h3>Multi-task design and losses</h3><p>A shared encoder can feed semantic, depth, detection and occupancy heads. Sharing reduces repeated computation but gradients can compete. Write L=sum λk Lk, inspect each loss scale and gradient contribution, and mask missing task labels. A batch with no valid depth pixels must not divide by zero or teach depth zero. Count valid elements consistently and define whether task weighting uses per-batch or per-sample normalization. Evaluate each task independently: an improved total loss can hide degraded safety-relevant recall. Validate output latency and age when heads run at different rates.</p><h3>Real-world debugging and research discipline</h3><p>Aligned class predictions with shifted edges suggest resizing or projection errors. False free space behind a truck suggests validity/occlusion semantics. Stable image masks but unstable BEV suggests calibration or depth errors. Dataset performance can collapse in glare, rain, snow, construction or unfamiliar geometry. Evaluate class/size/range/lighting slices, calibration error and sensor dropout, and log unknown coverage. The executable checks synthetic mask metrics, occupancy evidence and ignored-label behavior; it does not train a segmentation model, reconstruct a road scene or reproduce paper benchmarks.</p>",
    "deep": "<h3>Analogy: a map with names and numbered vehicles</h3><p>A map colors road and grass by category while numbering individual cars. A 3D occupancy map adds which spatial cells are occupied, free or not observed. A neat map can still be stale or wrong: the analogy does not guarantee that a network has seen hidden surfaces or that every label has calibrated confidence.</p><h3>Semantic, instance and panoptic contracts</h3><p>Semantic segmentation assigns a class to each labeled pixel, without separating two cars. Instance segmentation associates each detected object with a mask; masks may overlap depending on the system. Panoptic output gives a coherent class and segment identity over labeled pixels, handling both countable things and amorphous stuff. The panoptic paper unifies the tasks and introduces PQ. Declare void/ignore labels and the dataset thing/stuff taxonomy. An instance ID is local to an output image unless tracking explicitly extends it through time.</p><h3>Network outputs and mask recovery</h3><p>A semantic head often produces C×H×W logits. Softmax and argmax have different meanings: argmax gives a label, probabilities retain uncertainty. Upsample logits or probabilities under the model contract; nearest-neighbor resampling preserves discrete labels after classification, while bilinear interpolation of integer class IDs invents invalid categories. Instance systems may predict mask coefficients/prototypes or queries with masks. Restore crop/resize/padding consistently. A mask that looks smooth is not necessarily metrically aligned to the original image.</p><h3>Work a confusion matrix</h3><p>Use rows for ground truth and columns for predictions. For class k, TP=Ckk, FN=rowSum−TP and FP=columnSum−TP; IoU=TP/(TP+FP+FN). For true[0,0,1,1,2,2] and pred[0,1,1,1,0,2], IoUs are1/3,2/3,1/2 and macro mIoU=.5. Ignore pixels must be removed from both numerator and denominator. If a class has zero union, state whether it is excluded rather than silently reporting perfect quality. Pixel accuracy can be dominated by background.</p><h3>Panoptic and boundary quality</h3><p>Under a declared same-class segment matching rule, PQ=sum matched IoU/(TP+.5FP+.5FN), decomposable into segmentation and recognition factors. For matched IoUs .8 and.6, one extra prediction and one missed segment, PQ=1.4/3≈.4667. This is arithmetic for an already-matched fixture; the official evaluator also handles category and void/crowd details. Thin boundaries and small objects can need additional metrics or slices. Do not substitute a single binary Dice score for all semantic, instance and panoptic evaluation needs.</p><h3>Occupancy, free and unknown</h3><p>An occupancy grid associates cells with occupancy evidence and a coordinate origin/resolution. A range beam provides free-space evidence before a return and occupied evidence near its endpoint; space behind an occluder remains unknown. No detection is not proof of free space. A simplified log-odds update is Lnew=Lold+logit(p_observation)−logit(p_prior) under a declared inverse sensor model and independence approximation. Repeated correlated observations can overconfidently accumulate. Clamp evidence and model aging/dynamics deliberately; neither is a substitute for sensor validity.</p><h3>3D perception and BEV</h3><p>A 3D box needs center, dimensions, orientation, frame and a convention for center versus bottom. LiDAR points are sparse surface returns, not solid filled objects. Camera depth/BEV lifting adds inferred geometry; voxel occupancy may describe observed surfaces or completed volume depending on labels. BEV suppresses a height dimension unless channels encode it, so bridges and stacked structures need care. Ray occlusion, truncated objects, long range and sparse vertical evidence challenge evaluation. Link to the point-cloud and stereo lessons before treating every colored voxel as measured truth.</p><h3>Multi-task design and losses</h3><p>A shared encoder can feed semantic, depth, detection and occupancy heads. Sharing reduces repeated computation but gradients can compete. Write L=sum λk Lk, inspect each loss scale and gradient contribution, and mask missing task labels. A batch with no valid depth pixels must not divide by zero or teach depth zero. Count valid elements consistently and define whether task weighting uses per-batch or per-sample normalization. Evaluate each task independently: an improved total loss can hide degraded safety-relevant recall. Validate output latency and age when heads run at different rates.</p><h3>Real-world debugging and research discipline</h3><p>Aligned class predictions with shifted edges suggest resizing or projection errors. False free space behind a truck suggests validity/occlusion semantics. Stable image masks but unstable BEV suggests calibration or depth errors. Dataset performance can collapse in glare, rain, snow, construction or unfamiliar geometry. Evaluate class/size/range/lighting slices, calibration error and sensor dropout, and log unknown coverage. The executable checks synthetic mask metrics, occupancy evidence and ignored-label behavior; it does not train a segmentation model, reconstruct a road scene or reproduce paper benchmarks.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU fusion, temporal monitoring, scene-metric and coordinate calculations on synthetic inputs. <a href=\"native/cv-closure/README.md\">Native lab instructions</a> · <a href=\"native/cv-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Calculate the three IoUs from the six-pixel example. Then observe occupancy evidence .7 and.3 from a prior .5 under the toy log-odds model. What is the result, and why must an unobserved cell stay unknown?</p><details><summary>Worked answer</summary><p>The class IoUs are1/3,2/3 and1/2, averaging.5. Opposite log odds cancel to probability.5; this is uncertain evidence, not confirmed free space. A never-observed cell also may use numerical prior.5, but its observation-valid flag is false. Preserve the distinction between uncertainty after evidence and no evidence.</p></details>",
    "prerequisites": [
      "detection-pipeline-contract"
    ],
    "cards": [
      [
        "Are per-frame instance IDs track IDs?",
        "No. Cross-frame identity needs association."
      ],
      [
        "Why not resize class IDs bilinearly?",
        "Integer labels are categories; interpolation invents unrelated values."
      ],
      [
        "Is no obstacle detection proof of free space?",
        "No. Occlusion and sensor/model failure can hide an obstacle."
      ],
      [
        "Calculate the three IoUs from the six-pixel example. Then observe occupancy evidence .7 and.3 from a prior .5 under the toy log-odds model. What is the result, and why must an unobserved cell stay unknown?",
        "The class IoUs are1/3,2/3 and1/2, averaging.5. Opposite log odds cancel to probability.5; this is uncertain evidence, not confirmed free space. A never-observed cell also may use numerical prior.5, but its observation-valid flag is false. Preserve the distinction between uncertainty after evidence and no evidence."
      ]
    ],
    "quiz": {
      "q": "A cell behind an opaque truck has no sensor ray coverage. It is:",
      "options": [
        "Unknown under an observation-based occupancy map",
        "Certainly free",
        "Certainly a road surface"
      ],
      "answer": 0,
      "why": "Lack of coverage cannot demonstrate free space."
    },
    "sources": [
      [
        "Panoptic segmentation paper",
        "https://arxiv.org/abs/1801.00868"
      ],
      [
        "BEV feature fusion",
        "https://arxiv.org/abs/2205.13542"
      ]
    ],
    "scenarios": [
      {
        "id": "scene-labels-and-space-trace",
        "title": "Follow the checked calculation",
        "file": "scene_labels_and_space.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    std::array<int,6> truth{0,0,1,1,2,2},pred{0,1,1,1,0,2};\n    std::array<std::array<int,3>,3> c{};for(int i=0;i<6;++i)++c[truth[i]][pred[i]];\n    double sum=0;int present=0;std::cout<<std::fixed<<std::setprecision(3);\n    for(int k=0;k<3;++k){int row=0,col=0;for(int j=0;j<3;++j){row+=c[k][j];col+=c[j][k];}\n        int u=row+col-c[k][k];if(u){double v=double(c[k][k])/u;sum+=v;++present;std::cout<<\"class \"<<k<<\" IoU \"<<v<<'\\n';}}\n    if(present)std::cout<<\"mIoU \"<<sum/present<<'\\n';\n    double odds=std::log(.7/.3)+std::log(.3/.7);\n    std::cout<<\"occupancy \"<<1/(1+std::exp(-odds))<<'\\n';\n    std::cout<<\"PQ_given_matches \"<<(.8+.6)/(2+.5+.5)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "class 0 IoU 0.333\nclass 1 IoU 0.667\nclass 2 IoU 0.500\nmIoU 0.500\noccupancy 0.500\nPQ_given_matches 0.467\n",
        "steps": [
          {
            "label": "Label",
            "detail": "Keep class and instance semantics separate."
          },
          {
            "label": "Count",
            "detail": "Build a declared confusion matrix."
          },
          {
            "label": "Represent",
            "detail": "Retain unknown cells and observation masks."
          },
          {
            "label": "Evaluate",
            "detail": "Use metrics matched to the output contract."
          }
        ],
        "frames": [
          {
            "expression": "Label",
            "objects": [
              {
                "name": "State",
                "detail": "Keep class and instance semantics separate."
              }
            ]
          },
          {
            "expression": "Count",
            "objects": [
              {
                "name": "State",
                "detail": "Build a declared confusion matrix."
              }
            ]
          },
          {
            "expression": "Represent",
            "objects": [
              {
                "name": "State",
                "detail": "Retain unknown cells and observation masks."
              }
            ]
          },
          {
            "expression": "Evaluate",
            "objects": [
              {
                "name": "State",
                "detail": "Use metrics matched to the output contract."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vectors-and-frames",
    "number": "1",
    "path": 1,
    "subject": "math",
    "topic": "MATH-01",
    "title": "A vector needs a basis before its numbers mean anything.",
    "subtitle": "Dot/cross products, projections, handedness, frames and physical units.",
    "time": "30 min",
    "tag": "Math · Geometry foundations",
    "keywords": "MATH-01 vectors-and-frames A vector needs a basis before its numbers mean anything. Dot/cross products, projections, handedness, frames and physical units.",
    "file": "vectors_and_frames.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing V=std::array<double,3>;\ndouble dot(V a,V b){return std::inner_product(a.begin(),a.end(),b.begin(),0.);}\nV cross(V a,V b){return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};}\nstd::optional<V> unit(V a){double n=std::sqrt(dot(a,a));if(!std::isfinite(n)||n<1e-9)return std::nullopt;for(auto& x:a)x/=n;return a;}\nV opticalToBody(V p){return {p[2],-p[0],-p[1]};}\nint main(){\n    V a{3,4,0};auto u=unit(a);auto c=cross({1,0,0},{0,2,0});auto d=opticalToBody({1,2,3});\n    V t{.5,0,1};std::cout<<std::fixed<<std::setprecision(3);\n    std::cout<<\"norm \"<<std::sqrt(dot(a,a))<<\" unit \"<<(*u)[0]<<' '<<(*u)[1]<<'\\n';\n    std::cout<<\"cross_z \"<<c[2]<<\" zero_rejected \"<<(!unit({0,0,0}))<<'\\n';\n    std::cout<<\"direction\";for(double x:d)std::cout<<' '<<x;std::cout<<'\\n';\n    std::cout<<\"point\";for(int i=0;i<3;++i)std::cout<<' '<<d[i]+t[i];std::cout<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>A vector represents magnitude and direction; its coordinates depend on a basis. Dot products measure alignment, cross products encode oriented area in3D, and frame transforms re-express quantities. Points translate; directions do not. Carry frame and unit names with every geometric quantity.</p>",
    "understand": "<h3>Analogy: one route, different street grids</h3><p>Walking east then north has one physical displacement, but a map rotated on the desk gives different coordinate numbers. Changing the map basis does not move the walker. This analogy applies to Euclidean frames; arbitrary projections or scaling maps need additional mathematics and may not preserve angles or lengths.</p><h3>Scalars, points and displacement</h3><p>A scalar has magnitude with units, such as elapsed seconds. A point is a location relative to an origin. Subtracting two points in the same frame yields a displacement vector; adding a displacement to a point yields another point. Adding points is not a frame-independent geometric operation without a defined weighting/origin interpretation. Two coordinate triples from different frames cannot be subtracted meaningfully until aligned. A normal, velocity and position may each have three numbers but follow different semantic contracts.</p><h3>Components, basis and norm</h3><p>Write v=vx ex+vy ey+vz ez. For an orthonormal basis, ||v||=sqrt(vx²+vy²+vz²). The unit direction is v/||v|| when the norm is safely nonzero. In a non-orthonormal basis, the metric/Gram matrix enters length and dot calculations; the familiar component formulas assume orthonormal axes. A vector(3,4,0) m has length5 m and unit direction(.6,.8,0). Normalize after rejecting nonfinite or near-zero inputs; never turn a zero vector into NaNs that silently contaminate the pipeline.</p><h3>Dot products and projections</h3><p>a·b=sum ai bi=||a||||b||cosθ in an orthonormal frame. Positive means an acute angle, zero means perpendicular, negative means obtuse. Projection length onto unit n is a·n; projected vector is(a·n)n. For nonunit b, projection is((a·b)/(b·b))b. The dot product of two meter-valued vectors has units m². A visibility half-space test and a cosine similarity test use related arithmetic but different normalization and interpretation. Clamp a computed cosine into[-1,1] before acos when rounding causes tiny excursions.</p><h3>Cross product, area and orientation</h3><p>In a right-handed3D orthonormal basis, a×b=(ay bz−az by,az bx−ax bz,ax by−ay bx). Its magnitude is the parallelogram area; swapping operands reverses direction. ex×ey=ez. For a=(1,0,0) and b=(0,2,0), the cross product is(0,0,2), with area2. Nearly parallel vectors yield an unstable normal after normalization. A cross product is not componentwise multiplication and is not generally a vector product available in arbitrary dimension.</p><h3>Frame conversion and handedness</h3><p>Let RAB map B-coordinate directions to A coordinates: vA=RAB vB. For points, pA=RAB pB+tAB. Columns of RAB are B basis axes expressed in A. A proper rotation has RᵀR=I and detR=+1; an orthogonal det−1 mapping includes reflection. For a+90° rotation about z, B(1,0,0) becomes A(0,1,0). Inverse rigid conversion subtracts translation before multiplying by Rᵀ. Keep notation and active-versus-passive interpretation explicit rather than memorizing an unexplained matrix sign.</p><h3>Camera, body and world conventions</h3><p>The ROS convention uses a right-handed body frame with x forward,y left,z up; the optical frame uses x right,y down,z forward. These axes can both be right-handed. For aligned axes and coincident origins, optical(x,y,z) maps to body(z,−x,−y). Real mounting adds calibrated rotation/translation. World ENU and NED are different conventions; document the chosen conversion instead of swapping axes until a picture looks right. Pixels have image-coordinate units, while3D camera points have physical length units.</p><h3>Unit discipline and failure cases</h3><p>Millimeters interpreted as meters produce a1000× error; degrees passed to sin/cos expecting radians produce a different direction. Covariance units are squared units, so scaling a meter value by1000 scales its variance by1000000. A mirrored cloud often indicates handedness, axis order or transform direction. An error proportional to range can suggest rotation rather than translation. Debug using known basis vectors, an origin point, a non-axis-aligned point and round trips; one zero vector cannot expose every bug.</p><h3>Worked engineering connection</h3><p>A body point from optical(1,2,3) under the aligned-axis mapping is(3,−1,−2). Add body translation(.5,0,1) to obtain(3.5,−1,−1). A direction with the same optical components rotates to(3,−1,−2) but does not receive translation. The executable checks these distinctions and vector arithmetic. The next math topic develops matrix composition, homogeneous transforms and quaternions; this lesson establishes the meaning of the quantities being transformed.</p>",
    "deep": "<h3>Analogy: one route, different street grids</h3><p>Walking east then north has one physical displacement, but a map rotated on the desk gives different coordinate numbers. Changing the map basis does not move the walker. This analogy applies to Euclidean frames; arbitrary projections or scaling maps need additional mathematics and may not preserve angles or lengths.</p><h3>Scalars, points and displacement</h3><p>A scalar has magnitude with units, such as elapsed seconds. A point is a location relative to an origin. Subtracting two points in the same frame yields a displacement vector; adding a displacement to a point yields another point. Adding points is not a frame-independent geometric operation without a defined weighting/origin interpretation. Two coordinate triples from different frames cannot be subtracted meaningfully until aligned. A normal, velocity and position may each have three numbers but follow different semantic contracts.</p><h3>Components, basis and norm</h3><p>Write v=vx ex+vy ey+vz ez. For an orthonormal basis, ||v||=sqrt(vx²+vy²+vz²). The unit direction is v/||v|| when the norm is safely nonzero. In a non-orthonormal basis, the metric/Gram matrix enters length and dot calculations; the familiar component formulas assume orthonormal axes. A vector(3,4,0) m has length5 m and unit direction(.6,.8,0). Normalize after rejecting nonfinite or near-zero inputs; never turn a zero vector into NaNs that silently contaminate the pipeline.</p><h3>Dot products and projections</h3><p>a·b=sum ai bi=||a||||b||cosθ in an orthonormal frame. Positive means an acute angle, zero means perpendicular, negative means obtuse. Projection length onto unit n is a·n; projected vector is(a·n)n. For nonunit b, projection is((a·b)/(b·b))b. The dot product of two meter-valued vectors has units m². A visibility half-space test and a cosine similarity test use related arithmetic but different normalization and interpretation. Clamp a computed cosine into[-1,1] before acos when rounding causes tiny excursions.</p><h3>Cross product, area and orientation</h3><p>In a right-handed3D orthonormal basis, a×b=(ay bz−az by,az bx−ax bz,ax by−ay bx). Its magnitude is the parallelogram area; swapping operands reverses direction. ex×ey=ez. For a=(1,0,0) and b=(0,2,0), the cross product is(0,0,2), with area2. Nearly parallel vectors yield an unstable normal after normalization. A cross product is not componentwise multiplication and is not generally a vector product available in arbitrary dimension.</p><h3>Frame conversion and handedness</h3><p>Let RAB map B-coordinate directions to A coordinates: vA=RAB vB. For points, pA=RAB pB+tAB. Columns of RAB are B basis axes expressed in A. A proper rotation has RᵀR=I and detR=+1; an orthogonal det−1 mapping includes reflection. For a+90° rotation about z, B(1,0,0) becomes A(0,1,0). Inverse rigid conversion subtracts translation before multiplying by Rᵀ. Keep notation and active-versus-passive interpretation explicit rather than memorizing an unexplained matrix sign.</p><h3>Camera, body and world conventions</h3><p>The ROS convention uses a right-handed body frame with x forward,y left,z up; the optical frame uses x right,y down,z forward. These axes can both be right-handed. For aligned axes and coincident origins, optical(x,y,z) maps to body(z,−x,−y). Real mounting adds calibrated rotation/translation. World ENU and NED are different conventions; document the chosen conversion instead of swapping axes until a picture looks right. Pixels have image-coordinate units, while3D camera points have physical length units.</p><h3>Unit discipline and failure cases</h3><p>Millimeters interpreted as meters produce a1000× error; degrees passed to sin/cos expecting radians produce a different direction. Covariance units are squared units, so scaling a meter value by1000 scales its variance by1000000. A mirrored cloud often indicates handedness, axis order or transform direction. An error proportional to range can suggest rotation rather than translation. Debug using known basis vectors, an origin point, a non-axis-aligned point and round trips; one zero vector cannot expose every bug.</p><h3>Worked engineering connection</h3><p>A body point from optical(1,2,3) under the aligned-axis mapping is(3,−1,−2). Add body translation(.5,0,1) to obtain(3.5,−1,−1). A direction with the same optical components rotates to(3,−1,−2) but does not receive translation. The executable checks these distinctions and vector arithmetic. The next math topic develops matrix composition, homogeneous transforms and quaternions; this lesson establishes the meaning of the quantities being transformed.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU fusion, temporal monitoring, scene-metric and coordinate calculations on synthetic inputs. <a href=\"native/cv-closure/README.md\">Native lab instructions</a> · <a href=\"native/cv-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Find the norm of(3,4,0), its projection onto unit x, and ex×(0,2,0). Convert optical point(1,2,3) with aligned axes and body translation(.5,0,1). What changes if the input is a direction?</p><details><summary>Worked answer</summary><p>Norm5; projection vector(3,0,0); cross product(0,0,2). The point becomes(3.5,−1,−1). The direction becomes(3,−1,−2) because translation changes origins, not a free vector. A zero input cannot be normalized.</p></details>",
    "prerequisites": [],
    "cards": [
      [
        "Does a basis change move the physical vector?",
        "No. It changes its coordinate representation."
      ],
      [
        "When does dot/norm component arithmetic apply directly?",
        "In an orthonormal basis with compatible frames and units."
      ],
      [
        "Why distinguish points from directions?",
        "Only points receive translation in a rigid frame conversion."
      ],
      [
        "Find the norm of(3,4,0), its projection onto unit x, and ex×(0,2,0). Convert optical point(1,2,3) with aligned axes and body translation(.5,0,1). What changes if the input is a direction?",
        "Norm5; projection vector(3,0,0); cross product(0,0,2). The point becomes(3.5,−1,−1). The direction becomes(3,−1,−2) because translation changes origins, not a free vector. A zero input cannot be normalized."
      ]
    ],
    "quiz": {
      "q": "A camera direction is transformed using Rv+t. The likely bug is:",
      "options": [
        "Applying point translation to a direction",
        "Using any rotation at all",
        "Keeping physical units"
      ],
      "answer": 0,
      "why": "A free direction rotates but does not depend on an origin offset."
    },
    "sources": [
      [
        "Coordinate conventions",
        "https://reps.openrobotics.org/rep-0103/"
      ],
      [
        "Frame meaning",
        "https://reps.openrobotics.org/rep-0105/"
      ]
    ],
    "scenarios": [
      {
        "id": "vectors-and-frames-trace",
        "title": "Follow the checked calculation",
        "file": "vectors_and_frames.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing V=std::array<double,3>;\ndouble dot(V a,V b){return std::inner_product(a.begin(),a.end(),b.begin(),0.);}\nV cross(V a,V b){return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};}\nstd::optional<V> unit(V a){double n=std::sqrt(dot(a,a));if(!std::isfinite(n)||n<1e-9)return std::nullopt;for(auto& x:a)x/=n;return a;}\nV opticalToBody(V p){return {p[2],-p[0],-p[1]};}\nint main(){\n    V a{3,4,0};auto u=unit(a);auto c=cross({1,0,0},{0,2,0});auto d=opticalToBody({1,2,3});\n    V t{.5,0,1};std::cout<<std::fixed<<std::setprecision(3);\n    std::cout<<\"norm \"<<std::sqrt(dot(a,a))<<\" unit \"<<(*u)[0]<<' '<<(*u)[1]<<'\\n';\n    std::cout<<\"cross_z \"<<c[2]<<\" zero_rejected \"<<(!unit({0,0,0}))<<'\\n';\n    std::cout<<\"direction\";for(double x:d)std::cout<<' '<<x;std::cout<<'\\n';\n    std::cout<<\"point\";for(int i=0;i<3;++i)std::cout<<' '<<d[i]+t[i];std::cout<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "norm 5.000 unit 0.600 0.800\ncross_z 2.000 zero_rejected 1\ndirection 3.000 -1.000 -2.000\npoint 3.500 -1.000 -1.000\n",
        "steps": [
          {
            "label": "Name",
            "detail": "Carry the basis and units."
          },
          {
            "label": "Operate",
            "detail": "Use dot/cross under their assumptions."
          },
          {
            "label": "Transform",
            "detail": "Rotate directions; rotate and translate points."
          },
          {
            "label": "Validate",
            "detail": "Check zero, finite values and known axes."
          }
        ],
        "frames": [
          {
            "expression": "Name",
            "objects": [
              {
                "name": "State",
                "detail": "Carry the basis and units."
              }
            ]
          },
          {
            "expression": "Operate",
            "objects": [
              {
                "name": "State",
                "detail": "Use dot/cross under their assumptions."
              }
            ]
          },
          {
            "expression": "Transform",
            "objects": [
              {
                "name": "State",
                "detail": "Rotate directions; rotate and translate points."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "Check zero, finite values and known axes."
              }
            ]
          }
        ]
      }
    ]
  }
]);
