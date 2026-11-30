window.STUDIO_DATA.lessons.push(...[
  {
    "id": "supporting-sensors-and-health",
    "number": "7",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-07",
    "title": "Small supporting sensors often explain a large system failure.",
    "subtitle": "Temperature, pressure, magnetic, current, proximity, touch, force and audio measurements.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-07 supporting-sensors-and-health Small supporting sensors often explain a large system failure. Temperature, pressure, magnetic, current, proximity, touch, force and audio measurements.",
    "file": "supporting_sensors_and_health.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> current(double volts,double ohms){if(!std::isfinite(volts)||!std::isfinite(ohms)||ohms<=0)return std::nullopt;return volts/ohms;}\nint main(){auto i=current(.05,.01);std::cout<<std::fixed<<std::setprecision(3);\n    std::cout<<\"current_A \"<<*i<<\" shunt_W \"<<(*i)*(*i)*.01<<'\\n';\n    // Linear RTD teaching approximation near its reference, not a full sensor law.\n    std::cout<<\"RTD_temperature_C \"<<(119.25/100-1)/.00385<<'\\n';\n    bool hot=false;for(double t:{79.,81.,78.,76.,74.}){if(t>=80)hot=true;else if(t<75)hot=false;std::cout<<(hot?\"hot\":\"normal\")<<'\\n';}\n    std::cout<<\"invalid_shunt \"<<(!current(.05,0))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose a transducer for the physical quantity and environment, then preserve its units, calibration, bandwidth and validity. Temperature and current can explain throttling or brownouts; pressure, force and proximity describe other conditions. A threshold needs hysteresis and timing, not just one noisy comparison.</p>",
    "understand": "<h3>Analogy: dashboard instruments for the machine</h3><p>A car dashboard combines fuel, temperature and speed because no single gauge explains the whole vehicle. Likewise, a board temperature, rail current and fan vibration can explain a dropped camera stream. The analogy does not make correlated readings causal proof: a hot board and a slow pipeline may share a workload cause, and instrumentation itself has lag.</p><h3>Temperature and pressure choices</h3><p>An RTD changes resistance with temperature and often needs excitation and lead-resistance compensation. A thermistor offers strong but nonlinear resistance change; its model, self-heating and temperature range matter. A thermocouple measures a voltage related to a junction temperature difference and needs reference-junction treatment. Silicon sensors may provide conditioned analog/digital readings. Mounting determines what temperature is actually measured: board, package, air and junction differ. Pressure sensors may report absolute, gauge or differential pressure; these are distinct references, not interchangeable labels.</p><h3>Magnetic and current sensing</h3><p>A Hall sensor responds to magnetic field and can support position/proximity or current sensing with appropriate geometry. A shunt measures current through V=IR; amplifier offset, common-mode range, resistor tolerance and heating affect the result. Hall-based current measurement has its own offset, bandwidth and magnetic-interference behavior. For a declared 10 mΩ shunt at 5 A, voltage is 50 mV and dissipationI²R=.25 W. A measurement method is not automatically suitable for every voltage domain or isolation requirement.</p><h3>Proximity, touch and force</h3><p>Capacitive proximity/touch senses changes in an electric-field/capacitance system; moisture, gloves, grounding and parasitic capacitance can change behavior. Inductive proximity detects suitable conductive targets; optical and ultrasonic methods have different material and geometry limitations. Force/strain measurements may use a bridge with excitation, amplification and temperature compensation; mechanical mounting and creep matter. A contact switch needs debounce, while a pressure value needs calibration and units. Do not convert every raw count into the same generic confidence percentage.</p><h3>Microphones and vibration</h3><p>A microphone measures acoustic pressure through its transduction and output path. Analog, PDM and I2S outputs require different acquisition/decimation contracts. Sample rate, anti-alias filtering, clipping, channel order and clock alignment affect audio features. Digital dBFS refers to full-scale coding, whereas dB SPL requires an acoustic calibration/reference. Accelerometer vibration spectra can reveal mechanical changes, but mounting, speed/load and bandwidth influence them. A new spectral peak is evidence to investigate, not a diagnosis by itself.</p><h3>Thresholds, hysteresis and debounce</h3><p>For an illustrative thermal state, enter hot at 80°C and leave only below 75°C. A sequence 79,81,78,76,74 yields normal,hot,hot,hot,normal. A single 80°C threshold would chatter near the boundary. Duration requirements/debounce reject brief transients but add response delay. Missing data must remain unknown rather than normal; retain the last state separately from current validity. These thresholds are invented examples, not limits for Jetson, Qualcomm or any particular sensor.</p><h3>Combine telemetry with operating context</h3><p>Record timestamp, location/reference, calibration revision, sample age, workload, fan/power mode and units. Compare current rise with capture/inference activity, temperature with thermal lag, and dropped frames with power/clock events. Keep a raw measurement trace plus the derived alert reason so diagnostics remain explainable. Sensor readings can saturate or freeze; a constant value is not proof of stability. Check a reference or independent channel when investigating a suspected fault.</p><h3>Worked diagnostics and limits</h3><p>The executable computes shunt current/power, a simple linear RTD approximation and a hysteresis state sequence. The native companion additionally checks audio RMS/dBFS and debounce counting. It does not characterize a thermistor, pressure bridge, Hall device, force cell or microphone. For a real board, use its approved measurement points and component datasheets; the lesson teaches how to interpret telemetry rather than prescribing unverified electrical modifications.</p>",
    "deep": "<h3>Analogy: dashboard instruments for the machine</h3><p>A car dashboard combines fuel, temperature and speed because no single gauge explains the whole vehicle. Likewise, a board temperature, rail current and fan vibration can explain a dropped camera stream. The analogy does not make correlated readings causal proof: a hot board and a slow pipeline may share a workload cause, and instrumentation itself has lag.</p><h3>Temperature and pressure choices</h3><p>An RTD changes resistance with temperature and often needs excitation and lead-resistance compensation. A thermistor offers strong but nonlinear resistance change; its model, self-heating and temperature range matter. A thermocouple measures a voltage related to a junction temperature difference and needs reference-junction treatment. Silicon sensors may provide conditioned analog/digital readings. Mounting determines what temperature is actually measured: board, package, air and junction differ. Pressure sensors may report absolute, gauge or differential pressure; these are distinct references, not interchangeable labels.</p><h3>Magnetic and current sensing</h3><p>A Hall sensor responds to magnetic field and can support position/proximity or current sensing with appropriate geometry. A shunt measures current through V=IR; amplifier offset, common-mode range, resistor tolerance and heating affect the result. Hall-based current measurement has its own offset, bandwidth and magnetic-interference behavior. For a declared 10 mΩ shunt at 5 A, voltage is 50 mV and dissipationI²R=.25 W. A measurement method is not automatically suitable for every voltage domain or isolation requirement.</p><h3>Proximity, touch and force</h3><p>Capacitive proximity/touch senses changes in an electric-field/capacitance system; moisture, gloves, grounding and parasitic capacitance can change behavior. Inductive proximity detects suitable conductive targets; optical and ultrasonic methods have different material and geometry limitations. Force/strain measurements may use a bridge with excitation, amplification and temperature compensation; mechanical mounting and creep matter. A contact switch needs debounce, while a pressure value needs calibration and units. Do not convert every raw count into the same generic confidence percentage.</p><h3>Microphones and vibration</h3><p>A microphone measures acoustic pressure through its transduction and output path. Analog, PDM and I2S outputs require different acquisition/decimation contracts. Sample rate, anti-alias filtering, clipping, channel order and clock alignment affect audio features. Digital dBFS refers to full-scale coding, whereas dB SPL requires an acoustic calibration/reference. Accelerometer vibration spectra can reveal mechanical changes, but mounting, speed/load and bandwidth influence them. A new spectral peak is evidence to investigate, not a diagnosis by itself.</p><h3>Thresholds, hysteresis and debounce</h3><p>For an illustrative thermal state, enter hot at 80°C and leave only below 75°C. A sequence 79,81,78,76,74 yields normal,hot,hot,hot,normal. A single 80°C threshold would chatter near the boundary. Duration requirements/debounce reject brief transients but add response delay. Missing data must remain unknown rather than normal; retain the last state separately from current validity. These thresholds are invented examples, not limits for Jetson, Qualcomm or any particular sensor.</p><h3>Combine telemetry with operating context</h3><p>Record timestamp, location/reference, calibration revision, sample age, workload, fan/power mode and units. Compare current rise with capture/inference activity, temperature with thermal lag, and dropped frames with power/clock events. Keep a raw measurement trace plus the derived alert reason so diagnostics remain explainable. Sensor readings can saturate or freeze; a constant value is not proof of stability. Check a reference or independent channel when investigating a suspected fault.</p><h3>Worked diagnostics and limits</h3><p>The executable computes shunt current/power, a simple linear RTD approximation and a hysteresis state sequence. The native companion additionally checks audio RMS/dBFS and debounce counting. It does not characterize a thermistor, pressure bridge, Hall device, force cell or microphone. For a real board, use its approved measurement points and component datasheets; the lesson teaches how to interpret telemetry rather than prescribing unverified electrical modifications.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU supporting-sensor, interface-budget, characterization, message-contract, RAW/color and image-quality calculations on synthetic inputs. <a href=\"native/camera-closure/README.md\">Native lab instructions</a> · <a href=\"native/camera-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>A10 mΩ shunt reads 50 mV. Find current and power. Apply hot≥80 and cool&lt;75 to 79,81,78,76,74. Why is a missing sample not proof that temperature is normal?</p><details><summary>Worked answer</summary><p>Current=.05/.01=5 A; power=25×.01=.25 W. States: normal,hot,hot,hot,normal. Missing data contains no current thermal evidence; report unknown validity and retain history separately.</p></details>",
    "prerequisites": [
      "measurements-and-datasheets"
    ],
    "cards": [
      [
        "dBFS equals dB SPL?",
        "No. One refers to digital full scale; the other requires an acoustic pressure reference/calibration."
      ],
      [
        "What does hysteresis prevent?",
        "Rapid toggling near a threshold, at the cost of a deliberate entry/exit band."
      ],
      [
        "Why record sensor location?",
        "Package, board, air and junction temperatures can differ."
      ],
      [
        "A10 mΩ shunt reads 50 mV. Find current and power. Apply hot≥80 and cool<75 to 79,81,78,76,74. Why is a missing sample not proof that temperature is normal?",
        "Current=.05/.01=5 A; power=25×.01=.25 W. States: normal,hot,hot,hot,normal. Missing data contains no current thermal evidence; report unknown validity and retain history separately."
      ]
    ],
    "quiz": {
      "q": "A thermal reading disappears. Report:",
      "options": [
        "Unknown measurement validity with explicit retained state",
        "Definitely cool",
        "A temperature of0°C"
      ],
      "answer": 0,
      "why": "Missing telemetry must not silently become a healthy reading."
    },
    "sources": [
      [
        "TI sensing overview",
        "https://www.ti.com/technologies/sensing.html"
      ],
      [
        "Current-sensing approaches",
        "https://training-dev.ti.com/en-us/technologies/current-sensing-solutions"
      ]
    ],
    "scenarios": [
      {
        "id": "supporting-sensors-and-health-trace",
        "title": "Follow the checked calculation",
        "file": "supporting_sensors_and_health.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> current(double volts,double ohms){if(!std::isfinite(volts)||!std::isfinite(ohms)||ohms<=0)return std::nullopt;return volts/ohms;}\nint main(){auto i=current(.05,.01);std::cout<<std::fixed<<std::setprecision(3);\n    std::cout<<\"current_A \"<<*i<<\" shunt_W \"<<(*i)*(*i)*.01<<'\\n';\n    // Linear RTD teaching approximation near its reference, not a full sensor law.\n    std::cout<<\"RTD_temperature_C \"<<(119.25/100-1)/.00385<<'\\n';\n    bool hot=false;for(double t:{79.,81.,78.,76.,74.}){if(t>=80)hot=true;else if(t<75)hot=false;std::cout<<(hot?\"hot\":\"normal\")<<'\\n';}\n    std::cout<<\"invalid_shunt \"<<(!current(.05,0))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "current_A 5.000 shunt_W 0.250\nRTD_temperature_C 50.000\nnormal\nhot\nhot\nhot\nnormal\ninvalid_shunt 1\n",
        "steps": [
          {
            "label": "Transduce",
            "detail": "Identify the quantity, reference and measurement chain."
          },
          {
            "label": "Compute",
            "detail": "Preserve voltage/current/power and temperature units."
          },
          {
            "label": "Decide",
            "detail": "Separate thresholds, hysteresis and validity."
          },
          {
            "label": "Diagnose",
            "detail": "Correlate readings with workload and timing."
          }
        ],
        "frames": [
          {
            "expression": "Transduce",
            "objects": [
              {
                "name": "State",
                "detail": "Identify the quantity, reference and measurement chain."
              }
            ]
          },
          {
            "expression": "Compute",
            "objects": [
              {
                "name": "State",
                "detail": "Preserve voltage/current/power and temperature units."
              }
            ]
          },
          {
            "expression": "Decide",
            "objects": [
              {
                "name": "State",
                "detail": "Separate thresholds, hysteresis and validity."
              }
            ]
          },
          {
            "expression": "Diagnose",
            "objects": [
              {
                "name": "State",
                "detail": "Correlate readings with workload and timing."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sensor-links-and-bringup",
    "number": "8",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-08",
    "title": "A visible device address does not prove a working image path.",
    "subtitle": "Power, reset, clocks, control/data links, triggering, bandwidth and fault isolation.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-08 sensor-links-and-bringup A visible device address does not prove a working image path. Power, reset, clocks, control/data links, triggering, bandwidth and fault isolation.",
    "file": "sensor_links_and_bringup.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Link{bool power=false,clock=false,resetReleased=false,configured=false,streaming=false;\n    bool start(){if(!(power&&clock&&resetReleased&&configured))return false;streaming=true;return true;}};\nint main(){Link s;std::cout<<\"premature_start \"<<s.start()<<'\\n';s.power=s.clock=s.resetReleased=s.configured=true;std::cout<<\"ready_start \"<<s.start()<<'\\n';\n    double pixels=4.*1920*1080*30;\n    std::cout<<std::fixed<<std::setprecision(3)<<\"active_payload_Gbps \"<<pixels*12/1e9<<'\\n';\n    std::cout<<\"write_16bit_MB_s \"<<pixels*2/1e6<<\" one_read_write_MB_s \"<<pixels*4/1e6<<'\\n';\n    std::cout<<\"illustrative_20percent_Gbps \"<<pixels*12*1.2/1e9<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Bring-up follows dependencies: valid power/levels, reset/clock, control access, link configuration, streaming and capture. Control and pixel-data paths are distinct. Compute payload and memory traffic separately, then include documented transport overhead and margin. A synthetic state machine is not a board-specific power sequence.</p>",
    "understand": "<h3>Analogy: opening a building before delivering parcels</h3><p>Electricity, unlocked doors and a correct address are prerequisites for a delivery, but none proves parcels are flowing to the right room. Sensor control access resembles checking the address; the data receiver and buffers still need configuration. The analogy does not specify electrical timing: actual sequencing comes from the board/sensor documentation.</p><h3>Power, reset and clock dependencies</h3><p>Check the approved rails, voltage levels, reset polarity, reference clock and stabilization delays for the exact hardware. Power order, GPIO active level and clock frequency are not universal. A sensor PLL uses external clock and mode parameters; a wrong clock can affect exposure/frame timing or prevent streaming. Use the board-provided configuration rather than guessing a nearby frequency. The Linux sensor-driver reference describes clock and runtime-power responsibilities; an older vendor BSP may expose a different API surface.</p><h3>Separate control from image transport</h3><p>I2C or SPI often configures registers; a camera data path may use CSI-2, parallel, USB or Ethernet depending on the device. A serializer/deserializer arrangement can transport image data over a longer cable and expose a local interface to the SoC. In the user’s four-camera context, distinguish remote camera, serializer, cable, deserializer, CSI receiver and capture node. An I2C acknowledgement does not establish correct virtual-channel routing, lane configuration, pixel data type or receiver timing.</p><h3>Signals, cables and environment</h3><p>Logic levels, differential signaling, impedance/termination, grounding, shielding, connector pinout and cable loss are electrical contracts. EMI, vibration, temperature and supply transients can produce intermittent link errors rather than clean failures. Do not reuse unrelated termination or voltage assumptions across CAN, CSI or SerDes. Inspect documented error counters, link-lock status and capture behavior before changing multiple variables. A software timeout cannot identify a physical root cause on its own.</p><h3>Triggers and timing meaning</h3><p>Active-high/low level, edge selection, pulse width, trigger delay, exposure start and exposure midpoint must be distinguished. A shared pulse can synchronize a supported capture mode, but row timing and internal latency remain relevant. A frame counter can align stream identity without proving physical simultaneity. Record per-camera clock domain, sequence and exposure settings and test with a common physical event. Software tolerance grouping can pair already-acquired frames; it does not move their capture instants.</p><h3>Payload, link and memory budgets</h3><p>For four 1920×1080 cameras at 30 fps and 12 transmitted bits/pixel, active payload=4×1920×1080×30×12≈2.986 Gbit/s. This excludes packet/blanking/protocol overhead and does not establish a supported lane rate. If memory stores 16 bits/sample, one write stream is≈497.664 MB/s using decimal units. Each read/write/copy adds traffic; zero-copy avoids selected copies but not all memory accesses. Budget actual stride, planes, padding, metadata and simultaneous processing.</p><h3>Trace failures by layer</h3><p>No control access: inspect power/reset/clock/address routing and ownership first. Control works but no frames: inspect stream-on state, mode, data route, receiver format and buffers. Frames have corruption: inspect packing/stride before assuming link damage, then correlate hardware error counters. Drops only under load: inspect bandwidth, queue depth, scheduling and ownership. A test pattern can separate downstream transport/format problems from optics/illumination when the hardware supports it.</p><h3>Executable model and real-board boundary</h3><p>The C++ implements a declared readiness state machine and bandwidth calculation. The Python companion replays an invalid stream attempt and valid dependency sequence, then checks packed payload versus 16-bit memory storage. No regulator, clock, I2C device or sensor register is touched. Actual Jetson/Qualcomm/Renesas power sequences, SerDes settings, lane modes and SDK APIs belong to their versioned hardware/board lessons and must be checked there.</p>",
    "deep": "<h3>Analogy: opening a building before delivering parcels</h3><p>Electricity, unlocked doors and a correct address are prerequisites for a delivery, but none proves parcels are flowing to the right room. Sensor control access resembles checking the address; the data receiver and buffers still need configuration. The analogy does not specify electrical timing: actual sequencing comes from the board/sensor documentation.</p><h3>Power, reset and clock dependencies</h3><p>Check the approved rails, voltage levels, reset polarity, reference clock and stabilization delays for the exact hardware. Power order, GPIO active level and clock frequency are not universal. A sensor PLL uses external clock and mode parameters; a wrong clock can affect exposure/frame timing or prevent streaming. Use the board-provided configuration rather than guessing a nearby frequency. The Linux sensor-driver reference describes clock and runtime-power responsibilities; an older vendor BSP may expose a different API surface.</p><h3>Separate control from image transport</h3><p>I2C or SPI often configures registers; a camera data path may use CSI-2, parallel, USB or Ethernet depending on the device. A serializer/deserializer arrangement can transport image data over a longer cable and expose a local interface to the SoC. In the user’s four-camera context, distinguish remote camera, serializer, cable, deserializer, CSI receiver and capture node. An I2C acknowledgement does not establish correct virtual-channel routing, lane configuration, pixel data type or receiver timing.</p><h3>Signals, cables and environment</h3><p>Logic levels, differential signaling, impedance/termination, grounding, shielding, connector pinout and cable loss are electrical contracts. EMI, vibration, temperature and supply transients can produce intermittent link errors rather than clean failures. Do not reuse unrelated termination or voltage assumptions across CAN, CSI or SerDes. Inspect documented error counters, link-lock status and capture behavior before changing multiple variables. A software timeout cannot identify a physical root cause on its own.</p><h3>Triggers and timing meaning</h3><p>Active-high/low level, edge selection, pulse width, trigger delay, exposure start and exposure midpoint must be distinguished. A shared pulse can synchronize a supported capture mode, but row timing and internal latency remain relevant. A frame counter can align stream identity without proving physical simultaneity. Record per-camera clock domain, sequence and exposure settings and test with a common physical event. Software tolerance grouping can pair already-acquired frames; it does not move their capture instants.</p><h3>Payload, link and memory budgets</h3><p>For four 1920×1080 cameras at 30 fps and 12 transmitted bits/pixel, active payload=4×1920×1080×30×12≈2.986 Gbit/s. This excludes packet/blanking/protocol overhead and does not establish a supported lane rate. If memory stores 16 bits/sample, one write stream is≈497.664 MB/s using decimal units. Each read/write/copy adds traffic; zero-copy avoids selected copies but not all memory accesses. Budget actual stride, planes, padding, metadata and simultaneous processing.</p><h3>Trace failures by layer</h3><p>No control access: inspect power/reset/clock/address routing and ownership first. Control works but no frames: inspect stream-on state, mode, data route, receiver format and buffers. Frames have corruption: inspect packing/stride before assuming link damage, then correlate hardware error counters. Drops only under load: inspect bandwidth, queue depth, scheduling and ownership. A test pattern can separate downstream transport/format problems from optics/illumination when the hardware supports it.</p><h3>Executable model and real-board boundary</h3><p>The C++ implements a declared readiness state machine and bandwidth calculation. The Python companion replays an invalid stream attempt and valid dependency sequence, then checks packed payload versus 16-bit memory storage. No regulator, clock, I2C device or sensor register is touched. Actual Jetson/Qualcomm/Renesas power sequences, SerDes settings, lane modes and SDK APIs belong to their versioned hardware/board lessons and must be checked there.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU supporting-sensor, interface-budget, characterization, message-contract, RAW/color and image-quality calculations on synthetic inputs. <a href=\"native/camera-closure/README.md\">Native lab instructions</a> · <a href=\"native/camera-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Compute active payload for four 1080 p 30 RAW12 streams, then 16-bit memory write traffic. Why can an I2C probe succeed while capture fails? Does an illustrative 20% bandwidth margin prove link support?</p><details><summary>Worked answer</summary><p>Payload≈2.986 Gbit/s;16-bit memory writes≈497.664 MB/s. Control access and image transport are different paths, so routing, mode, receiver and buffers can still fail. A20% margin is only a declared estimate; actual overhead and supported modes must come from the hardware/protocol contract.</p></details>",
    "prerequisites": [
      "conversion-and-sensor-clocks"
    ],
    "cards": [
      [
        "Control link proves image path?",
        "No. Pixel routing, format and capture configuration still need validation."
      ],
      [
        "Zero-copy means zero traffic?",
        "No. Producers and consumers still read/write memory."
      ],
      [
        "Why avoid guessed clock settings?",
        "Sensor and board clock trees support specific documented configurations."
      ],
      [
        "Compute active payload for four 1080 p 30 RAW12 streams, then 16-bit memory write traffic. Why can an I2C probe succeed while capture fails? Does an illustrative 20% bandwidth margin prove link support?",
        "Payload≈2.986 Gbit/s;16-bit memory writes≈497.664 MB/s. Control access and image transport are different paths, so routing, mode, receiver and buffers can still fail. A20% margin is only a declared estimate; actual overhead and supported modes must come from the hardware/protocol contract."
      ]
    ],
    "quiz": {
      "q": "Control registers are readable but no frame arrives. Inspect next:",
      "options": [
        "Streaming mode, data route, receiver format and buffers",
        "Only lens focus",
        "Only model class labels"
      ],
      "answer": 0,
      "why": "A working control path does not prove the pixel path."
    },
    "sources": [
      [
        "Linux camera-sensor driver responsibilities",
        "https://docs.kernel.org/driver-api/media/camera-sensor.html"
      ],
      [
        "V4L2 media API",
        "https://docs.kernel.org/userspace-api/media/v4l/v4l2.html"
      ]
    ],
    "scenarios": [
      {
        "id": "sensor-links-and-bringup-trace",
        "title": "Follow the checked calculation",
        "file": "sensor_links_and_bringup.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Link{bool power=false,clock=false,resetReleased=false,configured=false,streaming=false;\n    bool start(){if(!(power&&clock&&resetReleased&&configured))return false;streaming=true;return true;}};\nint main(){Link s;std::cout<<\"premature_start \"<<s.start()<<'\\n';s.power=s.clock=s.resetReleased=s.configured=true;std::cout<<\"ready_start \"<<s.start()<<'\\n';\n    double pixels=4.*1920*1080*30;\n    std::cout<<std::fixed<<std::setprecision(3)<<\"active_payload_Gbps \"<<pixels*12/1e9<<'\\n';\n    std::cout<<\"write_16bit_MB_s \"<<pixels*2/1e6<<\" one_read_write_MB_s \"<<pixels*4/1e6<<'\\n';\n    std::cout<<\"illustrative_20percent_Gbps \"<<pixels*12*1.2/1e9<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "premature_start 0\nready_start 1\nactive_payload_Gbps 2.986\nwrite_16bit_MB_s 497.664 one_read_write_MB_s 995.328\nillustrative_20percent_Gbps 3.583\n",
        "steps": [
          {
            "label": "Depend",
            "detail": "Require the declared readiness conditions."
          },
          {
            "label": "Route",
            "detail": "Separate configuration from image transport."
          },
          {
            "label": "Budget",
            "detail": "Distinguish transmitted bits from memory storage."
          },
          {
            "label": "Isolate",
            "detail": "Use layer-specific observations rather than guesses."
          }
        ],
        "frames": [
          {
            "expression": "Depend",
            "objects": [
              {
                "name": "State",
                "detail": "Require the declared readiness conditions."
              }
            ]
          },
          {
            "expression": "Route",
            "objects": [
              {
                "name": "State",
                "detail": "Separate configuration from image transport."
              }
            ]
          },
          {
            "expression": "Budget",
            "objects": [
              {
                "name": "State",
                "detail": "Distinguish transmitted bits from memory storage."
              }
            ]
          },
          {
            "expression": "Isolate",
            "objects": [
              {
                "name": "State",
                "detail": "Use layer-specific observations rather than guesses."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "characterize-before-tuning",
    "number": "9",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-09",
    "title": "Measure repeatably before deciding that an image is better.",
    "subtitle": "Dark/flat-field data, noise, linearity, color, focus, synchronization and thermal drift.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-09 characterize-before-tuning Measure repeatably before deciding that an image is better. Dark/flat-field data, noise, linearity, color, focus, synchronization and thermal drift.",
    "file": "characterize_before_tuning.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> pairVariance(const std::vector<double>& a,const std::vector<double>& b){\n    if(a.size()!=b.size()||a.size()<2)return std::nullopt;\n    std::vector<double> d;double mean=0;\n    for(std::size_t i=0;i<a.size();++i){if(!std::isfinite(a[i])||!std::isfinite(b[i]))return std::nullopt;d.push_back(a[i]-b[i]);mean+=d.back();}\n    mean/=d.size();double variance=0;for(double v:d)variance+=(v-mean)*(v-mean);return variance/(2*d.size());\n}\nint main(){auto v=pairVariance({9,11,9,11},{11,9,11,9});std::cout<<\"temporal_estimate_DN2 \"<<*v<<'\\n';\n    std::cout<<\"fixed_pattern_cancels \"<<*pairVariance({19,31,39,51},{21,29,41,49})<<'\\n';\n    std::cout<<\"shape_rejected \"<<(!pairVariance({1,2},{1}))<<'\\n';\n    double gain=2,meanElectrons=100;std::cout<<\"signal_DN \"<<gain*meanElectrons<<\" shot_variance_DN2 \"<<gain*gain*meanElectrons<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Freeze the capture configuration, define the measurement and retain raw observations. Dark, flat-field, chart and timing experiments answer different questions. Separate temporal noise from fixed spatial variation, and fitted behavior from held-out performance. Synthetic measurement code is not a certified camera characterization.</p>",
    "understand": "<h3>Analogy: comparing recipes with the same ingredients</h3><p>You cannot compare two recipes fairly if one uses a hotter oven and different ingredients. Likewise, comparing image noise while exposure, gain, temperature or illumination changes confounds the result. The analogy also has a limit: a real reference light source and target have their own uncertainty and drift.</p><h3>Write the measurement protocol first</h3><p>Record sensor/mode, bit depth/packing, exposure, analog/digital gain, temperature, illumination spectrum/intensity, lens/aperture/focus, resolution/crop and processing stages. Use a fixed ROI and preserve raw buffers with timestamps and metadata. Disable or document auto exposure, white balance, denoise, gamma and compression when measuring a linear raw response. Define warmup, repetitions and rejection conditions before seeing the results. A screenshot of a preview is not the same as raw sample data.</p><h3>Dark frames and temporal versus spatial effects</h3><p>Dark frames probe offset, dark signal and noise under controlled optical exclusion. A pixelwise average across frames estimates a stable pattern plus mean dark signal; deviations over time estimate temporal variation. Spatial variance of one frame mixes fixed pattern and temporal noise. For two comparable frames with independent equal temporal variance, centered difference variance divided by 2 estimates the temporal component while cancelling a stable pattern. Correlated noise, drift or changed exposure violates that simple model.</p><h3>Flat fields, linearity and gain</h3><p>Uniform illumination helps expose shading, pixel-response nonuniformity and defective regions. Sweep exposure or calibrated illumination below saturation and compare mean signal after dark subtraction. In a suitable linear photon-transfer model, variance versus mean can estimate conversion gain; keep DN/e⁻ versus e⁻/DN direction explicit. Our fixture uses a known gain 2 DN/e⁻ and synthetic shot noise; it does not establish quantum efficiency because photon irradiance was not physically measured. EMVA defines formal procedures and assumptions beyond this teaching exercise.</p><h3>Color, distortion, focus and MTF</h3><p>A color chart needs known reference values under the intended illumination and a declared color transform. Compare color errors in the chosen space, not arbitrary RGB distance across different transfer functions. Distortion/calibration needs target geometry and varied views; focus/MTF needs a suitable target, linearity and controlled processing. Sharpening can make a chart look crisp while adding halos. Evaluate center and field edges, held-out views and actual post-crop image coordinates.</p><h3>Synchronization and thermal experiments</h3><p>For multi-camera timing, observe a common event and retain row/exposure timing rather than trusting host arrival. Report offset, jitter, drift and event-detection uncertainty separately. Temperature sweeps require stable measurement conditions and a known sensor location; log warmup and operating load. A change in black level with heat differs from a change in lens focus or link stability. Do not attribute every thermal correlation to the same physical mechanism.</p><h3>Summaries with uncertainty and coverage</h3><p>Report sample counts, ROI, mean, spread, percentiles, saturation/invalid fraction and conditions. A smaller mean residual with fewer valid samples can be misleading. Keep a baseline and compare controlled changes; include cases where a setting improves noise but harms motion or detail. Fit on one set and validate on another. When equipment cannot measure irradiance, spectrum or true timing accurately, state that limitation instead of inventing a precise sensor specification.</p><h3>Worked reference and release boundary</h3><p>The native lab generates dark pairs with a fixed pattern and independent noise, fits a synthetic photon-transfer slope, checks flat-field correction and computes timestamp offsets. The C++ shows the pair-difference estimator using population variance for a declared tiny fixture. These calculations validate equations and data handling; physical dark-box measurements, color charts, lens MTF and EMVA compliance remain unclaimed. The protocol template is reusable with real captures when equipment is available.</p>",
    "deep": "<h3>Analogy: comparing recipes with the same ingredients</h3><p>You cannot compare two recipes fairly if one uses a hotter oven and different ingredients. Likewise, comparing image noise while exposure, gain, temperature or illumination changes confounds the result. The analogy also has a limit: a real reference light source and target have their own uncertainty and drift.</p><h3>Write the measurement protocol first</h3><p>Record sensor/mode, bit depth/packing, exposure, analog/digital gain, temperature, illumination spectrum/intensity, lens/aperture/focus, resolution/crop and processing stages. Use a fixed ROI and preserve raw buffers with timestamps and metadata. Disable or document auto exposure, white balance, denoise, gamma and compression when measuring a linear raw response. Define warmup, repetitions and rejection conditions before seeing the results. A screenshot of a preview is not the same as raw sample data.</p><h3>Dark frames and temporal versus spatial effects</h3><p>Dark frames probe offset, dark signal and noise under controlled optical exclusion. A pixelwise average across frames estimates a stable pattern plus mean dark signal; deviations over time estimate temporal variation. Spatial variance of one frame mixes fixed pattern and temporal noise. For two comparable frames with independent equal temporal variance, centered difference variance divided by 2 estimates the temporal component while cancelling a stable pattern. Correlated noise, drift or changed exposure violates that simple model.</p><h3>Flat fields, linearity and gain</h3><p>Uniform illumination helps expose shading, pixel-response nonuniformity and defective regions. Sweep exposure or calibrated illumination below saturation and compare mean signal after dark subtraction. In a suitable linear photon-transfer model, variance versus mean can estimate conversion gain; keep DN/e⁻ versus e⁻/DN direction explicit. Our fixture uses a known gain 2 DN/e⁻ and synthetic shot noise; it does not establish quantum efficiency because photon irradiance was not physically measured. EMVA defines formal procedures and assumptions beyond this teaching exercise.</p><h3>Color, distortion, focus and MTF</h3><p>A color chart needs known reference values under the intended illumination and a declared color transform. Compare color errors in the chosen space, not arbitrary RGB distance across different transfer functions. Distortion/calibration needs target geometry and varied views; focus/MTF needs a suitable target, linearity and controlled processing. Sharpening can make a chart look crisp while adding halos. Evaluate center and field edges, held-out views and actual post-crop image coordinates.</p><h3>Synchronization and thermal experiments</h3><p>For multi-camera timing, observe a common event and retain row/exposure timing rather than trusting host arrival. Report offset, jitter, drift and event-detection uncertainty separately. Temperature sweeps require stable measurement conditions and a known sensor location; log warmup and operating load. A change in black level with heat differs from a change in lens focus or link stability. Do not attribute every thermal correlation to the same physical mechanism.</p><h3>Summaries with uncertainty and coverage</h3><p>Report sample counts, ROI, mean, spread, percentiles, saturation/invalid fraction and conditions. A smaller mean residual with fewer valid samples can be misleading. Keep a baseline and compare controlled changes; include cases where a setting improves noise but harms motion or detail. Fit on one set and validate on another. When equipment cannot measure irradiance, spectrum or true timing accurately, state that limitation instead of inventing a precise sensor specification.</p><h3>Worked reference and release boundary</h3><p>The native lab generates dark pairs with a fixed pattern and independent noise, fits a synthetic photon-transfer slope, checks flat-field correction and computes timestamp offsets. The C++ shows the pair-difference estimator using population variance for a declared tiny fixture. These calculations validate equations and data handling; physical dark-box measurements, color charts, lens MTF and EMVA compliance remain unclaimed. The protocol template is reusable with real captures when equipment is available.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU supporting-sensor, interface-budget, characterization, message-contract, RAW/color and image-quality calculations on synthetic inputs. <a href=\"native/camera-closure/README.md\">Native lab instructions</a> · <a href=\"native/camera-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For dark frames[9,11,9,11] and[11,9,11,9], compute centered difference variance and divide by 2. Why is the answer not automatically the true variance of a real camera? What would a stable spatial pattern do?</p><details><summary>Worked answer</summary><p>Differences[−2,2,−2,2] have population variance 4, giving the estimator 2 DN². This four-sample fixture is not enough for a physical specification, and the estimator assumes comparable independent temporal noise. A stable additive spatial pattern cancels in the difference; temporal correlation or changing illumination need not.</p></details>",
    "prerequisites": [
      "photons-shutters-and-spectrum"
    ],
    "cards": [
      [
        "One-frame spatial variance equals temporal noise?",
        "No. Fixed pattern and shading can contribute."
      ],
      [
        "Why preserve raw captures?",
        "Processed previews may hide clipping, denoise and nonlinear transformations."
      ],
      [
        "Can synthetic photon transfer establish QE?",
        "No. Physical photon exposure and a justified measurement setup are required."
      ],
      [
        "For dark frames[9,11,9,11] and[11,9,11,9], compute centered difference variance and divide by 2. Why is the answer not automatically the true variance of a real camera? What would a stable spatial pattern do?",
        "Differences[−2,2,−2,2] have population variance 4, giving the estimator 2 DN². This four-sample fixture is not enough for a physical specification, and the estimator assumes comparable independent temporal noise. A stable additive spatial pattern cancels in the difference; temporal correlation or changing illumination need not."
      ]
    ],
    "quiz": {
      "q": "Noise improves after auto exposure silently increases exposure. The comparison is:",
      "options": [
        "Confounded until acquisition conditions are controlled",
        "Proof of a better sensor",
        "A compiler result"
      ],
      "answer": 0,
      "why": "Exposure changes the number of collected photons and motion blur."
    },
    "sources": [
      [
        "EMVA linear characterization",
        "https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf"
      ],
      [
        "EMVA general characterization",
        "https://www.emva.org/wp-content/uploads/EMVA1288General_4.0Release.pdf"
      ]
    ],
    "scenarios": [
      {
        "id": "characterize-before-tuning-trace",
        "title": "Follow the checked calculation",
        "file": "characterize_before_tuning.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> pairVariance(const std::vector<double>& a,const std::vector<double>& b){\n    if(a.size()!=b.size()||a.size()<2)return std::nullopt;\n    std::vector<double> d;double mean=0;\n    for(std::size_t i=0;i<a.size();++i){if(!std::isfinite(a[i])||!std::isfinite(b[i]))return std::nullopt;d.push_back(a[i]-b[i]);mean+=d.back();}\n    mean/=d.size();double variance=0;for(double v:d)variance+=(v-mean)*(v-mean);return variance/(2*d.size());\n}\nint main(){auto v=pairVariance({9,11,9,11},{11,9,11,9});std::cout<<\"temporal_estimate_DN2 \"<<*v<<'\\n';\n    std::cout<<\"fixed_pattern_cancels \"<<*pairVariance({19,31,39,51},{21,29,41,49})<<'\\n';\n    std::cout<<\"shape_rejected \"<<(!pairVariance({1,2},{1}))<<'\\n';\n    double gain=2,meanElectrons=100;std::cout<<\"signal_DN \"<<gain*meanElectrons<<\" shot_variance_DN2 \"<<gain*gain*meanElectrons<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "temporal_estimate_DN2 2\nfixed_pattern_cancels 2\nshape_rejected 1\nsignal_DN 200 shot_variance_DN2 400\n",
        "steps": [
          {
            "label": "Freeze",
            "detail": "Record acquisition and processing conditions."
          },
          {
            "label": "Separate",
            "detail": "Distinguish temporal variation from fixed patterns."
          },
          {
            "label": "Estimate",
            "detail": "Keep gain direction, units and sample assumptions."
          },
          {
            "label": "Report",
            "detail": "Label equipment limits and held-out evidence."
          }
        ],
        "frames": [
          {
            "expression": "Freeze",
            "objects": [
              {
                "name": "State",
                "detail": "Record acquisition and processing conditions."
              }
            ]
          },
          {
            "expression": "Separate",
            "objects": [
              {
                "name": "State",
                "detail": "Distinguish temporal variation from fixed patterns."
              }
            ]
          },
          {
            "expression": "Estimate",
            "objects": [
              {
                "name": "State",
                "detail": "Keep gain direction, units and sample assumptions."
              }
            ]
          },
          {
            "expression": "Report",
            "objects": [
              {
                "name": "State",
                "detail": "Label equipment limits and held-out evidence."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sensor-message-contracts",
    "number": "10",
    "path": 2,
    "subject": "camera",
    "topic": "SEN-10",
    "title": "A measurement is usable only when its metadata is consistent.",
    "subtitle": "Frames, units, timestamps, calibration versions, covariance and fault replay.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "SEN-10 sensor-message-contracts A measurement is usable only when its metadata is consistent. Frames, units, timestamps, calibration versions, covariance and fault replay.",
    "file": "sensor_message_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Message{double value,variance,timeMs;int sequence;std::string unit,frame,clock,calibration;bool valid;};\nstd::string validate(const Message&m,double now,int last){\n    if(!m.valid)return \"invalid\";\n    if(m.unit!=\"m\"||m.frame!=\"vehicle\"||m.clock!=\"mono\"||m.calibration!=\"v1\")return \"contract\";\n    if(!std::isfinite(m.value)||!std::isfinite(m.variance)||!std::isfinite(m.timeMs)||!std::isfinite(now)||m.value<0||m.variance<0)return \"numeric\";\n    double age=now-m.timeMs;if(age<0||age>50)return \"time\";\n    if(m.sequence<=last)return \"sequence\";\n    return \"accept\";\n}\nint main(){int last=9;Message m{10,.04,980,10,\"m\",\"vehicle\",\"mono\",\"v1\",true};\n    auto receive=[&](Message a){auto result=validate(a,1000,last);if(result==\"accept\")last=a.sequence;std::cout<<result<<\" last \"<<last<<'\\n';};\n    receive(m);receive(m);m.sequence=100;m.calibration=\"old\";receive(m);\n    m.sequence=11;m.calibration=\"v1\";receive(m);m.sequence=12;m.timeMs=900;receive(m);\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>A fusion message needs a value, reference frame, units, capture time/clock, calibration revision, uncertainty and validity. Reject incompatible, stale or impossible data before combining it. Missing values must remain missing. Make rejection reasons and degraded behavior observable and test them with replayed faults.</p>",
    "understand": "<h3>Analogy: a parcel with its address torn off</h3><p>A perfect number without units or frame is like an intact parcel without a destination. You cannot safely infer whether 10 means meters, millimeters or pixels from its appearance. The analogy covers metadata but not statistical assumptions: even correctly addressed measurements can share correlated errors.</p><h3>Define a concrete message contract</h3><p>This lesson uses an intentionally small range schema: value in meters, scalar variance in m², frame_id=vehicle, clock=mono, capture time in relative milliseconds, calibration=v 1, integer sequence and a valid flag. Production systems also need sensor identity, axis/reference point, exposure interval, covariance dimensions, calibration provenance and schema version. JSON numbers cannot exactly represent every 64-bit nanosecond timestamp; use an explicit integer/string representation or split fields with checked conversion.</p><h3>Time and frame validation</h3><p>Age=now−capture_time is meaningful only in a common clock domain. Reject negative age under this fixture, and reject age beyond 50 ms. Real systems may allow a bounded future tolerance for synchronization uncertainty, but must state it. Check expected frame and units before transforming/fusing; a frame name alone does not prove extrinsics are current. A cached calibration version must match the processing domain, crop and sensor arrangement intended for that observation.</p><h3>Covariance and confidence are not interchangeable</h3><p>A scalar variance must be finite and nonnegative under this lesson contract. General covariance needs dimensions, symmetry and positive-semidefinite checks with sensible numerical tolerance. A detector score is not automatically a position variance. Some ecosystems define sentinel values for unavailable uncertainty; translate them explicitly rather than accepting them as physical variance. A zero variance can be mathematically allowed yet overconfident in a real sensor; downstream policy may impose an uncertainty floor for justified reasons.</p><h3>Sequence, duplicates and reset</h3><p>Track the last accepted sequence per sensor/session, not one global number across all devices. A duplicate or reordered packet should not be fused twice. Sequence rollover and sensor restart need explicit epoch/session handling; the toy uses strictly increasing safe integers without rollover. Update the accepted-sequence state only after all validation succeeds. A rejected high-number packet must not prevent a later valid packet with a lower sequence from being accepted.</p><h3>Missing data and degraded behavior</h3><p>Invalid, stale, absent and saturated are different reasons. Preserve reason codes and valid coverage rather than filling values with zero. A valid single sensor may support a degraded estimate with larger uncertainty, while a required missing modality may require unknown output. Keep the last good measurement’s age visible if retained. Do not silently replay it as fresh data. These are teaching policies; vehicle safety state transitions require their own justified system requirements.</p><h3>Fault replay and observable decisions</h3><p>Start with a valid message, then inject wrong units, mismatched calibration, old/future time, duplicate sequence, negative variance and NaN. Expected results belong in a replay table with acceptance/rejection reason and sequence-state behavior. Test parser limits and overflow separately from semantic validation. In the live panel, each selected fault changes a specific field, making the reason inspectable. No ROS transport or vehicle bus is required for this small contract exercise.</p><h3>Connection to real fusion</h3><p>Place validation at module boundaries and retain enough provenance to reproduce a decision. Coordinate transformation rotates uncertainty as well as values; delayed data may need time propagation. Calibration mismatch can produce plausible numbers with incorrect geometry. The C++ and native replay demonstrate validation and state handling only; they are not a complete ROS message validator, distributed clock synchronizer or production safety monitor.</p>",
    "deep": "<h3>Analogy: a parcel with its address torn off</h3><p>A perfect number without units or frame is like an intact parcel without a destination. You cannot safely infer whether 10 means meters, millimeters or pixels from its appearance. The analogy covers metadata but not statistical assumptions: even correctly addressed measurements can share correlated errors.</p><h3>Define a concrete message contract</h3><p>This lesson uses an intentionally small range schema: value in meters, scalar variance in m², frame_id=vehicle, clock=mono, capture time in relative milliseconds, calibration=v 1, integer sequence and a valid flag. Production systems also need sensor identity, axis/reference point, exposure interval, covariance dimensions, calibration provenance and schema version. JSON numbers cannot exactly represent every 64-bit nanosecond timestamp; use an explicit integer/string representation or split fields with checked conversion.</p><h3>Time and frame validation</h3><p>Age=now−capture_time is meaningful only in a common clock domain. Reject negative age under this fixture, and reject age beyond 50 ms. Real systems may allow a bounded future tolerance for synchronization uncertainty, but must state it. Check expected frame and units before transforming/fusing; a frame name alone does not prove extrinsics are current. A cached calibration version must match the processing domain, crop and sensor arrangement intended for that observation.</p><h3>Covariance and confidence are not interchangeable</h3><p>A scalar variance must be finite and nonnegative under this lesson contract. General covariance needs dimensions, symmetry and positive-semidefinite checks with sensible numerical tolerance. A detector score is not automatically a position variance. Some ecosystems define sentinel values for unavailable uncertainty; translate them explicitly rather than accepting them as physical variance. A zero variance can be mathematically allowed yet overconfident in a real sensor; downstream policy may impose an uncertainty floor for justified reasons.</p><h3>Sequence, duplicates and reset</h3><p>Track the last accepted sequence per sensor/session, not one global number across all devices. A duplicate or reordered packet should not be fused twice. Sequence rollover and sensor restart need explicit epoch/session handling; the toy uses strictly increasing safe integers without rollover. Update the accepted-sequence state only after all validation succeeds. A rejected high-number packet must not prevent a later valid packet with a lower sequence from being accepted.</p><h3>Missing data and degraded behavior</h3><p>Invalid, stale, absent and saturated are different reasons. Preserve reason codes and valid coverage rather than filling values with zero. A valid single sensor may support a degraded estimate with larger uncertainty, while a required missing modality may require unknown output. Keep the last good measurement’s age visible if retained. Do not silently replay it as fresh data. These are teaching policies; vehicle safety state transitions require their own justified system requirements.</p><h3>Fault replay and observable decisions</h3><p>Start with a valid message, then inject wrong units, mismatched calibration, old/future time, duplicate sequence, negative variance and NaN. Expected results belong in a replay table with acceptance/rejection reason and sequence-state behavior. Test parser limits and overflow separately from semantic validation. In the live panel, each selected fault changes a specific field, making the reason inspectable. No ROS transport or vehicle bus is required for this small contract exercise.</p><h3>Connection to real fusion</h3><p>Place validation at module boundaries and retain enough provenance to reproduce a decision. Coordinate transformation rotates uncertainty as well as values; delayed data may need time propagation. Calibration mismatch can produce plausible numbers with incorrect geometry. The C++ and native replay demonstrate validation and state handling only; they are not a complete ROS message validator, distributed clock synchronizer or production safety monitor.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU supporting-sensor, interface-budget, characterization, message-contract, RAW/color and image-quality calculations on synthetic inputs. <a href=\"native/camera-closure/README.md\">Native lab instructions</a> · <a href=\"native/camera-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>After accepting sequence 10, a sequence 100 packet fails calibration validation. Should valid sequence 11 then pass? What happens to a 20 ms old packet whose clock field sayswall instead ofmono?</p><details><summary>Worked answer</summary><p>Sequence 11 should pass because rejected sequence 100 must not advance accepted state. The clock-mismatched packet is rejected before using its apparent age; timestamps from incompatible domains cannot be subtracted meaningfully.</p></details>",
    "prerequisites": [
      "fusion-with-uncertainty"
    ],
    "cards": [
      [
        "NaN is just another missing number?",
        "No. Reject or translate it explicitly under the schema; do not let it enter arithmetic."
      ],
      [
        "When should sequence state advance?",
        "Only when the packet passes all required validation."
      ],
      [
        "Can a score be used as covariance?",
        "Only through an explicitly justified mapping; they have different meanings and units."
      ],
      [
        "After accepting sequence 10, a sequence 100 packet fails calibration validation. Should valid sequence 11 then pass? What happens to a 20 ms old packet whose clock field sayswall instead ofmono?",
        "Sequence 11 should pass because rejected sequence 100 must not advance accepted state. The clock-mismatched packet is rejected before using its apparent age; timestamps from incompatible domains cannot be subtracted meaningfully."
      ]
    ],
    "quiz": {
      "q": "A rejected high-sequence packet arrives before a valid lower one. The validator should:",
      "options": [
        "Keep last accepted sequence unchanged until acceptance",
        "Advance sequence on every arrival",
        "Convert rejected values to zero"
      ],
      "answer": 0,
      "why": "Arrival is not acceptance; bad packets must not poison state."
    },
    "sources": [
      [
        "Frame and unit conventions",
        "https://reps.openrobotics.org/rep-0103/"
      ],
      [
        "Mobile frame semantics",
        "https://reps.openrobotics.org/rep-0105/"
      ]
    ],
    "scenarios": [
      {
        "id": "sensor-message-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "sensor_message_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstruct Message{double value,variance,timeMs;int sequence;std::string unit,frame,clock,calibration;bool valid;};\nstd::string validate(const Message&m,double now,int last){\n    if(!m.valid)return \"invalid\";\n    if(m.unit!=\"m\"||m.frame!=\"vehicle\"||m.clock!=\"mono\"||m.calibration!=\"v1\")return \"contract\";\n    if(!std::isfinite(m.value)||!std::isfinite(m.variance)||!std::isfinite(m.timeMs)||!std::isfinite(now)||m.value<0||m.variance<0)return \"numeric\";\n    double age=now-m.timeMs;if(age<0||age>50)return \"time\";\n    if(m.sequence<=last)return \"sequence\";\n    return \"accept\";\n}\nint main(){int last=9;Message m{10,.04,980,10,\"m\",\"vehicle\",\"mono\",\"v1\",true};\n    auto receive=[&](Message a){auto result=validate(a,1000,last);if(result==\"accept\")last=a.sequence;std::cout<<result<<\" last \"<<last<<'\\n';};\n    receive(m);receive(m);m.sequence=100;m.calibration=\"old\";receive(m);\n    m.sequence=11;m.calibration=\"v1\";receive(m);m.sequence=12;m.timeMs=900;receive(m);\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "accept last 10\nsequence last 10\ncontract last 10\naccept last 11\ntime last 11\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Define units, frame, clock and calibration."
          },
          {
            "label": "Validate",
            "detail": "Check semantics, numbers and age before fusion."
          },
          {
            "label": "Commit",
            "detail": "Advance sequence state only on acceptance."
          },
          {
            "label": "Replay",
            "detail": "Inject faults and inspect reason codes."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Define units, frame, clock and calibration."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "Check semantics, numbers and age before fusion."
              }
            ]
          },
          {
            "expression": "Commit",
            "objects": [
              {
                "name": "State",
                "detail": "Advance sequence state only on acceptance."
              }
            ]
          },
          {
            "expression": "Replay",
            "objects": [
              {
                "name": "State",
                "detail": "Inject faults and inspect reason codes."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "raw-packing-and-corrections",
    "number": "11",
    "path": 2,
    "subject": "camera",
    "topic": "ISP-01",
    "title": "Correct RAW samples before asking them to represent color.",
    "subtitle": "RAW10 packing, black level, defects, shading, linearity and CFA alignment.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "ISP-01 raw-packing-and-corrections Correct RAW samples before asking them to represent color. RAW10 packing, black level, defects, shading, linearity and CFA alignment.",
    "file": "raw_packing_and_corrections.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<std::array<unsigned,5>> pack(std::array<unsigned,4> p){\n    std::array<unsigned,5> b{};for(int i=0;i<4;++i){if(p[i]>1023)return std::nullopt;b[i]=p[i]>>2;b[4]|=(p[i]&3)<<(2*i);}return b;\n}\nstd::optional<std::array<unsigned,4>> unpack(const std::vector<unsigned>& b){\n    if(b.size()!=5)return std::nullopt;\n    for(auto v:b)if(v>255)return std::nullopt;\n    std::array<unsigned,4> p{};for(int i=0;i<4;++i)p[i]=(b[i]<<2)|((b[4]>>(2*i))&3);return p;\n}\nint main(){auto b=pack({0,1,512,1023});std::cout<<\"bytes\";for(auto v:*b)std::cout<<' '<<v;std::cout<<'\\n';\n    auto p=unpack(std::vector<unsigned>(b->begin(),b->end()));std::cout<<\"samples\";for(auto v:*p)std::cout<<' '<<v;std::cout<<'\\n';\n    std::cout<<\"corrected \"<<std::max(0.,164.-64)*2<<\" wrong_order \"<<164*2-64<<'\\n';\n    std::cout<<\"truncated_rejected \"<<(!unpack({0,0,128,255}))<<\" overflow_rejected \"<<(!pack({0,0,0,1024}))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>RAW describes sensor-domain samples with a precise packing/CFA contract; it is not automatically a display image. Decode bits and stride first, then apply calibrated corrections in the intended domain. Black subtraction, defect handling and lens-shading gains need validity and saturation awareness. A bit-exact unpacker does not validate the optics or sensor.</p>",
    "understand": "<h3>Analogy: opening measured ingredients before cooking</h3><p>Before combining ingredients, read their packaging and subtract the container weight. RAW unpacking and black subtraction play similar roles. The analogy has limits: neighboring samples may represent different spectral channels, and calibration errors cannot be corrected merely by arranging the bytes correctly.</p><h3>Packing, storage and transport are distinct</h3><p>This lesson implements the Linux V4L2 packed 10-bit Bayer layout: four samples use five bytes, the first four carrying each sample’s high 8 bits and the fifth carrying their low 2-bit fields in pixel order. This is a named format, not every vendor’s RAW10 layout. Other formats store 10/12 meaningful bits in 16-bit containers, and CSI transport packing may differ from the memory buffer. Check fourcc, width, row pitch, offsets and buffer size before reading. Endianness alone does not describe arbitrary bit packing.</p><h3>A worked RAW10 group</h3><p>For samples[0,1,512,1023], high bytes are[0,0,128,255] and the combined low-bit byte is 196. Decode sample i as(high[i]&lt;&lt;2)|((low&gt;&gt;(2 i))&amp;3). Validate the sample range before packing and input length before unpacking. Multi-row buffers must skip row padding; a five-byte group can never be read across an unrelated padded row just because the allocation is contiguous. The C++ fixture deliberately handles one complete group so its boundary is explicit.</p><h3>Black level and linearity</h3><p>A black offset is an electronic/calibration reference, not simply the darkest visible object. Subtract the appropriate per-channel/row/mode level in a signed or floating domain to avoid unsigned underflow. A simple correction max(0,raw−black) is useful for this teaching display, but clipping negative residuals changes noise statistics; preserve signed residuals for characterization. White/saturation level and response linearity depend on mode and gain. Do not fit photon statistics to already tone-mapped values.</p><h3>Defects and CFA-aware neighborhoods</h3><p>Hot, dead or unstable pixels need detection criteria tied to exposure, temperature and neighboring evidence. Replace using compatible spectral neighbors or an appropriate CFA-aware algorithm; blindly averaging immediate red/green/blue sites mixes channels before demosaicing. Static defect maps and dynamic rejection address different behaviors. A real bright point can look like a hot pixel, so validate across frames and scenes rather than deleting every extreme value.</p><h3>Lens shading and gain maps</h3><p>Vignetting and pixel/lens angular response can create spatial nonuniformity. A calibrated gain map compensates measured falloff under its operating assumptions, often by channel. Applying gain after black subtraction avoids multiplying the offset. Large gains brighten noise and can clip highlights; they cannot restore missing photons. Normalize and interpolate the map carefully, preserving capture resolution/crop. A flat-field map fitted under one spectrum/focus may not apply unchanged under another.</p><h3>Bayer phase, RGB-IR and crop parity</h3><p>An RGGB pattern can change phase when the crop origin shifts by an odd row or column; flips and rotations also change the layout. Carry the resulting CFA metadata into demosaicing. RGB-IR patterns need their own separation and calibration; treating them as ordinary Bayer can contaminate colors. Distinguish raw-channel corrections from later RGB white balance/color matrices. A plausible colored output is not proof of correct phase.</p><h3>Failure diagnosis and executable boundary</h3><p>Repeated stripes or four-pixel periodic errors suggest packing; row slant/tearing can suggest stride; channel-tinted checkerboards suggest CFA phase; bright corners/noisy edges suggest shading gain; washed blacks suggest offset/order errors. The native lab verifies randomized RAW10 roundtrips, padded-row extraction, black/shading arithmetic and same-color defect interpolation. No real raw frame, sensor defect map or vendor ISP register tuning is claimed.</p>",
    "deep": "<h3>Analogy: opening measured ingredients before cooking</h3><p>Before combining ingredients, read their packaging and subtract the container weight. RAW unpacking and black subtraction play similar roles. The analogy has limits: neighboring samples may represent different spectral channels, and calibration errors cannot be corrected merely by arranging the bytes correctly.</p><h3>Packing, storage and transport are distinct</h3><p>This lesson implements the Linux V4L2 packed 10-bit Bayer layout: four samples use five bytes, the first four carrying each sample’s high 8 bits and the fifth carrying their low 2-bit fields in pixel order. This is a named format, not every vendor’s RAW10 layout. Other formats store 10/12 meaningful bits in 16-bit containers, and CSI transport packing may differ from the memory buffer. Check fourcc, width, row pitch, offsets and buffer size before reading. Endianness alone does not describe arbitrary bit packing.</p><h3>A worked RAW10 group</h3><p>For samples[0,1,512,1023], high bytes are[0,0,128,255] and the combined low-bit byte is 196. Decode sample i as(high[i]&lt;&lt;2)|((low&gt;&gt;(2 i))&amp;3). Validate the sample range before packing and input length before unpacking. Multi-row buffers must skip row padding; a five-byte group can never be read across an unrelated padded row just because the allocation is contiguous. The C++ fixture deliberately handles one complete group so its boundary is explicit.</p><h3>Black level and linearity</h3><p>A black offset is an electronic/calibration reference, not simply the darkest visible object. Subtract the appropriate per-channel/row/mode level in a signed or floating domain to avoid unsigned underflow. A simple correction max(0,raw−black) is useful for this teaching display, but clipping negative residuals changes noise statistics; preserve signed residuals for characterization. White/saturation level and response linearity depend on mode and gain. Do not fit photon statistics to already tone-mapped values.</p><h3>Defects and CFA-aware neighborhoods</h3><p>Hot, dead or unstable pixels need detection criteria tied to exposure, temperature and neighboring evidence. Replace using compatible spectral neighbors or an appropriate CFA-aware algorithm; blindly averaging immediate red/green/blue sites mixes channels before demosaicing. Static defect maps and dynamic rejection address different behaviors. A real bright point can look like a hot pixel, so validate across frames and scenes rather than deleting every extreme value.</p><h3>Lens shading and gain maps</h3><p>Vignetting and pixel/lens angular response can create spatial nonuniformity. A calibrated gain map compensates measured falloff under its operating assumptions, often by channel. Applying gain after black subtraction avoids multiplying the offset. Large gains brighten noise and can clip highlights; they cannot restore missing photons. Normalize and interpolate the map carefully, preserving capture resolution/crop. A flat-field map fitted under one spectrum/focus may not apply unchanged under another.</p><h3>Bayer phase, RGB-IR and crop parity</h3><p>An RGGB pattern can change phase when the crop origin shifts by an odd row or column; flips and rotations also change the layout. Carry the resulting CFA metadata into demosaicing. RGB-IR patterns need their own separation and calibration; treating them as ordinary Bayer can contaminate colors. Distinguish raw-channel corrections from later RGB white balance/color matrices. A plausible colored output is not proof of correct phase.</p><h3>Failure diagnosis and executable boundary</h3><p>Repeated stripes or four-pixel periodic errors suggest packing; row slant/tearing can suggest stride; channel-tinted checkerboards suggest CFA phase; bright corners/noisy edges suggest shading gain; washed blacks suggest offset/order errors. The native lab verifies randomized RAW10 roundtrips, padded-row extraction, black/shading arithmetic and same-color defect interpolation. No real raw frame, sensor defect map or vendor ISP register tuning is claimed.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU supporting-sensor, interface-budget, characterization, message-contract, RAW/color and image-quality calculations on synthetic inputs. <a href=\"native/camera-closure/README.md\">Native lab instructions</a> · <a href=\"native/camera-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Pack[0,1,512,1023] in the named RAW10 layout. Correct raw 164 with black 64 and shading gain 2. What goes wrong if gain is applied before subtracting the unscaled black value?</p><details><summary>Worked answer</summary><p>Bytes=[0,0,128,255,196]. Correct order gives(164−64)×2=200. Multiplying first then subtracting 64 gives 264, incorrectly retaining an extra 64 of offset. Signed residual handling and clipping policy depend on the downstream purpose.</p></details>",
    "prerequisites": [
      "pixel-formats"
    ],
    "cards": [
      [
        "RAW10 always means one packing?",
        "No. Use the named format and memory layout contract."
      ],
      [
        "Why preserve CFA crop parity?",
        "An odd crop offset changes which color each local coordinate represents."
      ],
      [
        "Does shading correction remove noise?",
        "No. Gain amplifies noise along with the signal."
      ],
      [
        "Pack[0,1,512,1023] in the named RAW10 layout. Correct raw 164 with black 64 and shading gain 2. What goes wrong if gain is applied before subtracting the unscaled black value?",
        "Bytes=[0,0,128,255,196]. Correct order gives(164−64)×2=200. Multiplying first then subtracting 64 gives 264, incorrectly retaining an extra 64 of offset. Signed residual handling and clipping policy depend on the downstream purpose."
      ]
    ],
    "quiz": {
      "q": "RAW image shows a repeating four-pixel intensity error. Inspect first:",
      "options": [
        "Packed low-bit ordering and group boundaries",
        "Only exposure time",
        "Only the object detector"
      ],
      "answer": 0,
      "why": "A group-periodic artifact is a strong clue for packing interpretation."
    },
    "sources": [
      [
        "V4L2 packed10-bit Bayer layout",
        "https://docs.kernel.org/userspace-api/media/v4l/pixfmt-srggb10p.html"
      ],
      [
        "Camera measurement assumptions",
        "https://www.emva.org/standards-technology/emva-1288/"
      ]
    ],
    "scenarios": [
      {
        "id": "raw-packing-and-corrections-trace",
        "title": "Follow the checked calculation",
        "file": "raw_packing_and_corrections.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<std::array<unsigned,5>> pack(std::array<unsigned,4> p){\n    std::array<unsigned,5> b{};for(int i=0;i<4;++i){if(p[i]>1023)return std::nullopt;b[i]=p[i]>>2;b[4]|=(p[i]&3)<<(2*i);}return b;\n}\nstd::optional<std::array<unsigned,4>> unpack(const std::vector<unsigned>& b){\n    if(b.size()!=5)return std::nullopt;\n    for(auto v:b)if(v>255)return std::nullopt;\n    std::array<unsigned,4> p{};for(int i=0;i<4;++i)p[i]=(b[i]<<2)|((b[4]>>(2*i))&3);return p;\n}\nint main(){auto b=pack({0,1,512,1023});std::cout<<\"bytes\";for(auto v:*b)std::cout<<' '<<v;std::cout<<'\\n';\n    auto p=unpack(std::vector<unsigned>(b->begin(),b->end()));std::cout<<\"samples\";for(auto v:*p)std::cout<<' '<<v;std::cout<<'\\n';\n    std::cout<<\"corrected \"<<std::max(0.,164.-64)*2<<\" wrong_order \"<<164*2-64<<'\\n';\n    std::cout<<\"truncated_rejected \"<<(!unpack({0,0,128,255}))<<\" overflow_rejected \"<<(!pack({0,0,0,1024}))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "bytes 0 0 128 255 196\nsamples 0 1 512 1023\ncorrected 200 wrong_order 264\ntruncated_rejected 1 overflow_rejected 1\n",
        "steps": [
          {
            "label": "Decode",
            "detail": "Use named bit fields and explicit row boundaries."
          },
          {
            "label": "Subtract",
            "detail": "Handle black offset in a signed/float domain."
          },
          {
            "label": "Correct",
            "detail": "Apply CFA-aware defect and shading models."
          },
          {
            "label": "Validate",
            "detail": "Separate arithmetic correctness from measured calibration."
          }
        ],
        "frames": [
          {
            "expression": "Decode",
            "objects": [
              {
                "name": "State",
                "detail": "Use named bit fields and explicit row boundaries."
              }
            ]
          },
          {
            "expression": "Subtract",
            "objects": [
              {
                "name": "State",
                "detail": "Handle black offset in a signed/float domain."
              }
            ]
          },
          {
            "expression": "Correct",
            "objects": [
              {
                "name": "State",
                "detail": "Apply CFA-aware defect and shading models."
              }
            ]
          },
          {
            "expression": "Validate",
            "objects": [
              {
                "name": "State",
                "detail": "Separate arithmetic correctness from measured calibration."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "color-tone-and-hdr",
    "number": "12",
    "path": 2,
    "subject": "camera",
    "topic": "ISP-02",
    "title": "Color values need both a color space and a transfer function.",
    "subtitle": "Demosaicing, white balance, color matrices, gamma, tone maps and HDR merging.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "ISP-02 color-tone-and-hdr Color values need both a color space and a transfer function. Demosaicing, white balance, color matrices, gamma, tone maps and HDR merging.",
    "file": "color_tone_and_hdr.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble encode(double x){return x<=.0031308?12.92*x:1.055*std::pow(x,1/2.4)-.055;}\nstd::optional<double> hdr(const std::vector<std::array<double,3>>& rows){double sum=0,weight=0;\n    for(auto r:rows){if(!std::isfinite(r[0])||!std::isfinite(r[1])||!std::isfinite(r[2])||r[1]<=0||r[2]<0)return std::nullopt;\n        if(r[0]<=0||r[0]>=1)continue;\n        sum+=r[2]*r[0]/r[1];weight+=r[2];}\n    if(weight<=0)return std::nullopt;\n    return sum/weight;\n}\nint main(){std::array<double,3> rgb{.1,.2,.05},gains{2,1,2};for(int i=0;i<3;++i)rgb[i]*=gains[i];\n    std::array<std::array<double,3>,3> m{{{1.1,-.1,0},{0,1,0},{0,-.1,1.1}}};std::array<double,3> out{};\n    for(int i=0;i<3;++i)for(int j=0;j<3;++j)out[i]+=m[i][j]*rgb[j];\n    std::cout<<std::fixed<<std::setprecision(5)<<\"linear\";for(double v:out)std::cout<<' '<<v;std::cout<<\"\\nencoded\";for(double v:out)std::cout<<' '<<encode(std::clamp(v,0.,1.));std::cout<<'\\n';\n    std::cout<<\"HDR_radiance \"<<*hdr({{.8,1,1},{.4,.5,1}})<<\" all_clipped_unknown \"<<(!hdr({{1,1,1},{1,.5,1}}))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Demosaicing estimates missing color samples; white balance adjusts channel response; a color matrix maps a declared linear color basis; a transfer function encodes values for another purpose. HDR merging and tone mapping solve different problems. Preserve the order, range, primaries, white point and clipping policy.</p>",
    "understand": "<h3>Analogy: translate words before changing the page contrast</h3><p>Translating a sentence changes its meaning representation, while making the page brighter changes its appearance. A color matrix and a tone curve likewise have different jobs. The analogy does not capture spectral ambiguity: camera RGB channels are measurements with overlapping sensitivities, not perfect universal color labels.</p><h3>Demosaicing with a declared CFA</h3><p>At each Bayer site only one filtered channel is directly sampled. Bilinear demosaicing estimates missing channels from suitable neighboring sites; edge-aware methods use spatial structure to reduce artifacts. A green site on a red row differs from one on a blue row. Borders, defective pixels and crop phase require explicit handling. Our native fixture uses an RGGB mosaic of a constant-color synthetic patch and verifies interior reconstruction; it does not establish performance on fine textures or real lenses.</p><h3>White balance and channel headroom</h3><p>White balance uses channel gains or an equivalent transform to compensate a chosen illuminant/reference. A neutral patch under a model may require different gains for R,G,B. Auto-WB estimates illumination from scene evidence and can fail on strongly colored scenes or mixed light. Gains amplify noise and may clip channels. A diagonal gain transform is a useful model but cannot perfectly undo arbitrary spectral differences or recover a saturated channel.</p><h3>Linear color matrices and order</h3><p>A3×3 matrix can map camera-linear RGB toward a target linear color space under a fitted model. Cross-channel terms may be negative; do not clip intermediates blindly unless the pipeline contract requires it. White-balance gains and a general color matrix do not usually commute. State matrix orientation and input/output normalization. The fixture applies a declared matrix to white-balanced linear values; these coefficients are illustrative, not a calibration for any camera.</p><h3>Transfer functions are not arbitrary brightness sliders</h3><p>For nonnegative linear sRGB values in[0,1], encoding uses 12.92 x below the small linear toe and 1.055 x^(1/2.4)−.055 above it, with threshold .0031308. The inverse uses its corresponding piecewise rule. This is more specific than saying gamma 2.2. Linear-light averaging differs from averaging encoded values. sRGB primaries/white point and transfer function are separate parts of the contract; YUV matrix/range and PQ/HLG HDR encodings require their own definitions.</p><h3>HDR merging and tone mapping</h3><p>Exposure-normalized radiance estimates divide a valid linear observation by its exposure scale. Combine aligned, unsaturated observations with justified weights; exclude clipped/underexposed samples and return unknown if no valid weight remains. Motion and flicker can break alignment or comparable illumination. Tone mapping compresses scene range for a display, for example L/(1+L) in a simple global curve. It cannot recover information that the capture never recorded. Local tone mapping may introduce halos or alter contrast important to inference.</p><h3>A complete synthetic chain</h3><p>Start with linear camera RGB[.1,.2,.05]. White-balance gains[2,1,2] yield[.2,.2,.1]. An illustrative matrix[[1.1,−.1,0],[0,1,0],[0,−.1,1.1]] gives[.2,.2,.09]. Apply the declared sRGB encoding only for display values. For HDR samples.8 at exposure 1 and .4 at exposure .5, both radiance estimates are.8; equal valid weighting retains.8. A clipped long exposure must not be averaged as if it represented true radiance.</p><h3>Evaluate and debug systematically</h3><p>Compare intermediate arrays: mosaic phase, linear RGB, gain-corrected RGB, matrix output and encoded display. A cast may come from CFA order, RGB/BGR confusion, WB or matrix domain; flattened highlights may be clipping/tone mapping. Validate color using suitable references and illumination, and model accuracy using the actual training preprocessing contract. A good-looking image is not necessarily a correct neural-network input. The lab executes a small color pipeline and HDR arithmetic, not a full ISP or colorimetric calibration.</p>",
    "deep": "<h3>Analogy: translate words before changing the page contrast</h3><p>Translating a sentence changes its meaning representation, while making the page brighter changes its appearance. A color matrix and a tone curve likewise have different jobs. The analogy does not capture spectral ambiguity: camera RGB channels are measurements with overlapping sensitivities, not perfect universal color labels.</p><h3>Demosaicing with a declared CFA</h3><p>At each Bayer site only one filtered channel is directly sampled. Bilinear demosaicing estimates missing channels from suitable neighboring sites; edge-aware methods use spatial structure to reduce artifacts. A green site on a red row differs from one on a blue row. Borders, defective pixels and crop phase require explicit handling. Our native fixture uses an RGGB mosaic of a constant-color synthetic patch and verifies interior reconstruction; it does not establish performance on fine textures or real lenses.</p><h3>White balance and channel headroom</h3><p>White balance uses channel gains or an equivalent transform to compensate a chosen illuminant/reference. A neutral patch under a model may require different gains for R,G,B. Auto-WB estimates illumination from scene evidence and can fail on strongly colored scenes or mixed light. Gains amplify noise and may clip channels. A diagonal gain transform is a useful model but cannot perfectly undo arbitrary spectral differences or recover a saturated channel.</p><h3>Linear color matrices and order</h3><p>A3×3 matrix can map camera-linear RGB toward a target linear color space under a fitted model. Cross-channel terms may be negative; do not clip intermediates blindly unless the pipeline contract requires it. White-balance gains and a general color matrix do not usually commute. State matrix orientation and input/output normalization. The fixture applies a declared matrix to white-balanced linear values; these coefficients are illustrative, not a calibration for any camera.</p><h3>Transfer functions are not arbitrary brightness sliders</h3><p>For nonnegative linear sRGB values in[0,1], encoding uses 12.92 x below the small linear toe and 1.055 x^(1/2.4)−.055 above it, with threshold .0031308. The inverse uses its corresponding piecewise rule. This is more specific than saying gamma 2.2. Linear-light averaging differs from averaging encoded values. sRGB primaries/white point and transfer function are separate parts of the contract; YUV matrix/range and PQ/HLG HDR encodings require their own definitions.</p><h3>HDR merging and tone mapping</h3><p>Exposure-normalized radiance estimates divide a valid linear observation by its exposure scale. Combine aligned, unsaturated observations with justified weights; exclude clipped/underexposed samples and return unknown if no valid weight remains. Motion and flicker can break alignment or comparable illumination. Tone mapping compresses scene range for a display, for example L/(1+L) in a simple global curve. It cannot recover information that the capture never recorded. Local tone mapping may introduce halos or alter contrast important to inference.</p><h3>A complete synthetic chain</h3><p>Start with linear camera RGB[.1,.2,.05]. White-balance gains[2,1,2] yield[.2,.2,.1]. An illustrative matrix[[1.1,−.1,0],[0,1,0],[0,−.1,1.1]] gives[.2,.2,.09]. Apply the declared sRGB encoding only for display values. For HDR samples.8 at exposure 1 and .4 at exposure .5, both radiance estimates are.8; equal valid weighting retains.8. A clipped long exposure must not be averaged as if it represented true radiance.</p><h3>Evaluate and debug systematically</h3><p>Compare intermediate arrays: mosaic phase, linear RGB, gain-corrected RGB, matrix output and encoded display. A cast may come from CFA order, RGB/BGR confusion, WB or matrix domain; flattened highlights may be clipping/tone mapping. Validate color using suitable references and illumination, and model accuracy using the actual training preprocessing contract. A good-looking image is not necessarily a correct neural-network input. The lab executes a small color pipeline and HDR arithmetic, not a full ISP or colorimetric calibration.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU supporting-sensor, interface-budget, characterization, message-contract, RAW/color and image-quality calculations on synthetic inputs. <a href=\"native/camera-closure/README.md\">Native lab instructions</a> · <a href=\"native/camera-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Apply the stated WB gains and matrix to[.1,.2,.05]. Merge(.8,exposure 1) and(.4,exposure .5). Why should a color matrix intended for linear RGB not be applied blindly to encoded sRGB?</p><details><summary>Worked answer</summary><p>The stages give[.2,.2,.1] then[.2,.2,.09]. Both exposure-normalized estimates equal .8, so the weighted mean is .8. Encoded sRGB is nonlinear: applying a linear-light matrix directly there changes the intended operation and can distort colors.</p></details>",
    "prerequisites": [
      "raw-packing-and-corrections"
    ],
    "cards": [
      [
        "Demosaicing directly measures all three channels?",
        "No. Missing components are estimated from spatial/spectral assumptions."
      ],
      [
        "HDR merge equals tone mapping?",
        "No. Merge estimates scene information; tone mapping compresses it for output."
      ],
      [
        "Does gamma fix wrong WB?",
        "No. Transfer encoding and channel/illuminant correction have different roles."
      ],
      [
        "Apply the stated WB gains and matrix to[.1,.2,.05]. Merge(.8,exposure 1) and(.4,exposure .5). Why should a color matrix intended for linear RGB not be applied blindly to encoded sRGB?",
        "The stages give[.2,.2,.1] then[.2,.2,.09]. Both exposure-normalized estimates equal .8, so the weighted mean is .8. Encoded sRGB is nonlinear: applying a linear-light matrix directly there changes the intended operation and can distort colors."
      ]
    ],
    "quiz": {
      "q": "Two exposure-normalized samples are valid but moving edges disagree. Inspect:",
      "options": [
        "Alignment, motion and flicker before merging",
        "Only image filename",
        "Only tensor batch size"
      ],
      "answer": 0,
      "why": "Exposure normalization alone does not align scene content."
    },
    "sources": [
      [
        "sRGB color conversion reference",
        "https://www.w3.org/TR/css-color-4/#color-conversion-code"
      ],
      [
        "OpenCV color conversions",
        "https://docs.opencv.org/4.12.0/d8/d01/group__imgproc__color__conversions.html"
      ]
    ],
    "scenarios": [
      {
        "id": "color-tone-and-hdr-trace",
        "title": "Follow the checked calculation",
        "file": "color_tone_and_hdr.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\ndouble encode(double x){return x<=.0031308?12.92*x:1.055*std::pow(x,1/2.4)-.055;}\nstd::optional<double> hdr(const std::vector<std::array<double,3>>& rows){double sum=0,weight=0;\n    for(auto r:rows){if(!std::isfinite(r[0])||!std::isfinite(r[1])||!std::isfinite(r[2])||r[1]<=0||r[2]<0)return std::nullopt;\n        if(r[0]<=0||r[0]>=1)continue;\n        sum+=r[2]*r[0]/r[1];weight+=r[2];}\n    if(weight<=0)return std::nullopt;\n    return sum/weight;\n}\nint main(){std::array<double,3> rgb{.1,.2,.05},gains{2,1,2};for(int i=0;i<3;++i)rgb[i]*=gains[i];\n    std::array<std::array<double,3>,3> m{{{1.1,-.1,0},{0,1,0},{0,-.1,1.1}}};std::array<double,3> out{};\n    for(int i=0;i<3;++i)for(int j=0;j<3;++j)out[i]+=m[i][j]*rgb[j];\n    std::cout<<std::fixed<<std::setprecision(5)<<\"linear\";for(double v:out)std::cout<<' '<<v;std::cout<<\"\\nencoded\";for(double v:out)std::cout<<' '<<encode(std::clamp(v,0.,1.));std::cout<<'\\n';\n    std::cout<<\"HDR_radiance \"<<*hdr({{.8,1,1},{.4,.5,1}})<<\" all_clipped_unknown \"<<(!hdr({{1,1,1},{1,.5,1}}))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "linear 0.20000 0.20000 0.09000\nencoded 0.48453 0.48453 0.33183\nHDR_radiance 0.80000 all_clipped_unknown 1\n",
        "steps": [
          {
            "label": "Reconstruct",
            "detail": "Respect CFA sampling and border policy."
          },
          {
            "label": "Transform",
            "detail": "Apply gains and matrix in the declared linear domain."
          },
          {
            "label": "Merge",
            "detail": "Exclude invalid exposure measurements."
          },
          {
            "label": "Encode",
            "detail": "Separate scene information from display tone/transfer."
          }
        ],
        "frames": [
          {
            "expression": "Reconstruct",
            "objects": [
              {
                "name": "State",
                "detail": "Respect CFA sampling and border policy."
              }
            ]
          },
          {
            "expression": "Transform",
            "objects": [
              {
                "name": "State",
                "detail": "Apply gains and matrix in the declared linear domain."
              }
            ]
          },
          {
            "expression": "Merge",
            "objects": [
              {
                "name": "State",
                "detail": "Exclude invalid exposure measurements."
              }
            ]
          },
          {
            "expression": "Encode",
            "objects": [
              {
                "name": "State",
                "detail": "Separate scene information from display tone/transfer."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "image-quality-and-temporal-tradeoffs",
    "number": "13",
    "path": 2,
    "subject": "camera",
    "topic": "ISP-03",
    "title": "A cleaner-looking image can hide motion or erase useful detail.",
    "subtitle": "Spatial denoise, sharpening, temporal filtering, artifacts and quality metrics.",
    "time": "30 min",
    "tag": "Sensors · Measurement and imaging",
    "keywords": "ISP-03 image-quality-and-temporal-tradeoffs A cleaner-looking image can hide motion or erase useful detail. Spatial denoise, sharpening, temporal filtering, artifacts and quality metrics.",
    "file": "image_quality_and_temporal_tradeoffs.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::vector<double> unsharp(const std::vector<double>& x,double k){auto y=x;for(std::size_t i=1;i+1<x.size();++i){double b=(x[i-1]+x[i]+x[i+1])/3;y[i]=x[i]+k*(x[i]-b);}return y;}\nint main(){auto y=unsharp({0,0,1,1},1);std::cout<<std::fixed<<std::setprecision(6)<<\"unclipped\";for(double v:y)std::cout<<' '<<v;std::cout<<'\\n';\n    double alpha=.25,history=0;std::cout<<\"temporal_step\";for(int i=0;i<3;++i){history=(1-alpha)*history+alpha;std::cout<<' '<<history;}std::cout<<'\\n';\n    std::cout<<\"variance_factor \"<<alpha/(2-alpha)<<'\\n';\n    double mse=(.01+.01)/2;std::cout<<\"PSNR_peak1_dB \"<<10*std::log10(1/mse)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Denoising trades noise against detail and timing; sharpening trades apparent contrast against halos/noise. Temporal filters need alignment and reset rules. Compare quality at fixed acquisition conditions and include task accuracy, latency, clipping and invalid coverage. A single PSNR or attractive preview cannot rank every operating scenario.</p>",
    "understand": "<h3>Analogy: smoothing a rough drawing</h3><p>Smoothing a rough drawing removes small scribbles but can also erase fine text. Tracing the edges more strongly may look sharper while inventing halos. The analogy highlights information loss and appearance, but real noise is signal-dependent and temporal motion introduces errors no static drawing can explain.</p><h3>Spatial filters and their assumptions</h3><p>A box/mean filter averages neighbors and reduces independent zero-mean noise in a constant region, while mixing values across edges. A Gaussian weights distance smoothly. A median suppresses isolated impulse noise but can remove small legitimate features. A bilateral filter combines spatial and intensity similarity, helping preserve some edges but depending on range parameters and noise scale. Bayer-domain processing must respect CFA structure; RGB/luma/chroma processing uses different correlations. Specify border handling and input domain.</p><h3>Sharpening and clipping</h3><p>Unsharp masking forms y=x+k(x−blur(x)). It boosts high-frequency differences, including noise; near an edge it may overshoot below 0 or above the allowed maximum. Clamping hides the overshoot numerically but changes detail and histogram. A stronger edge is not proof of recovered optical resolution. Demosaicing zipper artifacts and compression ringing can become more visible after sharpening. Inspect intermediate unclipped values before judging the final display.</p><h3>Temporal averaging and noise</h3><p>For y_t=(1−α)y_(t−1)+αx_t with 0&lt;α≤1 and independent stationary input noise varianceσ², steady-state output variance isσ²α/(2−α). Small α smooths more but responds slowly. At α=.25 the variance factor is 1/7. Startup initialization, correlated frames and exposure changes affect that result. The native reference uses a seeded stationary sequence and burn-in to compare measured variance with the formula.</p><h3>Motion, ghosting and resets</h3><p>A moving edge occupies different pixels over time; averaging without motion compensation leaves a trail. Warp history using reliable motion/depth when appropriate and reject occlusion, disocclusion or low-confidence matches. A simple difference threshold can reset history on a large change, but noise or flashing lights may trigger false resets and small motion may remain. Exposure/WB changes, frame gaps and scene cuts need explicit history policy. Retaining old data through a stream restart can create convincing but stale imagery.</p><h3>Metrics with their domains</h3><p>MSE averages squared error against a reference; PSNR=10 log 10(MAX²/MSE), with a stated peak and domain, and becomes infinite for an exact match. SSIM examines local structural/luminance/contrast relationships under its chosen settings; it is not a universal perceptual or task metric. Edge detail, noise by signal level, color error, ghost duration, clipping and downstream detection/segmentation accuracy can disagree. Compare like-for-like linear versus encoded domains, resolution and alignment.</p><h3>A reproducible comparison</h3><p>Use a constant patch with added noise, an impulse, a step edge and a moving edge as separate synthetic fixtures. Predict the effect of mean, median, unsharp and temporal filters before executing. Then evaluate held-out real scenes under controlled exposure/gain when available. Record parameter values, warmup/history, latency and memory traffic. An apparent SNR gain from stronger blur may be unacceptable when it erases a small pedestrian or lane marking.</p><h3>Implementation and optimization boundary</h3><p>Use appropriate precision, strides and bounded buffers; a separable spatial kernel can reduce work, while temporal history adds state and bandwidth. Optimize after establishing equivalent border, rounding, reset and clipping behavior. The C++ exposes unsharp overshoot, temporal step response and PSNR; NumPy verifies noise/edge/motion fixtures. No hardware ISP quality tuning, GPU kernel benchmark, real-image SSIM evaluation or road-model accuracy claim is made.</p>",
    "deep": "<h3>Analogy: smoothing a rough drawing</h3><p>Smoothing a rough drawing removes small scribbles but can also erase fine text. Tracing the edges more strongly may look sharper while inventing halos. The analogy highlights information loss and appearance, but real noise is signal-dependent and temporal motion introduces errors no static drawing can explain.</p><h3>Spatial filters and their assumptions</h3><p>A box/mean filter averages neighbors and reduces independent zero-mean noise in a constant region, while mixing values across edges. A Gaussian weights distance smoothly. A median suppresses isolated impulse noise but can remove small legitimate features. A bilateral filter combines spatial and intensity similarity, helping preserve some edges but depending on range parameters and noise scale. Bayer-domain processing must respect CFA structure; RGB/luma/chroma processing uses different correlations. Specify border handling and input domain.</p><h3>Sharpening and clipping</h3><p>Unsharp masking forms y=x+k(x−blur(x)). It boosts high-frequency differences, including noise; near an edge it may overshoot below 0 or above the allowed maximum. Clamping hides the overshoot numerically but changes detail and histogram. A stronger edge is not proof of recovered optical resolution. Demosaicing zipper artifacts and compression ringing can become more visible after sharpening. Inspect intermediate unclipped values before judging the final display.</p><h3>Temporal averaging and noise</h3><p>For y_t=(1−α)y_(t−1)+αx_t with 0&lt;α≤1 and independent stationary input noise varianceσ², steady-state output variance isσ²α/(2−α). Small α smooths more but responds slowly. At α=.25 the variance factor is 1/7. Startup initialization, correlated frames and exposure changes affect that result. The native reference uses a seeded stationary sequence and burn-in to compare measured variance with the formula.</p><h3>Motion, ghosting and resets</h3><p>A moving edge occupies different pixels over time; averaging without motion compensation leaves a trail. Warp history using reliable motion/depth when appropriate and reject occlusion, disocclusion or low-confidence matches. A simple difference threshold can reset history on a large change, but noise or flashing lights may trigger false resets and small motion may remain. Exposure/WB changes, frame gaps and scene cuts need explicit history policy. Retaining old data through a stream restart can create convincing but stale imagery.</p><h3>Metrics with their domains</h3><p>MSE averages squared error against a reference; PSNR=10 log 10(MAX²/MSE), with a stated peak and domain, and becomes infinite for an exact match. SSIM examines local structural/luminance/contrast relationships under its chosen settings; it is not a universal perceptual or task metric. Edge detail, noise by signal level, color error, ghost duration, clipping and downstream detection/segmentation accuracy can disagree. Compare like-for-like linear versus encoded domains, resolution and alignment.</p><h3>A reproducible comparison</h3><p>Use a constant patch with added noise, an impulse, a step edge and a moving edge as separate synthetic fixtures. Predict the effect of mean, median, unsharp and temporal filters before executing. Then evaluate held-out real scenes under controlled exposure/gain when available. Record parameter values, warmup/history, latency and memory traffic. An apparent SNR gain from stronger blur may be unacceptable when it erases a small pedestrian or lane marking.</p><h3>Implementation and optimization boundary</h3><p>Use appropriate precision, strides and bounded buffers; a separable spatial kernel can reduce work, while temporal history adds state and bandwidth. Optimize after establishing equivalent border, rounding, reset and clipping behavior. The C++ exposes unsharp overshoot, temporal step response and PSNR; NumPy verifies noise/edge/motion fixtures. No hardware ISP quality tuning, GPU kernel benchmark, real-image SSIM evaluation or road-model accuracy claim is made.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU supporting-sensor, interface-budget, characterization, message-contract, RAW/color and image-quality calculations on synthetic inputs. <a href=\"native/camera-closure/README.md\">Native lab instructions</a> · <a href=\"native/camera-closure/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For α=.25, compute the stationary noise-variance factor and the first three outputs after a 0→1 step with history 0. What changes when a reset rule uses an absolute-difference threshold .5?</p><details><summary>Worked answer</summary><p>Variance factor=.25/1.75=1/7. Outputs=.25,.4375,.578125, showing lag. On the first unit jump the toy reset sets output directly to 1; this removes that lag but may also reset on unrelated flashes/noise. The reset policy needs scenario evidence.</p></details>",
    "prerequisites": [
      "color-tone-and-hdr"
    ],
    "cards": [
      [
        "Sharper means more true detail?",
        "No. Contrast boosts can amplify noise and add halos."
      ],
      [
        "Temporal noise formula applies to moving edges?",
        "Its stationary independent-noise assumptions do not describe arbitrary scene motion."
      ],
      [
        "PSNR ranks every pipeline?",
        "No. Reference/domain and task-specific failures matter."
      ],
      [
        "For α=.25, compute the stationary noise-variance factor and the first three outputs after a 0→1 step with history 0. What changes when a reset rule uses an absolute-difference threshold .5?",
        "Variance factor=.25/1.75=1/7. Outputs=.25,.4375,.578125, showing lag. On the first unit jump the toy reset sets output directly to 1; this removes that lag but may also reset on unrelated flashes/noise. The reset policy needs scenario evidence."
      ]
    ],
    "quiz": {
      "q": "Temporal denoise leaves a trail behind a moving object. Inspect:",
      "options": [
        "History alignment, validity and reset policy",
        "Only the monitor brightness",
        "Only model labels"
      ],
      "answer": 0,
      "why": "Unaligned old content can contaminate the current image."
    },
    "sources": [
      [
        "OpenCV smoothing concepts",
        "https://docs.opencv.org/4.12.0/d4/d13/tutorial_py_filtering.html"
      ],
      [
        "Camera measurement framework",
        "https://www.emva.org/standards-technology/emva-1288/"
      ]
    ],
    "scenarios": [
      {
        "id": "image-quality-and-temporal-tradeoffs-trace",
        "title": "Follow the checked calculation",
        "file": "image_quality_and_temporal_tradeoffs.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::vector<double> unsharp(const std::vector<double>& x,double k){auto y=x;for(std::size_t i=1;i+1<x.size();++i){double b=(x[i-1]+x[i]+x[i+1])/3;y[i]=x[i]+k*(x[i]-b);}return y;}\nint main(){auto y=unsharp({0,0,1,1},1);std::cout<<std::fixed<<std::setprecision(6)<<\"unclipped\";for(double v:y)std::cout<<' '<<v;std::cout<<'\\n';\n    double alpha=.25,history=0;std::cout<<\"temporal_step\";for(int i=0;i<3;++i){history=(1-alpha)*history+alpha;std::cout<<' '<<history;}std::cout<<'\\n';\n    std::cout<<\"variance_factor \"<<alpha/(2-alpha)<<'\\n';\n    double mse=(.01+.01)/2;std::cout<<\"PSNR_peak1_dB \"<<10*std::log10(1/mse)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "unclipped 0.000000 -0.333333 1.333333 1.000000\ntemporal_step 0.250000 0.437500 0.578125\nvariance_factor 0.142857\nPSNR_peak1_dB 20.000000\n",
        "steps": [
          {
            "label": "Filter",
            "detail": "State spatial/temporal assumptions and border behavior."
          },
          {
            "label": "Inspect",
            "detail": "Look at overshoot, detail and history lag."
          },
          {
            "label": "Measure",
            "detail": "Use matching reference/domain and multiple metrics."
          },
          {
            "label": "Optimize",
            "detail": "Preserve numerical and validity contracts."
          }
        ],
        "frames": [
          {
            "expression": "Filter",
            "objects": [
              {
                "name": "State",
                "detail": "State spatial/temporal assumptions and border behavior."
              }
            ]
          },
          {
            "expression": "Inspect",
            "objects": [
              {
                "name": "State",
                "detail": "Look at overshoot, detail and history lag."
              }
            ]
          },
          {
            "expression": "Measure",
            "objects": [
              {
                "name": "State",
                "detail": "Use matching reference/domain and multiple metrics."
              }
            ]
          },
          {
            "expression": "Optimize",
            "objects": [
              {
                "name": "State",
                "detail": "Preserve numerical and validity contracts."
              }
            ]
          }
        ]
      }
    ]
  }
]);
