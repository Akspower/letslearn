# Camera and ISP completion: primary references and evidence boundaries

All lesson prose, examples and visuals are original teaching material. References supply definitions and mechanisms, not evidence that any physical board was tested.

| Topic | Primary reference | Used for |
|---|---|---|
| Supporting measurements | [TI sensing](https://www.ti.com/technologies/sensing.html), [current-sensing approaches](https://training-dev.ti.com/en-us/technologies/current-sensing-solutions) | Transducer choices, shunt versus magnetic current measurement; numerical thresholds are invented teaching fixtures |
| Camera bring-up | [Linux camera-sensor documentation](https://docs.kernel.org/driver-api/media/camera-sensor.html), [V4L2 userspace API](https://docs.kernel.org/userspace-api/media/v4l/v4l2.html) | Clock, power and capture concepts; no device-specific startup sequence or measured transport rate |
| Characterization | [EMVA 1288 linear](https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf), [general](https://www.emva.org/wp-content/uploads/EMVA1288General_4.0Release.pdf) | Controlled noise/linearity measurements and assumptions; toy references are not an EMVA-compliant characterization |
| Message contracts | [REP 103](https://www.ros.org/reps/rep-0103.html), [REP 105](https://www.ros.org/reps/rep-0105.html) | Units and coordinate/frame context; the lesson's small message schema and validity policy are explicitly custom |
| RAW packing | [V4L2 packed Bayer10](https://docs.kernel.org/userspace-api/media/v4l/pixfmt-srggb10p.html) | Four high-byte samples plus a combined low-bit byte in a named format; not all vendor RAW10 layouts |
| Color and HDR | [W3C color conversion reference](https://www.w3.org/TR/css-color-4/#color-conversion-code), [OpenCV color conversions](https://docs.opencv.org/4.12.0/d8/d01/group__imgproc__color__conversions.html) | Linear versus encoded color and conversion context; the W3C page is a living specification/draft reference, not an assertion of finalized draft status |
| Image quality | [OpenCV filtering tutorial](https://docs.opencv.org/4.12.0/d4/d13/tutorial_py_filtering.html), EMVA references above | Filtering assumptions and measurement context; no real-image SSIM score or GPU benchmark |

The native implementation uses NumPy, not OpenCV's demosaicing/filter API. OpenCV links are conceptual/API references, not evidence that those library operations were executed. The constant-patch bilinear fixture verifies all four Bayer parities only in the interior. HDR normalization excludes values at zero or full scale under the declared policy; real reliability weighting and motion alignment require further evidence. Browser controls use live JavaScript arithmetic and explicitly separate it from recorded CPU results and editable C++ execution.

Current evidence: `native-results.json`, `build-log.txt`, `wasm-check.txt`, `node-tests.txt` and `content-check.txt` in this directory; fixture and shipped compiler result JSON files are one directory above. The inventory checks source/example equality across the entire site. Broad browser, offline and hardware verification remain separate states.
