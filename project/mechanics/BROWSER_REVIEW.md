# Mechanics browser verification

Current reconstructed files were inspected in the managed HTTP preview with a desktop Chromium viewport of 1363 CSS pixels.

- Subject page shows 49 AI lessons and 15/36 fully reviewed topics.
- Opened all five new companion routes and verified their expected headings. Deep-mode worked answers are present for autodiff, gradient routes and losses.
- Activation dropdown changed to Hard swish; slider index 40 selects x=−2. Observed value −0.333333 and derivative −0.166667. Two labelled plots render. The default SiLU sample shows derivative .5 near zero.
- Optimizer changed to Nesterov, coordinate 1, update 3. Observed parameter −1.91377 and supplied gradients −.7, .5, .1.
- Theme control switched to dark (its accessible action changed to Switch to light theme), then back to light. Screenshots inspected for the light-mode layout; this is not a complete dark-theme contrast audit.
- All five routes had document scroll width 1348 at viewport width 1363: no horizontal document overflow in this desktop check.
- Browser review caught unescaped less-than signs in the hard-activation interval. The authoring block renderer now escapes text. Reopened page and verified the full “−3<x<3” paragraph is visible. A regression assertion checks the escaped interval in shipped content.
- Found an inherited misleading export-parity headline and corrected it to “Verify deployment parity after graph transformations.” This wording change does not accept AI-33 or establish backend parity.
- Captured console error entries were browser-extension metadata messages, not application-origin exceptions. This limited inspection is not a guarantee that every route has no error.

Limits: no direct-file/offline test (deferred by user), no mobile/touch matrix, no screen-reader audit and no fresh browser compiler execution. All five new programs did execute through shipped Clang/Wasm under Node, recorded separately. The numeric explorers display recorded framework data; they do not execute Python in the page. Screenshots are QA evidence outside the project archive.
