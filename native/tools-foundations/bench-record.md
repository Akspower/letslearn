# Repeatable engineering bench record

Copy this template for an actual experiment; unfilled fields are not evidence. Keep private serial numbers, credentials and raw private captures outside a public website export.

## Question and acceptance

- Requirement or hypothesis:
- Observable quantity, units and timestamp event:
- Expected result / tolerance and why:
- Distinguishing failure result:
- Real components versus simulated/replayed components:
- Tool versions, firmware, calibration identity and artifact hashes:

## Power and timing

Record board rail specification; source and actual load measurement location; cable/connector arrangement; voltage/current limits; instrument/probe range, bandwidth and accuracy; trigger; sampling interval; capture duration; clock relationship; warm-up/ambient/cooling; workload and power policy.

Use the board and instrument instructions for connections. Current-input measurement is not connected directly across a rail. Earth-referenced scope grounds must not be attached to an incompatible live reference. A long ground lead can change an edge waveform. For high-energy or vehicle-power equipment use its qualified procedures and appropriate instruments; these toy models provide no authorization or safe operating limits.

## Digital interface

Record voltage/threshold, probe/channel identity, polarity, baud/clock, bit order, data/parity/stop or SPI mode, I2C address representation, sample rate/channel tradeoff and trigger/pre-trigger window. Keep raw waveform plus decoded output. A failed decode may be electrical, timing or configuration-related. A successful decode does not certify analog signal integrity.

## Console, debug and update

Separate serial console, USB enumeration, JTAG/SWD access and recovery/programming. Record actual board/module/carrier revision and installed image identity. Keep a known-good artifact and tested recovery procedure. Confirm debug lock/security state and exact probe/target configuration. Halting may leave watchdogs/peripherals running. Do not erase or flash to diagnose an unrelated missing console/debug connection.

## Optical and capture fixture

Record target/chart dimensions and condition; camera/lens/focus/aperture; distance/tilt; illumination level/spectrum/flicker; exposure/gain/white balance; sensor mode/cropping/binning; cable/SerDes topology; BSP; format/stride/planes/colorimetry; calibration hash; timestamp source. Retain withheld validation views, not only training/calibration residuals. Explain whether a defect arose in optics, sensor, transport, ISP or software packing.

## SIL/PIL/HIL and robot setup

List controller execution machine, plant model and step, real electrical I/O, interface rate/latency/jitter, synchronization and overrun behavior. State replay injection point and bypassed upstream stages. Record frames/units, command authority/limits, stale-data policy and independently established stop behavior. Test with inactive/disconnected actuation first under the setup's established procedures; this document does not operate hardware.

## Results

Store raw captures, configuration, command exits and analysis scripts. Distinguish observation from inference and list unobserved layers. Repeat the baseline before/after a change. Report actual failure/recovery behavior; never use a synthetic timing trace as a measured hardware capture. A useful negative result narrows the hypothesis even if it does not complete target validation.
