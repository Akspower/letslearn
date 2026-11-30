# C++ deeper-exercise and browser verification

This is evidence for a targeted improvement pass, not a declaration that the entire C++ curriculum is complete.

## Passed

- Added deeper guided exercises to six existing lessons: C linkage, CMake targets, optimizer contracts, contention/reclamation, template forwarding, and queue shutdown. Three new native source examples cover bounded queues, immutable shared snapshots, and constrained checked arithmetic.
- Five positive native runs (C++17/20 as applicable) with strict warnings and UBSan; three expected C++20 compilation failures. See `deeper-exercise-results.json`.
- CMake 4.4.4 executed Debug and Release configure/build/CTest/install. Both installed prefixes were moved, producer build trees removed, and independent C consumers configured, built and tested. C clients also linked and ran with static/shared libraries. Boundary checks remain active in Release. See `toolchain-gap-results.json`.
- Final automated suite: 39/39 passed, including local-asset packaging and toolchain trace consistency regressions.
- Chrome local HTTP preview: all 40 C++ routes rendered a title and code editor with no undefined heading.
- Actual browser C++17 example printed `host adapter -> core: 100`; edited C++20 program read stdin 14 and printed `edited 42`. An undeclared identifier produced actual diagnostics. Stop cancelled an active request. Reset restored supplied source.
- Fixed a real UI defect: four new C++ lessons were falling through to an unrelated neural-network lab with an undefined title. They now have appropriate three-step traces; an unknown lab also has a safe generic fallback.
- At 360/390/768/1024-pixel iframe widths, five views each (home, C++ subject, CMake lesson, reclamation lesson, progress) showed document scrollWidth equal to clientWidth. Content viewport widths were 345/375/753/1009 because of scrollbars. This checks page-level overflow, not every possible internal element or physical phone.
- Mobile CMake lesson: deep explanation, trace advance, correct quiz feedback, reset code and navigation drawer worked. Light/dark views visually inspected. Notes survived a browser reload; the temporary test note was then removed. Restored deep explanation, trace advance and quiz feedback were rechecked successfully.

## Explicitly unverified

- Direct `file://` opening: attempted and rejected by the cloud browser URL security policy, which permits HTTP/HTTPS only. No workaround used. No offline-runtime pass claimed.
- Airplane-mode cold opening, file-origin Blob-worker behavior, Safari/Firefox, macOS/Windows and physical mobile devices.
- Target boards, cross toolchains, hazard/epoch reclamation, contention timings, race-sanitizer coverage and complete broad-topic mastery.

## Offline release procedure still required

On a supported local desktop browser, extract the ZIP, disconnect network, then open index.html directly. Visit a lesson that has not been opened before; load the compiler, edit its source, run with stdin, trigger a diagnostic and stop a run. Reload and verify notes/theme; test backup export/import. Record browser/version/OS and exact failures. External reference links are intentionally online. HTTP-preview success and packaged-asset checks do not replace this procedure.

Broad acceptance stays at 6/34 C++ topic groups. Lesson availability is 40 C++ lessons; total website lesson count is 55. No progress gates were promoted on the basis of this targeted pass alone.
