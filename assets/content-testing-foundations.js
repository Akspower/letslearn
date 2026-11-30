window.STUDIO_DATA.lessons.push(...[
  {
    "id": "vfy-requirements-and-oracles",
    "number": "1",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-01",
    "title": "Turn a requirement into evidence",
    "subtitle": "Verification, validation, traceability and independent review",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-01 vfy-requirements-and-oracles Turn a requirement into evidence Verification, validation, traceability and independent review",
    "file": "vfy_requirements_and_oracles.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool accept(const std::array<int,4>& t,int now,int skew_limit=5){\n for(int x:t)if(x<0||x>now||now-x>100)return false;\n auto mm=std::minmax_element(t.begin(),t.end());return *mm.second-*mm.first<=skew_limit;\n}\nint main(){\n const std::array<std::array<int,4>,3> inputs{{{{900,901,903,905}},{{900,901,903,906}},{{899,901,903,905}}}};\n const std::array<bool,3> expected{{true,false,false}};\n for(std::size_t i=0;i<inputs.size();++i)std::cout<<\"R-SYNC case\"<<i<<\" expected=\"<<expected[i]<<\" observed=\"<<accept(inputs[i],1000)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>A test is a question plus an oracle, not merely code that runs. Verification checks a specified contract; validation checks fitness for intended use. Record assumptions and limits beside the result.</p>",
    "understand": "<h3>Feel the distinction</h3><p>A tailor can follow every measurement on a drawing and still make a jacket unsuitable for winter. Checking the drawing is like verification; checking use in winter is like validation. The analogy stops at safety: an engineering claim needs traceable evidence, defined operating conditions and independent challenge, not someone saying it feels right. V&amp;V can include inspection, analysis, simulation and tests; it is not only execution.</p><h3>Write an observable camera requirement</h3><p>Replace “synchronize cameras quickly” with R-SYNC: accept exactly four unique camera IDs 0–3 only when all timestamps use clock domain 1, are nonnegative and no later than now, the oldest age is at most100ms, and newest minus oldest is at most5ms. Equality is accepted. These are educational limits, not an automotive safety specification. Timestamp origin, exposure timestamp meaning and clock alignment must be specified separately before applying the rule to hardware.</p><h3>Define the oracle before implementation</h3><p>At now1000ms, timestamps900,901,903,905 have oldest age100ms and skew5ms: accept. Changing905 to906 violates skew; changing900 to899 violates age. These hand calculations are independent of the function being tested. Copying the implementation into expected_output reproduces its bugs. A golden file also needs provenance: generating it from the same faulty program is not an independent oracle.</p><h3>Trace both directions</h3><p>Keep requirement ID, design decision, test ID, input, expected output, observed output, source/configuration identity and unresolved limits. R-SYNC → assess() → boundary test → pass is useful only if the exact input and build are recoverable. Walk backward from every test to its purpose, then forward from every requirement to evidence. A requirement with no test may have a justified analysis/inspection method; a test with no requirement may reveal an undocumented robustness need.</p><h3>Independence and responsibility</h3><p>Independent V&amp;V asks whether someone sufficiently separate from the implementation can challenge assumptions, requirements and evidence. Another test file written by the same author is not automatically independent V&amp;V. Technical, managerial and financial independence depend on the actual project arrangement. An independent reviewer should question whether same-clock timestamps are guaranteed, whether100ms is a safe budget and whether invalid input is rejected or degraded. A tool report cannot make those decisions.</p><h3>Validation scenario and honest boundary</h3><p>A target validation scenario might combine four real cameras, lighting transitions, motion, dropped frames and a defined user-visible alert objective. Record exposure timing, load, calibration, firmware and ground truth. The host model here verifies a bounded selection contract; it does not prove camera synchronization, DMS accuracy or a safe vehicle. Requirement changes must trigger impact analysis rather than silently editing expected values to restore green tests.</p>",
    "deep": "<h3>Feel the distinction</h3><p>A tailor can follow every measurement on a drawing and still make a jacket unsuitable for winter. Checking the drawing is like verification; checking use in winter is like validation. The analogy stops at safety: an engineering claim needs traceable evidence, defined operating conditions and independent challenge, not someone saying it feels right. V&amp;V can include inspection, analysis, simulation and tests; it is not only execution.</p><h3>Write an observable camera requirement</h3><p>Replace “synchronize cameras quickly” with R-SYNC: accept exactly four unique camera IDs 0–3 only when all timestamps use clock domain 1, are nonnegative and no later than now, the oldest age is at most100ms, and newest minus oldest is at most5ms. Equality is accepted. These are educational limits, not an automotive safety specification. Timestamp origin, exposure timestamp meaning and clock alignment must be specified separately before applying the rule to hardware.</p><h3>Define the oracle before implementation</h3><p>At now1000ms, timestamps900,901,903,905 have oldest age100ms and skew5ms: accept. Changing905 to906 violates skew; changing900 to899 violates age. These hand calculations are independent of the function being tested. Copying the implementation into expected_output reproduces its bugs. A golden file also needs provenance: generating it from the same faulty program is not an independent oracle.</p><h3>Trace both directions</h3><p>Keep requirement ID, design decision, test ID, input, expected output, observed output, source/configuration identity and unresolved limits. R-SYNC → assess() → boundary test → pass is useful only if the exact input and build are recoverable. Walk backward from every test to its purpose, then forward from every requirement to evidence. A requirement with no test may have a justified analysis/inspection method; a test with no requirement may reveal an undocumented robustness need.</p><h3>Independence and responsibility</h3><p>Independent V&amp;V asks whether someone sufficiently separate from the implementation can challenge assumptions, requirements and evidence. Another test file written by the same author is not automatically independent V&amp;V. Technical, managerial and financial independence depend on the actual project arrangement. An independent reviewer should question whether same-clock timestamps are guaranteed, whether100ms is a safe budget and whether invalid input is rejected or degraded. A tool report cannot make those decisions.</p><h3>Validation scenario and honest boundary</h3><p>A target validation scenario might combine four real cameras, lighting transitions, motion, dropped frames and a defined user-visible alert objective. Record exposure timing, load, calibration, firmware and ground truth. The host model here verifies a bounded selection contract; it does not prove camera synchronization, DMS accuracy or a safe vehicle. Requirement changes must trigger impact analysis rather than silently editing expected values to restore green tests.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>For now1000ms, compare [900,901,903,905], [900,901,903,906] and [899,901,903,905]. Then change the skew limit to6ms in the C++ and predict the affected result. Name one missing real-camera assumption.</p><details><summary>Worked answer</summary><p>The first accepts; the second fails skew6; the third fails age101 before skew. Raising only the skew limit accepts the second, but the third still fails age. Timestamp domain and exposure-time meaning remain unverified on a physical camera.</p></details><h3>Native companion: contracts.hpp</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>#pragma once\n#include &lt;algorithm&gt;\n#include &lt;cstdint&gt;\n#include &lt;optional&gt;\n#include &lt;vector&gt;\nnamespace fieldwork {\nstruct Stamp { int camera; std::int64_t ms; int clock; };\nenum class Decision { accept, count, identity, clock, future, age, skew };\n// Bounded nonnegative millisecond timestamps. Limits are educational requirements.\ninline Decision assess(const std::vector&lt;Stamp&gt;&amp; frames, std::int64_t now) {\n  if (frames.size()!=4) return Decision::count;\n  bool seen[4]{};\n  for(const auto&amp; f:frames) {\n    if(f.camera&lt;0||f.camera&gt;3||seen[f.camera]) return Decision::identity;\n    seen[f.camera]=true;\n  }\n  for(const auto&amp; f:frames) if(f.clock!=1) return Decision::clock;\n  for(const auto&amp; f:frames) if(now&lt;0||f.ms&lt;0||f.ms&gt;now) return Decision::future;\n  for(const auto&amp; f:frames) if(now-f.ms&gt;100) return Decision::age;\n  auto mm=std::minmax_element(frames.begin(),frames.end(),[](auto a,auto b){return a.ms&lt;b.ms;});\n  return mm.second-&gt;ms-mm.first-&gt;ms&gt;5?Decision::skew:Decision::accept;\n}\nstruct Image { std::size_t width,height,stride; std::vector&lt;std::uint8_t&gt; bytes; };\n// GRAY8, positive row stride, owned bytes. nullopt means invalid input, not black.\ninline std::optional&lt;double&gt; mean(const Image&amp; f) {\n  if(!f.width||!f.height||f.stride&lt;f.width||f.stride&gt;f.bytes.size()/f.height) return {};\n  double sum=0;\n  for(std::size_t y=0;y&lt;f.height;++y) for(std::size_t x=0;x&lt;f.width;++x) sum+=f.bytes[y*f.stride+x];\n  return sum/static_cast&lt;double&gt;(f.width)/static_cast&lt;double&gt;(f.height);\n}\nstruct Source { virtual ~Source()=default; virtual std::optional&lt;Image&gt; next()=0; };\nstruct FakeSource:Source {\n  std::vector&lt;std::optional&lt;Image&gt;&gt; script; std::size_t cursor=0;\n  explicit FakeSource(std::vector&lt;std::optional&lt;Image&gt;&gt; s):script(std::move(s)){}\n  std::optional&lt;Image&gt; next() override { return cursor&lt;script.size()?script[cursor++]:std::nullopt; }\n};\ninline std::optional&lt;bool&gt; bright(Source&amp; source) {\n  const auto frame=source.next(); if(!frame) return {};\n  const auto value=mean(*frame); if(!value) return {};\n  return *value&gt;=128.0;\n}\n}\n</code></pre></details>",
    "prerequisites": [],
    "cards": [
      [
        "Can all tests pass while validation fails?",
        "Yes: tests can faithfully verify the wrong requirement or an incomplete operational envelope."
      ],
      [
        "What makes an oracle independent?",
        "Its expected result comes from a separate mathematical derivation, reviewed specification or independently validated reference—not the implementation being checked."
      ],
      [
        "What belongs beside a pass?",
        "Input, expected/observed values, environment/source identity, method and unresolved limits."
      ],
      [
        "For now1000ms, compare [900,901,903,905], [900,901,903,906] and [899,901,903,905]. Then change the skew limit to6ms in the C++ and predict the affected result. Name one missing real-camera assumption.",
        "The first accepts; the second fails skew6; the third fails age101 before skew. Raising only the skew limit accepts the second, but the third still fails age. Timestamp domain and exposure-time meaning remain unverified on a physical camera."
      ]
    ],
    "quiz": {
      "q": "Which evidence verifies the stated sync boundary?",
      "options": [
        "Exact timestamps with an independently calculated accept/reject result",
        "A screenshot saying all tests passed",
        "A high frame rate with unspecified clocks"
      ],
      "answer": 0,
      "why": "Only the first connects inputs, a contract and an independent oracle."
    },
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
    "scenarios": [
      {
        "id": "vfy-requirements-and-oracles-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_requirements_and_oracles.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool accept(const std::array<int,4>& t,int now,int skew_limit=5){\n for(int x:t)if(x<0||x>now||now-x>100)return false;\n auto mm=std::minmax_element(t.begin(),t.end());return *mm.second-*mm.first<=skew_limit;\n}\nint main(){\n const std::array<std::array<int,4>,3> inputs{{{{900,901,903,905}},{{900,901,903,906}},{{899,901,903,905}}}};\n const std::array<bool,3> expected{{true,false,false}};\n for(std::size_t i=0;i<inputs.size();++i)std::cout<<\"R-SYNC case\"<<i<<\" expected=\"<<expected[i]<<\" observed=\"<<accept(inputs[i],1000)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "R-SYNC case0 expected=1 observed=1\nR-SYNC case1 expected=0 observed=0\nR-SYNC case2 expected=0 observed=0\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A test is a question plus an oracle, not merely code that runs. Verification checks a specified contract; validation checks fitness for intended use. Record assumptions and limits beside the result."
          },
          {
            "label": "Change",
            "detail": "For now1000ms, compare [900,901,903,905], [900,901,903,906] and [899,901,903,905]. Then change the skew limit to6ms in the C++ and predict the affected result. Name one missing real-camera assumption."
          },
          {
            "label": "Reason",
            "detail": "The first accepts; the second fails skew6; the third fails age101 before skew. Raising only the skew limit accepts the second, but the third still fails age. Timestamp domain and exposure-time meaning remain unverified on a physical camera."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A test is a question plus an oracle, not merely code that runs. Verification checks a specified contract; validation checks fitness for intended use. Record assumptions and limits beside the result."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For now1000ms, compare [900,901,903,905], [900,901,903,906] and [899,901,903,905]. Then change the skew limit to6ms in the C++ and predict the affected result. Name one missing real-camera assumption."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The first accepts; the second fails skew6; the third fails age101 before skew. Raising only the skew limit accepts the second, but the third still fails age. Timestamp domain and exposure-time meaning remain unverified on a physical camera."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-levels-and-test-doubles",
    "number": "2",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-02",
    "title": "Choose the right test boundary",
    "subtitle": "Unit to target, fake cameras and real adapters",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-02 vfy-levels-and-test-doubles Choose the right test boundary Unit to target, fake cameras and real adapters",
    "file": "vfy_levels_and_test_doubles.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<double> mean(const std::vector<int>& b,int width,int height,int stride){\n if(width<=0||height<=0||stride<width||static_cast<std::size_t>(stride)>b.size()/static_cast<std::size_t>(height))return {};\n double sum=0;for(int y=0;y<height;++y)for(int x=0;x<width;++x)sum+=b[static_cast<std::size_t>(y*stride+x)];\n return sum/width/height;\n}\nint main(){auto a=mean({10,20,30,255,40,50,60,255},3,2,4);auto b=mean({10,20},3,2,4);\n std::cout<<\"padded mean=\"<<*a<<\"\\ntruncated valid=\"<<b.has_value()<<'\\n';\n std::vector<std::optional<int>> fake{0,std::nullopt,255};\n for(auto x:fake)std::cout<<(x?(*x>=128?\"bright\":\"dark\"):\"missing\")<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Use small deterministic tests to locate defects, then test real boundaries. Stub supplies answers; fake implements a simplified working behavior; mock checks specified interactions. Host execution does not establish target behavior.</p>",
    "understand": "<h3>The assembly analogy</h3><p>Checking one gear differs from checking a gearbox or driving the car. A unit test might check mean_gray(); a component test checks frame acquisition plus model invocation with controlled dependencies; integration tests exercise real adapters between components. System tests cover a deployed system against its requirements; end-to-end tests follow a user-relevant path through the integrated chain. These labels describe chosen boundaries, not a universal number of classes or processes.</p><h3>Make dependencies replaceable</h3><p>Define a narrow Source::next() interface returning an owned GRAY8 image or no frame. The image contract includes width, height, row stride and bytes. A fake returns black, missing, then white frames deterministically. The consumer must preserve three outcomes: dark, bright and invalid/missing. Mapping a missing sample to a black image hides capture failure. A production interface would normally distinguish timeout, EOS and device error more precisely than this teaching optional.</p><h3>Dummy, stub, fake, spy and mock</h3><p>A dummy fills an unused argument. A stub returns predetermined values. A fake supplies a lightweight working implementation such as a scripted frame source or in-memory queue. A spy records what happened. A mock verifies required calls, arguments or ordering. Use an interaction expectation only when the interaction is part of the contract: demanding a particular private helper order makes tests brittle without increasing confidence in the output.</p><h3>Fixtures and independent expected values</h3><p>For width3,height2,stride4, rows [10,20,30,255] and [40,50,60,255] have mean35, not90. The255 bytes are padding. This tiny hand oracle detects width-versus-stride bugs. Reset fake cursors, clocks, buffers and random seeds for each test. Use a fake clock rather than sleeping100ms. A deterministic fixture fixes inputs and setup; it does not promise identical results across every compiler, GPU or framework release.</p><h3>Use the actual available implementation</h3><p>The native companion runs installed GStreamer videotestsrc with black and white GRAY8 frames through appsink, maps using GstVideoFrame stride, copies valid pixels into an owned image, then calls the same brightness component. It checks actual black/white classification and EOS. This is a real software integration path; the synthetic source is not a physical camera, the threshold model is not a neural network, and copying into an owned vector is not zero-copy.</p><h3>Host versus target and tools</h3><p>Host tests give quick logic feedback. Target tests additionally exercise ABI, endianness, alignment, device allocation, timing and drivers. Use GoogleTest or Catch2 for structured assertions/fixtures, gMock when interaction contracts matter, and CTest to orchestrate executables. VectorCAST is a separate licensed embedded testing workflow with configured compiler/environment/harness/coverage and reviewed requirements. None of these tools automatically supplies the correct oracle or makes a host test a board test.</p>",
    "deep": "<h3>The assembly analogy</h3><p>Checking one gear differs from checking a gearbox or driving the car. A unit test might check mean_gray(); a component test checks frame acquisition plus model invocation with controlled dependencies; integration tests exercise real adapters between components. System tests cover a deployed system against its requirements; end-to-end tests follow a user-relevant path through the integrated chain. These labels describe chosen boundaries, not a universal number of classes or processes.</p><h3>Make dependencies replaceable</h3><p>Define a narrow Source::next() interface returning an owned GRAY8 image or no frame. The image contract includes width, height, row stride and bytes. A fake returns black, missing, then white frames deterministically. The consumer must preserve three outcomes: dark, bright and invalid/missing. Mapping a missing sample to a black image hides capture failure. A production interface would normally distinguish timeout, EOS and device error more precisely than this teaching optional.</p><h3>Dummy, stub, fake, spy and mock</h3><p>A dummy fills an unused argument. A stub returns predetermined values. A fake supplies a lightweight working implementation such as a scripted frame source or in-memory queue. A spy records what happened. A mock verifies required calls, arguments or ordering. Use an interaction expectation only when the interaction is part of the contract: demanding a particular private helper order makes tests brittle without increasing confidence in the output.</p><h3>Fixtures and independent expected values</h3><p>For width3,height2,stride4, rows [10,20,30,255] and [40,50,60,255] have mean35, not90. The255 bytes are padding. This tiny hand oracle detects width-versus-stride bugs. Reset fake cursors, clocks, buffers and random seeds for each test. Use a fake clock rather than sleeping100ms. A deterministic fixture fixes inputs and setup; it does not promise identical results across every compiler, GPU or framework release.</p><h3>Use the actual available implementation</h3><p>The native companion runs installed GStreamer videotestsrc with black and white GRAY8 frames through appsink, maps using GstVideoFrame stride, copies valid pixels into an owned image, then calls the same brightness component. It checks actual black/white classification and EOS. This is a real software integration path; the synthetic source is not a physical camera, the threshold model is not a neural network, and copying into an owned vector is not zero-copy.</p><h3>Host versus target and tools</h3><p>Host tests give quick logic feedback. Target tests additionally exercise ABI, endianness, alignment, device allocation, timing and drivers. Use GoogleTest or Catch2 for structured assertions/fixtures, gMock when interaction contracts matter, and CTest to orchestrate executables. VectorCAST is a separate licensed embedded testing workflow with configured compiler/environment/harness/coverage and reviewed requirements. None of these tools automatically supplies the correct oracle or makes a host test a board test.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>Change padding bytes from255 to0 while preserving the six pixels. Predict the mean. Then replace a missing fake frame with a black frame and explain why the returned state changes.</p><details><summary>Worked answer</summary><p>Mean stays35 because only width pixels per row count. Missing produces no classification; an actual black frame produces a valid dark classification. The distinction is part of the component contract, not merely a visual difference.</p></details><h3>Native companion: contract_tests.cpp</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>#include &quot;contracts.hpp&quot;\n#include &lt;iostream&gt;\n#include &lt;random&gt;\n#include &lt;stdexcept&gt;\nusing namespace fieldwork;\nint checks=0;\nvoid check(bool ok,const char* name){if(!ok)throw std::runtime_error(name);++checks;std::cout&lt;&lt;&quot;PASS &quot;&lt;&lt;name&lt;&lt;&#x27;\\n&#x27;;}\nint main(){\n  const std::vector&lt;Stamp&gt; base{{0,900,1},{1,901,1},{2,903,1},{3,905,1}};\n  check(assess(base,1000)==Decision::accept,&quot;R-SYNC exact age100 skew5 accepted&quot;);\n  auto f=base; f[0].ms=899; check(assess(f,1000)==Decision::age,&quot;R-AGE age101 rejected&quot;);\n  f=base; for(auto&amp; x:f)++x.ms; check(assess(f,1000)==Decision::accept,&quot;R-AGE age99 accepted&quot;);\n  f=base; f[3].ms=906; check(assess(f,1000)==Decision::skew,&quot;R-SYNC skew6 rejected&quot;);\n  f=base; f[3].ms=904; check(assess(f,1000)==Decision::accept,&quot;R-SYNC skew4 accepted&quot;);\n  f=base; f.pop_back();check(assess(f,1000)==Decision::count,&quot;R-ID missing camera&quot;);\n  f=base; f.push_back(f[0]);check(assess(f,1000)==Decision::count,&quot;R-ID extra camera&quot;);\n  f=base;f[3].camera=0;check(assess(f,1000)==Decision::identity,&quot;R-ID duplicate&quot;);\n  f=base;f[3].camera=-1;check(assess(f,1000)==Decision::identity,&quot;R-ID negative&quot;);\n  f=base;f[3].camera=4;check(assess(f,1000)==Decision::identity,&quot;R-ID out of range&quot;);\n  f=base;f[3].clock=2;check(assess(f,1000)==Decision::clock,&quot;R-CLOCK mixed domain&quot;);\n  f=base;f[3].ms=1001;check(assess(f,1000)==Decision::future,&quot;R-TIME future timestamp&quot;);\n  f=base;f[0].ms=-1;check(assess(f,1000)==Decision::future,&quot;R-TIME negative timestamp&quot;);\n  check(assess(base,-1)==Decision::future,&quot;R-TIME negative now&quot;);\n  f=base;f[3].clock=2;f[0].ms=899;check(assess(f,1000)==Decision::clock,&quot;precedence clock before age&quot;);\n  // Independent Boolean oracle; fixed seed is logged, no expectation copied from assess.\n  std::mt19937 rng(9075);bool oracle=true,permutation=true,shift=true;\n  for(int i=0;i&lt;500;++i){ f=base;std::int64_t lo=1000,hi=0;bool fresh=true;\n    for(auto&amp; x:f){x.ms=880+static_cast&lt;int&gt;(rng()%121);lo=std::min(lo,x.ms);hi=std::max(hi,x.ms);fresh=fresh&amp;&amp;x.ms&gt;=900;}\n    const bool expected=fresh&amp;&amp;hi&lt;=1000&amp;&amp;hi-lo&lt;=5;\n    const auto got=assess(f,1000);oracle=oracle&amp;&amp;((got==Decision::accept)==expected);\n    std::shuffle(f.begin(),f.end(),rng);permutation=permutation&amp;&amp;(assess(f,1000)==got);\n    for(auto&amp; x:f){x.ms+=7000;}shift=shift&amp;&amp;(assess(f,8000)==got);\n  }\n  check(oracle,&quot;500 seeded oracle cases seed9075&quot;);check(permutation,&quot;500 permutation cases&quot;);check(shift,&quot;500 common-clock translation cases&quot;);\n  Image padded{3,2,4,{10,20,30,255,40,50,60,255}};\n  check(mean(padded)==35.0,&quot;R-PIX padding excluded hand oracle35&quot;);\n  check(!mean({0,2,1,{0,0}}),&quot;R-PIX zero width rejected&quot;);\n  check(!mean({3,2,2,{0,0,0,0}}),&quot;R-PIX short stride rejected&quot;);\n  check(!mean({3,2,4,{0,0,0}}),&quot;R-PIX truncated storage rejected&quot;);\n  FakeSource fake({Image{2,1,2,{0,0}},std::nullopt,Image{2,1,2,{255,255}}});\n  check(bright(fake)==false,&quot;component dark fake&quot;);check(!bright(fake),&quot;component missing is not dark&quot;);\n  check(bright(fake)==true,&quot;component recover white fake&quot;);check(!bright(fake),&quot;component exhausted fake&quot;);\n  FakeSource equal({Image{1,1,1,{128}}});check(bright(equal)==true,&quot;R-MODEL inclusive128 boundary&quot;);\n  std::cout&lt;&lt;&quot;SUMMARY &quot;&lt;&lt;checks&lt;&lt;&quot; checks; no physical camera or neural model\\n&quot;;\n}\n</code></pre></details>",
    "prerequisites": [
      "vfy-requirements-and-oracles"
    ],
    "cards": [
      [
        "Why can a fake pass while the real camera adapter fails?",
        "The fake can omit real stride, ownership, error and timing behavior. Test those adapter contracts with the available real implementation and later on target."
      ],
      [
        "Should every collaborator be mocked?",
        "No. Replace expensive/nondeterministic boundaries, preserve meaningful real integration paths, and assert observable requirements."
      ],
      [
        "Change padding bytes from255 to0 while preserving the six pixels. Predict the mean. Then replace a missing fake frame with a black frame and explain why the returned state changes.",
        "Mean stays35 because only width pixels per row count. Missing produces no classification; an actual black frame produces a valid dark classification. The distinction is part of the component contract, not merely a visual difference."
      ]
    ],
    "quiz": {
      "q": "Which test exercises a real adapter boundary here?",
      "options": [
        "Reading the interface declaration",
        "GStreamer synthetic source through actual appsink into the component",
        "Only setting a fake return value"
      ],
      "answer": 1,
      "why": "Actual software API integration is meaningful evidence while remaining separate from physical-camera validation."
    },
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
    "scenarios": [
      {
        "id": "vfy-levels-and-test-doubles-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_levels_and_test_doubles.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<double> mean(const std::vector<int>& b,int width,int height,int stride){\n if(width<=0||height<=0||stride<width||static_cast<std::size_t>(stride)>b.size()/static_cast<std::size_t>(height))return {};\n double sum=0;for(int y=0;y<height;++y)for(int x=0;x<width;++x)sum+=b[static_cast<std::size_t>(y*stride+x)];\n return sum/width/height;\n}\nint main(){auto a=mean({10,20,30,255,40,50,60,255},3,2,4);auto b=mean({10,20},3,2,4);\n std::cout<<\"padded mean=\"<<*a<<\"\\ntruncated valid=\"<<b.has_value()<<'\\n';\n std::vector<std::optional<int>> fake{0,std::nullopt,255};\n for(auto x:fake)std::cout<<(x?(*x>=128?\"bright\":\"dark\"):\"missing\")<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "padded mean=35\ntruncated valid=0\ndark\nmissing\nbright\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Use small deterministic tests to locate defects, then test real boundaries. Stub supplies answers; fake implements a simplified working behavior; mock checks specified interactions. Host execution does not establish target behavior."
          },
          {
            "label": "Change",
            "detail": "Change padding bytes from255 to0 while preserving the six pixels. Predict the mean. Then replace a missing fake frame with a black frame and explain why the returned state changes."
          },
          {
            "label": "Reason",
            "detail": "Mean stays35 because only width pixels per row count. Missing produces no classification; an actual black frame produces a valid dark classification. The distinction is part of the component contract, not merely a visual difference."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Use small deterministic tests to locate defects, then test real boundaries. Stub supplies answers; fake implements a simplified working behavior; mock checks specified interactions. Host execution does not establish target behavior."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Change padding bytes from255 to0 while preserving the six pixels. Predict the mean. Then replace a missing fake frame with a black frame and explain why the returned state changes."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Mean stays35 because only width pixels per row count. Missing produces no classification; an actual black frame produces a valid dark classification. The distinction is part of the component contract, not merely a visual difference."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-test-design",
    "number": "3",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-03",
    "title": "Design cases that expose defects",
    "subtitle": "Partitions, boundaries, decisions, states and properties",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-03 vfy-test-design Design cases that expose defects Partitions, boundaries, decisions, states and properties",
    "file": "vfy_test_design.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool valid(int age,int skew){return age>=0&&age<=100&&skew>=0&&skew<=5;}\nint main(){for(int a:{99,100,101})for(int s:{4,5,6})std::cout<<\"age=\"<<a<<\" skew=\"<<s<<\" accept=\"<<valid(a,s)<<'\\n';\n std::array<int,4> t{{900,901,903,905}};int permutations=0;\n do{auto mm=std::minmax_element(t.begin(),t.end());if(valid(1000-*mm.first,*mm.second-*mm.first))++permutations;}while(std::next_permutation(t.begin(),t.end()));\n std::cout<<\"accepted permutations=\"<<permutations<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose cases by defect class. Partitions reduce redundant examples; boundary cases expose comparison errors; state and decision tests expose interactions; properties and metamorphic relations challenge many inputs without pretending to be exhaustive.</p>",
    "understand": "<h3>Partition before multiplying cases</h3><p>For a100ms inclusive age requirement, useful classes are negative/future-invalid, valid0..100, and stale&gt;100. Start at representative values, then test99,100,101 around the upper boundary. For four cameras also test missing, extra, duplicate and out-of-range IDs. Random normal inputs rarely hit equality and malformed cases. An equivalence partition is a hypothesis that inputs exercise similar behavior, not a guarantee that one input proves the whole class.</p><h3>Decision tables and masking</h3><p>A group accepts only if identity, clock, time, age and skew contracts all hold. List each condition, vary one failure at a time to isolate it, then add interacting failures to verify documented precedence. A bad clock and stale timestamp should report clock first in our native policy. If age is already invalid, changing skew may leave the same rejection; that does not prove the skew check works. Cause isolation and realistic multi-fault cases have different purposes.</p><h3>State transitions</h3><p>A stream can be stopped, acquiring, degraded or recovering. Test start→valid, valid→missing, missing→valid and stop while waiting; specify whether repeated missing frames keep degradation active and whether a stale frame can restore health. Use event sequences and a fake clock, not arbitrary sleeps. A result that is correct in isolation may be wrong after reconnect because old sequence numbers, queued buffers or calibration state survived.</p><h3>Pairwise and higher interactions</h3><p>If format, resolution, source and backend each have several choices, all combinations grow quickly. Pairwise selection covers every pair of factor values and is useful for interaction sampling. It does not prove three-way or higher interactions, nor replace mandatory hazardous combinations. Keep explicit constraints: a backend may not support a format. Document excluded combinations and the technical reason instead of counting impossible cases as passed.</p><h3>Properties and metamorphic relations</h3><p>Permutation of four camera records should not change acceptance when IDs and timestamps stay attached. Adding7000ms to every timestamp and to now should preserve ages and skew, provided no overflow or clock-domain change occurs. Delaying now alone can only keep or worsen freshness for nonfuture frames. These relations are stronger than a few hand examples but can share blind spots: a function that rejects everything satisfies some invariants. Combine them with independent positive and negative oracles.</p><h3>Turn a failure into a regression</h3><p>Retain seed, smallest failing input, expected result, source version and the defect class. The native suite uses seed9075 for500 small cases against an independently written Boolean oracle plus permutation and clock-translation checks. Those are bounded sampled observations, not all timestamp histories. The visual lets you change age and skew, while editable C++ is a separate executable model. Minimize and explain a counterexample before merely adding more random cases.</p>",
    "deep": "<h3>Partition before multiplying cases</h3><p>For a100ms inclusive age requirement, useful classes are negative/future-invalid, valid0..100, and stale&gt;100. Start at representative values, then test99,100,101 around the upper boundary. For four cameras also test missing, extra, duplicate and out-of-range IDs. Random normal inputs rarely hit equality and malformed cases. An equivalence partition is a hypothesis that inputs exercise similar behavior, not a guarantee that one input proves the whole class.</p><h3>Decision tables and masking</h3><p>A group accepts only if identity, clock, time, age and skew contracts all hold. List each condition, vary one failure at a time to isolate it, then add interacting failures to verify documented precedence. A bad clock and stale timestamp should report clock first in our native policy. If age is already invalid, changing skew may leave the same rejection; that does not prove the skew check works. Cause isolation and realistic multi-fault cases have different purposes.</p><h3>State transitions</h3><p>A stream can be stopped, acquiring, degraded or recovering. Test start→valid, valid→missing, missing→valid and stop while waiting; specify whether repeated missing frames keep degradation active and whether a stale frame can restore health. Use event sequences and a fake clock, not arbitrary sleeps. A result that is correct in isolation may be wrong after reconnect because old sequence numbers, queued buffers or calibration state survived.</p><h3>Pairwise and higher interactions</h3><p>If format, resolution, source and backend each have several choices, all combinations grow quickly. Pairwise selection covers every pair of factor values and is useful for interaction sampling. It does not prove three-way or higher interactions, nor replace mandatory hazardous combinations. Keep explicit constraints: a backend may not support a format. Document excluded combinations and the technical reason instead of counting impossible cases as passed.</p><h3>Properties and metamorphic relations</h3><p>Permutation of four camera records should not change acceptance when IDs and timestamps stay attached. Adding7000ms to every timestamp and to now should preserve ages and skew, provided no overflow or clock-domain change occurs. Delaying now alone can only keep or worsen freshness for nonfuture frames. These relations are stronger than a few hand examples but can share blind spots: a function that rejects everything satisfies some invariants. Combine them with independent positive and negative oracles.</p><h3>Turn a failure into a regression</h3><p>Retain seed, smallest failing input, expected result, source version and the defect class. The native suite uses seed9075 for500 small cases against an independently written Boolean oracle plus permutation and clock-translation checks. Those are bounded sampled observations, not all timestamp histories. The visual lets you change age and skew, while editable C++ is a separate executable model. Minimize and explain a counterexample before merely adding more random cases.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>An implementation uses age&lt;100 instead of age&lt;=100. Which of99,100,101 exposes it? Now test camera permutations and explain why these alone miss the defect.</p><details><summary>Worked answer</summary><p>Only100 changes accept to reject;99 and101 still behave correctly. Permutations preserve the wrong comparison, so the invariant can pass for every ordering while the boundary requirement fails.</p></details><h3>Native companion: contract_tests.cpp</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>#include &quot;contracts.hpp&quot;\n#include &lt;iostream&gt;\n#include &lt;random&gt;\n#include &lt;stdexcept&gt;\nusing namespace fieldwork;\nint checks=0;\nvoid check(bool ok,const char* name){if(!ok)throw std::runtime_error(name);++checks;std::cout&lt;&lt;&quot;PASS &quot;&lt;&lt;name&lt;&lt;&#x27;\\n&#x27;;}\nint main(){\n  const std::vector&lt;Stamp&gt; base{{0,900,1},{1,901,1},{2,903,1},{3,905,1}};\n  check(assess(base,1000)==Decision::accept,&quot;R-SYNC exact age100 skew5 accepted&quot;);\n  auto f=base; f[0].ms=899; check(assess(f,1000)==Decision::age,&quot;R-AGE age101 rejected&quot;);\n  f=base; for(auto&amp; x:f)++x.ms; check(assess(f,1000)==Decision::accept,&quot;R-AGE age99 accepted&quot;);\n  f=base; f[3].ms=906; check(assess(f,1000)==Decision::skew,&quot;R-SYNC skew6 rejected&quot;);\n  f=base; f[3].ms=904; check(assess(f,1000)==Decision::accept,&quot;R-SYNC skew4 accepted&quot;);\n  f=base; f.pop_back();check(assess(f,1000)==Decision::count,&quot;R-ID missing camera&quot;);\n  f=base; f.push_back(f[0]);check(assess(f,1000)==Decision::count,&quot;R-ID extra camera&quot;);\n  f=base;f[3].camera=0;check(assess(f,1000)==Decision::identity,&quot;R-ID duplicate&quot;);\n  f=base;f[3].camera=-1;check(assess(f,1000)==Decision::identity,&quot;R-ID negative&quot;);\n  f=base;f[3].camera=4;check(assess(f,1000)==Decision::identity,&quot;R-ID out of range&quot;);\n  f=base;f[3].clock=2;check(assess(f,1000)==Decision::clock,&quot;R-CLOCK mixed domain&quot;);\n  f=base;f[3].ms=1001;check(assess(f,1000)==Decision::future,&quot;R-TIME future timestamp&quot;);\n  f=base;f[0].ms=-1;check(assess(f,1000)==Decision::future,&quot;R-TIME negative timestamp&quot;);\n  check(assess(base,-1)==Decision::future,&quot;R-TIME negative now&quot;);\n  f=base;f[3].clock=2;f[0].ms=899;check(assess(f,1000)==Decision::clock,&quot;precedence clock before age&quot;);\n  // Independent Boolean oracle; fixed seed is logged, no expectation copied from assess.\n  std::mt19937 rng(9075);bool oracle=true,permutation=true,shift=true;\n  for(int i=0;i&lt;500;++i){ f=base;std::int64_t lo=1000,hi=0;bool fresh=true;\n    for(auto&amp; x:f){x.ms=880+static_cast&lt;int&gt;(rng()%121);lo=std::min(lo,x.ms);hi=std::max(hi,x.ms);fresh=fresh&amp;&amp;x.ms&gt;=900;}\n    const bool expected=fresh&amp;&amp;hi&lt;=1000&amp;&amp;hi-lo&lt;=5;\n    const auto got=assess(f,1000);oracle=oracle&amp;&amp;((got==Decision::accept)==expected);\n    std::shuffle(f.begin(),f.end(),rng);permutation=permutation&amp;&amp;(assess(f,1000)==got);\n    for(auto&amp; x:f){x.ms+=7000;}shift=shift&amp;&amp;(assess(f,8000)==got);\n  }\n  check(oracle,&quot;500 seeded oracle cases seed9075&quot;);check(permutation,&quot;500 permutation cases&quot;);check(shift,&quot;500 common-clock translation cases&quot;);\n  Image padded{3,2,4,{10,20,30,255,40,50,60,255}};\n  check(mean(padded)==35.0,&quot;R-PIX padding excluded hand oracle35&quot;);\n  check(!mean({0,2,1,{0,0}}),&quot;R-PIX zero width rejected&quot;);\n  check(!mean({3,2,2,{0,0,0,0}}),&quot;R-PIX short stride rejected&quot;);\n  check(!mean({3,2,4,{0,0,0}}),&quot;R-PIX truncated storage rejected&quot;);\n  FakeSource fake({Image{2,1,2,{0,0}},std::nullopt,Image{2,1,2,{255,255}}});\n  check(bright(fake)==false,&quot;component dark fake&quot;);check(!bright(fake),&quot;component missing is not dark&quot;);\n  check(bright(fake)==true,&quot;component recover white fake&quot;);check(!bright(fake),&quot;component exhausted fake&quot;);\n  FakeSource equal({Image{1,1,1,{128}}});check(bright(equal)==true,&quot;R-MODEL inclusive128 boundary&quot;);\n  std::cout&lt;&lt;&quot;SUMMARY &quot;&lt;&lt;checks&lt;&lt;&quot; checks; no physical camera or neural model\\n&quot;;\n}\n</code></pre></details>",
    "prerequisites": [
      "vfy-levels-and-test-doubles"
    ],
    "cards": [
      [
        "Are property tests independent oracles?",
        "Some are, but a weak invariant can admit a wrong implementation. Combine constructive expected cases, boundaries and multiple relations."
      ],
      [
        "Does pairwise mean all combinations?",
        "No: every pair is represented, not every triple or complete configuration."
      ],
      [
        "Why test recovery?",
        "State from a previous failure can corrupt the next otherwise-valid input."
      ],
      [
        "An implementation uses age<100 instead of age<=100. Which of99,100,101 exposes it? Now test camera permutations and explain why these alone miss the defect.",
        "Only100 changes accept to reject;99 and101 still behave correctly. Permutations preserve the wrong comparison, so the invariant can pass for every ordering while the boundary requirement fails."
      ]
    ],
    "quiz": {
      "q": "Which case detects an inclusive100ms boundary changed to exclusive?",
      "options": [
        "Only99ms",
        "Only101ms",
        "Exactly100ms"
      ],
      "answer": 2,
      "why": "The equality point is the distinguishing input; nearby values can pass both versions."
    },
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
    "scenarios": [
      {
        "id": "vfy-test-design-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_test_design.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool valid(int age,int skew){return age>=0&&age<=100&&skew>=0&&skew<=5;}\nint main(){for(int a:{99,100,101})for(int s:{4,5,6})std::cout<<\"age=\"<<a<<\" skew=\"<<s<<\" accept=\"<<valid(a,s)<<'\\n';\n std::array<int,4> t{{900,901,903,905}};int permutations=0;\n do{auto mm=std::minmax_element(t.begin(),t.end());if(valid(1000-*mm.first,*mm.second-*mm.first))++permutations;}while(std::next_permutation(t.begin(),t.end()));\n std::cout<<\"accepted permutations=\"<<permutations<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "age=99 skew=4 accept=1\nage=99 skew=5 accept=1\nage=99 skew=6 accept=0\nage=100 skew=4 accept=1\nage=100 skew=5 accept=1\nage=100 skew=6 accept=0\nage=101 skew=4 accept=0\nage=101 skew=5 accept=0\nage=101 skew=6 accept=0\naccepted permutations=24\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Choose cases by defect class. Partitions reduce redundant examples; boundary cases expose comparison errors; state and decision tests expose interactions; properties and metamorphic relations challenge many inputs without pretending to be exhaustive."
          },
          {
            "label": "Change",
            "detail": "An implementation uses age<100 instead of age<=100. Which of99,100,101 exposes it? Now test camera permutations and explain why these alone miss the defect."
          },
          {
            "label": "Reason",
            "detail": "Only100 changes accept to reject;99 and101 still behave correctly. Permutations preserve the wrong comparison, so the invariant can pass for every ordering while the boundary requirement fails."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Choose cases by defect class. Partitions reduce redundant examples; boundary cases expose comparison errors; state and decision tests expose interactions; properties and metamorphic relations challenge many inputs without pretending to be exhaustive."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "An implementation uses age<100 instead of age<=100. Which of99,100,101 exposes it? Now test camera permutations and explain why these alone miss the defect."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Only100 changes accept to reject;99 and101 still behave correctly. Permutations preserve the wrong comparison, so the invariant can pass for every ordering while the boundary requirement fails."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-static-and-runtime-tools",
    "number": "4",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-04",
    "title": "Read diagnostics without overclaiming",
    "subtitle": "Warnings, Cppcheck, sanitizers and triage",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-04 vfy-static-and-runtime-tools Read diagnostics without overclaiming Warnings, Cppcheck, sanitizers and triage",
    "file": "vfy_static_and_runtime_tools.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<int> checked_add(int a,int b){\n if((b>0&&a>std::numeric_limits<int>::max()-b)||(b<0&&a<std::numeric_limits<int>::min()-b))return {};\n return a+b;\n}\nint main(){const int top=std::numeric_limits<int>::max();auto bad=checked_add(top,1);auto good=checked_add(40,2);\n std::cout<<\"int overflow rejected=\"<<!bad<<\"\\nvalid=\"<<*good<<\"\\nwide=\"<<static_cast<long long>(top)+1<<'\\n';\n auto owner=std::make_unique<int>(7);std::cout<<\"owned value=\"<<*owner<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Static tools inspect code/configuration without running the tested path. Sanitizers instrument executed code. A report is evidence to investigate; no report is not a correctness proof. Build ASan/UBSan and TSan as separate profiles.</p>",
    "understand": "<h3>Two inspection lenses</h3><p>A building inspector studying drawings resembles static analysis; sensors watching people use the building resemble dynamic analysis. Static analysis can reason about paths not reached in a run, but its model may be incomplete. Dynamic tools see actual exercised behavior, but unexecuted paths remain invisible. Neither knows that a camera age limit should be100ms unless you encode the requirement in assertions or tests.</p><h3>Compiler warnings and coding rules</h3><p>Start with a clean baseline using -Wall -Wextra -Wconversion -Wshadow and a deliberate -Werror policy for your own code. Check the target compiler and include paths; host-only preprocessing can hide board code. Coding standards constrain risky practices but a rule deviation can be legitimate if reviewed and documented. A warning suppression needs a specific location, rationale, reviewer and recheck trigger; globally disabling a noisy category can conceal real defects.</p><h3>Cppcheck, clang-tidy and analyzer workflow</h3><p>Supply the real compile database with macros, standard and include paths. Cppcheck --project=build/compile_commands.json --enable=warning,style,performance,portability --error-exitcode=1 is a useful starting workflow; review its configuration coverage and exclusions. clang-tidy uses the same build context and explicitly chosen checks. The native companion actually invokes GCC -fanalyzer on a small C ownership defect; this is separate from claiming that Cppcheck or clang-tidy ran or that GCC proves C++ correctness.</p><h3>ASan, UBSan, leaks and races</h3><p>ASan can diagnose exercised memory-access errors such as use after free. UBSan instruments selected undefined behavior such as signed integer overflow. Leak detection depends on runtime/platform support and reachability rules. TSan addresses CPU data races; run it separately from ASan. A race report is not the same as a wrong final counter, and a correct counter on one run does not prove race freedom. These tools do not automatically instrument GPU kernels; target Compute Sanitizer is a different workflow.</p><h3>Read the first actionable failure</h3><p>Capture command, build flags, symbolized stack, allocation/free stack where available and source identity. Reduce the case; identify the lifetime or synchronization contract; fix ownership/ordering; rerun the reproducer and related valid cases. The supplied defects are isolated programs for use-after-free, overflow, leak and race. Their abnormal exit is expected only when the intended diagnostic is present. A runtime initialization failure or timeout must never be counted as a detected code defect.</p><h3>Limits and corrections</h3><p>The corrected companion uses unique ownership, wide arithmetic and an atomic counter. Atomics solve that counter race; they do not make an entire frame queue protocol correct. A clean instrumented run applies only to its inputs/environment. False positives require evidence: show the real precondition or ownership invariant, adjust the tool model if possible, and retain a narrowly scoped suppression if needed. False negatives remain possible even when every reported warning was fixed.</p>",
    "deep": "<h3>Two inspection lenses</h3><p>A building inspector studying drawings resembles static analysis; sensors watching people use the building resemble dynamic analysis. Static analysis can reason about paths not reached in a run, but its model may be incomplete. Dynamic tools see actual exercised behavior, but unexecuted paths remain invisible. Neither knows that a camera age limit should be100ms unless you encode the requirement in assertions or tests.</p><h3>Compiler warnings and coding rules</h3><p>Start with a clean baseline using -Wall -Wextra -Wconversion -Wshadow and a deliberate -Werror policy for your own code. Check the target compiler and include paths; host-only preprocessing can hide board code. Coding standards constrain risky practices but a rule deviation can be legitimate if reviewed and documented. A warning suppression needs a specific location, rationale, reviewer and recheck trigger; globally disabling a noisy category can conceal real defects.</p><h3>Cppcheck, clang-tidy and analyzer workflow</h3><p>Supply the real compile database with macros, standard and include paths. Cppcheck --project=build/compile_commands.json --enable=warning,style,performance,portability --error-exitcode=1 is a useful starting workflow; review its configuration coverage and exclusions. clang-tidy uses the same build context and explicitly chosen checks. The native companion actually invokes GCC -fanalyzer on a small C ownership defect; this is separate from claiming that Cppcheck or clang-tidy ran or that GCC proves C++ correctness.</p><h3>ASan, UBSan, leaks and races</h3><p>ASan can diagnose exercised memory-access errors such as use after free. UBSan instruments selected undefined behavior such as signed integer overflow. Leak detection depends on runtime/platform support and reachability rules. TSan addresses CPU data races; run it separately from ASan. A race report is not the same as a wrong final counter, and a correct counter on one run does not prove race freedom. These tools do not automatically instrument GPU kernels; target Compute Sanitizer is a different workflow.</p><h3>Read the first actionable failure</h3><p>Capture command, build flags, symbolized stack, allocation/free stack where available and source identity. Reduce the case; identify the lifetime or synchronization contract; fix ownership/ordering; rerun the reproducer and related valid cases. The supplied defects are isolated programs for use-after-free, overflow, leak and race. Their abnormal exit is expected only when the intended diagnostic is present. A runtime initialization failure or timeout must never be counted as a detected code defect.</p><h3>Limits and corrections</h3><p>The corrected companion uses unique ownership, wide arithmetic and an atomic counter. Atomics solve that counter race; they do not make an entire frame queue protocol correct. A clean instrumented run applies only to its inputs/environment. False positives require evidence: show the real precondition or ownership invariant, adjust the tool model if possible, and retain a narrowly scoped suppression if needed. False negatives remain possible even when every reported warning was fixed.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>The portable example adds1 to INT_MAX using wide arithmetic. Explain why casting after an overflowing int addition is too late. Then identify the correct first tool for a stale heap pointer versus a race between capture and render.</p><details><summary>Worked answer</summary><p>Convert an operand before addition so the operation itself is wide. Casting the already-computed int result cannot undo undefined behavior. ASan targets the exercised stale-pointer access; a separate TSan build investigates CPU races, with synchronization and lifetime review still required.</p></details><h3>Native companion: defects.cpp</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>// Deliberately defective specimens. Run only isolated diagnostic builds, never production.\n#include &lt;climits&gt;\n#include &lt;cstdlib&gt;\n#include &lt;thread&gt;\n#include &lt;atomic&gt;\n#include &lt;memory&gt;\n#include &lt;iostream&gt;\n#ifndef CASE\n#define CASE 0\n#endif\nint main(){\n#if CASE == 1\n int* p=new int(7);delete p;std::cout&lt;&lt;*p; // ASan: heap-use-after-free\n#elif CASE == 2\n volatile int a=INT_MAX;volatile int b=1;std::cout&lt;&lt;a+b; // UBSan: signed overflow\n#elif CASE == 3\n auto* p=new int[16];p[0]=7;std::cout&lt;&lt;p[0]; // LSan: allocation not released\n#elif CASE == 4\n int counter=0;std::thread a([&amp;]{for(int i=0;i&lt;10000;++i)++counter;});\n std::thread b([&amp;]{for(int i=0;i&lt;10000;++i)++counter;});a.join();b.join();std::cout&lt;&lt;counter; // TSan\n#else\n auto p=std::make_unique&lt;int&gt;(7);const long long a=INT_MAX;std::cout&lt;&lt;*p&lt;&lt;&#x27; &#x27;&lt;&lt;a+1&lt;&lt;&#x27; &#x27;;\n std::atomic&lt;int&gt; counter{0};std::thread x([&amp;]{for(int i=0;i&lt;10000;++i)counter.fetch_add(1);});\n std::thread y([&amp;]{for(int i=0;i&lt;10000;++i)counter.fetch_add(1);});x.join();y.join();std::cout&lt;&lt;counter&lt;&lt;&#x27;\\n&#x27;;\n#endif\n}\n</code></pre></details>",
    "prerequisites": [
      "vfy-test-design"
    ],
    "cards": [
      [
        "Does no sanitizer report mean no bug?",
        "No. The path may not run, the defect may lie outside the tool model, or instrumentation/runtime support may be incomplete."
      ],
      [
        "Can ASan and TSan simply share one build?",
        "Use separate supported profiles; GCC does not support combining address and thread sanitizers."
      ],
      [
        "How do you treat a false positive?",
        "Document the specific invariant and evidence, improve the tool configuration, and scope any justified suppression narrowly."
      ],
      [
        "The portable example adds1 to INT_MAX using wide arithmetic. Explain why casting after an overflowing int addition is too late. Then identify the correct first tool for a stale heap pointer versus a race between capture and render.",
        "Convert an operand before addition so the operation itself is wide. Casting the already-computed int result cannot undo undefined behavior. ASan targets the exercised stale-pointer access; a separate TSan build investigates CPU races, with synchronization and lifetime review still required."
      ]
    ],
    "quiz": {
      "q": "What counts as an observed sanitizer defect?",
      "options": [
        "The expected diagnostic tied to the exercised source",
        "Any nonzero exit, including runtime startup failure",
        "Compilation alone"
      ],
      "answer": 0,
      "why": "An expected defect signature and source/command evidence distinguish detection from an unrelated failure."
    },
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
    "scenarios": [
      {
        "id": "vfy-static-and-runtime-tools-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_static_and_runtime_tools.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<int> checked_add(int a,int b){\n if((b>0&&a>std::numeric_limits<int>::max()-b)||(b<0&&a<std::numeric_limits<int>::min()-b))return {};\n return a+b;\n}\nint main(){const int top=std::numeric_limits<int>::max();auto bad=checked_add(top,1);auto good=checked_add(40,2);\n std::cout<<\"int overflow rejected=\"<<!bad<<\"\\nvalid=\"<<*good<<\"\\nwide=\"<<static_cast<long long>(top)+1<<'\\n';\n auto owner=std::make_unique<int>(7);std::cout<<\"owned value=\"<<*owner<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "int overflow rejected=1\nvalid=42\nwide=2147483648\nowned value=7\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Static tools inspect code/configuration without running the tested path. Sanitizers instrument executed code. A report is evidence to investigate; no report is not a correctness proof. Build ASan/UBSan and TSan as separate profiles."
          },
          {
            "label": "Change",
            "detail": "The portable example adds1 to INT_MAX using wide arithmetic. Explain why casting after an overflowing int addition is too late. Then identify the correct first tool for a stale heap pointer versus a race between capture and render."
          },
          {
            "label": "Reason",
            "detail": "Convert an operand before addition so the operation itself is wide. Casting the already-computed int result cannot undo undefined behavior. ASan targets the exercised stale-pointer access; a separate TSan build investigates CPU races, with synchronization and lifetime review still required."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Static tools inspect code/configuration without running the tested path. Sanitizers instrument executed code. A report is evidence to investigate; no report is not a correctness proof. Build ASan/UBSan and TSan as separate profiles."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "The portable example adds1 to INT_MAX using wide arithmetic. Explain why casting after an overflowing int addition is too late. Then identify the correct first tool for a stale heap pointer versus a race between capture and render."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Convert an operand before addition so the operation itself is wide. Casting the already-computed int result cannot undo undefined behavior. ASan targets the exercised stale-pointer access; a separate TSan build investigates CPU races, with synchronization and lifetime review still required."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-coverage-and-mutation",
    "number": "5",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-05",
    "title": "Coverage asks where; assertions ask whether",
    "subtitle": "Statement, branch, condition, MC/DC and mutants",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-05 vfy-coverage-and-mutation Coverage asks where; assertions ask whether Statement, branch, condition, MC/DC and mutants",
    "file": "vfy_coverage_and_mutation.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool original(int a){return a>=0&&a<=100;}bool mutant(int a){return a>=0&&a<100;}\nint main(){int weak_kills=0,strong_kills=0;for(int a:{-1,99,101})weak_kills+=original(a)!=mutant(a);\n for(int a:{-1,99,100,101})strong_kills+=original(a)!=mutant(a);\n std::cout<<\"weak distinguishing cases=\"<<weak_kills<<\"\\nwith equality=\"<<strong_kills<<'\\n';\n for(auto row:std::vector<std::array<bool,3>>{{true,true,true},{false,true,true},{true,false,true},{true,true,false}})\n std::cout<<row[0]<<row[1]<<row[2]<<\" -> \"<<(row[0]&&row[1]&&row[2])<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Coverage measures executed structure, not requirement correctness. Mutation deliberately changes behavior to test the tests. Keep denominator, exclusions, build identity and surviving mutants visible.</p>",
    "understand": "<h3>Paint is not strength</h3><p>Painting every wall of a bridge does not establish its load capacity. Similarly, executing every line does not establish that outputs are right. Statement coverage asks which executable statements ran; branch coverage asks which control-flow outcomes ran. A test can execute an error path without checking the returned error. Production safety claims need requirements and reviewed evidence beyond structural percentages.</p><h3>Condition versus decision</h3><p>For ready=A&amp;&amp;B&amp;&amp;C, tests TTT and FFF produce both decision outcomes, but short-circuiting can leave B and C unobserved in the failing case. Condition coverage asks about each condition outcome. MC/DC adds evidence that each condition can independently change the decision under the chosen interpretation. A simple independent-effect set is TTT,FTT,TFT,TTF: each false row changes just one input against the accepting row. Tool instrumentation and masking/short-circuit semantics must be interpreted explicitly.</p><h3>A concrete missing equality</h3><p>Our original accepts ages0..100. A mutant changes&lt;=100 to&lt;100. Cases-1,99,101 exercise rejection and acceptance in both programs, so both can look well covered. Adding age100 kills the mutant: the expected accept becomes reject. A failing mutant test is useful only if the failure is due to the intentional behavioral change rather than a broken build, timeout or invalid test environment.</p><h3>Measure actual compiler coverage</h3><p>Build a small unoptimized instrumented executable, run the specified suite, then inspect gcov -b -c and condition data when the installed GCC supports -fcondition-coverage. Keep old coverage files out of a new run so counts do not accumulate accidentally. The companion records real gcov output plus a weak-suite survivor and strong-suite kill. Compiler-generated branches and short-circuit expansion can make source-level intuition differ from the report; inspect lines and decisions rather than quoting one whole-program number.</p><h3>Exclusions, unreachable code and equivalent mutants</h3><p>A truly unreachable defensive branch needs a reason tied to preconditions or an analysis, not deletion to inflate a metric. Generated/vendor code may be reported separately with a stated denominator. Some mutants are equivalent over the permitted input domain; no valid test can distinguish them. Review survivors and classify missing test, missing requirement, equivalent change or tooling issue before computing a mutation score. One hand-authored mutant is a lesson demonstration, not an exhaustive mutation campaign.</p><h3>Design a stronger review</h3><p>Start with the requirement ledger, inspect untested decisions, then ask which plausible defects survive assertions. For a camera pipeline, add timestamp equality, invalid stride, missing frame and cleanup outcomes. A coverage target can guide investigation; it must not replace reasoning about error consequences or sensor operating conditions. Review a few meaningful surviving mutants before spending compute on thousands of mechanically generated variants.</p>",
    "deep": "<h3>Paint is not strength</h3><p>Painting every wall of a bridge does not establish its load capacity. Similarly, executing every line does not establish that outputs are right. Statement coverage asks which executable statements ran; branch coverage asks which control-flow outcomes ran. A test can execute an error path without checking the returned error. Production safety claims need requirements and reviewed evidence beyond structural percentages.</p><h3>Condition versus decision</h3><p>For ready=A&amp;&amp;B&amp;&amp;C, tests TTT and FFF produce both decision outcomes, but short-circuiting can leave B and C unobserved in the failing case. Condition coverage asks about each condition outcome. MC/DC adds evidence that each condition can independently change the decision under the chosen interpretation. A simple independent-effect set is TTT,FTT,TFT,TTF: each false row changes just one input against the accepting row. Tool instrumentation and masking/short-circuit semantics must be interpreted explicitly.</p><h3>A concrete missing equality</h3><p>Our original accepts ages0..100. A mutant changes&lt;=100 to&lt;100. Cases-1,99,101 exercise rejection and acceptance in both programs, so both can look well covered. Adding age100 kills the mutant: the expected accept becomes reject. A failing mutant test is useful only if the failure is due to the intentional behavioral change rather than a broken build, timeout or invalid test environment.</p><h3>Measure actual compiler coverage</h3><p>Build a small unoptimized instrumented executable, run the specified suite, then inspect gcov -b -c and condition data when the installed GCC supports -fcondition-coverage. Keep old coverage files out of a new run so counts do not accumulate accidentally. The companion records real gcov output plus a weak-suite survivor and strong-suite kill. Compiler-generated branches and short-circuit expansion can make source-level intuition differ from the report; inspect lines and decisions rather than quoting one whole-program number.</p><h3>Exclusions, unreachable code and equivalent mutants</h3><p>A truly unreachable defensive branch needs a reason tied to preconditions or an analysis, not deletion to inflate a metric. Generated/vendor code may be reported separately with a stated denominator. Some mutants are equivalent over the permitted input domain; no valid test can distinguish them. Review survivors and classify missing test, missing requirement, equivalent change or tooling issue before computing a mutation score. One hand-authored mutant is a lesson demonstration, not an exhaustive mutation campaign.</p><h3>Design a stronger review</h3><p>Start with the requirement ledger, inspect untested decisions, then ask which plausible defects survive assertions. For a camera pipeline, add timestamp equality, invalid stride, missing frame and cleanup outcomes. A coverage target can guide investigation; it must not replace reasoning about error consequences or sensor operating conditions. Review a few meaningful surviving mutants before spending compute on thousands of mechanically generated variants.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>Use weak cases-1,99,101 on both age predicates. Add100 and predict which version fails. For A&amp;&amp;B&amp;&amp;C, identify the pair showing B independently affects the decision.</p><details><summary>Worked answer</summary><p>Both versions pass the weak suite. Age100 fails only the<100 mutant. TTT versus TFT isolates B while A and C remain true; FFF versus TTT changes several conditions and cannot isolate B.</p></details><h3>Native companion: coverage.cpp</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>// Deliberately small decision: inspect branch/condition evidence separately from assertions.\n#include &lt;cstdlib&gt;\n#ifndef MUTANT\n#define MUTANT 0\n#endif\nbool ready(bool camera,bool model,bool fresh){return camera &amp;&amp; model &amp;&amp; fresh;}\nbool age_ok(int age){\n#if MUTANT\n return age&gt;=0 &amp;&amp; age&lt;100; // plausible boundary defect\n#else\n return age&gt;=0 &amp;&amp; age&lt;=100;\n#endif\n}\nint main(int argc,char**){\n if(!ready(true,true,true)||ready(false,true,true)||ready(true,false,true)||ready(true,true,false))return 1;\n if(age_ok(-1)||!age_ok(99)||age_ok(101))return 2;\n // Weak suite reaches both outcomes yet misses age==100.\n if(argc&gt;1 &amp;&amp; !age_ok(100))return 3;\n return 0;\n}\n</code></pre></details>",
    "prerequisites": [
      "vfy-static-and-runtime-tools"
    ],
    "cards": [
      [
        "Can100% branch coverage miss a boundary bug?",
        "Yes. Inputs can take both outcomes without testing the exact equality required by the contract."
      ],
      [
        "Is every surviving mutant a bad test?",
        "No. It may be equivalent, outside the input domain, invalid or blocked by tooling. Review before classifying."
      ],
      [
        "Use weak cases-1,99,101 on both age predicates. Add100 and predict which version fails. For A&&B&&C, identify the pair showing B independently affects the decision.",
        "Both versions pass the weak suite. Age100 fails only the<100 mutant. TTT versus TFT isolates B while A and C remain true; FFF versus TTT changes several conditions and cannot isolate B."
      ]
    ],
    "quiz": {
      "q": "Why add the age100 assertion?",
      "options": [
        "It proves all possible age bugs absent",
        "It distinguishes a plausible boundary mutant",
        "It necessarily increases every coverage metric"
      ],
      "answer": 1,
      "why": "It checks the exact inclusive boundary even when branch metrics already look good."
    },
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
    "scenarios": [
      {
        "id": "vfy-coverage-and-mutation-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_coverage_and_mutation.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool original(int a){return a>=0&&a<=100;}bool mutant(int a){return a>=0&&a<100;}\nint main(){int weak_kills=0,strong_kills=0;for(int a:{-1,99,101})weak_kills+=original(a)!=mutant(a);\n for(int a:{-1,99,100,101})strong_kills+=original(a)!=mutant(a);\n std::cout<<\"weak distinguishing cases=\"<<weak_kills<<\"\\nwith equality=\"<<strong_kills<<'\\n';\n for(auto row:std::vector<std::array<bool,3>>{{true,true,true},{false,true,true},{true,false,true},{true,true,false}})\n std::cout<<row[0]<<row[1]<<row[2]<<\" -> \"<<(row[0]&&row[1]&&row[2])<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "weak distinguishing cases=0\nwith equality=1\n111 -> 1\n011 -> 0\n101 -> 0\n110 -> 0\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Coverage measures executed structure, not requirement correctness. Mutation deliberately changes behavior to test the tests. Keep denominator, exclusions, build identity and surviving mutants visible."
          },
          {
            "label": "Change",
            "detail": "Use weak cases-1,99,101 on both age predicates. Add100 and predict which version fails. For A&&B&&C, identify the pair showing B independently affects the decision."
          },
          {
            "label": "Reason",
            "detail": "Both versions pass the weak suite. Age100 fails only the<100 mutant. TTT versus TFT isolates B while A and C remain true; FFF versus TTT changes several conditions and cannot isolate B."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Coverage measures executed structure, not requirement correctness. Mutation deliberately changes behavior to test the tests. Keep denominator, exclusions, build identity and surviving mutants visible."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Use weak cases-1,99,101 on both age predicates. Add100 and predict which version fails. For A&&B&&C, identify the pair showing B independently affects the decision."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Both versions pass the weak suite. Age100 fails only the<100 mutant. TTT versus TFT isolates B while A and C remain true; FFF versus TTT changes several conditions and cannot isolate B."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-fuzzing-and-recovery",
    "number": "6",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-06",
    "title": "Break a parser, then keep the smallest failure",
    "subtitle": "Malformed input, resource bounds and regression seeds",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-06 vfy-fuzzing-and-recovery Break a parser, then keep the smallest failure Malformed input, resource bounds and regression seeds",
    "file": "vfy_fuzzing_and_recovery.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool packet(const std::vector<int>& b){if(b.size()<3||b.size()>19||b[0]!=0xA5||b[1]<0||b[1]>16||b.size()!=static_cast<std::size_t>(b[1]+3))return false;\n int x=0;for(std::size_t i=0;i+1<b.size();++i){if(b[i]<0||b[i]>255)return false;x^=b[i];}return x==b.back();}\nint main(){const std::vector<int> valid{0xA5,2,1,2,0xA4};std::cout<<\"valid=\"<<packet(valid)<<'\\n';\n for(std::size_t n=0;n<valid.size();++n)std::cout<<\"prefix\"<<n<<\"=\"<<packet(std::vector<int>(valid.begin(),valid.begin()+static_cast<std::ptrdiff_t>(n)))<<'\\n';\n std::cout<<\"malformed=\"<<packet({0xA5,2,9})<<\"\\nrecovery=\"<<packet(valid)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Fuzzing generates or mutates inputs and watches for violated properties. Bound input size, allocations and time. Preserve and minimize failures; run regressions before launching another campaign.</p>",
    "understand": "<h3>Shake the door, keep the key</h3><p>A parser is a doorway from untrusted bytes to structured state. Ordinary examples show the key works; fuzzing tries unusual shapes, partial keys and repeated actions. This analogy does not imply a security proof: a bounded campaign explores only some inputs and schedules. Define the property first—no invalid memory access, no unbounded allocation, correct acceptance, or recovery—because a crash-only harness misses wrong but noncrashing outputs.</p><h3>Specify bytes exactly</h3><p>The toy telemetry packet is magic0xA5, one-byte payload length0..16, that many bytes, then XOR of preceding bytes. Total length must be payload length+3, at most19. Check minimum length before reading byte1, validate declared length before allocation, require exact packet size, then verify XOR. XOR here illustrates framing error detection; it is neither a strong integrity code nor authentication, and this is not an implementation of CAN, UDS or a production network protocol.</p><h3>Harness and corpus</h3><p>A harness invokes one parser operation with bounded input and resets state between cases. Start with empty, minimum-valid, maximum-valid, wrong-magic, truncated, oversized and checksum-corrupt seeds. Mutation fuzzers alter corpus bytes; coverage-guided engines such as libFuzzer or AFL++ retain inputs that explore new behavior. The supplied native run is explicitly a seeded randomized harness under UBSan, plus structured truncation cases. It is not claimed to be a coverage-guided campaign.</p><h3>Oracles beyond crashes</h3><p>If parsing succeeds, re-encoding the parsed payload should reproduce this canonical packet. For every valid payload length, all proper packet prefixes must reject; flipping the checksum bit must reject. These properties challenge consistency, but encode and decode can share a bug, so retain hand-constructed valid and invalid packets. Check resource limits even when no crash occurs: huge declared sizes, repeated errors or log flooding can exhaust a service.</p><h3>Minimize and preserve</h3><p>The companion includes a legacy predicate that accepts any short header with a plausible length, ignoring actual length and checksum. A byte-deletion reducer preserves the discrepancy until it reaches A5 09 09: declared length9 but only3 bytes. The minimized case explains the missing length check more clearly than a large random payload. Save the original seed, minimized bytes, tool/build configuration and expected rejection. Minimized means small under this reducer, not necessarily a globally unique smallest input.</p><h3>Recovery and deployment boundary</h3><p>After malformed input, feed a known valid packet and verify it succeeds without leftover partial state. A streaming parser also needs framing resynchronization, partial-read buffering and maximum buffered-byte/time contracts; this complete-packet parser does not claim those. Run real transport/reconnect tests later. Keep intentional malformed-input execution inside a local bounded harness; testing production services is a different authorized activity.</p>",
    "deep": "<h3>Shake the door, keep the key</h3><p>A parser is a doorway from untrusted bytes to structured state. Ordinary examples show the key works; fuzzing tries unusual shapes, partial keys and repeated actions. This analogy does not imply a security proof: a bounded campaign explores only some inputs and schedules. Define the property first—no invalid memory access, no unbounded allocation, correct acceptance, or recovery—because a crash-only harness misses wrong but noncrashing outputs.</p><h3>Specify bytes exactly</h3><p>The toy telemetry packet is magic0xA5, one-byte payload length0..16, that many bytes, then XOR of preceding bytes. Total length must be payload length+3, at most19. Check minimum length before reading byte1, validate declared length before allocation, require exact packet size, then verify XOR. XOR here illustrates framing error detection; it is neither a strong integrity code nor authentication, and this is not an implementation of CAN, UDS or a production network protocol.</p><h3>Harness and corpus</h3><p>A harness invokes one parser operation with bounded input and resets state between cases. Start with empty, minimum-valid, maximum-valid, wrong-magic, truncated, oversized and checksum-corrupt seeds. Mutation fuzzers alter corpus bytes; coverage-guided engines such as libFuzzer or AFL++ retain inputs that explore new behavior. The supplied native run is explicitly a seeded randomized harness under UBSan, plus structured truncation cases. It is not claimed to be a coverage-guided campaign.</p><h3>Oracles beyond crashes</h3><p>If parsing succeeds, re-encoding the parsed payload should reproduce this canonical packet. For every valid payload length, all proper packet prefixes must reject; flipping the checksum bit must reject. These properties challenge consistency, but encode and decode can share a bug, so retain hand-constructed valid and invalid packets. Check resource limits even when no crash occurs: huge declared sizes, repeated errors or log flooding can exhaust a service.</p><h3>Minimize and preserve</h3><p>The companion includes a legacy predicate that accepts any short header with a plausible length, ignoring actual length and checksum. A byte-deletion reducer preserves the discrepancy until it reaches A5 09 09: declared length9 but only3 bytes. The minimized case explains the missing length check more clearly than a large random payload. Save the original seed, minimized bytes, tool/build configuration and expected rejection. Minimized means small under this reducer, not necessarily a globally unique smallest input.</p><h3>Recovery and deployment boundary</h3><p>After malformed input, feed a known valid packet and verify it succeeds without leftover partial state. A streaming parser also needs framing resynchronization, partial-read buffering and maximum buffered-byte/time contracts; this complete-packet parser does not claim those. Run real transport/reconnect tests later. Keep intentional malformed-input execution inside a local bounded harness; testing production services is a different authorized activity.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>For bytes A5 02 09, explain why a header-only predicate accepts and the correct parser rejects. Find the valid packet for payload[1,2]. Then change only its checksum and predict the result.</p><details><summary>Worked answer</summary><p>Declared length2 requires5 bytes, but only3 exist. Payload[1,2] encodes A5 02 01 02 A4 because the XOR of the first four bytes is A4. Changing the checksum rejects. A following valid packet still succeeds because this parser has no retained partial state.</p></details><h3>Native companion: fuzz.cpp</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>#include &quot;parser.hpp&quot;\n#include &lt;iostream&gt;\n#include &lt;random&gt;\n#include &lt;stdexcept&gt;\n// Deterministic randomized harness, NOT a coverage-guided libFuzzer campaign.\nbool old_bug(const std::vector&lt;std::uint8_t&gt;&amp; b){return b.size()&gt;=3&amp;&amp;b[0]==0xA5&amp;&amp;b[1]&lt;=16;}\nint main(){std::mt19937 rng(9075);std::size_t accepted=0;\n for(int i=0;i&lt;10000;++i){std::vector&lt;std::uint8_t&gt;b(rng()%40);for(auto&amp; v:b)v=static_cast&lt;std::uint8_t&gt;(rng());auto p=parse_packet(b);if(p){++accepted;if(encode_packet(*p)!=b)throw std::runtime_error(&quot;roundtrip&quot;);}}\n for(std::size_t n=0;n&lt;=16;++n){std::vector&lt;std::uint8_t&gt;p(n,7);auto b=encode_packet(p);if(parse_packet(b)!=p)throw std::runtime_error(&quot;valid&quot;);for(std::size_t cut=0;cut&lt;b.size();++cut)if(parse_packet({b.begin(),b.begin()+static_cast&lt;std::ptrdiff_t&gt;(cut)}))throw std::runtime_error(&quot;truncation&quot;);b.back()^=1;if(parse_packet(b))throw std::runtime_error(&quot;checksum&quot;);}\n // Delta-reduce a found legacy false accept by deleting bytes while discrepancy persists.\n std::vector&lt;std::uint8_t&gt; failure{0xA5,2,1,2,0,9,9};\n for(std::size_t i=0;i&lt;failure.size();){auto trial=failure;trial.erase(trial.begin()+static_cast&lt;std::ptrdiff_t&gt;(i));if(old_bug(trial)&amp;&amp;!parse_packet(trial)){failure=trial;i=0;}else ++i;}\n if(failure!=std::vector&lt;std::uint8_t&gt;{0xA5,9,9})throw std::runtime_error(&quot;minimized regression changed&quot;);\n if(!parse_packet(encode_packet({1,2})))throw std::runtime_error(&quot;valid packet after malformed&quot;);\n std::cout&lt;&lt;&quot;PASS 10000 seeded random packets; accepted=&quot;&lt;&lt;accepted&lt;&lt;&quot;\\nPASS 17 lengths and every truncated prefix\\nPASS checksum faults\\nPASS minimized legacy false accept: A5 09 09\\nPASS recovery with next valid packet\\n&quot;;\n}\n</code></pre></details>",
    "prerequisites": [
      "vfy-coverage-and-mutation"
    ],
    "cards": [
      [
        "Does a million random inputs prove safety?",
        "No. State space, input distribution, schedules and oracles are limited; report the exact campaign and retained regressions."
      ],
      [
        "Why cap length before allocating?",
        "An attacker-controlled length can exhaust memory or overflow size arithmetic before parsing reaches a useful assertion."
      ],
      [
        "For bytes A5 02 09, explain why a header-only predicate accepts and the correct parser rejects. Find the valid packet for payload[1,2]. Then change only its checksum and predict the result.",
        "Declared length2 requires5 bytes, but only3 exist. Payload[1,2] encodes A5 02 01 02 A4 because the XOR of the first four bytes is A4. Changing the checksum rejects. A following valid packet still succeeds because this parser has no retained partial state."
      ]
    ],
    "quiz": {
      "q": "What should a minimized failure preserve?",
      "options": [
        "Only a small file size, even if the failure disappears",
        "The original random seed without the failing bytes",
        "The same meaningful violated property"
      ],
      "answer": 2,
      "why": "Reduction must preserve the defect predicate; small unrelated inputs are not regressions."
    },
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
    "scenarios": [
      {
        "id": "vfy-fuzzing-and-recovery-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_fuzzing_and_recovery.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nbool packet(const std::vector<int>& b){if(b.size()<3||b.size()>19||b[0]!=0xA5||b[1]<0||b[1]>16||b.size()!=static_cast<std::size_t>(b[1]+3))return false;\n int x=0;for(std::size_t i=0;i+1<b.size();++i){if(b[i]<0||b[i]>255)return false;x^=b[i];}return x==b.back();}\nint main(){const std::vector<int> valid{0xA5,2,1,2,0xA4};std::cout<<\"valid=\"<<packet(valid)<<'\\n';\n for(std::size_t n=0;n<valid.size();++n)std::cout<<\"prefix\"<<n<<\"=\"<<packet(std::vector<int>(valid.begin(),valid.begin()+static_cast<std::ptrdiff_t>(n)))<<'\\n';\n std::cout<<\"malformed=\"<<packet({0xA5,2,9})<<\"\\nrecovery=\"<<packet(valid)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "valid=1\nprefix0=0\nprefix1=0\nprefix2=0\nprefix3=0\nprefix4=0\nmalformed=0\nrecovery=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Fuzzing generates or mutates inputs and watches for violated properties. Bound input size, allocations and time. Preserve and minimize failures; run regressions before launching another campaign."
          },
          {
            "label": "Change",
            "detail": "For bytes A5 02 09, explain why a header-only predicate accepts and the correct parser rejects. Find the valid packet for payload[1,2]. Then change only its checksum and predict the result."
          },
          {
            "label": "Reason",
            "detail": "Declared length2 requires5 bytes, but only3 exist. Payload[1,2] encodes A5 02 01 02 A4 because the XOR of the first four bytes is A4. Changing the checksum rejects. A following valid packet still succeeds because this parser has no retained partial state."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Fuzzing generates or mutates inputs and watches for violated properties. Bound input size, allocations and time. Preserve and minimize failures; run regressions before launching another campaign."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For bytes A5 02 09, explain why a header-only predicate accepts and the correct parser rejects. Find the valid packet for payload[1,2]. Then change only its checksum and predict the result."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Declared length2 requires5 bytes, but only3 exist. Payload[1,2] encodes A5 02 01 02 A4 because the XOR of the first four bytes is A4. Changing the checksum rejects. A following valid packet still succeeds because this parser has no retained partial state."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-operator-numerics",
    "number": "7",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-07",
    "title": "Test the tensor before the network",
    "subtitle": "Shapes, strides, borders, precision and gradients",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-07 vfy-operator-numerics Test the tensor before the network Shapes, strides, borders, precision and gradients",
    "file": "vfy_operator_numerics.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int x[3][3]={{1,2,3},{4,5,6},{7,8,9}};for(int y=0;y<2;++y){for(int c=0;c<2;++c)std::cout<<x[y][c]-x[y+1][c+1]<<' ';std::cout<<'\\n';}\n const double a=3,h=1e-4;const double numeric=((a+h)*(a+h)-(a-h)*(a-h))/(2*h);\n std::cout<<std::fixed<<std::setprecision(6)<<\"derivative=\"<<numeric<<\" analytic=\"<<2*a<<'\\n';\n std::cout<<\"near zero passes=\"<<(std::abs(1e-8)<=1e-7+1e-5*0.0)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A tiny hand-checkable tensor is often more useful than a huge random image. Check shape, dtype, layout, boundary behavior and values independently, then compare derivatives away from nondifferentiable points.</p>",
    "understand": "<h3>A ruler before a map</h3><p>Before trusting a full perception network, check the small operators used to build it. A ruler with the wrong scale makes every later measurement wrong. For CNN operators the contract includes NCHW/NHWC layout, dtype, input/output shape, stride, padding, dilation, groups and border convention. Two arrays with the same number of elements can still represent different tensors.</p><h3>Hand convolution and shape oracle</h3><p>For a3×3 input1..9 and2×2 kernel[[1,0],[0,-1]], unpadded stride1 cross-correlation produces a2×2 output of-4 values. Many framework convolutions use cross-correlation rather than explicitly flipping the kernel. Output size per axis is floor((input+2padding-dilation*(kernel-1)-1)/stride+1). Test an asymmetric kernel so a mistaken flip cannot hide behind symmetry. Padding1 makes the top-left result-1 in our native case.</p><h3>Views, pooling and borders</h3><p>Transpose often creates a noncontiguous view. A correct operator should obey its supported strides rather than silently interpreting storage as contiguous. Compare the view with its contiguous copy and hand-check selected coordinates. Max pooling of1..9 is9, average is5, and min can be expressed as negated max of negated values when its numeric semantics permit. Border padding and average-pool divisor rules need explicit tests; integer negation/overflow and NaNs can invalidate casual algebraic rewrites.</p><h3>Tolerance and exceptional values</h3><p>Use |actual-reference|&lt;=atol+rtol*|reference| with dtype-appropriate budgets. Relative tolerance alone fails near zero; excessive absolute tolerance hides small meaningful errors. Check shape/dtype before comparing values so broadcasting cannot mask a mismatch. Explicitly decide how NaNs/infinities and signed zero should behave. Very small products can underflow to zero; some hardware flushes subnormals differently. The CPU float64 checks expose both1e-300 squared underflow and1e308 squared overflow, so a finite/scale guard is part of the contract. Accumulate in a wider type when required by the operator contract; unsigned wrap and signed overflow are different phenomena, not generic rounding.</p><h3>Check gradients with care</h3><p>For a smooth scalar function, central difference approximates f′(x) by [f(x+h)-f(x-h)]/(2h). Very large h causes truncation error; very small h amplifies cancellation. Use float64, a range of step sizes and PyTorch gradcheck for supported differentiable operations. ReLU at0 is nondifferentiable: the framework may choose a subgradient, but disagreement with a central difference there is not by itself a backward implementation bug.</p><h3>From unit reference to backend evidence</h3><p>The native CPU PyTorch companion checks hand convolution, stride, padding, noncontiguous inputs, pooling, float32 parity, dtype rejection, NaN propagation and a smooth gradient check. This supports a bounded operator contract on that CPU framework version. Exported kernels, CUDA precision and quantized backends need their own parity tests later. When a network diverges, compare the first mismatching intermediate tensor rather than only the final label.</p>",
    "deep": "<h3>A ruler before a map</h3><p>Before trusting a full perception network, check the small operators used to build it. A ruler with the wrong scale makes every later measurement wrong. For CNN operators the contract includes NCHW/NHWC layout, dtype, input/output shape, stride, padding, dilation, groups and border convention. Two arrays with the same number of elements can still represent different tensors.</p><h3>Hand convolution and shape oracle</h3><p>For a3×3 input1..9 and2×2 kernel[[1,0],[0,-1]], unpadded stride1 cross-correlation produces a2×2 output of-4 values. Many framework convolutions use cross-correlation rather than explicitly flipping the kernel. Output size per axis is floor((input+2padding-dilation*(kernel-1)-1)/stride+1). Test an asymmetric kernel so a mistaken flip cannot hide behind symmetry. Padding1 makes the top-left result-1 in our native case.</p><h3>Views, pooling and borders</h3><p>Transpose often creates a noncontiguous view. A correct operator should obey its supported strides rather than silently interpreting storage as contiguous. Compare the view with its contiguous copy and hand-check selected coordinates. Max pooling of1..9 is9, average is5, and min can be expressed as negated max of negated values when its numeric semantics permit. Border padding and average-pool divisor rules need explicit tests; integer negation/overflow and NaNs can invalidate casual algebraic rewrites.</p><h3>Tolerance and exceptional values</h3><p>Use |actual-reference|&lt;=atol+rtol*|reference| with dtype-appropriate budgets. Relative tolerance alone fails near zero; excessive absolute tolerance hides small meaningful errors. Check shape/dtype before comparing values so broadcasting cannot mask a mismatch. Explicitly decide how NaNs/infinities and signed zero should behave. Very small products can underflow to zero; some hardware flushes subnormals differently. The CPU float64 checks expose both1e-300 squared underflow and1e308 squared overflow, so a finite/scale guard is part of the contract. Accumulate in a wider type when required by the operator contract; unsigned wrap and signed overflow are different phenomena, not generic rounding.</p><h3>Check gradients with care</h3><p>For a smooth scalar function, central difference approximates f′(x) by [f(x+h)-f(x-h)]/(2h). Very large h causes truncation error; very small h amplifies cancellation. Use float64, a range of step sizes and PyTorch gradcheck for supported differentiable operations. ReLU at0 is nondifferentiable: the framework may choose a subgradient, but disagreement with a central difference there is not by itself a backward implementation bug.</p><h3>From unit reference to backend evidence</h3><p>The native CPU PyTorch companion checks hand convolution, stride, padding, noncontiguous inputs, pooling, float32 parity, dtype rejection, NaN propagation and a smooth gradient check. This supports a bounded operator contract on that CPU framework version. Exported kernels, CUDA precision and quantized backends need their own parity tests later. When a network diverges, compare the first mismatching intermediate tensor rather than only the final label.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>Compute the first unpadded output from[1,2;4,5] and[[1,0],[0,-1]]. Then evaluate the central difference of x² at3. Why is the same reasoning unsafe for ReLU at0?</p><details><summary>Worked answer</summary><p>The convolution-like cross-correlation is1-5=-4. For x², central difference at3 is6 up to rounding. ReLU has no ordinary derivative at0; a symmetric difference gives0.5 while the framework may choose0, so this point must be handled by the specified subgradient convention.</p></details><h3>Native companion: ai_checks.py</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Actual CPU PyTorch checks with independent tiny numeric references. No dataset/model download.&quot;&quot;&quot;\nimport copy, json, math, pathlib, hashlib, io\nimport torch\nimport torch.nn.functional as F\ntorch.set_num_threads(1); torch.manual_seed(9075); torch.use_deterministic_algorithms(True)\ntorch.set_default_dtype(torch.float64)\nchecks=[];metrics={}\ndef check(name,ok):\n    if not bool(ok): raise AssertionError(name)\n    checks.append(name)\ndef close(a,b):return torch.allclose(torch.as_tensor(a),torch.as_tensor(b),atol=1e-9,rtol=1e-7)\n# VFY-07: independent hand convolution, border, shape, stride, derivative and invalid input.\nx=torch.arange(1.,10.).reshape(1,1,3,3);k=torch.tensor([[[[1.,0.],[0.,-1.]]]])\ncheck(&#x27;conv hand oracle four values -4&#x27;,close(F.conv2d(x,k),torch.full((1,1,2,2),-4.)))\ncheck(&#x27;conv stride2 shape/value&#x27;,close(F.conv2d(x,k,stride=2),torch.tensor([[[[-4.]]]])))\ncheck(&#x27;conv zero padding top-left -1&#x27;,F.conv2d(x,k,padding=1)[0,0,0,0]==-1)\ncheck(&#x27;noncontiguous transpose equals contiguous copy&#x27;,close(F.conv2d(x.transpose(2,3),k),F.conv2d(x.transpose(2,3).contiguous(),k)))\ncheck(&#x27;max pool hand9&#x27;,F.max_pool2d(x,3).item()==9)\ncheck(&#x27;average pool hand5&#x27;,F.avg_pool2d(x,3).item()==5)\ncheck(&#x27;min pooling via negated max hand1&#x27;,(-F.max_pool2d(-x,3)).item()==1)\ncheck(&#x27;float32 parity with explicit tolerance&#x27;,torch.allclose(F.conv2d(x.float(),k.float()).double(),F.conv2d(x,k),atol=1e-6,rtol=1e-5))\nz=torch.tensor([-1.,2.],requires_grad=True)\ncheck(&#x27;smooth composite gradcheck float64&#x27;,torch.autograd.gradcheck(lambda a:torch.sigmoid(a).sum(),(z,)))\nq=torch.tensor(0.,requires_grad=True);F.relu(q).backward();check(&#x27;ReLU framework subgradient0 not differentiability proof&#x27;,q.grad.item()==0)\ncheck(&#x27;NaN propagates and must fail finite gate&#x27;,not torch.isfinite(F.conv2d(x*float(&#x27;nan&#x27;),k)).all())\ntry:F.conv2d(x,k.to(torch.int64));bad=False\nexcept RuntimeError:bad=True\ncheck(&#x27;dtype mismatch raises&#x27;,bad)\ncheck(&#x27;float64 underflow observed as zero&#x27;, (torch.tensor(1e-300)*torch.tensor(1e-300)).item()==0)\ncheck(&#x27;float64 overflow caught by finite gate&#x27;,not torch.isfinite(torch.tensor(1e308)*torch.tensor(1e308)))\n# VFY-08: hand activations/loss/update; state, zero-vs-none, freeze, accumulate, resume.\ncheck(&#x27;sigmoid0 hand0.5&#x27;,torch.sigmoid(torch.tensor(0.)).item()==.5)\ncheck(&#x27;tanh0 hand0&#x27;,torch.tanh(torch.tensor(0.)).item()==0)\ns=torch.tensor(0.,requires_grad=True);torch.sigmoid(s).backward();check(&#x27;sigmoid derivative0 hand0.25&#x27;,s.grad.item()==.25)\nt=torch.tensor(0.,requires_grad=True);torch.tanh(t).backward();check(&#x27;tanh derivative0 hand1&#x27;,t.grad.item()==1)\nlogit=torch.tensor(0.,requires_grad=True);loss=F.binary_cross_entropy_with_logits(logit,torch.tensor(1.));loss.backward()\ncheck(&#x27;BCE log2 and derivative minus0.5&#x27;,abs(loss.item()-math.log(2))&lt;1e-12 and logit.grad.item()==-.5)\np=torch.nn.Parameter(torch.tensor(2.));opt=torch.optim.SGD([p],lr=.1,momentum=.9);p.grad=torch.tensor(3.);opt.step()\ncheck(&#x27;SGD first step hand1.7&#x27;,abs(p.item()-1.7)&lt;1e-12)\np.grad=torch.tensor(0.);opt.step();check(&#x27;zero gradient still momentum hand1.43&#x27;,abs(p.item()-1.43)&lt;1e-12)\nold=p.item();p.grad=None;opt.step();check(&#x27;None gradient skips SGD parameter&#x27;,p.item()==old)\nadam_p=torch.nn.Parameter(torch.tensor(2.));adam=torch.optim.Adam([adam_p],lr=.1,eps=1e-8);adam_p.grad=torch.tensor(3.);adam.step()\ncheck(&#x27;Adam bias corrected first step hand&#x27;,abs(adam_p.item()-(2-.1*3/(3+1e-8)))&lt;1e-12)\ndef grad(micro):\n    w=torch.tensor(1.,requires_grad=True);xs=torch.tensor([1.,3.]);ys=torch.tensor([2.,6.])\n    if micro:\n        for a,b in zip(xs,ys):((w*a-b)**2/2).backward()\n    else:((w*xs-ys)**2).mean().backward()\n    return w.grad\ncheck(&#x27;scaled microbatch accumulation equals full mean&#x27;,close(grad(True),grad(False)))\nfrozen=torch.nn.Parameter(torch.tensor(2.));freezeopt=torch.optim.SGD([frozen],lr=.1);frozen.grad=torch.tensor(4.);frozen.requires_grad_(False);frozen.grad=None;freezeopt.step();check(&#x27;freeze clears stale gradient&#x27;,frozen.item()==2)\nsavedp=p.detach().clone();savedopt=copy.deepcopy(opt.state_dict());p.grad=torch.tensor(1.);opt.step()\nr=torch.nn.Parameter(savedp);resume=torch.optim.SGD([r],lr=.1,momentum=.9);resume.load_state_dict(savedopt);r.grad=torch.tensor(1.);resume.step();check(&#x27;optimizer state resumes same next update&#x27;,close(p,r))\n# VFY-09: deterministic tiny affine regression; corruption contrast + gradients/activations + replay.\nxs=torch.tensor([[-2.],[-1.],[0.],[1.],[2.]]);ys=2*xs+1\ndef train(y,detach=False):\n    m=torch.nn.Linear(1,1);torch.nn.init.zeros_(m.weight);torch.nn.init.zeros_(m.bias);o=torch.optim.SGD(m.parameters(),lr=.1,momentum=.2)\n    hist=[]\n    for _ in range(120):\n        o.zero_grad(set_to_none=True);out=m(xs);l=F.mse_loss(out,y)\n        if not detach:l.backward();o.step()\n        hist.append(l.item())\n    return m,o,hist\nm,o,h=train(ys);metrics[&#x27;overfit_initial&#x27;]=h[0];metrics[&#x27;overfit_final&#x27;]=h[-1]\ncheck(&#x27;one batch overfits known affine mapping&#x27;,h[-1]&lt;1e-12)\ncheck(&#x27;gradients exist and are finite&#x27;,all(p.grad is not None and torch.isfinite(p.grad).all() for p in m.parameters()))\ncheck(&#x27;predictions hand values finite&#x27;,torch.isfinite(m(xs)).all() and close(m(xs),ys))\n_,_,broken=train(ys,True);check(&#x27;detached training fault caught by loss floor&#x27;,broken[-1]&gt;1)\nshuffled=ys[torch.tensor([2,4,0,3,1])];_,_,sh=train(shuffled);metrics[&#x27;shuffled_final&#x27;]=sh[-1]\ncheck(&#x27;affine capacity cannot fit selected shuffled labels&#x27;,sh[-1]&gt;1)\nbn=torch.nn.BatchNorm1d(1);bn.train();before=bn.running_mean.clone();bn(xs+3);check(&#x27;BatchNorm train updates running state&#x27;,not torch.equal(before,bn.running_mean))\nbn.eval();before=bn.running_mean.clone();bn(xs+3);check(&#x27;BatchNorm eval preserves running state&#x27;,torch.equal(before,bn.running_mean))\ndrop=torch.nn.Dropout(.5);drop.eval();check(&#x27;Dropout eval identity&#x27;,torch.equal(drop(xs),xs))\ncheckpoint={&#x27;model&#x27;:copy.deepcopy(m.state_dict()),&#x27;optimizer&#x27;:copy.deepcopy(o.state_dict()),&#x27;rng&#x27;:torch.get_rng_state()}\nstream=io.BytesIO();torch.save(checkpoint,stream);stream.seek(0);checkpoint=torch.load(stream,weights_only=True)\ndef step(mm,oo):oo.zero_grad(set_to_none=True);F.mse_loss(mm(xs),ys+.1).backward();oo.step()\nstep(m,o);mr=torch.nn.Linear(1,1);orr=torch.optim.SGD(mr.parameters(),lr=.1,momentum=.2);mr.load_state_dict(checkpoint[&#x27;model&#x27;]);orr.load_state_dict(checkpoint[&#x27;optimizer&#x27;]);torch.set_rng_state(checkpoint[&#x27;rng&#x27;]);step(mr,orr)\ncheck(&#x27;model plus optimizer checkpoint next-step equality&#x27;,all(torch.equal(a,b) for a,b in zip(m.parameters(),mr.parameters())))\nresult={&#x27;framework&#x27;:torch.__version__,&#x27;device&#x27;:&#x27;CPU&#x27;,&#x27;dtype&#x27;:&#x27;float64 unless specified&#x27;,&#x27;seed&#x27;:9075,&#x27;passed&#x27;:len(checks),&#x27;checks&#x27;:checks,&#x27;metrics&#x27;:metrics,&#x27;limitations&#x27;:[&#x27;No GPU/backend parity&#x27;,&#x27;Tiny affine label-shuffle result is capacity-specific; a large net can memorize shuffled labels&#x27;,&#x27;No accuracy/generalization evidence on camera data&#x27;],&#x27;source_sha256&#x27;:hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest()}\nout=pathlib.Path(__file__).resolve().parents[2]/&#x27;project/testing-foundations/ai-results.json&#x27;;out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))\n</code></pre></details>",
    "prerequisites": [
      "vfy-fuzzing-and-recovery"
    ],
    "cards": [
      [
        "What is the first comparison before allclose?",
        "Exact expected shape and appropriate dtype/layout contract; avoid accidental broadcasting."
      ],
      [
        "Why both atol and rtol?",
        "Absolute tolerance covers values near zero; relative tolerance scales with magnitude. Budgets must reflect the algorithm and dtype."
      ],
      [
        "Compute the first unpadded output from[1,2;4,5] and[[1,0],[0,-1]]. Then evaluate the central difference of x² at3. Why is the same reasoning unsafe for ReLU at0?",
        "The convolution-like cross-correlation is1-5=-4. For x², central difference at3 is6 up to rounding. ReLU has no ordinary derivative at0; a symmetric difference gives0.5 while the framework may choose0, so this point must be handled by the specified subgradient convention."
      ]
    ],
    "quiz": {
      "q": "Why avoid ReLU0 in an ordinary finite-difference derivative check?",
      "options": [
        "It is a nondifferentiable point with a framework subgradient convention",
        "Its derivative is always exactly0.5",
        "Float64 guarantees a unique derivative"
      ],
      "answer": 0,
      "why": "Numerical differences and chosen subgradients answer different questions at a kink."
    },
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
    "scenarios": [
      {
        "id": "vfy-operator-numerics-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_operator_numerics.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){int x[3][3]={{1,2,3},{4,5,6},{7,8,9}};for(int y=0;y<2;++y){for(int c=0;c<2;++c)std::cout<<x[y][c]-x[y+1][c+1]<<' ';std::cout<<'\\n';}\n const double a=3,h=1e-4;const double numeric=((a+h)*(a+h)-(a-h)*(a-h))/(2*h);\n std::cout<<std::fixed<<std::setprecision(6)<<\"derivative=\"<<numeric<<\" analytic=\"<<2*a<<'\\n';\n std::cout<<\"near zero passes=\"<<(std::abs(1e-8)<=1e-7+1e-5*0.0)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "-4 -4 \n-4 -4 \nderivative=6.000000 analytic=6.000000\nnear zero passes=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A tiny hand-checkable tensor is often more useful than a huge random image. Check shape, dtype, layout, boundary behavior and values independently, then compare derivatives away from nondifferentiable points."
          },
          {
            "label": "Change",
            "detail": "Compute the first unpadded output from[1,2;4,5] and[[1,0],[0,-1]]. Then evaluate the central difference of x² at3. Why is the same reasoning unsafe for ReLU at0?"
          },
          {
            "label": "Reason",
            "detail": "The convolution-like cross-correlation is1-5=-4. For x², central difference at3 is6 up to rounding. ReLU has no ordinary derivative at0; a symmetric difference gives0.5 while the framework may choose0, so this point must be handled by the specified subgradient convention."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A tiny hand-checkable tensor is often more useful than a huge random image. Check shape, dtype, layout, boundary behavior and values independently, then compare derivatives away from nondifferentiable points."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Compute the first unpadded output from[1,2;4,5] and[[1,0],[0,-1]]. Then evaluate the central difference of x² at3. Why is the same reasoning unsafe for ReLU at0?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The convolution-like cross-correlation is1-5=-4. For x², central difference at3 is6 up to rounding. ReLU has no ordinary derivative at0; a symmetric difference gives0.5 while the framework may choose0, so this point must be handled by the specified subgradient convention."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-loss-and-optimizer-state",
    "number": "8",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-08",
    "title": "Test updates, not just decreasing loss",
    "subtitle": "Activations, loss derivatives, accumulation and resume",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-08 vfy-loss-and-optimizer-state Test updates, not just decreasing loss Activations, loss derivatives, accumulation and resume",
    "file": "vfy_loss_and_optimizer_state.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double w=2,v=0;const double lr=.1,momentum=.9;\n for(double g:{3.,0.}){v=momentum*v+g;w-=lr*v;std::cout<<std::fixed<<std::setprecision(3)<<\"gradient=\"<<g<<\" buffer=\"<<v<<\" w=\"<<w<<'\\n';}\n const double loss=std::log(2.0),grad=.5-1.;std::cout<<\"BCE=\"<<loss<<\" dlogit=\"<<grad<<'\\n';\n const double g1=-2.,g2=-18.;std::cout<<\"full mean gradient=\"<<(g1+g2)/2<<\" scaled accumulation=\"<<g1/2+g2/2<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>An optimizer is a state machine. Verify forward values, gradients, update equations, state, frozen parameters and resume. Zero gradient and no gradient can behave differently.</p>",
    "understand": "<h3>The moving cart analogy</h3><p>Momentum resembles a moving cart: removing the current push does not instantly stop it. Optimizer momentum is a mathematical state, not literal physics, but the analogy explains why a zero current gradient can still change a parameter. Check parameters and internal state after each tiny update; a lower loss alone can hide the wrong update rule.</p><h3>Known activation and loss values</h3><p>Sigmoid(0)=0.5 and tanh(0)=0. For binary cross entropy from a zero logit with target1, loss=log(2) and derivative with respect to the logit=-0.5. Check logits-versus-probabilities contracts; applying sigmoid before a logits loss changes the computation. Include extreme logits with stable implementations, invalid targets/shapes, reduction sum versus mean and weights. ReLU tests should distinguish smooth regions from its specified behavior at zero.</p><h3>SGD and Adam by hand</h3><p>With parameter2, gradient3 and learning rate0.1, ordinary SGD gives1.7. Momentum0.9 carries first buffer3 into the next zero-gradient step as2.7, so the next parameter is1.43. For Adam’s first step with initial zero moments, bias corrections recover gradient3 and squared-gradient9; update is0.1*3/(3+epsilon). Later updates require the actual step index, first and second moments. Changing epsilon placement or omitting bias correction changes the algorithm.</p><h3>Zero, None and freezing</h3><p>In the exercised PyTorch SGD behavior, gradientNone skips a parameter, whereas a zero tensor can still allow momentum or weight decay to act. Setting requires_grad false alone is not a complete freeze procedure if a stale gradient remains; clear it and review optimizer membership/state. Test the frozen parameter value after the step. For AdamW, decoupled weight decay has distinct semantics from adding an L2 term to the loss; specify which contract is intended.</p><h3>Accumulation and scale</h3><p>Two equal-size microbatch mean losses need weighting to match one full-batch mean. Accumulate each microbatch sum divided by the total number of samples, or scale equal-size means by the number of microbatches. Unequal final microbatches require sample-aware weights. Clear gradients at the intended boundary, not inside every accumulation step. Mixed precision adds loss scaling, overflow detection and skipped updates; do not assume the CPU float64 demonstration validates that separate path.</p><h3>Checkpoint the complete update state</h3><p>Save model parameters plus optimizer moments/step counters and scheduler/scaler state when used. Preserve RNG and data position for deterministic replay where supported. The native checks compare the next SGD momentum update after restoring state, not merely equal saved weights. An inference-only weights file can be correct for deployment while being insufficient for exact training continuation. Validate resume by comparing the next input, loss, gradients and updated parameters.</p>",
    "deep": "<h3>The moving cart analogy</h3><p>Momentum resembles a moving cart: removing the current push does not instantly stop it. Optimizer momentum is a mathematical state, not literal physics, but the analogy explains why a zero current gradient can still change a parameter. Check parameters and internal state after each tiny update; a lower loss alone can hide the wrong update rule.</p><h3>Known activation and loss values</h3><p>Sigmoid(0)=0.5 and tanh(0)=0. For binary cross entropy from a zero logit with target1, loss=log(2) and derivative with respect to the logit=-0.5. Check logits-versus-probabilities contracts; applying sigmoid before a logits loss changes the computation. Include extreme logits with stable implementations, invalid targets/shapes, reduction sum versus mean and weights. ReLU tests should distinguish smooth regions from its specified behavior at zero.</p><h3>SGD and Adam by hand</h3><p>With parameter2, gradient3 and learning rate0.1, ordinary SGD gives1.7. Momentum0.9 carries first buffer3 into the next zero-gradient step as2.7, so the next parameter is1.43. For Adam’s first step with initial zero moments, bias corrections recover gradient3 and squared-gradient9; update is0.1*3/(3+epsilon). Later updates require the actual step index, first and second moments. Changing epsilon placement or omitting bias correction changes the algorithm.</p><h3>Zero, None and freezing</h3><p>In the exercised PyTorch SGD behavior, gradientNone skips a parameter, whereas a zero tensor can still allow momentum or weight decay to act. Setting requires_grad false alone is not a complete freeze procedure if a stale gradient remains; clear it and review optimizer membership/state. Test the frozen parameter value after the step. For AdamW, decoupled weight decay has distinct semantics from adding an L2 term to the loss; specify which contract is intended.</p><h3>Accumulation and scale</h3><p>Two equal-size microbatch mean losses need weighting to match one full-batch mean. Accumulate each microbatch sum divided by the total number of samples, or scale equal-size means by the number of microbatches. Unequal final microbatches require sample-aware weights. Clear gradients at the intended boundary, not inside every accumulation step. Mixed precision adds loss scaling, overflow detection and skipped updates; do not assume the CPU float64 demonstration validates that separate path.</p><h3>Checkpoint the complete update state</h3><p>Save model parameters plus optimizer moments/step counters and scheduler/scaler state when used. Preserve RNG and data position for deterministic replay where supported. The native checks compare the next SGD momentum update after restoring state, not merely equal saved weights. An inference-only weights file can be correct for deployment while being insufficient for exact training continuation. Validate resume by comparing the next input, loss, gradients and updated parameters.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>Start w=2,lr0.1,momentum0.9. Apply g=3 then g=0. Predict w twice. Repeat the second step with gradientNone. Which values must a resume checkpoint keep?</p><details><summary>Worked answer</summary><p>First w=1.7. With buffer3, the zero-gradient step uses2.7 and gives1.43. GradientNone skips this parameter in the exercised SGD implementation, leaving1.7. Resume needs the parameter, momentum buffer and optimizer configuration/state; a fuller training job also needs RNG, data position and scheduler/scaler state.</p></details><h3>Native companion: ai_checks.py</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Actual CPU PyTorch checks with independent tiny numeric references. No dataset/model download.&quot;&quot;&quot;\nimport copy, json, math, pathlib, hashlib, io\nimport torch\nimport torch.nn.functional as F\ntorch.set_num_threads(1); torch.manual_seed(9075); torch.use_deterministic_algorithms(True)\ntorch.set_default_dtype(torch.float64)\nchecks=[];metrics={}\ndef check(name,ok):\n    if not bool(ok): raise AssertionError(name)\n    checks.append(name)\ndef close(a,b):return torch.allclose(torch.as_tensor(a),torch.as_tensor(b),atol=1e-9,rtol=1e-7)\n# VFY-07: independent hand convolution, border, shape, stride, derivative and invalid input.\nx=torch.arange(1.,10.).reshape(1,1,3,3);k=torch.tensor([[[[1.,0.],[0.,-1.]]]])\ncheck(&#x27;conv hand oracle four values -4&#x27;,close(F.conv2d(x,k),torch.full((1,1,2,2),-4.)))\ncheck(&#x27;conv stride2 shape/value&#x27;,close(F.conv2d(x,k,stride=2),torch.tensor([[[[-4.]]]])))\ncheck(&#x27;conv zero padding top-left -1&#x27;,F.conv2d(x,k,padding=1)[0,0,0,0]==-1)\ncheck(&#x27;noncontiguous transpose equals contiguous copy&#x27;,close(F.conv2d(x.transpose(2,3),k),F.conv2d(x.transpose(2,3).contiguous(),k)))\ncheck(&#x27;max pool hand9&#x27;,F.max_pool2d(x,3).item()==9)\ncheck(&#x27;average pool hand5&#x27;,F.avg_pool2d(x,3).item()==5)\ncheck(&#x27;min pooling via negated max hand1&#x27;,(-F.max_pool2d(-x,3)).item()==1)\ncheck(&#x27;float32 parity with explicit tolerance&#x27;,torch.allclose(F.conv2d(x.float(),k.float()).double(),F.conv2d(x,k),atol=1e-6,rtol=1e-5))\nz=torch.tensor([-1.,2.],requires_grad=True)\ncheck(&#x27;smooth composite gradcheck float64&#x27;,torch.autograd.gradcheck(lambda a:torch.sigmoid(a).sum(),(z,)))\nq=torch.tensor(0.,requires_grad=True);F.relu(q).backward();check(&#x27;ReLU framework subgradient0 not differentiability proof&#x27;,q.grad.item()==0)\ncheck(&#x27;NaN propagates and must fail finite gate&#x27;,not torch.isfinite(F.conv2d(x*float(&#x27;nan&#x27;),k)).all())\ntry:F.conv2d(x,k.to(torch.int64));bad=False\nexcept RuntimeError:bad=True\ncheck(&#x27;dtype mismatch raises&#x27;,bad)\ncheck(&#x27;float64 underflow observed as zero&#x27;, (torch.tensor(1e-300)*torch.tensor(1e-300)).item()==0)\ncheck(&#x27;float64 overflow caught by finite gate&#x27;,not torch.isfinite(torch.tensor(1e308)*torch.tensor(1e308)))\n# VFY-08: hand activations/loss/update; state, zero-vs-none, freeze, accumulate, resume.\ncheck(&#x27;sigmoid0 hand0.5&#x27;,torch.sigmoid(torch.tensor(0.)).item()==.5)\ncheck(&#x27;tanh0 hand0&#x27;,torch.tanh(torch.tensor(0.)).item()==0)\ns=torch.tensor(0.,requires_grad=True);torch.sigmoid(s).backward();check(&#x27;sigmoid derivative0 hand0.25&#x27;,s.grad.item()==.25)\nt=torch.tensor(0.,requires_grad=True);torch.tanh(t).backward();check(&#x27;tanh derivative0 hand1&#x27;,t.grad.item()==1)\nlogit=torch.tensor(0.,requires_grad=True);loss=F.binary_cross_entropy_with_logits(logit,torch.tensor(1.));loss.backward()\ncheck(&#x27;BCE log2 and derivative minus0.5&#x27;,abs(loss.item()-math.log(2))&lt;1e-12 and logit.grad.item()==-.5)\np=torch.nn.Parameter(torch.tensor(2.));opt=torch.optim.SGD([p],lr=.1,momentum=.9);p.grad=torch.tensor(3.);opt.step()\ncheck(&#x27;SGD first step hand1.7&#x27;,abs(p.item()-1.7)&lt;1e-12)\np.grad=torch.tensor(0.);opt.step();check(&#x27;zero gradient still momentum hand1.43&#x27;,abs(p.item()-1.43)&lt;1e-12)\nold=p.item();p.grad=None;opt.step();check(&#x27;None gradient skips SGD parameter&#x27;,p.item()==old)\nadam_p=torch.nn.Parameter(torch.tensor(2.));adam=torch.optim.Adam([adam_p],lr=.1,eps=1e-8);adam_p.grad=torch.tensor(3.);adam.step()\ncheck(&#x27;Adam bias corrected first step hand&#x27;,abs(adam_p.item()-(2-.1*3/(3+1e-8)))&lt;1e-12)\ndef grad(micro):\n    w=torch.tensor(1.,requires_grad=True);xs=torch.tensor([1.,3.]);ys=torch.tensor([2.,6.])\n    if micro:\n        for a,b in zip(xs,ys):((w*a-b)**2/2).backward()\n    else:((w*xs-ys)**2).mean().backward()\n    return w.grad\ncheck(&#x27;scaled microbatch accumulation equals full mean&#x27;,close(grad(True),grad(False)))\nfrozen=torch.nn.Parameter(torch.tensor(2.));freezeopt=torch.optim.SGD([frozen],lr=.1);frozen.grad=torch.tensor(4.);frozen.requires_grad_(False);frozen.grad=None;freezeopt.step();check(&#x27;freeze clears stale gradient&#x27;,frozen.item()==2)\nsavedp=p.detach().clone();savedopt=copy.deepcopy(opt.state_dict());p.grad=torch.tensor(1.);opt.step()\nr=torch.nn.Parameter(savedp);resume=torch.optim.SGD([r],lr=.1,momentum=.9);resume.load_state_dict(savedopt);r.grad=torch.tensor(1.);resume.step();check(&#x27;optimizer state resumes same next update&#x27;,close(p,r))\n# VFY-09: deterministic tiny affine regression; corruption contrast + gradients/activations + replay.\nxs=torch.tensor([[-2.],[-1.],[0.],[1.],[2.]]);ys=2*xs+1\ndef train(y,detach=False):\n    m=torch.nn.Linear(1,1);torch.nn.init.zeros_(m.weight);torch.nn.init.zeros_(m.bias);o=torch.optim.SGD(m.parameters(),lr=.1,momentum=.2)\n    hist=[]\n    for _ in range(120):\n        o.zero_grad(set_to_none=True);out=m(xs);l=F.mse_loss(out,y)\n        if not detach:l.backward();o.step()\n        hist.append(l.item())\n    return m,o,hist\nm,o,h=train(ys);metrics[&#x27;overfit_initial&#x27;]=h[0];metrics[&#x27;overfit_final&#x27;]=h[-1]\ncheck(&#x27;one batch overfits known affine mapping&#x27;,h[-1]&lt;1e-12)\ncheck(&#x27;gradients exist and are finite&#x27;,all(p.grad is not None and torch.isfinite(p.grad).all() for p in m.parameters()))\ncheck(&#x27;predictions hand values finite&#x27;,torch.isfinite(m(xs)).all() and close(m(xs),ys))\n_,_,broken=train(ys,True);check(&#x27;detached training fault caught by loss floor&#x27;,broken[-1]&gt;1)\nshuffled=ys[torch.tensor([2,4,0,3,1])];_,_,sh=train(shuffled);metrics[&#x27;shuffled_final&#x27;]=sh[-1]\ncheck(&#x27;affine capacity cannot fit selected shuffled labels&#x27;,sh[-1]&gt;1)\nbn=torch.nn.BatchNorm1d(1);bn.train();before=bn.running_mean.clone();bn(xs+3);check(&#x27;BatchNorm train updates running state&#x27;,not torch.equal(before,bn.running_mean))\nbn.eval();before=bn.running_mean.clone();bn(xs+3);check(&#x27;BatchNorm eval preserves running state&#x27;,torch.equal(before,bn.running_mean))\ndrop=torch.nn.Dropout(.5);drop.eval();check(&#x27;Dropout eval identity&#x27;,torch.equal(drop(xs),xs))\ncheckpoint={&#x27;model&#x27;:copy.deepcopy(m.state_dict()),&#x27;optimizer&#x27;:copy.deepcopy(o.state_dict()),&#x27;rng&#x27;:torch.get_rng_state()}\nstream=io.BytesIO();torch.save(checkpoint,stream);stream.seek(0);checkpoint=torch.load(stream,weights_only=True)\ndef step(mm,oo):oo.zero_grad(set_to_none=True);F.mse_loss(mm(xs),ys+.1).backward();oo.step()\nstep(m,o);mr=torch.nn.Linear(1,1);orr=torch.optim.SGD(mr.parameters(),lr=.1,momentum=.2);mr.load_state_dict(checkpoint[&#x27;model&#x27;]);orr.load_state_dict(checkpoint[&#x27;optimizer&#x27;]);torch.set_rng_state(checkpoint[&#x27;rng&#x27;]);step(mr,orr)\ncheck(&#x27;model plus optimizer checkpoint next-step equality&#x27;,all(torch.equal(a,b) for a,b in zip(m.parameters(),mr.parameters())))\nresult={&#x27;framework&#x27;:torch.__version__,&#x27;device&#x27;:&#x27;CPU&#x27;,&#x27;dtype&#x27;:&#x27;float64 unless specified&#x27;,&#x27;seed&#x27;:9075,&#x27;passed&#x27;:len(checks),&#x27;checks&#x27;:checks,&#x27;metrics&#x27;:metrics,&#x27;limitations&#x27;:[&#x27;No GPU/backend parity&#x27;,&#x27;Tiny affine label-shuffle result is capacity-specific; a large net can memorize shuffled labels&#x27;,&#x27;No accuracy/generalization evidence on camera data&#x27;],&#x27;source_sha256&#x27;:hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest()}\nout=pathlib.Path(__file__).resolve().parents[2]/&#x27;project/testing-foundations/ai-results.json&#x27;;out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))\n</code></pre></details>",
    "prerequisites": [
      "vfy-operator-numerics"
    ],
    "cards": [
      [
        "Why can a frozen parameter move?",
        "A stale gradient or optimizer state/decay policy can still act unless the freeze procedure clears/excludes it as required."
      ],
      [
        "Why is loss decreasing not enough?",
        "An incorrect gradient or update can still decrease an easy loss. Compare exact tiny updates to independent equations."
      ],
      [
        "Start w=2,lr0.1,momentum0.9. Apply g=3 then g=0. Predict w twice. Repeat the second step with gradientNone. Which values must a resume checkpoint keep?",
        "First w=1.7. With buffer3, the zero-gradient step uses2.7 and gives1.43. GradientNone skips this parameter in the exercised SGD implementation, leaving1.7. Resume needs the parameter, momentum buffer and optimizer configuration/state; a fuller training job also needs RNG, data position and scheduler/scaler state."
      ]
    ],
    "quiz": {
      "q": "Why can zero gradient still move a momentum-SGD parameter?",
      "options": [
        "All optimizers ignore zero gradients",
        "The momentum buffer can remain nonzero",
        "Zero and None always mean the same thing"
      ],
      "answer": 1,
      "why": "The current gradient is only one input to a stateful update."
    },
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
    "scenarios": [
      {
        "id": "vfy-loss-and-optimizer-state-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_loss_and_optimizer_state.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double w=2,v=0;const double lr=.1,momentum=.9;\n for(double g:{3.,0.}){v=momentum*v+g;w-=lr*v;std::cout<<std::fixed<<std::setprecision(3)<<\"gradient=\"<<g<<\" buffer=\"<<v<<\" w=\"<<w<<'\\n';}\n const double loss=std::log(2.0),grad=.5-1.;std::cout<<\"BCE=\"<<loss<<\" dlogit=\"<<grad<<'\\n';\n const double g1=-2.,g2=-18.;std::cout<<\"full mean gradient=\"<<(g1+g2)/2<<\" scaled accumulation=\"<<g1/2+g2/2<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "gradient=3.000 buffer=3.000 w=1.700\ngradient=0.000 buffer=2.700 w=1.430\nBCE=0.693 dlogit=-0.500\nfull mean gradient=-10.000 scaled accumulation=-10.000\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "An optimizer is a state machine. Verify forward values, gradients, update equations, state, frozen parameters and resume. Zero gradient and no gradient can behave differently."
          },
          {
            "label": "Change",
            "detail": "Start w=2,lr0.1,momentum0.9. Apply g=3 then g=0. Predict w twice. Repeat the second step with gradientNone. Which values must a resume checkpoint keep?"
          },
          {
            "label": "Reason",
            "detail": "First w=1.7. With buffer3, the zero-gradient step uses2.7 and gives1.43. GradientNone skips this parameter in the exercised SGD implementation, leaving1.7. Resume needs the parameter, momentum buffer and optimizer configuration/state; a fuller training job also needs RNG, data position and scheduler/scaler state."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "An optimizer is a state machine. Verify forward values, gradients, update equations, state, frozen parameters and resume. Zero gradient and no gradient can behave differently."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Start w=2,lr0.1,momentum0.9. Apply g=3 then g=0. Predict w twice. Repeat the second step with gradientNone. Which values must a resume checkpoint keep?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "First w=1.7. With buffer3, the zero-gradient step uses2.7 and gives1.43. GradientNone skips this parameter in the exercised SGD implementation, leaving1.7. Resume needs the parameter, momentum buffer and optimizer configuration/state; a fuller training job also needs RNG, data position and scheduler/scaler state."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vfy-training-sanity",
    "number": "9",
    "path": 5,
    "subject": "testing",
    "topic": "VFY-09",
    "title": "Prove the training loop can learn",
    "subtitle": "One-batch overfit, labels, gradients, modes and checkpoints",
    "time": "30 min",
    "tag": "Testing · Evidence and oracles",
    "keywords": "VFY-09 vfy-training-sanity Prove the training loop can learn One-batch overfit, labels, gradients, modes and checkpoints",
    "file": "vfy_training_sanity.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::array<double,5>x{{-2,-1,0,1,2}};double w=0,b=0;const double lr=.1;\n for(int step=0;step<=100;++step){double loss=0,dw=0,db=0;for(double a:x){double e=w*a+b-(2*a+1);loss+=e*e/5;dw+=2*e*a/5;db+=2*e/5;}\n if(step==0||step==10||step==100)std::cout<<std::fixed<<std::setprecision(6)<<\"step=\"<<step<<\" loss=\"<<loss<<\" w=\"<<w<<\" b=\"<<b<<'\\n';\n if(step<100){w-=lr*dw;b-=lr*db;}}\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Before a long run, prove a tiny known problem can learn. Inspect data, labels, activations, gradients and updates. Check train/eval behavior and checkpoint replay; keep training sanity separate from generalization.</p>",
    "understand": "<h3>Test the workshop before the factory</h3><p>A small assembly trial reveals missing tools before a full production run. Similarly, train one fixed, tiny, learnable batch with augmentation and other unnecessary variability disabled. If it cannot fit, investigate data, loss, gradient flow and optimizer wiring before buying more compute. A successful tiny fit establishes that this setup can optimize this problem; it does not establish useful performance on unseen driving scenes.</p><h3>A measurable tiny task</h3><p>Use inputs-2,-1,0,1,2 and target y=2x+1. A linear model with weight and bias can represent the mapping exactly. From zero parameters the mean squared loss is9. With the supplied CPU float64 SGD setup, the native script checks final loss below1e-12 and predictions against hand values. The portable C++ model separately implements full-batch gradient descent so learners can change learning rate and step count and see actual output.</p><h3>Observe the complete learning path</h3><p>Inspect the actual batch and targets after transforms, then activation ranges, finite loss, nonmissing gradients, finite gradient norms and parameter deltas. A detached prediction or an accidental no-grad region can disconnect learning. A parameter excluded from the optimizer can have valid gradients but never update. A huge gradient can indicate a scaling bug; a zero gradient can be legitimate saturation, a dead ReLU, cancellation or a wiring defect. Diagnose context rather than treating every zero as failure.</p><h3>Label shuffle and leakage</h3><p>The companion deliberately permutes targets into a mapping a one-dimensional affine model cannot fit, producing a nonzero loss floor. That contrast is capacity-specific. A large network may memorize randomly shuffled labels, so shuffled training loss near zero is not itself evidence of leakage. Unexpectedly high held-out performance after an appropriate label-randomization control is more suspicious. Preserve sample/scene identity across splits and keep adjacent-video leakage for the dedicated dataset-validation topic.</p><h3>Train versus eval and reproducibility</h3><p>BatchNorm training updates running statistics; evaluation normally uses stored statistics. Dropout changes behavior between training and evaluation. eval() does not itself disable gradient recording; no_grad() does not itself switch all modules to evaluation behavior. Seed generators, record framework/device/configuration and enable supported deterministic algorithms when debugging. Reproducibility is bounded by versions, platforms and operations; a fixed seed alone is not a universal guarantee.</p><h3>Resume and deliberate breakage</h3><p>The native script checks finite gradients, BatchNorm state changes, Dropout evaluation identity, a deliberately detached training loop with a high loss floor, and next-step equality after restoring model and optimizer state. A real job may additionally need sampler position, worker seeds, scheduler, scaler and RNG states. Reproduce a known failure intentionally, then restore the correct pipeline and retain the regression. Passing these sanity checks is the beginning of model validation, not a claim of ADAS accuracy.</p>",
    "deep": "<h3>Test the workshop before the factory</h3><p>A small assembly trial reveals missing tools before a full production run. Similarly, train one fixed, tiny, learnable batch with augmentation and other unnecessary variability disabled. If it cannot fit, investigate data, loss, gradient flow and optimizer wiring before buying more compute. A successful tiny fit establishes that this setup can optimize this problem; it does not establish useful performance on unseen driving scenes.</p><h3>A measurable tiny task</h3><p>Use inputs-2,-1,0,1,2 and target y=2x+1. A linear model with weight and bias can represent the mapping exactly. From zero parameters the mean squared loss is9. With the supplied CPU float64 SGD setup, the native script checks final loss below1e-12 and predictions against hand values. The portable C++ model separately implements full-batch gradient descent so learners can change learning rate and step count and see actual output.</p><h3>Observe the complete learning path</h3><p>Inspect the actual batch and targets after transforms, then activation ranges, finite loss, nonmissing gradients, finite gradient norms and parameter deltas. A detached prediction or an accidental no-grad region can disconnect learning. A parameter excluded from the optimizer can have valid gradients but never update. A huge gradient can indicate a scaling bug; a zero gradient can be legitimate saturation, a dead ReLU, cancellation or a wiring defect. Diagnose context rather than treating every zero as failure.</p><h3>Label shuffle and leakage</h3><p>The companion deliberately permutes targets into a mapping a one-dimensional affine model cannot fit, producing a nonzero loss floor. That contrast is capacity-specific. A large network may memorize randomly shuffled labels, so shuffled training loss near zero is not itself evidence of leakage. Unexpectedly high held-out performance after an appropriate label-randomization control is more suspicious. Preserve sample/scene identity across splits and keep adjacent-video leakage for the dedicated dataset-validation topic.</p><h3>Train versus eval and reproducibility</h3><p>BatchNorm training updates running statistics; evaluation normally uses stored statistics. Dropout changes behavior between training and evaluation. eval() does not itself disable gradient recording; no_grad() does not itself switch all modules to evaluation behavior. Seed generators, record framework/device/configuration and enable supported deterministic algorithms when debugging. Reproducibility is bounded by versions, platforms and operations; a fixed seed alone is not a universal guarantee.</p><h3>Resume and deliberate breakage</h3><p>The native script checks finite gradients, BatchNorm state changes, Dropout evaluation identity, a deliberately detached training loop with a high loss floor, and next-step equality after restoring model and optimizer state. A real job may additionally need sampler position, worker seeds, scheduler, scaler and RNG states. Reproduce a known failure intentionally, then restore the correct pipeline and retain the regression. Passing these sanity checks is the beginning of model validation, not a claim of ADAS accuracy.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/testing-foundations/README.md\">Open the practical companion</a> for native C++, diagnostic and CPU PyTorch exercises with explicit execution limits. The visual explains a fixed model; edited C++ executes separately. Native diagnostic and AI results identify the actual host tools, versions and unsupported paths.</p></div><h3>Predict → modify → verify</h3><p>Set the portable learning rate to0 and predict the final loss and parameters. Restore0.1, then explain why a high-capacity CNN fitting shuffled training labels does not prove data leakage.</p><details><summary>Worked answer</summary><p>With learning rate0, weight and bias remain0 and MSE remains9. Restoring a suitable rate learns w≈2,b≈1. A high-capacity model can memorize arbitrary training labels; leakage claims require the held-out protocol, sample provenance and appropriate controls.</p></details><h3>Native companion: ai_checks.py</h3><p>Run outside the browser compiler. Read the companion README for dependencies, commands, expected failures and recorded execution limits.</p><details><summary>Inspect the native source</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Actual CPU PyTorch checks with independent tiny numeric references. No dataset/model download.&quot;&quot;&quot;\nimport copy, json, math, pathlib, hashlib, io\nimport torch\nimport torch.nn.functional as F\ntorch.set_num_threads(1); torch.manual_seed(9075); torch.use_deterministic_algorithms(True)\ntorch.set_default_dtype(torch.float64)\nchecks=[];metrics={}\ndef check(name,ok):\n    if not bool(ok): raise AssertionError(name)\n    checks.append(name)\ndef close(a,b):return torch.allclose(torch.as_tensor(a),torch.as_tensor(b),atol=1e-9,rtol=1e-7)\n# VFY-07: independent hand convolution, border, shape, stride, derivative and invalid input.\nx=torch.arange(1.,10.).reshape(1,1,3,3);k=torch.tensor([[[[1.,0.],[0.,-1.]]]])\ncheck(&#x27;conv hand oracle four values -4&#x27;,close(F.conv2d(x,k),torch.full((1,1,2,2),-4.)))\ncheck(&#x27;conv stride2 shape/value&#x27;,close(F.conv2d(x,k,stride=2),torch.tensor([[[[-4.]]]])))\ncheck(&#x27;conv zero padding top-left -1&#x27;,F.conv2d(x,k,padding=1)[0,0,0,0]==-1)\ncheck(&#x27;noncontiguous transpose equals contiguous copy&#x27;,close(F.conv2d(x.transpose(2,3),k),F.conv2d(x.transpose(2,3).contiguous(),k)))\ncheck(&#x27;max pool hand9&#x27;,F.max_pool2d(x,3).item()==9)\ncheck(&#x27;average pool hand5&#x27;,F.avg_pool2d(x,3).item()==5)\ncheck(&#x27;min pooling via negated max hand1&#x27;,(-F.max_pool2d(-x,3)).item()==1)\ncheck(&#x27;float32 parity with explicit tolerance&#x27;,torch.allclose(F.conv2d(x.float(),k.float()).double(),F.conv2d(x,k),atol=1e-6,rtol=1e-5))\nz=torch.tensor([-1.,2.],requires_grad=True)\ncheck(&#x27;smooth composite gradcheck float64&#x27;,torch.autograd.gradcheck(lambda a:torch.sigmoid(a).sum(),(z,)))\nq=torch.tensor(0.,requires_grad=True);F.relu(q).backward();check(&#x27;ReLU framework subgradient0 not differentiability proof&#x27;,q.grad.item()==0)\ncheck(&#x27;NaN propagates and must fail finite gate&#x27;,not torch.isfinite(F.conv2d(x*float(&#x27;nan&#x27;),k)).all())\ntry:F.conv2d(x,k.to(torch.int64));bad=False\nexcept RuntimeError:bad=True\ncheck(&#x27;dtype mismatch raises&#x27;,bad)\ncheck(&#x27;float64 underflow observed as zero&#x27;, (torch.tensor(1e-300)*torch.tensor(1e-300)).item()==0)\ncheck(&#x27;float64 overflow caught by finite gate&#x27;,not torch.isfinite(torch.tensor(1e308)*torch.tensor(1e308)))\n# VFY-08: hand activations/loss/update; state, zero-vs-none, freeze, accumulate, resume.\ncheck(&#x27;sigmoid0 hand0.5&#x27;,torch.sigmoid(torch.tensor(0.)).item()==.5)\ncheck(&#x27;tanh0 hand0&#x27;,torch.tanh(torch.tensor(0.)).item()==0)\ns=torch.tensor(0.,requires_grad=True);torch.sigmoid(s).backward();check(&#x27;sigmoid derivative0 hand0.25&#x27;,s.grad.item()==.25)\nt=torch.tensor(0.,requires_grad=True);torch.tanh(t).backward();check(&#x27;tanh derivative0 hand1&#x27;,t.grad.item()==1)\nlogit=torch.tensor(0.,requires_grad=True);loss=F.binary_cross_entropy_with_logits(logit,torch.tensor(1.));loss.backward()\ncheck(&#x27;BCE log2 and derivative minus0.5&#x27;,abs(loss.item()-math.log(2))&lt;1e-12 and logit.grad.item()==-.5)\np=torch.nn.Parameter(torch.tensor(2.));opt=torch.optim.SGD([p],lr=.1,momentum=.9);p.grad=torch.tensor(3.);opt.step()\ncheck(&#x27;SGD first step hand1.7&#x27;,abs(p.item()-1.7)&lt;1e-12)\np.grad=torch.tensor(0.);opt.step();check(&#x27;zero gradient still momentum hand1.43&#x27;,abs(p.item()-1.43)&lt;1e-12)\nold=p.item();p.grad=None;opt.step();check(&#x27;None gradient skips SGD parameter&#x27;,p.item()==old)\nadam_p=torch.nn.Parameter(torch.tensor(2.));adam=torch.optim.Adam([adam_p],lr=.1,eps=1e-8);adam_p.grad=torch.tensor(3.);adam.step()\ncheck(&#x27;Adam bias corrected first step hand&#x27;,abs(adam_p.item()-(2-.1*3/(3+1e-8)))&lt;1e-12)\ndef grad(micro):\n    w=torch.tensor(1.,requires_grad=True);xs=torch.tensor([1.,3.]);ys=torch.tensor([2.,6.])\n    if micro:\n        for a,b in zip(xs,ys):((w*a-b)**2/2).backward()\n    else:((w*xs-ys)**2).mean().backward()\n    return w.grad\ncheck(&#x27;scaled microbatch accumulation equals full mean&#x27;,close(grad(True),grad(False)))\nfrozen=torch.nn.Parameter(torch.tensor(2.));freezeopt=torch.optim.SGD([frozen],lr=.1);frozen.grad=torch.tensor(4.);frozen.requires_grad_(False);frozen.grad=None;freezeopt.step();check(&#x27;freeze clears stale gradient&#x27;,frozen.item()==2)\nsavedp=p.detach().clone();savedopt=copy.deepcopy(opt.state_dict());p.grad=torch.tensor(1.);opt.step()\nr=torch.nn.Parameter(savedp);resume=torch.optim.SGD([r],lr=.1,momentum=.9);resume.load_state_dict(savedopt);r.grad=torch.tensor(1.);resume.step();check(&#x27;optimizer state resumes same next update&#x27;,close(p,r))\n# VFY-09: deterministic tiny affine regression; corruption contrast + gradients/activations + replay.\nxs=torch.tensor([[-2.],[-1.],[0.],[1.],[2.]]);ys=2*xs+1\ndef train(y,detach=False):\n    m=torch.nn.Linear(1,1);torch.nn.init.zeros_(m.weight);torch.nn.init.zeros_(m.bias);o=torch.optim.SGD(m.parameters(),lr=.1,momentum=.2)\n    hist=[]\n    for _ in range(120):\n        o.zero_grad(set_to_none=True);out=m(xs);l=F.mse_loss(out,y)\n        if not detach:l.backward();o.step()\n        hist.append(l.item())\n    return m,o,hist\nm,o,h=train(ys);metrics[&#x27;overfit_initial&#x27;]=h[0];metrics[&#x27;overfit_final&#x27;]=h[-1]\ncheck(&#x27;one batch overfits known affine mapping&#x27;,h[-1]&lt;1e-12)\ncheck(&#x27;gradients exist and are finite&#x27;,all(p.grad is not None and torch.isfinite(p.grad).all() for p in m.parameters()))\ncheck(&#x27;predictions hand values finite&#x27;,torch.isfinite(m(xs)).all() and close(m(xs),ys))\n_,_,broken=train(ys,True);check(&#x27;detached training fault caught by loss floor&#x27;,broken[-1]&gt;1)\nshuffled=ys[torch.tensor([2,4,0,3,1])];_,_,sh=train(shuffled);metrics[&#x27;shuffled_final&#x27;]=sh[-1]\ncheck(&#x27;affine capacity cannot fit selected shuffled labels&#x27;,sh[-1]&gt;1)\nbn=torch.nn.BatchNorm1d(1);bn.train();before=bn.running_mean.clone();bn(xs+3);check(&#x27;BatchNorm train updates running state&#x27;,not torch.equal(before,bn.running_mean))\nbn.eval();before=bn.running_mean.clone();bn(xs+3);check(&#x27;BatchNorm eval preserves running state&#x27;,torch.equal(before,bn.running_mean))\ndrop=torch.nn.Dropout(.5);drop.eval();check(&#x27;Dropout eval identity&#x27;,torch.equal(drop(xs),xs))\ncheckpoint={&#x27;model&#x27;:copy.deepcopy(m.state_dict()),&#x27;optimizer&#x27;:copy.deepcopy(o.state_dict()),&#x27;rng&#x27;:torch.get_rng_state()}\nstream=io.BytesIO();torch.save(checkpoint,stream);stream.seek(0);checkpoint=torch.load(stream,weights_only=True)\ndef step(mm,oo):oo.zero_grad(set_to_none=True);F.mse_loss(mm(xs),ys+.1).backward();oo.step()\nstep(m,o);mr=torch.nn.Linear(1,1);orr=torch.optim.SGD(mr.parameters(),lr=.1,momentum=.2);mr.load_state_dict(checkpoint[&#x27;model&#x27;]);orr.load_state_dict(checkpoint[&#x27;optimizer&#x27;]);torch.set_rng_state(checkpoint[&#x27;rng&#x27;]);step(mr,orr)\ncheck(&#x27;model plus optimizer checkpoint next-step equality&#x27;,all(torch.equal(a,b) for a,b in zip(m.parameters(),mr.parameters())))\nresult={&#x27;framework&#x27;:torch.__version__,&#x27;device&#x27;:&#x27;CPU&#x27;,&#x27;dtype&#x27;:&#x27;float64 unless specified&#x27;,&#x27;seed&#x27;:9075,&#x27;passed&#x27;:len(checks),&#x27;checks&#x27;:checks,&#x27;metrics&#x27;:metrics,&#x27;limitations&#x27;:[&#x27;No GPU/backend parity&#x27;,&#x27;Tiny affine label-shuffle result is capacity-specific; a large net can memorize shuffled labels&#x27;,&#x27;No accuracy/generalization evidence on camera data&#x27;],&#x27;source_sha256&#x27;:hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest()}\nout=pathlib.Path(__file__).resolve().parents[2]/&#x27;project/testing-foundations/ai-results.json&#x27;;out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))\n</code></pre></details>",
    "prerequisites": [
      "vfy-loss-and-optimizer-state"
    ],
    "cards": [
      [
        "Does eval() turn off autograd?",
        "No. Module behavior and gradient recording are distinct controls."
      ],
      [
        "What if gradients are finite but parameters never change?",
        "Inspect optimizer parameter membership, learning rate, skipped-step logic and whether step() is reached."
      ],
      [
        "What does one-batch overfit establish?",
        "The selected model/loop can fit that small task; it does not establish generalization or safety."
      ],
      [
        "Set the portable learning rate to0 and predict the final loss and parameters. Restore0.1, then explain why a high-capacity CNN fitting shuffled training labels does not prove data leakage.",
        "With learning rate0, weight and bias remain0 and MSE remains9. Restoring a suitable rate learns w≈2,b≈1. A high-capacity model can memorize arbitrary training labels; leakage claims require the held-out protocol, sample provenance and appropriate controls."
      ]
    ],
    "quiz": {
      "q": "What does a successful one-batch overfit show?",
      "options": [
        "The deployed ADAS model is safe",
        "The model will generalize to new cameras",
        "This setup can optimize the tiny chosen task"
      ],
      "answer": 2,
      "why": "It is a training-pipeline sanity check with a deliberately narrow inference."
    },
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
    "scenarios": [
      {
        "id": "vfy-training-sanity-trace",
        "title": "Follow the checked calculation",
        "file": "vfy_training_sanity.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::array<double,5>x{{-2,-1,0,1,2}};double w=0,b=0;const double lr=.1;\n for(int step=0;step<=100;++step){double loss=0,dw=0,db=0;for(double a:x){double e=w*a+b-(2*a+1);loss+=e*e/5;dw+=2*e*a/5;db+=2*e/5;}\n if(step==0||step==10||step==100)std::cout<<std::fixed<<std::setprecision(6)<<\"step=\"<<step<<\" loss=\"<<loss<<\" w=\"<<w<<\" b=\"<<b<<'\\n';\n if(step<100){w-=lr*dw;b-=lr*db;}}\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "step=0 loss=9.000000 w=0.000000 b=0.000000\nstep=10 loss=0.011822 w=1.987907 b=0.892626\nstep=100 loss=0.000000 w=2.000000 b=1.000000\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Before a long run, prove a tiny known problem can learn. Inspect data, labels, activations, gradients and updates. Check train/eval behavior and checkpoint replay; keep training sanity separate from generalization."
          },
          {
            "label": "Change",
            "detail": "Set the portable learning rate to0 and predict the final loss and parameters. Restore0.1, then explain why a high-capacity CNN fitting shuffled training labels does not prove data leakage."
          },
          {
            "label": "Reason",
            "detail": "With learning rate0, weight and bias remain0 and MSE remains9. Restoring a suitable rate learns w≈2,b≈1. A high-capacity model can memorize arbitrary training labels; leakage claims require the held-out protocol, sample provenance and appropriate controls."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Before a long run, prove a tiny known problem can learn. Inspect data, labels, activations, gradients and updates. Check train/eval behavior and checkpoint replay; keep training sanity separate from generalization."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Set the portable learning rate to0 and predict the final loss and parameters. Restore0.1, then explain why a high-capacity CNN fitting shuffled training labels does not prove data leakage."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "With learning rate0, weight and bias remain0 and MSE remains9. Restoring a suitable rate learns w≈2,b≈1. A high-capacity model can memorize arbitrary training labels; leakage claims require the held-out protocol, sample provenance and appropriate controls."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; sanitizers, OS tracing and framework APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  }
]);
