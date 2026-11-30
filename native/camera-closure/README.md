# Cameras and ISP: measurement to image quality

Run from the website root:

```sh
python3 native/camera-closure/verify.py
python3 project/camera-closure/build.py
node tests/cpp-compiler.test.cjs camera-closure
npm test
node project/review/load.cjs
node project/review/write_report.cjs
```

Python uses NumPy; the authoring builder uses g++ with C++17. The website itself does not require Python or g++: it retains the bundled compiler and static scripts. The compiler command executes that shipped Clang/Wasm worker in Node. It is not browser or direct-file QA.

The verifier fixes seed 1414, records environment/source SHA-256 and fails immediately on an incorrect reference calculation. Its 67 named checks include shunt power, RTD approximation, hysteresis/debounce, audio RMS, camera payload versus memory traffic, pair-difference noise, photon-transfer gain, message fault replay, packed Bayer10, padded rows, CFA parity, constant-patch bilinear interpolation, white balance/color matrix, sRGB, exposure-normalized HDR, sharpening and temporal filtering. Some checks validate many inputs, such as 1,000 randomized RAW10 round trips; these do not inflate the named-check count.

The Python references and browser controls are separate implementations. The browser panels recompute small synthetic models, while the characterization panel explicitly labels the recorded independent-noise results. Every new lesson supplies original editable C++ with a checked expected stdout, a worked exercise and a limited analogy.

## Reusable characterization protocol

Copy this checklist into a measurement record before collecting real data. Record the actual values; leave unknown fields unknown.

| Record | Required detail |
|---|---|
| Device and chain | Sensor/module revision, lens, filters, serializer/receiver, firmware/driver, raw format, width/height, pitch, bit depth |
| Operating point | Exposure, analog/digital gain, frame rate, crop/binning, black offset, ISP stages enabled/disabled, temperatures and warm-up state |
| Reference and setup | Stable target/illumination, distance/angle, reference instrument/calibration, dark enclosure or flat field, rig repeatability |
| Acquisition | Raw frame pairs at each operating point, repetition count, saturation exclusion, dropped-frame log, capture and receive clock domains |
| Noise analysis | Per-frame mean, centered pair-difference variance/2, static spatial pattern separately, population/sample normalization, uncertainty and rejected pixels |
| Linearity/PTC | Mean versus exposure/known illumination, variance versus mean in a justified linear range, conversion-gain units, residual plots and excluded clipping/noise-floor regions |
| Geometry/focus | Target coverage, held-out poses, distortion/intrinsics/extrinsics, reprojection units, focus/MTF method and processing settings |
| Color/HDR | Target/reference illuminant, white balance/CCM revisions, transfer/domain, exposure alignment, clipping masks, motion/ghosting evidence |
| Timing/thermal | Trigger meaning, capture timestamps, offset/jitter/drift definition, warm-up/load trajectory, repetitions and reference clock |
| Decision | Requirement, measured value/uncertainty, pass/fail rationale, known limitations, raw-data location and exact software configuration |

Use the relevant EMVA procedure when making an EMVA claim. These teaching experiments omit calibrated optical flux, environmental qualification and a complete compliant measurement procedure. The four-pixel pair-difference panel is deliberately deterministic; independence assumptions are exercised by the separate seeded experiment. The flat-field correction uses a known synthetic target, not a real shading calibration. Constant-color demosaicing does not establish performance at edges.

## Exercises with decisive outcomes

1. Double the camera frame rate. Active payload and memory traffic both double; overhead and achievable link rate still require device documentation.
2. Increase fixed spatial pattern in the pair-difference panel. The centered difference variance stays unchanged. Increase temporal amplitude: it rises quadratically.
3. Inject an old calibration with sequence 100, then a valid sequence 11. The first message is rejected without blocking the second.
4. Change each RAW10 sample's two low bits. Only its two-bit field in byte four changes, while its high byte changes only at multiples of four.
5. Replace the synthetic CCM with identity and predict the output before compiling. White balance still applies; an sRGB curve alone is not color correction.
6. Clip every HDR exposure. The answer becomes unknown, not black or a fabricated radiance.
7. Reduce temporal alpha. Stationary independent-noise variance falls but step response gets slower. A reset changes the model and invalidates the simple stationary variance formula during resets.

Hardware, unseen physical images, full EMVA characterization, real lens MTF, production HDR, GPU/board performance and road safety validation remain outside this batch. Broad browser/layout and offline checks remain deferred by the delivery policy.
