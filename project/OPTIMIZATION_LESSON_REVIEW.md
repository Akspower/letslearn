# Optimization and loss block review

Twenty-two lessons are integrated. Added three lessons: optimizer state, regression losses and learning-rate schedules. Expanded activation explorer and C++ example from four to nine functions. Added 15 revision cards and three quizzes: totals 100 cards and 22 quizzes.

Verification: 35 numerical/curriculum tests pass. Six native C++17/20 runs for the three new examples; seven edited optimizer programs compared against the JS model over 35 updates / 210 values. Six shipped compiler-worker checks pass. Updated activation example passes native C++17/20 and the four-example training compiler suite. No native ML framework is installed or claimed as executed.

Browser: AdamW first update 3.82 versus coupled Adam 3.9 at learning rate .1 and decay .2; regression residual 3/delta 2 gives Huber 4 and SmoothL1 2; schedule warmup and final rate inspected. Five routes (three new labs, expanded activation lab and progress page) fit 360 and 768 pixel frames without document overflow.

A schedule test initially used an exact floating-point upper bound; corrected to a 1e-12 tolerance at the peak. No algorithm change was needed. Full topic groups AI-11/12/13/14 remain partial. Baseline remains 56/968 = 5.8%; no subject is complete. Native GPU and final offline acceptance remain open.
