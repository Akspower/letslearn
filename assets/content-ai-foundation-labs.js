window.STUDIO_DATA.lessons.push(...[
  {
    "id": "epoch-accumulation",
    "number": "83",
    "path": 3,
    "subject": "ai",
    "topic": "AI-02",
    "title": "An epoch ends when the tail is handled.",
    "subtitle": "Count samples, forward passes and updates separately.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-02 epoch-accumulation An epoch ends when the tail is handled. Count samples, forward passes and updates separately.",
    "file": "epoch_accumulation.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Result{double w=0,b=0;int seen=0,updates=0;};\nResult train(const std::vector<std::vector<int>>& windows){\n Result r;int x=1;\n for(const auto& win:windows){double gw=0,gb=0;int count=0;\n  for(int n:win)for(int i=0;i<n;++i,++x){double e=r.w*x+r.b-(2*x+1);gw+=e*x;gb+=e;++count;}\n  if(count){r.w-=.001*gw/count;r.b-=.001*gb/count;r.seen+=count;++r.updates;}}\n return r;\n}\nint main(){auto a=train({{4,4},{2}}),b=train({{8},{2}});\n std::cout<<std::fixed<<std::setprecision(6)<<\"seen \"<<a.seen<<\" updates \"<<a.updates<<\"\\nw \"<<a.w<<\" b \"<<a.b<<\"\\ninference_x11 \"<<11*a.w+a.b<<'\\n';\n return a.seen==10&&a.updates==2&&std::abs(a.w-b.w)<1e-12&&std::abs(a.w-.24088225)<1e-12?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>With 10 samples, microbatch size 4 and two microbatches per update: 3 forward passes, 2 updates, 10 samples. Sum gradients while parameters stay fixed, divide by actual samples in the window, then update and clear. The two-sample tail must not be accidentally halved.</p>",
    "understand": "<h3>Analogy: average a delivery, not its boxes</h3><p>Boxes contain 4, 4 and 2 items. The overall mean item weight is a sample-weighted mean, not an unweighted average of box means. This analogy explains reduction only: BatchNorm and stochastic operations can couple samples or change equivalence.</p><h3>One sample has several roles</h3><p>x is the observed feature, y the training target, w and b learned parameters, and learning rate/accumulation count hyperparameters. The task is scalar regression, the architecture one affine layer, the method supervised gradient descent. Classification, detection and segmentation specify outputs; CNNs and transformers specify architecture; supervised, self-supervised and reinforcement learning describe feedback. These are different axes.</p><h3>Trace the first window</h3><p>Use y=2x+1 for x=1…10 and L=(1/2N)Σ(wx+b−y)². Start w=b=0. For x=1…8, sum(error·x)=−444 and sum(error)=−80. Divide by 8: dw=−55.5, db=−10. With learning rate .001, w=.0555 and b=.01. Both microbatches use the same parameters.</p><h3>Flush the partial window</h3><p>For x=9,10 the errors are −18.4905 and −20.435. Mean dw=−185.38225 and mean db=−19.46275. Final w=.24088225 and b=.02946275. Dividing an already averaged tail loss by a fixed accumulation count of two would halve its intended contribution.</p><h3>Training versus inference</h3><p>The resulting prediction at x=11 is about 2.67917, far from target 23: one short epoch is not convergence. Inference uses fixed parameters and the same preprocessing; labels and backward updates are unnecessary. Validation may guide model selection; reserve the held-out test for the frozen procedure. An epoch with replacement is a declared draw budget, not necessarily a visit to every record.</p><h3>Diagnose failed equivalence</h3><p>Compare accumulated updates with physical batches using the same samples and reduction. BatchNorm statistics, dropout draws, clipping per microbatch, adaptive optimizer steps and floating-point order can break exact equivalence. Clear gradients at the start of each window, accumulate all contributions, and step once at its end.</p>",
    "deep": "<h3>Analogy: average a delivery, not its boxes</h3><p>Boxes contain 4, 4 and 2 items. The overall mean item weight is a sample-weighted mean, not an unweighted average of box means. This analogy explains reduction only: BatchNorm and stochastic operations can couple samples or change equivalence.</p><h3>One sample has several roles</h3><p>x is the observed feature, y the training target, w and b learned parameters, and learning rate/accumulation count hyperparameters. The task is scalar regression, the architecture one affine layer, the method supervised gradient descent. Classification, detection and segmentation specify outputs; CNNs and transformers specify architecture; supervised, self-supervised and reinforcement learning describe feedback. These are different axes.</p><h3>Trace the first window</h3><p>Use y=2x+1 for x=1…10 and L=(1/2N)Σ(wx+b−y)². Start w=b=0. For x=1…8, sum(error·x)=−444 and sum(error)=−80. Divide by 8: dw=−55.5, db=−10. With learning rate .001, w=.0555 and b=.01. Both microbatches use the same parameters.</p><h3>Flush the partial window</h3><p>For x=9,10 the errors are −18.4905 and −20.435. Mean dw=−185.38225 and mean db=−19.46275. Final w=.24088225 and b=.02946275. Dividing an already averaged tail loss by a fixed accumulation count of two would halve its intended contribution.</p><h3>Training versus inference</h3><p>The resulting prediction at x=11 is about 2.67917, far from target 23: one short epoch is not convergence. Inference uses fixed parameters and the same preprocessing; labels and backward updates are unnecessary. Validation may guide model selection; reserve the held-out test for the frozen procedure. An epoch with replacement is a declared draw budget, not necessarily a visit to every record.</p><h3>Diagnose failed equivalence</h3><p>Compare accumulated updates with physical batches using the same samples and reduction. BatchNorm statistics, dropout draws, clipping per microbatch, adaptive optimizer steps and floating-point order can break exact equivalence. Clear gradients at the start of each window, accumulate all contributions, and step once at its end.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU file decoding, NumPy calculations and scikit-learn fitting. <a href=\"native/ai-foundations/README.md\">Native lab instructions</a> · <a href=\"native/ai-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Change microbatches to 4,3,3 and accumulate the first two. How many samples normalize each update? What if the original tail is dropped?</p><details><summary>Worked answer</summary><p>The windows have 7 and 3 samples: 3 passes and 2 updates, with a different optimization path from 8 and 2. Dropping the final partial batch in 4,4,2 processes only 8 samples and performs one update; do not report all 10 as visited.</p></details>",
    "prerequisites": [
      "ml-learning-setup"
    ],
    "cards": [
      [
        "Epoch vs update?",
        "An epoch is a declared sampling pass/budget; an update changes parameters."
      ],
      [
        "When does accumulation equal a larger batch?",
        "When per-sample contributions and reduction match at fixed parameters, without differently scheduled or batch-dependent operations."
      ],
      [
        "Change microbatches to 4,3,3 and accumulate the first two. How many samples normalize each update? What if the original tail is dropped?",
        "The windows have 7 and 3 samples: 3 passes and 2 updates, with a different optimization path from 8 and 2. Dropping the final partial batch in 4,4,2 processes only 8 samples and performs one update; do not report all 10 as visited."
      ]
    ],
    "quiz": {
      "q": "What normalizes the last window here?",
      "options": [
        "Its actual 2 samples",
        "The nominal microbatch size 4",
        "A fixed accumulation count applied to the already averaged tail"
      ],
      "answer": 0,
      "why": "Normalize the gradient sum by actual contributing samples."
    },
    "sources": [
      [
        "PyTorch gradient accumulation",
        "https://docs.pytorch.org/docs/stable/notes/amp_examples.html#gradient-accumulation"
      ],
      [
        "D2L linear regression",
        "https://d2l.ai/chapter_linear-regression/linear-regression.html"
      ]
    ],
    "scenarios": [
      {
        "id": "epoch-accumulation-trace",
        "title": "Follow the checked calculation",
        "file": "epoch_accumulation.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Result{double w=0,b=0;int seen=0,updates=0;};\nResult train(const std::vector<std::vector<int>>& windows){\n Result r;int x=1;\n for(const auto& win:windows){double gw=0,gb=0;int count=0;\n  for(int n:win)for(int i=0;i<n;++i,++x){double e=r.w*x+r.b-(2*x+1);gw+=e*x;gb+=e;++count;}\n  if(count){r.w-=.001*gw/count;r.b-=.001*gb/count;r.seen+=count;++r.updates;}}\n return r;\n}\nint main(){auto a=train({{4,4},{2}}),b=train({{8},{2}});\n std::cout<<std::fixed<<std::setprecision(6)<<\"seen \"<<a.seen<<\" updates \"<<a.updates<<\"\\nw \"<<a.w<<\" b \"<<a.b<<\"\\ninference_x11 \"<<11*a.w+a.b<<'\\n';\n return a.seen==10&&a.updates==2&&std::abs(a.w-b.w)<1e-12&&std::abs(a.w-.24088225)<1e-12?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "seen 10 updates 2\nw 0.240882 b 0.029463\ninference_x11 2.679167\n",
        "steps": [
          {
            "label": "Keep weights fixed",
            "detail": "Two microbatches contribute eight samples at w=b=0."
          },
          {
            "label": "Reduce once",
            "detail": "dw=−444/8, db=−80/8; update to .0555 and .01."
          },
          {
            "label": "Flush the tail",
            "detail": "Two remaining samples; divide their summed gradients by 2."
          },
          {
            "label": "Inference",
            "detail": "Use fixed parameters at x=11 without labels or updates."
          }
        ],
        "frames": [
          {
            "expression": "Keep weights fixed",
            "objects": [
              {
                "name": "State",
                "detail": "Two microbatches contribute eight samples at w=b=0."
              }
            ]
          },
          {
            "expression": "Reduce once",
            "objects": [
              {
                "name": "State",
                "detail": "dw=−444/8, db=−80/8; update to .0555 and .01."
              }
            ]
          },
          {
            "expression": "Flush the tail",
            "objects": [
              {
                "name": "State",
                "detail": "Two remaining samples; divide their summed gradients by 2."
              }
            ]
          },
          {
            "expression": "Inference",
            "objects": [
              {
                "name": "State",
                "detail": "Use fixed parameters at x=11 without labels or updates."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "probability-uncertainty",
    "number": "84",
    "path": 3,
    "subject": "ai",
    "topic": "AI-03",
    "title": "Correlated frames are not independent evidence.",
    "subtitle": "Covariance, support boundaries and an exact grouped bootstrap.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-03 probability-uncertainty Correlated frames are not independent evidence. Covariance, support boundaries and an exact grouped bootstrap.",
    "file": "probability_uncertainty.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble variance(const std::vector<double>& v){double m=std::accumulate(v.begin(),v.end(),0.)/v.size(),s=0;for(double x:v)s+=(x-m)*(x-m);return s/v.size();}\ndouble ce(const std::array<double,2>& p,const std::array<double,2>& q){double s=0;for(int i=0;i<2;++i){if(p[i]==0)continue;if(q[i]==0)return std::numeric_limits<double>::infinity();s-=p[i]*std::log(q[i]);}return s;}\nint main(){std::array<double,4> f{0,0,2,2};std::vector<double> rows,groups;\n for(double a:f)for(double b:f)for(double c:f)for(double d:f)rows.push_back((a+b+c+d)/4);\n for(double a:{0.,2.})for(double b:{0.,2.})groups.push_back((a+b)/2);\n double products=0;for(int x=1;x<=3;++x)products+=(x-2)*(2*x-4);\n std::cout<<std::fixed<<std::setprecision(6)<<\"population_cov \"<<products/3<<\" sample_cov \"<<products/2<<\"\\nrow_variance \"<<variance(rows)<<\" session_variance \"<<variance(groups)<<\"\\nzero_mass_ce \"<<ce({1,0},{1,0})<<\" unsupported_is_infinite \"<<std::isinf(ce({.5,.5},{1,0}))<<'\\n';\n return variance(rows)==.25&&variance(groups)==.5&&std::isinf(ce({.5,.5},{1,0}))?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Covariance is joint variation, not causality. Declare N versus N−1. Zero target mass contributes zero to information loss, but positive target mass assigned zero probability gives infinite loss. Bootstrap the independent unit—often a drive—not adjacent frames.</p>",
    "understand": "<h3>Analogy: another witness versus a repeated statement</h3><p>Two identical frames from one session resemble hearing the same witness twice: many observations need not add independent evidence. The analogy is limited because correlation can vary continuously and its structure requires justification.</p><h3>Work the covariance</h3><p>For x=[1,2,3], y=[2,4,6], the means are 2 and 4. Centered products are [2,0,2]. Population covariance is 4/3; the N−1 sample convention gives 2. Units are x-units × y-units. Correlation divides by both standard deviations and is undefined for a constant variable.</p><h3>Support is part of the contract</h3><p>A discrete distribution is finite, nonnegative and sums to one within a stated tolerance. CE(P,Q)=−Σp log q uses natural logs here, so units are nats. Skip only p=0 terms. P=[1,0],Q=[1,0] gives zero; P=[.5,.5],Q=[1,0] gives infinity. An epsilon floor changes the objective. For finite logits, log-softmax can improve stability without silently redefining support.</p><h3>Enumerate the sampling distribution</h3><p>Take sessions A=[0,0], B=[2,2], overall mean 1. A row bootstrap draws four frames with replacement: individual variance 1, mean variance 1/4. A session bootstrap draws two whole sessions: possible means 0,1,1,2 have variance 1/2. C++ enumerates all 4⁴ row samples and 2² session samples exactly.</p><h3>What this experiment establishes</h3><p>It exposes the effect of choosing the wrong resampling unit. Two groups are far too few for a trustworthy deployment interval. A bootstrap targets a declared statistic under sampling assumptions; it cannot repair dataset shift, annotation bias or missing conditions. Repeated subjects across drives may require larger independent groups.</p><h3>Debug an overconfident metric</h3><p>Inspect independent-group counts, prevalence, averaging policy and the statistic being estimated. Standard deviation describes spread; standard error describes estimator variability. Neither is automatically a calibrated probability of one driving event. A model score also needs calibration evidence before it is read as a posterior.</p>",
    "deep": "<h3>Analogy: another witness versus a repeated statement</h3><p>Two identical frames from one session resemble hearing the same witness twice: many observations need not add independent evidence. The analogy is limited because correlation can vary continuously and its structure requires justification.</p><h3>Work the covariance</h3><p>For x=[1,2,3], y=[2,4,6], the means are 2 and 4. Centered products are [2,0,2]. Population covariance is 4/3; the N−1 sample convention gives 2. Units are x-units × y-units. Correlation divides by both standard deviations and is undefined for a constant variable.</p><h3>Support is part of the contract</h3><p>A discrete distribution is finite, nonnegative and sums to one within a stated tolerance. CE(P,Q)=−Σp log q uses natural logs here, so units are nats. Skip only p=0 terms. P=[1,0],Q=[1,0] gives zero; P=[.5,.5],Q=[1,0] gives infinity. An epsilon floor changes the objective. For finite logits, log-softmax can improve stability without silently redefining support.</p><h3>Enumerate the sampling distribution</h3><p>Take sessions A=[0,0], B=[2,2], overall mean 1. A row bootstrap draws four frames with replacement: individual variance 1, mean variance 1/4. A session bootstrap draws two whole sessions: possible means 0,1,1,2 have variance 1/2. C++ enumerates all 4⁴ row samples and 2² session samples exactly.</p><h3>What this experiment establishes</h3><p>It exposes the effect of choosing the wrong resampling unit. Two groups are far too few for a trustworthy deployment interval. A bootstrap targets a declared statistic under sampling assumptions; it cannot repair dataset shift, annotation bias or missing conditions. Repeated subjects across drives may require larger independent groups.</p><h3>Debug an overconfident metric</h3><p>Inspect independent-group counts, prevalence, averaging policy and the statistic being estimated. Standard deviation describes spread; standard error describes estimator variability. Neither is automatically a calibrated probability of one driving event. A model score also needs calibration evidence before it is read as a posterior.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU file decoding, NumPy calculations and scikit-learn fitting. <a href=\"native/ai-foundations/README.md\">Native lab instructions</a> · <a href=\"native/ai-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Repeat each frame until each of the two sessions has 100 identical frames. What does the mistaken row bootstrap report?</p><details><summary>Worked answer</summary><p>With 200 rows it gives mean variance 1/200=.005. Resampling the same two sessions still gives .5. Repeated correlated observations do not create independent sessions.</p></details>",
    "prerequisites": [
      "probability-learning"
    ],
    "cards": [
      [
        "Population vs sample covariance?",
        "N for the population convention; N−1 for the usual unbiased IID sample estimate."
      ],
      [
        "Why not silently clamp q=0?",
        "It changes the loss and hides a support violation; state the numerical policy."
      ],
      [
        "Repeat each frame until each of the two sessions has 100 identical frames. What does the mistaken row bootstrap report?",
        "With 200 rows it gives mean variance 1/200=.005. Resampling the same two sessions still gives .5. Repeated correlated observations do not create independent sessions."
      ]
    ],
    "quiz": {
      "q": "Which bootstrap matches the declared units?",
      "options": [
        "Whole-session resampling",
        "Independent frame resampling",
        "Repeat frames to narrow the interval"
      ],
      "answer": 0,
      "why": "The independence assumption is between sessions, not between identical frames."
    },
    "sources": [
      [
        "NumPy covariance",
        "https://numpy.org/doc/stable/reference/generated/numpy.cov.html"
      ],
      [
        "SciPy bootstrap",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html"
      ]
    ],
    "scenarios": [
      {
        "id": "probability-uncertainty-trace",
        "title": "Follow the checked calculation",
        "file": "probability_uncertainty.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble variance(const std::vector<double>& v){double m=std::accumulate(v.begin(),v.end(),0.)/v.size(),s=0;for(double x:v)s+=(x-m)*(x-m);return s/v.size();}\ndouble ce(const std::array<double,2>& p,const std::array<double,2>& q){double s=0;for(int i=0;i<2;++i){if(p[i]==0)continue;if(q[i]==0)return std::numeric_limits<double>::infinity();s-=p[i]*std::log(q[i]);}return s;}\nint main(){std::array<double,4> f{0,0,2,2};std::vector<double> rows,groups;\n for(double a:f)for(double b:f)for(double c:f)for(double d:f)rows.push_back((a+b+c+d)/4);\n for(double a:{0.,2.})for(double b:{0.,2.})groups.push_back((a+b)/2);\n double products=0;for(int x=1;x<=3;++x)products+=(x-2)*(2*x-4);\n std::cout<<std::fixed<<std::setprecision(6)<<\"population_cov \"<<products/3<<\" sample_cov \"<<products/2<<\"\\nrow_variance \"<<variance(rows)<<\" session_variance \"<<variance(groups)<<\"\\nzero_mass_ce \"<<ce({1,0},{1,0})<<\" unsupported_is_infinite \"<<std::isinf(ce({.5,.5},{1,0}))<<'\\n';\n return variance(rows)==.25&&variance(groups)==.5&&std::isinf(ce({.5,.5},{1,0}))?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "population_cov 1.333333 sample_cov 2.000000\nrow_variance 0.250000 session_variance 0.500000\nzero_mass_ce 0.000000 unsupported_is_infinite 1\n",
        "steps": [
          {
            "label": "Center",
            "detail": "Deviations are [−1,0,1] and [−2,0,2]."
          },
          {
            "label": "Covariance",
            "detail": "Products sum to 4; denominator 3 versus 2 changes convention."
          },
          {
            "label": "Rows",
            "detail": "256 four-row bootstrap samples give variance .25."
          },
          {
            "label": "Sessions",
            "detail": "Four two-session samples give variance .5."
          }
        ],
        "frames": [
          {
            "expression": "Center",
            "objects": [
              {
                "name": "State",
                "detail": "Deviations are [−1,0,1] and [−2,0,2]."
              }
            ]
          },
          {
            "expression": "Covariance",
            "objects": [
              {
                "name": "State",
                "detail": "Products sum to 4; denominator 3 versus 2 changes convention."
              }
            ]
          },
          {
            "expression": "Rows",
            "objects": [
              {
                "name": "State",
                "detail": "256 four-row bootstrap samples give variance .25."
              }
            ]
          },
          {
            "expression": "Sessions",
            "objects": [
              {
                "name": "State",
                "detail": "Four two-session samples give variance .5."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "annotation-audit",
    "number": "85",
    "path": 3,
    "subject": "ai",
    "topic": "AI-04",
    "title": "Audit the manifest before training the model.",
    "subtitle": "Coordinates, corrupt files, copied scenes and repaired partitions.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-04 annotation-audit Audit the manifest before training the model. Coordinates, corrupt files, copied scenes and repaired partitions.",
    "file": "annotation_audit.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nbool convert(const std::array<double,4>& v,double W,double H,std::array<double,4>& out){\n if(!std::isfinite(W)||!std::isfinite(H)||W<=0||H<=0)return false;\n for(double a:v)if(!std::isfinite(a))return false;\n if(v[2]<=0||v[3]<=0||v[2]>1||v[3]>1)return false;\n out={(v[0]-v[2]/2)*W,(v[1]-v[3]/2)*H,(v[0]+v[2]/2)*W,(v[1]+v[3]/2)*H};return out[0]>=0&&out[1]>=0&&out[2]<=W&&out[3]<=H;\n}\nint main(){std::array<double,4> b{},unused{};bool valid=convert({.5,.5,.5,.5},8,4,b);\n std::cout<<\"xyxy\";for(double x:b)std::cout<<' '<<x;std::cout<<'\\n';\n bool negative=convert({.5,.5,-.5,.5},8,4,unused),outside=convert({1,.5,.5,.5},8,4,unused);\n struct Record{std::string hash,split;};std::vector<Record> rows{{\"same\",\"train\"},{\"same\",\"validation\"},{\"different\",\"validation\"}};\n int leaks=0;for(std::size_t i=0;i<rows.size();++i)for(std::size_t j=0;j<i;++j)if(rows[i].hash==rows[j].hash&&rows[i].split!=rows[j].split)++leaks;\n for(auto& r:rows)if(r.hash==\"same\")r.split=\"train\";\n std::cout<<\"invalid_rejected \"<<(!negative&&!outside)<<\" duplicate_pairs \"<<leaks<<\" repaired \"<<(rows[0].split==rows[1].split)<<'\\n';\n return valid&&b==std::array<double,4>{2,1,6,3}&&!negative&&!outside&&leaks==1?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Validate an explicit annotation contract against decoded files. Missing images are not negatives. Hashes detect byte copies; near-duplicate scores nominate review candidates. Split connected scene/subject/duplicate groups before fitting transforms or selecting models.</p>",
    "understand": "<h3>Analogy: inspect labels and parcels</h3><p>The manifest is the address book; decoding checks whether parcels actually contain usable pixels. A filename is not proof of content. The analogy ends at validation: semantics and ambiguous labels need informed annotation review.</p><h3>One box in three formats</h3><p>Use continuous edges [0,W]×[0,H], not inclusive pixel indices. For an 8×4 image, normalized center-size [.5,.5,.5,.5] maps to xyxy=[2,1,6,3] and pixel xywh=[2,1,4,2]. COCO-style boxes use pixel xywh; YOLO-style detection labels commonly use normalized center-size with separate class IDs. Check the exact dataset variant. Inclusive XML/VOC coordinates need explicit conversion based on the producing tool.</p><h3>Reject broken records deliberately</h3><p>Check existence, actual decode, dimensions, channels, dtype, class range, finite coordinates, positive area and bounds. A reviewed zero-object image differs from a missing label. Quarantine failures with reasons; silently dropping them can alter class/condition distributions. Decode all files for a release audit, not only familiar extensions.</p><h3>Exact versus near duplicates</h3><p>The native fixture writes PNGs, copies one, changes another by one intensity level and creates a corrupt file. SHA-256 finds the copy. Pixel mean absolute difference identifies the aligned near-copy, but can fail after cropping/resizing and can confuse different simple scenes. Use candidate search plus review and metadata, not this toy threshold as universal semantic deduplication.</p><h3>Repair the partition at component level</h3><p>Different drive IDs can still contain copied frames. Build connected components from scene/subject constraints and confirmed duplicates; keep a whole component in one partition. The executable fixture finds a hash crossing train/validation and repairs that component. A future-time evaluation instead needs chronological boundaries and an appropriate gap; enforce identity separation too if that is the generalization question. Perfect class balance can conflict with these constraints.</p><h3>Record the data you really have</h3><p>Report class/scene/condition counts by split, missing/corrupt rates, box-size/aspect distributions and ignored/ambiguous labels. Agree on occlusion and truncation rules. Stratification preserves proportions when feasible; GroupKFold separates groups. Fit scaling/imputation inside each training fold. Cross-validation supports development; it does not replace an untouched final evaluation.</p>",
    "deep": "<h3>Analogy: inspect labels and parcels</h3><p>The manifest is the address book; decoding checks whether parcels actually contain usable pixels. A filename is not proof of content. The analogy ends at validation: semantics and ambiguous labels need informed annotation review.</p><h3>One box in three formats</h3><p>Use continuous edges [0,W]×[0,H], not inclusive pixel indices. For an 8×4 image, normalized center-size [.5,.5,.5,.5] maps to xyxy=[2,1,6,3] and pixel xywh=[2,1,4,2]. COCO-style boxes use pixel xywh; YOLO-style detection labels commonly use normalized center-size with separate class IDs. Check the exact dataset variant. Inclusive XML/VOC coordinates need explicit conversion based on the producing tool.</p><h3>Reject broken records deliberately</h3><p>Check existence, actual decode, dimensions, channels, dtype, class range, finite coordinates, positive area and bounds. A reviewed zero-object image differs from a missing label. Quarantine failures with reasons; silently dropping them can alter class/condition distributions. Decode all files for a release audit, not only familiar extensions.</p><h3>Exact versus near duplicates</h3><p>The native fixture writes PNGs, copies one, changes another by one intensity level and creates a corrupt file. SHA-256 finds the copy. Pixel mean absolute difference identifies the aligned near-copy, but can fail after cropping/resizing and can confuse different simple scenes. Use candidate search plus review and metadata, not this toy threshold as universal semantic deduplication.</p><h3>Repair the partition at component level</h3><p>Different drive IDs can still contain copied frames. Build connected components from scene/subject constraints and confirmed duplicates; keep a whole component in one partition. The executable fixture finds a hash crossing train/validation and repairs that component. A future-time evaluation instead needs chronological boundaries and an appropriate gap; enforce identity separation too if that is the generalization question. Perfect class balance can conflict with these constraints.</p><h3>Record the data you really have</h3><p>Report class/scene/condition counts by split, missing/corrupt rates, box-size/aspect distributions and ignored/ambiguous labels. Agree on occlusion and truncation rules. Stratification preserves proportions when feasible; GroupKFold separates groups. Fit scaling/imputation inside each training fold. Cross-validation supports development; it does not replace an untouched final evaluation.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU file decoding, NumPy calculations and scikit-learn fitting. <a href=\"native/ai-foundations/README.md\">Native lab instructions</a> · <a href=\"native/ai-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Two frames have different names and drive IDs but identical bytes across train and validation. Is drive grouping enough? Convert xywh [2,1,4,2] to normalized center-size for 8×4.</p><details><summary>Worked answer</summary><p>No: confirm the duplicate and keep the connected component in one partition, then rebuild affected evaluation decisions. The inverse is [(2+4/2)/8,(1+2/2)/4,4/8,2/4]=[.5,.5,.5,.5].</p></details>",
    "prerequisites": [
      "dataset-integrity"
    ],
    "cards": [
      [
        "Missing label vs negative?",
        "A negative was reviewed and has zero objects; a missing label is unknown."
      ],
      [
        "Low pixel distance proves duplication?",
        "No: it is a candidate rule with geometric and semantic failure modes."
      ],
      [
        "Two frames have different names and drive IDs but identical bytes across train and validation. Is drive grouping enough? Convert xywh [2,1,4,2] to normalized center-size for 8×4.",
        "No: confirm the duplicate and keep the connected component in one partition, then rebuild affected evaluation decisions. The inverse is [(2+4/2)/8,(1+2/2)/4,4/8,2/4]=[.5,.5,.5,.5]."
      ]
    ],
    "quiz": {
      "q": "Which split catches copies under different drive names?",
      "options": [
        "Keep confirmed duplicate components together",
        "Group by filename alone",
        "Stratify only by class"
      ],
      "answer": 0,
      "why": "Content relationships add constraints beyond names or drive IDs."
    },
    "sources": [
      [
        "Pillow decoding",
        "https://pillow.readthedocs.io/en/stable/reference/Image.html"
      ],
      [
        "Grouped/time cross-validation",
        "https://scikit-learn.org/stable/modules/cross_validation.html"
      ],
      [
        "COCO format",
        "https://cocodataset.org/#format-data"
      ]
    ],
    "scenarios": [
      {
        "id": "annotation-audit-trace",
        "title": "Follow the checked calculation",
        "file": "annotation_audit.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nbool convert(const std::array<double,4>& v,double W,double H,std::array<double,4>& out){\n if(!std::isfinite(W)||!std::isfinite(H)||W<=0||H<=0)return false;\n for(double a:v)if(!std::isfinite(a))return false;\n if(v[2]<=0||v[3]<=0||v[2]>1||v[3]>1)return false;\n out={(v[0]-v[2]/2)*W,(v[1]-v[3]/2)*H,(v[0]+v[2]/2)*W,(v[1]+v[3]/2)*H};return out[0]>=0&&out[1]>=0&&out[2]<=W&&out[3]<=H;\n}\nint main(){std::array<double,4> b{},unused{};bool valid=convert({.5,.5,.5,.5},8,4,b);\n std::cout<<\"xyxy\";for(double x:b)std::cout<<' '<<x;std::cout<<'\\n';\n bool negative=convert({.5,.5,-.5,.5},8,4,unused),outside=convert({1,.5,.5,.5},8,4,unused);\n struct Record{std::string hash,split;};std::vector<Record> rows{{\"same\",\"train\"},{\"same\",\"validation\"},{\"different\",\"validation\"}};\n int leaks=0;for(std::size_t i=0;i<rows.size();++i)for(std::size_t j=0;j<i;++j)if(rows[i].hash==rows[j].hash&&rows[i].split!=rows[j].split)++leaks;\n for(auto& r:rows)if(r.hash==\"same\")r.split=\"train\";\n std::cout<<\"invalid_rejected \"<<(!negative&&!outside)<<\" duplicate_pairs \"<<leaks<<\" repaired \"<<(rows[0].split==rows[1].split)<<'\\n';\n return valid&&b==std::array<double,4>{2,1,6,3}&&!negative&&!outside&&leaks==1?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "xyxy 2 1 6 3\ninvalid_rejected 1 duplicate_pairs 1 repaired 1\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "8×4 image and continuous box edges."
          },
          {
            "label": "Convert",
            "detail": "Center (4,2), size (4,2), corners (2,1),(6,3)."
          },
          {
            "label": "Audit",
            "detail": "Reject invalid boxes; Python decodes real files."
          },
          {
            "label": "Repair",
            "detail": "Confirmed identical hashes connect records; keep their component together."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "8×4 image and continuous box edges."
              }
            ]
          },
          {
            "expression": "Convert",
            "objects": [
              {
                "name": "State",
                "detail": "Center (4,2), size (4,2), corners (2,1),(6,3)."
              }
            ]
          },
          {
            "expression": "Audit",
            "objects": [
              {
                "name": "State",
                "detail": "Reject invalid boxes; Python decodes real files."
              }
            ]
          },
          {
            "expression": "Repair",
            "objects": [
              {
                "name": "State",
                "detail": "Confirmed identical hashes connect records; keep their component together."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sampler-verification",
    "number": "86",
    "path": 3,
    "subject": "ai",
    "topic": "AI-05",
    "title": "Measure what your sampler and loader really do.",
    "subtitle": "Weighted draws, padding masks and bounded prefetch.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-05 sampler-verification Measure what your sampler and loader really do. Weighted draws, padding masks and bounded prefetch.",
    "file": "sampler_verification.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double expected=10.*9/(90+10*9);std::vector<std::vector<int>> seq{{1,2},{3,4,5,6,7},{8,9,10}};\n std::array<std::array<int,5>,3> padded{};std::array<std::array<bool,5>,3> valid{};\n for(std::size_t i=0;i<seq.size();++i)for(std::size_t j=0;j<seq[i].size();++j){padded[i][j]=seq[i][j];valid[i][j]=true;}\n int sum=0,count=0;for(int i=0;i<3;++i)for(int j=0;j<5;++j)if(valid[i][j]){sum+=padded[i][j];++count;}\n std::cout<<std::fixed<<std::setprecision(6)<<\"minority_expected \"<<expected<<\"\\nvalid \"<<count<<\" allocated 15\\nmasked_mean \"<<double(sum)/count<<\" padded_mean \"<<double(sum)/15<<'\\n';return expected==.5&&count==10&&sum==55?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>The sampler chooses indices, collate forms batches, and the loader delivers data. Weighted replacement changes expected frequencies and can repeat samples. Padding needs explicit validity masks. Prefetch trades memory for overlap; additional workers require measurement.</p>",
    "understand": "<h3>Analogy: tickets, trays and kitchen staff</h3><p>Sampling draws tickets, collate arranges items on a tray, and workers prepare trays ahead of use. More staff cannot solve a shared bottleneck or excessive coordination. The analogy does not model process startup, cache locality or GPU transfer; measure these separately.</p><h3>Calculate probabilities first</h3><p>90 majority records have weight 1 each; 10 minority records weight 9 each. Total mass is 180, minority mass 90, expected minority share .5. These are per-record weights. The native lab draws 20,000 seeded indices with replacement and checks a tolerance; a separate permutation visits all 100 records once.</p><h3>Replacement changes an epoch</h3><p>A replacement epoch is a declared draw budget and may repeat or omit records. Drawing every record without replacement eventually gives the original 90/10 class count, even if weighted ordering changes. Keep the declared evaluation set unchanged. Sampling and loss weighting can double-correct imbalance unless the resulting objective is derived deliberately.</p><h3>Collate variable lengths</h3><p>Lengths [2,5,3] fit a 3×5 allocation: 15 slots, 10 valid observations. Values 1…10 sum to 55; valid-token mean is 5.5, while dividing by allocated slots gives 3.666667. Carry lengths/masks—zero can be a valid token. Bucketing reduces padding but can change order distribution; state the loss reduction.</p><h3>Run an actual bounded loader</h3><p>The Python script writes 24 local 64×64 RGB PNGs and decodes them over 240 ordered loads: serially, then with two threads and at most four pending futures. Checksums must agree. perf_counter measures wall time. These small files may be cached; no PyTorch multiprocessing, pinned transfer or GPU work is involved.</p><h3>Explain the bottleneck</h3><p>Repeat cold/warm runs; separate decode, transforms, queue waits, batch memory and accelerator idle time. Prefetch memory is roughly outstanding batches × batch bytes plus temporary/runtime buffers. Our limit bounds futures, not total allocation. Thread dispatch and locks can make the threaded path slower. Choose workers and transfer strategy only after measuring the real stack.</p><h3>Recorded host decode experiment</h3><div class=\"foundation-reading\"><article><strong>0 worker threads</strong><p>240 images · 38.32 ms · 6263 images/s</p><p>Peak outstanding tasks 0; checksum 126812160.</p></article><article><strong>2 worker threads</strong><p>240 images · 78.58 ms · 3054 images/s</p><p>Peak outstanding tasks 4; checksum 126812160.</p></article></div><p>One measured local 64×64 PNG run; warm cache possible. Repeat on your actual pipeline. No GPU or PyTorch loader was measured.</p>",
    "deep": "<h3>Analogy: tickets, trays and kitchen staff</h3><p>Sampling draws tickets, collate arranges items on a tray, and workers prepare trays ahead of use. More staff cannot solve a shared bottleneck or excessive coordination. The analogy does not model process startup, cache locality or GPU transfer; measure these separately.</p><h3>Calculate probabilities first</h3><p>90 majority records have weight 1 each; 10 minority records weight 9 each. Total mass is 180, minority mass 90, expected minority share .5. These are per-record weights. The native lab draws 20,000 seeded indices with replacement and checks a tolerance; a separate permutation visits all 100 records once.</p><h3>Replacement changes an epoch</h3><p>A replacement epoch is a declared draw budget and may repeat or omit records. Drawing every record without replacement eventually gives the original 90/10 class count, even if weighted ordering changes. Keep the declared evaluation set unchanged. Sampling and loss weighting can double-correct imbalance unless the resulting objective is derived deliberately.</p><h3>Collate variable lengths</h3><p>Lengths [2,5,3] fit a 3×5 allocation: 15 slots, 10 valid observations. Values 1…10 sum to 55; valid-token mean is 5.5, while dividing by allocated slots gives 3.666667. Carry lengths/masks—zero can be a valid token. Bucketing reduces padding but can change order distribution; state the loss reduction.</p><h3>Run an actual bounded loader</h3><p>The Python script writes 24 local 64×64 RGB PNGs and decodes them over 240 ordered loads: serially, then with two threads and at most four pending futures. Checksums must agree. perf_counter measures wall time. These small files may be cached; no PyTorch multiprocessing, pinned transfer or GPU work is involved.</p><h3>Explain the bottleneck</h3><p>Repeat cold/warm runs; separate decode, transforms, queue waits, batch memory and accelerator idle time. Prefetch memory is roughly outstanding batches × batch bytes plus temporary/runtime buffers. Our limit bounds futures, not total allocation. Thread dispatch and locks can make the threaded path slower. Choose workers and transfer strategy only after measuring the real stack.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU file decoding, NumPy calculations and scikit-learn fitting. <a href=\"native/ai-foundations/README.md\">Native lab instructions</a> · <a href=\"native/ai-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>If minority weight becomes 3, predict its share. Can value!=0 identify padding when zero is a valid observation?</p><details><summary>Worked answer</summary><p>The expected share is 30/(90+30)=.25. No: use explicit lengths/masks. Loader timing here describes a local CPU fixture, not Jetson, Qualcomm or full training throughput.</p></details><h3>Recorded host decode experiment</h3><div class=\"foundation-reading\"><article><strong>0 worker threads</strong><p>240 images · 38.32 ms · 6263 images/s</p><p>Peak outstanding tasks 0; checksum 126812160.</p></article><article><strong>2 worker threads</strong><p>240 images · 78.58 ms · 3054 images/s</p><p>Peak outstanding tasks 4; checksum 126812160.</p></article></div><p>One measured local 64×64 PNG run; warm cache possible. Repeat on your actual pipeline. No GPU or PyTorch loader was measured.</p>",
    "prerequisites": [
      "sampling-batches"
    ],
    "cards": [
      [
        "Does weighted replacement guarantee exact balance?",
        "No, finite draws vary and can repeat indices."
      ],
      [
        "Why count valid elements?",
        "Padding is storage; loss normalization defines the objective."
      ],
      [
        "If minority weight becomes 3, predict its share. Can value!=0 identify padding when zero is a valid observation?",
        "The expected share is 30/(90+30)=.25. No: use explicit lengths/masks. Loader timing here describes a local CPU fixture, not Jetson, Qualcomm or full training throughput."
      ]
    ],
    "quiz": {
      "q": "Why might two threads be slower?",
      "options": [
        "Small work items can cost less than dispatch and coordination",
        "Two threads guarantee twice the throughput",
        "Identical checksums prove optimal performance"
      ],
      "answer": 0,
      "why": "Correct delivery and performance are separate properties."
    },
    "sources": [
      [
        "PyTorch data contracts",
        "https://docs.pytorch.org/docs/stable/data.html"
      ],
      [
        "NumPy choice",
        "https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.choice.html"
      ],
      [
        "Python futures",
        "https://docs.python.org/3/library/concurrent.futures.html"
      ]
    ],
    "scenarios": [
      {
        "id": "sampler-verification-trace",
        "title": "Follow the checked calculation",
        "file": "sampler_verification.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){double expected=10.*9/(90+10*9);std::vector<std::vector<int>> seq{{1,2},{3,4,5,6,7},{8,9,10}};\n std::array<std::array<int,5>,3> padded{};std::array<std::array<bool,5>,3> valid{};\n for(std::size_t i=0;i<seq.size();++i)for(std::size_t j=0;j<seq[i].size();++j){padded[i][j]=seq[i][j];valid[i][j]=true;}\n int sum=0,count=0;for(int i=0;i<3;++i)for(int j=0;j<5;++j)if(valid[i][j]){sum+=padded[i][j];++count;}\n std::cout<<std::fixed<<std::setprecision(6)<<\"minority_expected \"<<expected<<\"\\nvalid \"<<count<<\" allocated 15\\nmasked_mean \"<<double(sum)/count<<\" padded_mean \"<<double(sum)/15<<'\\n';return expected==.5&&count==10&&sum==55?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "minority_expected 0.500000\nvalid 10 allocated 15\nmasked_mean 5.500000 padded_mean 3.666667\n",
        "steps": [
          {
            "label": "Weights",
            "detail": "90×1 and 10×9 mass imply .5 minority share."
          },
          {
            "label": "Collate",
            "detail": "3×5 storage has five invalid slots."
          },
          {
            "label": "Mask",
            "detail": "Sum 55 across ten valid entries."
          },
          {
            "label": "Measure",
            "detail": "Native decoding measures delivery cost and verifies identical checksums."
          }
        ],
        "frames": [
          {
            "expression": "Weights",
            "objects": [
              {
                "name": "State",
                "detail": "90×1 and 10×9 mass imply .5 minority share."
              }
            ]
          },
          {
            "expression": "Collate",
            "objects": [
              {
                "name": "State",
                "detail": "3×5 storage has five invalid slots."
              }
            ]
          },
          {
            "expression": "Mask",
            "objects": [
              {
                "name": "State",
                "detail": "Sum 55 across ten valid entries."
              }
            ]
          },
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Native decoding measures delivery cost and verifies identical checksums."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "augmentation-contracts",
    "number": "87",
    "path": 3,
    "subject": "ai",
    "topic": "AI-06",
    "title": "An image transform is also a label transform.",
    "subtitle": "Boxes, masks, keypoints and mixed-image targets.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-06 augmentation-contracts An image transform is also a label transform. Boxes, masks, keypoints and mixed-image targets.",
    "file": "augmentation_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){const int W=6,H=4;std::array<int,4>b{1,1,4,3},flip{W-b[2],b[1],W-b[0],b[3]},crop{std::max(0,b[0]-2),b[1],std::min(3,b[2]-2),b[3]};int keypoint=W-1-1,area=0,after=0;\n for(int y=0;y<H;++y)for(int x=0;x<W;++x){bool fg=x>=b[0]&&x<b[2]&&y>=b[1]&&y<b[3];area+=fg;after+=fg&&x>=2&&x<5;}\n std::cout<<\"flipped_box\";for(int v:flip)std::cout<<' '<<v;std::cout<<\"\\nflipped_keypoint_x \"<<keypoint<<\"\\ncropped_box\";for(int v:crop)std::cout<<' '<<v;\n double mix=.25,cut=1.-6./(W*H);std::cout<<\"\\nmask_area \"<<area<<\" cropped_area \"<<after<<std::fixed<<std::setprecision(6)<<\"\\nmixup_target \"<<mix<<' '<<1-mix<<\"\\ncutmix_source_weight \"<<cut<<'\\n';return flip==std::array<int,4>{2,1,5,3}&&keypoint==4&&after==4&&cut==.75?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use the same sampled geometry for image and annotations. Continuous box edges flip with W−x; integer pixel-center indices with W−1−x. Discrete masks need categorical resampling. Classification MixUp/CutMix targets are not universal detection-label policies.</p>",
    "understand": "<h3>Analogy: move the map and its pins</h3><p>Mirroring a map while leaving pins fixed makes the addresses wrong. Transform all corresponding annotations together. Geometry alone cannot decide semantic validity: mirroring a sign or an anatomical image may change its label meaning.</p><h3>Coordinates expose the off-by-one</h3><p>In width 6, box edges [1,1,4,3] flip to [2,1,5,3]. Keypoint pixel index (1,2) flips to (4,2). Edge coordinates span [0,6], indices 0…5. Continuous edge-relative keypoints must instead use their own declared convention.</p><h3>Crop the mask and boxes together</h3><p>Crop columns [2,5), subtract 2 from horizontal edges, and clip to crop width 3: [0,1,2,3]. Foreground mask area drops from six pixels to four. Drop or ignore zero-area boxes under a documented policy. An out-of-crop keypoint becomes invisible rather than a fabricated clamped location. Nearest resizing preserves class IDs; bilinear interpolation creates meaningless intermediate class numbers.</p><h3>Values have a separate contract</h3><p>Declare RGB/BGR, integer/floating dtype, range and channel mean/std. Standardization (x−mean)/std differs from 0…255→0…1 scaling or unit-vector normalization. Fit statistics on training only; handle constant channels without dividing by zero. Photometric jitter generally leaves geometry unchanged, but must preserve task semantics.</p><h3>Derive mixed targets</h3><p>Classification MixUp uses x′=λxA+(1−λ)xB and the same mixture of one-hot targets. λ=.25 for classes 0 and 1 gives [.25,.75]. CutMix replaces a patch: six realized pixels in a 24-pixel image give source-A weight 1−6/24=.75. Recompute area after clipping. Area weighting is a training convention, not proof that evidence is uniformly distributed.</p><h3>Mosaic transforms each tile separately</h3><p>Four 4×6 tiles form an 8×12 canvas. Add offsets to each box: bottom-right [1,1,4,3] becomes [7,5,10,7]. Real recipes may resize, crop and discard labels, so state their policy. Detection often retains transformed box collections and visibility/weight information; do not substitute the classification soft target automatically.</p><h3>Follow the mask through a flip</h3><svg class=\"foundation-plot\" viewBox=\"0 0 480 210\" role=\"img\" aria-label=\"Two 6 by 4 masks. Original foreground spans columns 1 to 3 and rows 1 to 2; flipped foreground spans columns 2 to 4 and rows 1 to 2.\"><text x=\"20\" y=\"20\" fill=\"currentColor\" font-size=\"14\">Original</text><rect x=\"20\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"20\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"20\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"20\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><text x=\"20\" y=\"190\" fill=\"currentColor\" font-size=\"13\">[1,1,4,3] edges</text><text x=\"260\" y=\"20\" fill=\"currentColor\" font-size=\"14\">After horizontal flip</text><rect x=\"260\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"260\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"260\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"260\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><text x=\"260\" y=\"190\" fill=\"currentColor\" font-size=\"13\">[2,1,5,3] edges</text></svg><p>Orange is foreground, blue background. Box coordinates follow cell edges; keypoint indices use the pixel-index convention.</p>",
    "deep": "<h3>Analogy: move the map and its pins</h3><p>Mirroring a map while leaving pins fixed makes the addresses wrong. Transform all corresponding annotations together. Geometry alone cannot decide semantic validity: mirroring a sign or an anatomical image may change its label meaning.</p><h3>Coordinates expose the off-by-one</h3><p>In width 6, box edges [1,1,4,3] flip to [2,1,5,3]. Keypoint pixel index (1,2) flips to (4,2). Edge coordinates span [0,6], indices 0…5. Continuous edge-relative keypoints must instead use their own declared convention.</p><h3>Crop the mask and boxes together</h3><p>Crop columns [2,5), subtract 2 from horizontal edges, and clip to crop width 3: [0,1,2,3]. Foreground mask area drops from six pixels to four. Drop or ignore zero-area boxes under a documented policy. An out-of-crop keypoint becomes invisible rather than a fabricated clamped location. Nearest resizing preserves class IDs; bilinear interpolation creates meaningless intermediate class numbers.</p><h3>Values have a separate contract</h3><p>Declare RGB/BGR, integer/floating dtype, range and channel mean/std. Standardization (x−mean)/std differs from 0…255→0…1 scaling or unit-vector normalization. Fit statistics on training only; handle constant channels without dividing by zero. Photometric jitter generally leaves geometry unchanged, but must preserve task semantics.</p><h3>Derive mixed targets</h3><p>Classification MixUp uses x′=λxA+(1−λ)xB and the same mixture of one-hot targets. λ=.25 for classes 0 and 1 gives [.25,.75]. CutMix replaces a patch: six realized pixels in a 24-pixel image give source-A weight 1−6/24=.75. Recompute area after clipping. Area weighting is a training convention, not proof that evidence is uniformly distributed.</p><h3>Mosaic transforms each tile separately</h3><p>Four 4×6 tiles form an 8×12 canvas. Add offsets to each box: bottom-right [1,1,4,3] becomes [7,5,10,7]. Real recipes may resize, crop and discard labels, so state their policy. Detection often retains transformed box collections and visibility/weight information; do not substitute the classification soft target automatically.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU file decoding, NumPy calculations and scikit-learn fitting. <a href=\"native/ai-foundations/README.md\">Native lab instructions</a> · <a href=\"native/ai-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Flip pixel index 0 and box interval [0,1] in width 6. A requested 12-pixel CutMix patch clips to six pixels of a 24-pixel image: which area sets the weight?</p><details><summary>Worked answer</summary><p>The index becomes 5; box interval becomes [5,6]. Realized area six gives source-A weight .75; requested area would incorrectly give .5.</p></details><h3>Follow the mask through a flip</h3><svg class=\"foundation-plot\" viewBox=\"0 0 480 210\" role=\"img\" aria-label=\"Two 6 by 4 masks. Original foreground spans columns 1 to 3 and rows 1 to 2; flipped foreground spans columns 2 to 4 and rows 1 to 2.\"><text x=\"20\" y=\"20\" fill=\"currentColor\" font-size=\"14\">Original</text><rect x=\"20\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"20\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"20\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"20\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"50\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"80\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"110\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"140\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"170\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><text x=\"20\" y=\"190\" fill=\"currentColor\" font-size=\"13\">[1,1,4,3] edges</text><text x=\"260\" y=\"20\" fill=\"currentColor\" font-size=\"14\">After horizontal flip</text><rect x=\"260\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"40\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"260\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"70\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"70\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"260\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"100\" width=\"30\" height=\"30\" fill=\"#bc671c\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"100\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"260\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"290\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"320\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"350\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"380\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><rect x=\"410\" y=\"130\" width=\"30\" height=\"30\" fill=\"#245d9b\" opacity=\".7\" stroke=\"white\" stroke-width=\"1\"/><text x=\"260\" y=\"190\" fill=\"currentColor\" font-size=\"13\">[2,1,5,3] edges</text></svg><p>Orange is foreground, blue background. Box coordinates follow cell edges; keypoint indices use the pixel-index convention.</p>",
    "prerequisites": [
      "letterbox-alignment"
    ],
    "cards": [
      [
        "Why not bilinear class masks?",
        "Interpolated IDs are not necessarily valid classes."
      ],
      [
        "Geometrically valid means label-preserving?",
        "No; constrain transforms by the meaning of the task."
      ],
      [
        "Flip pixel index 0 and box interval [0,1] in width 6. A requested 12-pixel CutMix patch clips to six pixels of a 24-pixel image: which area sets the weight?",
        "The index becomes 5; box interval becomes [5,6]. Realized area six gives source-A weight .75; requested area would incorrectly give .5."
      ]
    ],
    "quiz": {
      "q": "How do you flip an integer pixel-center index?",
      "options": [
        "W−1−x",
        "W−x",
        "x−W"
      ],
      "answer": 0,
      "why": "Index zero maps to W−1, unlike a continuous box edge."
    },
    "sources": [
      [
        "Torchvision joint transforms",
        "https://docs.pytorch.org/vision/stable/transforms.html"
      ],
      [
        "MixUp paper",
        "https://arxiv.org/abs/1710.09412"
      ],
      [
        "CutMix paper",
        "https://arxiv.org/abs/1905.04899"
      ]
    ],
    "scenarios": [
      {
        "id": "augmentation-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "augmentation_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){const int W=6,H=4;std::array<int,4>b{1,1,4,3},flip{W-b[2],b[1],W-b[0],b[3]},crop{std::max(0,b[0]-2),b[1],std::min(3,b[2]-2),b[3]};int keypoint=W-1-1,area=0,after=0;\n for(int y=0;y<H;++y)for(int x=0;x<W;++x){bool fg=x>=b[0]&&x<b[2]&&y>=b[1]&&y<b[3];area+=fg;after+=fg&&x>=2&&x<5;}\n std::cout<<\"flipped_box\";for(int v:flip)std::cout<<' '<<v;std::cout<<\"\\nflipped_keypoint_x \"<<keypoint<<\"\\ncropped_box\";for(int v:crop)std::cout<<' '<<v;\n double mix=.25,cut=1.-6./(W*H);std::cout<<\"\\nmask_area \"<<area<<\" cropped_area \"<<after<<std::fixed<<std::setprecision(6)<<\"\\nmixup_target \"<<mix<<' '<<1-mix<<\"\\ncutmix_source_weight \"<<cut<<'\\n';return flip==std::array<int,4>{2,1,5,3}&&keypoint==4&&after==4&&cut==.75?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "flipped_box 2 1 5 3\nflipped_keypoint_x 4\ncropped_box 0 1 2 3\nmask_area 6 cropped_area 4\nmixup_target 0.250000 0.750000\ncutmix_source_weight 0.750000\n",
        "steps": [
          {
            "label": "Flip edges",
            "detail": "Box [1,1,4,3] → [2,1,5,3]."
          },
          {
            "label": "Flip indices",
            "detail": "Keypoint x=1 → 4, not 5."
          },
          {
            "label": "Crop",
            "detail": "Translate and clip box; mask keeps four foreground pixels."
          },
          {
            "label": "Mix",
            "detail": "MixUp λ=.25; realized CutMix area gives source weight .75."
          }
        ],
        "frames": [
          {
            "expression": "Flip edges",
            "objects": [
              {
                "name": "State",
                "detail": "Box [1,1,4,3] → [2,1,5,3]."
              }
            ]
          },
          {
            "expression": "Flip indices",
            "objects": [
              {
                "name": "State",
                "detail": "Keypoint x=1 → 4, not 5."
              }
            ]
          },
          {
            "expression": "Crop",
            "objects": [
              {
                "name": "State",
                "detail": "Translate and clip box; mask keeps four foreground pixels."
              }
            ]
          },
          {
            "expression": "Mix",
            "objects": [
              {
                "name": "State",
                "detail": "MixUp λ=.25; realized CutMix area gives source weight .75."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "classical-model-comparison",
    "number": "88",
    "path": 3,
    "subject": "ai",
    "topic": "AI-07",
    "title": "Compare inductive biases on the same data.",
    "subtitle": "Actual fitted classifiers, clustering and PCA with controlled contracts.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-07 classical-model-comparison Compare inductive biases on the same data. Actual fitted classifiers, clustering and PCA with controlled contracts.",
    "file": "classical_model_comparison.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\n// Python fits all seven models. This C++ experiment isolates distance scaling.\nint nearest(const std::array<std::array<double,2>,2>& x,const std::array<double,2>& q,const std::array<double,2>& scale){\n int best=0;double distance=std::numeric_limits<double>::infinity();\n for(int i=0;i<2;++i){double d=0;for(int j=0;j<2;++j){double v=(x[i][j]-q[j])/scale[j];d+=v*v;}if(d<distance){distance=d;best=i;}}return best;\n}\nint main(){const std::array<std::array<double,2>,2>x{{{0,0},{1,1000}}};const std::array<double,2>q{.9,200};int raw=nearest(x,q,{1,1}),scaled=nearest(x,q,{1,1000});\n std::cout<<\"nearest_raw \"<<raw<<\" nearest_scaled \"<<scaled<<\"\\nregression_at_9 \"<<3*9-2<<'\\n';return raw==0&&scaled==1?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose baselines by task assumptions. Fit preprocessing on training only and compare on one declared validation split. Freeze the procedure before final evaluation. A synthetic-moons winner is not automatically best for your sensor or device.</p>",
    "understand": "<h3>Analogy: different rulers fit different shapes</h3><p>A straight ruler models a linear boundary, neighbors use local examples and trees partition regions. A tool suited to one shape can fail on another. This describes assumptions, not every internal decision.</p><h3>Linear and local models</h3><p>Linear regression predicts an affine real response. Logistic regression models linear log-odds with a sigmoid for binary probability. kNN stores examples and votes locally: small k is flexible and noise-sensitive; larger k smooths. Feature units affect distance; brute-force prediction scales with stored samples and feature dimension.</p><h3>Margins, kernels and partitions</h3><p>Linear SVM balances margin and violations through C. RBF similarity exp(−γ||x−z||²) supports nonlinear boundaries: larger γ is more local, larger C weakens regularization. Trees make axis-aligned splits and can memorize. Forests average varied trees to reduce variance; boosting adds stages aimed at the current objective. No family guarantees improvement on every dataset.</p><h3>One controlled experiment</h3><p>The native script creates 320 noisy moon points (seed 19), then a stratified 224/96 train/validation split (seed 23). Each of seven classifiers has its own training-fitted StandardScaler pipeline. Hyperparameters are fixed in source. The explorer switches actual saved grid predictions and training/validation points. It does not train in the browser; change the native source and regenerate for a new experiment.</p><h3>Unsupervised is not assumption-free</h3><p>k-means minimizes within-cluster squared Euclidean distance to k centroids, favoring compact clusters and depending on scale/initialization. DBSCAN links dense neighborhoods under eps/min_samples and can mark noise; varying density and high-dimensional distances can cause failure. Cluster IDs are arbitrary: the separated-blob fixture uses adjusted Rand agreement, not ID equality. Clusters need not be semantic classes.</p><h3>PCA and bias–variance diagnosis</h3><p>PCA centers features and finds orthogonal directions of large variance. It is not supervised feature importance: scale or nuisance variation can dominate. Rank-one [x,2x] data reconstructs from one component; component signs are arbitrary. High train and validation error suggests underfit or bad features; a large held-out gap suggests variance, leakage or shift concerns. One split cannot isolate causes: inspect learning curves, repeated/grouped evaluation and error slices.</p>",
    "deep": "<h3>Analogy: different rulers fit different shapes</h3><p>A straight ruler models a linear boundary, neighbors use local examples and trees partition regions. A tool suited to one shape can fail on another. This describes assumptions, not every internal decision.</p><h3>Linear and local models</h3><p>Linear regression predicts an affine real response. Logistic regression models linear log-odds with a sigmoid for binary probability. kNN stores examples and votes locally: small k is flexible and noise-sensitive; larger k smooths. Feature units affect distance; brute-force prediction scales with stored samples and feature dimension.</p><h3>Margins, kernels and partitions</h3><p>Linear SVM balances margin and violations through C. RBF similarity exp(−γ||x−z||²) supports nonlinear boundaries: larger γ is more local, larger C weakens regularization. Trees make axis-aligned splits and can memorize. Forests average varied trees to reduce variance; boosting adds stages aimed at the current objective. No family guarantees improvement on every dataset.</p><h3>One controlled experiment</h3><p>The native script creates 320 noisy moon points (seed 19), then a stratified 224/96 train/validation split (seed 23). Each of seven classifiers has its own training-fitted StandardScaler pipeline. Hyperparameters are fixed in source. The explorer switches actual saved grid predictions and training/validation points. It does not train in the browser; change the native source and regenerate for a new experiment.</p><h3>Unsupervised is not assumption-free</h3><p>k-means minimizes within-cluster squared Euclidean distance to k centroids, favoring compact clusters and depending on scale/initialization. DBSCAN links dense neighborhoods under eps/min_samples and can mark noise; varying density and high-dimensional distances can cause failure. Cluster IDs are arbitrary: the separated-blob fixture uses adjusted Rand agreement, not ID equality. Clusters need not be semantic classes.</p><h3>PCA and bias–variance diagnosis</h3><p>PCA centers features and finds orthogonal directions of large variance. It is not supervised feature importance: scale or nuisance variation can dominate. Rank-one [x,2x] data reconstructs from one component; component signs are arbitrary. High train and validation error suggests underfit or bad features; a large held-out gap suggests variance, leakage or shift concerns. One split cannot isolate causes: inspect learning curves, repeated/grouped evaluation and error slices.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU file decoding, NumPy calculations and scikit-learn fitting. <a href=\"native/ai-foundations/README.md\">Native lab instructions</a> · <a href=\"native/ai-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Why might a linear model still be right for an embedded system when it loses on moons? What breaks if StandardScaler is fitted before splitting?</p><details><summary>Worked answer</summary><p>Latency, storage, interpretability and adequate accuracy on the actual task may favor it. Moons only illustrates nonlinear structure. Fitting a scaler on all points leaks evaluation-distribution information; fit inside each training fold/pipeline. Do not tune and report on the same final test.</p></details>",
    "prerequisites": [
      "classical-baselines"
    ],
    "cards": [
      [
        "Forest vs boosting?",
        "Forests combine varied trees; boosting builds an additive model in stages. Their recipes/losses differ."
      ],
      [
        "PCA keeps predictive information?",
        "Not necessarily; high variance can be task-irrelevant nuisance."
      ],
      [
        "Why might a linear model still be right for an embedded system when it loses on moons? What breaks if StandardScaler is fitted before splitting?",
        "Latency, storage, interpretability and adequate accuracy on the actual task may favor it. Moons only illustrates nonlinear structure. Fitting a scaler on all points leaks evaluation-distribution information; fit inside each training fold/pipeline. Do not tune and report on the same final test."
      ]
    ],
    "quiz": {
      "q": "What makes the comparison interpretable?",
      "options": [
        "Same declared split and training-only preprocessing",
        "An easier validation set for each model",
        "Tune everything using final test accuracy"
      ],
      "answer": 0,
      "why": "Control evaluation data and prevent preprocessing leakage."
    },
    "sources": [
      [
        "Classifier comparison",
        "https://scikit-learn.org/stable/auto_examples/classification/plot_classifier_comparison.html"
      ],
      [
        "Common pitfalls",
        "https://scikit-learn.org/stable/common_pitfalls.html"
      ],
      [
        "Clustering",
        "https://scikit-learn.org/1.8/modules/clustering.html"
      ],
      [
        "PCA",
        "https://scikit-learn.org/1.8/modules/generated/sklearn.decomposition.PCA.html"
      ]
    ],
    "scenarios": [
      {
        "id": "classical-model-comparison-trace",
        "title": "Follow the checked calculation",
        "file": "classical_model_comparison.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\n// Python fits all seven models. This C++ experiment isolates distance scaling.\nint nearest(const std::array<std::array<double,2>,2>& x,const std::array<double,2>& q,const std::array<double,2>& scale){\n int best=0;double distance=std::numeric_limits<double>::infinity();\n for(int i=0;i<2;++i){double d=0;for(int j=0;j<2;++j){double v=(x[i][j]-q[j])/scale[j];d+=v*v;}if(d<distance){distance=d;best=i;}}return best;\n}\nint main(){const std::array<std::array<double,2>,2>x{{{0,0},{1,1000}}};const std::array<double,2>q{.9,200};int raw=nearest(x,q,{1,1}),scaled=nearest(x,q,{1,1000});\n std::cout<<\"nearest_raw \"<<raw<<\" nearest_scaled \"<<scaled<<\"\\nregression_at_9 \"<<3*9-2<<'\\n';return raw==0&&scaled==1?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "nearest_raw 0 nearest_scaled 1\nregression_at_9 25\n",
        "steps": [
          {
            "label": "Declare units",
            "detail": "Feature ranges are near 1 and 1000."
          },
          {
            "label": "Raw distance",
            "detail": "Query (.9,200) is nearer class 0 in raw Euclidean units."
          },
          {
            "label": "Scale axes",
            "detail": "Divide the second axis by 1000; nearest changes to class 1."
          },
          {
            "label": "Compare fits",
            "detail": "Explore actual recorded models or rerun native training."
          }
        ],
        "frames": [
          {
            "expression": "Declare units",
            "objects": [
              {
                "name": "State",
                "detail": "Feature ranges are near 1 and 1000."
              }
            ]
          },
          {
            "expression": "Raw distance",
            "objects": [
              {
                "name": "State",
                "detail": "Query (.9,200) is nearer class 0 in raw Euclidean units."
              }
            ]
          },
          {
            "expression": "Scale axes",
            "objects": [
              {
                "name": "State",
                "detail": "Divide the second axis by 1000; nearest changes to class 1."
              }
            ]
          },
          {
            "expression": "Compare fits",
            "objects": [
              {
                "name": "State",
                "detail": "Explore actual recorded models or rerun native training."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "shared-parameter-network",
    "number": "89",
    "path": 3,
    "subject": "ai",
    "topic": "AI-08",
    "title": "A shared weight receives every contribution.",
    "subtitle": "Affine shapes, nonlinear composition and all-parameter gradient checks.",
    "time": "25 min",
    "tag": "AI · Verification lab",
    "keywords": "AI-08 shared-parameter-network A shared weight receives every contribution. Affine shapes, nonlinear composition and all-parameter gradient checks.",
    "file": "shared_parameter_network.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing P=std::array<double,4>;const std::array<double,3>x{-1,.5,2},target{-.5,.25,1};\ndouble loss(P p){double s=0;for(int i=0;i<3;++i){double e=p[2]*std::tanh(p[0]*x[i]+p[1])+p[3]-target[i];s+=e*e/6;}return s;}\nP gradient(P p){P g{};for(int i=0;i<3;++i){double h=std::tanh(p[0]*x[i]+p[1]),e=(p[2]*h+p[3]-target[i])/3,d=e*p[2]*(1-h*h);g[0]+=d*x[i];g[1]+=d;g[2]+=e*h;g[3]+=e;}return g;}\nint main(){P p{.4,.1,1.2,-.2},g=gradient(p);double max_error=0;std::array<const char*,4>names{\"w\",\"b\",\"a\",\"c\"};std::cout<<std::fixed<<std::setprecision(6)<<\"loss \"<<loss(p)<<'\\n';\n for(int k=0;k<4;++k){P plus=p,minus=p;plus[k]+=1e-5;minus[k]-=1e-5;double fd=(loss(plus)-loss(minus))/2e-5;max_error=std::max(max_error,std::abs(fd-g[k]));std::cout<<names[k]<<\" analytic \"<<g[k]<<\" finite_difference \"<<fd<<'\\n';}\n double h=std::tanh(p[0]*x[2]+p[1]),wrong=(p[2]*h+p[3]-target[2])/3*p[2]*(1-h*h)*x[2];std::cout<<\"last_only_is_wrong \"<<(std::abs(wrong-g[0])>1e-6)<<'\\n';return max_error<1e-8&&std::abs(wrong-g[0])>1e-6?0:1;\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Dense Y=XWᵀ+b uses X[N,I], W[O,I] and b[O]. Weights are shared across samples; backward contributions add. Two affine layers without a nonlinearity collapse to one affine map.</p>",
    "understand": "<h3>Analogy: reuse one adjustable stencil</h3><p>Each stencil use contributes evidence about the same adjustment. Updating a separate copy at every position would be a different model. This explains sharing only: coefficients are not necessarily visual templates.</p><h3>Declare dense arithmetic</h3><p>Y[n,o]=Σ_i X[n,i]W[o,i]+b[o]. Parameter count with bias is O×I+O, independent of batch size N. Bias broadcasting reuses each b[o], so backward adds contributions across samples. A neuron is an affine combination followed by an activation when one is specified.</p><h3>Why nonlinear composition matters</h3><p>If h=W1x+b1 and y=W2h+b2, substitution yields (W2W1)x+(W2b1+b2): still affine. An intervening nonlinearity changes the representable family; it does not guarantee capacity, optimization success or generalization.</p><h3>Follow all four shared parameters</h3><p>Let h_i=tanh(wx_i+b), p_i=a h_i+c for x=[−1,.5,2], targets [−.5,.25,1], parameters [w,b,a,c]=[.4,.1,1.2,−.2]. Loss is (1/6)Σ(p_i−y_i)². Define e_i=(p_i−y_i)/3 and d_i=e_i a(1−h_i²). Then dw=Σd_i x_i, db=Σd_i, da=Σe_i h_i, dc=Σe_i. All samples use the same four parameters.</p><h3>Check every parameter</h3><p>For each coordinate independently, estimate [L(θ+h)−L(θ−h)]/(2h). The native and C++ labs use h=1e−5 at smooth tanh points. Too-small h creates cancellation; too-large h has truncation error. Compare absolute/relative tolerances, not bit equality. Checking only one parameter can miss bias, reduction or sharing bugs.</p><h3>Catch overwritten contributions</h3><p>Assigning dw instead of adding it inside the sample loop keeps only the final contribution. The program verifies this differs from the shared derivative. Clear at the update boundary, add every graph use, then reduce/update. Spatial filters and recurrent time sharing use the same addition principle, though their dependency paths differ.</p>",
    "deep": "<h3>Analogy: reuse one adjustable stencil</h3><p>Each stencil use contributes evidence about the same adjustment. Updating a separate copy at every position would be a different model. This explains sharing only: coefficients are not necessarily visual templates.</p><h3>Declare dense arithmetic</h3><p>Y[n,o]=Σ_i X[n,i]W[o,i]+b[o]. Parameter count with bias is O×I+O, independent of batch size N. Bias broadcasting reuses each b[o], so backward adds contributions across samples. A neuron is an affine combination followed by an activation when one is specified.</p><h3>Why nonlinear composition matters</h3><p>If h=W1x+b1 and y=W2h+b2, substitution yields (W2W1)x+(W2b1+b2): still affine. An intervening nonlinearity changes the representable family; it does not guarantee capacity, optimization success or generalization.</p><h3>Follow all four shared parameters</h3><p>Let h_i=tanh(wx_i+b), p_i=a h_i+c for x=[−1,.5,2], targets [−.5,.25,1], parameters [w,b,a,c]=[.4,.1,1.2,−.2]. Loss is (1/6)Σ(p_i−y_i)². Define e_i=(p_i−y_i)/3 and d_i=e_i a(1−h_i²). Then dw=Σd_i x_i, db=Σd_i, da=Σe_i h_i, dc=Σe_i. All samples use the same four parameters.</p><h3>Check every parameter</h3><p>For each coordinate independently, estimate [L(θ+h)−L(θ−h)]/(2h). The native and C++ labs use h=1e−5 at smooth tanh points. Too-small h creates cancellation; too-large h has truncation error. Compare absolute/relative tolerances, not bit equality. Checking only one parameter can miss bias, reduction or sharing bugs.</p><h3>Catch overwritten contributions</h3><p>Assigning dw instead of adding it inside the sample loop keeps only the final contribution. The program verifies this differs from the shared derivative. Clear at the update boundary, add every graph use, then reduce/update. Spatial filters and recurrent time sharing use the same addition principle, though their dependency paths differ.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU file decoding, NumPy calculations and scikit-learn fitting. <a href=\"native/ai-foundations/README.md\">Native lab instructions</a> · <a href=\"native/ai-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Duplicate every sample and retain mean reduction. Does the gradient double? What happens with a sum loss?</p><details><summary>Worked answer</summary><p>The mean gradient is unchanged because numerator and sample count both double. A sum-loss gradient doubles. Parameter count stays four. Learning rates are not automatically equivalent when loss reduction changes.</p></details>",
    "prerequisites": [
      "network"
    ],
    "cards": [
      [
        "Dense parameter count?",
        "O×I weights plus O biases, independent of N."
      ],
      [
        "Why add shared gradients?",
        "The total loss depends on the same parameter along multiple paths; the chain rule adds contributions."
      ],
      [
        "Duplicate every sample and retain mean reduction. Does the gradient double? What happens with a sum loss?",
        "The mean gradient is unchanged because numerator and sample count both double. A sum-loss gradient doubles. Parameter count stays four. Learning rates are not automatically equivalent when loss reduction changes."
      ]
    ],
    "quiz": {
      "q": "Why is keeping only the last sample’s dw wrong?",
      "options": [
        "It discards other paths through the shared parameter",
        "All samples always have identical gradients",
        "It correctly converts mean loss to sum loss"
      ],
      "answer": 0,
      "why": "Sharing requires all relevant contributions with the declared reduction."
    },
    "sources": [
      [
        "PyTorch Linear shapes",
        "https://docs.pytorch.org/docs/stable/generated/torch.nn.Linear.html"
      ],
      [
        "D2L backpropagation",
        "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html"
      ]
    ],
    "scenarios": [
      {
        "id": "shared-parameter-network-trace",
        "title": "Follow the checked calculation",
        "file": "shared_parameter_network.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing P=std::array<double,4>;const std::array<double,3>x{-1,.5,2},target{-.5,.25,1};\ndouble loss(P p){double s=0;for(int i=0;i<3;++i){double e=p[2]*std::tanh(p[0]*x[i]+p[1])+p[3]-target[i];s+=e*e/6;}return s;}\nP gradient(P p){P g{};for(int i=0;i<3;++i){double h=std::tanh(p[0]*x[i]+p[1]),e=(p[2]*h+p[3]-target[i])/3,d=e*p[2]*(1-h*h);g[0]+=d*x[i];g[1]+=d;g[2]+=e*h;g[3]+=e;}return g;}\nint main(){P p{.4,.1,1.2,-.2},g=gradient(p);double max_error=0;std::array<const char*,4>names{\"w\",\"b\",\"a\",\"c\"};std::cout<<std::fixed<<std::setprecision(6)<<\"loss \"<<loss(p)<<'\\n';\n for(int k=0;k<4;++k){P plus=p,minus=p;plus[k]+=1e-5;minus[k]-=1e-5;double fd=(loss(plus)-loss(minus))/2e-5;max_error=std::max(max_error,std::abs(fd-g[k]));std::cout<<names[k]<<\" analytic \"<<g[k]<<\" finite_difference \"<<fd<<'\\n';}\n double h=std::tanh(p[0]*x[2]+p[1]),wrong=(p[2]*h+p[3]-target[2])/3*p[2]*(1-h*h)*x[2];std::cout<<\"last_only_is_wrong \"<<(std::abs(wrong-g[0])>1e-6)<<'\\n';return max_error<1e-8&&std::abs(wrong-g[0])>1e-6?0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "loss 0.021407\nw analytic -0.132847 finite_difference -0.132847\nb analytic -0.121215 finite_difference -0.121215\na analytic -0.086224 finite_difference -0.086224\nc analytic -0.163481 finite_difference -0.163481\nlast_only_is_wrong 1\n",
        "steps": [
          {
            "label": "Forward",
            "detail": "Reuse w,b,a,c at all three inputs."
          },
          {
            "label": "Reduce",
            "detail": "e=(prediction−target)/3 for half mean squared error."
          },
          {
            "label": "Accumulate",
            "detail": "Sum each parameter’s path contributions."
          },
          {
            "label": "Verify",
            "detail": "Perturb all four coordinates and compare central differences."
          }
        ],
        "frames": [
          {
            "expression": "Forward",
            "objects": [
              {
                "name": "State",
                "detail": "Reuse w,b,a,c at all three inputs."
              }
            ]
          },
          {
            "expression": "Reduce",
            "objects": [
              {
                "name": "State",
                "detail": "e=(prediction−target)/3 for half mean squared error."
              }
            ]
          },
          {
            "expression": "Accumulate",
            "objects": [
              {
                "name": "State",
                "detail": "Sum each parameter’s path contributions."
              }
            ]
          },
          {
            "expression": "Verify",
            "objects": [
              {
                "name": "State",
                "detail": "Perturb all four coordinates and compare central differences."
              }
            ]
          }
        ]
      }
    ]
  }
]);
