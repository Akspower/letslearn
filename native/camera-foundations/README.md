# Sensor and camera foundations: six-topic CPU companion

The recorded run uses Python3 and NumPy2.3.5 with seed714. All inputs are synthetic; no camera, ADC, LiDAR, radar, IMU, GNSS receiver or external dataset is required. C++17 examples run on host g++ and the bundled Clang/Wasm compiler.

```bash
python3 -m pip install numpy==2.3.5
python3 native/camera-foundations/verify.py
python3 project/camera-foundations/build.py
node --test tests/camera-foundations.test.cjs
node tests/cpp-compiler.test.cjs camera-foundations
```

## Executed reference experiments

- SEN-01: fitted pressure transfer function, independent held-out levels, uncertainty Jacobian by finite differences, covariance budget, first-order response and biased-but-repeatable readings.
- SEN-02: ideal mid-bin quantizer, half-LSB error bound, uniform-phase quantization variance, cosine alias pair, ppm accumulation and motion/time mismatch.
- SEN-03: seeded Poisson charge plus Gaussian read noise, gain/SNR calculation, rolling/global timing, exposure blur, Bayer cell labels and ideal log-intensity threshold events.
- SEN-04: known-camera synthetic intrinsics fit, a separate held-out projected grid, principal-point residual injection, FOV/DOF and modulation arithmetic. This is not calibration on unseen real images or an optical MTF measurement.
- SEN-05: coherent synthetic FMCW beat signal through NumPy FFT, recovered bin/range, optical/ultrasonic round-trip arithmetic, Doppler, bandwidth resolution and wrapped indirect-ToF distance.
- SEN-06: specific force/gravity convention, time-stepped acceleration bias integration, gyro/tilt error, encoder distance and differential-drive increments. The differential-drive model is not a generic passenger-car model.

The six C++ programs expose small meaningful calculations for editing; native NumPy tests use independent matrix/statistical/signal references where appropriate. Browser controls calculate the stated small model live and do not rerun recorded CPU experiments.

## Modify and explain

1. Raise pressure scale uncertainty while keeping ADC width fixed. Error grows with pressure; more bits do not remove scale bias.
2. Lower ADC bits and then overdrive the input. Quantization grows first; saturation is a different loss of information.
3. Switch rolling to global exposure while retaining a long exposure. Row skew vanishes in the toy; blur remains.
4. Change aperture and the acceptable blur criterion separately. DOF is criterion-dependent; neither slider proves actual lens sharpness.
5. Change indirect-ToF modulation frequency. The ambiguity interval changes; a wrapped return is not uniquely resolved range.
6. Double the duration of a constant acceleration bias. Velocity error doubles and position error quadruples under the declared model.

## Evidence boundaries

No physical sensor specifications are inferred from these fixtures. The hypothetical pressure transfer curve is not the linked accelerometer's datasheet. Real calibration, trigger jitter, optical/spectral characterization, environmental robustness and board performance need separate evidence. Existing ISP-04 pixel-format acceptance and the original SEN-04 focal-length lesson are retained. Broad browser/release and direct-file/offline checks remain deferred per project/FAST_DELIVERY.md.
