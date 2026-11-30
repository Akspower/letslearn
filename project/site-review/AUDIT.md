# Fieldwork website audit

All 234 planned teaching groups across 14 subjects have published lessons. Open the extracted `index.html` to study. Chapter evidence and remaining product work are in the [network review](../networks-foundations/AUDIT.md) and [handover](../../ANTIGRAVITY_START_HERE.md).

## Results

| Area | Checked result |
|---|---|
| Navigation and content | 278 lessons, 234 groups, 6 paths and 5 projects. All 305 prerequisite links resolved, with no cycle. |
| Lesson UI | 834 reading-depth views, 278 responsive experiments and 809 quiz choices per tested viewport. The render audit found no missing local link, unresponsive experiment or horizontal page overflow. |
| Revision | 1158 cards checked. Each displayed question and answer matched its lesson. |
| C++ execution | 292 distinct source/standard pairs compiled and ran with the local Clang/Wasm worker and g++ (Debian 14.2.0-19) 14.2.0. Source files matched the editor and the stdout matched accepted results. |
| Study workflows | Keyboard search, an edited compile, compiler cancellation and recovery, local notes, theme switching, video playback, malformed backup rejection and fresh-profile restoration. |
| Reflow and accessibility | 66 axe scans across two themes and widths. No violations under the rules exercised. Six large-font/reflow configurations covered 536 layouts per configuration. Whole-product manual accessibility acceptance remains open. |
| Local video | VP8, 160 × 96, 15 fps, two seconds. All 30 frames decoded. Browser playback, seek, pause and end-of-stream passed. |
| Hosting subpath | 14 subject deep links and 437 requests at `/courses/fieldwork/`. All observed resources stayed within the subpath or used local data/blob URLs. |
| Regression suites | 262 integrated Node tests and 1372 route/template renders passed. The earlier C++ contract and five-case testing-foundations CTest results are retained for their unchanged native projects. |

## File-opening matrix

| Browser on Linux | Viewport widths in CSS pixels | Routes per width | End-to-end checks |
|---|---|---:|---:|
| Chrome 158.0.8127.88 | 1366, 360 | 814 | 52 |
| Chromium 158.0.8127.0 | 1280, 390, 320, 768, 1024, 1440 | 814 | 52 |
| Firefox 153.0 | 1366, 375 | 814 | 52 |

## Fixes found through testing

- The mobile study pages could scroll sideways on long sensor and protocol names. The initial run also found one affected desktop topic. Topic titles now use readable names, technical scope text wraps, and the full scope remains available on the chapter page.
- Two learning paths showed an empty-state message despite having lessons. All six paths now derive their starting points from their published topics. Algorithms, ISP, perception, boards, ROS and system design have explicit path coverage.
- Opening Experiments displayed 264 cards at once. The index now opens by subject and chapter. Search shows twelve results initially, prioritizes matching titles and supports additional results by keyboard.
- Changing reading depth used to discard compiler output, standard input and quiz feedback. The control now updates only the explanation. Tab and Shift+Tab work in the source editor and Escape dismisses search after a query has been typed.
- Revision could swallow inequality expressions during HTML parsing. Prompts and answers now render as literal text. The revision selector uses lesson names to distinguish entries.
- A scenario could lose its filename across reload, and import could lose reading-depth preferences or reject a valid large backup. A shared restore path handles current and older study records.
- The ONNX parity viewer now lets the learner inspect recorded batches of 1, 7 and 64 independently. The selected GPU work-item table can receive keyboard focus. The primary home button has readable contrast in both themes. The author credit is in the footer, clear of lesson controls.
- Firefox could load the clip metadata and stall at the first frame. The small, silent clip now preloads when its deep-reading section opens. Both browser engines exercised playback through the end.
- Three algorithm lessons had empty reading lists. The timestamp window, interval merging and topological sorting lessons now link to relevant sources. The interval proof now states precisely what happens with empty input. Six broken reading destinations and four unreliable mirrors were replaced.

## Teaching content checked against observable results

