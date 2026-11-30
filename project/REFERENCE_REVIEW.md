# Reference intake — 2 November 2026

Two new uploads were reviewed as idea sources, after the original 25-upload intake (22 distinct documents). The total reference intake is now 27 uploads, 24 distinct documents and 1,839 pages across the distinct documents. This is an inventory count, not a claim of a line-by-line audit.

| New reference | Pages | Review performed |
|---|---:|---|
| CPP_Interview_and_Systems_Masterbook.pdf | 152 | Contents/orientation; targeted pages 26, 54, 55, 94, 120 and 146; representative page rendering |
| OpenCL_OpenGL_From_First_Principles.pdf | 241 | Contents/preface; targeted PDF pages 89, 97, 106, 191, 198 and 238; representative page rendering |

Full text was extracted for navigation, but only the listed sections and representative layouts were examined closely. No PDF is redistributed in the site. The content and experiments in this first release are original work authored before these two uploads arrived; the intake sharpens the next blocks rather than claiming that a whole new book has already been implemented.

## Ideas carried forward

- From the C++ reference: classify behavior before predicting output; connect type, owner, lifetime and cost; make stride and extent explicit; distinguish an ABI illustration from a language guarantee; trace construction and virtual dispatch stage by stage.
- From the GPU reference: teach indexing spatially; distinguish group barriers, atomics, command events and host/device completion; expose data-layout contracts; compare correct fallback paths with interop paths; treat measurement and capability checks as part of the example.
- Strengthen the website beyond a reading reference: editable values and code, prediction-before-run questions, immediately visible intermediate states, numerical fixtures, revision layers and connected capstones.

## Cautions retained in authoring

The books' reported compiler/hardware checks are their own statements, not checks reproduced for this site. Their version labels and performance measurements must be independently verified before being used in a target-specific lesson. The GPU sample's map branch uses a blocking map, so a blanket claim that the submission function never waits must not be carried into a new lesson without separating that branch. No benchmark or board support claim should be inferred from a diagram or one working machine.

The new inputs reinforce existing C++ and GPUX groups. They do not replace the broader camera/ISP, ADAS, AI, Linux, testing, networking, ROS, simulation and board plan.
