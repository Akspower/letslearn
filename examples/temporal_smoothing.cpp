#include <iomanip>
#include <iostream>
#include <vector>

// Driver Monitoring System (DMS) Temporal State Filter
// Combines Exponential Moving Average (EMA) and a Dual-Threshold Hysteresis State Machine

struct DmsFilter {
    double alpha;        // EMA smoothing factor: s_t = alpha * x_t + (1 - alpha) * s_{t-1}
    double smoothed;
    double high_thresh;  // Enter drowsy alarm state
    double low_thresh;   // Exit drowsy alarm state
    bool in_alarm;

    DmsFilter(double a, double high_t, double low_t)
        : alpha(a), smoothed(0.0), high_thresh(high_t), low_thresh(low_t), in_alarm(false) {}

    bool update(double raw_closure_score) {
        // 1. Exponential Moving Average
        smoothed = alpha * raw_closure_score + (1.0 - alpha) * smoothed;

        // 2. Hysteresis State Machine
        if (!in_alarm && smoothed >= high_thresh) {
            in_alarm = true; // Trigger alarm
        } else if (in_alarm && smoothed <= low_thresh) {
            in_alarm = false; // Clear alarm
        }
        return in_alarm;
    }
};

int main() {
    std::cout << std::fixed << std::setprecision(4);

    // Filter settings: EMA alpha = 0.35, enter alarm at 0.70, exit alarm at 0.35
    DmsFilter dms(0.35, 0.70, 0.35);

    // Frame sequence:
    // Frame 0-2: Normal driving (score ~0.10)
    // Frame 3: Single-frame blink noise spike (score 0.95) -> should NOT trigger alarm!
    // Frame 4-5: Back to open eyes (score 0.10)
    // Frame 6-10: Persistent microsleep eye closure (score 0.90+) -> SHOULD trigger alarm!
    std::vector<double> frames = {
        0.10, 0.12, 0.08,
        0.95, // quick blink
        0.15, 0.10,
        0.88, 0.92, 0.95, 0.93, 0.90, // prolonged drowsiness
        0.30, 0.20 // recovery
    };

    std::cout << "Frame | Raw Score | Smoothed EMA | Alarm Active?\n";
    std::cout << "------|-----------|--------------|--------------\n";

    int alarm_count = 0;
    bool blink_alarmed = false;

    for (size_t i = 0; i < frames.size(); ++i) {
        bool alarm = dms.update(frames[i]);
        if (alarm) alarm_count++;
        if (i == 3 && alarm) blink_alarmed = true;

        std::cout << std::setw(5) << i << " | "
                  << std::setw(9) << frames[i] << " | "
                  << std::setw(12) << dms.smoothed << " | "
                  << (alarm ? "  ALARM!  " : "  Normal  ") << '\n';
    }

    // Expectations:
    // Single blink at Frame 3 does NOT alarm (smoothed reaches ~0.35 < 0.70)
    // Prolonged closure triggers alarm; total alarms >= 3
    bool ok = (!blink_alarmed && alarm_count >= 3);
    std::cout << "Synthetic sequence policy check: " << (ok ? "YES" : "NO") << '\n';

    return ok ? 0 : 1;
}