| Subject | Groups with lessons | A worked check |
|---|---:|---|
| C++ and algorithms | 34/34 | The ordered timestamp example produced counts 1, 2, 3, 3, 2 and checked 5,465 windows against a reference. The contract harness also required nine invalid programs to be rejected. |
| Linux and architecture | 21/21 | Regression tests cover address translation, scheduling, locking and queue behavior. The diagnostics example distinguishes an open-call error from on-CPU sampling and scheduler wake-to-run delay. |
| Engineering mathematics | 6/6 | A vector of norm 5 normalized to (0.6, 0.8). The homogeneous transform applied translation to a point and omitted it for a direction. |
| Cameras, sensors and ISP | 14/14 | A 6.4 mm sensor width and 4 mm rectilinear focal length give a horizontal field of view of 77.32°. At 10 m, the forward-plane width is 16 m. |
| Computer vision and perception | 13/13 | The inverse-map example recovered (2, 1) after projection and reported the reference bilinear sample of 12.5. |
| AI and deep learning | 36/36 | The tiny network pooled to 0.25, predicted 0.125 and produced a bias gradient of −0.875. One SGD step gave weight 0.521875 and bias 0.0875. |
| GPU computing and graphics | 24/24 | The uneven dispatch covered all 91 logical items exactly once and identified 53 padding lanes. |
| Embedded boards | 6/6 | Four tightly packed 1920 × 1080 streams at 1.5 bytes/pixel and 30 fps give 373.248 MB/s of payload. The four-buffers-per-camera example allocates 49,766,400 bytes. |
| ROS and simulation | 7/7 | With history depth three, five sample arrivals retained 3, 4 and 5 and dropped two. |
| Networks and protocols | 14/14 | All protocol labs and downloadable programs have executed evidence. See [the networking audit](../networks-foundations/AUDIT.md). |
| Video and GStreamer | 10/10 | With a due time of 2.15 s, arrivals at 2.12 s and 2.18 s produced signed lateness of −30 ms and +30 ms. |
| Testing and validation | 19/19 | At threshold 0.5, the drive-split example produced one true positive, false positive, false negative and true negative. |
| Tools, Python and data | 26/26 | The electrical measurement example produced 8 W at 2 A and 4 V. Its cable example produced a 0.60 V drop and 1.80 W loss. |
| System design | 4/4 | The finite-queue example accounted for all 180 arrivals through 136 completions and 44 drops, with a modeled p95 frame age of 153 ms. |

These examples use the assumptions printed in their lessons. Board bandwidth, sensor response and timing results in teaching models need separate measurements on the target device. The independent numerical and behavioral regression cases are listed in [the integrated test output](node-tests.txt).

## References and loading

The content audit resolved 850 contextual citations to 661 exact URLs. The link check tracked 654 fragment-stripped destinations. The observed HTTP results were 200 × 637, 202 × 1, 403 × 12, 406 × 2, 418 × 1, 503 × 1. Rate limits, service gateways and other non-success replies are recorded in [references.json](references.json). External reading requires internet access.

The compiler loads on demand. The [browser workflow files](workflows-chrome.json) record machine-specific first-run measurements. Exact runtime and toolchain hashes are in [build-fingerprint.json](build-fingerprint.json).

## Release status and handover

The five recorded release checks cover offline Chrome, offline Firefox, repository subpaths, shipped media/loading, and learner-state backup recovery. The seven open release checks and four remaining product features are enumerated in [NEXT_STEPS.md](../NEXT_STEPS.md). This review covers the current teaching package on Linux hosts. Physical boards, other desktop operating systems and licensed hardware environments have their own evidence requirements.

## Reproduce the checks

The audit scripts are development tools. The website itself opens without them. From the extracted project root, these commands run the principal checks.

```sh
npm test
node project/site-review/check-evidence.cjs
node project/site-review/content.cjs
node project/site-review/compiler.cjs
CXX=c++ python3 project/site-review/native.py
python3 project/site-review/browser.py chromium 1280 390 320 768 1024 1440
python3 project/site-review/browser.py firefox 1366 375
python3 project/site-review/workflows.py chromium
python3 project/site-review/workflows.py firefox
python3 project/site-review/surfaces.py
```

The browser checks use Python Playwright and its browser installations. `FIELDWORK_CHROME` can select a local Chromium-family executable, and `FIELDWORK_SITE_ROOT` selects a different extracted copy. The media check also needs FFmpeg and ffprobe. For the accessibility checks, set `FIELDWORK_AXE` to a local axe-core distribution's `axe.min.js` and run `python3 project/site-review/accessibility.py`.

| Evidence | Files |
|---|---|
| Curriculum, code and teaching checks | [Inventory](content.json), [Wasm runs](compiler.json), [GCC runs](native.json), [C++ contracts](cpp-contracts.txt), [CTest](ctest.txt) |
| Browser routes and interfaces | [Chrome](browser-chrome.json), [Firefox](browser-firefox.json), [additional viewport runs](browser-chromium.json), [accessibility sample](accessibility.json) |
| Real user workflows | [Chrome](workflows-chrome.json), [Firefox](workflows-firefox.json), [Chromium](workflows-chromium.json), [focused worker and storage checks](../testing-closure/browser-results.json) |
| Reflow, video, diagram geometry and subpaths | [Measurements](surfaces.json), [template checks](templates.json), [pre-fix layout observations](before-layout.json) |
| Build identity | [Runtime file hashes](build-fingerprint.json) |

## Networking reproduction

[Native inputs and commands](../../native/networks-foundations/README.md) · [Observed host cases](../networks-foundations/host-results.json) · [Edited-input browser check](../networks-foundations/browser-results.json)
