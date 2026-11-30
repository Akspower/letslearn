# Focused AI deployment browser review

Reviewed the managed local HTTP preview in Chrome at a 1348-pixel document viewport. This is not a file:// or offline-network check.

- Home AI card displays 70 lessons. Subject → topics33–36 → base/companion links work. Topic cards show four accepted gates and the teaching/CPU execution boundaries.
- Runtime parity table displays batches1/7/64, finite intermediate/output errors, opset17, CPUExecutionProvider and train/test counts1347/450.
- Quantization explorer: accuracy/file size, rounding/saturation and FP16/BF16 options all update rendered tables. Actual PTQ INT8 and fake-quant float QAT are labeled separately. Saturation endpoints−128/127 and FP16 infinity remain visible.
- Compression explorer: teacher, distilled student, zeroed dense weights and rank-eight factors each update the selected nonzero/file/p95 fields and recorded sample chart. Shared table exposes accuracy losses. No automatic speedup claim.
- Voice explorer: audio peak440Hz/STFT[201,11], CTC mass0.609/loss0.495937, multilingual tokens/cache640bytes/top-p indices0,1, and all three labeled retrieval results update through the selector.
- Document scroll width and viewport width both1348 at the voice lesson; no horizontal page overflow there. Compression screenshot shows readable explanation, navigation, variant table and plotted evidence in the light theme.

Screenshot: project/deployment/browser-review.jpg. This focused pass does not claim full mobile, dark theme, accessibility, every lesson, or direct-file/offline verification. The four new programs separately passed the shipped Clang/Wasm runner; this pass did not click the compiler UI again.
