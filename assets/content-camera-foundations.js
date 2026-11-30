window.STUDIO_DATA.lessons.push(...[
  {
    "id": "measurements-and-datasheets",
    "number": "1",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-01",
    "title": "A sensor reports a measurement, not unquestionable truth.",
    "subtitle": "Classification, transfer functions, uncertainty, drift and dynamic response.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-01 measurements-and-datasheets A sensor reports a measurement, not unquestionable truth. Classification, transfer functions, uncertainty, drift and dynamic response.",
    "file": "measurements_and_datasheets.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Reading{double value,sigma;};\nstd::optional<Reading> invert(double v,double a,double b,double sv,double sa,double sb){\n    for(double x:{v,a,b,sv,sa,sb})if(!std::isfinite(x))return std::nullopt;\n    if(a<=0||sv<0||sa<0||sb<0)return std::nullopt;\n    double x=(v-b)/a;\n    if(x<0||x>100)return std::nullopt; // declared calibrated pressure range\n    return Reading{x,std::sqrt(std::pow(sv/a,2)+std::pow(sb/a,2)+std::pow(x*sa/a,2))};\n}\nint main(){auto r=invert(2.5,.04,.5,.004,.0002,.002);\n    std::cout<<std::fixed<<std::setprecision(5)<<\"pressure_kPa \"<<r->value<<\" sigma_kPa \"<<r->sigma<<'\\n';\n    std::cout<<\"outside_range \"<<(!invert(5,.04,.5,.004,.0002,.002))<<'\\n';\n    std::cout<<\"step_at_tau \"<<1-std::exp(-1.)<<\" bandwidth_Hz \"<<1/(2*std::acos(-1.)*.02)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Name the physical quantity, units, transduction mechanism and output contract before choosing a sensor. Resolution is the smallest distinguishable step; precision describes spread; bias describes systematic offset. A large bit count does not establish accuracy. Include calibration, temperature, timing and mounting in the error budget.</p>",
    "understand": "<h3>Analogy: a ruler with a shifted zero</h3><p>A ruler with fine marks can repeatedly give the same wrong length when its zero is shifted. Fine marks illustrate resolution, repeated agreement illustrates precision, and the shifted zero illustrates bias. The analogy misses time behavior: real sensors also lag, drift and respond differently depending on their recent history.</p><h3>Classify by what is measured</h3><p>Optical sensors respond to radiation, inertial sensors to specific force/angular motion, magnetic sensors to fields, and pressure/temperature/acoustic sensors to other physical quantities. Separate contact from noncontact and self-emission from external illumination. Active ranging emits energy, while a passive RGB camera observes incident light; a powered electronic output does not make every sensing method active in that optical sense. Analog versus digital describes the interface, not whether the measurement is intrinsically accurate.</p><h3>Transduction and the signal chain</h3><p>A physical input becomes charge, voltage, resistance, capacitance, frequency or another measurable effect. Conditioning, amplification, filtering, conversion and firmware then form the reported value. A photodiode generates charge from absorbed photons; a capacitive MEMS structure detects displacement caused by force. Every stage adds scale, offset, bandwidth and error. A driver reporting a clean integer only proves transport and decoding worked; it does not prove the physical input was measured correctly.</p><h3>Transfer function, sensitivity and calibration</h3><p>For a local linear model y=a x+b, a is sensitivity with output/input units, and b is zero offset. Recover x=(y−b)/a only where the model is valid and a is nonzero. Our declared teaching sensor maps pressure0..100 kPa to0.5..4.5 V: a=.04 V/kPa. At2.5 V the estimate is50 kPa. Nonlinearity, cross-axis sensitivity and temperature coefficients require richer models or bounded residuals. Do not extrapolate beyond the calibrated operating range simply because the equation returns a number.</p><h3>Read a datasheet as a contract</h3><p>Record range, supply/reference, output coding, sensitivity, offset, typical versus guaranteed limits, temperature range, bandwidth, startup/settling, latency and conditions of the measurement. Full-scale percent error differs from percent-of-reading error. Absolute maximum ratings are survival boundaries, not recommended operating points. A quoted noise density needs an integration bandwidth; a quoted resolution needs its definition. The linked ADXL355 datasheet is a real example for inspection; our pressure values are invented fixtures and are not ADXL355 specifications.</p><h3>Resolution, accuracy and repeatability</h3><p>Resolution may be limited by quantization, noise, optics or a detection algorithm. Precision concerns dispersion under stated conditions; repeatability keeps conditions fixed, while reproducibility changes them. Bias is systematic difference from a reference, and drift changes behavior with time or conditions. Hysteresis means the same input can give different outputs on upward versus downward sweeps. A single calibration point removes only a local offset; it cannot identify scale and hysteresis simultaneously.</p><h3>Build an uncertainty budget</h3><p>For x=(V−b)/a, the small-error derivatives are1/a,−1/a and−(V−b)/a² with respect to V,b,a. Propagate independent standard uncertainties by root-sum-square after multiplying by their sensitivities; correlated terms require covariance. At V=2.5 V,a=.04,b=.5, with σV=.004 V,σb=.002 V,σa=.0002 V/kPa, contributions are.1,.05,.25 kPa, giving σx≈.27386 kPa. A worst-case bounded sum is.4 kPa only if those numbers represent bounds; a one-sigma value is not a guaranteed maximum.</p><h3>Bandwidth and latency are different</h3><p>A first-order response to a step is1−exp(−t/τ), reaching about63.2% atτ. Its−3 dB bandwidth is1/(2πτ). A20 ms time constant gives about7.96 Hz bandwidth; publishing at1 kHz does not turn it into a1 kHz physical measurement. Transport delay can shift a signal without smoothing it; filtering can add both smoothing and phase delay. State whether timestamps refer to capture, conversion end or host arrival.</p><h3>Engineering diagnosis and revision</h3><p>If a static offset remains across samples, inspect zero/reference and mounting before averaging. If error grows with input, inspect scale/nonlinearity. If it follows temperature, inspect calibration drift and warmup. If rising and falling sweeps differ, inspect hysteresis. Compare reference instruments and their uncertainty; the reference is not magically exact. The native lab fits a synthetic transfer function and verifies held-out readings and a small uncertainty budget. Physical characterization remains a separate measurement task.</p>",
    "deep": "<h3>Analogy: a ruler with a shifted zero</h3><p>A ruler with fine marks can repeatedly give the same wrong length when its zero is shifted. Fine marks illustrate resolution, repeated agreement illustrates precision, and the shifted zero illustrates bias. The analogy misses time behavior: real sensors also lag, drift and respond differently depending on their recent history.</p><h3>Classify by what is measured</h3><p>Optical sensors respond to radiation, inertial sensors to specific force/angular motion, magnetic sensors to fields, and pressure/temperature/acoustic sensors to other physical quantities. Separate contact from noncontact and self-emission from external illumination. Active ranging emits energy, while a passive RGB camera observes incident light; a powered electronic output does not make every sensing method active in that optical sense. Analog versus digital describes the interface, not whether the measurement is intrinsically accurate.</p><h3>Transduction and the signal chain</h3><p>A physical input becomes charge, voltage, resistance, capacitance, frequency or another measurable effect. Conditioning, amplification, filtering, conversion and firmware then form the reported value. A photodiode generates charge from absorbed photons; a capacitive MEMS structure detects displacement caused by force. Every stage adds scale, offset, bandwidth and error. A driver reporting a clean integer only proves transport and decoding worked; it does not prove the physical input was measured correctly.</p><h3>Transfer function, sensitivity and calibration</h3><p>For a local linear model y=a x+b, a is sensitivity with output/input units, and b is zero offset. Recover x=(y−b)/a only where the model is valid and a is nonzero. Our declared teaching sensor maps pressure0..100 kPa to0.5..4.5 V: a=.04 V/kPa. At2.5 V the estimate is50 kPa. Nonlinearity, cross-axis sensitivity and temperature coefficients require richer models or bounded residuals. Do not extrapolate beyond the calibrated operating range simply because the equation returns a number.</p><h3>Read a datasheet as a contract</h3><p>Record range, supply/reference, output coding, sensitivity, offset, typical versus guaranteed limits, temperature range, bandwidth, startup/settling, latency and conditions of the measurement. Full-scale percent error differs from percent-of-reading error. Absolute maximum ratings are survival boundaries, not recommended operating points. A quoted noise density needs an integration bandwidth; a quoted resolution needs its definition. The linked ADXL355 datasheet is a real example for inspection; our pressure values are invented fixtures and are not ADXL355 specifications.</p><h3>Resolution, accuracy and repeatability</h3><p>Resolution may be limited by quantization, noise, optics or a detection algorithm. Precision concerns dispersion under stated conditions; repeatability keeps conditions fixed, while reproducibility changes them. Bias is systematic difference from a reference, and drift changes behavior with time or conditions. Hysteresis means the same input can give different outputs on upward versus downward sweeps. A single calibration point removes only a local offset; it cannot identify scale and hysteresis simultaneously.</p><h3>Build an uncertainty budget</h3><p>For x=(V−b)/a, the small-error derivatives are1/a,−1/a and−(V−b)/a² with respect to V,b,a. Propagate independent standard uncertainties by root-sum-square after multiplying by their sensitivities; correlated terms require covariance. At V=2.5 V,a=.04,b=.5, with σV=.004 V,σb=.002 V,σa=.0002 V/kPa, contributions are.1,.05,.25 kPa, giving σx≈.27386 kPa. A worst-case bounded sum is.4 kPa only if those numbers represent bounds; a one-sigma value is not a guaranteed maximum.</p><h3>Bandwidth and latency are different</h3><p>A first-order response to a step is1−exp(−t/τ), reaching about63.2% atτ. Its−3 dB bandwidth is1/(2πτ). A20 ms time constant gives about7.96 Hz bandwidth; publishing at1 kHz does not turn it into a1 kHz physical measurement. Transport delay can shift a signal without smoothing it; filtering can add both smoothing and phase delay. State whether timestamps refer to capture, conversion end or host arrival.</p><h3>Engineering diagnosis and revision</h3><p>If a static offset remains across samples, inspect zero/reference and mounting before averaging. If error grows with input, inspect scale/nonlinearity. If it follows temperature, inspect calibration drift and warmup. If rising and falling sweeps differ, inspect hysteresis. Compare reference instruments and their uncertainty; the reference is not magically exact. The native lab fits a synthetic transfer function and verifies held-out readings and a small uncertainty budget. Physical characterization remains a separate measurement task.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU sensor calibration, sampling, photon/shutter, optics, ranging and inertial calculations on synthetic inputs. <a href=\"native/camera-foundations/README.md\">Native lab instructions</a> · <a href=\"native/camera-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For y=.04x+.5, invert2.5 V. Propagate independent σV=.004,σb=.002 andσa=.0002. Would a16-bit output automatically reduce the scale uncertainty? What does a20 ms time constant imply?</p><details><summary>Worked answer</summary><p>x=50 kPa. The standard uncertainty is sqrt(.1²+.05²+.25²)=.27386 kPa. More output bits do not remove scale uncertainty. A20 ms first-order time constant reaches63.2% at20 ms and has about7.96 Hz−3 dB bandwidth. An uncertainty interval must state its assumptions and coverage interpretation.</p></details>",
    "prerequisites": [
      "probability-and-estimation"
    ],
    "cards": [
      [
        "Resolution equals accuracy?",
        "No. Small output steps can coexist with systematic bias and large uncertainty."
      ],
      [
        "What is hysteresis?",
        "The reading depends on the path/history used to reach the same physical input."
      ],
      [
        "Does sample rate equal bandwidth?",
        "No. Sensor dynamics and filtering can limit useful bandwidth far below the reporting rate."
      ],
      [
        "For y=.04x+.5, invert2.5 V. Propagate independent σV=.004,σb=.002 andσa=.0002. Would a16-bit output automatically reduce the scale uncertainty? What does a20 ms time constant imply?",
        "x=50 kPa. The standard uncertainty is sqrt(.1²+.05²+.25²)=.27386 kPa. More output bits do not remove scale uncertainty. A20 ms first-order time constant reaches63.2% at20 ms and has about7.96 Hz−3 dB bandwidth. An uncertainty interval must state its assumptions and coverage interpretation."
      ]
    ],
    "quiz": {
      "q": "A sensor repeats50.0 while a trusted reference is48.0. First distinguish:",
      "options": [
        "Bias from repeatability",
        "Color space from stride",
        "Only output bit count"
      ],
      "answer": 0,
      "why": "Repeatable readings can still contain a systematic offset."
    },
    "sources": [
      [
        "Example inertial datasheet",
        "https://www.analog.com/media/en/technical-documentation/data-sheets/adxl354_adxl355.pdf"
      ],
      [
        "Camera characterization framework",
        "https://www.emva.org/standards-technology/emva-1288/"
      ]
    ],
    "scenarios": [
      {
        "id": "measurements-and-datasheets-trace",
        "title": "Follow the checked calculation",
        "file": "measurements_and_datasheets.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Reading{double value,sigma;};\nstd::optional<Reading> invert(double v,double a,double b,double sv,double sa,double sb){\n    for(double x:{v,a,b,sv,sa,sb})if(!std::isfinite(x))return std::nullopt;\n    if(a<=0||sv<0||sa<0||sb<0)return std::nullopt;\n    double x=(v-b)/a;\n    if(x<0||x>100)return std::nullopt; // declared calibrated pressure range\n    return Reading{x,std::sqrt(std::pow(sv/a,2)+std::pow(sb/a,2)+std::pow(x*sa/a,2))};\n}\nint main(){auto r=invert(2.5,.04,.5,.004,.0002,.002);\n    std::cout<<std::fixed<<std::setprecision(5)<<\"pressure_kPa \"<<r->value<<\" sigma_kPa \"<<r->sigma<<'\\n';\n    std::cout<<\"outside_range \"<<(!invert(5,.04,.5,.004,.0002,.002))<<'\\n';\n    std::cout<<\"step_at_tau \"<<1-std::exp(-1.)<<\" bandwidth_Hz \"<<1/(2*std::acos(-1.)*.02)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "pressure_kPa 50.00000 sigma_kPa 0.27386\noutside_range 1\nstep_at_tau 0.63212 bandwidth_Hz 7.95775\n",
        "steps": [
          {
            "label": "Define",
            "detail": "State measured quantity, range and units."
          },
          {
            "label": "Invert",
            "detail": "Apply the calibrated transfer function."
          },
          {
            "label": "Budget",
            "detail": "Propagate uncertainty with its assumptions."
          },
          {
            "label": "Interpret",
            "detail": "Distinguish static error from dynamic delay."
          }
        ],
        "frames": [
          {
            "expression": "Define",
            "objects": [
              {
                "name": "State",
                "detail": "State measured quantity, range and units."
              }
            ]
          },
          {
            "expression": "Invert",
            "objects": [
              {
                "name": "State",
                "detail": "Apply the calibrated transfer function."
              }
            ]
          },
          {
            "expression": "Budget",
            "objects": [
              {
                "name": "State",
                "detail": "Propagate uncertainty with its assumptions."
              }
            ]
          },
          {
            "expression": "Interpret",
            "objects": [
              {
                "name": "State",
                "detail": "Distinguish static error from dynamic delay."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "conversion-and-sensor-clocks",
    "number": "2",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-02",
    "title": "The ADC digitizes a conditioned signal at a particular instant.",
    "subtitle": "ADC/DAC, quantization, conditioning, anti-aliasing and synchronization.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-02 conversion-and-sensor-clocks The ADC digitizes a conditioned signal at a particular instant. ADC/DAC, quantization, conditioning, anti-aliasing and synchronization.",
    "file": "conversion_and_sensor_clocks.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Code{int value;double reconstructed;bool clipped;};\nstd::optional<Code> convert(double v,double ref,int bits){\n    if(!std::isfinite(v)||!std::isfinite(ref)||ref<=0||bits<1||bits>20)return std::nullopt;\n    int count=1<<bits;double step=ref/count;bool clipped=v<0||v>ref;\n    double safe=std::clamp(v,0.,ref);int c=std::min(count-1,int(std::floor(safe/step)));\n    return Code{c,(c+.5)*step,clipped};\n}\nint main(){auto a=convert(1.65,3.3,12),b=convert(4.,3.3,12);\n    std::cout<<std::fixed<<std::setprecision(6)<<\"LSB_mV \"<<3300./4096<<'\\n';\n    std::cout<<\"code \"<<a->value<<\" reconstructed_V \"<<a->reconstructed<<'\\n';\n    std::cout<<\"overrange_clipped \"<<b->clipped<<\" invalid_bits \"<<(!convert(1,3.3,0))<<'\\n';\n    std::cout<<\"clock_drift_ms \"<<60*20e-6*1000<<\" motion_m \"<<20*.002<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>An ADC converts an analog input into a code under a reference and coding convention. Quantization, measurement noise and aliasing are different errors. Condition/filter before sampling; state clock domain and capture timing. A DAC reconstructs an analog output through its own settling and reconstruction behavior.</p>",
    "understand": "<h3>Analogy: rounding a ruler reading on a schedule</h3><p>Imagine reading a moving ruler only when a bell rings, then rounding each reading to the nearest printed mark. Rounding is quantization; an unsteady ruler adds noise; skipped motion between bells causes aliasing. This separates the ideas, but an actual converter has acquisition, settling, reference and clock errors beyond this picture.</p><h3>Declare the ADC coding model</h3><p>An ideal N-bit converter has2^N codes. For this teaching model, input[0,Vref] is divided into2^N equal bins of widthΔ=Vref/2^N. Code=floor(V/Δ), saturated to0..2^N−1; reconstruct at bin center(code+.5)Δ. Real ADC transfer thresholds, bipolar coding and endpoint definitions vary; follow the datasheet. For12 bits and3.3 V, Δ=.805664 mV. Do not silently alternate between Vref/2^N and Vref/(2^N−1) in one calculation.</p><h3>Quantization noise and effective information</h3><p>Within an ideal bin and without overload, center reconstruction error stays within±Δ/2. A uniform uncorrelated error model gives varianceΔ²/12; coherent small signals or static inputs need not obey that noise model. The familiar6.02N+1.76 dB ideal SNR relation assumes a full-scale sine and ideal quantization conditions; it is not a universal camera SNR. Effective number of bits inferred from SINAD includes noise and distortion under a test setup, and can be less than the nominal code width.</p><h3>Analog conditioning and references</h3><p>Amplification maps a useful sensor range into the converter range, but also amplifies noise and can clip. Input impedance, source drive, sample-and-hold charging, common-mode range and reference stability affect conversion. An RC filter can attenuate high-frequency interference but may not provide adequate anti-alias rejection near Nyquist. Offset/gain calibration cannot reconstruct clipped peaks. Keep reference and sensor supply behavior explicit, especially for ratiometric measurements.</p><h3>Sampling rate, bandwidth and aliasing</h3><p>Useful analog bandwidth should fit below the sampled Nyquist band with a practical filter transition region. At8 Hz sampling,6 Hz and2 Hz cosines agree at the sample instants; smoothing those samples afterward cannot identify which analog source occurred. Oversampling can improve noise performance when errors and filtering support it, but extra samples of a fixed bias are not extra accuracy. Decimation requires filtering before discarding samples.</p><h3>DAC and reconstruction</h3><p>A DAC maps a digital code into an analog level or current. A zero-order hold produces a staircase held between updates; output filtering shapes spectral images. DAC settling, glitch energy, load drive and reference behavior matter for an actuator or illumination controller. A PWM output with a low-pass filter is another way to produce an average level, with ripple/response trade-offs. An ADC→digital algorithm→DAC loop has total latency and stability constraints; high bit depth alone does not make a fast control loop.</p><h3>Clock domains and timestamps</h3><p>Oscillators have offset and rate error. A20 ppm frequency error accumulates about20 µs each second, or1.2 ms per minute if uncompensated. Trigger alignment is not automatically exposure-midpoint alignment: sensor latency, row timing and exposure duration also matter. Record timestamp origin, units, clock domain and event meaning. Host arrival time includes cable, DMA, queue and scheduling delay and must not be relabeled as sensor capture time.</p><h3>Calibrate and synchronize deliberately</h3><p>Use at least two known levels to fit gain and offset and additional levels/temperatures to inspect residuals. For synchronization, compare a common physical event or shared timing signal and estimate both offset and drift. Hardware trigger can coordinate capture when supported; software pairing only groups measurements already taken. Measure jitter separately from fixed delay. A timestamp tolerance of2 ms at20 m/s already permits4 cm of motion difference, before other errors.</p><h3>Debug with separate experiments</h3><p>A constant wrong scale points toward reference/gain/coding; periodic artifacts toward aliasing or interference; random changes toward noise/jitter; dropped samples toward throughput or buffering. Test a slow known ramp, static levels, an out-of-band signal and a common trigger event separately. Our native fixture verifies ideal bin error, quantization variance under uniform phase, alias identity and clock drift arithmetic. It is not a characterization of a specific ADC or multi-camera trigger circuit.</p>",
    "deep": "<h3>Analogy: rounding a ruler reading on a schedule</h3><p>Imagine reading a moving ruler only when a bell rings, then rounding each reading to the nearest printed mark. Rounding is quantization; an unsteady ruler adds noise; skipped motion between bells causes aliasing. This separates the ideas, but an actual converter has acquisition, settling, reference and clock errors beyond this picture.</p><h3>Declare the ADC coding model</h3><p>An ideal N-bit converter has2^N codes. For this teaching model, input[0,Vref] is divided into2^N equal bins of widthΔ=Vref/2^N. Code=floor(V/Δ), saturated to0..2^N−1; reconstruct at bin center(code+.5)Δ. Real ADC transfer thresholds, bipolar coding and endpoint definitions vary; follow the datasheet. For12 bits and3.3 V, Δ=.805664 mV. Do not silently alternate between Vref/2^N and Vref/(2^N−1) in one calculation.</p><h3>Quantization noise and effective information</h3><p>Within an ideal bin and without overload, center reconstruction error stays within±Δ/2. A uniform uncorrelated error model gives varianceΔ²/12; coherent small signals or static inputs need not obey that noise model. The familiar6.02N+1.76 dB ideal SNR relation assumes a full-scale sine and ideal quantization conditions; it is not a universal camera SNR. Effective number of bits inferred from SINAD includes noise and distortion under a test setup, and can be less than the nominal code width.</p><h3>Analog conditioning and references</h3><p>Amplification maps a useful sensor range into the converter range, but also amplifies noise and can clip. Input impedance, source drive, sample-and-hold charging, common-mode range and reference stability affect conversion. An RC filter can attenuate high-frequency interference but may not provide adequate anti-alias rejection near Nyquist. Offset/gain calibration cannot reconstruct clipped peaks. Keep reference and sensor supply behavior explicit, especially for ratiometric measurements.</p><h3>Sampling rate, bandwidth and aliasing</h3><p>Useful analog bandwidth should fit below the sampled Nyquist band with a practical filter transition region. At8 Hz sampling,6 Hz and2 Hz cosines agree at the sample instants; smoothing those samples afterward cannot identify which analog source occurred. Oversampling can improve noise performance when errors and filtering support it, but extra samples of a fixed bias are not extra accuracy. Decimation requires filtering before discarding samples.</p><h3>DAC and reconstruction</h3><p>A DAC maps a digital code into an analog level or current. A zero-order hold produces a staircase held between updates; output filtering shapes spectral images. DAC settling, glitch energy, load drive and reference behavior matter for an actuator or illumination controller. A PWM output with a low-pass filter is another way to produce an average level, with ripple/response trade-offs. An ADC→digital algorithm→DAC loop has total latency and stability constraints; high bit depth alone does not make a fast control loop.</p><h3>Clock domains and timestamps</h3><p>Oscillators have offset and rate error. A20 ppm frequency error accumulates about20 µs each second, or1.2 ms per minute if uncompensated. Trigger alignment is not automatically exposure-midpoint alignment: sensor latency, row timing and exposure duration also matter. Record timestamp origin, units, clock domain and event meaning. Host arrival time includes cable, DMA, queue and scheduling delay and must not be relabeled as sensor capture time.</p><h3>Calibrate and synchronize deliberately</h3><p>Use at least two known levels to fit gain and offset and additional levels/temperatures to inspect residuals. For synchronization, compare a common physical event or shared timing signal and estimate both offset and drift. Hardware trigger can coordinate capture when supported; software pairing only groups measurements already taken. Measure jitter separately from fixed delay. A timestamp tolerance of2 ms at20 m/s already permits4 cm of motion difference, before other errors.</p><h3>Debug with separate experiments</h3><p>A constant wrong scale points toward reference/gain/coding; periodic artifacts toward aliasing or interference; random changes toward noise/jitter; dropped samples toward throughput or buffering. Test a slow known ramp, static levels, an out-of-band signal and a common trigger event separately. Our native fixture verifies ideal bin error, quantization variance under uniform phase, alias identity and clock drift arithmetic. It is not a characterization of a specific ADC or multi-camera trigger circuit.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU sensor calibration, sampling, photon/shutter, optics, ranging and inertial calculations on synthetic inputs. <a href=\"native/camera-foundations/README.md\">Native lab instructions</a> · <a href=\"native/camera-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compute the LSB width for12 bits at3.3 V. Explain why clipping cannot be fixed by averaging. Compute drift after60 s at20 ppm and motion mismatch at20 m/s with2 ms time difference.</p><details><summary>Worked answer</summary><p>Δ=3.3/4096=.000805664 V. Clipping loses amplitude information, so averaging clipped samples cannot recover the peak. Clock drift=60×20e−6=.0012 s. Motion mismatch=20×.002=.04 m. These are separate effects with different remedies.</p></details>",
    "prerequisites": [
      "sampling-and-numerics"
    ],
    "cards": [
      [
        "Quantization equals analog noise?",
        "No. Quantization follows code thresholds; a noise model applies only under stated assumptions."
      ],
      [
        "What must happen before downsampling?",
        "Adequate filtering for the retained band."
      ],
      [
        "Trigger time equals arrival time?",
        "No. Exposure, conversion and transport can separate them."
      ],
      [
        "Compute the LSB width for12 bits at3.3 V. Explain why clipping cannot be fixed by averaging. Compute drift after60 s at20 ppm and motion mismatch at20 m/s with2 ms time difference.",
        "Δ=3.3/4096=.000805664 V. Clipping loses amplitude information, so averaging clipped samples cannot recover the peak. Clock drift=60×20e−6=.0012 s. Motion mismatch=20×.002=.04 m. These are separate effects with different remedies."
      ]
    ],
    "quiz": {
      "q": "A6 Hz cosine sampled at8 Hz appears at2 Hz. The root issue is:",
      "options": [
        "Aliasing before or during sampling",
        "Only insufficient decimal printing",
        "Always memory corruption"
      ],
      "answer": 0,
      "why": "Different analog frequencies can yield the same discrete samples."
    },
    "sources": [
      [
        "ADC quantization derivation",
        "https://www.analog.com/media/en/training-seminars/tutorials/MT-229.pdf"
      ],
      [
        "Sampling and Fourier conventions",
        "https://numpy.org/doc/stable/reference/routines.fft.html"
      ]
    ],
    "scenarios": [
      {
        "id": "conversion-and-sensor-clocks-trace",
        "title": "Follow the checked calculation",
        "file": "conversion_and_sensor_clocks.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Code{int value;double reconstructed;bool clipped;};\nstd::optional<Code> convert(double v,double ref,int bits){\n    if(!std::isfinite(v)||!std::isfinite(ref)||ref<=0||bits<1||bits>20)return std::nullopt;\n    int count=1<<bits;double step=ref/count;bool clipped=v<0||v>ref;\n    double safe=std::clamp(v,0.,ref);int c=std::min(count-1,int(std::floor(safe/step)));\n    return Code{c,(c+.5)*step,clipped};\n}\nint main(){auto a=convert(1.65,3.3,12),b=convert(4.,3.3,12);\n    std::cout<<std::fixed<<std::setprecision(6)<<\"LSB_mV \"<<3300./4096<<'\\n';\n    std::cout<<\"code \"<<a->value<<\" reconstructed_V \"<<a->reconstructed<<'\\n';\n    std::cout<<\"overrange_clipped \"<<b->clipped<<\" invalid_bits \"<<(!convert(1,3.3,0))<<'\\n';\n    std::cout<<\"clock_drift_ms \"<<60*20e-6*1000<<\" motion_m \"<<20*.002<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "LSB_mV 0.805664\ncode 2048 reconstructed_V 1.650403\noverrange_clipped 1 invalid_bits 1\nclock_drift_ms 1.200000 motion_m 0.040000\n",
        "steps": [
          {
            "label": "Condition",
            "detail": "Fit signal and reference range before sampling."
          },
          {
            "label": "Code",
            "detail": "Use one declared quantizer convention."
          },
          {
            "label": "Time",
            "detail": "Track capture meaning and clock error."
          },
          {
            "label": "Diagnose",
            "detail": "Separate quantization, noise, clipping and aliasing."
          }
        ],
        "frames": [
          {
            "expression": "Condition",
            "objects": [
              {
                "name": "State",
                "detail": "Fit signal and reference range before sampling."
              }
            ]
          },
          {
            "expression": "Code",
            "objects": [
              {
                "name": "State",
                "detail": "Use one declared quantizer convention."
              }
            ]
          },
          {
            "expression": "Time",
            "objects": [
              {
                "name": "State",
                "detail": "Track capture meaning and clock error."
              }
            ]
          },
          {
            "expression": "Diagnose",
            "objects": [
              {
                "name": "State",
                "detail": "Separate quantization, noise, clipping and aliasing."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "photons-shutters-and-spectrum",
    "number": "3",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-03",
    "title": "Exposure collects photons; readout decides when each pixel was seen.",
    "subtitle": "CMOS/CCD, photon noise, shutter timing, spectral filters, HDR and event sensing.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-03 photons-shutters-and-spectrum Exposure collects photons; readout decides when each pixel was seen. CMOS/CCD, photon noise, shutter timing, spectral filters, HDR and event sensing.",
    "file": "photons_shutters_and_spectrum.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> snr(double signal,double dark,double read){\n    if(!std::isfinite(signal)||!std::isfinite(dark)||!std::isfinite(read)||signal<0||dark<0||read<0)return std::nullopt;\n    double variance=signal+dark+read*read;if(variance<=0)return std::nullopt;\n    return signal/std::sqrt(variance);\n}\nint main(){std::cout<<std::fixed<<std::setprecision(3);\n    for(double s:{100.,400.})std::cout<<\"signal_e \"<<s<<\" SNR \"<<*snr(s,0,5)<<'\\n';\n    double skew=(1000-1)*10e-6,exposure=.002,speed=1000;\n    std::cout<<\"row_skew_ms \"<<skew*1000<<\" motion_skew_px \"<<speed*skew<<'\\n';\n    std::cout<<\"exposure_blur_px \"<<speed*exposure<<'\\n';\n    double fullWell=500;std::cout<<\"saturated \"<<(600>=fullWell)<<\" stored_charge \"<<std::min(600.,fullWell)<<'\\n';\n    std::cout<<\"invalid_noise \"<<(!snr(100,0,-1))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Photons create charge, which is read and converted into image values. Exposure can improve photon statistics but increase blur; gain changes signal scaling and noise behavior, not the photons already collected. Rolling shutter shifts exposure time by row. Choose spectrum, filter pattern, shutter and HDR method for the scene.</p>",
    "understand": "<h3>Analogy: buckets filling under rain</h3><p>Pixels resemble small buckets collecting rain during an interval. More collected drops improve relative counting consistency until a bucket fills. The analogy explains integration and saturation but omits quantum efficiency, wavelength response, electronics, charge leakage and optical mixing. Turning up a display gain is like enlarging the bucket reading on paper, not collecting more rain.</p><h3>Photodiodes, charge and readout</h3><p>A photodiode converts some absorbed photons into charge carriers; quantum efficiency varies with wavelength and device design. Exposure integrates signal, dark current adds charge, and readout/ADC stages add noise and coding. CCD architectures transfer charge toward output structures; CMOS architectures typically use active pixels and distributed readout. Neither label alone guarantees frame rate, noise or shutter behavior. Compare the actual operating mode, pixel design and measurement conditions rather than treating CCD and CMOS as universal quality rankings.</p><h3>A bounded photon-noise model</h3><p>For mean signalS electrons, an ideal Poisson shot-noise variance isS. With independent read-noise standard deviationr and dark chargeD, a simplified SNR isS/sqrt(S+D+r²), before other terms and clipping. AtS=100,r=5,D=0, SNR≈8.944; atS=400 it is≈19.403. Exposure collecting4× signal approaches2× SNR in the shot-noise-limited regime. PRNU, fixed-pattern effects, quantization and processing can alter this model; EMVA provides a formal framework with specified conditions.</p><h3>Exposure, gain, saturation and dynamic range</h3><p>Longer exposure increases charge from a static illuminated scene but also blur and dark contribution. Analog gain occurs before some downstream stages and may reduce their input-referred impact, while reducing headroom; digital gain multiplies already-digitized values and noise. Saturated charge/code loses detail. Dynamic range depends on the usable upper and lower signal limits and the measurement definition, not just bit count. A vendor HDR number must be interpreted with its exposure/mode and artifact conditions, not copied as guaranteed scene accuracy.</p><h3>Rolling versus global shutter</h3><p>A simplified rolling sensor begins rowr at t0+r·line_time and integrates it for exposure timeT. Global shutter makes the exposure interval common across pixels in its defined mode, though data may still be read out sequentially. Global exposure avoids row-dependent capture skew but not motion blur duringT. For1000 rows and10 µs line time, first-to-last row start skew is9.99 ms. A1000 px/s image motion shifts position9.99 px over that skew; a2 ms exposure still blurs about2 px.</p><h3>Color filter arrays and spectral choices</h3><p>A Bayer array samples different color bands at neighboring sites, so demosaicing estimates missing components. A mono sensor lacks that color mosaic but still has wavelength response and optical filters. RGB-IR layouts include infrared-related channels and need their own separation/calibration; ordinary Bayer demosaicing is not automatically valid. NIR observes reflected near-infrared light, often with active illumination. Thermal cameras in appropriate infrared bands can sense emitted radiation; NIR is not a substitute for a thermal imager. Filter cutoffs, lens transmission and illumination must match the task.</p><h3>HDR and time-related artifacts</h3><p>Multi-exposure HDR combines different exposure intervals to retain bright and dark detail, but motion can create misalignment and ghosting. Other designs use multiple conversion gains or pixel/readout methods with different timing trade-offs; inspect the mode. Flickering LEDs and PWM illumination can interact with exposure and rolling rows to produce bands or unstable brightness. A pleasing tone-mapped preview can hide clipping or nonlinear transformations important to model input. Keep raw/linear/HDR-combined/tone-mapped stages distinct.</p><h3>Event cameras and their limits</h3><p>An event pixel reports a thresholded change in log intensity with location, polarity and time rather than producing only a conventional full frame. Static texture may create few events; noise, threshold variation and rapid global lighting changes complicate interpretation. Event rates depend on scene activity, so sparse traffic is not a fixed bandwidth guarantee. Some devices combine events and frames, but that must be checked per device. Event time resolution is not equivalent to absolute photon timestamp accuracy or a ready-made object detector.</p><h3>Choose for the actual scene</h3><p>For fast geometric measurement compare shutter skew and exposure blur separately. For a dark cabin consider spectrum, illuminator geometry, eye reflections and saturation; for headlights/tunnels inspect HDR artifacts and model preprocessing. For thermal measurement consider emissivity, reflections and calibration, not a temperature color palette alone. Our native fixture simulates photon counts, row timestamps, ideal Bayer labels and log-intensity event thresholds. No physical camera, illumination hardware, event sensor or claimed HDR performance is validated.</p>",
    "deep": "<h3>Analogy: buckets filling under rain</h3><p>Pixels resemble small buckets collecting rain during an interval. More collected drops improve relative counting consistency until a bucket fills. The analogy explains integration and saturation but omits quantum efficiency, wavelength response, electronics, charge leakage and optical mixing. Turning up a display gain is like enlarging the bucket reading on paper, not collecting more rain.</p><h3>Photodiodes, charge and readout</h3><p>A photodiode converts some absorbed photons into charge carriers; quantum efficiency varies with wavelength and device design. Exposure integrates signal, dark current adds charge, and readout/ADC stages add noise and coding. CCD architectures transfer charge toward output structures; CMOS architectures typically use active pixels and distributed readout. Neither label alone guarantees frame rate, noise or shutter behavior. Compare the actual operating mode, pixel design and measurement conditions rather than treating CCD and CMOS as universal quality rankings.</p><h3>A bounded photon-noise model</h3><p>For mean signalS electrons, an ideal Poisson shot-noise variance isS. With independent read-noise standard deviationr and dark chargeD, a simplified SNR isS/sqrt(S+D+r²), before other terms and clipping. AtS=100,r=5,D=0, SNR≈8.944; atS=400 it is≈19.403. Exposure collecting4× signal approaches2× SNR in the shot-noise-limited regime. PRNU, fixed-pattern effects, quantization and processing can alter this model; EMVA provides a formal framework with specified conditions.</p><h3>Exposure, gain, saturation and dynamic range</h3><p>Longer exposure increases charge from a static illuminated scene but also blur and dark contribution. Analog gain occurs before some downstream stages and may reduce their input-referred impact, while reducing headroom; digital gain multiplies already-digitized values and noise. Saturated charge/code loses detail. Dynamic range depends on the usable upper and lower signal limits and the measurement definition, not just bit count. A vendor HDR number must be interpreted with its exposure/mode and artifact conditions, not copied as guaranteed scene accuracy.</p><h3>Rolling versus global shutter</h3><p>A simplified rolling sensor begins rowr at t0+r·line_time and integrates it for exposure timeT. Global shutter makes the exposure interval common across pixels in its defined mode, though data may still be read out sequentially. Global exposure avoids row-dependent capture skew but not motion blur duringT. For1000 rows and10 µs line time, first-to-last row start skew is9.99 ms. A1000 px/s image motion shifts position9.99 px over that skew; a2 ms exposure still blurs about2 px.</p><h3>Color filter arrays and spectral choices</h3><p>A Bayer array samples different color bands at neighboring sites, so demosaicing estimates missing components. A mono sensor lacks that color mosaic but still has wavelength response and optical filters. RGB-IR layouts include infrared-related channels and need their own separation/calibration; ordinary Bayer demosaicing is not automatically valid. NIR observes reflected near-infrared light, often with active illumination. Thermal cameras in appropriate infrared bands can sense emitted radiation; NIR is not a substitute for a thermal imager. Filter cutoffs, lens transmission and illumination must match the task.</p><h3>HDR and time-related artifacts</h3><p>Multi-exposure HDR combines different exposure intervals to retain bright and dark detail, but motion can create misalignment and ghosting. Other designs use multiple conversion gains or pixel/readout methods with different timing trade-offs; inspect the mode. Flickering LEDs and PWM illumination can interact with exposure and rolling rows to produce bands or unstable brightness. A pleasing tone-mapped preview can hide clipping or nonlinear transformations important to model input. Keep raw/linear/HDR-combined/tone-mapped stages distinct.</p><h3>Event cameras and their limits</h3><p>An event pixel reports a thresholded change in log intensity with location, polarity and time rather than producing only a conventional full frame. Static texture may create few events; noise, threshold variation and rapid global lighting changes complicate interpretation. Event rates depend on scene activity, so sparse traffic is not a fixed bandwidth guarantee. Some devices combine events and frames, but that must be checked per device. Event time resolution is not equivalent to absolute photon timestamp accuracy or a ready-made object detector.</p><h3>Choose for the actual scene</h3><p>For fast geometric measurement compare shutter skew and exposure blur separately. For a dark cabin consider spectrum, illuminator geometry, eye reflections and saturation; for headlights/tunnels inspect HDR artifacts and model preprocessing. For thermal measurement consider emissivity, reflections and calibration, not a temperature color palette alone. Our native fixture simulates photon counts, row timestamps, ideal Bayer labels and log-intensity event thresholds. No physical camera, illumination hardware, event sensor or claimed HDR performance is validated.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU sensor calibration, sampling, photon/shutter, optics, ranging and inertial calculations on synthetic inputs. <a href=\"native/camera-foundations/README.md\">Native lab instructions</a> · <a href=\"native/camera-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>With1000 rows at10 µs line time, compute first-to-last start skew. At1000 px/s and2 ms exposure, separate skew from blur. Why does digital gain fail to recover a saturated headlight?</p><details><summary>Worked answer</summary><p>Skew=(1000−1)×10 µs=9.99 ms, corresponding to9.99 px under the constant-motion toy. Exposure blur≈1000×.002=2 px even with global exposure. Digital gain multiplies clipped values; it cannot recover the lost brightness distinctions.</p></details>",
    "prerequisites": [
      "conversion-and-sensor-clocks"
    ],
    "cards": [
      [
        "Global shutter means zero blur?",
        "No. Motion during a finite exposure can still blur."
      ],
      [
        "NIR equals thermal imaging?",
        "No. Reflected near-IR and emitted thermal-band radiation use different spectral systems."
      ],
      [
        "Can gain create photons?",
        "No. Gain changes the signal chain; exposure and illumination determine collected signal."
      ],
      [
        "With1000 rows at10 µs line time, compute first-to-last start skew. At1000 px/s and2 ms exposure, separate skew from blur. Why does digital gain fail to recover a saturated headlight?",
        "Skew=(1000−1)×10 µs=9.99 ms, corresponding to9.99 px under the constant-motion toy. Exposure blur≈1000×.002=2 px even with global exposure. Digital gain multiplies clipped values; it cannot recover the lost brightness distinctions."
      ]
    ],
    "quiz": {
      "q": "A vertical pole bends during a fast pan but is sharp within each row. Inspect:",
      "options": [
        "Row-dependent capture timing",
        "Only the file extension",
        "Only class labels"
      ],
      "answer": 0,
      "why": "Rolling shutter skew and within-row exposure blur are distinct."
    },
    "sources": [
      [
        "EMVA linear measurement model",
        "https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf"
      ],
      [
        "Shutter timing overview",
        "https://www.baslerweb.com/en-us/learning/cmos-rolling-shutter-cameras/"
      ],
      [
        "CMOS and CCD architecture context",
        "https://www.baslerweb.com/en/learning/ccd-cmos/"
      ]
    ],
    "scenarios": [
      {
        "id": "photons-shutters-and-spectrum-trace",
        "title": "Follow the checked calculation",
        "file": "photons_shutters_and_spectrum.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> snr(double signal,double dark,double read){\n    if(!std::isfinite(signal)||!std::isfinite(dark)||!std::isfinite(read)||signal<0||dark<0||read<0)return std::nullopt;\n    double variance=signal+dark+read*read;if(variance<=0)return std::nullopt;\n    return signal/std::sqrt(variance);\n}\nint main(){std::cout<<std::fixed<<std::setprecision(3);\n    for(double s:{100.,400.})std::cout<<\"signal_e \"<<s<<\" SNR \"<<*snr(s,0,5)<<'\\n';\n    double skew=(1000-1)*10e-6,exposure=.002,speed=1000;\n    std::cout<<\"row_skew_ms \"<<skew*1000<<\" motion_skew_px \"<<speed*skew<<'\\n';\n    std::cout<<\"exposure_blur_px \"<<speed*exposure<<'\\n';\n    double fullWell=500;std::cout<<\"saturated \"<<(600>=fullWell)<<\" stored_charge \"<<std::min(600.,fullWell)<<'\\n';\n    std::cout<<\"invalid_noise \"<<(!snr(100,0,-1))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "signal_e 100.000 SNR 8.944\nsignal_e 400.000 SNR 19.403\nrow_skew_ms 9.990 motion_skew_px 9.990\nexposure_blur_px 2.000\nsaturated 1 stored_charge 500.000\ninvalid_noise 1\n",
        "steps": [
          {
            "label": "Collect",
            "detail": "Relate photons, charge and integration."
          },
          {
            "label": "Read",
            "detail": "Separate readout timing from exposure timing."
          },
          {
            "label": "Choose",
            "detail": "Match spectral and HDR methods to the scene."
          },
          {
            "label": "Bound",
            "detail": "Keep simplified noise and timing assumptions explicit."
          }
        ],
        "frames": [
          {
            "expression": "Collect",
            "objects": [
              {
                "name": "State",
                "detail": "Relate photons, charge and integration."
              }
            ]
          },
          {
            "expression": "Read",
            "objects": [
              {
                "name": "State",
                "detail": "Separate readout timing from exposure timing."
              }
            ]
          },
          {
            "expression": "Choose",
            "objects": [
              {
                "name": "State",
                "detail": "Match spectral and HDR methods to the scene."
              }
            ]
          },
          {
            "expression": "Bound",
            "objects": [
              {
                "name": "State",
                "detail": "Keep simplified noise and timing assumptions explicit."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "optics-focus-and-calibration",
    "number": "4",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-04",
    "title": "A wide image is useful only when its geometry and detail are trustworthy.",
    "subtitle": "Monocular/stereo/fisheye, aperture, focus, MTF and held-out calibration checks.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-04 optics-focus-and-calibration A wide image is useful only when its geometry and detail are trustworthy. Monocular/stereo/fisheye, aperture, focus, MTF and held-out calibration checks.",
    "file": "optics_focus_and_calibration.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Focus{double hyper,near;std::optional<double> far;};\nstd::optional<Focus> dof(double f,double aperture,double coc,double distance){\n    for(double v:{f,aperture,coc,distance})if(!std::isfinite(v)||v<=0)return std::nullopt;\n    if(distance<=f)return std::nullopt;\n    double h=f*f/(aperture*coc)+f,den=h-distance+f;\n    return Focus{h,h*distance/(h+distance-f),den>0?std::optional<double>(h*distance/den):std::nullopt};\n}\nint main(){auto a=dof(8,4,.005,1000);std::cout<<std::fixed<<std::setprecision(2);\n    std::cout<<\"FOV_deg \"<<2*std::atan(6.4/8)*180/std::acos(-1.)<<'\\n';\n    std::cout<<\"hyper_mm \"<<a->hyper<<\" near_mm \"<<a->near<<\" far_mm \"<<*a->far<<'\\n';\n    std::cout<<\"far_infinite \"<<(!dof(8,4,.005,4000)->far)<<\" invalid_aperture \"<<(!dof(8,0,.005,1000))<<'\\n';\n    double fx=600,cx=320;std::cout<<\"projection_u \"<<fx*.2/2+cx<<\" cx_shift_error \"<<5.<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose the projection model before using a FOV formula. Aperture and focus affect light, blur and usable detail; pixels alone do not establish optical resolution. Calibration estimates intrinsics/distortion and pose under a model. Validate on held-out geometry and inspect spatial residuals, not only one fitted RMS.</p>",
    "understand": "<h3>Analogy: a window with a focusing glass</h3><p>A wide window reveals more of a scene, while a focusing glass determines which distances look sharp. Making the window wide does not guarantee tiny details remain visible. The analogy separates angular coverage from image quality, but a real lens has field-dependent aberrations, spectral transmission and a calibrated projection rather than one perfect triangle.</p><h3>Monocular, stereo and fisheye roles</h3><p>A monocular image mainly constrains viewing rays; metric depth needs additional scale information or assumptions. Stereo triangulates corresponding rays using a calibrated baseline, with occlusion and synchronization limits. Fisheye is a projection/lens characteristic, not a separate number-of-cameras category: one can build a stereo fisheye rig. Surround view maps rays onto an assumed display surface; elevated objects need not align across a ground-plane seam. Reuse the completed stereo and calibration CV lessons for those mechanisms.</p><h3>FOV and focal length in compatible units</h3><p>For a centered rectilinear model, horizontal FOV=2atan(sensor_width/(2f)). For6.4 mm width and4 mm focal length it is about77.32°. Doubling both keeps the angle. Physical focal length in mm becomes calibrated fx in pixels through pixel pitch/scale under the model; cropping changes principal point and active region, while resizing scales pixel-valued intrinsics. A fisheye equidistant model uses radiusr=fθ rather than f tanθ; neither formula should replace the actual fitted lens model.</p><h3>Aperture, focus and depth of field</h3><p>F-numberN=f/D relates focal length to entrance-pupil diameter. IncreasingN usually reduces admitted light and can extend the acceptable focus range, while diffraction eventually limits detail. Depth of field depends on acceptable circle of confusionc, focus distance, focal length and aperture; it is not an absolute sharp/not-sharp boundary. Using an ideal thin-lens approximation H=f²/(Nc)+f, near=Hs/(H+s−f), far=Hs/(H−s+f) when its denominator is positive; otherwise the far limit is infinite. Keep f,c,s in the same units.</p><h3>A worked focus trade-off</h3><p>For f=8 mm,N=4,c=.005 mm and focus s=1000 mm, H=3208 mm, near≈763.81 mm and far≈1447.65 mm. IncreasingN changes these limits but also illumination and diffraction behavior. The circle-of-confusion criterion should relate to the task and sensor sampling; a display-sized blur criterion may be too permissive for metrology. These paraxial estimates guide intuition and are not a measured lens prescription or a promise across a fisheye field.</p><h3>MTF and sampling detail</h3><p>Modulation transfer describes how much sinusoidal contrast survives at a spatial frequency under stated conditions. Measure/compare frequency units, field position, aperture, focus and wavelength. A line-pair frequency is not the same as a pixel count. Lens blur, sensor aperture/sampling and processing jointly affect usable detail; sharpening can raise edge contrast while adding halos and noise without recovering lost information. An edge-based MTF method needs appropriate linearity, target, alignment and processing control; a single attractive chart photo is not a calibrated MTF result.</p><h3>Distortion, intrinsics and extrinsics</h3><p>Intrinsics describe image formation in the chosen camera model; distortion accounts for departures such as radial/tangential effects. Extrinsics map between physical frames. Calibration target dimensions determine metric scale for target-based pose. Wrong corner order, a bent target or inconsistent crop can produce systematic errors. Pinhole and fisheye parameterizations are not interchangeable. State whether stored transforms map world→camera or camera→world and preserve the calibration revision with every capture configuration.</p><h3>Fit and validate separately</h3><p>Collect diverse target tilts/distances across the field, with good focus and corner detection. Fit on a subset, then project known held-out geometry and inspect error vectors by position and view. A low training residual can hide overfitting, weak excitation or target bias. The native fixture fits synthetic fx,fy,cx,cy from known3D camera coordinates in a deliberately distortion-free setting, then predicts a separate synthetic image grid and injects a principal-point error. It does not estimate a real lens model or calibrate unseen physical images.</p><h3>Interpret real failures</h3><p>Errors increasing near image borders suggest distortion/model/crop issues; constant shifts suggest principal point or overlay transforms; range-dependent mismatch may suggest extrinsics/timing. Focus changes and temperature can invalidate a prior operating calibration. Compare the actual pipeline output after resize/undistortion with the calibrated image domain. The existing focal-length lesson remains available; this companion fills aperture/DOF/MTF and validation scope. Physical lens characterization requires measurements from a real lens and sensor.</p>",
    "deep": "<h3>Analogy: a window with a focusing glass</h3><p>A wide window reveals more of a scene, while a focusing glass determines which distances look sharp. Making the window wide does not guarantee tiny details remain visible. The analogy separates angular coverage from image quality, but a real lens has field-dependent aberrations, spectral transmission and a calibrated projection rather than one perfect triangle.</p><h3>Monocular, stereo and fisheye roles</h3><p>A monocular image mainly constrains viewing rays; metric depth needs additional scale information or assumptions. Stereo triangulates corresponding rays using a calibrated baseline, with occlusion and synchronization limits. Fisheye is a projection/lens characteristic, not a separate number-of-cameras category: one can build a stereo fisheye rig. Surround view maps rays onto an assumed display surface; elevated objects need not align across a ground-plane seam. Reuse the completed stereo and calibration CV lessons for those mechanisms.</p><h3>FOV and focal length in compatible units</h3><p>For a centered rectilinear model, horizontal FOV=2atan(sensor_width/(2f)). For6.4 mm width and4 mm focal length it is about77.32°. Doubling both keeps the angle. Physical focal length in mm becomes calibrated fx in pixels through pixel pitch/scale under the model; cropping changes principal point and active region, while resizing scales pixel-valued intrinsics. A fisheye equidistant model uses radiusr=fθ rather than f tanθ; neither formula should replace the actual fitted lens model.</p><h3>Aperture, focus and depth of field</h3><p>F-numberN=f/D relates focal length to entrance-pupil diameter. IncreasingN usually reduces admitted light and can extend the acceptable focus range, while diffraction eventually limits detail. Depth of field depends on acceptable circle of confusionc, focus distance, focal length and aperture; it is not an absolute sharp/not-sharp boundary. Using an ideal thin-lens approximation H=f²/(Nc)+f, near=Hs/(H+s−f), far=Hs/(H−s+f) when its denominator is positive; otherwise the far limit is infinite. Keep f,c,s in the same units.</p><h3>A worked focus trade-off</h3><p>For f=8 mm,N=4,c=.005 mm and focus s=1000 mm, H=3208 mm, near≈763.81 mm and far≈1447.65 mm. IncreasingN changes these limits but also illumination and diffraction behavior. The circle-of-confusion criterion should relate to the task and sensor sampling; a display-sized blur criterion may be too permissive for metrology. These paraxial estimates guide intuition and are not a measured lens prescription or a promise across a fisheye field.</p><h3>MTF and sampling detail</h3><p>Modulation transfer describes how much sinusoidal contrast survives at a spatial frequency under stated conditions. Measure/compare frequency units, field position, aperture, focus and wavelength. A line-pair frequency is not the same as a pixel count. Lens blur, sensor aperture/sampling and processing jointly affect usable detail; sharpening can raise edge contrast while adding halos and noise without recovering lost information. An edge-based MTF method needs appropriate linearity, target, alignment and processing control; a single attractive chart photo is not a calibrated MTF result.</p><h3>Distortion, intrinsics and extrinsics</h3><p>Intrinsics describe image formation in the chosen camera model; distortion accounts for departures such as radial/tangential effects. Extrinsics map between physical frames. Calibration target dimensions determine metric scale for target-based pose. Wrong corner order, a bent target or inconsistent crop can produce systematic errors. Pinhole and fisheye parameterizations are not interchangeable. State whether stored transforms map world→camera or camera→world and preserve the calibration revision with every capture configuration.</p><h3>Fit and validate separately</h3><p>Collect diverse target tilts/distances across the field, with good focus and corner detection. Fit on a subset, then project known held-out geometry and inspect error vectors by position and view. A low training residual can hide overfitting, weak excitation or target bias. The native fixture fits synthetic fx,fy,cx,cy from known3D camera coordinates in a deliberately distortion-free setting, then predicts a separate synthetic image grid and injects a principal-point error. It does not estimate a real lens model or calibrate unseen physical images.</p><h3>Interpret real failures</h3><p>Errors increasing near image borders suggest distortion/model/crop issues; constant shifts suggest principal point or overlay transforms; range-dependent mismatch may suggest extrinsics/timing. Focus changes and temperature can invalidate a prior operating calibration. Compare the actual pipeline output after resize/undistortion with the calibrated image domain. The existing focal-length lesson remains available; this companion fills aperture/DOF/MTF and validation scope. Physical lens characterization requires measurements from a real lens and sensor.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU sensor calibration, sampling, photon/shutter, optics, ranging and inertial calculations on synthetic inputs. <a href=\"native/camera-foundations/README.md\">Native lab instructions</a> · <a href=\"native/camera-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compute FOV for6.4 mm/4 mm and DOF limits for f=8 mm,N=4,c=.005 mm,s=1000 mm. If every held-out prediction shifts5 px in u, which parameter or pipeline contract would you inspect first?</p><details><summary>Worked answer</summary><p>FOV≈77.32°. H=3208 mm; near≈763.81 mm and far≈1447.65 mm. Inspect principal pointcx, crop origin and overlay coordinate mapping first. A constant shift alone does not uniquely identify the cause; inspect the full residual pattern and capture configuration.</p></details>",
    "prerequisites": [
      "camera"
    ],
    "cards": [
      [
        "Fisheye means monocular?",
        "No. Fisheye describes projection; it can be used in mono or stereo configurations."
      ],
      [
        "What defines acceptable DOF?",
        "A blur criterion under the model, focus, aperture and focal length."
      ],
      [
        "Why hold out calibration views?",
        "To reveal poor generalization and model/configuration mismatch beyond fit residual."
      ],
      [
        "Compute FOV for6.4 mm/4 mm and DOF limits for f=8 mm,N=4,c=.005 mm,s=1000 mm. If every held-out prediction shifts5 px in u, which parameter or pipeline contract would you inspect first?",
        "FOV≈77.32°. H=3208 mm; near≈763.81 mm and far≈1447.65 mm. Inspect principal pointcx, crop origin and overlay coordinate mapping first. A constant shift alone does not uniquely identify the cause; inspect the full residual pattern and capture configuration."
      ]
    ],
    "quiz": {
      "q": "Calibration RMS is tiny on fitting images. What is still needed?",
      "options": [
        "Held-out and spatial residual checks in the actual image domain",
        "Only a brighter display",
        "No additional reasoning"
      ],
      "answer": 0,
      "why": "A fitted scalar residual does not establish full-field physical accuracy."
    },
    "sources": [
      [
        "FOV and focal length",
        "https://www.edmundoptics.eu/knowledge-center/application-notes/imaging/understanding-focal-length-and-field-of-view/"
      ],
      [
        "MTF concepts",
        "https://www.edmundoptics.com/knowledge-center/application-notes/optics/introduction-to-modulation-transfer-function"
      ],
      [
        "Calibration models",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ]
    ],
    "scenarios": [
      {
        "id": "optics-focus-and-calibration-trace",
        "title": "Follow the checked calculation",
        "file": "optics_focus_and_calibration.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Focus{double hyper,near;std::optional<double> far;};\nstd::optional<Focus> dof(double f,double aperture,double coc,double distance){\n    for(double v:{f,aperture,coc,distance})if(!std::isfinite(v)||v<=0)return std::nullopt;\n    if(distance<=f)return std::nullopt;\n    double h=f*f/(aperture*coc)+f,den=h-distance+f;\n    return Focus{h,h*distance/(h+distance-f),den>0?std::optional<double>(h*distance/den):std::nullopt};\n}\nint main(){auto a=dof(8,4,.005,1000);std::cout<<std::fixed<<std::setprecision(2);\n    std::cout<<\"FOV_deg \"<<2*std::atan(6.4/8)*180/std::acos(-1.)<<'\\n';\n    std::cout<<\"hyper_mm \"<<a->hyper<<\" near_mm \"<<a->near<<\" far_mm \"<<*a->far<<'\\n';\n    std::cout<<\"far_infinite \"<<(!dof(8,4,.005,4000)->far)<<\" invalid_aperture \"<<(!dof(8,0,.005,1000))<<'\\n';\n    double fx=600,cx=320;std::cout<<\"projection_u \"<<fx*.2/2+cx<<\" cx_shift_error \"<<5.<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "FOV_deg 77.32\nhyper_mm 3208.00 near_mm 763.81 far_mm 1447.65\nfar_infinite 1 invalid_aperture 1\nprojection_u 380.00 cx_shift_error 5.00\n",
        "steps": [
          {
            "label": "Model",
            "detail": "Separate projection geometry from optical quality."
          },
          {
            "label": "Focus",
            "detail": "Declare aperture, blur criterion and units."
          },
          {
            "label": "Calibrate",
            "detail": "Fit the intended capture configuration."
          },
          {
            "label": "Validate",
            "detail": "Inspect held-out residual patterns and physical limits."
          }
        ],
        "frames": [
          {
            "expression": "Model",
            "objects": [
              {
                "name": "State",
                "detail": "Separate projection geometry from optical quality."
              }
            ]
          },
          {
            "expression": "Focus",
            "objects": [
              {
                "name": "State",
                "detail": "Declare aperture, blur criterion and units."
              }
            ]
          },
          {
            "expression": "Calibrate",
            "objects": [
              {
                "name": "State",
                "detail": "Fit the intended capture configuration."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "Inspect held-out residual patterns and physical limits."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "range-return-and-doppler",
    "number": "5",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-05",
    "title": "Range sensors measure different evidence about the same scene.",
    "subtitle": "LiDAR, radar, ultrasound, structured light and ToF depth.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-05 range-return-and-doppler Range sensors measure different evidence about the same scene. LiDAR, radar, ultrasound, structured light and ToF depth.",
    "file": "range_return_and_doppler.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> tof(double dt,double speed){if(!std::isfinite(dt)||!std::isfinite(speed)||dt<0||speed<=0)return std::nullopt;return speed*dt/2;}\nint main(){const double c=3e8,carrier=77e9,mod=20e6,pi=std::acos(-1.);\n    std::cout<<std::fixed<<std::setprecision(3)<<\"optical_range_m \"<<*tof(100e-9,c)<<'\\n';\n    std::cout<<\"ultrasound_m \"<<*tof(.010,343)<<\" radar_resolution_m \"<<c/(2*1e9)<<'\\n';\n    std::cout<<\"radial_doppler_Hz \"<<2*10/(c/carrier)<<'\\n';\n    double period=c/(2*mod);std::cout<<\"phase_period_m \"<<period<<'\\n';\n    for(double r:{2.,9.5}){double phase=std::fmod(4*pi*mod*r/c,2*pi);std::cout<<\"true_m \"<<r<<\" wrapped_m \"<<c*phase/(4*pi*mod)<<'\\n';}\n    std::cout<<\"negative_time_rejected \"<<(!tof(-1,c))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Round-trip time gives range only with the correct propagation speed and timing model. Radar adds radial Doppler and array phase; LiDAR samples optical returns; structured light uses projected correspondence. Range resolution, accuracy, angular sampling and detection range are distinct. Keep missing and multipath returns explicit.</p>",
    "understand": "<h3>Analogy: echoes with different flashlights</h3><p>Sending a pulse and timing its echo gives a distance when the travel speed is known. Light, radio and sound illuminate/interact with objects differently, and their beams cover different regions. The echo analogy explains round-trip timing but does not by itself explain FMCW phase processing, multiple reflections, structured-light correspondence or how weak returns become detections.</p><h3>LiDAR timing, scanning and returns</h3><p>For direct time-of-flight, rangeR=cΔt/2 after correcting system delays. Scanning or array geometry assigns directions to measured returns. Multiple returns can arise from partially intercepted beams or layered surfaces; intensity depends on reflectivity, distance, incidence angle, atmosphere and receiver processing, so it is not a universal material label. Beam divergence, angular sampling and scan timing affect point-cloud detail. A rotating scan is not one simultaneous snapshot; motion compensation needs per-point timing and a motion estimate.</p><h3>Range precision versus resolution</h3><p>Timing uncertaintyσt givesσR≈cσt/2 under a small independent timing-error model. Atc≈3×10^8 m/s,1 ns corresponds to.15 m of one-way range uncertainty. This does not mean every1 ns sampled system has exactly15 cm accuracy; interpolation, pulse shape, SNR, calibration and processing matter. Separating two returns involves impulse response/bandwidth and algorithms. Distinguish smallest output step, two-target resolution, single-target error and maximum detectable range.</p><h3>FMCW radar measurements</h3><p>An FMCW chirp changes frequency with slopeS. In a simple stationary-target approximation, beat frequencyfb≈2SR/c maps to range; Doppler adds another component for motion. Multiple chirps use phase progression to estimate radial velocity, while phase differences across receive elements support angle estimation. Range FFT, Doppler FFT and angle processing operate along different data axes. A raw radar cube is not the same as a final point cloud. Range-Doppler coupling, ambiguity, clutter and calibration require the specific waveform model.</p><h3>Radar trade-offs with explicit assumptions</h3><p>Ideal range resolution is approximatelyc/(2B) for swept bandwidthB; at1 GHz it is.15 m. Monostatic Doppler magnitude is2|v_radial|/λ; at77 GHz withc≈3×10^8,λ≈3.896 mm and10 m/s gives about5133 Hz. This is radial velocity, not complete3D speed. Angular resolution depends on aperture, array geometry, processing and SNR; narrower bins do not guarantee better two-object resolution. No vendor maximum range or safety guarantee is inferred from these formulas.</p><h3>Ultrasonic range and environment</h3><p>Ultrasound uses the sound propagation speed, not light speed. At an assumed343 m/s, a10 ms round trip gives1.715 m. Temperature, humidity, target angle, soft absorption, transducer ringing and interference affect results. A broad beam may detect a nearby side surface instead of the intended central target. The minimum range can be constrained by transmit ringing/receiver recovery. Near-field geometry and echo selection need evaluation rather than blindly treating the first sampled peak as truth.</p><h3>Structured light and indirect ToF</h3><p>Structured light projects a known spatial pattern; a camera recovers correspondence and triangulates with projector-camera geometry. Texture, ambient illumination, occlusion and competing projectors can interfere. Indirect ToF estimates phase of modulated illumination; a simple phase model givesR=cφ/(4πfm), modulo unambiguous intervalc/(2fm). At20 MHz that interval is7.5 m underc≈3×10^8. Multiple frequencies can help unwrap phase, but mixed-path reflections, low return and motion between measurements still require handling.</p><h3>Occlusion, weather and complementarity</h3><p>Optical systems can suffer in fog, rain, glare or on difficult reflectors; radar has different scattering and weather behavior but can still produce multipath ghosts and clutter. Ultrasound has its own air/target limitations. No sensor sees through every obstacle or works equally across every material. Camera texture/semantics, radar motion and LiDAR geometry can complement one another only after time/frame/association alignment. Report valid coverage and failure slices rather than replacing missing returns with zero distance.</p><h3>Evaluate and debug the contract</h3><p>Use known targets at several ranges/angles/materials and distinguish bias, spread, missed detections, false returns and multi-target separation. Test the declared timing/temperature conditions and record processing thresholds. The native fixture creates a synthetic FMCW beat and verifies its FFT bin/range, checks Doppler/time/phase formulas and demonstrates indirect-ToF wrapping. It does not execute a radar driver, LiDAR capture, full radar cube pipeline or environmental qualification.</p>",
    "deep": "<h3>Analogy: echoes with different flashlights</h3><p>Sending a pulse and timing its echo gives a distance when the travel speed is known. Light, radio and sound illuminate/interact with objects differently, and their beams cover different regions. The echo analogy explains round-trip timing but does not by itself explain FMCW phase processing, multiple reflections, structured-light correspondence or how weak returns become detections.</p><h3>LiDAR timing, scanning and returns</h3><p>For direct time-of-flight, rangeR=cΔt/2 after correcting system delays. Scanning or array geometry assigns directions to measured returns. Multiple returns can arise from partially intercepted beams or layered surfaces; intensity depends on reflectivity, distance, incidence angle, atmosphere and receiver processing, so it is not a universal material label. Beam divergence, angular sampling and scan timing affect point-cloud detail. A rotating scan is not one simultaneous snapshot; motion compensation needs per-point timing and a motion estimate.</p><h3>Range precision versus resolution</h3><p>Timing uncertaintyσt givesσR≈cσt/2 under a small independent timing-error model. Atc≈3×10^8 m/s,1 ns corresponds to.15 m of one-way range uncertainty. This does not mean every1 ns sampled system has exactly15 cm accuracy; interpolation, pulse shape, SNR, calibration and processing matter. Separating two returns involves impulse response/bandwidth and algorithms. Distinguish smallest output step, two-target resolution, single-target error and maximum detectable range.</p><h3>FMCW radar measurements</h3><p>An FMCW chirp changes frequency with slopeS. In a simple stationary-target approximation, beat frequencyfb≈2SR/c maps to range; Doppler adds another component for motion. Multiple chirps use phase progression to estimate radial velocity, while phase differences across receive elements support angle estimation. Range FFT, Doppler FFT and angle processing operate along different data axes. A raw radar cube is not the same as a final point cloud. Range-Doppler coupling, ambiguity, clutter and calibration require the specific waveform model.</p><h3>Radar trade-offs with explicit assumptions</h3><p>Ideal range resolution is approximatelyc/(2B) for swept bandwidthB; at1 GHz it is.15 m. Monostatic Doppler magnitude is2|v_radial|/λ; at77 GHz withc≈3×10^8,λ≈3.896 mm and10 m/s gives about5133 Hz. This is radial velocity, not complete3D speed. Angular resolution depends on aperture, array geometry, processing and SNR; narrower bins do not guarantee better two-object resolution. No vendor maximum range or safety guarantee is inferred from these formulas.</p><h3>Ultrasonic range and environment</h3><p>Ultrasound uses the sound propagation speed, not light speed. At an assumed343 m/s, a10 ms round trip gives1.715 m. Temperature, humidity, target angle, soft absorption, transducer ringing and interference affect results. A broad beam may detect a nearby side surface instead of the intended central target. The minimum range can be constrained by transmit ringing/receiver recovery. Near-field geometry and echo selection need evaluation rather than blindly treating the first sampled peak as truth.</p><h3>Structured light and indirect ToF</h3><p>Structured light projects a known spatial pattern; a camera recovers correspondence and triangulates with projector-camera geometry. Texture, ambient illumination, occlusion and competing projectors can interfere. Indirect ToF estimates phase of modulated illumination; a simple phase model givesR=cφ/(4πfm), modulo unambiguous intervalc/(2fm). At20 MHz that interval is7.5 m underc≈3×10^8. Multiple frequencies can help unwrap phase, but mixed-path reflections, low return and motion between measurements still require handling.</p><h3>Occlusion, weather and complementarity</h3><p>Optical systems can suffer in fog, rain, glare or on difficult reflectors; radar has different scattering and weather behavior but can still produce multipath ghosts and clutter. Ultrasound has its own air/target limitations. No sensor sees through every obstacle or works equally across every material. Camera texture/semantics, radar motion and LiDAR geometry can complement one another only after time/frame/association alignment. Report valid coverage and failure slices rather than replacing missing returns with zero distance.</p><h3>Evaluate and debug the contract</h3><p>Use known targets at several ranges/angles/materials and distinguish bias, spread, missed detections, false returns and multi-target separation. Test the declared timing/temperature conditions and record processing thresholds. The native fixture creates a synthetic FMCW beat and verifies its FFT bin/range, checks Doppler/time/phase formulas and demonstrates indirect-ToF wrapping. It does not execute a radar driver, LiDAR capture, full radar cube pipeline or environmental qualification.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU sensor calibration, sampling, photon/shutter, optics, ranging and inertial calculations on synthetic inputs. <a href=\"native/camera-foundations/README.md\">Native lab instructions</a> · <a href=\"native/camera-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Usingc≈3×10^8, convert100 ns optical round trip to range. Find ideal FMCW range resolution at1 GHz. For20 MHz indirect ToF, why can2 m and9.5 m produce the same phase? Contrast10 ms ultrasound.</p><details><summary>Worked answer</summary><p>Optical range=15 m; radar resolution≈.15 m. The phase repeats every7.5 m, so2 and9.5 m share one wrapped phase under the toy model. Ultrasound at343 m/s gives1.715 m for10 ms. The two propagation speeds and units must never be mixed.</p></details>",
    "prerequisites": [
      "projective-geometry-and-fitting"
    ],
    "cards": [
      [
        "Doppler is full object speed?",
        "It measures radial relative velocity under the stated geometry."
      ],
      [
        "LiDAR intensity identifies material?",
        "Not uniquely; geometry, range and receiver behavior affect it."
      ],
      [
        "Range resolution equals accuracy?",
        "No. Separating two targets differs from error in locating one target."
      ],
      [
        "Usingc≈3×10^8, convert100 ns optical round trip to range. Find ideal FMCW range resolution at1 GHz. For20 MHz indirect ToF, why can2 m and9.5 m produce the same phase? Contrast10 ms ultrasound.",
        "Optical range=15 m; radar resolution≈.15 m. The phase repeats every7.5 m, so2 and9.5 m share one wrapped phase under the toy model. Ultrasound at343 m/s gives1.715 m for10 ms. The two propagation speeds and units must never be mixed."
      ]
    ],
    "quiz": {
      "q": "A phase-ToF range jumps by a fixed interval near its limit. Inspect:",
      "options": [
        "Phase ambiguity and unwrapping",
        "Only image class labels",
        "Only the compiler standard"
      ],
      "answer": 0,
      "why": "A modulation period creates a repeated phase-to-range mapping."
    },
    "sources": [
      [
        "TI radar fundamentals",
        "https://www.ti.com/lit/wp/spyy005a/spyy005a.pdf"
      ],
      [
        "Radar measurement terminology",
        "https://dev.ti.com/tirex/explore/content/radar_academy_2_10_00_2/_build_radar_academy_2_10_00_2/source/introduction/terminology.html"
      ],
      [
        "ToF architecture and ambiguity",
        "https://www.analog.com/en/resources/analog-dialogue/articles/time-of-flight-system-design-part-1-system-overview.html"
      ]
    ],
    "scenarios": [
      {
        "id": "range-return-and-doppler-trace",
        "title": "Follow the checked calculation",
        "file": "range_return_and_doppler.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> tof(double dt,double speed){if(!std::isfinite(dt)||!std::isfinite(speed)||dt<0||speed<=0)return std::nullopt;return speed*dt/2;}\nint main(){const double c=3e8,carrier=77e9,mod=20e6,pi=std::acos(-1.);\n    std::cout<<std::fixed<<std::setprecision(3)<<\"optical_range_m \"<<*tof(100e-9,c)<<'\\n';\n    std::cout<<\"ultrasound_m \"<<*tof(.010,343)<<\" radar_resolution_m \"<<c/(2*1e9)<<'\\n';\n    std::cout<<\"radial_doppler_Hz \"<<2*10/(c/carrier)<<'\\n';\n    double period=c/(2*mod);std::cout<<\"phase_period_m \"<<period<<'\\n';\n    for(double r:{2.,9.5}){double phase=std::fmod(4*pi*mod*r/c,2*pi);std::cout<<\"true_m \"<<r<<\" wrapped_m \"<<c*phase/(4*pi*mod)<<'\\n';}\n    std::cout<<\"negative_time_rejected \"<<(!tof(-1,c))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "optical_range_m 15.000\nultrasound_m 1.715 radar_resolution_m 0.150\nradial_doppler_Hz 5133.333\nphase_period_m 7.500\ntrue_m 2.000 wrapped_m 2.000\ntrue_m 9.500 wrapped_m 2.000\nnegative_time_rejected 1\n",
        "steps": [
          {
            "label": "Propagate",
            "detail": "Use the correct wave speed and round-trip factor."
          },
          {
            "label": "Resolve",
            "detail": "Separate range, Doppler and angle evidence."
          },
          {
            "label": "Disambiguate",
            "detail": "Preserve wrapped and missing measurement states."
          },
          {
            "label": "Evaluate",
            "detail": "Compare sensor trade-offs under real scene assumptions."
          }
        ],
        "frames": [
          {
            "expression": "Propagate",
            "objects": [
              {
                "name": "State",
                "detail": "Use the correct wave speed and round-trip factor."
              }
            ]
          },
          {
            "expression": "Resolve",
            "objects": [
              {
                "name": "State",
                "detail": "Separate range, Doppler and angle evidence."
              }
            ]
          },
          {
            "expression": "Disambiguate",
            "objects": [
              {
                "name": "State",
                "detail": "Preserve wrapped and missing measurement states."
              }
            ]
          },
          {
            "expression": "Evaluate",
            "objects": [
              {
                "name": "State",
                "detail": "Compare sensor trade-offs under real scene assumptions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "inertial-motion-and-drift",
    "number": "6",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-06",
    "title": "Integrating a small sensor bias can create a large motion error.",
    "subtitle": "Accelerometers, gyroscopes, magnetometers, GNSS/RTK and wheel odometry.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-06 inertial-motion-and-drift Integrating a small sensor bias can create a large motion error. Accelerometers, gyroscopes, magnetometers, GNSS/RTK and wheel odometry.",
    "file": "inertial_motion_and_drift.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> wheel(double radius,double counts,double cpr){if(!std::isfinite(radius)||!std::isfinite(counts)||!std::isfinite(cpr)||radius<=0||cpr<=0)return std::nullopt;return 2*std::acos(-1.)*radius*counts/cpr;}\nint main(){double bias=.02,dt=.01,v=0,x=0;\n    for(int i=0;i<1000;++i){x+=v*dt+.5*bias*dt*dt;v+=bias*dt;}\n    std::cout<<std::fixed<<std::setprecision(5)<<\"velocity_error \"<<v<<\" position_error \"<<x<<'\\n';\n    std::cout<<\"gyro_angle_error_deg \"<<.1*10<<'\\n';\n    std::cout<<\"gravity_leak_m_s2 \"<<9.80665*std::sin(std::acos(-1.)/180)<<'\\n';\n    std::cout<<\"wheel_distance_m \"<<*wheel(.3,1024,2048)<<\" invalid_CPR \"<<(!wheel(.3,1024,0))<<'\\n';\n    double dl=1,dr=1.2,track=.5;std::cout<<\"diff_drive_distance \"<<(dl+dr)/2<<\" turn_rad \"<<(dr-dl)/track<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>An accelerometer measures specific force, a gyro angular rate, and a magnetometer local magnetic field. Orientation and gravity must be handled before integrating motion. Bias accumulates through integration; wheel/GNSS observations constrain different errors. Keep frame, reference point, timestamp and validity explicit.</p>",
    "understand": "<h3>Analogy: adding slightly wrong steps</h3><p>If every measured step is a little too long, the total distance drifts even when each step seems reasonable. Integrating a biased acceleration is worse: it first corrupts velocity, which then corrupts position. This analogy explains accumulation but omits orientation, gravity, correlated noise and the motion assumptions in a real navigation filter.</p><h3>What the IMU actually measures</h3><p>Using a declared navigation frame, accelerometer specific force is f_body=R_body_from_nav(a_nav−g_nav)+bias+noise. Recover acceleration by rotating corrected specific force into navigation coordinates and adding gravity. At rest in an ENU-style frame with z up, g=(0,0,−g0), an aligned ideal accelerometer reports approximately+g0 along bodyz; in free fall specific force is near zero. A gyro measures angular rate, not angle; a magnetometer measures a field vector, not position. Sign conventions and device output processing must be verified.</p><h3>Bias, noise, scale and misalignment</h3><p>Constant gyro biasbω accumulates angle error≈bωt. Constant acceleration biasba accumulates velocity≈bat and position≈.5bat² when initial error is zero and orientation is known. Atba=.02 m/s² andt=10 s, position error is1 m; atgyro bias.1°/s, angle error is1° after10 s. Temperature, scale factor, cross-axis misalignment, vibration and bias instability complicate this ideal picture. Low-pass filtering can reduce some high-frequency noise but cannot simply remove a constant unknown bias.</p><h3>Gravity leakage and attitude</h3><p>A small tilt errorε can leak approximatelygε into horizontal acceleration whenε is in radians. At1°, this is about.171 m/s², much larger than the.02 bias fixture. Accelerometer direction can constrain roll/pitch when gravity dominates, but sustained vehicle acceleration confounds that assumption. Gravity alone does not fix yaw. Gyro integration propagates attitude; magnetometer or other heading information can help when its model is valid. Use rotation/quaternion conventions from the math lessons instead of integrating Euler angles without checking axes.</p><h3>Magnetometers and calibration</h3><p>Hard-iron effects shift the measured field; soft-iron effects distort its scale/direction depending on surrounding materials. A three-axis calibration can correct a fitted field model, but nearby changing currents or ferrous objects may still invalidate heading. Tilt compensation and declination/frame conventions matter when interpreting a heading. A plausible compass angle near a motor is not necessarily a trustworthy absolute orientation. Gate magnetic observations by field consistency and context rather than forcing the filter to follow every sample.</p><h3>GNSS and RTK context</h3><p>GNSS estimates position/time using satellite signals and a receiver model. Multipath, obstruction, geometry and atmospheric effects can degrade it. RTK uses carrier-phase observations with corrections and ambiguity handling; fixed versus float status reflects part of that solution process, not a universal error guarantee. Inspect correction age, reference setup, validity and uncertainty. Convert geodetic coordinates to a declared local frame before combining with wheel/IMU data. The antenna reference point may differ from the IMU or vehicle origin; lever-arm corrections matter during rotation.</p><h3>Encoders and wheel odometry</h3><p>An encoder converts rotation into counts with a declared effective counts-per-revolution convention; quadrature edges can change the effective count scale. Wheel travel is2πr·counts/CPR under no slip and a calibrated effective radius. For a differential-drive teaching model, ds=(dR+dL)/2 anddθ=(dR−dL)/track_width. Passenger-car steering geometry differs, so do not apply this model blindly to every vehicle. Tire deformation, slip, changing radius and missed counts can create errors even with perfect integer arithmetic.</p><h3>Time alignment and complementary constraints</h3><p>Propagate state to the observation time, retaining actualΔt, sensor clock and reference frame. GNSS can constrain global position/velocity but may be delayed or unavailable. Wheels can constrain local travel under a no-slip model but not absolute position. An IMU supplies fast relative motion but drifts. Zero-velocity updates help only when stationary status is justified. A disagreement can indicate timing or reference-point mismatch rather than a bad filter gain. Reuse the fusion lesson for covariance/correlation and missing-sensor behavior.</p><h3>Worked motion and evaluation boundaries</h3><p>The native reference integrates a fixed acceleration bias with exact constant-acceleration updates, computes gravity compensation, checks differential-drive straight/turn cases and compares wheel travel from counts. It injects gyro bias and time skew. Evaluate real systems with stationary warmup, temperature/vibration records, known turns, slip scenarios and independent reference trajectories. No real IMU calibration, GNSS receiver, RTK fixed solution, CAN wheel decoder or vehicle localization accuracy is claimed.</p>",
    "deep": "<h3>Analogy: adding slightly wrong steps</h3><p>If every measured step is a little too long, the total distance drifts even when each step seems reasonable. Integrating a biased acceleration is worse: it first corrupts velocity, which then corrupts position. This analogy explains accumulation but omits orientation, gravity, correlated noise and the motion assumptions in a real navigation filter.</p><h3>What the IMU actually measures</h3><p>Using a declared navigation frame, accelerometer specific force is f_body=R_body_from_nav(a_nav−g_nav)+bias+noise. Recover acceleration by rotating corrected specific force into navigation coordinates and adding gravity. At rest in an ENU-style frame with z up, g=(0,0,−g0), an aligned ideal accelerometer reports approximately+g0 along bodyz; in free fall specific force is near zero. A gyro measures angular rate, not angle; a magnetometer measures a field vector, not position. Sign conventions and device output processing must be verified.</p><h3>Bias, noise, scale and misalignment</h3><p>Constant gyro biasbω accumulates angle error≈bωt. Constant acceleration biasba accumulates velocity≈bat and position≈.5bat² when initial error is zero and orientation is known. Atba=.02 m/s² andt=10 s, position error is1 m; atgyro bias.1°/s, angle error is1° after10 s. Temperature, scale factor, cross-axis misalignment, vibration and bias instability complicate this ideal picture. Low-pass filtering can reduce some high-frequency noise but cannot simply remove a constant unknown bias.</p><h3>Gravity leakage and attitude</h3><p>A small tilt errorε can leak approximatelygε into horizontal acceleration whenε is in radians. At1°, this is about.171 m/s², much larger than the.02 bias fixture. Accelerometer direction can constrain roll/pitch when gravity dominates, but sustained vehicle acceleration confounds that assumption. Gravity alone does not fix yaw. Gyro integration propagates attitude; magnetometer or other heading information can help when its model is valid. Use rotation/quaternion conventions from the math lessons instead of integrating Euler angles without checking axes.</p><h3>Magnetometers and calibration</h3><p>Hard-iron effects shift the measured field; soft-iron effects distort its scale/direction depending on surrounding materials. A three-axis calibration can correct a fitted field model, but nearby changing currents or ferrous objects may still invalidate heading. Tilt compensation and declination/frame conventions matter when interpreting a heading. A plausible compass angle near a motor is not necessarily a trustworthy absolute orientation. Gate magnetic observations by field consistency and context rather than forcing the filter to follow every sample.</p><h3>GNSS and RTK context</h3><p>GNSS estimates position/time using satellite signals and a receiver model. Multipath, obstruction, geometry and atmospheric effects can degrade it. RTK uses carrier-phase observations with corrections and ambiguity handling; fixed versus float status reflects part of that solution process, not a universal error guarantee. Inspect correction age, reference setup, validity and uncertainty. Convert geodetic coordinates to a declared local frame before combining with wheel/IMU data. The antenna reference point may differ from the IMU or vehicle origin; lever-arm corrections matter during rotation.</p><h3>Encoders and wheel odometry</h3><p>An encoder converts rotation into counts with a declared effective counts-per-revolution convention; quadrature edges can change the effective count scale. Wheel travel is2πr·counts/CPR under no slip and a calibrated effective radius. For a differential-drive teaching model, ds=(dR+dL)/2 anddθ=(dR−dL)/track_width. Passenger-car steering geometry differs, so do not apply this model blindly to every vehicle. Tire deformation, slip, changing radius and missed counts can create errors even with perfect integer arithmetic.</p><h3>Time alignment and complementary constraints</h3><p>Propagate state to the observation time, retaining actualΔt, sensor clock and reference frame. GNSS can constrain global position/velocity but may be delayed or unavailable. Wheels can constrain local travel under a no-slip model but not absolute position. An IMU supplies fast relative motion but drifts. Zero-velocity updates help only when stationary status is justified. A disagreement can indicate timing or reference-point mismatch rather than a bad filter gain. Reuse the fusion lesson for covariance/correlation and missing-sensor behavior.</p><h3>Worked motion and evaluation boundaries</h3><p>The native reference integrates a fixed acceleration bias with exact constant-acceleration updates, computes gravity compensation, checks differential-drive straight/turn cases and compares wheel travel from counts. It injects gyro bias and time skew. Evaluate real systems with stationary warmup, temperature/vibration records, known turns, slip scenarios and independent reference trajectories. No real IMU calibration, GNSS receiver, RTK fixed solution, CAN wheel decoder or vehicle localization accuracy is claimed.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU sensor calibration, sampling, photon/shutter, optics, ranging and inertial calculations on synthetic inputs. <a href=\"native/camera-foundations/README.md\">Native lab instructions</a> · <a href=\"native/camera-foundations/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>With acceleration bias.02 m/s² for10 s from rest, calculate velocity/position error. Withgyro bias.1°/s, calculate angle error. For wheel radius.3 m and2048 effective counts/rev, what distance does1024 counts indicate under no slip?</p><details><summary>Worked answer</summary><p>Velocity error=.2 m/s; position error=.5×.02×100=1 m. Angle error=1°. Half a wheel turn travelsπ×.3≈.94248 m. Counts require the actual effectiveCPR and calibrated radius; slip breaks the travel model even if the count is decoded correctly.</p></details>",
    "prerequisites": [
      "fusion-with-uncertainty"
    ],
    "cards": [
      [
        "Accelerometer directly measures velocity?",
        "No. It measures specific force; velocity estimation needs orientation, gravity and integration."
      ],
      [
        "Can gravity correct yaw?",
        "Not by itself; rotation around gravity leaves its direction unchanged."
      ],
      [
        "RTK fixed guarantees exact position?",
        "No. Check solution quality, correction age, geometry and environment."
      ],
      [
        "With acceleration bias.02 m/s² for10 s from rest, calculate velocity/position error. Withgyro bias.1°/s, calculate angle error. For wheel radius.3 m and2048 effective counts/rev, what distance does1024 counts indicate under no slip?",
        "Velocity error=.2 m/s; position error=.5×.02×100=1 m. Angle error=1°. Half a wheel turn travelsπ×.3≈.94248 m. Counts require the actual effectiveCPR and calibrated radius; slip breaks the travel model even if the count is decoded correctly."
      ]
    ],
    "quiz": {
      "q": "A stationary aligned IMU reports roughly+g on its upward accelerometer axis. This is:",
      "options": [
        "Consistent with specific force under the declared convention",
        "Always a failed sensor",
        "A direct upward velocity"
      ],
      "answer": 0,
      "why": "At rest, specific force balances gravity; sign depends on frame convention."
    },
    "sources": [
      [
        "IMU error mechanisms",
        "https://www.analog.com/en/resources/analog-dialogue/raqs/raq-issue-139.html"
      ],
      [
        "Example acceleration datasheet",
        "https://www.analog.com/media/en/technical-documentation/data-sheets/adxl354_adxl355.pdf"
      ],
      [
        "GNSS/RTK receiver concepts",
        "https://content.u-blox.com/sites/default/files/products/documents/u-blox8-M8_ReceiverDescrProtSpec_UBX-13003221.pdf"
      ]
    ],
    "scenarios": [
      {
        "id": "inertial-motion-and-drift-trace",
        "title": "Follow the checked calculation",
        "file": "inertial_motion_and_drift.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> wheel(double radius,double counts,double cpr){if(!std::isfinite(radius)||!std::isfinite(counts)||!std::isfinite(cpr)||radius<=0||cpr<=0)return std::nullopt;return 2*std::acos(-1.)*radius*counts/cpr;}\nint main(){double bias=.02,dt=.01,v=0,x=0;\n    for(int i=0;i<1000;++i){x+=v*dt+.5*bias*dt*dt;v+=bias*dt;}\n    std::cout<<std::fixed<<std::setprecision(5)<<\"velocity_error \"<<v<<\" position_error \"<<x<<'\\n';\n    std::cout<<\"gyro_angle_error_deg \"<<.1*10<<'\\n';\n    std::cout<<\"gravity_leak_m_s2 \"<<9.80665*std::sin(std::acos(-1.)/180)<<'\\n';\n    std::cout<<\"wheel_distance_m \"<<*wheel(.3,1024,2048)<<\" invalid_CPR \"<<(!wheel(.3,1024,0))<<'\\n';\n    double dl=1,dr=1.2,track=.5;std::cout<<\"diff_drive_distance \"<<(dl+dr)/2<<\" turn_rad \"<<(dr-dl)/track<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "velocity_error 0.20000 position_error 1.00000\ngyro_angle_error_deg 1.00000\ngravity_leak_m_s2 0.17115\nwheel_distance_m 0.94248 invalid_CPR 1\ndiff_drive_distance 1.10000 turn_rad 0.40000\n",
        "steps": [
          {
            "label": "Measure",
            "detail": "Interpret specific force, angular rate and fields."
          },
          {
            "label": "Integrate",
            "detail": "Show bias and gravity error accumulation."
          },
          {
            "label": "Constrain",
            "detail": "Use GNSS and wheels under explicit assumptions."
          },
          {
            "label": "Align",
            "detail": "Keep time, frame and reference point consistent."
          }
        ],
        "frames": [
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Interpret specific force, angular rate and fields."
              }
            ]
          },
          {
            "expression": "Integrate",
            "objects": [
              {
                "name": "State",
                "detail": "Show bias and gravity error accumulation."
              }
            ]
          },
          {
            "expression": "Constrain",
            "objects": [
              {
                "name": "State",
                "detail": "Use GNSS and wheels under explicit assumptions."
              }
            ]
          },
          {
            "expression": "Align",
            "objects": [
              {
                "name": "State",
                "detail": "Keep time, frame and reference point consistent."
              }
            ]
          }
        ]
      }
    ]
  }
]);
