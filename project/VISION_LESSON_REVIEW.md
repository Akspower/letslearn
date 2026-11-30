# Image-to-model block: acceptance and verification

## Accepted content groups

Four gates each are accepted for ISP-04, AI-01, AI-18 and AI-19. This adds 16 checks to baseline 1: 56/968 (5.8%), comprising 40 content checks and 16 functional checks. All 12 whole-product acceptance checks remain open. Seventeen lessons are available; lesson count is not the progress denominator.

- **ISP-04:** linear RGB/UYVY/NV12 storage, per-plane addressing, row padding, chroma sharing, matrix/range separation, crop-phase and ownership boundaries, numeric normalization connection. Worked address diagrams, independent sample conversion, bounded C++ source, rejection checks, failure diagnosis and revision are present.
- **AI-01:** scalar/vector/matrix/tensor rank and axes; shape versus element strides; dtype/device/payload; views, reshape, transpose and aliasing; correct versus wrong-axis broadcasting; NCHW/NHWC, channel order and normalization. A whole-coordinate permutation check, actual C++ transpose alias and explicit broadcast failure/silent-wrong-axis cases support the explanation.
- **AI-18:** cross-correlation versus mathematical convolution, 1D/2D/3D reasoning, filter banks, geometry, groups, depthwise/pointwise/spatially separable versus depthwise separable operations, receptive-field/jump recurrence and MAC/weight accounting. The interactive 2D model exposes every product and running sum. Independent scatter/gather comparisons and native edited geometry establish its implemented subset.
- **AI-19:** max/average/global/adaptive/min comparisons, selected-output backward routing, ties, padding denominators, indices and lossy unpooling, Lp/stochastic concepts and strided-convolution comparison. Tests cover actual values, first-winner ties, adaptive overlaps and gradients away from nondifferentiable ties. Lp/stochastic are conceptual comparisons, not implemented operators.

**AI-20 remains partial and earns no new gate credit.** Its lesson explains sampling, resize conventions, aliasing, interpolation, letterbox inversion and connections to transposed convolution/pixel shuffle. The executable subset is nearest, half-pixel bilinear, exact 2x box reduction and letterbox arithmetic. General-ratio area, bicubic, full transposed-convolution and pixel-shuffle labs still need implementation and verification.

## Evidence

- `tests/vision-engine.test.cjs`: ten new test groups. 336 address selections, 522 convolution configurations compared to an independent scatter reference, 384 finite-difference gradient coordinates, full tensor permutation coordinates, broadcast failures, color endpoints, aliasing, letterbox round trips and invalid inputs.
- `project/vision-native-results.json`: 18 native CPU checks. Five exact-output examples in C++17/C++20; three edited convolution configurations; checkerboard phase, normalization mean, neutral chroma and tie edits; rejected unsafe integer input magnitudes. Warnings/pedantic checks are errors.
- `project/vision-compiler-results.json`: all five examples match expected output using the shipped Clang worker. The final bounded convolution source was rechecked after adding the input magnitude guard.
- The full 24-group numerical/curriculum test run passes, including source-text equality between downloadable files and editable lesson data. That check caught a temporary source/data mismatch during the guard edit; it was corrected before packaging.
- Chrome UI: convolution channel/group/stride controls yield 72 weights and 648 MACs; advancing a product preserves keyboard focus. Actual browser execution produces a 3x3 output; editing stride from two to one produces 5x5 with 1,800 MACs. The visual and editor are independent, explicitly described models.
- UI pooling include-padding produces -1 and gradient sum .25 at the corner. Adaptive mode produces the requested shape and disables irrelevant controls. Nearest phase flip gives mean 1; exact area reduction restores .5 and locks its supported output size. NHWC changes strides while preserving the selected value. UYVY selection gives offsets 15,14,16.
- Five lesson routes fit 360/768-pixel frames (345/753 CSS pixels with scrollbars). All five also fit at 360 pixels with dark theme and 21px reading size. These are browser-frame checks, not physical-device or complete accessibility certification.

## Sources and scope boundaries

Primary sources are linked in each lesson: Linux media format/color documentation; ONNX Conv, AveragePool, MaxPool and Resize operator specifications; PyTorch view/broadcast/convolution/adaptive-pooling documentation; OpenCV DNN preprocessing; original stochastic-pooling, convolution-arithmetic and sub-pixel-convolution research. Research performance numbers are not inherited as this project's measurements.

The original teaching models are deliberately bounded. Layouts are linear 8-bit/even-dimension examples. Color conversion does not implement a complete color-management or chroma-reconstruction pipeline. Convolution uses synthetic integer data, zero bias and explicit symmetric padding; pooling uses floor sizing and dilation one. Floating-point derivative tests avoid max/min ties. No native framework, camera, CUDA/OpenCL, board or performance claim follows from a CPU model passing.

No public deployment, direct file:// cross-browser validation or final product acceptance is claimed. User PDFs are not bundled. The project remains one integrated final-delivery workstream.
