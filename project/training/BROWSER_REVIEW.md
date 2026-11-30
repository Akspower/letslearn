# Focused interactive review

Reviewed current reconstructed source in the managed HTTP preview using Chrome. This is not direct-file/offline QA.

- Dashboard displayed 66 AI lessons; new lesson routes opened from the subject list.
- Checkpoint explorer: complete restoration displayed identical losses at updates 5–8. Omitting optimizer state changed update 6 onward; table and curve changed together.
- Metrics explorer: classification table showed AUC .75, AP .833333, Brier .158125 and two-bin ECE .0875. COCO mode displayed .834983 AP/AP50 and the absent-class policy. Calibration mode showed separate fit/test NLL and temperature 2.571506.
- Learning explorer: contrastive curve fell from 1.475146 to .218884. Masked reconstruction showed separate held-out error .000031. Pseudo-label audit retained IDs 0,2,3 with audited precision .666667 and query selection 0,2.
- A screenshot of the checkpoint lesson showed readable text, chart, controls and numeric table. Document width and viewport width were both 1348 CSS pixels: no document-level horizontal overflow at this viewport.

This is focused control/layout QA, not a complete accessibility, mobile, dark-theme or release audit. Native and shipped-compiler verification are separate evidence.
