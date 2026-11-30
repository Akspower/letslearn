window.STUDIO_DATA.lessons.push(...[
  {
    "id": "measure-power-before-blame",
    "number": "1",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-01",
    "title": "A reset can begin in the power rail.",
    "subtitle": "DMM, bench supply, current transients, energy and thermal measurements.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-01 measure-power-before-blame A reset can begin in the power rail. DMM, bench supply, current transients, energy and thermal measurements.",
    "file": "measure_power_before_blame.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double set=5,resistance=2,limit=2;double current=std::min(set/resistance,limit);\n std::cout<<\"load \"<<current<<\" A \"<<current*resistance<<\" V \"<<current*current*resistance<<\" W\\n\";\n std::cout<<std::fixed<<std::setprecision(2)<<\"cable drop \"<<3*.2<<\" V, loss \"<<3*3*.2<<\" W\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose an instrument by the quantity and time scale. A DMM reading is not a fast rail waveform. A supply current limit can protect a circuit yet prevent boot; steady voltage does not rule out a brief droop. Record units, bandwidth, connections and conditions.</p>",
    "understand": "<h3>Analogy: average traffic versus a traffic jam</h3><p>A daily traffic average can look normal while a short jam blocks an ambulance. Likewise, an average current display can hide an inrush pulse. The analogy stops at the circuit: voltage drop depends on impedance, transient response and capacitance, not simply average current.</p><h3>Measure voltage and current with different connections</h3><p>A voltage measurement is made across two points with a suitably rated high-impedance input. A current measurement normally inserts a shunt/meter in series; its burden voltage changes the circuit. Never place a current-range input directly across a powered rail. Verify input jack, fuse, range, polarity and instrument ratings before connecting. Continuity/resistance measurements generally require a de-energized circuit. These lessons concern low-voltage development benches; mains and traction systems require their own qualified procedures.</p><h3>Read CV and CC as operating states</h3><p>In constant-voltage operation, a supply regulates its voltage while current follows the load. When demand reaches the configured current limit, constant-current operation can reduce voltage. A boot loop can therefore be a supply-limit or cable-loss symptom. Choose settings from the board requirements; do not increase limits blindly. For a simple resistive load, delivered current is min(Vset/R, Ilimit), and delivered voltage is that current times R. Dynamic loads and supply control loops need a richer model.</p><h3>Measure at the load and across time</h3><p>Cable and connector resistance create I×R loss. A 3 A load through 0.2 ohm round-trip resistance loses 0.6 V and dissipates 1.8 W in the connection. Remote sense, when the supply supports it, measures near the load under the instrument’s wiring and compensation limits. A scope or suitable power analyzer can capture transients a slow DMM misses. Trigger on rail threshold/reset and correlate clocks with software logs; correlation alone is not a root-cause proof.</p><h3>Power, energy and uncertainty are different</h3><p>Instantaneous power is voltage times current; energy integrates power over time. For unequal sampling intervals, weight each interval explicitly. Multiplying separately averaged voltage and current can miss their correlation. Record sampling rate, bandwidth, accuracy, shunt/probe calibration and time alignment. The companion integrates an original synthetic load trace; it is not a measured board power profile. Repeat the same workload/power mode before comparing optimizations.</p><h3>Temperature needs context</h3><p>A thermocouple/contact probe measures its local junction; an infrared camera estimates surface temperature using emissivity and reflected-energy assumptions. A shiny heatsink can mislead an IR reading, and surface temperature is not silicon junction temperature. Record sensor location, ambient, airflow, warm-up and load. A simple thermal-resistance estimate T≈Tambient+P×theta is a steady-state teaching model, not a substitute for the board’s actual thermal network. Relate throttling logs to these observations before blaming an algorithm.</p>",
    "deep": "<h3>Analogy: average traffic versus a traffic jam</h3><p>A daily traffic average can look normal while a short jam blocks an ambulance. Likewise, an average current display can hide an inrush pulse. The analogy stops at the circuit: voltage drop depends on impedance, transient response and capacitance, not simply average current.</p><h3>Measure voltage and current with different connections</h3><p>A voltage measurement is made across two points with a suitably rated high-impedance input. A current measurement normally inserts a shunt/meter in series; its burden voltage changes the circuit. Never place a current-range input directly across a powered rail. Verify input jack, fuse, range, polarity and instrument ratings before connecting. Continuity/resistance measurements generally require a de-energized circuit. These lessons concern low-voltage development benches; mains and traction systems require their own qualified procedures.</p><h3>Read CV and CC as operating states</h3><p>In constant-voltage operation, a supply regulates its voltage while current follows the load. When demand reaches the configured current limit, constant-current operation can reduce voltage. A boot loop can therefore be a supply-limit or cable-loss symptom. Choose settings from the board requirements; do not increase limits blindly. For a simple resistive load, delivered current is min(Vset/R, Ilimit), and delivered voltage is that current times R. Dynamic loads and supply control loops need a richer model.</p><h3>Measure at the load and across time</h3><p>Cable and connector resistance create I×R loss. A 3 A load through 0.2 ohm round-trip resistance loses 0.6 V and dissipates 1.8 W in the connection. Remote sense, when the supply supports it, measures near the load under the instrument’s wiring and compensation limits. A scope or suitable power analyzer can capture transients a slow DMM misses. Trigger on rail threshold/reset and correlate clocks with software logs; correlation alone is not a root-cause proof.</p><h3>Power, energy and uncertainty are different</h3><p>Instantaneous power is voltage times current; energy integrates power over time. For unequal sampling intervals, weight each interval explicitly. Multiplying separately averaged voltage and current can miss their correlation. Record sampling rate, bandwidth, accuracy, shunt/probe calibration and time alignment. The companion integrates an original synthetic load trace; it is not a measured board power profile. Repeat the same workload/power mode before comparing optimizations.</p><h3>Temperature needs context</h3><p>A thermocouple/contact probe measures its local junction; an infrared camera estimates surface temperature using emissivity and reflected-energy assumptions. A shiny heatsink can mislead an IR reading, and surface temperature is not silicon junction temperature. Record sensor location, ambient, airflow, warm-up and load. A simple thermal-resistance estimate T≈Tambient+P×theta is a steady-state teaching model, not a substitute for the board’s actual thermal network. Relate throttling logs to these observations before blaming an algorithm.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>A 5 V source drives a 2 ohm load with a 2 A limit. Calculate delivered voltage and power. Separately, a 3 A cable current flows through 0.2 ohm round-trip resistance: find drop and cable heating.</p><details><summary>Worked answer</summary><p>The requested 2.5 A exceeds the limit: current is 2 A, load voltage 4 V and load power 8 W in the ideal model. The cable example gives 0.6 V drop and 1.8 W heating. These examples do not specify safe settings for a particular board.</p></details>",
    "prerequisites": [
      "orin-platform-contract"
    ],
    "cards": [
      [
        "Can a stable DMM display rule out a rail glitch?",
        "No. Its bandwidth and averaging may hide the transient."
      ],
      [
        "CV versus CC?",
        "Regulated voltage until the current limit is reached; then voltage may fall to maintain limited current."
      ],
      [
        "Does IR surface temperature equal junction temperature?",
        "No. Location, emissivity, thermal paths and the measurement method matter."
      ],
      [
        "A 5 V source drives a 2 ohm load with a 2 A limit. Calculate delivered voltage and power. Separately, a 3 A cable current flows through 0.2 ohm round-trip resistance: find drop and cable heating.",
        "The requested 2.5 A exceeds the limit: current is 2 A, load voltage 4 V and load power 8 W in the ideal model. The cable example gives 0.6 V drop and 1.8 W heating. These examples do not specify safe settings for a particular board."
      ]
    ],
    "quiz": {
      "q": "A board reboots while the supply enters constant-current mode. What should be investigated first?",
      "options": [
        "Only the application source",
        "Load demand, current limit, wiring loss and rail waveform",
        "Increase the limit without checking the board"
      ],
      "answer": 1,
      "why": "A power-path observation should be checked against the board requirements before modifying limits."
    },
    "sources": [
      [
        "Bench supply CV/CC operation",
        "https://www.keysight.com/pl/en/assets/9018-04576/user-manuals/9018-04576.pdf"
      ],
      [
        "Probe and measurement loading",
        "https://www.tek.com/en/documents/whitepaper/abcs-probes-primer"
      ],
      [
        "Thermal instrument measurement specifications",
        "https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-279-fc"
      ]
    ],
    "scenarios": [
      {
        "id": "measure-power-before-blame-trace",
        "title": "Follow the checked calculation",
        "file": "measure_power_before_blame.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double set=5,resistance=2,limit=2;double current=std::min(set/resistance,limit);\n std::cout<<\"load \"<<current<<\" A \"<<current*resistance<<\" V \"<<current*current*resistance<<\" W\\n\";\n std::cout<<std::fixed<<std::setprecision(2)<<\"cable drop \"<<3*.2<<\" V, loss \"<<3*3*.2<<\" W\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "load 2 A 4 V 8 W\ncable drop 0.60 V, loss 1.80 W\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Choose an instrument by the quantity and time scale. A DMM reading is not a fast rail waveform. A supply current limit can protect a circuit yet prevent boot; steady voltage does not rule out a brief droop. Record units, bandwidth, connections and conditions."
          },
          {
            "label": "Change",
            "detail": "A 5 V source drives a 2 ohm load with a 2 A limit. Calculate delivered voltage and power. Separately, a 3 A cable current flows through 0.2 ohm round-trip resistance: find drop and cable heating."
          },
          {
            "label": "Reason",
            "detail": "The requested 2.5 A exceeds the limit: current is 2 A, load voltage 4 V and load power 8 W in the ideal model. The cable example gives 0.6 V drop and 1.8 W heating. These examples do not specify safe settings for a particular board."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Choose an instrument by the quantity and time scale. A DMM reading is not a fast rail waveform. A supply current limit can protect a circuit yet prevent boot; steady voltage does not rule out a brief droop. Record units, bandwidth, connections and conditions."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A 5 V source drives a 2 ohm load with a 2 A limit. Calculate delivered voltage and power. Separately, a 3 A cable current flows through 0.2 ohm round-trip resistance: find drop and cable heating."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The requested 2.5 A exceeds the limit: current is 2 A, load voltage 4 V and load power 8 W in the ideal model. The cable example gives 0.6 V drop and 1.8 W heating. These examples do not specify safe settings for a particular board."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sample-trigger-decode",
    "number": "2",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-02",
    "title": "See the waveform before trusting the decoded byte.",
    "subtitle": "Oscilloscope bandwidth, logic thresholds, triggers and UART/I2C/SPI decoding.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-02 sample-trigger-decode See the waveform before trusting the decoded byte. Oscilloscope bandwidth, logic thresholds, triggers and UART/I2C/SPI decoding.",
    "file": "sample_trigger_decode.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(double sample:{1e6,2e6})std::cout<<std::fixed<<std::setprecision(3)<<\"samples/bit \"<<sample/115200<<\", capture ms \"<<100000/sample*1000<<'\\n';\n unsigned byte=0;std::array<int,8> bits{1,0,1,0,0,1,0,1};for(unsigned i=0;i<bits.size();++i)byte|=unsigned(bits[i])<<i;\n std::cout<<\"LSB-first payload \"<<byte<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>A scope measures analog voltage over time; a logic analyzer classifies levels and decodes timing. Set thresholds, bandwidth, sample rate, channels and trigger deliberately. A decoded byte is an interpretation of a capture, not proof of electrical integrity.</p>",
    "understand": "<h3>Analogy: sound recording versus a transcript</h3><p>A scope is like the sound recording, while a logic decoder is a transcript. The transcript can look plausible even when the recording is distorted. Digital thresholds and protocol state machines make the actual failure modes more precise than this analogy.</p><h3>Bandwidth is not sample rate</h3><p>Analog bandwidth limits the signal spectrum reaching the ADC; sample rate controls time spacing of recorded values. A fast sample rate cannot recover an edge already blurred by the front end. The familiar rise-time estimate 0.35/bandwidth applies only to suitable response assumptions, not every instrument. A digital signal’s edge rate can demand much more bandwidth than its repetition rate. Include the probe, loading and grounding in the measurement system.</p><h3>Triggers choose which event you retain</h3><p>Set time base, record length, pre-trigger depth and threshold around a concrete question: reset asserted, missing sync pulse or unexpected chip-select edge. Sample interval is 1/fs and record duration is samples/fs. Higher sample rate may reduce duration or available channel count. Single-shot acquisition captures a transient; repetitive averaging can hide rare faults. A long ground lead can introduce ringing. Earth-referenced probe grounds must only attach to an appropriate reference; use an appropriately rated differential method when needed.</p><h3>Decode UART with a complete framing contract</h3><p>State voltage level/inversion, baud, data bits, parity and stop bits. For 115200 baud, a bit is about 8.68 microseconds. At 1 MS/s there are about 8.68 samples per bit, but start-edge quantization and oscillator mismatch accumulate across the frame. An 8N1 receiver samples the first data bit around 1.5 bit times after the start edge, then each bit center. The companion generates and decodes a synthetic 0xA5 waveform and tests bad framing; it does not capture a physical UART.</p><h3>I2C and SPI need their own context</h3><p>I2C uses SDA/SCL, start/stop conditions and ACK/NACK; inspect pull-ups, rise time and clock stretching as well as address display conventions. Seven-bit addresses and a displayed address byte including the R/W bit are different. SPI decoding needs chip select, clock polarity/phase, bit order and word size; mischosen CPHA can create plausible but wrong bytes. A low-cost logic capture does not validate MIPI CSI-2 or GMSL signal integrity.</p><h3>Keep electrical and protocol conclusions separate</h3><p>If a decoder fails, inspect threshold crossings and timing first, then framing settings and protocol interpretation. Probe capacitance can alter the bus. Use the instrument’s supported rate/channel limits and document every setting. Compare reset/clock/data on a common capture timebase where possible. The interactive panel shows sampling density and capture duration; the synthetic trace is an explicitly idealized rectangular waveform without analog noise or metastability.</p>",
    "deep": "<h3>Analogy: sound recording versus a transcript</h3><p>A scope is like the sound recording, while a logic decoder is a transcript. The transcript can look plausible even when the recording is distorted. Digital thresholds and protocol state machines make the actual failure modes more precise than this analogy.</p><h3>Bandwidth is not sample rate</h3><p>Analog bandwidth limits the signal spectrum reaching the ADC; sample rate controls time spacing of recorded values. A fast sample rate cannot recover an edge already blurred by the front end. The familiar rise-time estimate 0.35/bandwidth applies only to suitable response assumptions, not every instrument. A digital signal’s edge rate can demand much more bandwidth than its repetition rate. Include the probe, loading and grounding in the measurement system.</p><h3>Triggers choose which event you retain</h3><p>Set time base, record length, pre-trigger depth and threshold around a concrete question: reset asserted, missing sync pulse or unexpected chip-select edge. Sample interval is 1/fs and record duration is samples/fs. Higher sample rate may reduce duration or available channel count. Single-shot acquisition captures a transient; repetitive averaging can hide rare faults. A long ground lead can introduce ringing. Earth-referenced probe grounds must only attach to an appropriate reference; use an appropriately rated differential method when needed.</p><h3>Decode UART with a complete framing contract</h3><p>State voltage level/inversion, baud, data bits, parity and stop bits. For 115200 baud, a bit is about 8.68 microseconds. At 1 MS/s there are about 8.68 samples per bit, but start-edge quantization and oscillator mismatch accumulate across the frame. An 8N1 receiver samples the first data bit around 1.5 bit times after the start edge, then each bit center. The companion generates and decodes a synthetic 0xA5 waveform and tests bad framing; it does not capture a physical UART.</p><h3>I2C and SPI need their own context</h3><p>I2C uses SDA/SCL, start/stop conditions and ACK/NACK; inspect pull-ups, rise time and clock stretching as well as address display conventions. Seven-bit addresses and a displayed address byte including the R/W bit are different. SPI decoding needs chip select, clock polarity/phase, bit order and word size; mischosen CPHA can create plausible but wrong bytes. A low-cost logic capture does not validate MIPI CSI-2 or GMSL signal integrity.</p><h3>Keep electrical and protocol conclusions separate</h3><p>If a decoder fails, inspect threshold crossings and timing first, then framing settings and protocol interpretation. Probe capacitance can alter the bus. Use the instrument’s supported rate/channel limits and document every setting. Compare reset/clock/data on a common capture timebase where possible. The interactive panel shows sampling density and capture duration; the synthetic trace is an explicitly idealized rectangular waveform without analog noise or metastability.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>At 115200 baud and 1 MS/s, estimate samples per bit and the duration of a 100,000-sample capture. Does doubling sample rate double the captured time?</p><details><summary>Worked answer</summary><p>There are about 8.68 samples per bit and 0.1 s of captured time. Keeping 100,000 samples while doubling rate to 2 MS/s halves duration to 0.05 s. More sample density trades against time coverage, subject to device limits.</p></details>",
    "prerequisites": [
      "sampling-and-numerics"
    ],
    "cards": [
      [
        "Can high sample rate fix low analog bandwidth?",
        "No. Sampling cannot restore signal content removed by the analog path."
      ],
      [
        "What makes UART decode meaningful?",
        "Voltage/threshold, polarity, baud, data/parity/stop settings and adequate timing resolution."
      ],
      [
        "A decoded SPI byte proves signal integrity?",
        "No. Inspect actual edges, thresholds, setup/hold behavior and the correct SPI mode."
      ],
      [
        "At 115200 baud and 1 MS/s, estimate samples per bit and the duration of a 100,000-sample capture. Does doubling sample rate double the captured time?",
        "There are about 8.68 samples per bit and 0.1 s of captured time. Keeping 100,000 samples while doubling rate to 2 MS/s halves duration to 0.05 s. More sample density trades against time coverage, subject to device limits."
      ]
    ],
    "quiz": {
      "q": "You double sample rate with the same record length. What happens to capture duration?",
      "options": [
        "It doubles",
        "It stays constant",
        "It halves"
      ],
      "answer": 2,
      "why": "Duration equals record samples divided by sample rate."
    },
    "sources": [
      [
        "Sampling settings and channel tradeoffs",
        "https://www.saleae.com/support/logic-software/capturing-data/what-sample-rate-is-required"
      ],
      [
        "Oscilloscope/probe system",
        "https://www.tek.com/en/documents/whitepaper/abcs-probes-primer"
      ],
      [
        "I2C analyzer settings",
        "https://www.saleae.com/support/protocol-analyzers/analyzer-user-guides/using-i2c"
      ]
    ],
    "scenarios": [
      {
        "id": "sample-trigger-decode-trace",
        "title": "Follow the checked calculation",
        "file": "sample_trigger_decode.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(double sample:{1e6,2e6})std::cout<<std::fixed<<std::setprecision(3)<<\"samples/bit \"<<sample/115200<<\", capture ms \"<<100000/sample*1000<<'\\n';\n unsigned byte=0;std::array<int,8> bits{1,0,1,0,0,1,0,1};for(unsigned i=0;i<bits.size();++i)byte|=unsigned(bits[i])<<i;\n std::cout<<\"LSB-first payload \"<<byte<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "samples/bit 8.681, capture ms 100.000\nsamples/bit 17.361, capture ms 50.000\nLSB-first payload 165\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A scope measures analog voltage over time; a logic analyzer classifies levels and decodes timing. Set thresholds, bandwidth, sample rate, channels and trigger deliberately. A decoded byte is an interpretation of a capture, not proof of electrical integrity."
          },
          {
            "label": "Change",
            "detail": "At 115200 baud and 1 MS/s, estimate samples per bit and the duration of a 100,000-sample capture. Does doubling sample rate double the captured time?"
          },
          {
            "label": "Reason",
            "detail": "There are about 8.68 samples per bit and 0.1 s of captured time. Keeping 100,000 samples while doubling rate to 2 MS/s halves duration to 0.05 s. More sample density trades against time coverage, subject to device limits."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A scope measures analog voltage over time; a logic analyzer classifies levels and decodes timing. Set thresholds, bandwidth, sample rate, channels and trigger deliberately. A decoded byte is an interpretation of a capture, not proof of electrical integrity."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "At 115200 baud and 1 MS/s, estimate samples per bit and the duration of a 100,000-sample capture. Does doubling sample rate double the captured time?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "There are about 8.68 samples per bit and 0.1 s of captured time. Keeping 100,000 samples while doubling rate to 2 MS/s halves duration to 0.05 s. More sample density trades against time coverage, subject to device limits."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "console-debug-recovery",
    "number": "3",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-03",
    "title": "Keep console, debug access and recovery separate.",
    "subtitle": "UART/USB serial, JTAG/SWD, OpenOCD, vendor tools and recoverable changes.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-03 console-debug-recovery Keep console, debug access and recovery separate. UART/USB serial, JTAG/SWD, OpenOCD, vendor tools and recoverable changes.",
    "file": "console_debug_recovery.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Preflight{bool identity,recovery,backup,artifact;};\nbool ready(Preflight p){return p.identity&&p.recovery&&p.backup&&p.artifact;}\nint main(){std::cout<<\"console available does not imply debug access\\n\";\n std::cout<<\"missing recovery: \"<<ready({true,false,true,true})<<'\\n';\n std::cout<<\"all preflight fields: \"<<ready({true,true,true,true})<<\" (still follow target procedure)\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>A serial console carries text; a debug probe accesses supported debug hardware; a flash/recovery tool changes persistent images or boot state. Seeing one path work does not prove the others work. Establish identity and recovery before modifying a target.</p>",
    "understand": "<h3>Analogy: reception, service hatch and installation dock</h3><p>The console is reception, JTAG/SWD a service hatch, and flashing an installation dock. A locked hatch does not mean reception is broken. Hardware access control, reset sequencing and firmware trust rules are more specific than building doors.</p><h3>Use the correct serial electrical interface</h3><p>A USB-to-TTL UART adapter is not an RS-232 adapter. Confirm voltage level, pinout and ground reference from the board guide; connect transmit to the receiver and vice versa. Avoid feeding power through an adapter unless the board explicitly requires it. Set baud/framing/flow control correctly. USB CDC serial may enumerate dynamically; prefer stable device identities where available. Garbled text can be wrong baud/clock/level, not necessarily corrupted firmware.</p><h3>A console is an observation boundary</h3><p>Capture logs from before reset through boot with host timestamps and the target’s own timing information. Host receive time includes buffering and transport delay. Silence can mean wrong port, pinmux, disabled console, cable fault or an earlier boot failure. Compare the last trustworthy marker with the boot responsibility chain. Do not infer a kernel crash just because a userspace prompt is absent. Keep logs with exact image identity and serial settings.</p><h3>JTAG and SWD are debug transports</h3><p>JTAG scan chains and Arm SWD connect to supported debug access hardware through matching probes/configuration. They can inspect registers/memory and control execution when permissions and target support allow it. OpenOCD needs an adapter and target/board configuration; a vendor debugger may be required for proprietary or secure targets. Locked debug, security lifecycle states, reset wiring and clocking affect access. A valid transport connection does not validate arbitrary flash algorithms or erase procedures.</p><h3>Halting changes the system being observed</h3><p>Breakpoints stop or alter execution; watchdogs, peripherals and other processors may continue. A halted real-time loop can trigger errors not seen in normal operation. Hardware watchpoints and breakpoints are finite resources. Software breakpoints modify instruction storage where permitted. Use logs/trace for timing-sensitive behavior when appropriate, and distinguish host debugger symbols from the target’s exact loaded image. Never map an address using a similar-looking but different build.</p><h3>Prepare a recovery contract</h3><p>Record board/module/carrier revisions, boot sources, supply requirements, known-good image hashes, serial access and the documented recovery procedure. Back up relevant configuration and preserve any required signing/access material securely. Verify artifact identity and compatibility before an update; a checksum verifies bytes against a trusted expected value, not permission or runtime health. The companion contains a fail-closed preflight validator and an observation checklist. It runs no reset, halt, erase or flash command.</p>",
    "deep": "<h3>Analogy: reception, service hatch and installation dock</h3><p>The console is reception, JTAG/SWD a service hatch, and flashing an installation dock. A locked hatch does not mean reception is broken. Hardware access control, reset sequencing and firmware trust rules are more specific than building doors.</p><h3>Use the correct serial electrical interface</h3><p>A USB-to-TTL UART adapter is not an RS-232 adapter. Confirm voltage level, pinout and ground reference from the board guide; connect transmit to the receiver and vice versa. Avoid feeding power through an adapter unless the board explicitly requires it. Set baud/framing/flow control correctly. USB CDC serial may enumerate dynamically; prefer stable device identities where available. Garbled text can be wrong baud/clock/level, not necessarily corrupted firmware.</p><h3>A console is an observation boundary</h3><p>Capture logs from before reset through boot with host timestamps and the target’s own timing information. Host receive time includes buffering and transport delay. Silence can mean wrong port, pinmux, disabled console, cable fault or an earlier boot failure. Compare the last trustworthy marker with the boot responsibility chain. Do not infer a kernel crash just because a userspace prompt is absent. Keep logs with exact image identity and serial settings.</p><h3>JTAG and SWD are debug transports</h3><p>JTAG scan chains and Arm SWD connect to supported debug access hardware through matching probes/configuration. They can inspect registers/memory and control execution when permissions and target support allow it. OpenOCD needs an adapter and target/board configuration; a vendor debugger may be required for proprietary or secure targets. Locked debug, security lifecycle states, reset wiring and clocking affect access. A valid transport connection does not validate arbitrary flash algorithms or erase procedures.</p><h3>Halting changes the system being observed</h3><p>Breakpoints stop or alter execution; watchdogs, peripherals and other processors may continue. A halted real-time loop can trigger errors not seen in normal operation. Hardware watchpoints and breakpoints are finite resources. Software breakpoints modify instruction storage where permitted. Use logs/trace for timing-sensitive behavior when appropriate, and distinguish host debugger symbols from the target’s exact loaded image. Never map an address using a similar-looking but different build.</p><h3>Prepare a recovery contract</h3><p>Record board/module/carrier revisions, boot sources, supply requirements, known-good image hashes, serial access and the documented recovery procedure. Back up relevant configuration and preserve any required signing/access material securely. Verify artifact identity and compatibility before an update; a checksum verifies bytes against a trusted expected value, not permission or runtime health. The companion contains a fail-closed preflight validator and an observation checklist. It runs no reset, halt, erase or flash command.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>You can read a UART boot banner but a debug probe cannot connect. Is a reflash justified? List two independent checks.</p><details><summary>Worked answer</summary><p>No. Check probe/transport configuration, voltage/reference/reset wiring and whether debug access is enabled for the exact target. The UART banner only establishes that a reporting boot stage ran. Preserve the known-good state and use the board’s documented debug/recovery path.</p></details>",
    "prerequisites": [
      "boot-to-userspace"
    ],
    "cards": [
      [
        "Does UART output prove JTAG works?",
        "No. Console, debug and programming paths have separate electrical, software and access requirements."
      ],
      [
        "Why can breakpoints create new failures?",
        "Some peripherals/watchdogs continue while the controlled CPU or thread is halted."
      ],
      [
        "Which image should symbols describe?",
        "The exact executable/firmware build loaded on the target."
      ],
      [
        "You can read a UART boot banner but a debug probe cannot connect. Is a reflash justified? List two independent checks.",
        "No. Check probe/transport configuration, voltage/reference/reset wiring and whether debug access is enabled for the exact target. The UART banner only establishes that a reporting boot stage ran. Preserve the known-good state and use the board’s documented debug/recovery path."
      ]
    ],
    "quiz": {
      "q": "A serial banner is readable but JTAG fails. What is established?",
      "options": [
        "The console path works to that reporting stage",
        "Flash storage must be erased",
        "The debug probe is definitely defective"
      ],
      "answer": 0,
      "why": "A working console does not establish debug wiring, configuration or access permissions."
    },
    "sources": [
      [
        "OpenOCD transport/target guide",
        "https://openocd.org/doc/html/index.html"
      ],
      [
        "OpenOCD reset semantics",
        "https://openocd.org/doc/html/Reset-Configuration.html"
      ],
      [
        "Jetson recovery and supported flashing",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/FlashingSupport.html"
      ]
    ],
    "scenarios": [
      {
        "id": "console-debug-recovery-trace",
        "title": "Follow the checked calculation",
        "file": "console_debug_recovery.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Preflight{bool identity,recovery,backup,artifact;};\nbool ready(Preflight p){return p.identity&&p.recovery&&p.backup&&p.artifact;}\nint main(){std::cout<<\"console available does not imply debug access\\n\";\n std::cout<<\"missing recovery: \"<<ready({true,false,true,true})<<'\\n';\n std::cout<<\"all preflight fields: \"<<ready({true,true,true,true})<<\" (still follow target procedure)\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "console available does not imply debug access\nmissing recovery: 0\nall preflight fields: 1 (still follow target procedure)\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A serial console carries text; a debug probe accesses supported debug hardware; a flash/recovery tool changes persistent images or boot state. Seeing one path work does not prove the others work. Establish identity and recovery before modifying a target."
          },
          {
            "label": "Change",
            "detail": "You can read a UART boot banner but a debug probe cannot connect. Is a reflash justified? List two independent checks."
          },
          {
            "label": "Reason",
            "detail": "No. Check probe/transport configuration, voltage/reference/reset wiring and whether debug access is enabled for the exact target. The UART banner only establishes that a reporting boot stage ran. Preserve the known-good state and use the board’s documented debug/recovery path."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A serial console carries text; a debug probe accesses supported debug hardware; a flash/recovery tool changes persistent images or boot state. Seeing one path work does not prove the others work. Establish identity and recovery before modifying a target."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "You can read a UART boot banner but a debug probe cannot connect. Is a reflash justified? List two independent checks."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "No. Check probe/transport configuration, voltage/reference/reset wiring and whether debug access is enabled for the exact target. The UART banner only establishes that a reporting boot stage ran. Preserve the known-good state and use the board’s documented debug/recovery path."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "repeatable-camera-bench",
    "number": "4",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-04",
    "title": "Build a camera experiment you can reproduce.",
    "subtitle": "Charts, illumination, calibration rigs, SerDes capture and traceable fixtures.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-04 repeatable-camera-bench Build a camera experiment you can reproduce. Charts, illumination, calibration rigs, SerDes capture and traceable fixtures.",
    "file": "repeatable_camera_bench.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<std::array<double,2>> residual{{.3,.4},{0,1}};double sum=0;\n for(auto r:residual)sum+=r[0]*r[0]+r[1]*r[1];\n std::cout<<std::fixed<<std::setprecision(4)<<\"RMS per 2D point \"<<std::sqrt(sum/residual.size())<<\" pixels\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Fix optical geometry, lighting, camera settings and acquisition mode before comparing images. Calibration estimates a model; image-quality charts test other properties. Record raw inputs and metadata so an apparent improvement is not a hidden exposure or ISP change.</p>",
    "understand": "<h3>Analogy: weigh ingredients with the same scale</h3><p>Changing illumination or auto-exposure between camera tests is like changing the scale while comparing ingredients. Repeatability controls variables, but it does not guarantee the chart or camera model is physically accurate.</p><h3>Choose a target for the question</h3><p>Checkerboards or suitable fiducial patterns support geometric calibration; slanted edges can estimate spatial response; flat fields reveal shading/nonuniformity; color charts probe color reproduction under known illumination. A single chart does not establish every image property. Chart print quality, flatness, dimensions and wear matter. A screen-displayed pattern can add pixel-grid, refresh and polarization effects. Keep target identity and dimensions in the experiment record.</p><h3>Control illumination and geometry</h3><p>Use stable illumination with recorded level, spectrum/CCT where relevant, direction and flicker behavior. Lux is photometrically weighted and is not a universal count of photons reaching the sensor. Fix camera distance, tilt, focus and aperture where adjustable. Allow warm-up; lock exposure/gain/white balance when the experiment requires comparison. An auto pipeline can make a noisy sensor look brighter and invalidate a naive quality comparison. Avoid saturation and include dark/reference captures when appropriate.</p><h3>Separate calibration from validation</h3><p>Calibration solves for model parameters using diverse observations; validation checks withheld views or known geometry. Cover image corners, distances and tilts instead of repeating one centered frontal view. Select a lens model appropriate to the camera; a fisheye should not be forced into an unsuitable pinhole-distortion model. Reprojection residuals are diagnostic, not a full guarantee of metric depth or extrinsic accuracy. Fix parameter units, image size and cropping/binning state.</p><h3>Include the capture path in the fixture</h3><p>Record sensor model/mode, SerDes topology, cable, lane/virtual-channel configuration, BSP, controls, image encoding, stride and timestamp source. Pixel artifacts can originate in packing, dropped data, ISP settings or optical effects. A decoded image alone cannot certify GMSL/MIPI signal integrity. Use vendor-supported link status/error counters and appropriate interface equipment when available. Keep the same physical arrangement and power conditions while changing one variable.</p><h3>Use original synthetic fixtures to test analysis code</h3><p>The host companion generates a deterministic image fixture and uses OpenCV when installed to check color conversion and pixel boundaries. It also calculates residual RMS from known predicted/observed points. These verify software formulas and data handling, not a physical calibration rig or chart certification. Preserve image bytes and hashes with the metadata, then apply the same checks to actual captured data. A regression should detect wrong channel order, geometry or unit assumptions, not merely produce a nice picture.</p>",
    "deep": "<h3>Analogy: weigh ingredients with the same scale</h3><p>Changing illumination or auto-exposure between camera tests is like changing the scale while comparing ingredients. Repeatability controls variables, but it does not guarantee the chart or camera model is physically accurate.</p><h3>Choose a target for the question</h3><p>Checkerboards or suitable fiducial patterns support geometric calibration; slanted edges can estimate spatial response; flat fields reveal shading/nonuniformity; color charts probe color reproduction under known illumination. A single chart does not establish every image property. Chart print quality, flatness, dimensions and wear matter. A screen-displayed pattern can add pixel-grid, refresh and polarization effects. Keep target identity and dimensions in the experiment record.</p><h3>Control illumination and geometry</h3><p>Use stable illumination with recorded level, spectrum/CCT where relevant, direction and flicker behavior. Lux is photometrically weighted and is not a universal count of photons reaching the sensor. Fix camera distance, tilt, focus and aperture where adjustable. Allow warm-up; lock exposure/gain/white balance when the experiment requires comparison. An auto pipeline can make a noisy sensor look brighter and invalidate a naive quality comparison. Avoid saturation and include dark/reference captures when appropriate.</p><h3>Separate calibration from validation</h3><p>Calibration solves for model parameters using diverse observations; validation checks withheld views or known geometry. Cover image corners, distances and tilts instead of repeating one centered frontal view. Select a lens model appropriate to the camera; a fisheye should not be forced into an unsuitable pinhole-distortion model. Reprojection residuals are diagnostic, not a full guarantee of metric depth or extrinsic accuracy. Fix parameter units, image size and cropping/binning state.</p><h3>Include the capture path in the fixture</h3><p>Record sensor model/mode, SerDes topology, cable, lane/virtual-channel configuration, BSP, controls, image encoding, stride and timestamp source. Pixel artifacts can originate in packing, dropped data, ISP settings or optical effects. A decoded image alone cannot certify GMSL/MIPI signal integrity. Use vendor-supported link status/error counters and appropriate interface equipment when available. Keep the same physical arrangement and power conditions while changing one variable.</p><h3>Use original synthetic fixtures to test analysis code</h3><p>The host companion generates a deterministic image fixture and uses OpenCV when installed to check color conversion and pixel boundaries. It also calculates residual RMS from known predicted/observed points. These verify software formulas and data handling, not a physical calibration rig or chart certification. Preserve image bytes and hashes with the metadata, then apply the same checks to actual captured data. A regression should detect wrong channel order, geometry or unit assumptions, not merely produce a nice picture.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>Two held-out 2D residual vectors are (0.3,0.4) and (0,1.0) pixels. Compute RMS Euclidean reprojection error. Why does the number not prove correct scale?</p><details><summary>Worked answer</summary><p>Squared Euclidean residuals are 0.25 and 1.0; their mean is 0.625, giving RMS about 0.7906 pixels. This is RMS per 2D point, not per coordinate. Incorrect physical chart dimensions can leave image fit plausible while corrupting metric scale.</p></details>",
    "prerequisites": [
      "soc-camera-to-accelerator"
    ],
    "cards": [
      [
        "Does low reprojection error certify metric accuracy?",
        "No. Model assumptions, physical dimensions, pose diversity and held-out checks still matter."
      ],
      [
        "Why lock exposure during a comparison?",
        "Automatic changes can confound noise, brightness and dynamic-range comparisons."
      ],
      [
        "A color chart tests geometric calibration?",
        "Not by itself; choose targets and metrics for the specific optical or acquisition question."
      ],
      [
        "Two held-out 2D residual vectors are (0.3,0.4) and (0,1.0) pixels. Compute RMS Euclidean reprojection error. Why does the number not prove correct scale?",
        "Squared Euclidean residuals are 0.25 and 1.0; their mean is 0.625, giving RMS about 0.7906 pixels. This is RMS per 2D point, not per coordinate. Incorrect physical chart dimensions can leave image fit plausible while corrupting metric scale."
      ]
    ],
    "quiz": {
      "q": "A test repeats only one centered chart pose and reports a small fit error. What is missing?",
      "options": [
        "A larger font in the report",
        "Pose/field coverage and independent validation",
        "A different filename extension"
      ],
      "answer": 1,
      "why": "A well-constrained and validated calibration needs more than repeated fitting of one view."
    },
    "sources": [
      [
        "OpenCV calibration procedure",
        "https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html"
      ],
      [
        "V4L2 image/control contracts",
        "https://docs.kernel.org/userspace-api/media/v4l/v4l2.html"
      ],
      [
        "Jetson GMSL virtual-channel framework",
        "https://docs.nvidia.com/jetson/archives/r36.4/DeveloperGuide/SD/CameraDevelopment/JetsonVirtualChannelWithGmslCameraFramework.html"
      ]
    ],
    "scenarios": [
      {
        "id": "repeatable-camera-bench-trace",
        "title": "Follow the checked calculation",
        "file": "repeatable_camera_bench.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::vector<std::array<double,2>> residual{{.3,.4},{0,1}};double sum=0;\n for(auto r:residual)sum+=r[0]*r[0]+r[1]*r[1];\n std::cout<<std::fixed<<std::setprecision(4)<<\"RMS per 2D point \"<<std::sqrt(sum/residual.size())<<\" pixels\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "RMS per 2D point 0.7906 pixels\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Fix optical geometry, lighting, camera settings and acquisition mode before comparing images. Calibration estimates a model; image-quality charts test other properties. Record raw inputs and metadata so an apparent improvement is not a hidden exposure or ISP change."
          },
          {
            "label": "Change",
            "detail": "Two held-out 2D residual vectors are (0.3,0.4) and (0,1.0) pixels. Compute RMS Euclidean reprojection error. Why does the number not prove correct scale?"
          },
          {
            "label": "Reason",
            "detail": "Squared Euclidean residuals are 0.25 and 1.0; their mean is 0.625, giving RMS about 0.7906 pixels. This is RMS per 2D point, not per coordinate. Incorrect physical chart dimensions can leave image fit plausible while corrupting metric scale."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Fix optical geometry, lighting, camera settings and acquisition mode before comparing images. Calibration estimates a model; image-quality charts test other properties. Record raw inputs and metadata so an apparent improvement is not a hidden exposure or ISP change."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Two held-out 2D residual vectors are (0.3,0.4) and (0,1.0) pixels. Compute RMS Euclidean reprojection error. Why does the number not prove correct scale?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Squared Euclidean residuals are 0.25 and 1.0; their mean is 0.625, giving RMS about 0.7906 pixels. This is RMS per 2D point, not per coordinate. Incorrect physical chart dimensions can leave image fit plausible while corrupting metric scale."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "choose-the-execution-host",
    "number": "5",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-05",
    "title": "Name the machine that actually runs each step.",
    "subtitle": "Mac, Linux, VMs, remote boards, cross-builds and deployment evidence.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-05 choose-the-execution-host Name the machine that actually runs each step. Mac, Linux, VMs, remote boards, cross-builds and deployment evidence.",
    "file": "choose_the_execution_host.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Platform{std::string isa,os,format;};\nbool basicMatch(const Platform&a,const Platform&b){return a.isa==b.isa&&a.os==b.os&&a.format==b.format;}\nint main(){Platform target{\"aarch64\",\"Linux\",\"ELF\"},mac{\"aarch64\",\"macOS\",\"Mach-O\"};\n std::cout<<\"Linux artifact on Mac native=\"<<basicMatch(target,mac)<<'\\n';\n std::cout<<\"same basic target=\"<<basicMatch(target,target)<<\" (libraries still unchecked)\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Build host, target architecture, runtime OS and measurement machine are different roles. A program compiling on your Mac does not exercise Linux V4L2, and an arm64 binary is not automatically compatible with every arm64 system.</p>",
    "understand": "<h3>Analogy: design office and factory floor</h3><p>The design office creates instructions; the factory executes them; a remote terminal only lets you observe the factory. A VM can provide another operating environment, but hardware exposure and timing are not identical to a physical factory. Compiler outputs still obey exact ABI and runtime contracts.</p><h3>Use the Mac for portable work</h3><p>An Apple-silicon Mac can develop portable C++, algorithms and supported OpenCV/tooling. Its native object format, system APIs, libraries and GPU stack differ from Linux/NVIDIA targets. Treat OpenGL support and other deprecated platform APIs according to the installed SDK documentation. Do not assume a CUDA application can execute on the Apple GPU because both are parallel processors. Browser Clang/Wasm examples use another restricted runtime again.</p><h3>A Linux VM supplies an OS, not every device</h3><p>A VM can support Linux userspace, shells, package builds and some kernel experiments. Shared folders, emulated storage, virtual network and device pass-through affect behavior. A container shares its host kernel; it is not a replacement for an absent Linux kernel or device driver. USB camera forwarding may be possible in some arrangements but does not provide native Jetson CSI/ISP access. Timing measured in a VM belongs to that environment.</p><h3>Cross-compilation has four major compatibility checks</h3><p>Match instruction set/ABI, executable format and loader, target libraries/sysroot, and driver/runtime capabilities. Linux aarch64 and macOS arm64 share an ISA family but not an executable/runtime environment. Set toolchain and sysroot before configuring a fresh build tree. Use target headers/libraries rather than accidentally linking host ones. Build-time generators run on the host; the program being produced runs on the target. An emulator can assist tests but is not native timing evidence.</p><h3>Remote development preserves the execution boundary</h3><p>SSH can run a command on a target; rsync/scp or an artifact workflow transfers files. Record target identity, executable hash, environment and exit status. Keep credentials outside code and exported logs. A debugger on the host may use a target stub or gdbserver with matching symbols; establish which process is controlled. Latency over the connection is not target algorithm latency. A remote shell does not authorize firmware changes.</p><h3>Make the capability matrix explicit</h3><p>For every exercise label where it builds, where it runs and where measurements originate. The live model checks an illustrative platform contract, while the native companion inspects its actual ELF machine/format using readelf. A matching label is necessary but not sufficient: dynamic libraries, CPU feature levels and ABI versions still need inspection. Reuse a saved input and output oracle across host/target to distinguish functional portability from performance portability.</p>",
    "deep": "<h3>Analogy: design office and factory floor</h3><p>The design office creates instructions; the factory executes them; a remote terminal only lets you observe the factory. A VM can provide another operating environment, but hardware exposure and timing are not identical to a physical factory. Compiler outputs still obey exact ABI and runtime contracts.</p><h3>Use the Mac for portable work</h3><p>An Apple-silicon Mac can develop portable C++, algorithms and supported OpenCV/tooling. Its native object format, system APIs, libraries and GPU stack differ from Linux/NVIDIA targets. Treat OpenGL support and other deprecated platform APIs according to the installed SDK documentation. Do not assume a CUDA application can execute on the Apple GPU because both are parallel processors. Browser Clang/Wasm examples use another restricted runtime again.</p><h3>A Linux VM supplies an OS, not every device</h3><p>A VM can support Linux userspace, shells, package builds and some kernel experiments. Shared folders, emulated storage, virtual network and device pass-through affect behavior. A container shares its host kernel; it is not a replacement for an absent Linux kernel or device driver. USB camera forwarding may be possible in some arrangements but does not provide native Jetson CSI/ISP access. Timing measured in a VM belongs to that environment.</p><h3>Cross-compilation has four major compatibility checks</h3><p>Match instruction set/ABI, executable format and loader, target libraries/sysroot, and driver/runtime capabilities. Linux aarch64 and macOS arm64 share an ISA family but not an executable/runtime environment. Set toolchain and sysroot before configuring a fresh build tree. Use target headers/libraries rather than accidentally linking host ones. Build-time generators run on the host; the program being produced runs on the target. An emulator can assist tests but is not native timing evidence.</p><h3>Remote development preserves the execution boundary</h3><p>SSH can run a command on a target; rsync/scp or an artifact workflow transfers files. Record target identity, executable hash, environment and exit status. Keep credentials outside code and exported logs. A debugger on the host may use a target stub or gdbserver with matching symbols; establish which process is controlled. Latency over the connection is not target algorithm latency. A remote shell does not authorize firmware changes.</p><h3>Make the capability matrix explicit</h3><p>For every exercise label where it builds, where it runs and where measurements originate. The live model checks an illustrative platform contract, while the native companion inspects its actual ELF machine/format using readelf. A matching label is necessary but not sufficient: dynamic libraries, CPU feature levels and ABI versions still need inspection. Reuse a saved input and output oracle across host/target to distinguish functional portability from performance portability.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>An executable was built for Linux aarch64. Can it run natively on an Apple M4 just because the CPU is arm64? What extra information should travel with it?</p><details><summary>Worked answer</summary><p>No. Native macOS expects its own executable format, loader and platform ABI. Record OS/ABI, architecture/features, library/runtime dependencies, sysroot/toolchain and artifact hash. Run the Linux artifact on a compatible target or an explicitly configured emulation/VM environment.</p></details>",
    "prerequisites": [
      "reproducible-image-contracts"
    ],
    "cards": [
      [
        "Container versus VM?",
        "A container shares the host kernel; a VM supplies a guest kernel with virtualized or passed-through devices."
      ],
      [
        "Does cross-build success prove target execution?",
        "No. The actual target runtime and dependencies must be tested."
      ],
      [
        "What does a remote measurement describe?",
        "The execution environment where the workload actually ran, not the computer displaying the terminal."
      ],
      [
        "An executable was built for Linux aarch64. Can it run natively on an Apple M4 just because the CPU is arm64? What extra information should travel with it?",
        "No. Native macOS expects its own executable format, loader and platform ABI. Record OS/ABI, architecture/features, library/runtime dependencies, sysroot/toolchain and artifact hash. Run the Linux artifact on a compatible target or an explicitly configured emulation/VM environment."
      ]
    ],
    "quiz": {
      "q": "Linux aarch64 and macOS arm64 share an ISA family. Does that make their native binaries interchangeable?",
      "options": [
        "Yes, always",
        "Only the filename matters",
        "No; executable format, OS ABI and dependencies also matter"
      ],
      "answer": 2,
      "why": "CPU instruction compatibility alone does not establish a usable runtime."
    },
    "sources": [
      [
        "CMake cross-toolchain model",
        "https://cmake.org/cmake/help/v3.31/manual/cmake-toolchains.7.html"
      ],
      [
        "Docker container model",
        "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/"
      ],
      [
        "LLVM cross-compilation considerations",
        "https://clang.llvm.org/docs/CrossCompilation.html"
      ]
    ],
    "scenarios": [
      {
        "id": "choose-the-execution-host-trace",
        "title": "Follow the checked calculation",
        "file": "choose_the_execution_host.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstruct Platform{std::string isa,os,format;};\nbool basicMatch(const Platform&a,const Platform&b){return a.isa==b.isa&&a.os==b.os&&a.format==b.format;}\nint main(){Platform target{\"aarch64\",\"Linux\",\"ELF\"},mac{\"aarch64\",\"macOS\",\"Mach-O\"};\n std::cout<<\"Linux artifact on Mac native=\"<<basicMatch(target,mac)<<'\\n';\n std::cout<<\"same basic target=\"<<basicMatch(target,target)<<\" (libraries still unchecked)\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "Linux artifact on Mac native=0\nsame basic target=1 (libraries still unchecked)\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Build host, target architecture, runtime OS and measurement machine are different roles. A program compiling on your Mac does not exercise Linux V4L2, and an arm64 binary is not automatically compatible with every arm64 system."
          },
          {
            "label": "Change",
            "detail": "An executable was built for Linux aarch64. Can it run natively on an Apple M4 just because the CPU is arm64? What extra information should travel with it?"
          },
          {
            "label": "Reason",
            "detail": "No. Native macOS expects its own executable format, loader and platform ABI. Record OS/ABI, architecture/features, library/runtime dependencies, sysroot/toolchain and artifact hash. Run the Linux artifact on a compatible target or an explicitly configured emulation/VM environment."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Build host, target architecture, runtime OS and measurement machine are different roles. A program compiling on your Mac does not exercise Linux V4L2, and an arm64 binary is not automatically compatible with every arm64 system."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "An executable was built for Linux aarch64. Can it run natively on an Apple M4 just because the CPU is arm64? What extra information should travel with it?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "No. Native macOS expects its own executable format, loader and platform ABI. Record OS/ABI, architecture/features, library/runtime dependencies, sysroot/toolchain and artifact hash. Run the Linux artifact on a compatible target or an explicitly configured emulation/VM environment."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "compute-target-capability-matrix",
    "number": "6",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-06",
    "title": "Separate GPU development, edge deployment and simulation.",
    "subtitle": "Workstation GPU, edge GPU/NPU, memory budgets and supported tool stacks.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-06 compute-target-capability-matrix Separate GPU development, edge deployment and simulation. Workstation GPU, edge GPU/NPU, memory budgets and supported tool stacks.",
    "file": "compute_target_capability_matrix.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<double,4> gib{2,3,1,1};double required=std::accumulate(gib.begin(),gib.end(),0.0);\n for(double free:{6.0,8.0})std::cout<<\"required \"<<required<<\" GiB, free \"<<free<<\", budget fits=\"<<(required<=free)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Choose machines by required capabilities: training, rendering, profiling and edge inference can need different hardware/software. GPU memory capacity, operator support, power and driver compatibility matter more than a product-family name alone.</p>",
    "understand": "<h3>Analogy: workshop, delivery van and rehearsal stage</h3><p>A workstation builds and studies a workload; an edge device runs it under a tight operating budget; a simulator generates a controlled world. One machine can fill several roles only when it meets each role’s requirements. Hardware features and software matrices are more specific than job titles.</p><h3>Workstations and edge boards have different constraints</h3><p>A discrete GPU workstation often has dedicated device memory and a host/device transfer boundary. An edge SoC may share physical DRAM among CPU, GPU, ISP, video and AI engines. Shared memory does not remove bandwidth contention or synchronization. Sustained power/cooling and available memory can be much smaller on a deployment target. Compare end-to-end throughput at the required accuracy, input size and latency, not isolated peak arithmetic rates.</p><h3>Match the software capability tuple</h3><p>Record CPU architecture, OS/BSP, GPU architecture, driver, toolkit, framework/runtime, precision and supported operators. A TensorRT engine or other compiled accelerator artifact may have specific compatibility limits. On Qualcomm/Renesas, check the exact backend and firmware/compiler pairing rather than assuming CUDA concepts map directly to an NPU. A library importing on the CPU does not prove its accelerator path is available.</p><h3>Budget memory by live lifetime</h3><p>Count model weights, activations/workspaces, input/output buffers, copies, allocator reserve and other applications. Peak allocation depends on overlapping lifetimes, not the sum of every tensor ever created. A hypothetical budget with 2 GiB weights, 3 GiB workspace, 1 GiB buffers and 1 GiB reserve totals 7 GiB. A marketed capacity is not all available to the process. Avoid treating virtual/managed allocation success as proof that a workload fits without migration or eviction.</p><h3>A simulator has graphics and asset requirements</h3><p>Isaac Sim’s supported workstation configuration includes release-specific graphics/GPU/driver requirements; CUDA capability alone is insufficient. CARLA/Gazebo requirements also depend on scene, sensors and rendering modes. Headless means no visible desktop, not necessarily no rendering or GPU requirement. A home Mac can edit and inspect datasets while an appropriately configured remote machine runs a simulator; record where execution occurs. Do not start cloud resources merely to hide missing local hardware.</p><h3>Pick profiling tools for the target actually running</h3><p>Nsight tools have tool/version/platform support constraints and different roles. Edge utilization telemetry is not a kernel trace. A host trace of data preparation and a target trace of inference need synchronized interpretation, not merged timestamps without a clock contract. The companion capability validator rejects missing fields and runs only host models. It does not query a GPU, claim NPU access or produce synthetic vendor-profiler screenshots.</p>",
    "deep": "<h3>Analogy: workshop, delivery van and rehearsal stage</h3><p>A workstation builds and studies a workload; an edge device runs it under a tight operating budget; a simulator generates a controlled world. One machine can fill several roles only when it meets each role’s requirements. Hardware features and software matrices are more specific than job titles.</p><h3>Workstations and edge boards have different constraints</h3><p>A discrete GPU workstation often has dedicated device memory and a host/device transfer boundary. An edge SoC may share physical DRAM among CPU, GPU, ISP, video and AI engines. Shared memory does not remove bandwidth contention or synchronization. Sustained power/cooling and available memory can be much smaller on a deployment target. Compare end-to-end throughput at the required accuracy, input size and latency, not isolated peak arithmetic rates.</p><h3>Match the software capability tuple</h3><p>Record CPU architecture, OS/BSP, GPU architecture, driver, toolkit, framework/runtime, precision and supported operators. A TensorRT engine or other compiled accelerator artifact may have specific compatibility limits. On Qualcomm/Renesas, check the exact backend and firmware/compiler pairing rather than assuming CUDA concepts map directly to an NPU. A library importing on the CPU does not prove its accelerator path is available.</p><h3>Budget memory by live lifetime</h3><p>Count model weights, activations/workspaces, input/output buffers, copies, allocator reserve and other applications. Peak allocation depends on overlapping lifetimes, not the sum of every tensor ever created. A hypothetical budget with 2 GiB weights, 3 GiB workspace, 1 GiB buffers and 1 GiB reserve totals 7 GiB. A marketed capacity is not all available to the process. Avoid treating virtual/managed allocation success as proof that a workload fits without migration or eviction.</p><h3>A simulator has graphics and asset requirements</h3><p>Isaac Sim’s supported workstation configuration includes release-specific graphics/GPU/driver requirements; CUDA capability alone is insufficient. CARLA/Gazebo requirements also depend on scene, sensors and rendering modes. Headless means no visible desktop, not necessarily no rendering or GPU requirement. A home Mac can edit and inspect datasets while an appropriately configured remote machine runs a simulator; record where execution occurs. Do not start cloud resources merely to hide missing local hardware.</p><h3>Pick profiling tools for the target actually running</h3><p>Nsight tools have tool/version/platform support constraints and different roles. Edge utilization telemetry is not a kernel trace. A host trace of data preparation and a target trace of inference need synchronized interpretation, not merged timestamps without a clock contract. The companion capability validator rejects missing fields and runs only host models. It does not query a GPU, claim NPU access or produce synthetic vendor-profiler screenshots.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>The hypothetical workload needs 7 GiB including reserve. A GPU exposes only 6 GiB free. Does using unified/managed memory make this a valid performance claim?</p><details><summary>Worked answer</summary><p>No. The budget exceeds free memory. Some runtimes may allow oversubscription/migration, but behavior, support, bandwidth and latency must be measured. Reduce peak live memory, change workload configuration or choose a suitable target; allocation success is not a steady-state performance result.</p></details>",
    "prerequisites": [
      "isaac-and-vehicle-workflows"
    ],
    "cards": [
      [
        "Does a high TOPS value select the best deployment board?",
        "Not alone; supported graph, memory, precision, transfers, power and latency determine suitability."
      ],
      [
        "Headless means no GPU work?",
        "No. Offscreen camera rendering can still require graphics acceleration."
      ],
      [
        "What determines peak memory?",
        "The concurrently live allocations and runtime overhead, not only the model file size."
      ],
      [
        "The hypothetical workload needs 7 GiB including reserve. A GPU exposes only 6 GiB free. Does using unified/managed memory make this a valid performance claim?",
        "No. The budget exceeds free memory. Some runtimes may allow oversubscription/migration, but behavior, support, bandwidth and latency must be measured. Reduce peak live memory, change workload configuration or choose a suitable target; allocation success is not a steady-state performance result."
      ]
    ],
    "quiz": {
      "q": "A 7 GiB peak-live budget faces 6 GiB free memory. Which conclusion is justified?",
      "options": [
        "The stated in-memory budget does not fit",
        "Managed memory guarantees the same latency",
        "The model file alone decides the outcome"
      ],
      "answer": 0,
      "why": "Oversubscription, if supported, has a different performance contract."
    },
    "sources": [
      [
        "NVIDIA tool roles/support",
        "https://developer.nvidia.com/tools-overview"
      ],
      [
        "Isaac Sim requirements",
        "https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html"
      ],
      [
        "CUDA memory and execution model",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/"
      ]
    ],
    "scenarios": [
      {
        "id": "compute-target-capability-matrix-trace",
        "title": "Follow the checked calculation",
        "file": "compute_target_capability_matrix.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<double,4> gib{2,3,1,1};double required=std::accumulate(gib.begin(),gib.end(),0.0);\n for(double free:{6.0,8.0})std::cout<<\"required \"<<required<<\" GiB, free \"<<free<<\", budget fits=\"<<(required<=free)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "required 7 GiB, free 6, budget fits=0\nrequired 7 GiB, free 8, budget fits=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Choose machines by required capabilities: training, rendering, profiling and edge inference can need different hardware/software. GPU memory capacity, operator support, power and driver compatibility matter more than a product-family name alone."
          },
          {
            "label": "Change",
            "detail": "The hypothetical workload needs 7 GiB including reserve. A GPU exposes only 6 GiB free. Does using unified/managed memory make this a valid performance claim?"
          },
          {
            "label": "Reason",
            "detail": "No. The budget exceeds free memory. Some runtimes may allow oversubscription/migration, but behavior, support, bandwidth and latency must be measured. Reduce peak live memory, change workload configuration or choose a suitable target; allocation success is not a steady-state performance result."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Choose machines by required capabilities: training, rendering, profiling and edge inference can need different hardware/software. GPU memory capacity, operator support, power and driver compatibility matter more than a product-family name alone."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "The hypothetical workload needs 7 GiB including reserve. A GPU exposes only 6 GiB free. Does using unified/managed memory make this a valid performance claim?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "No. The budget exceeds free memory. Some runtimes may allow oversubscription/migration, but behavior, support, bandwidth and latency must be measured. Reduce peak live memory, change workload configuration or choose a suitable target; allocation success is not a steady-state performance result."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sil-pil-hil-boundaries",
    "number": "7",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-07",
    "title": "Name what is real in the test loop.",
    "subtitle": "SIL, PIL, HIL, DAQ, signal injection, replay and timing evidence.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-07 sil-pil-hil-boundaries Name what is real in the test loop. SIL, PIL, HIL, DAQ, signal injection, replay and timing evidence.",
    "file": "sil_pil_hil_boundaries.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(int compute:{4,6}){int total=3+compute+2;std::cout<<\"serial loop \"<<total<<\" ms, 10ms deadline met=\"<<(total<=10)<<'\\n';}\n for(double error:{-3.0,.5,4.0})std::cout<<\"command \"<<std::clamp(2*error,-1.0,1.0)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>SIL executes software with simulated inputs/plant; PIL moves code execution onto a processor target; HIL couples real controller hardware to an appropriately real-time simulated plant and interfaces. A replay file alone is not a hardware-in-the-loop bench.</p>",
    "understand": "<h3>Analogy: rehearsal with increasingly real participants</h3><p>A rehearsal may use a script, then the real performer, then the real stage equipment interacting with a stand-in environment. Replacing one participant does not validate every remaining assumption. In engineering, identify precisely which processor, I/O, timing and physical model are real.</p><h3>MIL, SIL, PIL and HIL answer different questions</h3><p>Model-in-the-loop checks a model in simulation. SIL runs compiled software against controlled inputs, often to compare numerical behavior. PIL executes on a target processor or supported processor execution setup and compares target effects. HIL connects the controller hardware through appropriate interfaces to a real-time plant model. Exact terminology varies by tool/workflow; document the setup instead of relying only on the acronym. Real-time means the simulated loop must meet its time obligations, not merely finish eventually.</p><h3>DAQ and injection have electrical contracts</h3><p>A DAQ samples or generates analog/digital signals under specified ranges, bandwidth and timing. Voltage levels, isolation, impedance, channel synchronization and grounding matter. Injecting a software message is not the same as driving an electrical input or a sensor link. A camera replay upstream of decoding tests different code from replaying already-preprocessed tensors. Use supported isolated fixtures for fault injection; do not short arbitrary pins or drive live vehicle actuators as an experiment.</p><h3>Trace timestamps through the loop</h3><p>Record when an input was simulated/acquired, transferred, consumed, and when the output was produced/applied. Quantify fixed delay, jitter, buffering and timestamp uncertainty. A 10 ms model step with 3 ms input delay, 4 ms computation and 2 ms output delay uses a 9 ms simplified budget; 3+6+2=11 ms exceeds it. Real interfaces may overlap, so the serial model is an explicit assumption. Deadline overruns need a declared policy rather than silent time stretching.</p><h3>Select an oracle and fault set</h3><p>Compare reference and implementation outputs with justified tolerances, state resets and identical input meaning. Test boundary values, dropped/stale messages, clock jumps, saturation and recovery. For a closed loop include stability and scenario outcomes; per-sample numeric agreement alone may miss timing faults. Coverage of a test set does not prove completeness of all physical conditions. Preserve seeds, model versions, controller builds and I/O configuration.</p><h3>The portable companion is deliberately bounded</h3><p>It runs a tiny controller model against recorded synthetic inputs and checks saturation and timing arithmetic. It provides a bench description template separating real/simulated components and the location of every clock. It does not implement DAQ electrical I/O, target PIL or a HIL plant solver. Use the template to map a requirement to the layer actually exercised before naming the test result.</p>",
    "deep": "<h3>Analogy: rehearsal with increasingly real participants</h3><p>A rehearsal may use a script, then the real performer, then the real stage equipment interacting with a stand-in environment. Replacing one participant does not validate every remaining assumption. In engineering, identify precisely which processor, I/O, timing and physical model are real.</p><h3>MIL, SIL, PIL and HIL answer different questions</h3><p>Model-in-the-loop checks a model in simulation. SIL runs compiled software against controlled inputs, often to compare numerical behavior. PIL executes on a target processor or supported processor execution setup and compares target effects. HIL connects the controller hardware through appropriate interfaces to a real-time plant model. Exact terminology varies by tool/workflow; document the setup instead of relying only on the acronym. Real-time means the simulated loop must meet its time obligations, not merely finish eventually.</p><h3>DAQ and injection have electrical contracts</h3><p>A DAQ samples or generates analog/digital signals under specified ranges, bandwidth and timing. Voltage levels, isolation, impedance, channel synchronization and grounding matter. Injecting a software message is not the same as driving an electrical input or a sensor link. A camera replay upstream of decoding tests different code from replaying already-preprocessed tensors. Use supported isolated fixtures for fault injection; do not short arbitrary pins or drive live vehicle actuators as an experiment.</p><h3>Trace timestamps through the loop</h3><p>Record when an input was simulated/acquired, transferred, consumed, and when the output was produced/applied. Quantify fixed delay, jitter, buffering and timestamp uncertainty. A 10 ms model step with 3 ms input delay, 4 ms computation and 2 ms output delay uses a 9 ms simplified budget; 3+6+2=11 ms exceeds it. Real interfaces may overlap, so the serial model is an explicit assumption. Deadline overruns need a declared policy rather than silent time stretching.</p><h3>Select an oracle and fault set</h3><p>Compare reference and implementation outputs with justified tolerances, state resets and identical input meaning. Test boundary values, dropped/stale messages, clock jumps, saturation and recovery. For a closed loop include stability and scenario outcomes; per-sample numeric agreement alone may miss timing faults. Coverage of a test set does not prove completeness of all physical conditions. Preserve seeds, model versions, controller builds and I/O configuration.</p><h3>The portable companion is deliberately bounded</h3><p>It runs a tiny controller model against recorded synthetic inputs and checks saturation and timing arithmetic. It provides a bench description template separating real/simulated components and the location of every clock. It does not implement DAQ electrical I/O, target PIL or a HIL plant solver. Use the template to map a requirement to the layer actually exercised before naming the test result.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>A supposed HIL test runs both controller and plant as host processes and sends JSON between them. What can it test, and what should the report call it?</p><details><summary>Worked answer</summary><p>It can test software integration and modeled timing/behavior under its stated host setup. It does not establish hardware I/O or target execution. Describe it as a host/software simulation or SIL-style test with its exact assumptions, not a physical HIL validation.</p></details>",
    "prerequisites": [
      "simulation-truth-and-step"
    ],
    "cards": [
      [
        "What makes a HIL claim meaningful?",
        "An explicit real controller, simulated plant, appropriate interfaces and enforced timing obligations."
      ],
      [
        "Does sensor replay test the whole acquisition path?",
        "Only the path downstream of the replay injection point."
      ],
      [
        "Why record input and output clock origins?",
        "Transport delay, buffering and clock offsets can be confused with algorithm response time."
      ],
      [
        "A supposed HIL test runs both controller and plant as host processes and sends JSON between them. What can it test, and what should the report call it?",
        "It can test software integration and modeled timing/behavior under its stated host setup. It does not establish hardware I/O or target execution. Describe it as a host/software simulation or SIL-style test with its exact assumptions, not a physical HIL validation."
      ]
    ],
    "quiz": {
      "q": "Both controller and plant run as host processes without hardware I/O. Which description is accurate?",
      "options": [
        "Physical HIL automatically",
        "Host/software simulation with the stated scope",
        "A validated production vehicle"
      ],
      "answer": 1,
      "why": "Acronyms must reflect the actual real/simulated boundary."
    },
    "sources": [
      [
        "HIL and in-the-loop distinctions",
        "https://www.mathworks.com/discovery/hardware-in-the-loop-hil.html"
      ],
      [
        "SIL execution role",
        "https://www.mathworks.com/help/ecoder/software-in-the-loop-sil-simulation.html"
      ],
      [
        "PIL target execution",
        "https://www.mathworks.com/help/ecoder/processor-in-the-loop.html"
      ]
    ],
    "scenarios": [
      {
        "id": "sil-pil-hil-boundaries-trace",
        "title": "Follow the checked calculation",
        "file": "sil_pil_hil_boundaries.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(int compute:{4,6}){int total=3+compute+2;std::cout<<\"serial loop \"<<total<<\" ms, 10ms deadline met=\"<<(total<=10)<<'\\n';}\n for(double error:{-3.0,.5,4.0})std::cout<<\"command \"<<std::clamp(2*error,-1.0,1.0)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "serial loop 9 ms, 10ms deadline met=1\nserial loop 11 ms, 10ms deadline met=0\ncommand -1\ncommand 1\ncommand 1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "SIL executes software with simulated inputs/plant; PIL moves code execution onto a processor target; HIL couples real controller hardware to an appropriately real-time simulated plant and interfaces. A replay file alone is not a hardware-in-the-loop bench."
          },
          {
            "label": "Change",
            "detail": "A supposed HIL test runs both controller and plant as host processes and sends JSON between them. What can it test, and what should the report call it?"
          },
          {
            "label": "Reason",
            "detail": "It can test software integration and modeled timing/behavior under its stated host setup. It does not establish hardware I/O or target execution. Describe it as a host/software simulation or SIL-style test with its exact assumptions, not a physical HIL validation."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "SIL executes software with simulated inputs/plant; PIL moves code execution onto a processor target; HIL couples real controller hardware to an appropriately real-time simulated plant and interfaces. A replay file alone is not a hardware-in-the-loop bench."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A supposed HIL test runs both controller and plant as host processes and sends JSON between them. What can it test, and what should the report call it?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "It can test software integration and modeled timing/behavior under its stated host setup. It does not establish hardware I/O or target execution. Describe it as a host/software simulation or SIL-style test with its exact assumptions, not a physical HIL validation."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "robot-bench-observation-contract",
    "number": "8",
    "path": 5,
    "subject": "tools",
    "topic": "DEV-08",
    "title": "Connect frames, control, recording and evaluation.",
    "subtitle": "Robot/vehicle fixtures, actuator boundaries, timestamps and scenario evidence.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "DEV-08 robot-bench-observation-contract Connect frames, control, recording and evaluation. Robot/vehicle fixtures, actuator boundaries, timestamps and scenario evidence.",
    "file": "robot_bench_observation_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int capture=100,ready=140,finished=145,applied=160;\n std::cout<<\"queue \"<<ready-capture<<\" ms, compute \"<<finished-ready<<\" ms, transport \"<<applied-finished<<\" ms\\n\";\n std::cout<<\"capture-to-application \"<<applied-capture<<\" ms\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>A useful robot bench states its geometry, clocks, command ownership, observation points and stop behavior. Simulator success tests a modeled scenario; a stationary fixture and a moving robot exercise different requirements.</p>",
    "understand": "<h3>Analogy: a stage with marked positions and cues</h3><p>Actors need agreed positions and timing cues; a robot needs consistent frames and clocks. A rehearsal can reveal a wrong cue without proving a real venue is safe. The analogy does not capture actuator energy, contact dynamics or independent stop mechanisms.</p><h3>Draw the real data and control paths</h3><p>Identify camera/IMU/wheel inputs, timestamp origin, transforms, estimator/perception, planner/controller, command transport and actuator feedback. Mark where replay can enter and where commands are blocked or applied. A read-only perception bench should not accidentally publish active motion commands. Give each command stream one explicit authority, timeout and stale-command policy. Match actuator units, limits, sign and neutral state to its interface.</p><h3>Frames and calibration are part of the setup</h3><p>Use a documented frame tree and measured sensor mounting. Confirm body/optical axes with a known target before moving anything. Wheel radius, baseline, steering ratio or encoder units can change a control model even when image geometry is correct. Record calibration identity with each run. A visually plausible RViz model can still have reversed yaw or a meter/millimeter error.</p><h3>Account for age, not just processing duration</h3><p>A controller consuming an old observation can be late even if its callback is fast. With capture at 100 ms, inference completion at 145 ms and command application at 160 ms on a common clock, end-to-end age is 60 ms. Device timestamps need a clock-offset model before subtraction. Include queueing, synchronization windows and command transport. On missing or invalid data choose explicit degrade/stop/reject behavior according to the system’s design.</p><h3>Choose scenarios and metrics deliberately</h3><p>Define initial conditions, path/environment, lighting, object placement, speed range and expected outcomes. Perception metrics, localization drift, control error and deadline misses answer different questions. Record raw/derived data, commands, transforms, configuration and fault events. A stationary rig can test sensor geometry and pipeline timing but not tire dynamics; a simulator can explore repeatable disturbances but inherits its model assumptions. Keep these conclusions separate in a report.</p><h3>Progress from isolated to integrated evidence</h3><p>Start with saved input and disabled actuation, then a suitably controlled fixture, then the appropriate supervised physical setup under its established procedures. Independent stop behavior and command timeouts need their own checks; software logs alone do not establish them. This companion uses an original synthetic timestamp ledger and reuses the previous ROS/simulation source. It does not operate a robot, road vehicle or actuator. Change one setup variable at a time and preserve a reproducible baseline.</p>",
    "deep": "<h3>Analogy: a stage with marked positions and cues</h3><p>Actors need agreed positions and timing cues; a robot needs consistent frames and clocks. A rehearsal can reveal a wrong cue without proving a real venue is safe. The analogy does not capture actuator energy, contact dynamics or independent stop mechanisms.</p><h3>Draw the real data and control paths</h3><p>Identify camera/IMU/wheel inputs, timestamp origin, transforms, estimator/perception, planner/controller, command transport and actuator feedback. Mark where replay can enter and where commands are blocked or applied. A read-only perception bench should not accidentally publish active motion commands. Give each command stream one explicit authority, timeout and stale-command policy. Match actuator units, limits, sign and neutral state to its interface.</p><h3>Frames and calibration are part of the setup</h3><p>Use a documented frame tree and measured sensor mounting. Confirm body/optical axes with a known target before moving anything. Wheel radius, baseline, steering ratio or encoder units can change a control model even when image geometry is correct. Record calibration identity with each run. A visually plausible RViz model can still have reversed yaw or a meter/millimeter error.</p><h3>Account for age, not just processing duration</h3><p>A controller consuming an old observation can be late even if its callback is fast. With capture at 100 ms, inference completion at 145 ms and command application at 160 ms on a common clock, end-to-end age is 60 ms. Device timestamps need a clock-offset model before subtraction. Include queueing, synchronization windows and command transport. On missing or invalid data choose explicit degrade/stop/reject behavior according to the system’s design.</p><h3>Choose scenarios and metrics deliberately</h3><p>Define initial conditions, path/environment, lighting, object placement, speed range and expected outcomes. Perception metrics, localization drift, control error and deadline misses answer different questions. Record raw/derived data, commands, transforms, configuration and fault events. A stationary rig can test sensor geometry and pipeline timing but not tire dynamics; a simulator can explore repeatable disturbances but inherits its model assumptions. Keep these conclusions separate in a report.</p><h3>Progress from isolated to integrated evidence</h3><p>Start with saved input and disabled actuation, then a suitably controlled fixture, then the appropriate supervised physical setup under its established procedures. Independent stop behavior and command timeouts need their own checks; software logs alone do not establish them. This companion uses an original synthetic timestamp ledger and reuses the previous ROS/simulation source. It does not operate a robot, road vehicle or actuator. Change one setup variable at a time and preserve a reproducible baseline.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>A callback takes 5 ms, but its image waited 40 ms in a queue and output transport takes 15 ms. Can the system claim 5 ms sensor-to-action latency?</p><details><summary>Worked answer</summary><p>No. Under the stated serial/common-clock model, queue plus callback plus transport totals 60 ms, before any additional exposure/acquisition delay. Report stage duration separately from measurement age and state the timestamp event used.</p></details>",
    "prerequisites": [
      "ros-frames-and-time"
    ],
    "cards": [
      [
        "Why label a replay injection point?",
        "It determines which upstream drivers, clocks and preprocessing stages are bypassed."
      ],
      [
        "Can RViz appearance prove frame correctness?",
        "No. Check known coordinates, units, transform direction and calibration numerically."
      ],
      [
        "What should stale commands do?",
        "Follow an explicit bounded timeout/neutral/degraded-state policy owned by the system design."
      ],
      [
        "A callback takes 5 ms, but its image waited 40 ms in a queue and output transport takes 15 ms. Can the system claim 5 ms sensor-to-action latency?",
        "No. Under the stated serial/common-clock model, queue plus callback plus transport totals 60 ms, before any additional exposure/acquisition delay. Report stage duration separately from measurement age and state the timestamp event used."
      ]
    ],
    "quiz": {
      "q": "A 5 ms callback processes an image queued for 40 ms, then transport takes 15 ms. What is the modeled end-to-end age?",
      "options": [
        "5 ms",
        "20 ms",
        "60 ms"
      ],
      "answer": 2,
      "why": "The age includes all stated serial stages, not only callback execution."
    },
    "sources": [
      [
        "ROS frame conventions",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0103.rst"
      ],
      [
        "Mobile frame responsibilities",
        "https://raw.githubusercontent.com/ros-infrastructure/rep/master/rep-0105.rst"
      ],
      [
        "CARLA timing and synchronization",
        "https://carla.readthedocs.io/en/0.9.15/adv_synchrony_timestep/"
      ]
    ],
    "scenarios": [
      {
        "id": "robot-bench-observation-contract-trace",
        "title": "Follow the checked calculation",
        "file": "robot_bench_observation_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int capture=100,ready=140,finished=145,applied=160;\n std::cout<<\"queue \"<<ready-capture<<\" ms, compute \"<<finished-ready<<\" ms, transport \"<<applied-finished<<\" ms\\n\";\n std::cout<<\"capture-to-application \"<<applied-capture<<\" ms\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "queue 40 ms, compute 5 ms, transport 15 ms\ncapture-to-application 60 ms\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A useful robot bench states its geometry, clocks, command ownership, observation points and stop behavior. Simulator success tests a modeled scenario; a stationary fixture and a moving robot exercise different requirements."
          },
          {
            "label": "Change",
            "detail": "A callback takes 5 ms, but its image waited 40 ms in a queue and output transport takes 15 ms. Can the system claim 5 ms sensor-to-action latency?"
          },
          {
            "label": "Reason",
            "detail": "No. Under the stated serial/common-clock model, queue plus callback plus transport totals 60 ms, before any additional exposure/acquisition delay. Report stage duration separately from measurement age and state the timestamp event used."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A useful robot bench states its geometry, clocks, command ownership, observation points and stop behavior. Simulator success tests a modeled scenario; a stationary fixture and a moving robot exercise different requirements."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A callback takes 5 ms, but its image waited 40 ms in a queue and output transport takes 15 ms. Can the system claim 5 ms sensor-to-action latency?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "No. Under the stated serial/common-clock model, queue plus callback plus transport totals 60 ms, before any additional exposure/acquisition delay. Report stage duration separately from measurement age and state the timestamp event used."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "build-targets-and-artifacts",
    "number": "9",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-01",
    "title": "Treat the build as a dependency graph.",
    "subtitle": "GCC/Clang, CMake, Ninja/Make, sysroots, pkg-config, Git and CI.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-01 build-targets-and-artifacts Treat the build as a dependency graph. GCC/Clang, CMake, Ninja/Make, sysroots, pkg-config, Git and CI.",
    "file": "build_targets_and_artifacts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<bool,4> dirty{true,false,false,false};\n // Edges A->B and A->C; D is independent.\n if(dirty[0]){dirty[1]=true;dirty[2]=true;}\n for(std::size_t i=0;i<dirty.size();++i)std::cout<<char('A'+i)<<\" rebuild=\"<<dirty[i]<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>The compiler produces object code; the linker resolves symbols; CMake configures a build graph; Ninja or Make executes it. Model dependencies as targets, isolate host/target configurations and preserve the source/toolchain identity of every artifact.</p>",
    "understand": "<h3>Analogy: recipe planner and kitchen workers</h3><p>CMake plans the recipe dependencies; Ninja/Make schedule the work; compilers and linkers perform specialized tasks. The planner is not a compiler. Unlike a kitchen analogy, ABI, transitive usage requirements and generated files need exact declarations or incremental builds become wrong.</p><h3>Diagnose the failing phase</h3><p>Preprocessing resolves includes/macros, compilation checks language and generates code, assembly produces objects, and linking resolves references into an executable/library. A missing header is not fixed by adding a runtime library path. An undefined reference may mean a missing object/library, signature mismatch, link order or incompatible symbol visibility. A load-time missing shared library is later again. Keep the full command and first meaningful diagnostic rather than only the final build-failed line.</p><h3>Use target-level CMake</h3><p>The companion defines a static fieldwork_metrics library, a CLI and a regression executable. target_include_directories publishes required include paths, target_compile_features specifies C++17 and target_link_libraries expresses usage. PUBLIC affects the target and its consumers, PRIVATE only its own build, and INTERFACE only consumers. Keep generated output in a separate build directory. Changing compiler/toolchain calls for a fresh configure tree; editing CMakeLists should not require deleting all caches on every change.</p><h3>Generate, build, test, install and package</h3><p>Use cmake -S source -B build -G Ninja, cmake --build, ctest --test-dir and cmake --install with a disposable prefix. CPack packages installed content; it does not prove the target can run it. The native companion actually configures/builds/tests/installs/packages the small project when CMake/Ninja are available. The installed CMake package is consumed by a second project, checking exported target dependencies. A Make generator is an alternative scheduler, not a different C++ language. Record Debug/Release flags and multi-config behavior explicitly.</p><h3>Cross-toolchains and pkg-config need target isolation</h3><p>A CMake toolchain file selects compiler, target system and sysroot early. Find host executables for build-time generators, while finding target headers/libraries/packages in the correct roots. pkg-config supplies metadata such as include/link flags; configure its target search paths/sysroot so host .pc files cannot silently leak into a cross-build. The supplied cross-toolchain template fails until real target paths are provided. No AArch64 SDK or target execution is claimed by the host build.</p><h3>Git and CI preserve the experiment</h3><p>Use small commits with a clean diff, record revision and dirty state, and keep generated binaries/caches out of source control. A lockfile or pinned tool/image identity helps reproducibility but is not a guarantee by itself. CI should configure a fresh tree, build, run meaningful tests and retain logs/artifact hashes; secrets stay in the CI secret mechanism. Never make a green result by ignoring test exits. The portable in-page model shows which targets rebuild after a source change; the native project demonstrates the real toolchain.</p>",
    "deep": "<h3>Analogy: recipe planner and kitchen workers</h3><p>CMake plans the recipe dependencies; Ninja/Make schedule the work; compilers and linkers perform specialized tasks. The planner is not a compiler. Unlike a kitchen analogy, ABI, transitive usage requirements and generated files need exact declarations or incremental builds become wrong.</p><h3>Diagnose the failing phase</h3><p>Preprocessing resolves includes/macros, compilation checks language and generates code, assembly produces objects, and linking resolves references into an executable/library. A missing header is not fixed by adding a runtime library path. An undefined reference may mean a missing object/library, signature mismatch, link order or incompatible symbol visibility. A load-time missing shared library is later again. Keep the full command and first meaningful diagnostic rather than only the final build-failed line.</p><h3>Use target-level CMake</h3><p>The companion defines a static fieldwork_metrics library, a CLI and a regression executable. target_include_directories publishes required include paths, target_compile_features specifies C++17 and target_link_libraries expresses usage. PUBLIC affects the target and its consumers, PRIVATE only its own build, and INTERFACE only consumers. Keep generated output in a separate build directory. Changing compiler/toolchain calls for a fresh configure tree; editing CMakeLists should not require deleting all caches on every change.</p><h3>Generate, build, test, install and package</h3><p>Use cmake -S source -B build -G Ninja, cmake --build, ctest --test-dir and cmake --install with a disposable prefix. CPack packages installed content; it does not prove the target can run it. The native companion actually configures/builds/tests/installs/packages the small project when CMake/Ninja are available. The installed CMake package is consumed by a second project, checking exported target dependencies. A Make generator is an alternative scheduler, not a different C++ language. Record Debug/Release flags and multi-config behavior explicitly.</p><h3>Cross-toolchains and pkg-config need target isolation</h3><p>A CMake toolchain file selects compiler, target system and sysroot early. Find host executables for build-time generators, while finding target headers/libraries/packages in the correct roots. pkg-config supplies metadata such as include/link flags; configure its target search paths/sysroot so host .pc files cannot silently leak into a cross-build. The supplied cross-toolchain template fails until real target paths are provided. No AArch64 SDK or target execution is claimed by the host build.</p><h3>Git and CI preserve the experiment</h3><p>Use small commits with a clean diff, record revision and dirty state, and keep generated binaries/caches out of source control. A lockfile or pinned tool/image identity helps reproducibility but is not a guarantee by itself. CI should configure a fresh tree, build, run meaningful tests and retain logs/artifact hashes; secrets stay in the CI secret mechanism. Never make a green result by ignoring test exits. The portable in-page model shows which targets rebuild after a source change; the native project demonstrates the real toolchain.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>Library A is used by application B and test C; independent utility D uses none of them. If A changes, what must be considered stale? Why is a successful host CTest run not a target-board result?</p><details><summary>Worked answer</summary><p>A, B and C are affected; D is not under this graph. Rebuilding dependent targets makes the graph consistent. Host CTest executes host artifacts in that environment; target ABI, runtime libraries, devices and timing remain separate checks.</p></details>",
    "prerequisites": [
      "reproducible-image-contracts"
    ],
    "cards": [
      [
        "CMake versus Ninja?",
        "CMake generates/configures the build graph; Ninja executes the generated build steps."
      ],
      [
        "PUBLIC versus PRIVATE dependency?",
        "PUBLIC propagates needed usage to consumers; PRIVATE does not expose that usage as a public requirement."
      ],
      [
        "Does packaging validate target compatibility?",
        "No. A packaged artifact still needs its target runtime and dependency checks."
      ],
      [
        "Library A is used by application B and test C; independent utility D uses none of them. If A changes, what must be considered stale? Why is a successful host CTest run not a target-board result?",
        "A, B and C are affected; D is not under this graph. Rebuilding dependent targets makes the graph consistent. Host CTest executes host artifacts in that environment; target ABI, runtime libraries, devices and timing remain separate checks."
      ]
    ],
    "quiz": {
      "q": "CMake configuration succeeds, then linking reports an undefined reference. Where should you look first?",
      "options": [
        "Missing/mismatched definitions and link dependencies",
        "Only runtime PATH",
        "Only the editor theme"
      ],
      "answer": 0,
      "why": "A link diagnostic concerns symbol resolution and the link inputs/ABI, not successful configuration alone."
    },
    "sources": [
      [
        "Target buildsystem concepts",
        "https://cmake.org/cmake/help/v3.31/manual/cmake-buildsystem.7.html"
      ],
      [
        "Cross-toolchains",
        "https://cmake.org/cmake/help/v3.31/manual/cmake-toolchains.7.html"
      ],
      [
        "CTest execution",
        "https://cmake.org/cmake/help/v3.31/manual/ctest.1.html"
      ],
      [
        "pkg-config guide",
        "https://people.freedesktop.org/~dbn/pkg-config-guide.html"
      ],
      [
        "Git documentation",
        "https://git-scm.com/docs"
      ]
    ],
    "scenarios": [
      {
        "id": "build-targets-and-artifacts-trace",
        "title": "Follow the checked calculation",
        "file": "build_targets_and_artifacts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<bool,4> dirty{true,false,false,false};\n // Edges A->B and A->C; D is independent.\n if(dirty[0]){dirty[1]=true;dirty[2]=true;}\n for(std::size_t i=0;i<dirty.size();++i)std::cout<<char('A'+i)<<\" rebuild=\"<<dirty[i]<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "A rebuild=1\nB rebuild=1\nC rebuild=1\nD rebuild=0\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "The compiler produces object code; the linker resolves symbols; CMake configures a build graph; Ninja or Make executes it. Model dependencies as targets, isolate host/target configurations and preserve the source/toolchain identity of every artifact."
          },
          {
            "label": "Change",
            "detail": "Library A is used by application B and test C; independent utility D uses none of them. If A changes, what must be considered stale? Why is a successful host CTest run not a target-board result?"
          },
          {
            "label": "Reason",
            "detail": "A, B and C are affected; D is not under this graph. Rebuilding dependent targets makes the graph consistent. Host CTest executes host artifacts in that environment; target ABI, runtime libraries, devices and timing remain separate checks."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "The compiler produces object code; the linker resolves symbols; CMake configures a build graph; Ninja or Make executes it. Model dependencies as targets, isolate host/target configurations and preserve the source/toolchain identity of every artifact."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Library A is used by application B and test C; independent utility D uses none of them. If A changes, what must be considered stale? Why is a successful host CTest run not a target-board result?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "A, B and C are affected; D is not under this graph. Rebuilding dependent targets makes the graph consistent. Host CTest executes host artifacts in that environment; target ABI, runtime libraries, devices and timing remain separate checks."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "debug-with-evidence",
    "number": "10",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-02",
    "title": "Turn a crash into a small, checked fix.",
    "subtitle": "GDB/LLDB, ELF symbols, core files, sanitizers, static checks and Valgrind.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-02 debug-with-evidence Turn a crash into a small, checked fix. GDB/LLDB, ELF symbols, core files, sanitizers, static checks and Valgrind.",
    "file": "debug_with_evidence.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<int> checked(const std::vector<int>& v,int index){if(index<0||static_cast<std::size_t>(index)>=v.size())return {};return v[static_cast<std::size_t>(index)];}\nint main(){std::vector<int> v{10,20,30,40};for(int i:{-1,0,3,4}){auto x=checked(v,i);std::cout<<\"index \"<<i<<\": \"<<(x?std::to_string(*x):\"reject\")<<'\\n';}}\n",
    "quick": "<h3>Recall in one minute</h3><p>Keep the failing input and exact binary/symbols. Identify the phase and error class, get a minimal reproducer, use a suitable diagnostic, fix the violated contract and add a regression. A clean tool run only covers what that tool and workload observed.</p>",
    "understand": "<h3>Analogy: accident reconstruction</h3><p>A crash location is where failure became visible, not necessarily where the damage began. Stack frames and memory diagnostics are witnesses with limited viewpoints. Compiler optimization, overwritten memory and missing symbols can make those witnesses incomplete.</p><h3>Start with reproducible inputs and symbols</h3><p>Record command, working directory, environment, input hash, build ID/revision and exit/signal. Build a diagnostic version with debug information and suitable optimization; -g does not mean no optimization. -Og or a carefully chosen -O1 can preserve useful debugging while still exposing behavior. Keep matching unstripped symbols for released binaries. Do not symbolicate an address against a merely similar build; PIE/ASLR and shared objects require the correct mapping/base context.</p><h3>Use debugger and core workflows deliberately</h3><p>In GDB, run, bt, frame, info locals, print and thread apply all bt answer different questions; LLDB provides corresponding process/thread/frame inspection. A core file is a process-memory snapshot, not a replay of prior history, and may contain sensitive data. Core limits, kernel/core-pattern handling, systemd-coredump and permissions determine availability. Breakpoints/watchpoints perturb execution and can hide races. The companion provides source and commands, but only marks debugger/core execution when actually observed.</p><h3>Inspect the executable independently</h3><p>readelf shows ELF headers, sections, dynamic dependencies and symbol tables; nm lists symbols; objdump disassembles; addr2line maps suitable addresses to source with matching debug information. Stripping can remove information needed for diagnosis. Exported ABI and mangled C++ symbols may explain link/load failures. The native exercise compiles a small symbol-bearing program and resolves its function address to the actual source line; it does not fabricate a debugger backtrace.</p><h3>Combine dynamic and static diagnostics</h3><p>AddressSanitizer finds many out-of-bounds/use-after-free errors in instrumented executions; UndefinedBehaviorSanitizer covers selected undefined operations; ThreadSanitizer targets data races on supported platforms with its own overhead/limitations. They are not interchangeable and some combinations are unsupported. cppcheck/clang-tidy examine source using appropriate configuration/compile commands; false positives and missed paths remain possible. Valgrind Memcheck runs supported binaries under instrumentation and has platform/ISA limits. GCC -fanalyzer is another available static option, not a substitute name for clang-tidy.</p><h3>Fix the boundary, then preserve the failure</h3><p>The host companion contains an intentionally out-of-range access for an isolated sanitizer subprocess, and a fixed checked accessor tested at negative, last-valid and one-past-end indices. Reports retain actual compiler/tool output and return codes. An aborting sanitizer diagnostic is expected evidence for the defective specimen, not a product regression pass. Leak/race detection, GDB/LLDB, cppcheck and Valgrind remain separately labeled if unavailable. Never change a test to accept memory corruption as normal output.</p>",
    "deep": "<h3>Analogy: accident reconstruction</h3><p>A crash location is where failure became visible, not necessarily where the damage began. Stack frames and memory diagnostics are witnesses with limited viewpoints. Compiler optimization, overwritten memory and missing symbols can make those witnesses incomplete.</p><h3>Start with reproducible inputs and symbols</h3><p>Record command, working directory, environment, input hash, build ID/revision and exit/signal. Build a diagnostic version with debug information and suitable optimization; -g does not mean no optimization. -Og or a carefully chosen -O1 can preserve useful debugging while still exposing behavior. Keep matching unstripped symbols for released binaries. Do not symbolicate an address against a merely similar build; PIE/ASLR and shared objects require the correct mapping/base context.</p><h3>Use debugger and core workflows deliberately</h3><p>In GDB, run, bt, frame, info locals, print and thread apply all bt answer different questions; LLDB provides corresponding process/thread/frame inspection. A core file is a process-memory snapshot, not a replay of prior history, and may contain sensitive data. Core limits, kernel/core-pattern handling, systemd-coredump and permissions determine availability. Breakpoints/watchpoints perturb execution and can hide races. The companion provides source and commands, but only marks debugger/core execution when actually observed.</p><h3>Inspect the executable independently</h3><p>readelf shows ELF headers, sections, dynamic dependencies and symbol tables; nm lists symbols; objdump disassembles; addr2line maps suitable addresses to source with matching debug information. Stripping can remove information needed for diagnosis. Exported ABI and mangled C++ symbols may explain link/load failures. The native exercise compiles a small symbol-bearing program and resolves its function address to the actual source line; it does not fabricate a debugger backtrace.</p><h3>Combine dynamic and static diagnostics</h3><p>AddressSanitizer finds many out-of-bounds/use-after-free errors in instrumented executions; UndefinedBehaviorSanitizer covers selected undefined operations; ThreadSanitizer targets data races on supported platforms with its own overhead/limitations. They are not interchangeable and some combinations are unsupported. cppcheck/clang-tidy examine source using appropriate configuration/compile commands; false positives and missed paths remain possible. Valgrind Memcheck runs supported binaries under instrumentation and has platform/ISA limits. GCC -fanalyzer is another available static option, not a substitute name for clang-tidy.</p><h3>Fix the boundary, then preserve the failure</h3><p>The host companion contains an intentionally out-of-range access for an isolated sanitizer subprocess, and a fixed checked accessor tested at negative, last-valid and one-past-end indices. Reports retain actual compiler/tool output and return codes. An aborting sanitizer diagnostic is expected evidence for the defective specimen, not a product regression pass. Leak/race detection, GDB/LLDB, cppcheck and Valgrind remain separately labeled if unavailable. Never change a test to accept memory corruption as normal output.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>A buffer has four elements. An input index equals four. Where should the fixed function reject it, and why is testing only index zero inadequate?</p><details><summary>Worked answer</summary><p>Reject before dereference using a complete range condition: index must be nonnegative and strictly below size. Zero exercises an ordinary interior case, not the upper boundary or negative-to-unsigned conversion. Preserve both rejected and valid boundary cases.</p></details>",
    "prerequisites": [
      "driver-lifetime-and-uapi"
    ],
    "cards": [
      [
        "Is the top stack frame always the root cause?",
        "No. Earlier corruption or ownership mistakes may only become visible there."
      ],
      [
        "Why keep the exact binary and symbols?",
        "Address-to-source mapping depends on the actual build and load context."
      ],
      [
        "Does a clean sanitizer run prove memory safety?",
        "No. It covers instrumented behavior exercised under the tool’s supported checks."
      ],
      [
        "A buffer has four elements. An input index equals four. Where should the fixed function reject it, and why is testing only index zero inadequate?",
        "Reject before dereference using a complete range condition: index must be nonnegative and strictly below size. Zero exercises an ordinary interior case, not the upper boundary or negative-to-unsigned conversion. Preserve both rejected and valid boundary cases."
      ]
    ],
    "quiz": {
      "q": "A four-element array receives index 4. What is the correct contract?",
      "options": [
        "Allow it because allocation may be larger",
        "Reject before dereference",
        "Read it and let a later assertion decide"
      ],
      "answer": 1,
      "why": "Valid indices are 0 through size−1; an out-of-range read cannot be repaired afterward."
    },
    "sources": [
      [
        "GDB backtrace semantics",
        "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Backtrace.html"
      ],
      [
        "GCC instrumentation checks",
        "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html"
      ],
      [
        "LLVM AddressSanitizer",
        "https://clang.llvm.org/docs/AddressSanitizer.html"
      ],
      [
        "Valgrind Memcheck manual",
        "https://valgrind.org/docs/manual/mc-manual.html"
      ],
      [
        "Clang-tidy configuration",
        "https://clang.llvm.org/extra/clang-tidy/"
      ]
    ],
    "scenarios": [
      {
        "id": "debug-with-evidence-trace",
        "title": "Follow the checked calculation",
        "file": "debug_with_evidence.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nstd::optional<int> checked(const std::vector<int>& v,int index){if(index<0||static_cast<std::size_t>(index)>=v.size())return {};return v[static_cast<std::size_t>(index)];}\nint main(){std::vector<int> v{10,20,30,40};for(int i:{-1,0,3,4}){auto x=checked(v,i);std::cout<<\"index \"<<i<<\": \"<<(x?std::to_string(*x):\"reject\")<<'\\n';}}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "index -1: reject\nindex 0: 10\nindex 3: 40\nindex 4: reject\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Keep the failing input and exact binary/symbols. Identify the phase and error class, get a minimal reproducer, use a suitable diagnostic, fix the violated contract and add a regression. A clean tool run only covers what that tool and workload observed."
          },
          {
            "label": "Change",
            "detail": "A buffer has four elements. An input index equals four. Where should the fixed function reject it, and why is testing only index zero inadequate?"
          },
          {
            "label": "Reason",
            "detail": "Reject before dereference using a complete range condition: index must be nonnegative and strictly below size. Zero exercises an ordinary interior case, not the upper boundary or negative-to-unsigned conversion. Preserve both rejected and valid boundary cases."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Keep the failing input and exact binary/symbols. Identify the phase and error class, get a minimal reproducer, use a suitable diagnostic, fix the violated contract and add a regression. A clean tool run only covers what that tool and workload observed."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A buffer has four elements. An input index equals four. Where should the fixed function reject it, and why is testing only index zero inadequate?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Reject before dereference using a complete range condition: index must be nonnegative and strictly below size. Zero exercises an ordinary interior case, not the upper boundary or negative-to-unsigned conversion. Preserve both rejected and valid boundary cases."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "profile-the-bottleneck",
    "number": "11",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-03",
    "title": "Measure the missing time before optimizing.",
    "subtitle": "perf, ftrace, LTTng, eBPF, scheduler/I/O/memory tools and flame graphs.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-03 profile-the-bottleneck Measure the missing time before optimizing. perf, ftrace, LTTng, eBPF, scheduler/I/O/memory tools and flame graphs.",
    "file": "profile_the_bottleneck.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double fraction=.6,speedup=3;std::cout<<std::fixed<<std::setprecision(4)<<\"ideal overall speedup \"<<1/(1-fraction+fraction/speedup)<<'\\n';\n std::array<int,3> samples{60,25,15};for(int n:samples)std::cout<<\"sample share \"<<n<<\" percent (not wall-time proof)\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Separate elapsed time, on-CPU time, waiting, queue age and asynchronous device work. Sampling estimates where activity occurs; tracing records selected events. Choose a hypothesis and scope before collecting data, then compare equivalent workloads.</p>",
    "understand": "<h3>Analogy: where the journey went</h3><p>A trip can be slow because of driving, traffic lights or waiting for a passenger. Sampling the driver’s actions while moving misses time parked. Similarly, CPU samples do not explain all wall-clock latency, and a busy CPU need not be the pipeline bottleneck.</p><h3>Define the metric and experiment</h3><p>Use a monotonic clock for intervals, document input/workload, warm-up, repetitions, CPU affinity policy if used, power mode and compiler flags. Report distributions or at least repeated observations, not one best run. Include output correctness so an optimization cannot win by skipping work. Measure with and without instrumentation when overhead may matter. The companion compares a naive window sum with a sliding-sum implementation on identical input and verifies equal results before reporting observed durations.</p><h3>Read perf counters and samples correctly</h3><p>perf stat counts selected events under hardware/kernel permissions; multiplexed counters and unavailable events need interpretation. perf record/report sample activity with chosen events and call-stack collection. Sampling frequency, unwinding, inlining, symbols and lost samples affect attribution. A function with many samples is a candidate for investigation, not automatic proof of wasted work. User CPU, system CPU, run-queue pressure and I/O wait describe different aspects of a workload.</p><h3>Trace scheduling and event ordering</h3><p>ftrace/tracepoints can reveal wakeup, scheduling and kernel events. LTTng supports structured kernel/userspace tracing when installed and configured. eBPF programs run under verifier and privilege/runtime constraints to observe selected paths; they are not arbitrary unrestricted code. Correlate wakeup-to-run delay, lock waits and I/O completion using compatible clocks. Event buffers can overflow; missing events invalidate naive duration pairing. Keep permissions and environment changes explicit instead of silently claiming a trace was captured.</p><h3>Use I/O and memory observations for their layer</h3><p>pidstat/vmstat/iostat and process/status tools can guide questions about CPU, context switches, paging and devices when available. RSS is resident memory, not a direct count of live C++ objects; page cache and mapped files complicate interpretation. An asynchronous GPU launch can consume little CPU while the device is busy. Use target/GPU traces for those parts. A blocked syscall’s elapsed time is not equal to CPU consumption.</p><h3>A flame graph is an aggregation, not a timeline</h3><p>Width usually represents sample/event weight; vertical depth is call-stack ancestry. Left-to-right position does not normally mean chronological order. On-CPU and off-CPU graphs answer different questions and must be labeled. Preserve raw profiles, symbol identity and generation commands. The host exercise records actual timings and Python cProfile attribution, while perf/ftrace/LTTng/eBPF instructions remain optional where those tools or permissions are absent. A deterministic bar diagram below teaches weights; it is not a fabricated perf capture.</p>",
    "deep": "<h3>Analogy: where the journey went</h3><p>A trip can be slow because of driving, traffic lights or waiting for a passenger. Sampling the driver’s actions while moving misses time parked. Similarly, CPU samples do not explain all wall-clock latency, and a busy CPU need not be the pipeline bottleneck.</p><h3>Define the metric and experiment</h3><p>Use a monotonic clock for intervals, document input/workload, warm-up, repetitions, CPU affinity policy if used, power mode and compiler flags. Report distributions or at least repeated observations, not one best run. Include output correctness so an optimization cannot win by skipping work. Measure with and without instrumentation when overhead may matter. The companion compares a naive window sum with a sliding-sum implementation on identical input and verifies equal results before reporting observed durations.</p><h3>Read perf counters and samples correctly</h3><p>perf stat counts selected events under hardware/kernel permissions; multiplexed counters and unavailable events need interpretation. perf record/report sample activity with chosen events and call-stack collection. Sampling frequency, unwinding, inlining, symbols and lost samples affect attribution. A function with many samples is a candidate for investigation, not automatic proof of wasted work. User CPU, system CPU, run-queue pressure and I/O wait describe different aspects of a workload.</p><h3>Trace scheduling and event ordering</h3><p>ftrace/tracepoints can reveal wakeup, scheduling and kernel events. LTTng supports structured kernel/userspace tracing when installed and configured. eBPF programs run under verifier and privilege/runtime constraints to observe selected paths; they are not arbitrary unrestricted code. Correlate wakeup-to-run delay, lock waits and I/O completion using compatible clocks. Event buffers can overflow; missing events invalidate naive duration pairing. Keep permissions and environment changes explicit instead of silently claiming a trace was captured.</p><h3>Use I/O and memory observations for their layer</h3><p>pidstat/vmstat/iostat and process/status tools can guide questions about CPU, context switches, paging and devices when available. RSS is resident memory, not a direct count of live C++ objects; page cache and mapped files complicate interpretation. An asynchronous GPU launch can consume little CPU while the device is busy. Use target/GPU traces for those parts. A blocked syscall’s elapsed time is not equal to CPU consumption.</p><h3>A flame graph is an aggregation, not a timeline</h3><p>Width usually represents sample/event weight; vertical depth is call-stack ancestry. Left-to-right position does not normally mean chronological order. On-CPU and off-CPU graphs answer different questions and must be labeled. Preserve raw profiles, symbol identity and generation commands. The host exercise records actual timings and Python cProfile attribution, while perf/ftrace/LTTng/eBPF instructions remain optional where those tools or permissions are absent. A deterministic bar diagram below teaches weights; it is not a fabricated perf capture.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>A function accounts for 60% of total elapsed work and becomes 3× faster, with all else unchanged. What is the ideal overall speedup, and what would invalidate that estimate?</p><details><summary>Worked answer</summary><p>Amdahl’s law gives 1/(0.4+0.6/3)=1.6667×. The estimate assumes the fraction describes the relevant serial total, equal work and no new overhead. CPU sample share alone may not equal elapsed-time fraction, especially with blocking, overlap or GPU execution.</p></details>",
    "prerequisites": [
      "linux-evidence-and-diagnostics"
    ],
    "cards": [
      [
        "CPU time versus wall time?",
        "CPU time counts execution; wall time also includes waiting and other delays within the measured interval."
      ],
      [
        "What does flame width mean?",
        "The chosen aggregated weight, usually samples; it is not normally chronological time position."
      ],
      [
        "Why verify outputs before reporting speedup?",
        "A faster program that changes or skips required work is not an equivalent optimization."
      ],
      [
        "A function accounts for 60% of total elapsed work and becomes 3× faster, with all else unchanged. What is the ideal overall speedup, and what would invalidate that estimate?",
        "Amdahl’s law gives 1/(0.4+0.6/3)=1.6667×. The estimate assumes the fraction describes the relevant serial total, equal work and no new overhead. CPU sample share alone may not equal elapsed-time fraction, especially with blocking, overlap or GPU execution."
      ]
    ],
    "quiz": {
      "q": "A CPU flame graph is wide under a function. What can you conclude directly?",
      "options": [
        "That function caused all wall-clock delay",
        "The left edge occurred first in time",
        "It has a large share of the recorded sample/event weight"
      ],
      "answer": 2,
      "why": "Interpret the profile’s event and scope before inferring elapsed-time bottlenecks."
    },
    "sources": [
      [
        "Linux ftrace/tracepoints",
        "https://docs.kernel.org/trace/ftrace.html"
      ],
      [
        "perf command documentation",
        "https://man7.org/linux/man-pages/man1/perf.1.html"
      ],
      [
        "LTTng documentation",
        "https://lttng.org/docs/"
      ],
      [
        "Kernel BPF documentation",
        "https://docs.kernel.org/bpf/"
      ],
      [
        "Python profiler semantics",
        "https://docs.python.org/3/library/profile.html"
      ]
    ],
    "scenarios": [
      {
        "id": "profile-the-bottleneck-trace",
        "title": "Follow the checked calculation",
        "file": "profile_the_bottleneck.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double fraction=.6,speedup=3;std::cout<<std::fixed<<std::setprecision(4)<<\"ideal overall speedup \"<<1/(1-fraction+fraction/speedup)<<'\\n';\n std::array<int,3> samples{60,25,15};for(int n:samples)std::cout<<\"sample share \"<<n<<\" percent (not wall-time proof)\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "ideal overall speedup 1.6667\nsample share 60 percent (not wall-time proof)\nsample share 25 percent (not wall-time proof)\nsample share 15 percent (not wall-time proof)\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Separate elapsed time, on-CPU time, waiting, queue age and asynchronous device work. Sampling estimates where activity occurs; tracing records selected events. Choose a hypothesis and scope before collecting data, then compare equivalent workloads."
          },
          {
            "label": "Change",
            "detail": "A function accounts for 60% of total elapsed work and becomes 3× faster, with all else unchanged. What is the ideal overall speedup, and what would invalidate that estimate?"
          },
          {
            "label": "Reason",
            "detail": "Amdahl’s law gives 1/(0.4+0.6/3)=1.6667×. The estimate assumes the fraction describes the relevant serial total, equal work and no new overhead. CPU sample share alone may not equal elapsed-time fraction, especially with blocking, overlap or GPU execution."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Separate elapsed time, on-CPU time, waiting, queue age and asynchronous device work. Sampling estimates where activity occurs; tracing records selected events. Choose a hypothesis and scope before collecting data, then compare equivalent workloads."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A function accounts for 60% of total elapsed work and becomes 3× faster, with all else unchanged. What is the ideal overall speedup, and what would invalidate that estimate?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Amdahl’s law gives 1/(0.4+0.6/3)=1.6667×. The estimate assumes the fraction describes the relevant serial total, equal work and no new overhead. CPU sample share alone may not equal elapsed-time fraction, especially with blocking, overlap or GPU execution."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gpu-tools-by-question",
    "number": "12",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-04",
    "title": "Use a timeline, kernel profile or frame capture for the right question.",
    "subtitle": "Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer and RenderDoc.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-04 gpu-tools-by-question Use a timeline, kernel profile or frame capture for the right question. Nsight Systems/Compute/Graphics, CUDA-GDB, Compute Sanitizer and RenderDoc.",
    "file": "gpu_tools_by_question.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double copyEnd=0,computeEnd=0;for(int frame=0;frame<3;++frame){copyEnd+=3;double start=std::max(copyEnd,computeEnd);computeEnd=start+7;std::cout<<\"frame \"<<frame<<\" compute [\"<<start<<','<<computeEnd<<\"] ms\\n\";}\n std::cout<<\"serial 30 ms, ideal overlap \"<<computeEnd<<\" ms\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Systems tools show cross-thread/API/device timing; kernel tools inspect one kernel’s execution; graphics captures inspect draw/dispatch resources and state. Correctness tools find supported error classes. None is a universal proof of zero-copy, race freedom or performance.</p>",
    "understand": "<h3>Analogy: airport map, engine test and cockpit recording</h3><p>A systems timeline shows traffic across the airport; a kernel profiler studies an engine; a graphics frame capture shows the state used for a particular flight. The tools share context but answer different questions. GPU scheduling, replay and instrumentation make the real system more subtle.</p><h3>Start with Nsight Systems for pipeline behavior</h3><p>Look for CPU preparation, API launches, transfers, GPU execution and synchronization. Add meaningful ranges such as capture/preprocess/infer/render with NVTX where supported. CPU submission can end before device work begins. A gap may mean missing dependencies, CPU starvation or intentional synchronization; correlate evidence before changing streams. Tool support depends on host/target OS, GPU, driver and release. Utilization telemetry alone cannot reveal a per-frame critical path.</p><h3>Use Nsight Compute for a selected CUDA kernel</h3><p>Inspect memory throughput/access patterns, occupancy limits, instruction behavior and achieved performance under the tool’s supported metrics. High occupancy is not itself a speed objective. Counter collection can replay kernels or alter execution, so compare profiles and production timings appropriately. Coalescing, register pressure, shared-memory layout and arithmetic intensity need the kernel’s actual shape/input. Do not turn a model-derived bandwidth into a measured GPU counter.</p><h3>Separate debugging and correctness tools</h3><p>CUDA-GDB inspects supported device/host execution with debugger constraints. Compute Sanitizer memcheck checks supported invalid/misaligned accesses; racecheck targets shared-memory hazards, initcheck selected uninitialized accesses, and synccheck synchronization misuse. Passing racecheck is not proof that every global-memory or cross-stream race is absent. Instrumentation can change timing. The companion supplies a small optional CUDA bounds specimen and fixed version; it is not compiled or run without a CUDA-capable environment.</p><h3>Graphics needs resources and API-state inspection</h3><p>Nsight Graphics or RenderDoc can inspect supported graphics frames, resources, draw/dispatch events and pipeline state. Check texture formats, dimensions, layouts, descriptors/bindings, viewport/scissor, shader inputs and synchronization. Vulkan validation layers report supported valid-usage violations with VUIDs; synchronization/GPU-assisted checks may need explicit enabling and add overhead. A clean validation log does not certify the rendered result or all device races. OpenGL/GLES/Vulkan capture support varies by tool/platform/API version.</p><h3>Model overlap without claiming it was measured</h3><p>The in-page schedule has copy=3 ms and compute=7 ms. Serial execution of three frames takes 30 ms; with independent copy/compute engines, suitable buffers and dependencies, an ideal two-stage schedule takes 24 ms. Pinned memory, transfer path, stream ordering and resource contention can prevent that overlap in reality. Verify buffer lifetime across completion and record actual timeline exports for a real claim. The source companion labels all GPU commands as optional target steps and preserves their prerequisites.</p>",
    "deep": "<h3>Analogy: airport map, engine test and cockpit recording</h3><p>A systems timeline shows traffic across the airport; a kernel profiler studies an engine; a graphics frame capture shows the state used for a particular flight. The tools share context but answer different questions. GPU scheduling, replay and instrumentation make the real system more subtle.</p><h3>Start with Nsight Systems for pipeline behavior</h3><p>Look for CPU preparation, API launches, transfers, GPU execution and synchronization. Add meaningful ranges such as capture/preprocess/infer/render with NVTX where supported. CPU submission can end before device work begins. A gap may mean missing dependencies, CPU starvation or intentional synchronization; correlate evidence before changing streams. Tool support depends on host/target OS, GPU, driver and release. Utilization telemetry alone cannot reveal a per-frame critical path.</p><h3>Use Nsight Compute for a selected CUDA kernel</h3><p>Inspect memory throughput/access patterns, occupancy limits, instruction behavior and achieved performance under the tool’s supported metrics. High occupancy is not itself a speed objective. Counter collection can replay kernels or alter execution, so compare profiles and production timings appropriately. Coalescing, register pressure, shared-memory layout and arithmetic intensity need the kernel’s actual shape/input. Do not turn a model-derived bandwidth into a measured GPU counter.</p><h3>Separate debugging and correctness tools</h3><p>CUDA-GDB inspects supported device/host execution with debugger constraints. Compute Sanitizer memcheck checks supported invalid/misaligned accesses; racecheck targets shared-memory hazards, initcheck selected uninitialized accesses, and synccheck synchronization misuse. Passing racecheck is not proof that every global-memory or cross-stream race is absent. Instrumentation can change timing. The companion supplies a small optional CUDA bounds specimen and fixed version; it is not compiled or run without a CUDA-capable environment.</p><h3>Graphics needs resources and API-state inspection</h3><p>Nsight Graphics or RenderDoc can inspect supported graphics frames, resources, draw/dispatch events and pipeline state. Check texture formats, dimensions, layouts, descriptors/bindings, viewport/scissor, shader inputs and synchronization. Vulkan validation layers report supported valid-usage violations with VUIDs; synchronization/GPU-assisted checks may need explicit enabling and add overhead. A clean validation log does not certify the rendered result or all device races. OpenGL/GLES/Vulkan capture support varies by tool/platform/API version.</p><h3>Model overlap without claiming it was measured</h3><p>The in-page schedule has copy=3 ms and compute=7 ms. Serial execution of three frames takes 30 ms; with independent copy/compute engines, suitable buffers and dependencies, an ideal two-stage schedule takes 24 ms. Pinned memory, transfer path, stream ordering and resource contention can prevent that overlap in reality. Verify buffer lifetime across completion and record actual timeline exports for a real claim. The source companion labels all GPU commands as optional target steps and preserves their prerequisites.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>Why does a 3 ms copy plus 7 ms kernel give 24 ms for three ideally pipelined frames rather than 21 ms? What must the last buffer wait for?</p><details><summary>Worked answer</summary><p>The first copy must finish before the first compute: startup is 3 ms, followed by three 7 ms compute intervals in this ideal schedule, totaling 24 ms. A buffer must remain valid until its final consumer completes; CPU submission or a profiler range ending is not sufficient.</p></details>",
    "prerequisites": [
      "dma-sharing-and-completion"
    ],
    "cards": [
      [
        "Systems versus Compute?",
        "Whole application timeline/correlation versus detailed selected CUDA kernel metrics."
      ],
      [
        "What does racecheck cover?",
        "Supported shared-memory hazards; it is not a universal detector for all GPU race classes."
      ],
      [
        "Does a graphics capture prove performance?",
        "No. Captures inspect recorded state/events; replay/instrumentation and target conditions affect timing."
      ],
      [
        "Why does a 3 ms copy plus 7 ms kernel give 24 ms for three ideally pipelined frames rather than 21 ms? What must the last buffer wait for?",
        "The first copy must finish before the first compute: startup is 3 ms, followed by three 7 ms compute intervals in this ideal schedule, totaling 24 ms. A buffer must remain valid until its final consumer completes; CPU submission or a profiler range ending is not sufficient."
      ]
    ],
    "quiz": {
      "q": "Which tool is the best initial fit for CPU/GPU overlap and launch gaps?",
      "options": [
        "Nsight Systems on a supported target",
        "Only a shader source formatter",
        "Only a peak-TOPS calculator"
      ],
      "answer": 0,
      "why": "A systems timeline connects CPU activity, API submission and device work."
    },
    "sources": [
      [
        "Nsight tool roles",
        "https://developer.nvidia.com/tools-overview"
      ],
      [
        "Compute Sanitizer checks",
        "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/"
      ],
      [
        "Vulkan validation overview",
        "https://docs.vulkan.org/guide/latest/validation_overview.html"
      ],
      [
        "RenderDoc official project",
        "https://github.com/baldurk/renderdoc"
      ]
    ],
    "scenarios": [
      {
        "id": "gpu-tools-by-question-trace",
        "title": "Follow the checked calculation",
        "file": "gpu_tools_by_question.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double copyEnd=0,computeEnd=0;for(int frame=0;frame<3;++frame){copyEnd+=3;double start=std::max(copyEnd,computeEnd);computeEnd=start+7;std::cout<<\"frame \"<<frame<<\" compute [\"<<start<<','<<computeEnd<<\"] ms\\n\";}\n std::cout<<\"serial 30 ms, ideal overlap \"<<computeEnd<<\" ms\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "frame 0 compute [3,10] ms\nframe 1 compute [10,17] ms\nframe 2 compute [17,24] ms\nserial 30 ms, ideal overlap 24 ms\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Systems tools show cross-thread/API/device timing; kernel tools inspect one kernel’s execution; graphics captures inspect draw/dispatch resources and state. Correctness tools find supported error classes. None is a universal proof of zero-copy, race freedom or performance."
          },
          {
            "label": "Change",
            "detail": "Why does a 3 ms copy plus 7 ms kernel give 24 ms for three ideally pipelined frames rather than 21 ms? What must the last buffer wait for?"
          },
          {
            "label": "Reason",
            "detail": "The first copy must finish before the first compute: startup is 3 ms, followed by three 7 ms compute intervals in this ideal schedule, totaling 24 ms. A buffer must remain valid until its final consumer completes; CPU submission or a profiler range ending is not sufficient."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Systems tools show cross-thread/API/device timing; kernel tools inspect one kernel’s execution; graphics captures inspect draw/dispatch resources and state. Correctness tools find supported error classes. None is a universal proof of zero-copy, race freedom or performance."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Why does a 3 ms copy plus 7 ms kernel give 24 ms for three ideally pipelined frames rather than 21 ms? What must the last buffer wait for?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The first copy must finish before the first compute: startup is 3 ms, followed by three 7 ms compute intervals in this ideal schedule, totaling 24 ms. A buffer must remain valid until its final consumer completes; CPU submission or a profiler range ending is not sufficient."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "camera-video-toolchain",
    "number": "13",
    "path": 5,
    "subject": "tools",
    "topic": "TOOL-05",
    "title": "Inspect video one boundary at a time.",
    "subtitle": "V4L2/media tools, GStreamer debug/tracers, FFmpeg/ffprobe and OpenCV.",
    "time": "30 min",
    "tag": "Tools · Engineering practice",
    "keywords": "TOOL-05 camera-video-toolchain Inspect video one boundary at a time. V4L2/media tools, GStreamer debug/tracers, FFmpeg/ffprobe and OpenCV.",
    "file": "camera_video_toolchain.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int width=3,height=2,channels=3,stride=12;const int row=width*channels,required=(height-1)*stride+row;\n std::cout<<\"active \"<<row*height<<\", allocated \"<<stride*height<<\", required extent \"<<required<<\" bytes\\n\";\n for(int used:{20,21,24,25})std::cout<<\"bytesused \"<<used<<\" valid=\"<<(used>=required&&used<=stride*height)<<'\\n';}\n",
    "quick": "<h3>Recall in one minute</h3><p>Inspect topology, negotiated format, allocation, timestamps, codec/container and image meaning separately. A playable file does not prove the camera was configured correctly; a raw byte buffer has no self-describing format unless its contract accompanies it.</p>",
    "understand": "<h3>Analogy: inspect the parcel and every transfer label</h3><p>A video pipeline moves parcels through several carriers. Correct contents require both intact bytes and correct labels at every transfer. Pixel packing, colorimetry, buffer ownership and timestamp clocks make the technical contract stricter than ordinary shipping labels.</p><h3>Start with the media graph and device capabilities</h3><p>v4l2-ctl lists devices, capabilities, controls and supported modes; media-ctl inspects media entities/pads/links and subdevice relationships. v4l2-compliance checks portions of interface conformance, not optical quality or application correctness. Select the actual device after enumeration. Record returned format, width/height, plane count, bytesperline, sizeimage, colorimetry and frame intervals; drivers can adjust requests. Device names and vendor support vary, and changing controls/streaming is a target operation.</p><h3>Read GStreamer caps and allocation separately</h3><p>gst-inspect-1.0 describes installed elements/properties; gst-launch-1.0 builds bounded experiments. Pad caps negotiate format/type, while allocation and memory features determine buffer handling. A capsfilter does not convert pixels. Explicit conversion/scaling elements perform the actual transformation when supported. A queue creates a thread/buffer boundary with size/leaky policy, not free latency. NVMM or a DMA-BUF label alone does not prove all downstream elements avoid copies.</p><h3>Use focused debugging and tracers</h3><p>GST_DEBUG categories/levels reveal negotiation, state and element failures; bus messages communicate errors, warnings and EOS. Pipeline DOT graphs describe topology when the application/tool emits them under the configured directory. Tracers can expose latency/statistics when built and installed; inspect supported tracer names/options. Excessive logging can alter throughput or fill storage, so narrow the question and preserve actual commands. No GStreamer trace is invented if plugins/runtime are unavailable.</p><h3>Separate packets, frames and containers</h3><p>ffprobe inspects stream/container/frame/packet metadata and returns structured output; FFmpeg decodes, filters, converts and encodes. PTS is presentation timing, DTS decode timing, and codec reordering can separate them. A nominal frame-rate field is not proof of constant frame spacing or no drops. Raw video requires explicit dimensions, pixel format and rate. Preserve time base and timestamp event definitions when comparing streams; changing container does not automatically fix corrupted pixels.</p><h3>Use OpenCV for image meaning and regressions</h3><p>OpenCV makes pixel/geometry checks convenient, but default color conventions, array strides, backend selection and implicit conversions must be understood. The companion generates a small RGB fixture, verifies channel order in OpenCV, uses an available FFmpeg binary for a lossless encode/decode round trip, and checks byte equality. This is real host codec/image execution on synthetic pixels, not camera capture. The portable C++ example validates active bytes in a padded RGB row; physical sensor controls and device compliance remain separate work.</p>",
    "deep": "<h3>Analogy: inspect the parcel and every transfer label</h3><p>A video pipeline moves parcels through several carriers. Correct contents require both intact bytes and correct labels at every transfer. Pixel packing, colorimetry, buffer ownership and timestamp clocks make the technical contract stricter than ordinary shipping labels.</p><h3>Start with the media graph and device capabilities</h3><p>v4l2-ctl lists devices, capabilities, controls and supported modes; media-ctl inspects media entities/pads/links and subdevice relationships. v4l2-compliance checks portions of interface conformance, not optical quality or application correctness. Select the actual device after enumeration. Record returned format, width/height, plane count, bytesperline, sizeimage, colorimetry and frame intervals; drivers can adjust requests. Device names and vendor support vary, and changing controls/streaming is a target operation.</p><h3>Read GStreamer caps and allocation separately</h3><p>gst-inspect-1.0 describes installed elements/properties; gst-launch-1.0 builds bounded experiments. Pad caps negotiate format/type, while allocation and memory features determine buffer handling. A capsfilter does not convert pixels. Explicit conversion/scaling elements perform the actual transformation when supported. A queue creates a thread/buffer boundary with size/leaky policy, not free latency. NVMM or a DMA-BUF label alone does not prove all downstream elements avoid copies.</p><h3>Use focused debugging and tracers</h3><p>GST_DEBUG categories/levels reveal negotiation, state and element failures; bus messages communicate errors, warnings and EOS. Pipeline DOT graphs describe topology when the application/tool emits them under the configured directory. Tracers can expose latency/statistics when built and installed; inspect supported tracer names/options. Excessive logging can alter throughput or fill storage, so narrow the question and preserve actual commands. No GStreamer trace is invented if plugins/runtime are unavailable.</p><h3>Separate packets, frames and containers</h3><p>ffprobe inspects stream/container/frame/packet metadata and returns structured output; FFmpeg decodes, filters, converts and encodes. PTS is presentation timing, DTS decode timing, and codec reordering can separate them. A nominal frame-rate field is not proof of constant frame spacing or no drops. Raw video requires explicit dimensions, pixel format and rate. Preserve time base and timestamp event definitions when comparing streams; changing container does not automatically fix corrupted pixels.</p><h3>Use OpenCV for image meaning and regressions</h3><p>OpenCV makes pixel/geometry checks convenient, but default color conventions, array strides, backend selection and implicit conversions must be understood. The companion generates a small RGB fixture, verifies channel order in OpenCV, uses an available FFmpeg binary for a lossless encode/decode round trip, and checks byte equality. This is real host codec/image execution on synthetic pixels, not camera capture. The portable C++ example validates active bytes in a padded RGB row; physical sensor controls and device compliance remain separate work.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/tools-foundations/README.md\">Open the practical companion</a> for the CMake/Ninja project, native diagnostics, profiling experiment, synthetic signal and camera/video exercises. Bench instruments, GPU tools and target debug paths need their named environment; host outputs do not stand in for those measurements.</p></div><h3>Predict → modify → verify</h3><p>A 3×2 RGB8 image has stride 12 bytes. How many active bytes are there, how much allocation covers two complete rows, and what is the minimum readable extent through the last active pixel?</p><details><summary>Worked answer</summary><p>There are 18 active bytes. Two full padded rows allocate 24 bytes. The second row begins at offset 12 and needs 9 active bytes, so the minimum extent is 21 bytes. This arithmetic applies to this stated packed RGB layout, not arbitrary planar/compressed formats.</p></details>",
    "prerequisites": [
      "v4l2-buffer-lifecycle"
    ],
    "cards": [
      [
        "Can capsfilter convert UYVY to RGB?",
        "No. It constrains negotiation; a compatible conversion element must perform conversion."
      ],
      [
        "Does v4l2-compliance validate image quality?",
        "No. Interface conformance and optical/ISP quality are different checks."
      ],
      [
        "Why supply metadata with raw bytes?",
        "Raw pixels do not reliably encode their own dimensions, packing, stride, colorimetry or timebase."
      ],
      [
        "A 3×2 RGB8 image has stride 12 bytes. How many active bytes are there, how much allocation covers two complete rows, and what is the minimum readable extent through the last active pixel?",
        "There are 18 active bytes. Two full padded rows allocate 24 bytes. The second row begins at offset 12 and needs 9 active bytes, so the minimum extent is 21 bytes. This arithmetic applies to this stated packed RGB layout, not arbitrary planar/compressed formats."
      ]
    ],
    "quiz": {
      "q": "A capsfilter requests RGB after a UYVY-only source. What supplies conversion?",
      "options": [
        "The capsfilter always rewrites pixels",
        "A supported conversion element/path",
        "Renaming the output file"
      ],
      "answer": 1,
      "why": "Caps describe allowed formats; conversion requires an implementation."
    },
    "sources": [
      [
        "V4L2 user API",
        "https://docs.kernel.org/userspace-api/media/v4l/v4l2.html"
      ],
      [
        "GStreamer debugging tools",
        "https://gstreamer.freedesktop.org/documentation/tutorials/basic/debugging-tools.html"
      ],
      [
        "ffprobe structured inspection",
        "https://ffmpeg.org/ffprobe.html"
      ],
      [
        "FFmpeg command documentation",
        "https://ffmpeg.org/ffmpeg.html"
      ],
      [
        "OpenCV image operations",
        "https://docs.opencv.org/4.x/d3/df2/tutorial_py_basic_ops.html"
      ]
    ],
    "scenarios": [
      {
        "id": "camera-video-toolchain-trace",
        "title": "Follow the checked calculation",
        "file": "camera_video_toolchain.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int width=3,height=2,channels=3,stride=12;const int row=width*channels,required=(height-1)*stride+row;\n std::cout<<\"active \"<<row*height<<\", allocated \"<<stride*height<<\", required extent \"<<required<<\" bytes\\n\";\n for(int used:{20,21,24,25})std::cout<<\"bytesused \"<<used<<\" valid=\"<<(used>=required&&used<=stride*height)<<'\\n';}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "active 18, allocated 24, required extent 21 bytes\nbytesused 20 valid=0\nbytesused 21 valid=1\nbytesused 24 valid=1\nbytesused 25 valid=0\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Inspect topology, negotiated format, allocation, timestamps, codec/container and image meaning separately. A playable file does not prove the camera was configured correctly; a raw byte buffer has no self-describing format unless its contract accompanies it."
          },
          {
            "label": "Change",
            "detail": "A 3×2 RGB8 image has stride 12 bytes. How many active bytes are there, how much allocation covers two complete rows, and what is the minimum readable extent through the last active pixel?"
          },
          {
            "label": "Reason",
            "detail": "There are 18 active bytes. Two full padded rows allocate 24 bytes. The second row begins at offset 12 and needs 9 active bytes, so the minimum extent is 21 bytes. This arithmetic applies to this stated packed RGB layout, not arbitrary planar/compressed formats."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Inspect topology, negotiated format, allocation, timestamps, codec/container and image meaning separately. A playable file does not prove the camera was configured correctly; a raw byte buffer has no self-describing format unless its contract accompanies it."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A 3×2 RGB8 image has stride 12 bytes. How many active bytes are there, how much allocation covers two complete rows, and what is the minimum readable extent through the last active pixel?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "There are 18 active bytes. Two full padded rows allocate 24 bytes. The second row begins at offset 12 and needs 9 active bytes, so the minimum extent is 21 bytes. This arithmetic applies to this stated packed RGB layout, not arbitrary planar/compressed formats."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  }
]);
