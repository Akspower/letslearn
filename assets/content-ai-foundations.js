window.STUDIO_DATA.lessons.push(...[
  {
    "id": "probability-learning",
    "number": "73",
    "path": 3,
    "subject": "ai",
    "topic": "AI-03",
    "title": "Probability separates a likely signal from a likely event.",
    "subtitle": "Bayes, likelihood, moments and information loss with numbers you can inspect.",
    "time": "30 min",
    "tag": "AI · Foundations",
    "keywords": "AI-03 probability-learning Probability separates a likely signal from a likely event. Bayes, likelihood, moments and information loss with numbers you can inspect.",
    "file": "probability_learning.cpp",
    "quick": "<h3>Keep this mental model</h3><p>A sensor can detect 90% of true events and still produce mostly false alarms when the event is rare. Bayes combines the base rate with the likelihood. Cross-entropy measures how surprised a predictor is by labels; KL measures excess surprise relative to the target distribution.</p>",
    "understand": "<h3>Analogy: count trays, not just percentages</h3><p>Imagine two trays: 10 event frames and 990 ordinary frames. A detector flags 9 event frames and 99 ordinary frames. Of 108 flags, only 9 are events: 8.33%. The trays are a frequency illustration, not a guarantee about a future deployment distribution.</p><h3>Probability versus likelihood</h3><p>P(flag|event)=0.9 is a conditional probability. With observed labels fixed, likelihood L(theta)=product P(label_i|theta) scores candidate parameters. A likelihood is not a probability distribution over theta. For two positive and one negative independent Bernoulli labels, L(p)=p²(1-p); at p=0.8 it is 0.128. Log-likelihood sums logs to avoid products underflowing. Use natural logs here, so information is in nats.</p><h3>Bayes and moments</h3><p>P(event|flag)=sensitivity×prior / [sensitivity×prior + false-positive-rate×(1-prior)]. Expectation is a probability-weighted mean. Variance E[(X-E[X])²] measures spread; covariance E[(X-E[X])(Y-E[Y])] measures joint variation, not causality. For equally likely values 0 and 2, the mean is 1 and population variance is 1.</p><h3>Entropy, cross-entropy and KL</h3><p>For discrete target P and prediction Q: H(P)=-sum p log p; CE(P,Q)=-sum p log q; KL(P||Q)=sum p log(p/q)=CE-H. Use the convention 0 log 0=0. A positive p with q=0 gives infinite CE/KL. KL is asymmetric and is not a distance metric.</p>",
    "deep": "<h3>Analogy: count trays, not just percentages</h3><p>Imagine two trays: 10 event frames and 990 ordinary frames. A detector flags 9 event frames and 99 ordinary frames. Of 108 flags, only 9 are events: 8.33%. The trays are a frequency illustration, not a guarantee about a future deployment distribution.</p><h3>Probability versus likelihood</h3><p>P(flag|event)=0.9 is a conditional probability. With observed labels fixed, likelihood L(theta)=product P(label_i|theta) scores candidate parameters. A likelihood is not a probability distribution over theta. For two positive and one negative independent Bernoulli labels, L(p)=p²(1-p); at p=0.8 it is 0.128. Log-likelihood sums logs to avoid products underflowing. Use natural logs here, so information is in nats.</p><h3>Bayes and moments</h3><p>P(event|flag)=sensitivity×prior / [sensitivity×prior + false-positive-rate×(1-prior)]. Expectation is a probability-weighted mean. Variance E[(X-E[X])²] measures spread; covariance E[(X-E[X])(Y-E[Y])] measures joint variation, not causality. For equally likely values 0 and 2, the mean is 1 and population variance is 1.</p><h3>Entropy, cross-entropy and KL</h3><p>For discrete target P and prediction Q: H(P)=-sum p log p; CE(P,Q)=-sum p log q; KL(P||Q)=sum p log(p/q)=CE-H. Use the convention 0 log 0=0. A positive p with q=0 gives infinite CE/KL. KL is asymmetric and is not a distance metric.</p><h3>Sampling distributions</h3><p>A statistic varies across repeated datasets. For independent Bernoulli samples, sample-mean variance is p(1-p)/n. Adjacent video frames are correlated: 1,000 frames from one drive are not 1,000 independent drives. Resample whole sessions for a grouped bootstrap; report assumptions with uncertainty.</p><h3>Failure diagnosis</h3><p>If confidence seems high but precision collapses, inspect class prevalence, score calibration and false-positive rates on deployment slices. Recalibrating cannot rescue an uninformative ranking. Do not read a detector score as a guaranteed posterior without checking calibration.</p><h3>Predict → modify → verify</h3><p>Change the prior from 0.01 to 0.10 while holding sensitivity 0.9 and false-positive rate 0.1 fixed. Then set Q=P in the information calculation.</p><details><summary>Worked answer</summary><p>The posterior rises to 0.50. KL becomes zero (within floating-point tolerance), while entropy need not be zero.</p></details>",
    "quiz": {
      "q": "Why can most positive flags be false despite 90% sensitivity?",
      "options": [
        "A rare event can be outnumbered by false flags from ordinary frames",
        "Sensitivity is the same as precision",
        "Bayes ignores prevalence"
      ],
      "answer": 0,
      "why": "Precision depends on prevalence and false-positive rate as well as sensitivity."
    },
    "cards": [
      [
        "Likelihood vs posterior?",
        "Likelihood scores parameters for fixed observations; a posterior combines likelihood with a prior and normalizes."
      ],
      [
        "When is KL zero?",
        "When the distributions agree on their support."
      ],
      [
        "What unit does natural-log entropy use?",
        "Nats."
      ],
      [
        "Why split by drive?",
        "Correlated frames make frame-level independence assumptions optimistic."
      ]
    ],
    "prerequisites": [
      "ml-learning-setup"
    ],
    "sources": [
      [
        "D2L probability",
        "https://classic.d2l.ai/chapter_preliminaries/probability.html"
      ],
      [
        "D2L information theory",
        "https://en.d2l.ai/chapter_appendix-mathematics-for-deep-learning/information-theory.html"
      ],
      [
        "Scikit-learn calibration",
        "https://scikit-learn.org/stable/modules/calibration.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const double prior=0.01, sensitivity=0.9, fpr=0.1;\n    const double posterior=sensitivity*prior/(sensitivity*prior+fpr*(1-prior));\n    const std::array<double,2> p{0.5,0.5}, q{0.8,0.2};\n    double h=0,ce=0,kl=0;\n    for(int i=0;i<2;++i) {h-=p[i]*std::log(p[i]);ce-=p[i]*std::log(q[i]);kl+=p[i]*std::log(p[i]/q[i]);}\n    std::cout<<std::fixed<<std::setprecision(6);\n    std::cout<<\"posterior \"<<posterior<<\"\\nlikelihood \"<<0.8*0.8*0.2<<\"\\nentropy \"<<h<<\"\\ncross_entropy \"<<ce<<\"\\nKL \"<<kl<<'\\n';\n    return std::abs(ce-h-kl)<1e-12 ? 0:1;\n}\n",
    "scenarios": [
      {
        "id": "probability-learning-trace",
        "title": "Trace the supplied example",
        "file": "probability_learning.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const double prior=0.01, sensitivity=0.9, fpr=0.1;\n    const double posterior=sensitivity*prior/(sensitivity*prior+fpr*(1-prior));\n    const std::array<double,2> p{0.5,0.5}, q{0.8,0.2};\n    double h=0,ce=0,kl=0;\n    for(int i=0;i<2;++i) {h-=p[i]*std::log(p[i]);ce-=p[i]*std::log(q[i]);kl+=p[i]*std::log(p[i]/q[i]);}\n    std::cout<<std::fixed<<std::setprecision(6);\n    std::cout<<\"posterior \"<<posterior<<\"\\nlikelihood \"<<0.8*0.8*0.2<<\"\\nentropy \"<<h<<\"\\ncross_entropy \"<<ce<<\"\\nKL \"<<kl<<'\\n';\n    return std::abs(ce-h-kl)<1e-12 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Prior",
            "detail": "10 events per 1,000 frames at 1% prevalence."
          },
          {
            "label": "Flagged",
            "detail": "9 true flags + 99 false flags = 108 flags."
          },
          {
            "label": "Posterior",
            "detail": "9 / 108 = 0.083333."
          },
          {
            "label": "Information",
            "detail": "CE = 0.916291; H = 0.693147; KL = 0.223144 nats."
          }
        ],
        "frames": [
          {
            "expression": "Prior",
            "objects": [
              {
                "name": "State",
                "detail": "10 events per 1,000 frames at 1% prevalence."
              }
            ]
          },
          {
            "expression": "Flagged",
            "objects": [
              {
                "name": "State",
                "detail": "9 true flags + 99 false flags = 108 flags."
              }
            ]
          },
          {
            "expression": "Posterior",
            "objects": [
              {
                "name": "State",
                "detail": "9 / 108 = 0.083333."
              }
            ]
          },
          {
            "expression": "Information",
            "objects": [
              {
                "name": "State",
                "detail": "CE = 0.916291; H = 0.693147; KL = 0.223144 nats."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dataset-integrity",
    "number": "74",
    "path": 3,
    "subject": "ai",
    "topic": "AI-04",
    "title": "A clean split is part of the model.",
    "subtitle": "Annotation contracts, leakage checks, group/time splits and useful dataset statistics.",
    "time": "30 min",
    "tag": "AI · Foundations",
    "keywords": "AI-04 dataset-integrity A clean split is part of the model. Annotation contracts, leakage checks, group/time splits and useful dataset statistics.",
    "file": "dataset_integrity.cpp",
    "quick": "<h3>Keep this mental model</h3><p>Treat a dataset like a measurement instrument: record what each label means, where the sample came from, and what the evaluation is allowed to reveal. Split independent groups before fitting transformations.</p>",
    "understand": "<h3>Analogy: an exam with repeated questions</h3><p>A model tested on neighboring frames from its training drive can recognize the scene instead of the concept. It is like an exam containing near copies of practice questions. Different filenames do not make independent observations.</p><h3>Define the annotation contract</h3><p>Record image size, coordinate origin, box format (xyxy or center/width/height), units, class IDs, visibility/occlusion, ignore regions and annotation version. A pixel box is meaningless without its image dimensions. An absent annotation is not automatically background: distinguish missing, negative, ambiguous and ignored labels. Review agreement between annotators on hard cases.</p><h3>Split before fitting</h3><p>Keep all frames from one scene/session/subject together when estimating performance on unseen groups. A temporal holdout tests later periods; leave a gap when nearby windows overlap. Stratification balances labels but does not itself stop group leakage. Cross-validation repeats training on folds; hyperparameter selection needs validation inside each outer evaluation fold.</p><h3>Audit and repair</h3><p>Inventory class and object-size counts, camera/weather slices, corrupt decodes, missing labels, duplicates and near duplicates. Store provenance and hashes; a byte hash finds exact copies but misses crops or re-encoded copies. Reject impossible coordinates; clip only according to a declared annotation policy. Fit means, PCA, imputers and resampling policies only on training data.</p>",
    "deep": "<h3>Analogy: an exam with repeated questions</h3><p>A model tested on neighboring frames from its training drive can recognize the scene instead of the concept. It is like an exam containing near copies of practice questions. Different filenames do not make independent observations.</p><h3>Define the annotation contract</h3><p>Record image size, coordinate origin, box format (xyxy or center/width/height), units, class IDs, visibility/occlusion, ignore regions and annotation version. A pixel box is meaningless without its image dimensions. An absent annotation is not automatically background: distinguish missing, negative, ambiguous and ignored labels. Review agreement between annotators on hard cases.</p><h3>Split before fitting</h3><p>Keep all frames from one scene/session/subject together when estimating performance on unseen groups. A temporal holdout tests later periods; leave a gap when nearby windows overlap. Stratification balances labels but does not itself stop group leakage. Cross-validation repeats training on folds; hyperparameter selection needs validation inside each outer evaluation fold.</p><h3>Audit and repair</h3><p>Inventory class and object-size counts, camera/weather slices, corrupt decodes, missing labels, duplicates and near duplicates. Store provenance and hashes; a byte hash finds exact copies but misses crops or re-encoded copies. Reject impossible coordinates; clip only according to a declared annotation policy. Fit means, PCA, imputers and resampling policies only on training data.</p><h3>The executable audit</h3><p>The supplied manifest has sessions A,B,C; a frame split puts both A and B in train and validation. The checker reports two leaked groups. Repair assigns all A/B frames to train and C frames to validation. That eliminates group overlap but does not establish distribution coverage; report the single validation group limitation.</p><h3>Missing data and imbalance</h3><p>A high missing-label rate for night scenes can make the model learn a biased negative class. Quarantine failures, measure the rate per slice and fix labeling. Never silently remove difficult test scenes. Keep a frozen test manifest and version the training manifest separately.</p><h3>Predict → modify → verify</h3><p>Add a new validation row from session A. Predict the overlap count; then move the entire session into exactly one split. Add a duplicate content hash under another filename.</p><details><summary>Worked answer</summary><p>Any A row in each split creates one leaked group regardless of row count. Content-hash checks must be separate from group checks; the supplied program checks groups only.</p></details>",
    "quiz": {
      "q": "Where should a learned image normalizer be fitted?",
      "options": [
        "On the training partition only",
        "On train and test together",
        "Independently on each test frame using future labels"
      ],
      "answer": 0,
      "why": "Evaluation statistics must not influence the trained transformation."
    },
    "cards": [
      [
        "What does stratification preserve?",
        "Approximate label proportions, not independence between sessions."
      ],
      [
        "What does an exact hash miss?",
        "Near duplicates, crops and re-encoding."
      ],
      [
        "What is annotation ambiguity?",
        "Uncertainty in the labeling rule or evidence, distinct from a confirmed negative."
      ],
      [
        "What must survive a dataset export?",
        "Sample IDs, provenance, annotation conventions, split assignment and version."
      ]
    ],
    "prerequisites": [
      "ml-learning-setup"
    ],
    "sources": [
      [
        "Scikit-learn cross-validation",
        "https://scikit-learn.org/stable/modules/cross_validation.html"
      ],
      [
        "Scikit-learn common pitfalls",
        "https://scikit-learn.org/stable/common_pitfalls.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nstruct Row {std::string session; bool train;};\nint overlap(const std::vector<Row>& rows) {\n    std::set<std::string> train,val; int n=0;\n    for(const auto& r:rows) (r.train?train:val).insert(r.session);\n    for(const auto& id:train) n+=static_cast<int>(val.count(id));\n    return n;\n}\nint main() {\n    std::vector<Row> bad{{\"A\",true},{\"A\",false},{\"B\",true},{\"B\",false},{\"C\",false}};\n    auto fixed=bad; for(auto& r:fixed) r.train=(r.session!=\"C\");\n    std::cout<<\"leaked groups before \"<<overlap(bad)<<\"\\nafter \"<<overlap(fixed)<<'\\n';\n    return overlap(bad)==2 && overlap(fixed)==0 ? 0:1;\n}\n",
    "scenarios": [
      {
        "id": "dataset-integrity-trace",
        "title": "Trace the supplied example",
        "file": "dataset_integrity.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nstruct Row {std::string session; bool train;};\nint overlap(const std::vector<Row>& rows) {\n    std::set<std::string> train,val; int n=0;\n    for(const auto& r:rows) (r.train?train:val).insert(r.session);\n    for(const auto& id:train) n+=static_cast<int>(val.count(id));\n    return n;\n}\nint main() {\n    std::vector<Row> bad{{\"A\",true},{\"A\",false},{\"B\",true},{\"B\",false},{\"C\",false}};\n    auto fixed=bad; for(auto& r:fixed) r.train=(r.session!=\"C\");\n    std::cout<<\"leaked groups before \"<<overlap(bad)<<\"\\nafter \"<<overlap(fixed)<<'\\n';\n    return overlap(bad)==2 && overlap(fixed)==0 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Manifest",
            "detail": "A/train, A/validation, B/train, B/validation, C/validation."
          },
          {
            "label": "Intersect",
            "detail": "Train groups {A,B}; validation groups {A,B,C}; overlap {A,B}."
          },
          {
            "label": "Repair",
            "detail": "Assign complete A and B sessions to training; C to validation."
          },
          {
            "label": "Limit",
            "detail": "No group overlap remains. One held-out session is still weak coverage."
          }
        ],
        "frames": [
          {
            "expression": "Manifest",
            "objects": [
              {
                "name": "State",
                "detail": "A/train, A/validation, B/train, B/validation, C/validation."
              }
            ]
          },
          {
            "expression": "Intersect",
            "objects": [
              {
                "name": "State",
                "detail": "Train groups {A,B}; validation groups {A,B,C}; overlap {A,B}."
              }
            ]
          },
          {
            "expression": "Repair",
            "objects": [
              {
                "name": "State",
                "detail": "Assign complete A and B sessions to training; C to validation."
              }
            ]
          },
          {
            "expression": "Limit",
            "objects": [
              {
                "name": "State",
                "detail": "No group overlap remains. One held-out session is still weak coverage."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sampling-batches",
    "number": "75",
    "path": 3,
    "subject": "ai",
    "topic": "AI-05",
    "title": "The sampler decides which mistakes the model sees.",
    "subtitle": "Weighting, replacement, shuffling, variable-size batches and loader throughput.",
    "time": "30 min",
    "tag": "AI · Foundations",
    "keywords": "AI-05 sampling-batches The sampler decides which mistakes the model sees. Weighting, replacement, shuffling, variable-size batches and loader throughput.",
    "file": "sampling_batches.cpp",
    "quick": "<h3>Keep this mental model</h3><p>Shuffling changes order. Sampling changes selection frequency. Loss weighting changes gradient contributions. They are different controls; applying all three without a target objective can overcorrect imbalance.</p>",
    "understand": "<h3>Analogy: a practice deck</h3><p>With 90 ordinary and 10 rare-event cards, uniform draws show rare events about 10% of the time. Give each rare card weight 9 and ordinary card weight 1: each class has total weight 90, so the rare-event draw probability becomes 50%. Repeating a rare card adds no new scene diversity.</p><h3>Replacement and epochs</h3><p>With replacement, the same sample may appear more than once; without replacement it appears at most once in a traversal. Weighted without-replacement sampling cannot maintain an oversampled minority once its examples are exhausted. In a replacement sampler, an epoch is a declared draw budget, not necessarily a visit to every unique record.</p><h3>Batches and collation</h3><p>A sampler emits indices; a batch sampler groups them; collate builds tensors. Images of different sizes need resize, padding or a list-aware model. Sequences need length masks: padding is not a real time step and must not contribute to loss or attention. Bucket similar lengths to reduce wasted work, but shuffle buckets without leaking validation data.</p><h3>Workers and prefetch</h3><p>Workers can overlap decode/augmentation with compute; too many can cause contention, duplicated iterable data or RAM growth. Rough queue memory is workers × prefetched batches per worker × bytes per batch, plus active work and copies. A fixed seed alone is not a full replay contract: capture sampler, augmentation and worker RNG state.</p>",
    "deep": "<h3>Analogy: a practice deck</h3><p>With 90 ordinary and 10 rare-event cards, uniform draws show rare events about 10% of the time. Give each rare card weight 9 and ordinary card weight 1: each class has total weight 90, so the rare-event draw probability becomes 50%. Repeating a rare card adds no new scene diversity.</p><h3>Replacement and epochs</h3><p>With replacement, the same sample may appear more than once; without replacement it appears at most once in a traversal. Weighted without-replacement sampling cannot maintain an oversampled minority once its examples are exhausted. In a replacement sampler, an epoch is a declared draw budget, not necessarily a visit to every unique record.</p><h3>Batches and collation</h3><p>A sampler emits indices; a batch sampler groups them; collate builds tensors. Images of different sizes need resize, padding or a list-aware model. Sequences need length masks: padding is not a real time step and must not contribute to loss or attention. Bucket similar lengths to reduce wasted work, but shuffle buckets without leaking validation data.</p><h3>Workers and prefetch</h3><p>Workers can overlap decode/augmentation with compute; too many can cause contention, duplicated iterable data or RAM growth. Rough queue memory is workers × prefetched batches per worker × bytes per batch, plus active work and copies. A fixed seed alone is not a full replay contract: capture sampler, augmentation and worker RNG state.</p><h3>Sampling versus weighting</h3><p>Uniform sampling with class-weighted loss and balanced sampling can target related objectives, but differ in variance and unique examples per update. Combining inverse-frequency sampling and inverse-frequency loss multiplies their influence. Keep evaluation on its declared natural or benchmark distribution; do not rebalance it silently.</p><h3>Measure the bottleneck</h3><p>Measure queue wait, decode time, transfer time, step time, memory and effective samples/sec separately. A faster loader cannot help a compute-bound model. Check that distributed workers shard data, shuffle each epoch and handle the last unequal batch as intended.</p><h3>Predict → modify → verify</h3><p>Set the minority weight to 1, 9 and 18. Keep counts 90/10. Then change lengths [2,5,3] to [5,5,5] and compare useful tokens with padding.</p><details><summary>Worked answer</summary><p>Minority probabilities are 0.10, 0.50 and 2/3. Original tokens occupy 10 of 15 slots (66.7%); equal lengths use every slot. A sampled histogram fluctuates around its expectation.</p></details>",
    "quiz": {
      "q": "Does oversampling create new independent minority scenes?",
      "options": [
        "No; it changes exposure frequency",
        "Yes; repeated samples become independent scenes",
        "Only with a larger batch"
      ],
      "answer": 0,
      "why": "Repeating records does not expand scene diversity."
    },
    "cards": [
      [
        "Replacement?",
        "Draws can repeat a sample."
      ],
      [
        "Collate?",
        "Turns a collection of samples into the batch structure consumed by the model."
      ],
      [
        "Mask?",
        "Marks valid positions so padding does not count as observations."
      ],
      [
        "Why not balance test data silently?",
        "It changes prevalence and therefore the reported evaluation question."
      ]
    ],
    "prerequisites": [
      "dataset-integrity"
    ],
    "sources": [
      [
        "PyTorch data loading",
        "https://docs.pytorch.org/docs/stable/data.html"
      ],
      [
        "PyTorch reproducibility",
        "https://docs.pytorch.org/docs/stable/notes/randomness.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const double majority=90, minority=10, minority_weight=9;\n    const double prob=minority*minority_weight/(majority+minority*minority_weight);\n    const std::array<int,3> lengths{2,5,3};\n    const int useful=std::accumulate(lengths.begin(),lengths.end(),0);\n    const int slots=*std::max_element(lengths.begin(),lengths.end())*static_cast<int>(lengths.size());\n    std::cout<<std::fixed<<std::setprecision(6)<<\"minority probability \"<<prob<<\"\\nuseful tokens \"<<useful<<\"\\npadded slots \"<<slots<<\"\\nutilization \"<<double(useful)/slots<<'\\n';\n    return prob>=0 && prob<=1 && useful<=slots ? 0:1;\n}\n",
    "scenarios": [
      {
        "id": "sampling-batches-trace",
        "title": "Trace the supplied example",
        "file": "sampling_batches.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const double majority=90, minority=10, minority_weight=9;\n    const double prob=minority*minority_weight/(majority+minority*minority_weight);\n    const std::array<int,3> lengths{2,5,3};\n    const int useful=std::accumulate(lengths.begin(),lengths.end(),0);\n    const int slots=*std::max_element(lengths.begin(),lengths.end())*static_cast<int>(lengths.size());\n    std::cout<<std::fixed<<std::setprecision(6)<<\"minority probability \"<<prob<<\"\\nuseful tokens \"<<useful<<\"\\npadded slots \"<<slots<<\"\\nutilization \"<<double(useful)/slots<<'\\n';\n    return prob>=0 && prob<=1 && useful<=slots ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Uniform draw",
            "detail": "90 majority + 10 minority: minority probability 0.10."
          },
          {
            "label": "Weighted draw",
            "detail": "Minority weight 9: class masses 90 and 90; probability 0.50."
          },
          {
            "label": "Collate",
            "detail": "Lengths 2,5,3 occupy 15 padded slots with a length mask."
          },
          {
            "label": "Efficiency",
            "detail": "10 valid tokens / 15 slots = 0.666667. Padding still costs compute."
          }
        ],
        "frames": [
          {
            "expression": "Uniform draw",
            "objects": [
              {
                "name": "State",
                "detail": "90 majority + 10 minority: minority probability 0.10."
              }
            ]
          },
          {
            "expression": "Weighted draw",
            "objects": [
              {
                "name": "State",
                "detail": "Minority weight 9: class masses 90 and 90; probability 0.50."
              }
            ]
          },
          {
            "expression": "Collate",
            "objects": [
              {
                "name": "State",
                "detail": "Lengths 2,5,3 occupy 15 padded slots with a length mask."
              }
            ]
          },
          {
            "expression": "Efficiency",
            "objects": [
              {
                "name": "State",
                "detail": "10 valid tokens / 15 slots = 0.666667. Padding still costs compute."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "classical-baselines",
    "number": "76",
    "path": 3,
    "subject": "ai",
    "topic": "AI-07",
    "title": "Choose a baseline by its assumptions.",
    "subtitle": "Regression, neighbors, margins, trees, clustering and PCA in one decision map.",
    "time": "30 min",
    "tag": "AI · Foundations",
    "keywords": "AI-07 classical-baselines Choose a baseline by its assumptions. Regression, neighbors, margins, trees, clustering and PCA in one decision map.",
    "file": "classical_baselines.cpp",
    "quick": "<h3>Keep this mental model</h3><p>A useful baseline tells you what complexity buys. Start with a model suited to the feature geometry and the available labels, then compare on the same leakage-free split and metric.</p>",
    "understand": "<h3>Analogy: measuring tools</h3><p>A ruler, nearest example and decision checklist solve different problems. More complicated does not mean more suitable. A camera model operating on engineered features may need a small calibrated classifier rather than a deep image backbone.</p><h3>Linear and logistic models</h3><p>Linear regression predicts a continuous value w·x+b, often using squared error; extrapolation follows a plane. Logistic regression maps an affine score through sigmoid for binary probability and learns a linear decision boundary. Scale features for regularization and conditioning; logits are not probabilities.</p><h3>Neighbors, margins and trees</h3><p>kNN stores examples and votes/regresses from nearby points: distance, scaling, k and inference search cost matter. An SVM chooses a margin-based boundary; a kernel computes similarity corresponding to an implicit feature map, not a GPU kernel. Decision trees split feature space with rules. Forests average diverse trees to reduce variance; boosting adds learners to correct the current objective. Deep trees can memorize tiny datasets.</p><h3>Unlabeled structure</h3><p>k-means alternates nearest-centroid assignment and centroid means; it prefers compact Euclidean clusters and requires k. DBSCAN uses density neighborhoods, can mark noise, and struggles when densities vary. PCA centers features and projects onto directions of high variance; a high-variance direction need not be predictive of the label. Fit all preprocessing and PCA on train only.</p>",
    "deep": "<h3>Analogy: measuring tools</h3><p>A ruler, nearest example and decision checklist solve different problems. More complicated does not mean more suitable. A camera model operating on engineered features may need a small calibrated classifier rather than a deep image backbone.</p><h3>Linear and logistic models</h3><p>Linear regression predicts a continuous value w·x+b, often using squared error; extrapolation follows a plane. Logistic regression maps an affine score through sigmoid for binary probability and learns a linear decision boundary. Scale features for regularization and conditioning; logits are not probabilities.</p><h3>Neighbors, margins and trees</h3><p>kNN stores examples and votes/regresses from nearby points: distance, scaling, k and inference search cost matter. An SVM chooses a margin-based boundary; a kernel computes similarity corresponding to an implicit feature map, not a GPU kernel. Decision trees split feature space with rules. Forests average diverse trees to reduce variance; boosting adds learners to correct the current objective. Deep trees can memorize tiny datasets.</p><h3>Unlabeled structure</h3><p>k-means alternates nearest-centroid assignment and centroid means; it prefers compact Euclidean clusters and requires k. DBSCAN uses density neighborhoods, can mark noise, and struggles when densities vary. PCA centers features and projects onto directions of high variance; a high-variance direction need not be predictive of the label. Fit all preprocessing and PCA on train only.</p><h3>Worked comparison</h3><p>For x=[0,1,2], y=[0,2,4], ordinary least squares gives slope 2, intercept 0. At x=1.8 it predicts 3.6; 1-nearest-neighbor returns 4 from x=2. At x=4 the line extrapolates to 8, while nearest-neighbor remains 4. Neither behavior is intrinsically correct without assumptions about the real process.</p><h3>Bias, variance and failure</h3><p>A line underfits curved structure; high-k neighborhoods smooth boundaries; small-k neighborhoods and deep trees react to noise. Compare grouped validation error, prediction cost, calibration and relevant slices. Do not choose k or preprocessing from the test score. A zero-variance feature needs a defined scaling policy; singular regression needs a solver or regularization, not unchecked division.</p><h3>Predict → modify → verify</h3><p>Change query from 1.8 to 4.0, then add noisy y labels. Compare extrapolation and validation error, not training fit alone.</p><details><summary>Worked answer</summary><p>The line predicts 8 at x=4 and 1NN predicts 4. The toy closed-form program rejects a zero denominator; production regression should use a numerically stable solver.</p></details>",
    "quiz": {
      "q": "What does an SVM kernel represent?",
      "options": [
        "A similarity equivalent to an inner product in a feature space",
        "A GPU device function",
        "A mandatory image convolution"
      ],
      "answer": 0,
      "why": "The word kernel has different meanings in ML and systems programming."
    },
    "cards": [
      [
        "PCA goal?",
        "Represent variance, not maximize class separation."
      ],
      [
        "Forest vs boosting?",
        "Averaging diverse trees versus sequential objective correction."
      ],
      [
        "kNN cost?",
        "Storage and neighbor search at prediction time."
      ],
      [
        "DBSCAN limitation?",
        "Neighborhood scale and varying density can break a single setting."
      ]
    ],
    "prerequisites": [
      "dataset-integrity",
      "probability-learning"
    ],
    "sources": [
      [
        "Scikit-learn supervised models",
        "https://scikit-learn.org/stable/supervised_learning.html"
      ],
      [
        "Scikit-learn unsupervised models",
        "https://scikit-learn.org/stable/unsupervised_learning.html"
      ],
      [
        "D2L model selection",
        "https://en.d2l.ai/chapter_linear-regression/generalization.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const std::array<double,3> x{0,1,2},y{0,2,4}; const double query=1.8;\n    double mx=0,my=0; for(int i=0;i<3;++i){mx+=x[i]/3;my+=y[i]/3;}\n    double cov=0,var=0;int nearest=0;\n    for(int i=0;i<3;++i){cov+=(x[i]-mx)*(y[i]-my);var+=(x[i]-mx)*(x[i]-mx);if(std::abs(x[i]-query)<std::abs(x[nearest]-query))nearest=i;}\n    if(var==0) return 2;\n    const double slope=cov/var, intercept=my-slope*mx;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"slope \"<<slope<<\"\\nintercept \"<<intercept<<\"\\nlinear \"<<slope*query+intercept<<\"\\n1NN \"<<y[nearest]<<'\\n';\n    return 0;\n}\n",
    "scenarios": [
      {
        "id": "classical-baselines-trace",
        "title": "Trace the supplied example",
        "file": "classical_baselines.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const std::array<double,3> x{0,1,2},y{0,2,4}; const double query=1.8;\n    double mx=0,my=0; for(int i=0;i<3;++i){mx+=x[i]/3;my+=y[i]/3;}\n    double cov=0,var=0;int nearest=0;\n    for(int i=0;i<3;++i){cov+=(x[i]-mx)*(y[i]-my);var+=(x[i]-mx)*(x[i]-mx);if(std::abs(x[i]-query)<std::abs(x[nearest]-query))nearest=i;}\n    if(var==0) return 2;\n    const double slope=cov/var, intercept=my-slope*mx;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"slope \"<<slope<<\"\\nintercept \"<<intercept<<\"\\nlinear \"<<slope*query+intercept<<\"\\n1NN \"<<y[nearest]<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Fit",
            "detail": "Mean x=1, mean y=2; centered numerator 4 and denominator 2."
          },
          {
            "label": "Linear model",
            "detail": "Slope 2, intercept 0; query 1.8 predicts 3.6."
          },
          {
            "label": "Neighbor model",
            "detail": "Nearest training x is 2; copy its target 4."
          },
          {
            "label": "Extrapolation",
            "detail": "At x=4: line 8, nearest neighbor 4. Check the process assumptions."
          }
        ],
        "frames": [
          {
            "expression": "Fit",
            "objects": [
              {
                "name": "State",
                "detail": "Mean x=1, mean y=2; centered numerator 4 and denominator 2."
              }
            ]
          },
          {
            "expression": "Linear model",
            "objects": [
              {
                "name": "State",
                "detail": "Slope 2, intercept 0; query 1.8 predicts 3.6."
              }
            ]
          },
          {
            "expression": "Neighbor model",
            "objects": [
              {
                "name": "State",
                "detail": "Nearest training x is 2; copy its target 4."
              }
            ]
          },
          {
            "expression": "Extrapolation",
            "objects": [
              {
                "name": "State",
                "detail": "At x=4: line 8, nearest neighbor 4. Check the process assumptions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gradient-debugging",
    "number": "77",
    "path": 3,
    "subject": "ai",
    "topic": "AI-10",
    "title": "At a branch, gradients add. At a dead gate, they stop.",
    "subtitle": "Backpropagate through affine, convolution, pooling and residual paths; diagnose failures.",
    "time": "30 min",
    "tag": "AI · Foundations",
    "keywords": "AI-10 gradient-debugging At a branch, gradients add. At a dead gate, they stop. Backpropagate through affine, convolution, pooling and residual paths; diagnose failures.",
    "file": "gradient_debugging.cpp",
    "quick": "<h3>Keep this mental model</h3><p>Backward propagation applies each local derivative and sums contributions wherever an earlier value was reused. Inspect the earliest incorrect gradient before blaming the optimizer.</p>",
    "understand": "<h3>Analogy: shared responsibility</h3><p>If one input influenced two routes to the loss, its total responsibility includes both routes. Gradients can cancel as well as reinforce. This is a derivative calculation, not a causal explanation of an image.</p><h3>A complete scalar branch</h3><p>Let y=ReLU(w x)+x and L=0.5(y-t)². For x=2,w=0.5,t=0, y=3 and upstream g=3. The identity route contributes 3 to dL/dx; the ReLU route contributes 3×0.5=1.5. Thus dL/dx=4.5 and dL/dw=3×2=6. A detached identity route would incorrectly remove its contribution if it was meant to train upstream features.</p><h3>Affine and convolution backward</h3><p>For y=Wx+b, gradients are dW=g xᵀ, db=g and dx=Wᵀg (sum over samples for a batch). Convolution reuses each kernel weight across positions: accumulate its gradient across every contributing receptive field. For y0=k0x0+k1x1 and y1=k0x1+k1x2, dx1=k1g0+k0g1: the overlap receives two contributions.</p><h3>Pooling backward</h3><p>Max pooling sends upstream gradient to the selected maximum; ties need the implementation convention. Average pooling divides by the declared count and accumulates over overlapping windows. Padding inclusion changes denominators. Compare finite differences away from ReLU corners, tied maxima and other nondifferentiable points.</p>",
    "deep": "<h3>Analogy: shared responsibility</h3><p>If one input influenced two routes to the loss, its total responsibility includes both routes. Gradients can cancel as well as reinforce. This is a derivative calculation, not a causal explanation of an image.</p><h3>A complete scalar branch</h3><p>Let y=ReLU(w x)+x and L=0.5(y-t)². For x=2,w=0.5,t=0, y=3 and upstream g=3. The identity route contributes 3 to dL/dx; the ReLU route contributes 3×0.5=1.5. Thus dL/dx=4.5 and dL/dw=3×2=6. A detached identity route would incorrectly remove its contribution if it was meant to train upstream features.</p><h3>Affine and convolution backward</h3><p>For y=Wx+b, gradients are dW=g xᵀ, db=g and dx=Wᵀg (sum over samples for a batch). Convolution reuses each kernel weight across positions: accumulate its gradient across every contributing receptive field. For y0=k0x0+k1x1 and y1=k0x1+k1x2, dx1=k1g0+k0g1: the overlap receives two contributions.</p><h3>Pooling backward</h3><p>Max pooling sends upstream gradient to the selected maximum; ties need the implementation convention. Average pooling divides by the declared count and accumulates over overlapping windows. Padding inclusion changes denominators. Compare finite differences away from ReLU corners, tied maxima and other nondifferentiable points.</p><h3>Diagnose by signal</h3><p>Missing gradient: inspect graph connectivity, detached values and frozen parameters. Exact zero: inspect dead activations, masks, saturation or cancellation. Huge/nonfinite: inspect invalid log/division, overflow, loss scaling and repeated gradient accumulation. Small gradients are not automatically a bug: inspect parameter updates relative to weight norms.</p><h3>Vanishing, exploding and clipping</h3><p>Layer Jacobian products can shrink or grow with depth. Identity skips create a direct contribution but do not guarantee a nonzero total derivative. Clip by global norm using g←g×min(1,c/||g||). This bounds a finite vector, not NaN. In mixed precision unscale before clipping. A single-sample overfit is a diagnostic, not a universal convergence guarantee.</p><h3>Predict → modify → verify</h3><p>Set w=-0.5 for positive x. Which branch gradients disappear? Then set x=0 and explain why central differences are no longer a reliable unique derivative check.</p><details><summary>Worked answer</summary><p>With w=-0.5, ReLU is inactive: dw=0, but dx=y-t=2 from the identity path. At a ReLU corner the derivative is not unique; the code checks only smooth inputs.</p></details>",
    "quiz": {
      "q": "One tensor feeds two differentiable branches. How are upstream derivatives combined?",
      "options": [
        "Add the two contributions",
        "Keep the larger one",
        "Always average them"
      ],
      "answer": 0,
      "why": "The multivariable chain rule sums all paths that influence the loss."
    },
    "cards": [
      [
        "Convolution weight gradient?",
        "Sum input × upstream contributions over all uses of that weight."
      ],
      [
        "What is clipping unable to repair?",
        "A disconnected graph, wrong labels or nonfinite derivatives."
      ],
      [
        "Why does a skip not guarantee gradient flow?",
        "The residual derivative can cancel the identity contribution."
      ],
      [
        "Finite-difference caveat?",
        "Avoid nonsmooth points and choose a stable perturbation size."
      ]
    ],
    "prerequisites": [
      "backprop",
      "convolution",
      "pooling"
    ],
    "sources": [
      [
        "PyTorch autograd mechanics",
        "https://docs.pytorch.org/docs/stable/notes/autograd.html"
      ],
      [
        "PyTorch gradient checking",
        "https://docs.pytorch.org/docs/stable/notes/gradcheck.html"
      ],
      [
        "PyTorch mixed precision examples",
        "https://docs.pytorch.org/docs/stable/notes/amp_examples.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\ndouble loss(double x,double w,double target) {double y=std::max(0.0,w*x)+x;return 0.5*(y-target)*(y-target);}\nint main() {\n    const double x=2,w=0.5,target=0,h=1e-5;\n    const double y=std::max(0.0,w*x)+x,g=y-target,gate=w*x>0?1:0;\n    const double dx=g*(gate*w+1),dw=g*gate*x;\n    const double fdx=(loss(x+h,w,target)-loss(x-h,w,target))/(2*h);\n    const double fdw=(loss(x,w+h,target)-loss(x,w-h,target))/(2*h);\n    const double norm=std::sqrt(dx*dx+dw*dw),scale=norm>1?1/norm:1;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"y \"<<y<<\"\\ndx \"<<dx<<\"\\ndw \"<<dw<<\"\\nfinite dx \"<<fdx<<\"\\nfinite dw \"<<fdw<<\"\\nclipped joint norm \"<<norm*scale<<'\\n';\n    return std::abs(dx-fdx)<1e-7 && std::abs(dw-fdw)<1e-7 ? 0:1;\n}\n",
    "scenarios": [
      {
        "id": "gradient-debugging-trace",
        "title": "Trace the supplied example",
        "file": "gradient_debugging.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\ndouble loss(double x,double w,double target) {double y=std::max(0.0,w*x)+x;return 0.5*(y-target)*(y-target);}\nint main() {\n    const double x=2,w=0.5,target=0,h=1e-5;\n    const double y=std::max(0.0,w*x)+x,g=y-target,gate=w*x>0?1:0;\n    const double dx=g*(gate*w+1),dw=g*gate*x;\n    const double fdx=(loss(x+h,w,target)-loss(x-h,w,target))/(2*h);\n    const double fdw=(loss(x,w+h,target)-loss(x,w-h,target))/(2*h);\n    const double norm=std::sqrt(dx*dx+dw*dw),scale=norm>1?1/norm:1;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"y \"<<y<<\"\\ndx \"<<dx<<\"\\ndw \"<<dw<<\"\\nfinite dx \"<<fdx<<\"\\nfinite dw \"<<fdw<<\"\\nclipped joint norm \"<<norm*scale<<'\\n';\n    return std::abs(dx-fdx)<1e-7 && std::abs(dw-fdw)<1e-7 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Forward",
            "detail": "x=2, w=0.5: ReLU(1)+2=3; loss=4.5."
          },
          {
            "label": "Split upstream",
            "detail": "dL/dy=3 enters both routes."
          },
          {
            "label": "Accumulate",
            "detail": "dL/dx=3×0.5+3=4.5; dL/dw=3×2=6."
          },
          {
            "label": "Check",
            "detail": "Central differences give 4.5 and 6. Clipping the joint vector gives norm 1; production clipping usually includes parameter gradients only."
          }
        ],
        "frames": [
          {
            "expression": "Forward",
            "objects": [
              {
                "name": "State",
                "detail": "x=2, w=0.5: ReLU(1)+2=3; loss=4.5."
              }
            ]
          },
          {
            "expression": "Split upstream",
            "objects": [
              {
                "name": "State",
                "detail": "dL/dy=3 enters both routes."
              }
            ]
          },
          {
            "expression": "Accumulate",
            "objects": [
              {
                "name": "State",
                "detail": "dL/dx=3×0.5+3=4.5; dL/dw=3×2=6."
              }
            ]
          },
          {
            "expression": "Check",
            "objects": [
              {
                "name": "State",
                "detail": "Central differences give 4.5 and 6. Clipping the joint vector gives norm 1; production clipping usually includes parameter gradients only."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "network-anatomy",
    "number": "78",
    "path": 3,
    "subject": "ai",
    "topic": "AI-22",
    "title": "A network is a chain of tensor contracts.",
    "subtitle": "Stem, stages, backbone, neck, encoder, decoder and task heads with shapes and memory.",
    "time": "30 min",
    "tag": "AI · Engineering",
    "keywords": "AI-22 network-anatomy A network is a chain of tensor contracts. Stem, stages, backbone, neck, encoder, decoder and task heads with shapes and memory.",
    "file": "network_anatomy.cpp",
    "quick": "<h3>Keep this mental model</h3><p>A backbone extracts features, a neck exchanges information between feature scales, and a head produces task-specific values. These are architectural roles, not mandatory framework classes.</p>",
    "understand": "<h3>Analogy: survey maps</h3><p>A fine map preserves lane edges; a coarse map covers a wider region. Stages trade spatial resolution for channels and context. A neck combines maps and a head answers a question. More channels do not literally mean more understanding: quality depends on training.</p><h3>Follow the axes</h3><p>For NCHW input [1,3,256,256], example feature taps C3/C4/C5 are [1,64,32,32], [1,128,16,16] and [1,256,8,8]. Their effective strides are 8,16,32. The stem is the initial processing; stages group blocks with related resolution. The encoder maps input to representations; a decoder reconstructs or predicts a denser output.</p><h3>Interfaces before names</h3><p>A neck may project each tap to 64 channels and exchange spatial information. Addition requires equal shapes; concatenation grows the channel dimension. A classification head may pool globally and emit K logits. A segmentation head emits per-pixel logits. A declared anchor-free detection head can emit K class scores plus 4 distances per grid point; real variants may add quality or distribution bins.</p><h3>Activation memory</h3><p>A float32 tensor uses N×C×H×W×4 bytes, excluding allocator overhead. C3 is 262,144 bytes, C4 is 131,072 and C5 is 65,536: total 458,752 bytes. This is only the three taps; training also retains backward intermediates and optimizer state. Peak live memory depends on graph scheduling and reuse.</p>",
    "deep": "<h3>Analogy: survey maps</h3><p>A fine map preserves lane edges; a coarse map covers a wider region. Stages trade spatial resolution for channels and context. A neck combines maps and a head answers a question. More channels do not literally mean more understanding: quality depends on training.</p><h3>Follow the axes</h3><p>For NCHW input [1,3,256,256], example feature taps C3/C4/C5 are [1,64,32,32], [1,128,16,16] and [1,256,8,8]. Their effective strides are 8,16,32. The stem is the initial processing; stages group blocks with related resolution. The encoder maps input to representations; a decoder reconstructs or predicts a denser output.</p><h3>Interfaces before names</h3><p>A neck may project each tap to 64 channels and exchange spatial information. Addition requires equal shapes; concatenation grows the channel dimension. A classification head may pool globally and emit K logits. A segmentation head emits per-pixel logits. A declared anchor-free detection head can emit K class scores plus 4 distances per grid point; real variants may add quality or distribution bins.</p><h3>Activation memory</h3><p>A float32 tensor uses N×C×H×W×4 bytes, excluding allocator overhead. C3 is 262,144 bytes, C4 is 131,072 and C5 is 65,536: total 458,752 bytes. This is only the three taps; training also retains backward intermediates and optimizer state. Peak live memory depends on graph scheduling and reuse.</p><h3>Multi-task tradeoffs</h3><p>Detection, lane segmentation and depth can share the backbone but need distinct targets, losses and metrics. A weighted sum of losses can hide a poorly trained task; inspect gradient scales and per-task slices. Freezing weights does not necessarily freeze normalization statistics; set train/eval policies deliberately.</p><h3>Failure and repair</h3><p>A head expecting stride 16 but receiving stride 8 produces wrong coordinates even when its tensor is legal. Record shape, layout, stride, channel semantics and coordinate convention at every boundary. Test an odd-sized input to expose implicit resize assumptions. Stage names do not prove effective stride.</p><h3>Predict → modify → verify</h3><p>Change input 256 to 512 in the code. Predict tap memory. Change classes from 3 to 5 and predict values per cell.</p><details><summary>Worked answer</summary><p>Doubling both spatial axes quadruples tap elements (1,835,008 bytes). With one 4-distance branch and 5 class logits, each cell has 9 outputs; this declared toy head has no objectness branch.</p></details>",
    "quiz": {
      "q": "What does concatenating [1,64,32,32] with itself along channels produce?",
      "options": [
        "[1,128,32,32]",
        "[1,64,64,64]",
        "[2,64,32,32]"
      ],
      "answer": 0,
      "why": "Concatenation changes only the selected channel axis."
    },
    "cards": [
      [
        "Backbone vs head?",
        "General features versus outputs tied to a task and encoding."
      ],
      [
        "Neck?",
        "An optional feature transformation/fusion stage between backbone and head."
      ],
      [
        "Why count activations?",
        "They consume memory and bandwidth independently of parameter count."
      ],
      [
        "What is a feature tap?",
        "An intermediate representation exposed to another component."
      ]
    ],
    "prerequisites": [
      "tensor-layout",
      "convolution"
    ],
    "sources": [
      [
        "FPN original research",
        "https://arxiv.org/abs/1612.03144"
      ],
      [
        "FCOS original research",
        "https://arxiv.org/abs/1904.01355"
      ],
      [
        "U-Net original research",
        "https://arxiv.org/abs/1505.04597"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const int input=256,classes=3; const std::array<int,3> strides{8,16,32},channels{64,128,256};\n    long long total=0,cells=0;\n    for(int i=0;i<3;++i){const int side=(input+strides[i]-1)/strides[i];const long long bytes=1LL*channels[i]*side*side*4;total+=bytes;cells+=1LL*side*side;std::cout<<\"C\"<<i+3<<\" shape 1 \"<<channels[i]<<' '<<side<<' '<<side<<\" bytes \"<<bytes<<'\\n';}\n    std::cout<<\"tap bytes \"<<total<<\"\\nhead values \"<<cells*(classes+4)<<'\\n';\n    return 0;\n}\n",
    "scenarios": [
      {
        "id": "network-anatomy-trace",
        "title": "Trace the supplied example",
        "file": "network_anatomy.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const int input=256,classes=3; const std::array<int,3> strides{8,16,32},channels{64,128,256};\n    long long total=0,cells=0;\n    for(int i=0;i<3;++i){const int side=(input+strides[i]-1)/strides[i];const long long bytes=1LL*channels[i]*side*side*4;total+=bytes;cells+=1LL*side*side;std::cout<<\"C\"<<i+3<<\" shape 1 \"<<channels[i]<<' '<<side<<' '<<side<<\" bytes \"<<bytes<<'\\n';}\n    std::cout<<\"tap bytes \"<<total<<\"\\nhead values \"<<cells*(classes+4)<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Backbone",
            "detail": "C3: 64×32×32; C4: 128×16×16; C5: 256×8×8."
          },
          {
            "label": "Neck contract",
            "detail": "Project channels and align grids before adding features."
          },
          {
            "label": "Head contract",
            "detail": "Three class logits + four distances = seven values per cell."
          },
          {
            "label": "Budget",
            "detail": "1,344 total cells; 9,408 head values; tap storage 458,752 bytes."
          }
        ],
        "frames": [
          {
            "expression": "Backbone",
            "objects": [
              {
                "name": "State",
                "detail": "C3: 64×32×32; C4: 128×16×16; C5: 256×8×8."
              }
            ]
          },
          {
            "expression": "Neck contract",
            "objects": [
              {
                "name": "State",
                "detail": "Project channels and align grids before adding features."
              }
            ]
          },
          {
            "expression": "Head contract",
            "objects": [
              {
                "name": "State",
                "detail": "Three class logits + four distances = seven values per cell."
              }
            ]
          },
          {
            "expression": "Budget",
            "objects": [
              {
                "name": "State",
                "detail": "1,344 total cells; 9,408 head values; tap storage 458,752 bytes."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cnn-families",
    "number": "79",
    "path": 3,
    "subject": "ai",
    "topic": "AI-27",
    "title": "Read architecture names as changes to a block.",
    "subtitle": "From classic CNNs to residual, separable, mobile and modern convolutional designs.",
    "time": "30 min",
    "tag": "AI · Engineering",
    "keywords": "AI-27 cnn-families Read architecture names as changes to a block. From classic CNNs to residual, separable, mobile and modern convolutional designs.",
    "file": "cnn_families.cpp",
    "quick": "<h3>Keep this mental model</h3><p>Compare the mechanism, not a leaderboard name. State input resolution, width, training recipe, accuracy metric, precision and measured target latency before comparing architectures.</p>",
    "understand": "<h3>Classic to deep</h3><p>LeNet couples small learned filters with spatial reduction for character images. AlexNet demonstrated a larger convolutional classifier with ReLU and a particular training recipe. VGG stacks small 3×3 filters: easy to reason about, but repeated dense convolutions can be expensive. Inception combines parallel receptive-field branches and projections; channel alignment and concatenation are part of its cost.</p><h3>Reuse and residuals</h3><p>ResNet adds a learned residual to a shortcut, improving optimization pathways. DenseNet concatenates earlier features, increasing explicit reuse and activation traffic. ConvNeXt modernizes convolutional blocks and training choices using ideas influenced by transformer-era designs; a name alone does not specify depth, width or cost.</p><h3>Mobile families</h3><p>MobileNet v1 factorizes a dense spatial convolution into depthwise spatial filtering and pointwise channel mixing. Later variants add different blocks such as inverted residuals; do not treat versions as identical. ShuffleNet combines group operations with channel shuffle to exchange information across groups. EfficientNet explores balanced scaling of depth, width and resolution rather than changing only one dimension.</p><h3>Dense prediction families</h3><p>FCN replaces a classifier-style end with dense outputs. U-Net fuses encoder detail into a decoder. DeepLab uses atrous sampling and multi-scale context; implementations differ by version. Two-stage detectors use proposals and region features; one-stage dense detectors predict over feature maps; set predictors train matching-based outputs. These task architectures can share a backbone.</p>",
    "deep": "<h3>Classic to deep</h3><p>LeNet couples small learned filters with spatial reduction for character images. AlexNet demonstrated a larger convolutional classifier with ReLU and a particular training recipe. VGG stacks small 3×3 filters: easy to reason about, but repeated dense convolutions can be expensive. Inception combines parallel receptive-field branches and projections; channel alignment and concatenation are part of its cost.</p><h3>Reuse and residuals</h3><p>ResNet adds a learned residual to a shortcut, improving optimization pathways. DenseNet concatenates earlier features, increasing explicit reuse and activation traffic. ConvNeXt modernizes convolutional blocks and training choices using ideas influenced by transformer-era designs; a name alone does not specify depth, width or cost.</p><h3>Mobile families</h3><p>MobileNet v1 factorizes a dense spatial convolution into depthwise spatial filtering and pointwise channel mixing. Later variants add different blocks such as inverted residuals; do not treat versions as identical. ShuffleNet combines group operations with channel shuffle to exchange information across groups. EfficientNet explores balanced scaling of depth, width and resolution rather than changing only one dimension.</p><h3>Dense prediction families</h3><p>FCN replaces a classifier-style end with dense outputs. U-Net fuses encoder detail into a decoder. DeepLab uses atrous sampling and multi-scale context; implementations differ by version. Two-stage detectors use proposals and region features; one-stage dense detectors predict over feature maps; set predictors train matching-based outputs. These task architectures can share a backbone.</p><h3>Worked arithmetic</h3><p>For H=W=32, Cin=16, Cout=32, kernel 3, stride 1, same spatial size, no bias: dense parameters=9×16×32=4,608 and MACs=4,718,592. Depthwise+pointwise parameters=9×16+16×32=656 and MACs=671,744. The ~7.02× MAC ratio is not a measured speedup; launch costs, memory and accelerator support can dominate.</p><h3>A fair experiment</h3><p>Hold dataset, augmentation, schedule, resolution and precision fixed for an architecture ablation. Then separately compare optimized recipes if that is the actual product question. Report parameter bytes, peak activation memory, p50/p95 latency and task slices. A smaller MAC count can run slower if the backend has a poor depthwise kernel.</p><h3>Predict → modify → verify</h3><p>Set Cout=1, keeping Cin=16. Recompute dense versus separable MACs. Explain why the factorization advantage changes.</p><details><summary>Worked answer</summary><p>Dense parameters become 144 and separable 160; factorization now uses more MACs at the same output grid. The savings formula depends on channel dimensions.</p></details>",
    "quiz": {
      "q": "Does 7× fewer MACs guarantee 7× lower latency?",
      "options": [
        "No; memory, kernels and hardware utilization also matter",
        "Yes, for every device",
        "Only the number of parameters determines latency"
      ],
      "answer": 0,
      "why": "MAC count is an operation model, not an end-to-end hardware measurement."
    },
    "cards": [
      [
        "DenseNet merge?",
        "Concatenate features; channel count and storage increase."
      ],
      [
        "Depthwise vs pointwise?",
        "Spatial filtering per channel versus channel mixing at one spatial location."
      ],
      [
        "Efficient scaling axes?",
        "Depth, width and resolution."
      ],
      [
        "What makes an ablation fair?",
        "Controlled training/data settings and a declared measurement contract."
      ]
    ],
    "prerequisites": [
      "network-anatomy",
      "residual-blocks"
    ],
    "sources": [
      [
        "MobileNets",
        "https://arxiv.org/abs/1704.04861"
      ],
      [
        "ResNet",
        "https://arxiv.org/abs/1512.03385"
      ],
      [
        "ConvNeXt",
        "https://arxiv.org/abs/2201.03545"
      ],
      [
        "EfficientNet",
        "https://arxiv.org/abs/1905.11946"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const long long side=32,in=16,out=32,k=3;\n    const auto dense=k*k*in*out, separate=k*k*in+in*out;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"dense parameters \"<<dense<<\"\\nseparable parameters \"<<separate<<\"\\ndense MACs \"<<dense*side*side<<\"\\nseparable MACs \"<<separate*side*side<<\"\\nMAC ratio \"<<double(dense)/separate<<'\\n';\n    return 0;\n}\n",
    "scenarios": [
      {
        "id": "cnn-families-trace",
        "title": "Trace the supplied example",
        "file": "cnn_families.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main() {\n    const long long side=32,in=16,out=32,k=3;\n    const auto dense=k*k*in*out, separate=k*k*in+in*out;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"dense parameters \"<<dense<<\"\\nseparable parameters \"<<separate<<\"\\ndense MACs \"<<dense*side*side<<\"\\nseparable MACs \"<<separate*side*side<<\"\\nMAC ratio \"<<double(dense)/separate<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Dense",
            "detail": "Each output channel sees every input channel through 3×3 filters: 4,608 parameters."
          },
          {
            "label": "Depthwise",
            "detail": "One 3×3 filter per input channel: 144 parameters."
          },
          {
            "label": "Pointwise",
            "detail": "Mix 16 input channels into 32 output channels: 512 parameters."
          },
          {
            "label": "Compare",
            "detail": "656 total versus 4,608; 7.024390× fewer MACs, not a latency promise."
          }
        ],
        "frames": [
          {
            "expression": "Dense",
            "objects": [
              {
                "name": "State",
                "detail": "Each output channel sees every input channel through 3×3 filters: 4,608 parameters."
              }
            ]
          },
          {
            "expression": "Depthwise",
            "objects": [
              {
                "name": "State",
                "detail": "One 3×3 filter per input channel: 144 parameters."
              }
            ]
          },
          {
            "expression": "Pointwise",
            "objects": [
              {
                "name": "State",
                "detail": "Mix 16 input channels into 32 output channels: 512 parameters."
              }
            ]
          },
          {
            "expression": "Compare",
            "objects": [
              {
                "name": "State",
                "detail": "656 total versus 4,608; 7.024390× fewer MACs, not a latency promise."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "training-resume",
    "number": "80",
    "path": 3,
    "subject": "ai",
    "topic": "AI-30",
    "title": "A checkpoint must remember how the next update is computed.",
    "subtitle": "Training order, accumulation, loss scaling, validation, freezing and exact resume in a tiny model.",
    "time": "30 min",
    "tag": "AI · Engineering",
    "keywords": "AI-30 training-resume A checkpoint must remember how the next update is computed. Training order, accumulation, loss scaling, validation, freezing and exact resume in a tiny model.",
    "file": "training_resume.cpp",
    "quick": "<h3>Keep this mental model</h3><p>Training state includes more than weights: optimizer moments, update count, scheduler, random states and data position can change the next step. A replay test compares interrupted training with uninterrupted training.</p>",
    "understand": "<h3>Analogy: save a journey mid-turn</h3><p>Saving location without speed or direction does not recreate the next movement. Momentum is part of the optimizer state. A checkpoint containing only weights can restart training, but cannot generally continue the same trajectory.</p><h3>The update contract</h3><p>Choose train mode; clear gradients at the start of an accumulation window; run forward and loss; backpropagate; unscale if scaled; check finiteness; clip if configured; step optimizer; update scaler; advance the schedule according to the declared successful-update policy. Validate in eval mode with gradient recording disabled. Eval mode and no-grad are distinct controls.</p><h3>Accumulation and unequal batches</h3><p>To reproduce a mean loss over M samples, sum per-sample gradients and divide by M. Averaging microbatch means equally is wrong when their sizes differ. The program shows gradients [1] and [3,5]: the correct mean is 3, while averaging the two batch means gives 2.5. BatchNorm and dropout can prevent exact equivalence to a physical large batch.</p><h3>Mixed precision and freezing</h3><p>Autocast selects operation precision; loss scaling multiplies the loss so small FP16 derivatives are less likely to underflow. Unscale before clipping; skip an update if gradients are nonfinite according to the scaler policy. Keep the scale fixed through an accumulation window. Freezing parameters does not automatically freeze BatchNorm running statistics; define both policies.</p>",
    "deep": "<h3>Analogy: save a journey mid-turn</h3><p>Saving location without speed or direction does not recreate the next movement. Momentum is part of the optimizer state. A checkpoint containing only weights can restart training, but cannot generally continue the same trajectory.</p><h3>The update contract</h3><p>Choose train mode; clear gradients at the start of an accumulation window; run forward and loss; backpropagate; unscale if scaled; check finiteness; clip if configured; step optimizer; update scaler; advance the schedule according to the declared successful-update policy. Validate in eval mode with gradient recording disabled. Eval mode and no-grad are distinct controls.</p><h3>Accumulation and unequal batches</h3><p>To reproduce a mean loss over M samples, sum per-sample gradients and divide by M. Averaging microbatch means equally is wrong when their sizes differ. The program shows gradients [1] and [3,5]: the correct mean is 3, while averaging the two batch means gives 2.5. BatchNorm and dropout can prevent exact equivalence to a physical large batch.</p><h3>Mixed precision and freezing</h3><p>Autocast selects operation precision; loss scaling multiplies the loss so small FP16 derivatives are less likely to underflow. Unscale before clipping; skip an update if gradients are nonfinite according to the scaler policy. Keep the scale fixed through an accumulation window. Freezing parameters does not automatically freeze BatchNorm running statistics; define both policies.</p><h3>Replay experiment</h3><p>The toy optimizer uses v←0.9v+(w-2), w←w-0.1v. Run eight updates continuously and compare with four updates, serialized w/v/step, then four more. They must agree. Resetting v to zero after the interruption deliberately diverges. This tests scalar optimizer state only, not full device determinism.</p><h3>Distributed and reproducibility limits</h3><p>Data-parallel workers hold replicas and aggregate gradients; normalize correctly for sample counts and the framework reduction. Shard data, avoid repeated examples, and save enough sampler state. Kernel nondeterminism, precision, library versions and changed worker counts can alter replay. Use a checkpoint format/schema and validate keys/shapes on load; preserve a known-good file before replacement.</p><h3>Predict → modify → verify</h3><p>In the code, reset the saved momentum before resuming. Predict which comparison fails. Change the microbatch partition without changing the three sample gradients.</p><details><summary>Worked answer</summary><p>Resetting momentum produces the deliberately different trajectory. The sample-weighted accumulated mean stays 3 under any partition; unweighted averaging of batch means need not.</p></details>",
    "quiz": {
      "q": "When should gradients be reset for accumulation over four microbatches?",
      "options": [
        "At the start of the four-microbatch window",
        "Immediately before the optimizer consumes them",
        "Before every backward call regardless of the intended accumulation"
      ],
      "answer": 0,
      "why": "Reset once per window so the chosen microbatches contribute to the same update."
    },
    "cards": [
      [
        "Checkpoint contents?",
        "Weights, optimizer/scheduler/scaler states, counters, RNG and data position as needed for the replay contract."
      ],
      [
        "Eval vs no-grad?",
        "Module behavior versus whether autograd records operations."
      ],
      [
        "Unscale before clipping?",
        "Yes, so the clipping threshold applies to actual gradient magnitude."
      ],
      [
        "Unequal microbatches?",
        "Weight by sample count for a global per-sample mean."
      ]
    ],
    "prerequisites": [
      "optimizers",
      "gradient-debugging"
    ],
    "sources": [
      [
        "PyTorch AMP examples",
        "https://docs.pytorch.org/docs/stable/notes/amp_examples.html"
      ],
      [
        "PyTorch checkpoint recipe",
        "https://docs.pytorch.org/tutorials/recipes/recipes/saving_and_loading_a_general_checkpoint.html"
      ],
      [
        "PyTorch reproducibility",
        "https://docs.pytorch.org/docs/stable/notes/randomness.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nstruct State {double w=0,v=0;int step=0;};\nvoid update(State& s){s.v=0.9*s.v+(s.w-2);s.w-=0.1*s.v;++s.step;}\nint main(){\n    State full,partial;for(int i=0;i<8;++i)update(full);for(int i=0;i<4;++i)update(partial);\n    State restored=partial,broken=partial;broken.v=0;\n    for(int i=0;i<4;++i){update(restored);update(broken);}\n    const double mean=(1.0+3.0+5.0)/3,wrong=(1.0+(3.0+5.0)/2)/2;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"full \"<<full.w<<\"\\nresumed \"<<restored.w<<\"\\nreset momentum \"<<broken.w<<\"\\nsample mean \"<<mean<<\"\\nmean of batch means \"<<wrong<<'\\n';\n    return std::abs(full.w-restored.w)<1e-12 && std::abs(full.w-broken.w)>1e-3 ? 0:1;\n}\n",
    "scenarios": [
      {
        "id": "training-resume-trace",
        "title": "Trace the supplied example",
        "file": "training_resume.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nstruct State {double w=0,v=0;int step=0;};\nvoid update(State& s){s.v=0.9*s.v+(s.w-2);s.w-=0.1*s.v;++s.step;}\nint main(){\n    State full,partial;for(int i=0;i<8;++i)update(full);for(int i=0;i<4;++i)update(partial);\n    State restored=partial,broken=partial;broken.v=0;\n    for(int i=0;i<4;++i){update(restored);update(broken);}\n    const double mean=(1.0+3.0+5.0)/3,wrong=(1.0+(3.0+5.0)/2)/2;\n    std::cout<<std::fixed<<std::setprecision(6)<<\"full \"<<full.w<<\"\\nresumed \"<<restored.w<<\"\\nreset momentum \"<<broken.w<<\"\\nsample mean \"<<mean<<\"\\nmean of batch means \"<<wrong<<'\\n';\n    return std::abs(full.w-restored.w)<1e-12 && std::abs(full.w-broken.w)>1e-3 ? 0:1;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Before pause",
            "detail": "Four momentum updates produce w=1.5462 and v=-5.184."
          },
          {
            "label": "Save state",
            "detail": "Store w, v and step=4. This toy has no RNG, scaler or data iterator."
          },
          {
            "label": "Resume",
            "detail": "Four more updates match the uninterrupted w=3.106447."
          },
          {
            "label": "Counterexample",
            "detail": "Reset momentum and the next trajectory changes. Means [1] and [3,5] need sample weighting."
          }
        ],
        "frames": [
          {
            "expression": "Before pause",
            "objects": [
              {
                "name": "State",
                "detail": "Four momentum updates produce w=1.5462 and v=-5.184."
              }
            ]
          },
          {
            "expression": "Save state",
            "objects": [
              {
                "name": "State",
                "detail": "Store w, v and step=4. This toy has no RNG, scaler or data iterator."
              }
            ]
          },
          {
            "expression": "Resume",
            "objects": [
              {
                "name": "State",
                "detail": "Four more updates match the uninterrupted w=3.106447."
              }
            ]
          },
          {
            "expression": "Counterexample",
            "objects": [
              {
                "name": "State",
                "detail": "Reset momentum and the next trajectory changes. Means [1] and [3,5] need sample weighting."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "learning-without-labels",
    "number": "81",
    "path": 3,
    "subject": "ai",
    "topic": "AI-32",
    "title": "Unlabeled does not mean target-free.",
    "subtitle": "Pseudo-labels, contrastive and masked learning, active learning, domain shift and an RL bridge.",
    "time": "30 min",
    "tag": "AI · Engineering",
    "keywords": "AI-32 learning-without-labels Unlabeled does not mean target-free. Pseudo-labels, contrastive and masked learning, active learning, domain shift and an RL bridge.",
    "file": "learning_without_labels.cpp",
    "quick": "<h3>Keep this mental model</h3><p>Semi-supervised learning mixes human labels with unlabeled examples. Self-supervised learning constructs supervision from data itself. Reinforcement learning optimizes actions from rewards; it is a different feedback problem.</p>",
    "understand": "<h3>Analogy: teacher, puzzle and game</h3><p>A teacher supplies labels; a puzzle hides part of the input and asks you to recover it; a game returns rewards after actions. These are different sources of a training signal, even when all three use the same neural architecture.</p><h3>Pseudo-labels and consistency</h3><p>A model predicts labels on unlabeled examples, often retaining only high-confidence outputs. A consistency loss asks predictions to agree under appropriate augmentations. FixMatch combines confident predictions from weak augmentation with training on a stronger view. A confident error can be reinforced; monitor accepted-label counts and error rates on an independently annotated slice, including rare classes.</p><h3>Self-supervised representations</h3><p>Contrastive learning brings related views together and separates negatives or uses another anti-collapse mechanism. View design defines which distinctions are ignored; color invariance can be harmful for traffic-light state. Masked pretraining predicts missing image patches or tokens from visible context. Its reconstruction objective is not automatically the downstream task metric.</p><h3>Active learning and domain adaptation</h3><p>Active learning selects records for human labeling using uncertainty, diversity or expected benefit under a budget. Avoid selecting many near-identical video frames. Domain adaptation addresses a train/deployment distribution mismatch; not all shifts can be repaired from unlabeled target data. Keep the target evaluation set separate from adaptation data.</p>",
    "deep": "<h3>Analogy: teacher, puzzle and game</h3><p>A teacher supplies labels; a puzzle hides part of the input and asks you to recover it; a game returns rewards after actions. These are different sources of a training signal, even when all three use the same neural architecture.</p><h3>Pseudo-labels and consistency</h3><p>A model predicts labels on unlabeled examples, often retaining only high-confidence outputs. A consistency loss asks predictions to agree under appropriate augmentations. FixMatch combines confident predictions from weak augmentation with training on a stronger view. A confident error can be reinforced; monitor accepted-label counts and error rates on an independently annotated slice, including rare classes.</p><h3>Self-supervised representations</h3><p>Contrastive learning brings related views together and separates negatives or uses another anti-collapse mechanism. View design defines which distinctions are ignored; color invariance can be harmful for traffic-light state. Masked pretraining predicts missing image patches or tokens from visible context. Its reconstruction objective is not automatically the downstream task metric.</p><h3>Active learning and domain adaptation</h3><p>Active learning selects records for human labeling using uncertainty, diversity or expected benefit under a budget. Avoid selecting many near-identical video frames. Domain adaptation addresses a train/deployment distribution mismatch; not all shifts can be repaired from unlabeled target data. Keep the target evaluation set separate from adaptation data.</p><h3>RL vocabulary with an update</h3><p>A state summarizes what the agent observes; an action changes its interaction; reward is the specified immediate feedback. A policy chooses actions; a value estimates discounted future reward. One-step Q-learning uses target r+gamma max Q(next,a), with no bootstrap for a terminal transition. Exploration gathers information but simulated success depends on sensor, dynamics and reward assumptions.</p><h3>Worked rejection test</h3><p>With class-1 probabilities [0.95,0.55,0.10] and confidence threshold 0.9, accept examples 1 and 3, labeled 1 and 0. Retained fraction is 2/3; correctness is unknown without labels. The C++ second calculation uses Q=1,r=2,gamma=0.9,next=3,alpha=0.1: target=4.7, updated Q=1.37.</p><h3>Predict → modify → verify</h3><p>Raise confidence threshold from 0.90 to 0.96. Then set the RL transition to terminal and predict the new Q.</p><details><summary>Worked answer</summary><p>No pseudo-label is retained at 0.96. A terminal transition uses target r=2, so Q becomes 1.1. Confidence filtering is not an accuracy certificate.</p></details>",
    "quiz": {
      "q": "Where does masked self-supervision obtain its target?",
      "options": [
        "From a withheld part of the original data",
        "Only from a human annotator",
        "From a reinforcement reward by definition"
      ],
      "answer": 0,
      "why": "The data supplies a constructed prediction target."
    },
    "cards": [
      [
        "Pseudo-label danger?",
        "Feedback can amplify confident model errors."
      ],
      [
        "Contrastive view danger?",
        "An augmentation may erase the distinction the downstream task needs."
      ],
      [
        "Exploration vs exploitation?",
        "Try actions to learn versus use actions currently believed valuable."
      ],
      [
        "Terminal bootstrap?",
        "No future-state value is added for a true terminal transition."
      ]
    ],
    "prerequisites": [
      "probability-learning",
      "classification-loss"
    ],
    "sources": [
      [
        "FixMatch",
        "https://arxiv.org/abs/2001.07685"
      ],
      [
        "SimCLR",
        "https://arxiv.org/abs/2002.05709"
      ],
      [
        "Masked autoencoders",
        "https://arxiv.org/abs/2111.06377"
      ],
      [
        "Sutton and Barto, Reinforcement Learning",
        "http://incompleteideas.net/book/the-book-2nd.html"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main(){\n    const std::array<double,3> probabilities{0.95,0.55,0.10};const double threshold=0.9;int accepted=0;\n    for(double p:probabilities)if(std::max(p,1-p)+1e-12>=threshold){++accepted;std::cout<<\"pseudo label \"<<(p>=0.5)<<'\\n';}\n    const bool terminal=false;const double q=1,reward=2,gamma=0.9,next=3,alpha=0.1;\n    const double target=reward+(terminal?0:gamma*next),updated=q+alpha*(target-q);\n    std::cout<<std::fixed<<std::setprecision(6)<<\"accepted \"<<accepted<<\"\\nQ target \"<<target<<\"\\nQ updated \"<<updated<<'\\n';\n    return 0;\n}\n",
    "scenarios": [
      {
        "id": "learning-without-labels-trace",
        "title": "Trace the supplied example",
        "file": "learning_without_labels.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main(){\n    const std::array<double,3> probabilities{0.95,0.55,0.10};const double threshold=0.9;int accepted=0;\n    for(double p:probabilities)if(std::max(p,1-p)+1e-12>=threshold){++accepted;std::cout<<\"pseudo label \"<<(p>=0.5)<<'\\n';}\n    const bool terminal=false;const double q=1,reward=2,gamma=0.9,next=3,alpha=0.1;\n    const double target=reward+(terminal?0:gamma*next),updated=q+alpha*(target-q);\n    std::cout<<std::fixed<<std::setprecision(6)<<\"accepted \"<<accepted<<\"\\nQ target \"<<target<<\"\\nQ updated \"<<updated<<'\\n';\n    return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Weak predictions",
            "detail": "Class-1 probabilities 0.95, 0.55, 0.10."
          },
          {
            "label": "Confidence gate",
            "detail": "Retain confidence ≥0.9: pseudo-labels 1 and 0; discard 0.55."
          },
          {
            "label": "Separate RL example",
            "detail": "Target 2 + 0.9×3 = 4.7 for a nonterminal transition."
          },
          {
            "label": "Update",
            "detail": "Q becomes 1 + 0.1×(4.7−1)=1.37. These two examples are different learning setups."
          }
        ],
        "frames": [
          {
            "expression": "Weak predictions",
            "objects": [
              {
                "name": "State",
                "detail": "Class-1 probabilities 0.95, 0.55, 0.10."
              }
            ]
          },
          {
            "expression": "Confidence gate",
            "objects": [
              {
                "name": "State",
                "detail": "Retain confidence ≥0.9: pseudo-labels 1 and 0; discard 0.55."
              }
            ]
          },
          {
            "expression": "Separate RL example",
            "objects": [
              {
                "name": "State",
                "detail": "Target 2 + 0.9×3 = 4.7 for a nonterminal transition."
              }
            ]
          },
          {
            "expression": "Update",
            "objects": [
              {
                "name": "State",
                "detail": "Q becomes 1 + 0.1×(4.7−1)=1.37. These two examples are different learning setups."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "voice-generative",
    "number": "82",
    "path": 3,
    "subject": "ai",
    "topic": "AI-36",
    "title": "Generation is repeated conditional prediction.",
    "subtitle": "A compact ASR/TTS, LLM/VLM, token sampling, KV cache and retrieval track.",
    "time": "30 min",
    "tag": "AI · Engineering",
    "keywords": "AI-36 voice-generative Generation is repeated conditional prediction. A compact ASR/TTS, LLM/VLM, token sampling, KV cache and retrieval track.",
    "file": "voice_generative.cpp",
    "quick": "<h3>Keep this mental model</h3><p>An autoregressive language model predicts the next token from a context. Temperature changes the distribution, top-k/top-p restrict its candidates, and sampling selects an outcome. None of these establishes factual correctness.</p>",
    "understand": "<h3>From sound to representation</h3><p>A microphone yields a waveform with sample rate and units. Windowed Fourier analysis gives a time-frequency spectrogram; mel filters aggregate frequency bins and log compression changes dynamic range. ASR predicts text from audio, using architectures such as CTC or encoder-decoder models. TTS maps text to speech representations and a waveform, often with a vocoder. Sample rate, normalization and timing contracts matter.</p><h3>Tokens, embeddings and multimodality</h3><p>A tokenizer maps text into IDs; a learned embedding maps each ID into a vector. A token need not equal a word or character. A transformer mixes representations through attention and feed-forward blocks. A VLM supplies image representations alongside language representations with a declared alignment scheme; it can still invent unsupported details.</p><h3>Prefill versus decode</h3><p>Prefill processes the prompt and prepares attention keys/values. Autoregressive decode generates one next token per step per sequence. For a simple full multi-head cache, bytes=2×layers×batch×tokens×KV-heads×head-dimension×bytes-per-value. Grouped/multi-query attention changes KV-head count; runtime allocation and quantization add other constraints. Longer context consumes memory even with small model weights.</p><h3>Sampling carefully</h3><p>For positive temperature T, p=softmax(logits/T). Subtract the largest scaled logit for stability. Lower T concentrates probabilities; T→0 approaches greedy choice (implement greedy separately). Top-k keeps k candidates; top-p keeps the smallest sorted prefix reaching cumulative mass p. Renormalize after filtering; define whether temperature precedes filtering.</p>",
    "deep": "<h3>From sound to representation</h3><p>A microphone yields a waveform with sample rate and units. Windowed Fourier analysis gives a time-frequency spectrogram; mel filters aggregate frequency bins and log compression changes dynamic range. ASR predicts text from audio, using architectures such as CTC or encoder-decoder models. TTS maps text to speech representations and a waveform, often with a vocoder. Sample rate, normalization and timing contracts matter.</p><h3>Tokens, embeddings and multimodality</h3><p>A tokenizer maps text into IDs; a learned embedding maps each ID into a vector. A token need not equal a word or character. A transformer mixes representations through attention and feed-forward blocks. A VLM supplies image representations alongside language representations with a declared alignment scheme; it can still invent unsupported details.</p><h3>Prefill versus decode</h3><p>Prefill processes the prompt and prepares attention keys/values. Autoregressive decode generates one next token per step per sequence. For a simple full multi-head cache, bytes=2×layers×batch×tokens×KV-heads×head-dimension×bytes-per-value. Grouped/multi-query attention changes KV-head count; runtime allocation and quantization add other constraints. Longer context consumes memory even with small model weights.</p><h3>Sampling carefully</h3><p>For positive temperature T, p=softmax(logits/T). Subtract the largest scaled logit for stability. Lower T concentrates probabilities; T→0 approaches greedy choice (implement greedy separately). Top-k keeps k candidates; top-p keeps the smallest sorted prefix reaching cumulative mass p. Renormalize after filtering; define whether temperature precedes filtering.</p><h3>Retrieval versus tuning</h3><p>RAG retrieves external evidence to place in context; fine-tuning changes parameters. Retrieval helps only when relevant, authorized evidence is retrieved and the model uses it faithfully. Evaluate retrieval recall separately from answer grounding. Tune with a representative evaluation set; do not confuse memorization with grounded answers.</p><h3>Worked numbers and failure</h3><p>With logits [2,1,0] at T=1, probabilities are approximately [0.665241,0.244728,0.090031]. Top-p=0.8 retains the first two (mass 0.909969), then renormalizes. A cache with 2 layers, 1 batch, 4 KV heads, head dimension 8, 16 tokens and 2-byte values uses 4,096 bytes. These are toy calculations, not an LLM or speech model running in the browser.</p><h3>Evaluate the actual task</h3><p>ASR word error rate counts substitutions, deletions and insertions against reference words; include accent/noise slices. TTS needs intelligibility and listening evaluation. LLM/VLM checks include grounding, task success, unsupported claims, latency to first token, decode rate and memory. A plausible answer is not an evaluation metric.</p><h3>Predict → modify → verify</h3><p>Change temperature from 1 to 2 and inspect probability spread. Double tokens in the cache calculation. Change top-p to 0.6.</p><details><summary>Worked answer</summary><p>Higher temperature flattens this nonuniform distribution. Cache bytes double to 8,192. At T=1 and top-p=0.6 only the highest-probability token remains; after renormalization its probability is 1.</p></details>",
    "quiz": {
      "q": "What does the KV cache primarily avoid recomputing during decoding?",
      "options": [
        "Past tokens’ attention keys and values",
        "All future tokens",
        "The need to evaluate correctness"
      ],
      "answer": 0,
      "why": "Previously computed keys and values can be reused as the context grows."
    },
    "cards": [
      [
        "ASR vs TTS?",
        "Audio to text versus text to speech."
      ],
      [
        "Top-k vs top-p?",
        "Fixed candidate count versus a cumulative probability threshold."
      ],
      [
        "RAG vs fine-tuning?",
        "Retrieve context versus update model parameters."
      ],
      [
        "Why is decode often memory sensitive?",
        "Weights and an expanding cache must be accessed for small incremental steps."
      ]
    ],
    "prerequisites": [
      "vision-attention",
      "probability-learning"
    ],
    "sources": [
      [
        "Attention Is All You Need",
        "https://arxiv.org/abs/1706.03762"
      ],
      [
        "Whisper research",
        "https://arxiv.org/abs/2212.04356"
      ],
      [
        "RAG research",
        "https://arxiv.org/abs/2005.11401"
      ],
      [
        "Nucleus sampling research",
        "https://arxiv.org/abs/1904.09751"
      ]
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main(){\n    const std::array<double,3> logits{2,1,0};const double temperature=1,top_p=0.8;\n    if(temperature<=0 || top_p<=0 || top_p>1)return 2;\n    std::vector<double> p;double sum=0;const double maxlog=*std::max_element(logits.begin(),logits.end());\n    for(double z:logits){p.push_back(std::exp((z-maxlog)/temperature));sum+=p.back();}\n    for(double& v:p) { v/=sum; }\n    std::sort(p.begin(),p.end(),std::greater<double>());\n    std::cout<<std::fixed<<std::setprecision(6);for(double v:p)std::cout<<\"probability \"<<v<<'\\n';\n    double mass=0;int keep=0;for(double v:p){mass+=v;++keep;if(mass>=top_p)break;}\n    std::cout<<\"top-p count \"<<keep<<'\\n';for(int i=0;i<keep;++i)std::cout<<\"retained probability \"<<p[i]/mass<<'\\n';\n    const long long layers=2,batch=1,tokens=16,heads=4,dim=8,bytes=2;\n    std::cout<<\"KV bytes \"<<2*layers*batch*tokens*heads*dim*bytes<<'\\n';return 0;\n}\n",
    "scenarios": [
      {
        "id": "voice-generative-trace",
        "title": "Trace the supplied example",
        "file": "voice_generative.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <numeric>\n#include <set>\n#include <string>\n#include <vector>\n\nint main(){\n    const std::array<double,3> logits{2,1,0};const double temperature=1,top_p=0.8;\n    if(temperature<=0 || top_p<=0 || top_p>1)return 2;\n    std::vector<double> p;double sum=0;const double maxlog=*std::max_element(logits.begin(),logits.end());\n    for(double z:logits){p.push_back(std::exp((z-maxlog)/temperature));sum+=p.back();}\n    for(double& v:p) { v/=sum; }\n    std::sort(p.begin(),p.end(),std::greater<double>());\n    std::cout<<std::fixed<<std::setprecision(6);for(double v:p)std::cout<<\"probability \"<<v<<'\\n';\n    double mass=0;int keep=0;for(double v:p){mass+=v;++keep;if(mass>=top_p)break;}\n    std::cout<<\"top-p count \"<<keep<<'\\n';for(int i=0;i<keep;++i)std::cout<<\"retained probability \"<<p[i]/mass<<'\\n';\n    const long long layers=2,batch=1,tokens=16,heads=4,dim=8,bytes=2;\n    std::cout<<\"KV bytes \"<<2*layers*batch*tokens*heads*dim*bytes<<'\\n';return 0;\n}\n",
        "standard": "c++17",
        "note": "Explained numerical trace of the supplied source. It does not follow your edits; compile those in the workbench.",
        "output": "Pending native verification",
        "steps": [
          {
            "label": "Softmax",
            "detail": "Logits [2,1,0] at T=1 give probabilities [0.665241,0.244728,0.090031]."
          },
          {
            "label": "Nucleus",
            "detail": "Top-p 0.8 keeps the first two; cumulative mass 0.909969."
          },
          {
            "label": "Renormalize",
            "detail": "Retained probabilities become [0.731059,0.268941]."
          },
          {
            "label": "Cache",
            "detail": "2×2×1×16×4×8×2 = 4,096 bytes in the declared toy cache."
          }
        ],
        "frames": [
          {
            "expression": "Softmax",
            "objects": [
              {
                "name": "State",
                "detail": "Logits [2,1,0] at T=1 give probabilities [0.665241,0.244728,0.090031]."
              }
            ]
          },
          {
            "expression": "Nucleus",
            "objects": [
              {
                "name": "State",
                "detail": "Top-p 0.8 keeps the first two; cumulative mass 0.909969."
              }
            ]
          },
          {
            "expression": "Renormalize",
            "objects": [
              {
                "name": "State",
                "detail": "Retained probabilities become [0.731059,0.268941]."
              }
            ]
          },
          {
            "expression": "Cache",
            "objects": [
              {
                "name": "State",
                "detail": "2×2×1×16×4×8×2 = 4,096 bytes in the declared toy cache."
              }
            ]
          }
        ]
      }
    ]
  }
]);
