# Browser review evidence

Environment: Chrome, local HTTP preview, desktop viewport approximately 1363×925. This is not offline/file-origin verification.

- Opened the AI subject overview: 37 lesson links and 36/36 topic groups with lessons; 3/36 fully reviewed.
- Visited all 37 AI lesson routes and selected Go deeper. Every route rendered a nonempty explanation, a C++ editor and a lab panel. No undefined heading or document-level horizontal overflow was observed at this viewport.
- Probability control: prevalence 1% showed 9 true flags and 99 false flags, precision 0.083333; changing to 10% showed 90 and 90, precision 0.5.
- GroupNorm control: choosing three groups showed an explicit divisibility error. Four groups produced four zero outputs for the declared four-channel, one-spatial-value-per-channel toy.
- Dataset integrity trace: Next step advanced to the train/validation set intersection and correctly identified leaked groups A and B.
- Dark theme: confirmed the root dark theme, dark computed background and readable lesson/control rendering. Light rendering was inspected before the switch.
- Actual default voice/generation C++ compilation in Chrome finished and printed probabilities 0.665241, 0.244728, 0.090031; top-p count 2; retained probabilities 0.731059, 0.268941; KV bytes 4096.
- Progress page rendered 222/968, 22.9%; the same-width document had no horizontal overflow.

A separate edited-temperature browser execution was attempted but its output was lost when the preview/session restarted during continuation. It is not counted as passed. The subsequent reconnection was blocked while acquiring the browser error page; no security bypass or alternate browser-control method was attempted. The shipped compiler fixture suite independently passed all 27 added/corrected examples under Node, including a focused rerun of the final formatting-only voice example.

Not checked in this pass: mobile viewport/zoom matrix, second browser, offline file opening, full keyboard/accessibility matrix, complete learner-state migration, actual framework training/export or hardware execution. These remain open in the release/topic ledgers; prior browser observations are not expanded into broader claims.
