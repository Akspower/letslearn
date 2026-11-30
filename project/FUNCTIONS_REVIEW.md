# Functions and callbacks review

CPP-07 remains partial. Integrated lesson: function-choices.

C++17 and C++20 native and shipped compiler checks compare exact output for promotions, default arguments, value/reference capture, mutable state and move-only ownership. The illustrated trace describes only the original program, not arbitrary editor changes. Source: C++ working draft over.match and expr.prim.lambda.capture.

Remaining acceptance work: lookup/ADL, user-defined conversion ranking, callable lifetime exercises and UI review. No new completion gates awarded.

Native syntax-only checks also verify eight expected rejections across C++17/20: ambiguous call, deleted best candidate, return-type-only overload and move-only closure in std::function. Diagnostic wording is compiler-dependent. Browser diagnostic UI for these cases remains unverified.
