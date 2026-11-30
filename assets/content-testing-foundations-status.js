window.STUDIO_TESTING_REVIEW = [
  {
    "id": "VFY-01",
    "title": "Requirements, acceptance criteria, traceability",
    "scope": "Requirements, acceptance criteria, traceability, verification versus validation, independent V&V, assumptions and test oracles",
    "lessons": [
      "vfy-requirements-and-oracles"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Requirement/acceptance/oracle and V&V/independence taught; actual native four-camera contract maps units, inclusive limits, failure precedence and input/output to source. Physical camera timing and approved safety budgets remain unverified.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "NASA IV&V",
        "https://www.nasa.gov/ivv/"
      ],
      [
        "GoogleTest primer",
        "https://google.github.io/googletest/primer.html"
      ],
      [
        "VectorCAST overview",
        "https://www.vector.com/en/product/vectorcast/"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-02",
    "title": "Unit/component/integration/system/end-to-end",
    "scope": "Unit/component/integration/system/end-to-end; host versus target; mocks/stubs/fakes; deterministic fixtures",
    "lessons": [
      "vfy-levels-and-test-doubles"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Unit through end-to-end and host/target boundaries, doubles and fixtures taught. Actual fake dark/missing/bright and padded mean35 tests plus real installed GStreamer synthetic black/white appsink adapter and EOS checks. No physical camera or neural inference claim.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "GStreamer appsink",
        "https://gstreamer.freedesktop.org/documentation/app/appsink.html"
      ],
      [
        "GoogleTest primer",
        "https://google.github.io/googletest/primer.html"
      ],
      [
        "gMock cookbook",
        "https://google.github.io/googletest/gmock_cook_book.html"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-03",
    "title": "Equivalence partitions, boundaries, negative cases",
    "scope": "Equivalence partitions, boundaries, negative cases, state transitions, decision tables, combinatorial and property/metamorphic tests",
    "lessons": [
      "vfy-test-design"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Partitions/boundaries/negative cases, states, decision tables, pairwise limits and metamorphic properties taught; actual count/ID/clock/time failures, equality cases, fake recovery and500 seeded oracle/permutation/translation cases.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "NASA IV&V",
        "https://www.nasa.gov/ivv/"
      ],
      [
        "GoogleTest primer",
        "https://google.github.io/googletest/primer.html"
      ],
      [
        "VectorCAST overview",
        "https://www.vector.com/en/product/vectorcast/"
      ],
      [
        "Hypothesis concepts",
        "https://hypothesis.readthedocs.io/en/latest/explanation/domain.html"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-04",
    "title": "Static analysis, compiler warnings, coding rules",
    "scope": "Static analysis, compiler warnings, coding rules, runtime sanitizers, leak/race/use-after-free/overflow diagnostics",
    "lessons": [
      "vfy-static-and-runtime-tools"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Warnings/coding rules/static tools/runtime diagnostic triage taught. Actual GCC warning rejection and C analyzer UAF, ASan UAF, UBSan overflow and TSan CPU race observed. LSan runtime fails with ptrace warning; corrected address/undefined profile passes only with leak detection explicitly disabled. Cppcheck/clang-tidy workflows supplied, not executed.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "GCC instrumentation",
        "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html"
      ],
      [
        "Cppcheck manual",
        "https://cppcheck.sourceforge.io/manual.html"
      ],
      [
        "Clang AddressSanitizer",
        "https://clang.llvm.org/docs/AddressSanitizer.html"
      ],
      [
        "Clang ThreadSanitizer",
        "https://clang.llvm.org/docs/ThreadSanitizer.html"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-05",
    "title": "Statement/branch/condition/MC/DC, mutation testing, coverage exclusions and unreachable code",
    "scope": "Statement/branch/condition/MC/DC, mutation testing, coverage exclusions and unreachable code",
    "lessons": [
      "vfy-coverage-and-mutation"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Coverage types, MC/DC independent effects, exclusions/unreachable code and equivalent mutants taught. Actual gcov source report retains distinct line/branch-site/outcome/condition counts. One boundary mutant survives weak tests and is killed by equality assertion. No full project coverage or mutation score claim.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "GCC gcov invocation",
        "https://gcc.gnu.org/onlinedocs/gcc/Invoking-Gcov.html"
      ],
      [
        "GCC instrumentation",
        "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html"
      ],
      [
        "VectorCAST coverage",
        "https://www.vector.com/en/product/vectorcast/"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-06",
    "title": "Fuzzing, malformed inputs, protocol parser robustness",
    "scope": "Fuzzing, malformed inputs, protocol parser robustness, bounded resources and recovery",
    "lessons": [
      "vfy-fuzzing-and-recovery"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Bounded parser/corpus/fuzz/reducer/recovery taught. Actual UBSan seeded10,000 packet harness, all17 valid payload lengths with proper truncations/checksum failures, minimized legacy false accept and subsequent valid input. Not a coverage-guided fuzz campaign.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "LLVM libFuzzer",
        "https://llvm.org/docs/LibFuzzer.html"
      ],
      [
        "AFL++ documentation",
        "https://aflplus.plus/docs/"
      ],
      [
        "GCC UBSan instrumentation",
        "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-07",
    "title": "Math/operator testing: shapes/dtypes/strides, padding/borders, gradients",
    "scope": "Math/operator testing: shapes/dtypes/strides, padding/borders, gradients, tolerances, overflow/underflow/NaNs",
    "lessons": [
      "vfy-operator-numerics"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Operator shapes/dtypes/strides/borders, pool values, tolerance, floating overflow/underflow/NaN and nondifferentiability taught. Actual CPU PyTorch hand convolution/pool, layout, dtype, finite and smooth gradcheck cases; no GPU parity claim.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "PyTorch gradcheck mechanics",
        "https://docs.pytorch.org/docs/2.15/notes/gradcheck.html"
      ],
      [
        "PyTorch reproducibility",
        "https://docs.pytorch.org/docs/2.15/notes/randomness.html"
      ],
      [
        "PyTorch optimizer semantics",
        "https://docs.pytorch.org/docs/2.15/generated/torch.optim.SGD.html"
      ],
      [
        "Checkpoint recipe",
        "https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-08",
    "title": "Activation/loss/optimizer tests: values/derivatives, update state, zero gradients",
    "scope": "Activation/loss/optimizer tests: values/derivatives, update state, zero gradients, accumulation, parameter freezing and resume",
    "lessons": [
      "vfy-loss-and-optimizer-state"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Activation/loss values and gradients, SGD/Adam update equations, zero/None, accumulation, freezing and resume taught. Actual CPU PyTorch comparisons against hand values and exact optimizer-state behavior.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "PyTorch gradcheck mechanics",
        "https://docs.pytorch.org/docs/2.15/notes/gradcheck.html"
      ],
      [
        "PyTorch reproducibility",
        "https://docs.pytorch.org/docs/2.15/notes/randomness.html"
      ],
      [
        "PyTorch optimizer semantics",
        "https://docs.pytorch.org/docs/2.15/generated/torch.optim.SGD.html"
      ],
      [
        "Checkpoint recipe",
        "https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  },
  {
    "id": "VFY-09",
    "title": "Network tests: one-batch overfit, label shuffle sanity check, gradient/activation inspection",
    "scope": "Network tests: one-batch overfit, label shuffle sanity check, gradient/activation inspection, train/eval and checkpoint round-trip",
    "lessons": [
      "vfy-training-sanity"
    ],
    "gates": [
      true,
      true,
      true,
      true
    ],
    "review": "Tiny overfit, label shuffle capacity caveat, activation/gradient inspection, train/eval and checkpoint replay taught. Actual affine task learns, detached control fails, shuffled affine task has a loss floor, modes behave as specified and serialized model/optimizer checkpoint reproduces the next update.",
    "change": "Nine Testing foundations delivered with portable/native/tool/framework evidence and explicit limits",
    "next": "Continue VFY-10–14, then15–19, then Networks NET-01–14. Hardware, unsupported diagnostics and broad browser/offline release checks remain separate.",
    "sources": [
      [
        "PyTorch gradcheck mechanics",
        "https://docs.pytorch.org/docs/2.15/notes/gradcheck.html"
      ],
      [
        "PyTorch reproducibility",
        "https://docs.pytorch.org/docs/2.15/notes/randomness.html"
      ],
      [
        "PyTorch optimizer semantics",
        "https://docs.pytorch.org/docs/2.15/generated/torch.optim.SGD.html"
      ],
      [
        "Checkpoint recipe",
        "https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html"
      ]
    ],
    "evidence": [
      "project/TESTING_VALIDATION_PLAN.md",
      "project/testing-foundations-fixtures.json",
      "project/testing-foundations-compiler-results.json",
      "project/testing-foundations/native-results.json",
      "project/testing-foundations/native-commands.json",
      "project/testing-foundations/ai-results.json",
      "project/testing-foundations/cmake-results.json",
      "project/testing-foundations/ctest.txt",
      "project/testing-foundations/gcov-summary.txt",
      "native/testing-foundations/README.md",
      "tests/testing-foundation-labs.test.cjs"
    ]
  }
];
